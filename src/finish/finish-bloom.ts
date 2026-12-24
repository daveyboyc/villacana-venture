import * as THREE from "three";
import { makePass, makeRT, runPass } from "./finish-fullscreen";

// From the Afterlight pilot, render/post/bloom.ts (3882769).

const DOWN = /* glsl */ `
uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uClamp;
varying vec2 vUv;
vec3 s(vec2 o){ return min(texture2D(tSrc, vUv + o * uTexel).rgb, vec3(uClamp)); }
void main(){
  vec3 a = s(vec2(-2,2)), b = s(vec2(0,2)), c = s(vec2(2,2));
  vec3 d = s(vec2(-2,0)), e = s(vec2(0,0)), f = s(vec2(2,0));
  vec3 g = s(vec2(-2,-2)), h = s(vec2(0,-2)), i = s(vec2(2,-2));
  vec3 j = s(vec2(-1,1)), k = s(vec2(1,1)), l = s(vec2(-1,-1)), m = s(vec2(1,-1));
  vec3 col = e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125;
  gl_FragColor = vec4(col, 1.0);
}`;

const UP = /* glsl */ `
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;

/** Five-level bloom pyramid: 13-tap downsample, 3x3 tent upsample, no threshold. */
export class BloomPass {
  private down: THREE.WebGLRenderTarget[] = [];
  private up: THREE.WebGLRenderTarget[] = [];
  private downMat: THREE.ShaderMaterial;
  private upMat: THREE.ShaderMaterial;
  levels = 5;

  constructor(w: number, h: number) {
    this.downMat = makePass(DOWN, { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() }, uClamp: { value: 40 } });
    this.upMat = makePass(UP, { tLow: { value: null }, tHigh: { value: null }, uTexel: { value: new THREE.Vector2() }, uMix: { value: 0.9 } });
    this.build(w, h);
  }

  private build(w: number, h: number): void {
    for (const rt of [...this.down, ...this.up]) rt.dispose();
    this.down = [];
    this.up = [];
    for (let i = 0; i < this.levels; i++) {
      const s = Math.pow(2, i + 1);
      this.down.push(makeRT(w / s, h / s));
      this.up.push(makeRT(w / s, h / s));
    }
  }

  resize(w: number, h: number): void {
    this.build(w, h);
  }

  get output(): THREE.Texture {
    return this.up[0].texture;
  }

  render(r: THREE.WebGLRenderer, src: THREE.Texture, srcW: number, srcH: number): void {
    let prev: THREE.Texture = src;
    let pw = srcW;
    let ph = srcH;
    for (let i = 0; i < this.levels; i++) {
      this.downMat.uniforms.tSrc.value = prev;
      this.downMat.uniforms.uTexel.value.set(1 / pw, 1 / ph);
      runPass(r, this.downMat, this.down[i]);
      prev = this.down[i].texture;
      pw = this.down[i].width;
      ph = this.down[i].height;
    }
    // top level starts as the smallest down level
    let low: THREE.Texture = this.down[this.levels - 1].texture;
    let lw = this.down[this.levels - 1].width;
    let lh = this.down[this.levels - 1].height;
    for (let i = this.levels - 1; i >= 0; i--) {
      this.upMat.uniforms.tLow.value = low;
      this.upMat.uniforms.tHigh.value = this.down[i].texture;
      this.upMat.uniforms.uTexel.value.set(1 / lw, 1 / lh);
      this.upMat.uniforms.uMix.value = i === this.levels - 1 ? 0.0 : 0.85;
      runPass(r, this.upMat, this.up[i]);
      low = this.up[i].texture;
      lw = this.up[i].width;
      lh = this.up[i].height;
    }
  }

  dispose(): void {
    for (const rt of [...this.down, ...this.up]) rt.dispose();
  }
}
