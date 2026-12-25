import * as THREE from "three";
import { ceramic } from "../../render/materials/surfaces";
import type { MeshBuilder } from "../../util/mesh";
import type { Mats } from "../../scene/materials";
import type { Box } from "./index";
import { at, rod, xyz } from "./forms";
import { lane, level } from "./plan";
import { wallPanel } from "../../util/solid";
import type { P2 } from "../../util/geom";

const hoodPitch = 0.026;
const hoodCount = 46;
export const hoodHalfWidth = hoodCount * hoodPitch / 2;

export type Batch = (k: keyof Mats) => MeshBuilder;

function letters(group: THREE.Group, box: Box) {
  // 3091: separate, tall, black-glazed letters, three words.
  const canvas = document.createElement("canvas");
  canvas.width = 1536;
  canvas.height = 192;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#151814";
  ctx.fillRect(0, 0, 1536, 192);
  ctx.fillStyle = "#fff4db";
  ctx.textAlign = "center";
  ctx.font = "156px serif";
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = ceramic(tex, new THREE.Color(0.95, 0.94, 0.89), "W1-letters");
  // One atlas, shared material. UV offsets below use independent quads.
  const positions: number[] = [],
    coords: number[] = [],
    indices: number[] = [];
  let s = 13.21,
    i = 0;
  for (const ch of "CALLE DE MIGUEL") {
    if (ch === " ") {
      s -= 0.09;
      continue;
    }
    ctx.fillText(ch, (i + 0.5) * 116, 149, 88);
    box("ironBlack", s - 0.04, s + 0.04, 0.97, 0.991, 1.976, 2.15);
    for (const [u, v] of [
      [0, 1],
      [1, 1],
      [0, 0],
      [1, 0],
    ]) {
      positions.push(...xyz(at(s + (0.5 - u) * 0.079, 0.968, 2.063 + (v - 0.5) * 0.167)));
      coords.push(((i + u) * 116) / 1536, v);
    }
    const k = i * 4;
    indices.push(k, k + 2, k + 1, k + 2, k + 3, k + 1);
    s -= 0.085;
    i++;
  }
  const plates = new THREE.BufferGeometry();
  plates.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  plates.setAttribute("uv", new THREE.Float32BufferAttribute(coords, 2));
  plates.setAttribute("aSeed", new THREE.Float32BufferAttribute(new Array(positions.length / 3).fill(0), 1));
  plates.setIndex(indices);
  plates.computeVertexNormals();
  mat.side = THREE.DoubleSide;
  const mesh = new THREE.Mesh(plates, mat);
  mesh.name = "W1-sign";
  mesh.receiveShadow = true;
  group.add(mesh);
}

