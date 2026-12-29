import { checkCapacity, limits } from "../../scene/surfaceTable";
import * as THREE from "three";
import { POST_COMMON, makePass, makeRT, runPass } from "./fullscreen";

const SHAFT_FRAG = /* glsl */ `
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${limits.air}]; uniform vec4 uAirB[${limits.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${POST_COMMON}
float sh21(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float sn2(vec2 p){ vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(sh21(i), sh21(i + vec2(1,0)), f.x), mix(sh21(i + vec2(0,1)), sh21(i + vec2(1,1)), f.x), f.y); }
// dust filaments stretched along the sun direction: constant along each light ray, so the lit volume breaks into
// distinct crisp diagonal beams with clean dark air between them (Afterlight's look) instead of a uniform milky wedge
vec3 g_T; vec3 g_B;
float streaks(vec3 p){
  vec2 q = vec2(dot(p, g_T), dot(p, g_B));
  float drift = uTime * 0.02;
  float a = sn2(q * 2.6 + vec2(drift, 0.0));
  float b = sn2(q * 6.1 + vec2(3.1, -drift * 1.7));
  float n = a * 0.7 + b * 0.3;
  return 0.008 + 5.0 * smoothstep(0.565, 0.735, n);
}
float airDensity(vec3 p){
  float d = 0.0;
  for (int i = 0; i < ${limits.air}; i++) {
    vec2 q = p.xz - uAirA[i].xy;
    float a = dot(q, uAirB[i].xy);
    float c = dot(q, vec2(-uAirB[i].y, uAirB[i].x));
    float inside = step(abs(a), uAirA[i].z) * step(abs(c), uAirA[i].w) * step(p.y, uAirB[i].w) * step(0.0, p.y);
    d += inside * uAirB[i].z;
  }
  return d;
}
/** Ray span [t0, t1] through the union of the dusty air boxes (t0 > t1 when the ray misses them all). */
vec2 airSpan(vec3 o, vec3 d){
  float t0 = 1e9, t1 = -1e9;
  for (int i = 0; i < ${limits.air}; i++) {
    if (uAirB[i].z <= 0.0) continue;
    vec2 ax = uAirB[i].xy; vec2 bx = vec2(-ax.y, ax.x);
    vec2 q = o.xz - uAirA[i].xy;
    vec3 lo = vec3(dot(q, ax), o.y, dot(q, bx));
    vec3 ld = vec3(dot(d.xz, ax), d.y, dot(d.xz, bx));
    vec3 lo3 = vec3(-uAirA[i].z, 0.0, -uAirA[i].w);
    vec3 hi3 = vec3(uAirA[i].z, uAirB[i].w, uAirA[i].w);
    vec3 inv = 1.0 / (ld + vec3(1e-6));
    vec3 ta = (lo3 - lo) * inv; vec3 tb = (hi3 - lo) * inv;
    vec3 tmn = min(ta, tb); vec3 tmx = max(ta, tb);
    float n = max(max(tmn.x, tmn.y), tmn.z);
    float f = min(min(tmx.x, tmx.y), tmx.z);
    if (f > max(n, 0.0)) { t0 = min(t0, max(n, 0.0)); t1 = max(t1, f); }
  }
  return vec2(t0, t1);
}
float sunLit(vec3 p){
  vec4 sc = uShadowMat * vec4(p, 1.0);
  vec3 s = sc.xyz / sc.w;
  if (s.x > 0.0 && s.x < 1.0 && s.y > 0.0 && s.y < 1.0 && s.z < 1.0) return step(s.z - uBias, unpackRGBAToDepth(texture2D(tShadow, s.xy)));
  return 1.0;
}
void main(){
  float dep = texture2D(tDepth, vUv).r;
  vec4 w = uInvViewProj * vec4(vUv * 2.0 - 1.0, dep * 2.0 - 1.0, 1.0);
  w /= w.w;
  vec4 wf = uInvViewProj * vec4(vUv * 2.0 - 1.0, 1.0, 1.0);
  wf /= wf.w;
  vec3 dir = normalize(wf.xyz - uCam);
  float len = min(length(w.xyz - uCam), 60.0);
  bool skyPx = dep >= 0.99999;
  if (skyPx) len = 20.0;
  float jit = ign(gl_FragCoord.xy + uFrame * 7.13);
  float cosT = dot(dir, uSunDir);
  g_T = normalize(cross(uSunDir, abs(uSunDir.y) > 0.95 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0)));
  g_B = cross(g_T, uSunDir);
  // a moderate forward lobe: beams stay visible from the side and the sun itself does not bloom into a fog ball
  float g = 0.5;
  float hg = (1.0 - g * g) / (4.0 * 3.14159265 * pow(1.0 + g * g - 2.0 * g * cosT, 1.5));
  float phase = mix(0.0796, hg, 0.55);
  float sum = 0.0;
  // 1. most of the samples go into the dusty air boxes (passages, court, pergola): short steps give hard-edged beams
  vec2 sp = airSpan(uCam, dir);
  sp.y = min(sp.y, len);
  const int NA = STEPS * 3 / 4;
  const int NH = STEPS - NA;
  if (skyPx) sp = vec2(1e9, -1e9);
  if (sp.y > sp.x) {
    float sl = (sp.y - sp.x) / float(NA);
    for (int i = 0; i < NA; i++) {
      float t = sp.x + (float(i) + jit) * sl;
      vec3 p = uCam + dir * t;
      float lit = sunLit(p);
      // near-field ramp: no scatter right on the lens, so foreground props and foliage are never fogged over
      float nearF = smoothstep(0.5, 2.6, t);
      if (lit > 0.0) sum += lit * nearF * (airDensity(p) * streaks(p) + uHaze * exp(-max(p.y, 0.0) * 0.22)) * sl;
    }
  }
  // 2. a thin aerial haze along the rest of the ray
  float stepLen = len / float(NH);
  for (int i = 0; i < NH; i++) {
    float t = (float(i) + jit) * stepLen;
    if (t > sp.x && t < sp.y) continue;
    vec3 p = uCam + dir * t;
    sum += sunLit(p) * uHaze * exp(-max(p.y, 0.0) * 0.22) * stepLen;
  }
  vec3 col = uSunColor * sum * phase * uGain;
  // alpha carries the view depth so the merge can upsample depth-aware (no beam light bleeding over near silhouettes)
  float vz = skyPx ? 1000.0 : -perspectiveDepthToViewZ(dep, uNear, uFar);
  gl_FragColor = vec4(col, vz);
}`;

