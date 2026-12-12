import * as THREE from "three";
import { LENS } from "../../config";
import { POST_COMMON, makePass, makeRT, runPass } from "./fullscreen";

const MERGE_FRAG = /* glsl */ `
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
varying vec2 vUv;
${POST_COMMON}
void main(){
  vec3 c = texture2D(tColor, vUv).rgb;
  vec4 g = texture2D(tG, vUv);
  if (uAO > 0.0) {
    float ao = texture2D(tAO, vUv).r;
    // sunlit pixels keep their direct light; AO bites into the indirect-lit ones
    float sun = clamp(g.a, 0.0, 1.0);
    ao = mix(ao, 1.0, sun * 0.8);
    c *= mix(1.0, ao, uAO);
  }
  if (uSSR > 0.0) {
    vec4 s = texture2D(tSSR, vUv);
    float r = g.b;
    float nv = 0.55;
    float F = 0.04 + 0.96 * pow(1.0 - nv, 5.0);
    c += s.rgb * s.a * mix(0.55, 0.12, smoothstep(0.1, 0.45, r)) * (F * 4.0) * uSSR;
  }
  if (uShaft > 0.0) c += texture2D(tShaft, vUv).rgb * uShaft;
  gl_FragColor = vec4(c, 1.0);
}`;

const COMP_FRAG = /* glsl */ `
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp;
uniform vec2 uRes; uniform float uEV; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
varying vec2 vUv;
${POST_COMMON}
vec3 neutral(vec3 color){
  const float startCompression = 0.8 - 0.04; const float desaturation = 0.15;
  float x = min(color.r, min(color.g, color.b));
  float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
  color -= offset;
  float peak = max(color.r, max(color.g, color.b));
  if (peak < startCompression) return color;
  const float d = 1.0 - startCompression;
  float newPeak = 1.0 - d * d / (peak + d - startCompression);
  color *= newPeak / peak;
  float g = 1.0 - 1.0 / (desaturation * (peak - newPeak) + 1.0);
  return mix(color, vec3(newPeak), g);
}
vec3 filmic(vec3 x){
  x *= 0.62;
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}
vec3 oetf(vec3 c){ return mix(c * 12.92, 1.055 * pow(max(c, 0.0), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
vec3 fetch(vec2 uv, float e){
  vec3 c = texture2D(tHdr, uv).rgb;
  vec3 b = texture2D(tBloom, uv).rgb;
  return c * e + b * e * uBloomAmt;
}
void main(){
  vec2 p = vUv * 2.0 - 1.0;
  float aspect = uRes.x / uRes.y;
  vec2 pa = vec2(p.x * aspect, p.y);
  float r2 = dot(pa, pa) / (aspect * aspect + 1.0);
  // inverse radial distortion: the corners are pulled in, the centre stays sharp
  float k = uDistort * uBodycam;
  vec2 q = p * (1.0 + k * r2);
  vec2 uv = q * 0.5 + 0.5;
  float e = texture2D(tExp, vec2(0.5)).r * exp2(uEV);
  if (uAutoExp < 0.5) e = exp2(uEV) * 1.0;
  float fr = uFringe * uBodycam * r2 * 22.0;
  vec3 col;
  col.r = fetch(uv + p * fr, e).r;
  col.g = fetch(uv, e).g;
  col.b = fetch(uv - p * fr, e).b;
  // sharpen on luminance (CAS-like)
  vec2 t = 1.0 / uRes;
  vec3 n1 = fetch(uv + vec2(t.x, 0.0), e), n2 = fetch(uv - vec2(t.x, 0.0), e), n3 = fetch(uv + vec2(0.0, t.y), e), n4 = fetch(uv - vec2(0.0, t.y), e);
  vec3 avg = (n1 + n2 + n3 + n4) * 0.25;
  float lc = luma(min(col, vec3(4.0))); float la = luma(min(avg, vec3(4.0)));
  float amt = uSharp * 0.55 * (1.0 - smoothstep(0.5, 2.5, lc));
  col += (lc - la) * amt * vec3(1.0);
  // veiling glare around bright areas
  col += texture2D(tBloom, uv).rgb * e * uHalo * 1.6;
  col = max(col, vec3(0.0));
  // white balance cooled at the low end to keep the amber of the sun
  float lm = luma(col);
  col *= mix(vec3(0.95, 0.985, 1.07), vec3(1.0), smoothstep(0.0, 0.18, lm));
  vec3 mapped = uTone < 0.5 ? neutral(col) : filmic(col);
  vec3 outc = oetf(clamp(mapped, 0.0, 1.0));
  // bodycam housing: soft falloff plus rounded-rectangle mask
  vec2 a = abs(p);
  float sup = pow(a.x, 5.0) + pow(a.y, 5.0);
  float housing = 1.0 - smoothstep(0.96, 1.02, pow(sup, 0.2)) * uBodycam;
  float fall = 1.0 - uBodycam * 0.28 * smoothstep(0.35, 1.5, r2 * 1.8);
  outc *= housing * fall;
  // grain, animated; dither
  float gn = ign(gl_FragCoord.xy + floor(uTime * 24.0) * 11.3) - 0.5;
  outc += gn * uGrain * (0.35 + 0.65 * (1.0 - lm / (lm + 0.5)));
  outc += (ign(gl_FragCoord.xy * 1.7 + 3.0) - 0.5) / 255.0;
  gl_FragColor = vec4(outc, 1.0);
}`;

