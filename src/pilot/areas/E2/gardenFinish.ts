import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { pointInRing } from "../../../geom";
import type { Skeleton } from "../../../types";
import { band, FrontKit, hood, joinery, panel, railing, tileRoof, type Opening } from "../../kit/frontKit";
import { local } from "./views";
import { GardenPlants } from "./gardenPlants";

type Grade = (s: number, d: number) => number;
const west = "6264501UF1366S_part1";
const bend = "6364201UF1366S_part7";
const north = "6365101UF1366N_part2";
const south = "6364401UF1366S_part1";
const far = "6364401UF1366S_part6";

// Inferred detail only. The edge midpoint is the origin, +Z faces the garden.
// Keep the exact registry face even on the shallow angles along Patricia.
function wallFrame(map: Skeleton, id: string, edge: number) {
  const { ring } = map.buildings.find(b => b.id === id)!;
  const a = ring[edge], b = ring[(edge + 1) % ring.length];
  const [x, z] = local(...a), [u, v] = local(...b);
  const length = Math.hypot(u - x, v - z);
  const inward = pointInRing(
    (a[0] + b[0]) / 2 + (a[1] - b[1]) * 0.05 / length,
    (a[1] + b[1]) / 2 + (b[0] - a[0]) * 0.05 / length,
    ring,
  );
  const yaw = Math.atan2(z - v, u - x) + (inward ? Math.PI : 0);
  return new T.Matrix4().makeRotationY(yaw).setPosition((x + u) / 2, 0, (z + v) / 2);
}

// All opaque, untextured kit finishes share one draw and one upright-face
// collision index. Retain the kit's per-tile colours and open barrel backs.
function masonry(kit: FrontKit) {
  const parts: T.BufferGeometry[] = [];
  for (const child of kit.meshes("e2-gardens").children) {
    const { geometry, material } = child as T.Mesh<T.BufferGeometry, T.MeshStandardMaterial>;
    geometry.deleteAttribute("uv");
    if (!geometry.hasAttribute("color")) {
      const rgb = new Float32Array(geometry.attributes.position.count * 3);
      for (let i = 0; i < rgb.length; i += 3) material.color.toArray(rgb, i);
      geometry.setAttribute("color", new T.BufferAttribute(rgb, 3));
    }
    parts.push(geometry);
  }
  const mesh = new T.Mesh(mergeGeometries(parts), new T.MeshStandardMaterial({
    vertexColors: true, roughness: 0.82, side: T.DoubleSide,
  }));
  mesh.name = "e2-garden-returns";
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.userData = { walkSolid: true, confidence: "inferred" };
  return mesh;
}

// IMG_2238, 2498–2500. Bracketed wall plates keep the lower terraces free
// of posts. Deeper rafters and a fine secondary layer of cane give shade.
function pergola(k: FrontKit, width: number, y: number, depth: number) {
  const r = width / 2;
  k.box("timber", [-r, r], [y - 0.16, y], [-0.025, 0.12]);
  k.box("timber", [-r, r], [y - 0.13, y], [depth - 0.22, depth - 0.12]);
  for (const x of [-r + 0.24, r - 0.24]) {
    k.box("timber", [x - 0.05, x + 0.05], [y - 0.5, y], [-0.01, 0.09]);
    const run = depth - 0.23;
    k.put("timber", new T.BoxGeometry(0.08, 0.085, Math.hypot(run, 0.38))
      .rotateX(-Math.atan2(0.38, run)).translate(x, y - 0.295, 0.065 + run / 2));
  }
  const gaps = Math.ceil(width / 0.52);
  for (let i = 0; i <= gaps; i++) {
    const x = (width - 0.14) * (i / gaps - 0.5);
    k.box("timber", [x - 0.04, x + 0.04], [y, y + 0.11], [-0.02, depth]);
  }
  for (let z = 0.04; z < depth - 0.06; z += 0.11)
    k.box("timber", [-r, r], [y + 0.11, y + 0.14], [z, z + 0.055]);
}