export interface AirBox {
  cx: number;
  cz: number;
  ax: number;
  az: number;
  halfLen: number;
  halfWidth: number;
  height: number;
  density: number;
}

export class ShaftPass {
  rt: THREE.WebGLRenderTarget;
  private mat: THREE.ShaderMaterial;
  private frame = 0;
  private invVP = new THREE.Matrix4();

  constructor(w: number, h: number, steps: number, airs: AirBox[]) {
    checkCapacity("shaft air boxes", airs.length, limits.air);
    this.rt = makeRT(w, h);
    const a = Array.from({ length: limits.air }, () => new THREE.Vector4());
    const b = Array.from({ length: limits.air }, () => new THREE.Vector4());
    airs.forEach((box, i) => {
      a[i].set(box.cx, box.cz, box.halfLen, box.halfWidth);
      b[i].set(box.ax, box.az, box.density, box.height);
    });
    this.mat = makePass(
      SHAFT_FRAG,
      {
        tDepth: { value: null },
        tShadow: { value: null },
        uInvViewProj: { value: this.invVP },
        uShadowMat: { value: new THREE.Matrix4() },
        uCam: { value: new THREE.Vector3() },
        uSunDir: { value: new THREE.Vector3() },
        uSunColor: { value: new THREE.Color() },
        uFrame: { value: 0 },
        uGain: { value: 1.0 },
        uBias: { value: 0.0003 },
        uHaze: { value: 0.00015 },
        uTime: { value: 0 },
        uNear: { value: 0.05 },
        uFar: { value: 400 },
        uAirA: { value: a },
        uAirB: { value: b },
      },
      { STEPS: String(steps) },
    );
  }

  setSteps(steps: number): void {
    this.mat.defines.STEPS = String(steps);
    this.mat.needsUpdate = true;
  }

  resize(w: number, h: number): void {
    this.rt.setSize(w, h);
  }

  /** Returns false when the sun shadow map is not ready yet. */
  render(
    r: THREE.WebGLRenderer,
    camera: THREE.PerspectiveCamera,
    depth: THREE.Texture,
    light: THREE.DirectionalLight,
    sunColor: THREE.Color,
    gain: number,
  ): boolean {
    const map = light.shadow.map;
    if (!map) return false;
    const u = this.mat.uniforms;
    this.invVP.copy(camera.projectionMatrix).multiply(camera.matrixWorldInverse).invert();
    u.tDepth.value = depth;
    u.tShadow.value = map.texture;
    u.uShadowMat.value.copy(light.shadow.matrix);
    u.uCam.value.copy(camera.position);
    u.uSunDir.value.copy(light.position).sub(light.target.position).normalize();
    u.uSunColor.value.copy(sunColor);
    u.uFrame.value = this.frame++ % 32;
    u.uTime.value = performance.now() / 1000;
    u.uNear.value = camera.near;
    u.uFar.value = camera.far;
    u.uGain.value = gain;
    u.uBias.value = Math.abs(light.shadow.bias) * 1.5 + 0.0002;
    runPass(r, this.mat, this.rt);
    return true;
  }

  dispose(): void {
    this.rt.dispose();
  }
}
