import { fork as daliFork, mouth } from "../D2/plan";
import { eva } from "../../render/materials/paving";
import { toLocal, toWorld } from "../../util/geom";
import { EVA } from "../../scene/site";
import { slab, moulding } from "../../util/solid";
import { porchMat } from "./finishes";
import { garden } from "./garden";
import { fittings } from "./details";
import { paving, lime, mulch } from "./surfaces";
import * as THREE from "three";
import type { Mats } from "../../scene/materials";
import { MeshBuilder, type V3 } from "../../util/mesh";
import { axis, end, floor, gateBedBack, offset, stations } from "./plan";

export function buildW2(m: Mats, density = 1, includeGarden = true) {
  const group = new THREE.Group();
  group.name = "W2";
  group.position.set(axis.ox, 0, axis.oz);
  group.rotation.y = Math.atan2(-axis.az, axis.ax);
  const clay = paving(),
    plaster = lime(),
    earth = mulch();
  const banks = new Map<THREE.Material, MeshBuilder>();
  function batch(mat: THREE.Material) {
    if (!banks.has(mat)) banks.set(mat, new MeshBuilder());
    return banks.get(mat)!;
  }
  function box(mat: THREE.Material, a: number, b: number, c: number, d: number, y: number, h: number) {
    batch(mat).box(a, y, c, b, h, d);
  }
  function strip(
    mat: THREE.Material,
    a: number,
    b: number,
    c: number,
    d: number,
    lift = 0,
    follow = false,
  ) {
    const points = [a, ...stations.filter((t) => t > a && t < b), b];
    function v(s: number, t: number): V3 {
      return [s, floor(s) + lift, t + (follow ? offset(s) : 0)];
    }
    for (let i = 1; i < points.length; i++) {
      const u = points[i - 1],
        w = points[i];
      batch(mat).quadUV(v(u, c), v(u, d), v(w, d), v(w, c), [u, c], [u, d], [w, d], [w, c]);
    }
  }
  let start = 0;
  for (const s of eva.drains) {
    strip(clay, start, s - eva.drainHalfWidth, -1, 1);
    strip(m.ironBlack, s - eva.drainHalfWidth, s + eva.drainHalfWidth, -1, 1);
    start = s + eva.drainHalfWidth;
  }
  strip(clay, start, end, -1, 1, 0, true);
  // Same landing corners and elevations as B0, now sharing the clay lattice.
  const landing = (t: number): V3 => {
    const [s, c] = toLocal(axis, ...toWorld(EVA, eva.ramp.end, -t));
    return [s, 0.5, c];
  };
  batch(clay).quadUV(
    [end, floor(end), offset(end) - 1],
    [end, floor(end), offset(end) + 1],
    landing(1.05),
    landing(-1.05),
    [end, -1],
    [end, 1],
    [end + eva.gate - eva.ramp.end, 1.05],
    [end + eva.gate - eva.ramp.end, -1.05],
  );
  strip(m.lawn, 0, 9.9, -6, -1, 0.07);
  // Separate garden cutouts. The gate paths continue at lane grade.
  for (const [a, b, w] of [
    [0, mouth, 3.6],
    [daliFork[1], 5.95, 3.6],
    [7.05, 15.19, 3.6],
    [15.19, 18.9, 4.63],
    [20.5, 24.24, 4.63],
  ])
    strip(earth, a, b, 1, w, 0.06);
  for (const [a, b, w] of [
    [5.95, 7.05, 3.6],
    [18.9, 20.5, 4.63],
  ]) {
    strip(clay, a, b, 1, w);
    for (const x of [a - 0.11, b]) box(plaster, x, x + 0.11, 1.1, w, 0.25, floor(x) + 0.115);
  }
  strip(clay, 20.78, 23.61, -1.5, -1);
  strip(clay, 11.45, 16.3, -1.82, -1);
  strip(clay, 9.9, 11.45, -5.15, -1);
  box(plaster, 9.79, 9.9, -6, -1, 0.26, floor(9.9) + 0.12);
  strip(earth, 9.9, 11.45, -6, -5.15, 0.06);
  box(plaster, 9.9, 11.45, -5.25, -5.15, 0.26, 0.918);
  strip(clay, 24.24, 29.5, 1, 1.24);
  box(plaster, 24.32, 28.55, 1.21, 3.24, 0.3, 0.67);
  // IMG_2706–07, 2553. Boundary stepped back to a second garden entrance.
  function wall(a: number, b: number, c: number, d: number, h = 2) {
    box(plaster, a, b, c, d, 0, floor((a + b) / 2) + h);
  }
  wall(2.9, 3.12, 3.6, 10.1);
  for (const s of [6.5, 10.84, 15.19]) wall(s, s + 0.19, 3.71, 10.4, 1.86);
  wall(2.9, 6.025, 3.49, 3.71);
  wall(6.975, 15.19, 3.49, 3.71);
  wall(15.19, 15.41, 3.6, 4.72);
  wall(15.19, 18.9, 4.51, 4.73);
  wall(20.5, 24.25, 4.51, 4.73);
  box(m.timber, 6.025, 6.975, 3.58, 3.67, 0.73, 2.69);
  box(m.timber, 18.9, 20.5, 4.54, 4.65, 0.6, 2.68);
  // Continuous lime return behind the two shutter bays on the garden side.
  wall(11.66, 11.86, -6.35, -1.801, 5.7);
  wall(11.45, 11.69, -6.2, -5.075);
  wall(11.45, 11.69, -4.125, -1.78);
  box(m.timber, 11.54, 11.64, -5.075, -4.125, 0.8, 2.75);
  // Fascia returns and actual voids at the estimated passage and private thresholds.

  wall(11.69, 11.92, -3.52, -1.8, 5.68);
  wall(12.94, 16.3, -3.52, -1.8, 5.68);
  box(m.timberDark, 11.92, 12.94, -3.52, -1.96, 0.72, 2.91);
  box(plaster, 11.92, 12.94, -3.52, -1.8, 2.91, 6.45);
  box(m.terracotta, 11.92, 12.94, -2, -1.77, 0.56, 0.78);
  wall(16.3, 20.78, -3.51, -1.5, 5.65);
  wall(23.61, 29.54, -3.51, -1.49, 5.72);
  box(plaster, 20.78, 23.61, -3.52, -1.49, 3.66, 6.31);
  for (const [a, b] of [
    [16.3, 20.78],
    [23.61, 29.54],
  ]) {
    const c = -1.5;
    box(m.painted, a, b, c, -1, 0, floor(a) + 0.29);
    const y = floor(a) + 0.29;
    box(earth, a + 0.066, b - 0.066, c + 0.01, -1.078, y, y + 0.022);
    box(plaster, a, b, -1.078, -0.992, y, y + 0.067);
    for (const x of [a, b - 0.066]) box(plaster, x, x + 0.066, c, -1.078, y, y + 0.067);
  }
  wall(29.54, 29.68, -3.51, -1.8, 5.77);
  // Stops behind the Middle Pool corner house, whose own front starts at about 34.17.
  wall(32, 34.1, -3.51, -2.27, 5.77);
  box(plaster, 29.68, 32, -3.51, -1.8, 3.13, 6.31);
  // Metric tile skins and solid finished nosings. Profile marks are per
  // face, so no UV threshold can change the material partway across a tile.
  function tread(a: number, b: number, c: number, d: number, low: number, h: number, mode: number = eva.face.tread) {
    const riser = batch(m.terracotta);
    const rim: V3[] = [
      [a, h, c],
      [a, h, d],
      [b, h, d],
      [b, h, c],
    ];
    const foot = rim.map(([s, , z]): V3 => [s, low, z]);
    riser.quad(foot[3], foot[2], foot[1], foot[0]);
    for (let i = 0; i < 4; i++) {
      const next = (i + 1) % 4;
      riser.quad(foot[i], foot[next], rim[next], rim[i]);
    }
    const mesh = batch(clay);
    mesh.seed = mode;
    mesh.quadUV([a, h, c], [a, h, d], [b, h, d], [b, h, c], [a, c], [a, d], [b, d], [b, c]);
    mesh.seed = eva.face.lane;
  }
  tread(29.68, 32, -3.51, -1.8, 0.3, 0.82, eva.face.porch);
  box(m.painted, 29.68, 30.82, -1.8, -1.25, 0.3, 0.68);
  box(m.painted, 29.68, 30.82, -1.8, -1.57, 0.68, 0.804);
  tread(29.68, 30.82, -1.57, -1.235, 0.68, 0.696);
  tread(29.68, 30.82, -1.8, -1.56, 0.804, 0.82);
  // IMG_2709. The mat has a visible toe above the aggregate, with
  // a solid backing. Keep its full footprint outside the public lane.
  const toe = (s: number, lift: number): V3 => [s, floor(s) + lift, offset(s) - 1];
  const profile = (lift: number, back: number): [V3, V3, V3, V3] => [
    [30.82, back, -1.8], toe(30.82, lift), toe(32, lift), [32, back, -1.8],
  ];
  slab(batch(m.painted), profile(0, 0.805), 0, 0.32);
  const mat = porchMat();
  mat.name = "porch-mat";
  slab(batch(mat), profile(0.015, 0.82), 0.015);
  // Cut the apron at the stair toes and carry the longitudinal joints through.
  for (const [a, b, c] of [
    [29.54, 29.68, -1.81],
    [29.68, 30.82, -1.25],
  ]) {
    const v = (s: number, t: number): V3 => [s, floor(s), t];
    const edge = (s: number) => offset(s) - 1;
    batch(clay).quadUV(
      v(a, c),
      v(a, edge(a)),
      v(b, edge(b)),
      v(b, c),
      [a, c - offset(a)],
      [a, -1],
      [b, -1],
      [b, c - offset(b)],
    );
  }
  function bed(a: number, b: number, front: number, back: number, h: number, mat: THREE.Material) {
    const v = (s: number, c: number): V3 => [s, floor(s) + h, c];
    slab(
      batch(mat),
      [v(a, back), v(a, offset(a) - 1 - front), v(b, offset(b) - 1 - front), v(b, back)],
      0,
      0.25,
    );
  }
  const stop = 34.18;
  const edgePoint = (s: number, c: number): V3 => [s, floor(s) + 0.19, c];
  bed(32.08, stop - 0.08, 0, -2.27, 0.17, plaster);
  slab(
    batch(earth),
    [
      edgePoint(32.08, gateBedBack),
      edgePoint(32.08, offset(32.08) - 1.081),
      edgePoint(stop - 0.08, offset(stop - 0.08) - 1.081),
      edgePoint(stop - 0.08, gateBedBack),
    ],
    0.02,
  );
  for (const a of [32, stop - 0.08]) bed(a, a + 0.08, 0, -2.27, 0.24, plaster);
  const edge = (s: number, c: number): V3 => [s, floor(s) + 0.24, offset(s) - 1 - c];
  slab(
    batch(plaster),
    [edge(32.08, 0.081), edge(32.08, 0), edge(stop - 0.08, 0), edge(stop - 0.08, 0.081)],
    0.07,
  );
  bed(stop, end, 0, -1.96, 0.17, plaster);
  wall(34.18, end, -2.32, -1.91, 2.27);
  const length = end - 32.94;
  batch(plaster).obox(32.94 + length / 2, 0.85, 0.985, -0.1724, length * 1.024, 1, 0, 2.78);
  strip(clay, 29.5, end, 1, 1.5, 0, true);

  // IMG_2708: low wall and separate timber gate before the stair recess.
  wall(24.24, 25.01, 1.04, 1.23, 2.08);
  wall(26.02, 28.65, 1.04, 1.23, 2.08);
  wall(24.24, 24.44, 1.23, 3.43, 2.08);
  wall(24.24, 28.65, 3.14, 3.43, 5.68);
  box(m.timberDark, 25.01, 26.02, 1.14, 1.24, 0.5, 2.68);
  moulding(
    batch(m.painted),
    Array.from({ length: 31 }, (_, i) => {
      const s = 24.82 + i * 0.047,
        h = 2.91 - 0.31 * (s - 25.5) ** 2;
      return [
        [s, 2.66, 0.98],
        [s, h, 0.98],
        [s, h, 1.32],
        [s, 2.66, 1.32],
      ];
    }),
  );
  for (const x of [24.9, 26.02]) box(plaster, x, x + 0.11, 0.986, 1.31, 0.32, 2.69);
  for (const [a, b] of [
    [24.24, 24.9],
    [26.13, 28.42],
  ])
    box(plaster, a, b, 1.006, 1.262, 2.61, 2.716);
  box(plaster, 24.207, 24.47, 1.262, 3.19, 2.61, 2.716);
  wall(29.84, 32.04, 0.99, 3.43, 5.68);
  box(plaster, 28.65, 29.84, 1.04, 3.42, 3.01, 6.26);
  box(m.timberDark, 28.65, 29.84, 1.92, 3.42, 0.45, 3.01);
  box(m.painted, 28.65, 29.84, 0.93, 1.96, 0.45, 0.71);
  box(m.painted, 28.65, 29.84, 1.22, 1.96, 0.71, 0.87);
  box(plaster, 28.42, 28.65, 1.04, 3.43, 0.42, 6.26);
  box(m.timberDark, 32.04, 32.94, 0.61, 3.42, 0.45, 2.7);
  box(plaster, 32.04, 32.94, 0.46, 3.42, 2.7, 6.26);
  box(m.terracotta, 32.04, 32.94, 0.43, 0.66, 0.4, 0.57);
  box(plaster, 31.91, 32.04, 0.46, 1.02, 0.31, 6.26);
  box(plaster, 32.94, 33.05, 0.44, 1.03, 0.31, 6.26);
  tread(28.65, 29.84, 0.918, 1.23, 0.71, 0.725);
  tread(28.65, 29.84, 1.216, 1.96, 0.87, 0.885);
  fittings(m, batch, box);
  if (includeGarden) garden(batch, m, density);
  for (const [mat, b] of banks) {
    const mesh = new THREE.Mesh(b.build(), mat);
    mesh.name =
      mat === clay
        ? "W2-clay"
        : mat === plaster
          ? "W2-lime"
          : mat === earth
            ? "W2-earth"
            : "W2-" + (Object.keys(m).find((k) => m[k as keyof Mats] === mat) ?? (mat.name || "leaves"));
    mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
  }
  return group;
}

// Use the same local frame and seed as the standalone construction fixture.
export function buildEvaGarden(m: Mats, density: number) {
  const group = new THREE.Group();
  group.name = "W2-planting";
  group.position.set(axis.ox, 0, axis.oz);
  group.rotation.y = Math.atan2(-axis.az, axis.ax);
  const banks = new Map<THREE.Material, MeshBuilder>();
  garden(mat => {
    if (!banks.has(mat)) banks.set(mat, new MeshBuilder());
    return banks.get(mat)!;
  }, m, density);
  const shared = new Set<THREE.Material>(Object.values(m));
  const meshes = Array.from(banks, ([mat,b]) => {
    const mesh = new THREE.Mesh(b.build(), mat);
    mesh.name = "W2-" + (Object.keys(m).find(k => m[k as keyof Mats] === mat) ?? "leaves");
    mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
    return mesh;
  });
  banks.clear();
  group.userData.dispose = () => {
    group.removeFromParent();
    for (const mesh of meshes) {
      mesh.geometry.dispose();
      if (!shared.has(mesh.material)) mesh.material.dispose();
    }
  };
  return group;
}
