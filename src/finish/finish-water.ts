import * as THREE from "three";
import { GROUND_BOUNCE, SUN_COLOUR, SUN_DIRECTION, SUN_INTENSITY } from "./finish-sky";

/** Noise shared by the Afterlight surfaces (pilot render/materials/common.ts, 3882769). */
export const NOISE = /* glsl */ `
float hash21(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float vnoise2(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x), mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm2(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { s += a * vnoise2(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }
// the same, leaving out each octave as it gets finer than the screen can show (w = pixels, in p's units)
float fbmSeen(vec2 p, float w){
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { s += a * mix(vnoise2(p), 0.5, smoothstep(0.12, 0.4, w)); p = p * 2.03 + 7.1; w *= 2.03; a *= 0.5; }
  return s;
}
float pixelMetres(vec2 p){ return max(length(dFdx(p)), length(dFdy(p))); }
`;

/** The sun's shadow map, for water: it is unlit in the model, so it has to look its own shade up. */
export const WATER_SHADOW = { map: { value: null as THREE.Texture | null }, matrix: { value: new THREE.Matrix4() }, on: { value: 0 } };

/** The model's own pool water (src/water.ts), known by the shade map it carries. */
export const isPoolWater = (m: THREE.Material): m is THREE.ShaderMaterial => m instanceof THREE.ShaderMaterial && !!m.uniforms.uShade && !!m.uniforms.uShallow;

const rgb = (c: THREE.Color) => `vec3(${c.r.toFixed(4)}, ${c.g.toFixed(4)}, ${c.b.toFixed(4)})`;

/**
 * The pilot's pool water (surfaces.ts `water`) on the map's pools. Shape, level and colours stay the map's:
 * the shade map says how far each point is from the edge, and each pool keeps the blues read from its photos.
 * Part of what lies below shows through, so steps and ledges stay visible.
 */
const MAIN = /* glsl */ `
${NOISE}
#include <packing>
uniform sampler2D uSunMap; uniform mat4 uSunMatrix; uniform float uSunOn;
const vec3 SUN = ${rgb(SUN_COLOUR.clone().multiplyScalar(SUN_INTENSITY / Math.PI))};
const vec3 TO_SUN = vec3(${SUN_DIRECTION.toArray().map((v) => v.toFixed(5)).join(", ")});
float ridge(vec2 p){ return 1.0 - abs(vnoise2(p) * 2.0 - 1.0); }
float caustic(vec2 p, float t){
  vec2 w = vec2(fbm2(p * 0.7 + vec2(t * 0.11, 0.0)), fbm2(p * 0.7 + vec2(3.7, t * 0.09))) * 1.6;
  return pow(ridge(p * 1.1 + w + t * 0.05), 5.0) * 0.65 + pow(ridge(p * 2.3 - w * 0.8 + 5.1 - t * 0.07), 6.0) * 0.35;
}
float ripple(vec2 p, float t, float w){
  return sin(dot(p, vec2(0.9, 0.45)) * 1.7 + t * 0.9) * 0.004
    + (fbmSeen(p * 1.3 + vec2(t * 0.16, t * 0.07), w * 1.3) - 0.5) * 0.02
    + (fbmSeen(p * 3.4 + vec2(-t * 0.25, t * 0.21), w * 3.4) - 0.5) * 0.009;
}
float sunOn(vec3 at){
  if (uSunOn < 0.5) return 1.0;
  vec4 c = uSunMatrix * vec4(at, 1.0); c.xyz /= c.w;
  if (any(lessThan(c.xyz, vec3(0.0))) || any(greaterThan(c.xyz, vec3(1.0)))) return 1.0;
  vec2 texel = 1.0 / vec2(textureSize(uSunMap, 0));
  float lit = 0.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) lit += step(c.z - 0.0003, unpackRGBAToDepth(texture2D(uSunMap, c.xy + vec2(float(x), float(y)) * texel * 1.5)));
  return lit / 9.0;
}
vec2 octWater(vec3 n){
  n /= abs(n.x) + abs(n.y) + abs(n.z);
  return n.z >= 0.0 ? n.xy : (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0);
}
void main(){
  float shade = texture2D(uShade, vUv).r, t = uTime;
  vec2 p = vWorld.xz;
  float w = pixelMetres(p);
  vec3 v = normalize(vWorld - cameraPosition);
  float h = ripple(p, t, w), e = max(0.03, w);
  vec3 n = normalize(vec3(-(ripple(p + vec2(e, 0.0), t, w) - h) / e * 1.6, 1.0, -(ripple(p + vec2(0.0, e), t, w) - h) / e * 1.6));
  // look through the surface to the floor
  float depth = mix(0.35, 1.5, shade);
  vec3 r = refract(v, n, 1.0 / 1.33);
  vec2 q = p + r.xz / max(-r.y, 0.25) * depth;
  float lit = sunOn(vWorld), light = caustic(q * 1.6, t) * (1.0 - smoothstep(0.03, 0.2, w));
  vec3 body = mix(uShallow, uDeep, shade) * exp(-vec3(0.75, 0.2, 0.06) * depth);
  vec3 colour = body * (${rgb(GROUND_BOUNCE)} * 0.25 + vec3(0.34, 0.42, 0.5) + SUN * lit * (0.16 + 0.75 * light) + 0.35 * light * vec3(0.4, 0.5, 0.6));
  // the sky on the ripples: amber low down, blue overhead
  vec3 back = reflect(v, n);
  float f = 0.02 + 0.98 * pow(1.0 - clamp(dot(-v, n), 0.0, 1.0), 5.0);
  vec3 sky = mix(vec3(1.0, 0.74, 0.5), vec3(0.3, 0.45, 0.75), smoothstep(0.02, 0.4, max(back.y, 0.0))) * 1.5;
  f = min(f, 0.42); // the photos show floor and steps through the reflections (IMG_2195)
  colour = mix(colour, sky, f);
  colour += SUN * lit * pow(max(dot(back, TO_SUN), 0.0), 900.0) * 14.0;
  // crisp sparkles on the crests
  float spark = smoothstep(0.6, 0.7, vnoise2(p * 6.0 + vec2(t * 0.7, -t * 0.5)) * vnoise2(p * 9.5 - vec2(t * 0.4, t * 0.6)))
    * smoothstep(0.66, 0.8, vnoise2(p * 17.0 + vec2(-t * 0.9, t * 0.8))) * (1.0 - smoothstep(0.03, 0.09, w));
  colour += SUN * lit * spark * 0.8;
  gl_FragColor = vec4(colour, mix(mix(0.5, 0.75, shade), 1.0, f));
  gNormal = vec4(octWater(normalize(mat3(viewMatrix) * n)), 0.02, 1.0);
}`;

export const waterPatch = (s: { uniforms: Record<string, THREE.IUniform>; fragmentShader: string }): void => {
  Object.assign(s.uniforms, { uSunMap: WATER_SHADOW.map, uSunMatrix: WATER_SHADOW.matrix, uSunOn: WATER_SHADOW.on });
  s.fragmentShader = `layout(location = 1) out highp vec4 gNormal;
uniform float uTime; uniform sampler2D uShade; uniform vec3 uShallow; uniform vec3 uDeep;
varying vec3 vWorld; varying vec2 vUv;
${MAIN}`;
};
