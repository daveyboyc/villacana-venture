import * as THREE from "three";
import { POST_COMMON, makePass, makeRT, runPass } from "./finish-fullscreen";

/** Stands in where there is no reflection pass (phones). */
export const noReflection = (() => { const t = new THREE.DataTexture(new Uint8Array(4), 1, 1); t.needsUpdate = true; return t; })();

// From the Afterlight pilot, render/post/ssr.ts (3882769), for the pools only: each water pixel follows its
// mirrored ray through what is already on screen. What is out of view keeps the water's own sky colour.
const FRAG = /* glsl */ `
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv;
varying vec2 vUv;
${POST_COMMON}
vec3 placeAt(vec2 uv){ vec4 v = uProjInv * vec4(uv * 2.0 - 1.0, texture2D(tDepth, uv).r * 2.0 - 1.0, 1.0); return v.xyz / v.w; }
vec2 onScreen(vec3 p){ vec4 c = uProj * vec4(p, 1.0); return c.xy / c.w * 0.5 + 0.5; }
void main(){
  gl_FragColor = vec4(0.0);
  vec4 g = texture2D(tG, vUv);
  if (g.b < 0.01 || g.b > 0.03 || g.a < 0.99) return;
  vec3 P = placeAt(vUv), N = octDec(g.xy), V = normalize(P), R = reflect(V, N);
  if (R.z > 0.2) return;
  float jit = ign(gl_FragCoord.xy), dist = 0.0, before = 0.0, stepL = max(0.12, -P.z * 0.008);
  for (int i = 0; i < 36; i++) {
    dist += stepL * (0.6 + jit * 0.8);
    stepL *= 1.13;
    vec3 Q = P + R * dist;
    vec2 uv = onScreen(Q);
    if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0 || Q.z > -0.05) return;
    float behind = placeAt(uv).z - Q.z;
    if (texture2D(tDepth, uv).r < 0.99999 && texture2D(tG, uv).b != 0.02 && behind > 0.0 && behind < 0.25 + dist * 0.12) {
      float lo = before, hi = dist;
      for (int k = 0; k < 4; k++) { float mid = 0.5 * (lo + hi); vec3 M = P + R * mid; if (placeAt(onScreen(M)).z - M.z > 0.0) hi = mid; else lo = mid; }
      vec2 hit = onScreen(P + R * hi), edge = min(hit, 1.0 - hit);
      float f = min((0.02 + 0.98 * pow(1.0 - clamp(dot(-V, N), 0.0, 1.0), 5.0)) * 1.6, 0.9);
      gl_FragColor = vec4(min(texture2D(tColor, hit).rgb, vec3(24.0)), f * smoothstep(0.0, 0.08, min(edge.x, edge.y)) * (1.0 - smoothstep(20.0, 60.0, hi)));
      return;
    }
    before = dist;
  }
}`;

export class ReflectPass {
  rt: THREE.WebGLRenderTarget;
  private mat = makePass(FRAG, { tColor: { value: null }, tDepth: { value: null }, tG: { value: null }, uProj: { value: new THREE.Matrix4() }, uProjInv: { value: new THREE.Matrix4() } });

  constructor(w: number, h: number) { this.rt = makeRT(w, h); }

  render(r: THREE.WebGLRenderer, camera: THREE.PerspectiveCamera, colour: THREE.Texture, depth: THREE.Texture, g: THREE.Texture): void {
    const u = this.mat.uniforms;
    u.tColor.value = colour; u.tDepth.value = depth; u.tG.value = g;
    u.uProj.value.copy(camera.projectionMatrix); u.uProjInv.value.copy(camera.projectionMatrixInverse);
    runPass(r, this.mat, this.rt);
  }

  dispose(): void { this.rt.dispose(); this.mat.dispose(); }
}
