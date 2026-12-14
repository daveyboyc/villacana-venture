import { toLocal, toWorld } from "../../util/geom";
import { EVA } from "../../scene/site";
import { garden } from "./garden";
import { fittings } from "./details";
import { paving, lime, mulch } from "./surfaces";
import * as THREE from "three";
import type { Mats } from "../../scene/materials";
import { MeshBuilder, type V3 } from "../../util/mesh";
import { axis, end, floor, offset, stations } from "./plan";

export function buildW2(m: Mats, density = 1) {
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
  strip(clay, 0, end, -1, 1, 0, true);
  // Same landing corners and elevations as B0, now sharing the clay lattice.
  const landing = (t: number): V3 => {
    const [s, c] = toLocal(axis, ...toWorld(EVA, 2.6, -t));
    return [s, 0.5, c];
  };
  batch(clay).quadUV(
    [end, floor(end), offset(end) - 1],
    [end, floor(end), offset(end) + 1],
    landing(1.05),
    landing(-1.05),
    [end, -1],
    [end, 1],
    [end + 0.85, 1.05],
    [end + 0.85, -1.05],
  );
  strip(m.lawn, 0, 9.9, -6, -1, 0.07);
  strip(earth, 0, 15.19, 1, 3.6, 0.06);
  strip(earth, 15.19, 24.2, 1, 4.8, 0.06);
  strip(clay, 20.78, 23.61, -1.5, -1);
  strip(clay, 11.45, 16.3, -1.82, -1);
  strip(clay, 9.9, 11.48, -6, -1, 0.005);
  strip(clay, 5.95, 7.05, 1, 3.6, 0.065);
  strip(clay, 18.9, 20.5, 1, 4.63, 0.064);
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
  const y = 0.6;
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
    box(m.soil, a + 0.06, b - 0.06, c + 0.02, -1.07, floor(a) + 0.29, floor(a) + 0.3);
  }
  wall(29.54, 29.68, -3.51, -1.8, 5.77);
  wall(32, 34.2, -3.51, -2.27, 5.77);
  box(plaster, 29.68, 32, -3.51, -1.8, 3.13, 6.31);
  box(m.terracotta, 29.68, 32, -3.51, -1.8, y, y + 0.218);
  batch(clay).quadUV(
    [29.68, 0.82, -3.51],
    [29.68, 0.82, -1.8],
    [32, 0.82, -1.8],
    [32, 0.82, -3.51],
    [29.68, -3.51],
    [29.68, -1.8],
    [32, -1.8],
    [32, -3.51],
  );
  box(m.painted, 29.68, 30.82, -1.8, -1.25, 0.5, 0.68);
  box(m.painted, 29.68, 30.82, -1.802, -1.57, 0.68, 0.82);
  for (const [c, d, h] of [
    [-1.58, -1.24, 0.696],
    [-1.8, -1.56, 0.836],
  ]) {
    batch(clay).quadUV(
      [29.67, h, c],
      [29.67, h, d],
      [30.82, h, d],
      [30.82, h, c],
      [29.67, c],
      [29.67, d],
      [30.82, d],
      [30.82, c],
    );
  }
  batch(m.rubber).quad([30.82, 0.82, -1.81], [30.82, 0.54, -1.24], [32, 0.54, -1.44], [32, 0.82, -1.81]);
  box(m.painted, 30.82, 32, -1.81, -1.44, 0.38, 0.54);
  batch(m.painted).quad([32, 0.54, -1.44], [32, 0.82, -1.81], [32, 0.53, -1.81], [32, 0.52, -1.44]);
  // The NW bed follows the taper. End against the gate pier, never across it.
  batch(m.soil).quad(
    [32, 0.71, -2.29],
    [32, 0.71, -1 + offset(32)],
    [end, 0.687, -1 + offset(end)],
    [end, 0.687, -2.29],
  );
  batch(m.painted).quad(
    [32, 0.4, -1 + offset(32)],
    [end, 0.4, -1 + offset(end)],
    [end, floor(end) + 0.18, -1 + offset(end)],
    [32, floor(32) + 0.18, -1 + offset(32)],
  );
  wall(34.18, end, -2.32, -1.91, 2.27);
  const length = end - 32.94;
  batch(plaster).obox(32.94 + length / 2, 0.85, 0.985, -0.1724, length * 1.024, 1, 0, 2.78);
  strip(clay, 29.5, end, 1, 1.5, 0, true);
  strip(clay, 29.5, 32, -1.43, -1, 0, true);
  // IMG_2708: low wall and separate timber gate before the stair recess.
  wall(24.24, 25.01, 1.04, 1.23, 2.08);
  wall(26.02, 28.65, 1.04, 1.23, 2.08);
  wall(24.24, 24.44, 1.23, 3.43, 2.08);
  wall(24.24, 28.65, 3.14, 3.43, 5.68);
  box(m.timberDark, 25.01, 26.02, 1.14, 1.24, 0.5, 2.68);
  for (let i = 0; i < 30; i++) {
    const s = 24.82 + i * 0.047;
    box(m.painted, s, s + 0.047, 0.98, 1.32, 2.66, 2.91 - 0.31 * (s - 25.5) ** 2);
  }
  wall(29.84, 32.04, 0.99, 3.43, 5.68);
  box(plaster, 28.65, 29.84, 1.04, 3.42, 3.01, 6.26);
  box(m.timberDark, 28.65, 29.84, 1.92, 3.42, 0.45, 3.01);
  box(m.painted, 28.65, 29.84, 0.93, 1.96, 0.45, 0.71);
  box(m.painted, 28.65, 29.84, 1.22, 1.96, 0.71, 0.87);
  box(plaster, 28.42, 28.65, 1.04, 3.43, 0.42, 6.26);
  box(m.timberDark, 32.04, 32.94, 0.61, 3.42, 0.45, 2.7);
  box(plaster, 32.04, 32.94, 0.46, 3.42, 2.7, 6.26);
  box(m.terracotta, 32.04, 32.94, 0.43, 0.66, 0.4, 0.57);
  // D2 owns the tangent arc. The transverse drains are independent of that arc.
  for (const s of [0.45, 26.08]) strip(m.ironBlack, s - 0.066, s + 0.066, -1, 1, 0.002);
  fittings(m, batch, box);
  garden(batch, m, density);
  for (const [mat, b] of banks) {
    const mesh = new THREE.Mesh(b.build(), mat);
    mesh.name =
      mat === clay
        ? "W2-clay"
        : mat === plaster
          ? "W2-lime"
          : mat === earth
            ? "W2-earth"
            : "W2-" + (Object.keys(m).find((k) => m[k as keyof Mats] === mat) ?? "leaves");
    mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
  }
  return group;
}
