import * as THREE from "three";
import { G } from "./globals";
import type { BOUNDS } from "../area";
import { receivers, groundBounds, sections } from "../scene/sections";

/**
 * Replace three's getShadow with a PCSS: blocker search, penumbra from the solar disc, rotated Vogel PCF.
 * Materials that define PILOT_STANDARD (areas/P2/materials.ts) lack the pilot's shader globals and keep three's own.
 */
export function installPCSS(): void {
  const chunk = THREE.ShaderChunk.shadowmap_pars_fragment;
  if (chunk.includes("PILOT_PCSS")) return;
  const pcss = /* glsl */ `
#ifndef PILOT_STANDARD // PILOT_PCSS
uniform vec4 uPcss; // x: depth range (m), y: metres per texel, z: tan(sun half angle)*2, w: search radius (texels)
float pilotIGN(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
  shadowCoord.xyz /= shadowCoord.w;
  shadowCoord.z += shadowBias;
  bool inF = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0 && shadowCoord.z <= 1.0;
  if (!inF) { g_sunVis = 1.0; return 1.0; }
  float zr = shadowCoord.z;
  vec2 texel = 1.0 / shadowMapSize;
  float ang = pilotIGN(gl_FragCoord.xy) * 6.2831853;
  float ca = cos(ang), sa = sin(ang);
  float searchR = uPcss.w;
  float bsum = 0.0, nb = 0.0;
  for (int i = 0; i < 12; i++) {
    float fi = float(i) + 0.5;
    float r = sqrt(fi / 12.0) * searchR;
    float th = fi * 2.39996323;
    vec2 o = vec2(cos(th), sin(th)) * r;
    o = vec2(ca * o.x - sa * o.y, sa * o.x + ca * o.y) * texel;
    float d = unpackRGBAToDepth(texture2D(shadowMap, shadowCoord.xy + o));
    if (d < zr) { bsum += d; nb += 1.0; }
  }
  if (nb < 0.5) { g_sunVis = 1.0; return 1.0; }
  float avg = bsum / nb;
  float distM = (zr - avg) * uPcss.x;
  float penumbraM = distM * uPcss.z;
  float rTex = clamp(penumbraM * 0.5 / uPcss.y, 0.75, searchR);
  float lit = 0.0;
  for (int i = 0; i < 20; i++) {
    float fi = float(i) + 0.5;
    float r = sqrt(fi / 20.0) * rTex;
    float th = fi * 2.39996323;
    vec2 o = vec2(cos(th), sin(th)) * r;
    o = vec2(ca * o.x - sa * o.y, sa * o.x + ca * o.y) * texel;
    float d = unpackRGBAToDepth(texture2D(shadowMap, shadowCoord.xy + o));
    lit += step(zr, d);
  }
  lit /= 20.0;
  g_sunVis = lit;
  return mix(1.0, lit, shadowIntensity);
}
#else
float getShadow(`;
  // close the branch after three's own function, which ends at the first line holding only a brace
  const start = chunk.indexOf("float getShadow(");
  const end = chunk.indexOf("\n\t}", start) + 3;
  THREE.ShaderChunk.shadowmap_pars_fragment =
    chunk.slice(0, start) + pcss + chunk.slice(start + "float getShadow(".length, end) + "\n#endif\n" + chunk.slice(end);
}

export interface ShadowFit {
  range: number;
  texelM: number;
}

/**
 * Fit the sun's orthographic shadow camera to the pilot bounds. The camera's xy covers only the receivers (the
 * bounds); its depth range reaches out to casters in the backdrop that throw long low-sun shadows into the bounds.
 */
export function fitSunShadow(light: THREE.DirectionalLight, sunDir: THREE.Vector3, size: number, area?: typeof BOUNDS): ShadowFit {
  const bounds = area ?? receivers;
  const backdrop = area ?? groundBounds;
  const target = new THREE.Vector3((bounds.x0 + bounds.x1) / 2, 2, (bounds.z0 + bounds.z1) / 2);
  light.target.position.copy(target);
  light.target.updateMatrixWorld();
  const center = target.clone().addScaledVector(sunDir, 200);
  light.position.copy(center);
  light.updateMatrixWorld();
  const cam = light.shadow.camera as THREE.OrthographicCamera;
  cam.position.copy(center);
  cam.lookAt(target);
  cam.updateMatrixWorld(true);
  const inv = cam.matrixWorldInverse.copy(cam.matrixWorld).invert();
  // Fit each receiver separately. Projecting a single bounding rectangle
  // would spend much of the shadow budget on the empty corners between arms.
  const routes = area ? [area] : sections.map(s => s.bounds);
  let x0 = Infinity,
    x1 = -Infinity,
    y0 = Infinity,
    y1 = -Infinity;
  const v = new THREE.Vector3();
  for (const b of routes) {
    for (const x of [b.x0 - 3, b.x1 + 3])
      for (const z of [b.z0 - 3, b.z1 + 3])
        for (const y of [area ? -4 : -0.5, 8]) {
          v.set(x, y, z).applyMatrix4(inv);
          x0 = Math.min(x0, v.x);
          x1 = Math.max(x1, v.x);
          y0 = Math.min(y0, v.y);
          y1 = Math.max(y1, v.y);
        }
  }
  let zn = Infinity,
    zf = -Infinity;
  for (const x of [backdrop.x0, backdrop.x1])
    for (const z of [backdrop.z0, backdrop.z1])
      for (const y of [area ? -4 : -1, 14]) {
        v.set(x, y, z).applyMatrix4(inv);
        zn = Math.min(zn, -v.z);
        zf = Math.max(zf, -v.z);
      }
  cam.left = x0;
  cam.right = x1;
  cam.bottom = y0;
  cam.top = y1;
  cam.near = Math.max(0.5, zn - 5);
  cam.far = zf + 5;
  cam.updateProjectionMatrix();
  const xe = x1 - x0;
  const ye = y1 - y0;
  const sc = size / Math.max(xe, ye);
  const mw = Math.min(size, Math.max(256, Math.ceil((xe * sc) / 64) * 64));
  const mh = Math.min(size, Math.max(256, Math.ceil((ye * sc) / 64) * 64));
  light.shadow.mapSize.set(mw, mh);
  if (light.shadow.map) {
    light.shadow.map.dispose();
    light.shadow.map = null;
  }
  const range = cam.far - cam.near;
  const texelM = Math.max(xe, ye) / size;
  light.shadow.bias = -0.05 / range;
  light.shadow.normalBias = texelM * 2.6;
  light.shadow.radius = 1;
  G.uPcss.value.set(range, texelM, 2 * Math.tan((0.265 * Math.PI) / 180), 14);
  return { range, texelM };
}