export function fittings(
  group: THREE.Group,
  box: Box,
  b: Batch,
  windows: { s: number; face: number; width: number; sill: number; head: number }[],
) {
  const iron = b("ironBlack"),
    green = b("ironGreen");
  function lamp(s: number, o: number, h: number, size: number) {
    const w = size / 2;
    box("lanternPane", s - w * 0.82, s + w * 0.82, o - w * 0.82, o + w * 0.82, h, h + size * 1.32);
    for (const i of [-1, 1])
      for (const j of [-1, 1]) {
        const p = at(s + i * w * 0.78, o + j * w * 0.78, h),
          q = at(s + i * w, o + j * w, h + size * 1.35);
        rod(iron, p, q, 0.01);
        rod(iron, q, at(s, o, h + size * 1.87), 0.018);
      }
    box("ironBlack", s - w * 0.86, s + w * 0.86, o - w * 0.86, o + w * 0.86, h - 0.014, h + 0.014);
    box("ironBlack", s - w * 1.15, s + w * 1.15, o - w * 1.15, o + w * 1.15, h + size * 1.31, h + size * 1.36);
    // Continuous hipped canopy from the lip to the finial.
    const corner = (k: number, r: number, y: number) =>
      xyz(at(s + (k === 0 || k === 3 ? -r : r), o + (k < 2 ? -r : r), h + size * y));
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      iron.quad(
        corner(j, w * 1.15, 1.36),
        corner(i, w * 1.15, 1.36),
        corner(i, 0.018, 1.86),
        corner(j, 0.018, 1.86),
      );
    }
    rod(iron, at(s, o, h + size * 1.72), at(s, o, h + size * 2.07), 0.035, 0.012);
  }
  // IMG_2273, 3093. Grilles wrap around the projecting red sill.
  function grille(s: number, o: number, w: number, y: number, h: number) {
    const l = s - w / 2,
      r = s + w / 2;
    box("painted", l - 0.055, r + 0.055, o - 0.19, o + 0.08, y - 0.19, y);
    box("terracotta", l - 0.05, r + 0.05, o - 0.205, o + 0.12, y, y + 0.032);
    box("painted", l - 0.07, r + 0.07, o - 0.18, o + 0.08, h, h + 0.085);
    box("painted", l - 0.105, r + 0.105, o - 0.21, o + 0.04, h + 0.085, h + 0.14);
    const count = Math.round(w / 0.109);
    for (let i = 0; i <= count; i++) {
      const x = l + (i * w) / count;
      box("ironGreen", x - 0.009, x + 0.009, o - 0.169, o - 0.15, y + 0.03, h);
    }
    for (const z of [y + 0.08, y + 0.48, y + 0.56, h - 0.55, h - 0.47, h - 0.04]) {
      box("ironGreen", l - 0.012, r + 0.012, o - 0.178, o - 0.153, z, z + 0.021);
      for (const x of [l, r]) box("ironGreen", x - 0.011, x + 0.011, o - 0.16, o + 0.06, z, z + 0.021);
    }
  }
  windows.forEach(({ s, face: o, width: w, sill: y, head: h }, i) => {
    if (i)
      for (const k of [-1, 1]) {
        const x = s + k * w * 0.25;
        box("timberBench", x - w * 0.245, x + w * 0.245, o + 0.077, o + 0.122, y, h);
        for (const edge of [-1, 1]) {
          const j = x + edge * (w * 0.25 - 0.032);
          box("timberDark", j - 0.029, j + 0.029, o + 0.047, o + 0.079, y, h);
        }
        for (let j = y + 0.09; j < h - 0.05; j += 0.055)
          box("timberDark", x - w * 0.25 + 0.061, x + w * 0.25 - 0.061, o + 0.064, o + 0.08, j, j + 0.043);
      }
    if (!i) {
      // One closed raised panel behind a plaster reveal. No door sill.
      box("timberBench", s - 0.405, s + 0.405, o + 0.092, o + 0.122, y, h);
      box("timber", s - 0.322, s + 0.322, o + 0.07, o + 0.092, y + 0.092, h - 0.1);
      box("timberBench", s - 0.295, s + 0.295, o + 0.062, o + 0.07, y + 0.123, h - 0.128);
      for (const k of [-1, 1]) {
        const x = s + k * 0.37;
        box("timberDark", x - 0.036, x + 0.036, o + 0.035, o + 0.1, y, h);
      }
      for (let j = 0; j < 48; j++) {
        const a = s - 0.48 + j * 0.02;
        box(
          "painted",
          a,
          a + 0.02,
          o - 0.064,
          o + 0.014,
          y - 0.15 - 0.045 * Math.sin((Math.PI * (j % 12)) / 12),
          y,
        );
      }
      box("terracotta", s - 0.5, s + 0.5, o - 0.052, o + 0.119, y - 0.044, y + 0.011);
      for (const k of [-1, 1]) {
        const x = s + k * (w / 2 + 0.055);
        box("painted", x - 0.055, x + 0.055, o - 0.047, o + 0.02, y - 0.14, h + 0.043);
      }
      const hood: P2[] = [[s - hoodHalfWidth, h]];
      for (let j = 0; j < hoodCount; j++) {
        const x = j * hoodPitch - hoodHalfWidth;
        const next = s + ((j + 1) * hoodPitch - hoodHalfWidth);
        const top = 2.59 + 0.122 * Math.cos(5.1 * x);
        hood.push([s + x, top], [next, top]);
        box("painted", s + x, next, 0.804, 1.32, top - 0.006, top + 0.065);
        box("coping", s + x, next, 0.846, 0.99, top - 0.043, top - 0.005);
      }
      hood.push([s + hoodHalfWidth, h]);
      wallPanel(b("stucco"), lane, 0.985, 1.26, hood);
      return;
    }
    // IMG_3093: the bars extend below the smaller recessed window.
    box("stucco", s - w / 2, s + w / 2, o, o + 0.047, y, y + 0.49);
    box("stucco", s - w / 2, s + w / 2, o, o + 0.047, h - 0.23, h);
    box("terracotta", s - w / 2, s + w / 2, o - 0.02, o + 0.06, y + 0.49, y + 0.515);
    // Projecting breast and foot meet the sill and lane (IMG_3093).
    box("stucco", s - w / 2 - 0.035, s + w / 2 + 0.035, o - 0.148, o + 0.005, 0, y - 0.19);
    box("painted", s - w / 2 - 0.05, s + w / 2 + 0.05, o - 0.175, o - 0.14, 0, 0.756);
    grille(s, o, w, y, h);
    box("timberDark", s - 0.48, s + 0.48, o - 0.011, o + 0.025, 4.18, 5.54);
    grille(s, o, 0.96, 4.18, 5.54);
    const x = s + 0.99;
    box("ironBlack", x - 0.05, x + 0.05, o - 0.045, o + 0.02, 2.42, 2.86);
    rod(iron, at(x, o, 2.56), at(x, o - 0.45, 2.56), 0.017);
    for (let j = 0; j < 22; j++) {
      const arc = (t: number) => at(x, o - 0.22 + 0.17 * Math.cos(t), 2.44 + 0.12 * Math.sin(t));
      rod(iron, arc(j * 0.237), arc((j + 1) * 0.237), 0.008);
    }
    for (const d of [0.093, 0.303]) {
      const curl = (a: number) =>
        at(x, o - d + 0.072 * Math.cos(a) * (1 - a / 10), 2.485 + 0.067 * Math.sin(a) * (1 - a / 10));
      for (let k = 0; k < 20; k++) rod(iron, curl(0.3 * k), curl(0.3 * (k + 1)), 0.006);
    }
    lamp(x, o - 0.44, 2.565, 0.225);
  });
  letters(group, box);
  // Local belt courses and short barrel-tile edge visible over the grille.
  for (const [a, c, o] of [
    [15.42, 19.72, 1.13],
    [19.72, 25.65, 0.97],
  ]) {
    box("painted", a, c, o - 0.032, o, 3.52, 3.6);
    box("stucco", a, c, o - 0.12, 1.93, 6.23, 6.36);
    // Bed the exposed tile noses continuously, including the change in setback.
    box("coping", a, c, o - 0.19, o - 0.12, 6.29, 6.36);
    const count = Math.ceil((c - a) / 0.166);
    for (let i = 0; i < count; i++) {
      const s = a + (i + 0.5) * (c - a) / count;
      rod(b("roof"), at(s, o - 0.2, 6.39), at(s, 1.95, 6.54), 0.083, 0.071, 10);
    }
  }
  rod(b("painted"), at(19.63, 1.046, 0.59), at(19.63, 1.046, 6.28), 0.044);
  for (const y of [0.84, 3.48, 5.92]) {
    box("ironGreen", 19.6, 19.66, 1.05, 1.15, y, y + 0.029);
    rod(green, at(19.63, 1.046, y), at(19.63, 1.046, y + 0.029), 0.05, 0.05, 10);
  }
  // 2471 and 3086: raised litter-box pier, adjacent lamp and two grates.
  for (let i = 0; i < 30; i++) {
    const o = -1.93 + i * 0.031;
    const h = 2.02 + 0.14 * Math.sin((i * Math.PI) / 30);
    box("stucco", 8.84, 9.16, o, o + 0.031, 1.97, h);
    box("painted", 8.8, 9.2, o, o + 0.031, h - 0.01, h + 0.042);
  }
  box("painted", 9.15, 9.39, -1.66, -1.3, 1.27, 1.73);
  box("ironGreen", 9.16, 9.395, -1.665, -1.295, 1.73, 1.86);
  box("ironBlack", 9.395, 9.4, -1.625, -1.335, 1.738, 1.811);
  box("ironGreen", 9.16, 9.44, -1.68, -1.28, 1.856, 1.89);
  rod(green, at(9.58, -1.88, 1.05), at(9.58, -1.88, 3.58), 0.057, 0.034, 10);
  rod(green, at(9.58, -1.88, 1.05), at(9.58, -1.88, 1.37), 0.14, 0.07, 10);
  lamp(9.58, -1.88, 3.57, 0.29);
  for (let i = 0; i <= 30; i++) {
    const o = -0.905 + i * 0.0314;
    box("steel", 10.046, 10.152, o, o + 0.006, 0.577, 0.581);
  }
  for (let j = 0; j < 3; j++)
    for (let k = 0; k < 2; k++)
      box("ironBlack", 10.11 + j * 0.06, 10.14 + j * 0.06, -1.26 + 0.11 * k, -1.17 + 0.11 * k, 0.578, 0.581);
  // Gridded service lid follows the incline, not a horizontal block.
  function panel(key: keyof Mats, a: number, c: number, l: number, r: number, h: number) {
    const p = (s: number, o: number) => xyz(at(s, o, level(s) + h));
    const rim = [p(a, l), p(a, r), p(c, r), p(c, l)];
    b(key).quad(rim[0], rim[1], rim[2], rim[3]);
    // Seat each casting in the slope. The raised ribs start on the insert.
    const depth = h <= 0.005 ? h + 0.001 : h - 0.0049;
    for (let i = 0; i < 4; i++) {
      const u = rim[i], v = rim[(i + 1) % 4];
      b(key).quad([u[0], u[1] - depth, u[2]], [v[0], v[1] - depth, v[2]], v, u);
    }
  }
  panel("ironBlack", 8.51, 8.89, -0.514, -0.124, 0.003);
  panel("pot", 8.52, 8.88, -0.503, -0.137, 0.005);
  for (let i = 0; i < 19; i++) panel("terracotta", 8.535 + 0.018 * i, 8.539 + 0.018 * i, -0.49, -0.15, 0.006);
  panel("ironBlack", 8.69, 8.71, -0.33, -0.31, 0.008);
  // IMG_3094: paired rectangular covers at the mouth, smaller ribbed box
  // across the next joint beyond the east jamb. Offsets are estimates.
  for (const [s, o, length, width] of [
    [13.35, 0.36, 0.41, 0.41],
    [28.24, 0.36, 0.308, 0.51],
    [28.6, 0.36, 0.308, 0.51],
    [29.14, 0.36, 0.19, 0.36],
  ]) {
    const l = o - width / 2,
      r = o + width / 2,
      a = s - length / 2,
      c = s + length / 2;
    panel("ironBlack", a, c, l, r, 0.003);
    panel(s < 15 ? "coping" : "ironGreen", a + 0.012, c - 0.012, l + 0.012, r - 0.012, 0.005);
    if (s > 15) {
      for (let t = l + 0.025; t < r - 0.018; t += 0.016)
        panel("ironBlack", a + 0.018, c - 0.018, t, t + 0.005, 0.0065);
      if (s < 29)
        for (let t = a + 0.025; t < c - 0.018; t += 0.022)
          panel("ironBlack", t, t + 0.004, l + 0.018, r - 0.018, 0.0075);
      for (const offset of [-0.019, 0.019])
        panel("ironBlack", s - 0.01, s + 0.01, o + offset - 0.015, o + offset + 0.015, 0.009);
    } else panel("ironBlack", s - 0.013, s + 0.013, o - 0.011, o + 0.011, 0.007);
  }
}
