import { fork as daliFork, mouth } from "../D2/plan";
import { Color, type Material } from "three";
import type { Mats } from "../../scene/materials";
import type { MeshBuilder } from "../../util/mesh";
import { moulding } from "../../util/solid";
import { iron as agedIron } from "../../render/materials/surfaces";
import { floor } from "./plan";
export type Batch = (mat: Material) => MeshBuilder;
export type Box = (
  mat: Material,
  a: number,
  b: number,
  c: number,
  d: number,
  y: number,
  h: number,
) => void;
export function fittings(m: Mats, batch: Batch, box: Box) {
  const white = m.painted,
    iron = m.ironBlack,
    wood = m.timberDark;
  // IMG_2248, green post box with no identifying plate.
  box(m.ironGreen, 33.11, 33.44, 0.203, 0.41, 1.53, 1.89);
  box(iron, 33.15, 33.4, 0.193, 0.21, 1.76, 1.8);
  box(m.ironGreen, 33.09, 33.46, 0.182, 0.42, 1.883, 1.92);
  box(m.brass, 33.24, 33.29, 0.193, 0.21, 1.615, 1.65);
  // Rounded crest, timber stiles and inset panels facing the lawn.
  moulding(
    batch(white),
    Array.from({ length: 25 }, (_, i) => {
      const z = -5.22 + i * 0.052,
        h = 2.98 - 0.4 * (z + 4.6) ** 2;
      return [
        [11.72, 2.69, z],
        [11.72, h, z],
        [11.36, h, z],
        [11.36, 2.69, z],
      ];
    }),
  );
  for (let i = 0; i < 12; i++) {
    const z = -5.074 + i * 0.079;
    box(wood, 11.51, 11.55, z, z + 0.075, 0.805, 2.73);
  }
  box(m.brass, 11.45, 11.53, -4.4, -4.25, 1.72, 1.756);
  for (const z of [-5.66, -3.39]) {
    box(white, 11.65, 11.78, z - 0.63, z + 0.63, 4, 5.92);
    box(wood, 11.63, 11.66, z - 0.5, z + 0.5, 4.1, 5.72);
    for (let j = 0; j < 24; j++)
      box(wood, 11.592, 11.633, z - 0.48, z + 0.48, 4.11 + j * 0.066, 4.161 + j * 0.066);
    box(white, 11.55, 11.79, z - 0.66, z + 0.66, 5.73, 5.85);
  }
  function joinery(
    x: number,
    c: number,
    w: number,
    base: number,
    h: number,
    side: number,
    kind: "gate" | "shutter" | "grille",
  ) {
    const left = x - w / 2,
      right = x + w / 2;
    const part = (mat: Material, a: number, b: number, l: number, r: number, y: number, t: number) =>
      box(mat, a, b, c + (side > 0 ? l : -r), c + (side > 0 ? r : -l), base + y, base + t);
    const door = kind === "gate";
    if (!door) part(m.glass, left, right, 0, 0.035, 0, h);
    for (const a of [left - 0.06, right])
      part(white, a, a + 0.06, -0.012, door ? 0.11 : 0.122, -0.04, h + 0.065);
    part(white, left - 0.09, right + 0.09, 0, 0.11, h, h + 0.085);
    part(m.terracotta, left - 0.08, right + 0.08, 0, 0.14, -0.04, 0);
    if (kind === "grille") {
      for (let s = left; s <= right; s += 0.106) part(iron, s, s + 0.016, 0.118, 0.134, 0, h);
      for (const y of [0, 0.19, h * 0.53, h - 0.18, h - 0.025])
        part(iron, left, right, 0.104, 0.126, y, y + 0.024);
      for (const a of [left, right - 0.032]) part(iron, a, a + 0.032, 0.035, 0.14, 0, h);
      part(wood, x - 0.024, x + 0.024, 0.034, 0.06, 0, h);
      return;
    }
    const count = Math.ceil(w / 0.088);
    for (let i = 0; i < count; i++) {
      const a = left + (i * w) / count;
      part(i % 5 === 1 ? m.timberBench : wood, a, a + w / count - 0.003, 0.034, 0.063, 0.01, h);
    }
    for (const a of [left, x - 0.024, right - 0.048]) part(wood, a, a + 0.048, 0.06, 0.081, 0, h);
    if (!door) {
      for (let y = 0.07; y < h - 0.06; y += 0.06)
        part(wood, left + 0.04, right - 0.04, 0.061, 0.09, y, y + 0.039);
    } else {
      for (const y of [0.01, h - 0.13]) part(wood, left, right, 0.064, 0.085, y, y + 0.112);
      part(m.brass, right - 0.14, right - 0.084, 0.064, 0.108, 0.89, 1.04);
      part(m.steel, right - 0.22, right - 0.085, 0.106, 0.135, 0.96, 0.985);
    }
  }
  joinery(12.43, -1.96, 0.89, 0.78, 2.1, 1, "gate");
  joinery(6.5, 3.58, 0.94, 0.77, 1.92, -1, "gate");
  joinery(19.7, 4.54, 1.54, 0.65, 2, -1, "gate");
  joinery(25.515, 1.14, 1, 0.57, 2.1, -1, "gate");
  joinery(29.245, 1.92, 1.05, 0.87, 2.09, -1, "gate");
  joinery(32.49, 0.61, 0.83, 0.57, 2.1, -1, "gate");
  for (const [s, c, w] of [
    [14.91, -1.8, 1.27],
    [18.42, -1.5, 1.34],
    [25.37, -1.49, 1.56],
    [28.18, -1.49, 1.14],
    [33, -2.27, 1.14],
  ])
    joinery(s, c, w, 1.58, 1.55, 1, "grille");
  for (const [s, c, w] of [
    [12.63, -1.8, 1.07],
    [15, -1.8, 1.26],
    [19.45, -1.5, 0.91],
    [24.9, -1.49, 1.3],
    [28.14, -1.49, 1.18],
    [31.35, -1.8, 0.97],
  ])
    joinery(s, c, w, 4.19, 1.56, 1, "shutter");
  for (const [s, c] of [
    [17, 4.79],
    [21.8, 4.79],
    [26, 3.14],
    [30.7, 0.99],
  ])
    joinery(s, c, 1.38, 4.05, 1.63, -1, "shutter");
  // Paint courses and narrow projecting brows. The NW doors have different rain protection.
  for (const [a, b, c] of [
    [11.69, 16.3, -1.8],
    [16.3, 29.54, -1.49],
    [29.54, 32, -1.8],
    [32, 34.2, -2.27],
  ]) {
    box(white, a, b, c - 0.22, c + 0.108, 6.18, 6.36);
    box(white, a, b, c - 0.16, c + 0.045, 6.36, 6.47);
  }
  box(white, 11.76, 13.12, -1.82, -1.36, 2.99, 3.09);
  for (const x of [11.87, 12.91]) box(wood, x, x + 0.078, -1.8, -1.38, 2.89, 2.99);
  box(m.awning, 14.1, 15.68, -1.81, -1.28, 3.19, 3.235);
  box(m.awning, 14.1, 15.68, -1.31, -1.28, 3.06, 3.2);
  for (const a of [29.55, 31.97]) {
    box(white, a, a + 0.17, -1.86, -1.67, 0.59, 3.2);
    for (const y of [0.62, 1.55, 2.89]) {
      // Stop the low collar at the ramp cheek.
      box(white, a > 31 && y < 1 ? 32 : a - 0.03, a + 0.2, -1.9, -1.64, y, y + 0.08);
    }
  }
  // IMG_2709 arch intrados over the two steps and parallel ramp.
  moulding(
    batch(white),
    Array.from({ length: 43 }, (_, i) => {
      const u = Math.cos(Math.PI * (1 - i / 42)),
        s = 30.845 + 1.155 * u;
      const y = 3.12 - 0.63 * (1 - Math.sqrt(1 - u * u));
      return [
        [s, y, -2.08],
        [s, 3.15, -2.08],
        [s, 3.15, -1.765],
        [s, y, -1.765],
      ];
    }),
  );
  // Inset planting pocket in the white plinth.
  box(m.soil, 27.25, 27.94, 0.875, 1.035, 0.82, 0.961);
  box(white, 27.19, 28, 0.832, 0.875, 0.42, 0.998);
  for (const x of [27.19, 27.94]) box(white, x, x + 0.06, 0.875, 1.035, 0.42, 0.998);
  for (const [a, b] of [
    [24.24, 25.01],
    [26.02, 28.42],
    [29.84, 32.04],
  ]) {
    box(white, a, b, 0.947, 1.08, 0.41, 0.91);
    box(white, a, b, 0.932, 1.08, 0.91, 0.938);
  }
  box(white, 31.41, 31.91, -3.501, -3.48, 1.04, 1.42);
  box(m.steel, 31.45, 31.87, -3.481, -3.474, 1.08, 1.385);
  box(iron, 31.95, 32.02, -1.88, -1.21, 2.95, 3.006);
  box(iron, 31.85, 32.09, -1.46, -1.2, 2.86, 2.95);
  box(m.lanternPane, 31.88, 32.06, -1.43, -1.22, 2.59, 2.86);
  box(iron, 31.855, 32.08, -1.45, -1.19, 2.54, 2.59);
  for (const x of [31.86, 32.056])
    for (const z of [-1.44, -1.226]) box(iron, x, x + 0.02, z, z + 0.02, 2.58, 2.89);
  const casting = agedIron(new Color(0.19, 0.082, 0.054), "eva-oxide");
  casting.name = "oxidised-iron";
  // Round cast cover in front of the porch, IMG_2709.
  for (let k = 0; k < 48; k++) {
    const a = (k * Math.PI) / 24,
      b = ((k + 1) * Math.PI) / 24;
    function ring(t: number, r: number, lift: number): [number, number, number] {
      const x = 29.99 + Math.cos(t) * r;
      return [x, floor(x) + lift, -0.63 + Math.sin(t) * r];
    }
    function band(r: number, t: number, y: number, h: number) {
      const mesh = batch(casting);
      mesh.quad(ring(a, r, y), ring(b, r, y), ring(b, t, y), ring(a, t, y));
      mesh.quad(ring(a, t, h), ring(a, t, y), ring(b, t, y), ring(b, t, h));
      if (r > 0) mesh.quad(ring(b, r, h), ring(b, r, y), ring(a, r, y), ring(a, r, h));
    }
    const face = batch(casting);
    face.quad(ring(a, 0, 0.003), ring(b, 0.192, 0.003), ring(b, 0.192, 0.003), ring(a, 0.192, 0.003));
    face.quad(ring(a, 0.192, -0.01), ring(a, 0.192, 0.003), ring(b, 0.192, 0.003), ring(b, 0.192, -0.01));
    for (const r of [0.033, 0.073, 0.113, 0.146, 0.181]) band(r, r + 0.008, 0.007, 0.003);
    if (k % 3 === 0) {
      const [x, y, z] = ring(a, 0.166, 0.003);
      box(m.steel, x - 0.005, x + 0.005, z - 0.005, z + 0.005, y - 0.001, y + 0.003);
    }
  }
  for (let i = -7; i <= 7; i++) {
    const x = 29.99 + i * 0.017;
    const l = Math.sqrt(0.138 ** 2 - (x - 29.99) ** 2);
    box(casting, x - 0.0025, x + 0.0025, -0.63 - l, -0.63 + l, floor(x) + 0.002, floor(x) + 0.0055);
  }
  for (const [a, b, c] of [
    [0, 9.79, -1.06],
    [0, mouth, 1.06],
    [daliFork[1], 5.95, 1.06],
    [7.05, 18.9, 1.06],
    [20.5, 24.24, 1.06],
  ]) {
    for (let s = a; s < b; s += 0.54) {
      const t = Math.min(b, s + 0.54);
      box(white, s, t, c - 0.06, c + 0.06, 0.21, floor(s) + 0.114);
      box(white, s, t, c - 0.049, c + 0.049, floor(s) + 0.112, floor(s) + 0.124);
    }
  }
  for (const s of [0.45, 26.08]) {
    const y = floor(s);
    for (let i = 0; i < 57; i++)
      box(casting, s - 0.055, s + 0.055, -1 + i * 0.035, -0.982 + i * 0.035, y - 0.004, y + 0.007);
    for (const a of [s - 0.066, s + 0.055]) box(casting, a, a + 0.011, -1, 1, y - 0.008, y + 0.008);
  }
  for (const [s, c, w] of [
    [2.6, -1.9, 0.63],
    [2.2, -2.7, 0.57],
    [31.92, 0.24, 0.29],
    [30.7, -0.08, 0.26],
  ]) {
    const y = floor(s) + (s < 4 ? 0.075 : 0.007);
    box(casting, s - w / 2, s + w / 2, c - w * 0.42, c + w * 0.42, y - 0.03, y);
    box(casting, s - w * 0.46, s + w * 0.46, c - w * 0.38, c + w * 0.38, y, y + 0.004);
    for (let i = -5; i <= 5; i++) {
      const x = s + i * w * 0.075;
      box(casting, x - 0.004, x + 0.004, c - w * 0.34, c + w * 0.34, y + 0.004, y + 0.006);
    }
  }
  for (const [s, c] of [
    [9.77, -1.58],
    [2.2, -3.35],
    [1.8, -1.76],
  ]) {
    const y = floor(s),
      h = s === 1.8 ? 2.83 : 0.61;
    box(m.ironGreen, s - 0.065, s + 0.065, c - 0.065, c + 0.065, y, y + h);
    box(m.lanternPane, s - 0.11, s + 0.11, c - 0.11, c + 0.11, y + h - 0.16, y + h + 0.042);
    box(iron, s - 0.133, s + 0.133, c - 0.133, c + 0.133, y + h + 0.04, y + h + 0.086);
    if (h > 1) {
      for (let i = 0; i < 9; i++) {
        const r = 0.18 - 0.017 * i;
        box(iron, s - r, s + r, c - r, c + r, y + h + 0.086 + i * 0.02, y + h + 0.106 + i * 0.02);
      }
      box(m.steel, s - 0.16, s + 0.16, c - 0.02, c + 0.086, y + 2.28, y + 2.39);
    }
  }
}