// A high vent on short, otherwise blind return faces. No interior or route.
function grille(k: FrontKit, width: number, foot: number) {
  const r = width / 2;
  const o: Opening = {
    s: [-r, r], foot, spring: foot + 0.49, crown: foot + 0.59, kind: "glass", leaves: 2,
  };
  panel(k, [-r - 0.1, r + 0.1], [foot - 0.07, foot + 0.7], 0.14, 0.15, [o]);
  joinery(k, o, 0.14, 0.065);
  hood(k, [-r - 0.15, r + 0.15], foot + 0.68, 0.11, 0.12);
  k.box("white", [-r - 0.13, r + 0.13], [foot - 0.08, foot], [0, 0.21]);
  railing(k, "ironGreen", [[-r, 0.16], [r, 0.16]], [foot, foot + 0.5], { knops: false });
}

export function gardenFinish(map: Skeleton, grade: Grade) {
  const k = new FrontKit();
  const face = (building: string, edge: number) => k.on(wallFrame(map, building, edge));

  // Different rhythms on the two sides. IMG_2491, 2501 and 2567 support
  // short lengths of barrel tile, not a continuous roof over the passage.
  tileRoof(face(west, 17), [-1.88, 1.88], [0.51, 5.67], [0, 5.92]);
  tileRoof(face(west, 27), [-1.98, 1.98], [0.47, 5.71], [0, 5.94]);
  tileRoof(face(north, 37), [-1.89, 2.57], [0.46, 2.71], [0, 2.95]);
  tileRoof(face(far, 10), [-2.54, 0.2], [0.47, 2.69], [0, 2.94]);
  tileRoof(face(bend, 2), [-3.33, -0.21], [0.5, 5.73], [0, 5.98]);
  pergola(face(west, 20), 3.93, 5.57, 1.11);
  pergola(face(west, 30), 3.85, 5.66, 1.32);
  pergola(face("6364201UF1366S_part5", 4), 5.5, 5.6, 1.46);
  pergola(face(south, 4), 5.75, 2.73, 1.18);
  pergola(face(north, 22), 4.65, 2.78, 0.96);
  pergola(face(north, 28), 8.36, 2.74, 1.44);
  pergola(face(south, 0), 4.84, 2.76, 1.06);
  pergola(face(west, 13), 2.24, 5.63, 0.64);
  band(face(west, 12), [-5.05, 5.05], [5.77, 5.94], 0, 0.095);
  band(face(bend, 3), [-3.7, 3.7], [5.73, 5.89], 0, 0.11);
  grille(face(bend, 5), 1.06, 1.96);
  grille(face(north, 3), 0.94, 1.96);
  grille(face(west, 18), 0.63, 3.94);
  grille(face(west, 25), 0.65, 3.81);
  grille(face("6264501UF1366S_part2", 18), 1.12, 3.89);

  // IMG_2489, 2491, 2498 and 2675. Wrap existing beds with short returned
  // walls. Centres and widths follow #863. Stop before the #831 landings.
  function bed(s: number, d: number, direction: number, width: number, depth: number, h: number) {
    const a = width / 2, y = grade(s, d);
    k.on(new T.Matrix4().makeRotationY(direction).setPosition(s, y, d));
    k.box("white", [-a, a], [-0.18, h], [-0.15, 0]);
    k.box("white", [-a - 0.014, a + 0.014], [h, h + 0.045], [-0.165, 0.014]);
    for (const side of [-1, 1]) {
      const x = side * (a - 0.075);
      k.box("white", [x - 0.075, x + 0.075], [-0.18, h], [-depth, -0.15]);
      k.box("white", [x - 0.089, x + 0.089], [h, h + 0.045], [-depth, -0.165]);
    }
  }
  bed(-10.98, 40.56, 0, 2.25, 1.39, 0.43);
  bed(-26.64, 40.8, 0, 2.42, 1.48, 0.57);
  bed(-13.18, 44.82, Math.PI, 3.28, 2.84, 0.46);
  bed(-28.21, 44.68, Math.PI, 4.09, 2.5, 0.57);
  bed(7.54, 44.72, Math.PI, 2.11, 1.52, 0.4);
  bed(14.18, 39.7, 0, 3.72, 2.03, 0.44);
  bed(22.2, 44.48, Math.PI, 3.53, 2.67, 0.5);
  bed(30.46, 40.34, 0, 4.33, 2.33, 0.57);
  bed(35.93, 44.55, Math.PI, 3.28, 1.8, 0.43);

  const garden = new GardenPlants(grade);
  const rose = 0xd32a79, plum = 0xb42f84, cream = 0xffedbc, gold = 0xf3b33e;

  // West and east courts. Keep the centre lawn and the 13 approaches open.
  garden.tree(-32.9, 45.03, 3.73, 2.06);
  garden.tree(-22.91, 40.2, 4.19, 1.52);
  garden.tree(-13.24, 45.57, 3.17, 1.52);
  garden.tree(14.42, 39.13, 3.46, 1.62);
  garden.tree(22.8, 45.27, 3.18, 1.46);
  garden.tree(36.1, 45.51, 3.67, 1.94);
  garden.yucca(-9.73, 45.55, 2.4, 0.78);
  garden.yucca(-26.84, 40.14, 2.53, 0.75);
  garden.yucca(7.4, 45.15, 2.68, 0.79);
  garden.yucca(30.82, 39.92, 2.37, 0.72);
  garden.climber(-5.58, 38.08, 2.44, 1.31, plum);
  garden.climber(-18.51, 38.24, 2.46, 1.57, rose);
  garden.climber(-27.74, 39.55, 2.66, 1.21, cream);
  garden.climber(-1.53, 46.46, 2.68, 0.77, rose);
  garden.climber(1.34, 38.72, 2.38, 1.33, plum);
  garden.climber(11.52, 45.61, 2.48, 1.3, rose);
  garden.climber(25.36, 45.47, 2.52, 1.45, cream);
  garden.climber(34.69, 38.43, 2.46, 1.26, plum);
  for (const [s, d, height, radius] of [
    [-8.72, 38.84, 0.74, 0.37], [-11.46, 40.12, 0.78, 0.43], [-15.4, 38.85, 0.89, 0.36],
    [-20.46, 45.32, 0.74, 0.44], [-28.97, 45.13, 0.66, 0.47], [-13.99, 45.25, 0.71, 0.44],
    [7.16, 39.46, 0.91, 0.38], [8.11, 45.24, 0.76, 0.36], [10.99, 45, 0.83, 0.33],
    [15.23, 39.21, 0.69, 0.38], [22.03, 39.55, 0.81, 0.43], [26.48, 44.81, 0.86, 0.42],
    [30, 39.81, 0.81, 0.42], [35.34, 45.06, 0.69, 0.43],
  ]) garden.mound(s, d, height, radius, gold);

  // Teodoro. Train flowers over existing vine and tub centres. Tall leaves
  // sit behind the tile margins with their stems inside the beds.
  garden.climber(-1.02, 15.19, 2.54, 1.03, rose, true);
  garden.climber(-1.02, 20.01, 2.47, 1.32, cream, true);
  garden.climber(-1.01, 28.41, 2.48, 0.97, plum, true);
  garden.climber(-0.99, 33.84, 2.56, 1.08, rose, true);
  garden.climber(-0.97, 36.42, 2.49, 1, cream, true);
  garden.climber(-0.85, 53.75, 2.58, 1.27, rose, true);
  garden.yucca(-0.97, 6.46, 2.03, 0.55);
  garden.yucca(0.99, 18.76, 2.47, 0.54);
  garden.yucca(1.12, 50.85, 2.77, 0.69);
  garden.yucca(-1.13, 64.72, 2.51, 0.61);
  garden.yucca(1.06, 72.48, 2.33, 0.55);
  for (const [s, d, height] of [
    [-0.94, 3.31, 0.83], [-0.97, 5.42, 0.76], [-0.99, 9.72, 0.78],
    [-0.95, 13.91, 0.89], [0.95, 15.38, 0.91], [0.93, 17.18, 0.94],
    [1, 22.04, 0.93], [0.95, 26.1, 0.73], [0.96, 27.87, 0.77],
    [-0.92, 39.85, 0.78], [0.98, 40.41, 0.64], [-1, 44.76, 0.78], [0.95, 45.22, 0.83],
    [1.08, 48.52, 1.04], [1.07, 52.71, 1.05], [-0.95, 56.45, 0.8],
    [1.05, 58.64, 1.07], [-1, 60.23, 0.85], [-1.08, 63.36, 1.04],
    [0.94, 67.35, 0.77], [-1.07, 69.06, 1.08], [1, 73.61, 0.95],
  ]) garden.mound(s, d, height, 0.29, d % 3 > 1 ? cream : gold);

  return [masonry(k), ...garden.meshes()];
}
