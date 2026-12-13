import * as THREE from "three";
import { G } from "../render/globals";
import { toWorld, type Frame } from "../util/geom";

const VERT = /* glsl */ `
#include <packing>
uniform float uTime; uniform sampler2D tShadow; uniform mat4 uShadowMat; uniform vec3 uBoxMin; uniform vec3 uBoxSize;
uniform float uPx; uniform float uBias;
attribute vec4 aSeed;
varying float vLit; varying float vFade;
void main(){
  // slow Brownian drift, wrapped inside the box
  vec3 p = aSeed.xyz;
  float t = uTime * (0.6 + 0.8 * aSeed.w);
  p += vec3(sin(t * 0.21 + aSeed.w * 30.0) * 0.12 + t * 0.012, sin(t * 0.17 + aSeed.x * 9.0) * 0.08 - t * 0.006, cos(t * 0.19 + aSeed.z * 7.0) * 0.12);
  p = uBoxMin + mod(p, vec3(1.0)) * uBoxSize;
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vec4 sc = uShadowMat * wp;
  vec3 s = sc.xyz / sc.w;
  float lit = 0.0;
  if (s.x > 0.0 && s.x < 1.0 && s.y > 0.0 && s.y < 1.0 && s.z < 1.0) lit = step(s.z - uBias, unpackRGBAToDepth(texture2D(tShadow, s.xy)));
  vLit = lit;
  vec4 mv = viewMatrix * wp;
  gl_Position = projectionMatrix * mv;
  float d = -mv.z;
  vFade = smoothstep(0.3, 1.2, d) * (1.0 - smoothstep(9.0, 16.0, d)) * (0.5 + 0.5 * sin(t * 2.0 + aSeed.w * 50.0));
  gl_PointSize = clamp(uPx * (0.007 + 0.008 * aSeed.w) / max(d, 0.1), 1.0, 5.0);
}`;

const FRAG = /* glsl */ `
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;

export interface MoteBox { f: Frame; a0: number; a1: number; c0: number; c1: number; y0: number; y1: number; n: number }

/** Golden dust in the walkway, court and garden: only the motes inside a sunbeam (shadow-map test) show. */
export function buildMotes(boxes: MoteBox[]): { group: THREE.Group; bind: (light: THREE.DirectionalLight, px: number) => void } {
  const group = new THREE.Group();
  group.name = "motes";
  const mats: THREE.ShaderMaterial[] = [];
  for (const b of boxes) {
    const pos = new Float32Array(b.n * 3);
    const seed = new Float32Array(b.n * 4);
    for (let i = 0; i < b.n; i++) {
      seed[i * 4] = Math.random();
      seed[i * 4 + 1] = Math.random();
      seed[i * 4 + 2] = Math.random();
      seed[i * 4 + 3] = Math.random();
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("aSeed", new THREE.BufferAttribute(seed, 4));
    const len = b.a1 - b.a0;
    const wid = b.c1 - b.c0;
    const mat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms: {
        uTime: G.uTime,
        uSunColor: G.uSunColor,
        tShadow: { value: null },
        uShadowMat: { value: new THREE.Matrix4() },
        uBoxMin: { value: new THREE.Vector3(0, b.y0, 0) },
        uBoxSize: { value: new THREE.Vector3(len, b.y1 - b.y0, wid) },
        uPx: { value: 800 },
        uBias: { value: 0.001 },
        uGain: { value: 1.6 },
      },
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      transparent: true,
    });
    const pts = new THREE.Points(g, mat);
    pts.frustumCulled = false;
    // local box: x along the frame axis from a0, z across from c0
    const [ox, oz] = toWorld(b.f, b.a0, b.c0);
    pts.matrixAutoUpdate = false;
    pts.matrix.makeBasis(new THREE.Vector3(b.f.ax, 0, b.f.az), new THREE.Vector3(0, 1, 0), new THREE.Vector3(b.f.cx, 0, b.f.cz));
    pts.matrix.setPosition(ox, 0, oz);
    pts.renderOrder = 20;
    group.add(pts);
    mats.push(mat);
  }
  const bind = (light: THREE.DirectionalLight, px: number) => {
    const map = light.shadow.map;
    for (const m of mats) {
      m.uniforms.tShadow.value = map ? map.texture : null;
      m.uniforms.uShadowMat.value.copy(light.shadow.matrix);
      m.uniforms.uPx.value = px;
      m.uniforms.uBias.value = Math.abs(light.shadow.bias) * 1.5 + 0.0003;
      m.visible = !!map;
    }
  };
  return { group, bind };
}
