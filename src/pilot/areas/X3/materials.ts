import { CanvasTexture, DoubleSide, type Material } from "three";
import { pilotMaterial } from "../../render/materials/common";
import type { Mats } from "../../scene/materials";

export type X3SignKind =
  | "picasso"
  | "juangris"
  | "moto-p"
  | "extintor"
  | "rubbish"
  | "comunidad"
  | "oficinas-board"
  | "90miles"
  | "wheelchair";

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
  sea: Material;
  breezeBlock: Material;
  castIronGrate: Material;
  sign: (kind: X3SignKind) => Material;
}

// X3 lies east/north of B0's baked 3D irradiance probe volume (uProbeOrigin..uProbeSize),
// where pilotProbe() returns inside=0. Add physically motivated hemisphere sky+ground bounce
// that follows both uSkyWarm and low golden-hour sun elevation so shaded whitewash reads crisp
// Andalusian white at midday and shaded asphalt/concrete stays warm-neutral at golden hour.
const X3_BOUNCE = /* glsl */ `
vec3 x3Bounce(vec3 albedo, vec3 wn, float strength) {
  float up = clamp(wn.y * 0.5 + 0.5, 0.0, 1.0);
  float warm = max(uSkyWarm, smoothstep(0.32, 0.14, uSunDir.y));
  vec3 skyMid = vec3(0.115, 0.138, 0.172);
  vec3 gndMid = vec3(0.155, 0.138, 0.114);
  vec3 skyGold = vec3(0.175, 0.122, 0.074);
  vec3 gndGold = vec3(0.195, 0.125, 0.068);
  vec3 skyCol = mix(skyMid, skyGold, warm);
  vec3 gndCol = mix(gndMid, gndGold, warm);
  float sunScale = mix(clamp(uSunDir.y * 1.15 + 0.45, 0.55, 1.15), 0.72, warm);
  return albedo * mix(gndCol, skyCol, up) * (strength * sunScale);
}
`;

