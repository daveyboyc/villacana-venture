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

/**
 * Afterlight-compatible procedural materials for X3 (Main Car Park & Calle Pintor Picasso).
 * All materials use `pilotMaterial` so sky GI, directional sun, PCSS shadows, exposure, and fog stay unified.
 */
export function makeX3Mats(base: Mats): X3Mats {
  const asphalt = pilotMaterial({
    key: "x3-asphalt",
    surface: `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 180.0);
  float med = vnoise2(wp.xz * 26.0);
  float cloud = fbm2(wp.xz * 0.45);
  float wear = smoothstep(0.28, 0.76, cloud + 0.18 * (med - 0.5));
  vec3 dark = vec3(0.165, 0.168, 0.174);
  vec3 bleached = vec3(0.295, 0.288, 0.275);
  s.albedo = mix(dark, bleached, wear);
  s.albedo *= 0.76 + 0.42 * grit + 0.10 * med;
  // Subtle dry fallen leaf specks near edges (IMG_3124/3125)
  float leafSpot = smoothstep(0.955, 0.985, vnoise2(wp.xz * 11.5)) * smoothstep(0.45, 0.85, cloud);
  s.albedo = mix(s.albedo, vec3(0.28, 0.17, 0.08), leafSpot * 0.35);
  s.rough = 0.90 - 0.06 * wear;
  s.height = 0.0022 * grit + 0.001 * med;
  return s;
}`,
  });

  const asphaltStripe = pilotMaterial({
    key: "x3-stripe",
    surface: `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 160.0);
  float wear = fbm2(wp.xz * 3.8);
  vec3 paint = vec3(0.76, 0.74, 0.70);
  vec3 under = vec3(0.24, 0.24, 0.23);
  s.albedo = mix(under, paint, smoothstep(0.20, 0.55, wear)) * (0.82 + 0.26 * grit);
  s.rough = 0.86;
  s.height = 0.0018 * grit;
  return s;
}`,
  });

  const disabledBlue = pilotMaterial({
    key: "x3-blue-paint",
    surface: `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 140.0);
  float wear = fbm2(wp.xz * 3.0);
  s.albedo = mix(vec3(0.11, 0.26, 0.46), vec3(0.18, 0.38, 0.62), wear) * (0.85 + 0.24 * grit);
  s.rough = 0.82;
  s.height = 0.0015 * grit;
  return s;
}`,
  });

  const concrete = pilotMaterial({
    key: "x3-concrete",
    surface: `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 115.0);
  float stain = fbm2(wp.xz * 1.15);
  Tile t = tileLattice(uv, vec2(1.2, 1.2), 0.0);
  float joint = 1.0 - smoothstep(0.004, 0.014, t.edge);
  vec3 slab = mix(vec3(0.36, 0.34, 0.31), vec3(0.49, 0.46, 0.42), stain);
  slab *= 0.82 + 0.28 * grit;
  s.albedo = mix(slab, vec3(0.20, 0.19, 0.17), joint * 0.65);
  s.rough = 0.88;
  s.height = (1.0 - joint) * 0.002 + 0.0012 * grit;
  return s;
}`,
  });

  // IMG_2613 & 3067: Pale concrete beach lane with darker central utility trench band.
  const laneConcrete = pilotMaterial({
    key: "x3-lane-concrete",
    surface: `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 130.0);
  float stain = fbm2(wp.xz * 0.9);
  float trench = 1.0 - smoothstep(0.26, 0.34, abs(uv.y));
  vec3 lightC = mix(vec3(0.42, 0.39, 0.35), vec3(0.52, 0.49, 0.44), stain);
  vec3 darkC = mix(vec3(0.21, 0.21, 0.20), vec3(0.29, 0.28, 0.27), stain);
  s.albedo = mix(lightC, darkC, trench * 0.82) * (0.82 + 0.28 * grit);
  s.rough = 0.89;
  s.height = 0.0018 * grit;
  return s;
}`,
  });

  // IMG_3097/3098/3189: Blue-and-white triangular ceramic tile risers at south car park steps.
  const azulejo = pilotMaterial({
    key: "x3-azulejo",
    surface: `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 cell = fract(uv * vec2(8.5, 6.5));
  float tri = step(abs(cell.x - 0.5) * 2.0, cell.y);
  float border = step(0.10, cell.y) * step(cell.y, 0.90);
  vec3 white = vec3(0.82, 0.80, 0.76);
  vec3 cobalt = vec3(0.05, 0.14, 0.36);
  s.albedo = mix(white, cobalt, tri * border);
  s.rough = 0.28;
  s.clear = 0.35;
  s.ccRough = 0.14;
  return s;
}`,
  });

  const gravel = pilotMaterial({
    key: "x3-gravel",
    surface: `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float p1 = vnoise2(wp.xz * 85.0);
  float p2 = vnoise2(wp.xz * 210.0);
  float patchN = fbm2(wp.xz * 1.4);
  s.albedo = mix(vec3(0.42, 0.37, 0.30), vec3(0.58, 0.52, 0.43), patchN) * (0.72 + 0.44 * p1 + 0.14 * p2);
  s.rough = 0.95;
  s.height = 0.004 * p1 + 0.002 * p2;
  return s;
}`,
  });

  // IMG_3101/3103: Bin store interior grey lower dado (below ~1.3 m) over white stucco.
  const binDado = pilotMaterial({
    key: "x3-bin-dado",
    surface: `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = fbm3(wp * 2.6);
  float dado = 1.0 - smoothstep(1.26, 1.30, uv.y);
  vec3 top = vec3(0.84, 0.82, 0.77) * (0.92 + 0.12 * grain);
  vec3 low = vec3(0.37, 0.38, 0.39) * (0.90 + 0.15 * grain);
  s.albedo = mix(top, low, dado);
  s.rough = mix(0.84, 0.68, dado);
  s.height = 0.0018 * grain;
  return s;
}`,
  });

  // IMG_3125/3129: Sun-warmed cream-white lime plaster with subtle crack/weathering & foot darkening.
  const plaster = pilotMaterial({
    key: "x3-plaster",
    surface: `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float broad = fbm3(wp * 0.42);
  float fine = vnoise(wp * 8.5);
  vec3 warm = mix(vec3(0.79, 0.76, 0.69), vec3(0.88, 0.85, 0.79), broad);
  float foot = smoothstep(0.0, 0.32, uv.y);
  warm *= mix(0.68, 1.0, foot) * (0.94 + 0.10 * fine);
  s.albedo = warm;
  s.rough = 0.86;
  s.height = 0.0022 * fine + 0.0012 * broad;
  return s;
}`,
  });

  // IMG_3066/3067: Warm golden-ochre rubble sandstone wall base at Paseo mouth.
  const sandstone = pilotMaterial({
    key: "x3-sandstone",
    surface: `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  Tile t = tileLattice(uv, vec2(0.38, 0.22), 0.45);
  float id = hash21(t.id);
  float grain = fbm3(wp * 6.0);
  float mortar = 1.0 - smoothstep(0.010, 0.022, t.edge + 0.008 * (grain - 0.5));
  vec3 rock = mix(vec3(0.44, 0.33, 0.18), vec3(0.64, 0.51, 0.30), id) * (0.80 + 0.32 * grain);
  s.albedo = mix(rock, vec3(0.32, 0.29, 0.24), mortar);
  s.rough = 0.92;
  s.height = (1.0 - mortar) * 0.006 + 0.002 * grain;
  return s;
}`,
  });

  const redStripe = pilotMaterial({
    key: "x3-red-stripe",
    surface: `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float band = step(0.5, fract(uv.x * 1.4 + uv.y * 1.4));
  s.albedo = mix(vec3(0.72, 0.08, 0.06), vec3(0.86, 0.85, 0.82), band);
  s.rough = 0.36;
  s.clear = 0.25;
  return s;
}`,
  });

  // IMG_2613/3067: Blue-and-white cylindrical beach-lane bollard.
  const blueBollard = pilotMaterial({
    key: "x3-blue-bollard",
    surface: `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float y = fract(uv.y * 2.2);
  float whiteBand = step(0.45, y) * step(y, 0.76);
  s.albedo = mix(vec3(0.04, 0.28, 0.62), vec3(0.84, 0.85, 0.86), whiteBand);
  s.rough = 0.38;
  s.clear = 0.25;
  return s;
}`,
  });

  const carPaint = pilotMaterial({
    key: "x3-car-paint",
    surface: `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float k = fract(vPSeed);
  vec3 c = k < 0.24 ? vec3(0.80, 0.79, 0.76)
         : k < 0.48 ? vec3(0.54, 0.56, 0.59)
         : k < 0.68 ? vec3(0.14, 0.15, 0.17)
         : k < 0.84 ? vec3(0.36, 0.07, 0.09)
                    : vec3(0.08, 0.15, 0.28);
  s.albedo = c;
  s.metal = 0.28;
  s.rough = 0.26;
  s.clear = 0.75;
  s.ccRough = 0.10;
  return s;
}`,
  });

  const carGlass = pilotMaterial({
    key: "x3-car-glass",
    surface: `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.04, 0.06, 0.08);
  s.rough = 0.08;
  s.metal = 0.12;
  s.clear = 0.9;
  s.ccRough = 0.05;
  return s;
}`,
  });

  const tyre = pilotMaterial({
    key: "x3-tyre",
    surface: `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.05, 0.05, 0.055) * (0.85 + 0.25 * vnoise(wp * 45.0));
  s.rough = 0.92;
  return s;
}`,
  });

  const yellowBin = pilotMaterial({
    key: "x3-yellow-bin",
    surface: `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.84, 0.64, 0.04) * (0.84 + 0.24 * scuff);
  s.rough = 0.52;
  return s;
}`,
  });

  const greenIgloo = pilotMaterial({
    key: "x3-green-igloo",
    surface: `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.0);
  s.albedo = vec3(0.07, 0.34, 0.16) * (0.86 + 0.22 * scuff);
  s.rough = 0.44;
  s.clear = 0.2;
  return s;
}`,
  });

  const greyBin = pilotMaterial({
    key: "x3-grey-bin",
    surface: `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.24, 0.26, 0.28) * (0.84 + 0.26 * scuff);
  s.rough = 0.62;
  return s;
}`,
  });

  const maroonMetal = pilotMaterial({
    key: "x3-maroon-metal",
    surface: `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float slat = smoothstep(0.25, 0.75, fract(uv.y * 16.0));
  s.albedo = vec3(0.26, 0.08, 0.07) * (0.76 + 0.30 * slat);
  s.metal = 0.35;
  s.rough = 0.54;
  s.height = slat * 0.004;
  return s;
}`,
  });

  // vPSeed ranges: 0..0.5 dark cypress/hedge, 0.5..1.0 sunlit palm/olive, 1.0..1.5 magenta bougainvillea, 1.5..2.0 golden autumn plane tree.
  const leaf = pilotMaterial({
    key: "x3-foliage",
    params: { side: DoubleSide },
    translucency: true,
    surface: `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = vnoise(wp * 6.5);
  if (vPSeed > 1.5) {
    s.albedo = mix(vec3(0.38, 0.27, 0.07), vec3(0.58, 0.42, 0.11), fract(vPSeed * 1.9 + n * 0.4));
  } else if (vPSeed > 1.0) {
    s.albedo = mix(vec3(0.62, 0.05, 0.24), vec3(0.80, 0.11, 0.34), fract(vPSeed * 2.3));
  } else {
    s.albedo = mix(vec3(0.032, 0.085, 0.022), vec3(0.16, 0.29, 0.048), clamp(vPSeed, 0.0, 1.0));
  }
  s.albedo *= 0.84 + 0.28 * n;
  s.trans = 0.30;
  s.rough = 0.66;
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
