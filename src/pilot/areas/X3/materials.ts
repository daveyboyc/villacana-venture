import { DoubleSide, type Material } from "three";
import { pilotMaterial } from "../../render/materials/common";
import type { Mats } from "../../scene/materials";

export interface X3Mats {
  base: Mats;
  asphalt: Material;
  asphaltStripe: Material;
  disabledBlue: Material;
  concrete: Material;
  laneConcrete: Material;
  azulejo: Material;
  gravel: Material;
  binDado: Material;
  plaster: Material;
  sandstone: Material;
  redStripe: Material;
  blueBollard: Material;
  carPaint: Material;
  carGlass: Material;
  tyre: Material;
  yellowBin: Material;
  greenIgloo: Material;
  greyBin: Material;
  maroonMetal: Material;
  leaf: Material;
}

// X3 lies east/north of B0's baked 3D irradiance probe volume (uProbeOrigin..uProbeSize),
// where pilotProbe() returns inside=0. Add a subtle physically motivated hemisphere sky+ground
// bounce proportional to albedo and surface normal so shaded plaster, asphalt, and foliage keep
// bright sunlit Mediterranean readability while preserving directional sun & contact shadows.
const X3_BOUNCE = /* glsl */ `
vec3 x3Bounce(vec3 albedo, vec3 wn, float strength) {
  float up = clamp(wn.y * 0.5 + 0.5, 0.0, 1.0);
  vec3 skyCol = mix(vec3(0.085, 0.115, 0.165), vec3(0.145, 0.115, 0.085), uSkyWarm);
  vec3 gndCol = mix(vec3(0.105, 0.092, 0.075), vec3(0.155, 0.110, 0.068), uSkyWarm);
  float sunScale = clamp(uSunDir.y * 1.35 + 0.35, 0.45, 1.15);
  return albedo * mix(gndCol, skyCol, up) * (strength * sunScale);
}
`;

/**
 * Afterlight-compatible procedural materials for X3 (Main Car Park & Calle Pintor Picasso).
 * All materials use `pilotMaterial` so sky GI, directional sun, PCSS shadows, exposure, and fog stay unified.
 */