function buildSignMaterial(kind: X3SignKind): Material {
  if (typeof document === "undefined") {
    return pilotMaterial({
      key: `x3-sign-${kind}-fallback`,
      surface: `PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){ PS s = newPS(); s.albedo = vec3(0.85); s.rough = 0.55; return s; }`,
    });
  }
  const c = document.createElement("canvas");
  const isWide =
    kind === "picasso" ||
    kind === "juangris" ||
    kind === "comunidad" ||
    kind === "90miles";
  c.width = isWide ? 512 : 256;
  c.height = isWide ? 128 : 256;
  const ctx = c.getContext("2d");
  if (ctx) {
    if (kind === "picasso" || kind === "juangris") {
      // Ceramic street tiles with crisp dark blue-black serif/block lettering (IMG_3131)
      ctx.fillStyle = "#f2efe8";
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.strokeStyle = "#222938";
      ctx.lineWidth = 6;
      ctx.strokeRect(6, 6, c.width - 12, c.height - 12);
      ctx.fillStyle = "#172235";
      ctx.font = "bold 46px Georgia, serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const label = kind === "picasso" ? "CALLE DE PICASSO" : "CALLE DE JUAN GRIS";
      ctx.fillText(label, c.width / 2, c.height / 2 + 2, c.width - 36);
      // subtle tile seams
      ctx.strokeStyle = "rgba(80,80,75,0.22)";
      ctx.lineWidth = 2;
      for (let x = 64; x < c.width; x += 64) {
        ctx.beginPath();
        ctx.moveTo(x, 8);
        ctx.lineTo(x, c.height - 8);
        ctx.stroke();
      }
    } else if (kind === "moto-p") {
      // Solid municipal blue motorcycle parking square (IMG_3099)
      ctx.fillStyle = "#0e4ea3";
      ctx.fillRect(0, 0, 256, 256);
      ctx.strokeStyle = "#f4f6f9";
      ctx.lineWidth = 10;
      ctx.strokeRect(10, 10, 236, 236);
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 150px Arial, sans-serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("P", 32, 118);
      // Stylized motorcycle pictogram lower-right
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.arc(146, 198, 22, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(212, 198, 22, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(146, 198);
      ctx.lineTo(170, 168);
      ctx.lineTo(202, 168);
      ctx.lineTo(212, 198);
      ctx.moveTo(192, 150);
      ctx.lineTo(210, 150);
      ctx.stroke();
    } else if (kind === "extintor") {
      // Red fire extinguisher sign (IMG_3099)
      ctx.fillStyle = "#c11818";
      ctx.fillRect(0, 0, 256, 256);
      ctx.strokeStyle = "#f5f5f5";
      ctx.lineWidth = 8;
      ctx.strokeRect(8, 8, 240, 240);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(102, 76, 52, 98);
      ctx.fillRect(114, 56, 28, 22);
      ctx.beginPath();
      ctx.moveTo(142, 62);
      ctx.lineTo(180, 48);
      ctx.lineTo(184, 62);
      ctx.lineTo(144, 72);
      ctx.fill();
      ctx.font = "bold 36px Arial, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("EXTINTOR", 128, 214);
    } else if (kind === "rubbish") {
      // White bin store noticeboard (IMG_3099)
      ctx.fillStyle = "#f4f2ec";
      ctx.fillRect(0, 0, 256, 256);
      ctx.strokeStyle = "#8a8a85";
      ctx.lineWidth = 8;
      ctx.strokeRect(4, 4, 248, 248);
      ctx.fillStyle = "#1c1f24";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = "bold 34px Arial, sans-serif";
      ctx.fillText("RUBBISH", 128, 56);
      ctx.font = "bold 30px Arial, sans-serif";
      ctx.fillText("COLLECTION", 128, 96);
      ctx.fillStyle = "#4a4e54";
      ctx.fillRect(36, 128, 184, 3);
      ctx.fillStyle = "#1c1f24";
      ctx.font = "bold 32px Arial, sans-serif";
      ctx.fillText("DEPOSITO", 128, 168);
      ctx.fillText("BASURA", 128, 208);
    } else if (kind === "comunidad") {
      // Parapet fascia text on Comunidad Villacana Oficinas (IMG_3098)
      ctx.fillStyle = "#efeae0";
      ctx.fillRect(0, 0, 512, 128);
      ctx.fillStyle = "#1d2833";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = "bold 34px Georgia, serif";
      ctx.fillText("COMUNIDAD VILLACANA", 256, 46);
      ctx.font = "bold 30px Georgia, serif";
      ctx.fillText("OFICINAS", 256, 92);
    } else if (kind === "oficinas-board") {
      // Framed white community office directory board (IMG_3098)
      ctx.fillStyle = "#f2efe7";
      ctx.fillRect(0, 0, 256, 256);
      ctx.strokeStyle = "#3a424a";
      ctx.lineWidth = 8;
      ctx.strokeRect(8, 8, 240, 240);
      ctx.fillStyle = "#22303c";
      ctx.textAlign = "center";
      ctx.font = "bold 24px Georgia, serif";
      ctx.fillText("OFICINAS", 128, 62);
      ctx.fillText("VILLACANA", 128, 96);
      ctx.fillStyle = "#5c6770";
      ctx.fillRect(42, 120, 172, 3);
      ctx.fillRect(52, 146, 152, 8);
      ctx.fillRect(62, 172, 132, 8);
      ctx.fillRect(58, 198, 140, 8);
    } else if (kind === "90miles") {
      // Black fascia signboard with crisp white lettering (IMG_3118)
      ctx.fillStyle = "#141618";
      ctx.fillRect(0, 0, 512, 128);
      ctx.strokeStyle = "#d8d4ca";
      ctx.lineWidth = 4;
      ctx.strokeRect(6, 6, 500, 116);
      ctx.fillStyle = "#f4f2ec";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = "italic bold 66px Georgia, serif";
      ctx.fillText("90 miles", 256, 66);
    } else if (kind === "wheelchair") {
      // Blue accessible parking pole sign (IMG_3098)
      ctx.fillStyle = "#0e4ea3";
      ctx.fillRect(0, 0, 256, 256);
      ctx.strokeStyle = "#f4f6f9";
      ctx.lineWidth = 10;
      ctx.strokeRect(10, 10, 236, 236);
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 16;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      // head
      ctx.beginPath();
      ctx.arc(114, 62, 16, 0, Math.PI * 2);
      ctx.fill();
      // back, seat, leg
      ctx.beginPath();
      ctx.moveTo(114, 86);
      ctx.lineTo(116, 148);
      ctx.lineTo(172, 148);
      ctx.lineTo(192, 196);
      ctx.moveTo(116, 118);
      ctx.lineTo(158, 118);
      ctx.stroke();
      // wheel arc
      ctx.beginPath();
      ctx.arc(114, 166, 44, 0.25 * Math.PI, 1.38 * Math.PI);
      ctx.stroke();
    }
  }
  const tex = new CanvasTexture(c);
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  const mat = pilotMaterial({
    key: `x3-sign-${kind}`,
    uniforms: { uSign: { value: tex } },
    surface:
      X3_BOUNCE +
      `
uniform sampler2D uSign;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec3 texC = texture2D(uSign, clamp(uv, 0.0, 1.0)).rgb;
  s.albedo = pow(max(texC, vec3(0.0)), vec3(2.2));
  s.emissive = x3Bounce(s.albedo, wn, 0.92);
  s.rough = 0.50;
  return s;
}`,
  });
  mat.name = `x3-sign-${kind}`;
  return mat;
}

/**
 * Afterlight-compatible procedural materials for X3 (Main Car Park & Calle Pintor Picasso).
 * All materials use `pilotMaterial` so sky GI, directional sun, PCSS shadows, exposure, and fog stay unified.
 */
export function makeX3Mats(base: Mats): X3Mats {
  const signCache = new Map<X3SignKind, Material>();
  const sign = (kind: X3SignKind): Material => {
    let m = signCache.get(kind);
    if (!m) {
      m = buildSignMaterial(kind);
      signCache.set(kind, m);
    }
    return m;
  };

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
  vec3 dark = vec3(0.225, 0.226, 0.228);
  vec3 bleached = vec3(0.395, 0.382, 0.358);
  s.albedo = mix(dark, bleached, wear);
  s.albedo *= 0.80 + 0.36 * grit + 0.10 * med;
  float leafSpot = smoothstep(0.955, 0.985, vnoise2(wp.xz * 11.5)) * smoothstep(0.45, 0.85, cloud);
  s.albedo = mix(s.albedo, vec3(0.36, 0.22, 0.10), leafSpot * 0.36);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.91 - 0.05 * wear;
  s.height = 0.0016 * grit + 0.0007 * med;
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
  vec3 paint = vec3(0.86, 0.84, 0.79);
  vec3 under = vec3(0.30, 0.30, 0.29);
  s.albedo = mix(under, paint, smoothstep(0.16, 0.46, wear)) * (0.86 + 0.20 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.62);
  s.rough = 0.84;
  s.height = 0.0012 * grit;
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
  s.albedo = mix(vec3(0.14, 0.33, 0.56), vec3(0.24, 0.48, 0.74), wear) * (0.88 + 0.20 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.64);
  s.rough = 0.82;
  s.height = 0.0011 * grit;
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
  vec3 slab = mix(vec3(0.46, 0.43, 0.38), vec3(0.60, 0.57, 0.51), stain);
  slab *= 0.85 + 0.22 * grit;
  s.albedo = mix(slab, vec3(0.24, 0.22, 0.20), joint * 0.58);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.88;
  s.height = (1.0 - joint) * 0.0016 + 0.0009 * grit;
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
  vec3 lightC = mix(vec3(0.50, 0.47, 0.41), vec3(0.62, 0.58, 0.51), stain);
  vec3 darkC = mix(vec3(0.27, 0.26, 0.24), vec3(0.36, 0.35, 0.32), stain);
  s.albedo = mix(lightC, darkC, trench * 0.80) * (0.86 + 0.22 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.88;
  s.height = 0.0014 * grit;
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
  vec3 white = vec3(0.90, 0.88, 0.84);
  vec3 cobalt = vec3(0.05, 0.16, 0.42);
  s.albedo = mix(white, cobalt, tri * border);
  s.emissive = x3Bounce(s.albedo, wn, 0.72);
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
  s.albedo = mix(vec3(0.48, 0.43, 0.35), vec3(0.64, 0.58, 0.49), patchN) * (0.78 + 0.36 * p1 + 0.12 * p2);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.94;
  s.height = 0.0028 * p1 + 0.0014 * p2;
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
  vec3 top = vec3(0.92, 0.90, 0.86) * (0.95 + 0.07 * grain);
  vec3 low = vec3(0.44, 0.45, 0.46) * (0.92 + 0.10 * grain);
  s.albedo = mix(top, low, dado);
  s.emissive = x3Bounce(s.albedo, wn, 0.92);
  s.rough = mix(0.84, 0.68, dado);
  s.height = 0.0006 * grain;
  return s;
}`,
  });

  // IMG_2444/3124/3125/3131/2613: Bright sun-warmed Andalusian whitewash lime plaster.
  const plaster = pilotMaterial({
    key: "x3-plaster",
    surface:
      X3_BOUNCE +
      `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float broad = fbm3(wp * 0.36);
  float fine = vnoise(wp * 7.0);
  vec3 warm = mix(vec3(0.90, 0.88, 0.83), vec3(0.96, 0.94, 0.90), broad);
  float foot = smoothstep(0.0, 0.22, uv.y);
  warm *= mix(0.82, 1.0, foot) * (0.97 + 0.05 * fine);
  s.albedo = warm;
  s.emissive = x3Bounce(s.albedo, wn, 1.08);
  s.rough = 0.87;
  s.height = 0.0005 * fine + 0.0003 * broad;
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
  vec3 rock = mix(vec3(0.50, 0.38, 0.22), vec3(0.70, 0.56, 0.34), id) * (0.85 + 0.24 * grain);
  s.albedo = mix(rock, vec3(0.38, 0.35, 0.30), mortar);
  s.emissive = x3Bounce(s.albedo, wn, 0.72);
  s.rough = 0.92;
  s.height = (1.0 - mortar) * 0.0036 + 0.0014 * grain;
  return s;
}`,
  });

  // IMG_3131/3098: Crisp horizontal red-white-red bands on cylindrical bollards & barrier booms.
  const redStripe = pilotMaterial({
    key: "x3-red-stripe",
    surface:
      X3_BOUNCE +
      `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float v = clamp(uv.y, 0.0, 1.0);
  float whiteBand = smoothstep(0.32, 0.35, v) * (1.0 - smoothstep(0.68, 0.71, v));
  // On horizontal barrier booms (uv.x spans > 1.5 m, uv.y narrow), alternate red/white along length.
  float boomBand = step(0.45, fract(uv.x * 1.15));
  float isBoom = step(1.2, uv.x);
  float whiteMix = mix(whiteBand, boomBand, isBoom);
  s.albedo = mix(vec3(0.78, 0.10, 0.07), vec3(0.92, 0.91, 0.88), whiteMix);
  s.emissive = x3Bounce(s.albedo, wn, 0.72);
  s.rough = 0.34;
  s.clear = 0.28;
  return s;
}`,
  });

  // IMG_2613/3067: Blue cylindrical beach-lane bollard with TWO crisp horizontal white reflective bands.
  const blueBollard = pilotMaterial({
    key: "x3-blue-bollard",
    surface:
      X3_BOUNCE +
      `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float v = clamp(uv.y, 0.0, 1.0);
  float b1 = smoothstep(0.36, 0.38, v) * (1.0 - smoothstep(0.50, 0.52, v));
  float b2 = smoothstep(0.64, 0.66, v) * (1.0 - smoothstep(0.78, 0.80, v));
  float whiteBand = clamp(b1 + b2, 0.0, 1.0);
  s.albedo = mix(vec3(0.05, 0.34, 0.72), vec3(0.90, 0.91, 0.92), whiteBand);
  s.emissive = x3Bounce(s.albedo, wn, 0.72);
  s.rough = 0.34;
  s.clear = 0.30;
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
         : k < 0.48 ? vec3(0.56, 0.58, 0.61)
         : k < 0.68 ? vec3(0.11, 0.12, 0.14)
         : k < 0.84 ? vec3(0.42, 0.08, 0.10)
                    : vec3(0.10, 0.18, 0.34);
  s.albedo = c;
  s.emissive = x3Bounce(s.albedo, wn, 0.62);
  s.metal = 0.30;
  s.rough = 0.22;
  s.clear = 0.86;
  s.ccRough = 0.06;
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
  s.albedo = vec3(0.035, 0.05, 0.065);
  s.emissive = x3Bounce(vec3(0.14, 0.18, 0.22), wn, 0.35);
  s.rough = 0.05;
  s.metal = 0.22;
  s.clear = 0.96;
  s.ccRough = 0.03;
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
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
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
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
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
  s.albedo = vec3(0.30, 0.32, 0.34) * (0.86 + 0.22 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.58;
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
  s.albedo = vec3(0.28, 0.10, 0.08) * (0.78 + 0.28 * slat);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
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
    s.albedo = mix(vec3(0.045, 0.125, 0.030), vec3(0.20, 0.36, 0.062), clamp(vPSeed, 0.0, 1.0));
  }
  s.albedo *= 0.86 + 0.24 * n;
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.trans = 0.34;
  s.rough = 0.64;
  return s;
}`,
  });

  // IMG_3105: Sparkling Mediterranean sea horizon seen down Calle Pintor Picasso.
  const sea = pilotMaterial({
    key: "x3-sea",
    surface: `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float ripple = vnoise2(wp.xz * 1.8) * 0.6 + vnoise2(wp.xz * 6.5) * 0.4;
  float farFade = smoothstep(115.0, 310.0, wp.z);
  vec3 deepBlue = vec3(0.08, 0.26, 0.48);
  vec3 horizonBlue = vec3(0.44, 0.64, 0.84);
  vec3 goldSea = vec3(0.46, 0.38, 0.34);
  float warm = max(uSkyWarm, smoothstep(0.32, 0.14, uSunDir.y));
  vec3 baseCol = mix(mix(deepBlue, horizonBlue, farFade), goldSea, warm * 0.62);
  s.albedo = baseCol * (0.92 + 0.14 * ripple);
  s.emissive = baseCol * mix(0.28, 0.18, warm);
  s.rough = 0.22;
  s.clear = 0.75;
  s.ccRough = 0.12;
  s.height = 0.004 * ripple;
  return s;
}`,
  });

  // IMG_3105: Perforated white Mediterranean breeze-block ventilation grilles on hotel lower wall.
  const breezeBlock = pilotMaterial({
    key: "x3-breeze-block",
    surface:
      X3_BOUNCE +
      `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 cell = fract(uv * vec2(4.2, 4.2));
  vec2 d = abs(cell - 0.5);
  float hole = step(max(d.x, d.y), 0.30);
  float rib = 1.0 - hole;
  vec3 white = vec3(0.90, 0.88, 0.83);
  vec3 shade = vec3(0.16, 0.16, 0.17);
  s.albedo = mix(shade, white, rib);
  s.emissive = x3Bounce(s.albedo, wn, 0.85 * rib);
  s.rough = mix(0.95, 0.86, rib);
  s.height = rib * 0.012;
  return s;
}`,
  });

  // IMG_2613: Slotted cast-iron drainage channel panels at Paseo beach-lane mouth.
  const castIronGrate = pilotMaterial({
    key: "x3-cast-grate",
    surface:
      X3_BOUNCE +
      `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 panel = fract(uv * vec2(2.0, 2.0));
  float border = step(0.07, panel.x) * step(panel.x, 0.93) * step(0.08, panel.y) * step(panel.y, 0.92);
  float diag = fract((panel.x + panel.y) * 4.0);
  float slot = border * step(0.42, diag) * step(diag, 0.76);
  vec3 iron = vec3(0.40, 0.38, 0.35) * (0.88 + 0.22 * vnoise2(wp.xz * 95.0));
  vec3 gap = vec3(0.04, 0.04, 0.045);
  s.albedo = mix(iron, gap, slot);
  s.emissive = x3Bounce(s.albedo, wn, 0.48);
  s.metal = 0.05; // weathered iron: a metal with nothing to reflect renders black
  s.rough = mix(0.62, 0.96, slot);
  s.height = (1.0 - slot) * 0.005;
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
    sea,
    breezeBlock,
    castIronGrate,
    sign,
  };
}