export class CompositePass {
  merged: THREE.WebGLRenderTarget;
  private merge: THREE.ShaderMaterial;
  private comp: THREE.ShaderMaterial;

  constructor(w: number, h: number) {
    this.merged = makeRT(w, h, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
    this.merge = makePass(MERGE_FRAG, {
      tColor: { value: null },
      tG: { value: null },
      tAO: { value: null },
      tShaft: { value: null },
      tSSR: { value: null },
      uAO: { value: 1 },
      uShaft: { value: 1 },
      uSSR: { value: 1 },
    });
    this.comp = makePass(COMP_FRAG, {
      tHdr: { value: null },
      tBloom: { value: null },
      tExp: { value: null },
      uRes: { value: new THREE.Vector2(w, h) },
      uEV: { value: 0 },
      uBodycam: { value: 1 },
      uSharp: { value: 0.95 },
      uGrain: { value: LENS.grain },
      uTime: { value: 0 },
      uTone: { value: 0 },
      uBloomAmt: { value: 0.04 },
      uHalo: { value: LENS.halo },
      uFringe: { value: LENS.fringe },
      uDistort: { value: LENS.distort },
      uAutoExp: { value: 1 },
    });
  }

  resize(w: number, h: number): void {
    this.merged.setSize(w, h);
    this.comp.uniforms.uRes.value.set(w, h);
  }

  mergeInputs(r: THREE.WebGLRenderer, c: THREE.Texture, g: THREE.Texture, ao: THREE.Texture | null, shaft: THREE.Texture | null, ssr: THREE.Texture | null): void {
    const u = this.merge.uniforms;
    u.tColor.value = c;
    u.tG.value = g;
    u.tAO.value = ao;
    u.tShaft.value = shaft;
    u.tSSR.value = ssr;
    u.uAO.value = ao ? 1 : 0;
    u.uShaft.value = shaft ? 1 : 0;
    u.uSSR.value = ssr ? 1 : 0;
    runPass(r, this.merge, this.merged);
  }

  finish(
    r: THREE.WebGLRenderer,
    hdr: THREE.Texture,
    bloom: THREE.Texture,
    exposure: THREE.Texture,
    o: { ev: number; bodycam: number; sharp: number; grain: number; time: number; tone: number; auto: boolean },
  ): void {
    const u = this.comp.uniforms;
    u.tHdr.value = hdr;
    u.tBloom.value = bloom;
    u.tExp.value = exposure;
    u.uEV.value = o.ev;
    u.uBodycam.value = o.bodycam;
    u.uSharp.value = o.sharp;
    u.uGrain.value = o.grain;
    u.uTime.value = o.time;
    u.uTone.value = o.tone;
    u.uAutoExp.value = o.auto ? 1 : 0;
    runPass(r, this.comp, null);
  }

  dispose(): void {
    this.merged.dispose();
  }
}
