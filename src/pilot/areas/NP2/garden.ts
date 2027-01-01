import { Group, Mesh, MeshStandardMaterial, Vector3 } from "three";
import { Planting } from "../../kit/planting";
import type { P2 } from "../../util/geom";
import type { MeshBuilder } from "../../util/mesh";
import { bindCoastMaterials } from "../P2/materials";
import { rod } from "../W1/forms";
import { furniture, patioWalls, trees } from "./plan";

type Stop = { x: number; z: number; r: number };

// Work from the reviewed furniture axes. The near pollard in IMG_3168
// lines up with a short light just in front of it on the grass.
const angle = furniture.find(f => f.kind === "table" && f.chairs === 4)!.angle;
function offset([x, z]: P2, u: number, v: number, turn = angle): P2 {
  const a = Math.cos(turn), b = Math.sin(turn);
  return [x + a * u - b * v, z + b * u + a * v];
}
const lamp = offset(trees[0].at, -.08, .95);
// Inferred grouping by the end return, away from the chairs and tree.
const pots = [
  { at: offset(trees[1].at, .87, -1.56), r: .215, h: .41 },
  { at: offset(trees[1].at, .91, -1.04), r: .16, h: .285 },
];

// The authored lawn does not consult the fallback mesh index. Cover each
// seat and rail without boxing off the garden or the gaps between settings.
export function patioStops() {
  const stops: Stop[] = [];
  const stop = ([x, z]: P2, r: number) => stops.push({ x, z, r });
  stop(lamp, .12);
  for (const p of pots) stop(p.at, p.r);
  for (const { at, angle, kind, chairs } of furniture) {
    const place = (u: number, v: number, r: number) => stop(offset(at, u, v, angle), r);
    if (kind === "table") {
      const long = chairs === 6;
      for (const u of long ? [-.62, 0, .62] : [-.32, .32]) {
        place(u, 0, .4);
        for (const side of [-1, 1]) place(u, side * .72, .27);
      }
    } else if (kind === "lounger") {
      for (const u of [-.68, -.22, .22, .66]) place(u, 0, .34);
    } else if (kind === "bistro") {
      place(0, 0, .4);
      for (const side of [-1, 1]) place(side * .72, 0, .28);
    } else if (kind === "parasol") stop(at, .22);
  }
  return stops;
}

export function garden(group: Group, iron: MeshBuilder, white: MeshBuilder, clay: MeshBuilder) {
  const plants = new Planting(3168);
  const point = ([x, z]: P2, y: number) => new Vector3(x, y, z);
  const round = (b: MeshBuilder, at: P2, base: number, top: number, r: number, end = r) =>
    rod(b, point(at, base), point(at, top), r, end, 12);

  // Flange, dark post and rounded translucent-looking cap. No point light.
  round(iron, lamp, -.05, .037, .12);
  round(iron, lamp, .037, .065, .106, .087);
  round(iron, lamp, .065, .335, .087);
  round(iron, lamp, .324, .348, .093);
  round(white, lamp, .348, .497, .081);
  round(white, lamp, .497, .543, .081, .055);
  round(white, lamp, .543, .558, .055, .013);

  const pot = (at: P2, base: number, r: number, h: number) => {
    const y = base + h;
    round(clay, at, base, base + .035, r * .72);
    round(clay, at, base + .035, y - .04, r * .69, r * .93);
    round(clay, at, y - .04, y, r);
    round(iron, at, y, y + .004, r * .88);
    // Woody forks visibly join the soil and the kit's leaf sprays.
    for (const s of [-1, 0, 1]) {
      const tip = point(offset(at, s * r * .53, 0), y + r * (s ? .45 : .95));
      rod(iron, point(at, y), tip, .009, .005);
      plants.cover(tip, new Vector3(r * .61, r * .64, r * .64));
    }
  };
  for (const p of pots) pot(p.at, 0, p.r, p.h);

  // IMG_2208. Hanging basket to the right when looking into the east
  // gate. A bent arm goes into the plaster and carries both sides.
  const wall = patioWalls.find(w => w.gate?.id === "west-patio-gate-2")!;
  const [x, z] = wall.from, turn = Math.atan2(wall.to[1] - z, wall.to[0] - x);
  const along = (wall.gate!.at[0] - x) * Math.cos(turn) + (wall.gate!.at[1] - z) * Math.sin(turn);
  const here = (u: number, v: number) => offset(wall.from, along + u, -v, turn);
  const basket = here(-.68, .26), hook = point(basket, 1.66);
  rod(iron, point(here(-.68, .075), 1.66), hook, .014);
  rod(iron, point(here(-.68, .09), 1.5), hook, .012);
  for (const u of [-.79, -.57]) rod(iron, hook, point(here(u, .26), 1.39), .005);
  pot(basket, 1.265, .135, .135);

  // Keep the gate path open. Layer the existing plumbago and the base of
  // the west climber, then break up the hard lower edges of the east screens.
  for (const u of [-1, -.78, .85, 1.17, 1.45, 1.75, 2.07, 2.38]) {
    plants.cover(point(here(u, .38), .01), new Vector3(.26, .24 + .09 * Math.sin(5 * u), .24));
  }
  plants.cover(point([-192.16, 29.12], .01), new Vector3(.33, .48, .34));
  for (const [i, u] of [[0, -.83], [0, -.47], [1, -2.9], [1, -2.55]]) {
    plants.cover(point(offset(trees[i].at, u, -.27), .01), new Vector3(.25, .24, .23));
  }
  const geometry = plants.takeGeometry();
  const { color, position } = geometry.attributes;
  for (let i = 0; i < position.count; i += 3) {
    const x = position.getX(i), y = position.getY(i);
    const bloom = x < -180 && y > 1.4;
    if (bloom && i % 5 < 2) for (let k = i; k < i + 3; k++) color.setXYZ(k, .6, .026, .089);
  }
  const leaves = new Mesh(geometry, new MeshStandardMaterial({ vertexColors: true, roughness: .86, side: 2 }));
  leaves.name = "NP2-patio-planting";
  leaves.receiveShadow = true;
  const planting = new Group();
  planting.add(leaves);
  bindCoastMaterials(planting);
  group.add(planting);
}