export function makeX3Mats(base: Mats): X3Mats {
  const asphalt = pilotMaterial({
    key: "x3-asphalt",
    surface:
      X3_BOUNCE +
      `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 185.0);
  float med = vnoise2(wp.xz * 26.0);
  float cloud = fbm2(wp.xz * 0.45);
  float wear = smoothstep(0.28, 0.76, cloud + 0.18 * (med - 0.5));
  vec3 dark = vec3(0.205, 0.208, 0.214);
  vec3 bleached = vec3(0.355, 0.348, 0.332);
  s.albedo = mix(dark, bleached, wear);
  s.albedo *= 0.78 + 0.38 * grit + 0.10 * med;
  float leafSpot = smoothstep(0.955, 0.985, vnoise2(wp.xz * 11.5)) * smoothstep(0.45, 0.85, cloud);
  s.albedo = mix(s.albedo, vec3(0.34, 0.20, 0.09), leafSpot * 0.38);
  s.emissive = x3Bounce(s.albedo, wn, 0.55);
  s.rough = 0.90 - 0.06 * wear;
  s.height = 0.0018 * grit + 0.0008 * med;
  return s;
}`,
  });

  const asphaltStripe = pilotMaterial({
    key: "x3-stripe",
    surface:
      X3_BOUNCE +
      `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 160.0);
  float wear = fbm2(wp.xz * 3.8);
  vec3 paint = vec3(0.84, 0.82, 0.78);
  vec3 under = vec3(0.28, 0.28, 0.27);
  s.albedo = mix(under, paint, smoothstep(0.18, 0.50, wear)) * (0.85 + 0.22 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.50);
  s.rough = 0.84;
  s.height = 0.0014 * grit;
  return s;
}`,
  });

  const disabledBlue = pilotMaterial({
    key: "x3-blue-paint",
    surface:
      X3_BOUNCE +
      `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 140.0);
  float wear = fbm2(wp.xz * 3.0);
  s.albedo = mix(vec3(0.12, 0.30, 0.54), vec3(0.20, 0.44, 0.72), wear) * (0.88 + 0.20 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.55);
  s.rough = 0.80;
  s.height = 0.0012 * grit;
  return s;
}`,
  });

  const concrete = pilotMaterial({
    key: "x3-concrete",
    surface:
      X3_BOUNCE +
      `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 115.0);
  float stain = fbm2(wp.xz * 1.15);
  Tile t = tileLattice(uv, vec2(1.2, 1.2), 0.0);
  float joint = 1.0 - smoothstep(0.004, 0.014, t.edge);
  vec3 slab = mix(vec3(0.42, 0.40, 0.36), vec3(0.56, 0.53, 0.48), stain);
  slab *= 0.84 + 0.24 * grit;
  s.albedo = mix(slab, vec3(0.22, 0.21, 0.19), joint * 0.62);
  s.emissive = x3Bounce(s.albedo, wn, 0.55);
  s.rough = 0.87;
  s.height = (1.0 - joint) * 0.0018 + 0.001 * grit;
  return s;
}`,
  });

  // IMG_2613 & 3067: Pale concrete beach lane with darker central utility trench band.
  const laneConcrete = pilotMaterial({
    key: "x3-lane-concrete",
    surface:
      X3_BOUNCE +
      `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 130.0);
  float stain = fbm2(wp.xz * 0.9);
  float trench = 1.0 - smoothstep(0.26, 0.34, abs(uv.y));
  vec3 lightC = mix(vec3(0.47, 0.44, 0.39), vec3(0.58, 0.55, 0.49), stain);
  vec3 darkC = mix(vec3(0.25, 0.25, 0.24), vec3(0.34, 0.33, 0.31), stain);
  s.albedo = mix(lightC, darkC, trench * 0.80) * (0.85 + 0.24 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.55);
  s.rough = 0.88;
  s.height = 0.0015 * grit;
  return s;
}`,
  });

  // IMG_3097/3098/3189: Blue-and-white triangular ceramic tile risers at south car park steps.
  const azulejo = pilotMaterial({
    key: "x3-azulejo",
    surface:
      X3_BOUNCE +
      `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 cell = fract(uv * vec2(8.5, 6.5));
  float tri = step(abs(cell.x - 0.5) * 2.0, cell.y);
  float border = step(0.10, cell.y) * step(cell.y, 0.90);
  vec3 white = vec3(0.88, 0.86, 0.82);
  vec3 cobalt = vec3(0.05, 0.16, 0.42);
  s.albedo = mix(white, cobalt, tri * border);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.26;
  s.clear = 0.35;
  s.ccRough = 0.14;
  return s;
}`,
  });

  const gravel = pilotMaterial({
    key: "x3-gravel",
    surface:
      X3_BOUNCE +
      `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float p1 = vnoise2(wp.xz * 85.0);
  float p2 = vnoise2(wp.xz * 210.0);
  float patchN = fbm2(wp.xz * 1.4);
  s.albedo = mix(vec3(0.46, 0.41, 0.33), vec3(0.62, 0.56, 0.47), patchN) * (0.76 + 0.38 * p1 + 0.12 * p2);
  s.emissive = x3Bounce(s.albedo, wn, 0.55);
  s.rough = 0.94;
  s.height = 0.003 * p1 + 0.0015 * p2;
  return s;
}`,
  });

  // IMG_3101/3103: Bin store interior grey lower dado (below ~1.3 m) over white stucco.
  const binDado = pilotMaterial({
    key: "x3-bin-dado",
    surface:
      X3_BOUNCE +
      `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = fbm3(wp * 2.4);
  float dado = 1.0 - smoothstep(1.26, 1.30, uv.y);
  vec3 top = vec3(0.90, 0.88, 0.83) * (0.94 + 0.08 * grain);
  vec3 low = vec3(0.42, 0.43, 0.44) * (0.92 + 0.10 * grain);
  s.albedo = mix(top, low, dado);
  s.emissive = x3Bounce(s.albedo, wn, 0.72);
  s.rough = mix(0.84, 0.68, dado);
  s.height = 0.0008 * grain;
  return s;
}`,
  });

  // IMG_3124/3125/3129: Bright sun-warmed cream-white lime plaster with subtle weathering,
  // gentle wall-foot contact darkening, and low bump amplitude to avoid grazing shadow acne.
  const plaster = pilotMaterial({
    key: "x3-plaster",
    surface:
      X3_BOUNCE +
      `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float broad = fbm3(wp * 0.38);
  float fine = vnoise(wp * 7.5);
  vec3 warm = mix(vec3(0.86, 0.83, 0.77), vec3(0.94, 0.91, 0.86), broad);
  float foot = smoothstep(0.0, 0.24, uv.y);
  warm *= mix(0.78, 1.0, foot) * (0.96 + 0.06 * fine);
  s.albedo = warm;
  s.emissive = x3Bounce(s.albedo, wn, 0.78);
  s.rough = 0.86;
  s.height = 0.0007 * fine + 0.0004 * broad;
  return s;
}`,
  });

  // IMG_3066/3067: Warm golden-ochre rubble sandstone wall base at Paseo mouth.
  const sandstone = pilotMaterial({
    key: "x3-sandstone",
    surface:
      X3_BOUNCE +
      `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  Tile t = tileLattice(uv, vec2(0.38, 0.22), 0.45);
  float id = hash21(t.id);
  float grain = fbm3(wp * 6.0);
  float mortar = 1.0 - smoothstep(0.010, 0.022, t.edge + 0.008 * (grain - 0.5));
  vec3 rock = mix(vec3(0.48, 0.36, 0.20), vec3(0.68, 0.54, 0.32), id) * (0.84 + 0.26 * grain);
  s.albedo = mix(rock, vec3(0.35, 0.32, 0.27), mortar);
  s.emissive = x3Bounce(s.albedo, wn, 0.60);
  s.rough = 0.92;
  s.height = (1.0 - mortar) * 0.004 + 0.0015 * grain;
  return s;
}`,
  });

  const redStripe = pilotMaterial({
    key: "x3-red-stripe",
    surface:
      X3_BOUNCE +
      `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float band = step(0.5, fract(uv.x * 1.4 + uv.y * 1.4));
  s.albedo = mix(vec3(0.76, 0.09, 0.06), vec3(0.90, 0.89, 0.86), band);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.34;
  s.clear = 0.28;
  return s;
}`,
  });

  // IMG_2613/3067: Blue-and-white cylindrical beach-lane bollard.
  const blueBollard = pilotMaterial({
    key: "x3-blue-bollard",
    surface:
      X3_BOUNCE +
      `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float y = fract(uv.y * 2.2);
  float whiteBand = step(0.45, y) * step(y, 0.76);
  s.albedo = mix(vec3(0.05, 0.32, 0.68), vec3(0.88, 0.89, 0.90), whiteBand);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.36;
  s.clear = 0.28;
  return s;
}`,
  });

  const carPaint = pilotMaterial({
    key: "x3-car-paint",
    surface:
      X3_BOUNCE +
      `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float k = fract(vPSeed);
  vec3 c = k < 0.24 ? vec3(0.84, 0.83, 0.80)
         : k < 0.48 ? vec3(0.58, 0.60, 0.63)
         : k < 0.68 ? vec3(0.16, 0.17, 0.19)
         : k < 0.84 ? vec3(0.40, 0.08, 0.10)
                    : vec3(0.10, 0.18, 0.34);
  s.albedo = c;
  s.emissive = x3Bounce(s.albedo, wn, 0.55);
  s.metal = 0.26;
  s.rough = 0.24;
  s.clear = 0.80;
  s.ccRough = 0.08;
  return s;
}`,
  });

  const carGlass = pilotMaterial({
    key: "x3-car-glass",
    surface:
      X3_BOUNCE +
      `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.05, 0.08, 0.11);
  s.emissive = x3Bounce(vec3(0.24, 0.32, 0.42), wn, 0.45);
  s.rough = 0.07;
  s.metal = 0.15;
  s.clear = 0.92;
  s.ccRough = 0.04;
  return s;
}`,
  });

  const tyre = pilotMaterial({
    key: "x3-tyre",
    surface: `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.055, 0.055, 0.06) * (0.85 + 0.25 * vnoise(wp * 45.0));
  s.rough = 0.92;
  return s;
}`,
  });

  const yellowBin = pilotMaterial({
    key: "x3-yellow-bin",
    surface:
      X3_BOUNCE +
      `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.86, 0.66, 0.05) * (0.86 + 0.20 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.50;
  return s;
}`,
  });

  const greenIgloo = pilotMaterial({
    key: "x3-green-igloo",
    surface:
      X3_BOUNCE +
      `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.0);
  s.albedo = vec3(0.08, 0.38, 0.18) * (0.88 + 0.18 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.60);
  s.rough = 0.42;
  s.clear = 0.22;
  return s;
}`,
  });

  const greyBin = pilotMaterial({
    key: "x3-grey-bin",
    surface:
      X3_BOUNCE +
      `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.28, 0.30, 0.32) * (0.86 + 0.22 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.60);
  s.rough = 0.60;
  return s;
}`,
  });

  const maroonMetal = pilotMaterial({
    key: "x3-maroon-metal",
    surface:
      X3_BOUNCE +
      `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float slat = smoothstep(0.25, 0.75, fract(uv.y * 16.0));
  s.albedo = vec3(0.30, 0.10, 0.08) * (0.78 + 0.28 * slat);
  s.emissive = x3Bounce(s.albedo, wn, 0.60);
  s.metal = 0.32;
  s.rough = 0.52;
  s.height = slat * 0.003;
  return s;
}`,
  });

  // vPSeed ranges: 0..0.5 dark cypress/hedge, 0.5..1.0 sunlit palm/olive, 1.0..1.5 magenta bougainvillea, 1.5..2.0 golden autumn plane tree.
  const leaf = pilotMaterial({
    key: "x3-foliage",
    params: { side: DoubleSide },
    translucency: true,
    surface:
      X3_BOUNCE +
      `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = vnoise(wp * 6.5);
  if (vPSeed > 1.5) {
    s.albedo = mix(vec3(0.42, 0.30, 0.08), vec3(0.66, 0.48, 0.12), fract(vPSeed * 1.9 + n * 0.4));
  } else if (vPSeed > 1.0) {
    s.albedo = mix(vec3(0.68, 0.06, 0.28), vec3(0.88, 0.14, 0.40), fract(vPSeed * 2.3));
  } else {
    s.albedo = mix(vec3(0.042, 0.115, 0.028), vec3(0.19, 0.34, 0.058), clamp(vPSeed, 0.0, 1.0));
  }
  s.albedo *= 0.86 + 0.24 * n;
  s.emissive = x3Bounce(s.albedo, wn, 0.55);
  s.trans = 0.34;
  s.rough = 0.64;
  return s;
}`,
  });

  return {
    base,
    asphalt,
    asphaltStripe,
    disabledBlue,
    concrete,
    laneConcrete,
    azulejo,
    gravel,
    binDado,
    plaster,
    sandstone,
    redStripe,
    blueBollard,
    carPaint,
    carGlass,
    tyre,
    yellowBin,
    greenIgloo,
    greyBin,
    maroonMetal,
    leaf,
  };
}
