import * as THREE from "three";
import { makePass, makeRT, runPass } from "./finish-fullscreen";

// From the Afterlight pilot, render/post/exposure.ts (3882769).

const EXP_FRAG = /* glsl */ `
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tPrev; uniform float uDt; uniform float uFirst; uniform float uKey; uniform vec2 uSize;
varying vec2 vUv;
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
void main(){
  float lod = max(log2(max(uSize.x, uSize.y) / 64.0), 0.0);
  float sum = 0.0, wsum = 0.0;
  for (int y = 0; y < 9; y++) for (int x = 0; x < 16; x++) {
    vec2 uv = (vec2(float(x), float(y)) + 0.5) / vec2(16.0, 9.0);
    vec2 q = uv - 0.5;
    float w = exp(-dot(q, q) * 5.0);
    vec3 c = textureLod(tColor, uv, lod).rgb;
    float l = min(luma(c), 5.0);
    // highlights count a little more so a bright sun-lit wall holds the exposure down
    // highlights weigh much more so sunlit patches hold the exposure and the shade falls deep
    float hw = 1.0 + 3.0 * smoothstep(0.6, 4.0, l);
    // the open sky barely moves the iris: expose for the place, let the sky glow
    float sky = 1.0 - step(0.01, textureLod(tG, uv, 0.0).b);
    hw *= mix(1.0, 0.2, sky);
    sum += log2(l + 0.01) * w * hw; wsum += w * hw;
  }
  float avg = exp2(sum / wsum);
  float target = clamp(uKey / max(avg, 1e-3), 0.12, 7.0);
  float prev = texture2D(tPrev, vec2(0.5)).r;
  float tau = target < prev ? 0.35 : 0.9; // iris closes faster than it opens
  float e = uFirst > 0.5 ? target : mix(prev, target, 1.0 - exp(-uDt / tau));
  gl_FragColor = vec4(e, 0.0, 0.0, 1.0);
}`;

/** GPU log-average metering with a damped iris; the 1x1 result stays on the GPU. */
export class ExposurePass {
  private a = makeRT(1, 1);
  private b = makeRT(1, 1);
  private mat: THREE.ShaderMaterial;
  private first = 1;

  constructor() {
    this.mat = makePass(EXP_FRAG, { tColor: { value: null }, tG: { value: null }, tPrev: { value: null }, uDt: { value: 0.016 }, uFirst: { value: 1 }, uKey: { value: 0.12 }, uSize: { value: new THREE.Vector2(1, 1) } });
  }

  get texture(): THREE.Texture {
    return this.a.texture;
  }

  /** Metres the scene; `colour` must have mipmaps. Call once per displayed frame. */
  render(r: THREE.WebGLRenderer, colour: THREE.Texture, w: number, h: number, dt: number, gbuf: THREE.Texture): void {
    const u = this.mat.uniforms;
    u.tColor.value = colour;
    u.tG.value = gbuf;
    u.tPrev.value = this.a.texture;
    u.uDt.value = Math.min(dt, 0.1);
    u.uFirst.value = this.first;
    u.uSize.value.set(w, h);
    this.first = 0;
    runPass(r, this.mat, this.b);
    const t = this.a;
    this.a = this.b;
    this.b = t;
  }

  reset(): void {
    this.first = 1;
  }

  dispose(): void {
    this.a.dispose();
    this.b.dispose();
  }
}
