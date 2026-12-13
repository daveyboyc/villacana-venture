import * as THREE from "three";
import { POST_COMMON, makePass, makeRT, runPass } from "./fullscreen";

const SHAFT_FRAG = /* glsl */ `
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias;
uniform vec4 uAirA[4]; uniform vec4 uAirB[4];
varying vec2 vUv;
${POST_COMMON}
float airDensity(vec3 p){
  float d = 0.0;
  for (int i = 0; i < 4; i++) {
    vec2 q = p.xz - uAirA[i].xy;
    float a = dot(q, uAirB[i].xy);
    float c = dot(q, vec2(-uAirB[i].y, uAirB[i].x));
    float inside = step(abs(a), uAirA[i].z) * step(abs(c), uAirA[i].w) * step(p.y, uAirB[i].w) * step(0.0, p.y);
    d += inside * uAirB[i].z;
  }
  return d;
}
void main(){
  float dep = texture2D(tDepth, vUv).r;
  vec4 w = uInvViewProj * vec4(vUv * 2.0 - 1.0, dep * 2.0 - 1.0, 1.0);
  w /= w.w;
  vec4 wf = uInvViewProj * vec4(vUv * 2.0 - 1.0, 1.0, 1.0);
  wf /= wf.w;
  vec3 dir = normalize(wf.xyz - uCam);
  float len = min(length(w.xyz - uCam), 60.0);
  if (dep >= 0.99999) len = 60.0;
  float jit = ign(gl_FragCoord.xy + uFrame * 7.13);
  float cosT = dot(dir, uSunDir);
  float g = 0.7;
  float hg = (1.0 - g * g) / (4.0 * 3.14159265 * pow(1.0 + g * g - 2.0 * g * cosT, 1.5));
  float phase = mix(0.0796, hg, 0.8);
  float sum = 0.0;
  float stepLen = len / float(STEPS);
  for (int i = 0; i < STEPS; i++) {
    float t = (float(i) + jit) * stepLen;
    vec3 p = uCam + dir * t;
    vec4 sc = uShadowMat * vec4(p, 1.0);
    vec3 s = sc.xyz / sc.w;
    float lit = 1.0;
    if (s.x > 0.0 && s.x < 1.0 && s.y > 0.0 && s.y < 1.0 && s.z < 1.0) {
      lit = step(s.z - uBias, unpackRGBAToDepth(texture2D(tShadow, s.xy)));
    }
    float dens = 0.0075 * exp(-max(p.y, 0.0) * 0.22) + airDensity(p);
    sum += lit * dens * stepLen;
  }
  vec3 col = uSunColor * sum * phase * uGain;
  gl_FragColor = vec4(col, 1.0);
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
    this.rt = makeRT(w, h);
    const a = [0, 1, 2, 3].map(() => new THREE.Vector4());
    const b = [0, 1, 2, 3].map(() => new THREE.Vector4());
    airs.slice(0, 4).forEach((box, i) => {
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
    u.uGain.value = gain;
    u.uBias.value = Math.abs(light.shadow.bias) * 1.5 + 0.0002;
    runPass(r, this.mat, this.rt);
    return true;
  }

  dispose(): void {
    this.rt.dispose();
  }
}
