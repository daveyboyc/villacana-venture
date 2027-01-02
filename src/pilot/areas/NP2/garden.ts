import { DoubleSide, Group, Mesh, MeshStandardMaterial, Vector3 } from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { Planting } from "../../kit/planting";
import type { P2 } from "../../util/geom";
import { MeshBuilder } from "../../util/mesh";
import type { Mats } from "../../scene/materials";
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

// The scene copies the patio list for authored lawn. The mesh clearance
// index alone only applies on fallback terrain. Keep #715 access at the
// reviewed furniture and reserve only the three new free-standing objects.
export const stops: Stop[] = [
  { x: lamp[0], z: lamp[1], r: .12 },
  ...pots.map(({ at: [x, z], r }) => ({ x, z, r })),
];

export function garden(group: Group, M: Mats, iron: MeshBuilder, clay: MeshBuilder) {
  // Each fixture owns its parts, including the post cap and planter lip.
  const fixture = (name: string) => {
    const root = new Group();
    root.name = "NP2-patio-" + name;
    group.add(root);
    return (b: MeshBuilder, mat: keyof Mats) => {
      const m = new Mesh(b.build(), M[mat]);
      m.name = mat;
      m.userData.walkSolid = true;
      m.castShadow = m.receiveShadow = true;
      root.add(m);
    };
  };
  const plants = new Planting(3168);
  const point = ([x, z]: P2, y: number) => new Vector3(x, y, z);
  const round = (b: MeshBuilder, at: P2, base: number, top: number, r: number, end = r) =>
    rod(b, point(at, base), point(at, top), r, end, 12);

  // Flange, dark post and rounded translucent-looking cap. No point light.
  const post = new MeshBuilder(), cap = new MeshBuilder();
  round(post, lamp, 0, .037, .12);
  round(post, lamp, .037, .065, .106, .087);
  round(post, lamp, .065, .335, .087);
  round(post, lamp, .324, .348, .093);
  round(cap, lamp, .348, .497, .081);
  round(cap, lamp, .497, .543, .081, .055);
  round(cap, lamp, .543, .558, .055, .013);

  const light = fixture("bollard");
  light(post, "ironBlack");
  light(cap, "painted");

  const pot = (at: P2, base: number, r: number, h: number, vessel: MeshBuilder) => {
    const y = base + h;
    round(vessel, at, base, base + .035, r * .72);
    round(vessel, at, base + .035, y - .04, r * .69, r * .93);
    round(vessel, at, y - .04, y, r);
    round(iron, at, y, y + .004, r * .88);
    // Woody forks visibly join the soil and the kit's leaf sprays.
    for (const s of [-1, 0, 1]) {
      const tip = point(offset(at, s * r * .53, 0), y + r * (s ? .45 : .95));
      rod(iron, point(at, y), tip, .009, .005);
      plants.cover(tip, new Vector3(r * .61, r * .64, r * .64));
    }
  };
  for (const p of pots) {
    const vessel = new MeshBuilder();
    pot(p.at, 0, p.r, p.h, vessel);
    fixture("pot")(vessel, "pot");
  }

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
  pot(basket, 1.265, .135, .135, clay);

  // Keep the gate path open. Layer the existing plumbago and the base of
  // the west climber, then break up the hard lower edges of the east screens.
  for (const u of [-1, -.78, .85, 1.17, 1.45, 1.75, 2.07, 2.38]) {
    plants.cover(point(here(u, .38), .01), new Vector3(.26, .24 + .09 * Math.sin(5 * u), .24));
  }
  plants.cover(point([-192.16, 29.12], .01), new Vector3(.33, .48, .34));
  for (const [i, u] of [[0, -.83], [0, -.47], [1, -2.9], [1, -2.55]]) {
    plants.cover(point(offset(trees[i].at, u, -.27), .01), new Vector3(.25, .24, .23));
  }
  const cover = plants.takeGeometry();
  const { color, position } = cover.attributes;
  // Tint both triangles of a leaf, keeping the basket separate from
  // the pale clusters on the plumbago at the two jambs.
  for (let i = 0; i < position.count; i += 6) {
    const x = position.getX(i), y = position.getY(i);
    if (x > -180 || x < -184) continue;
    if (y > 1.4 && i % 5 < 2) {
      for (let k = i; k < i + 6; k++) color.setXYZ(k, .6, .026, .089);
    } else if (y > .15 && y < .4 && i % 11 === 0) {
      for (let k = i; k < i + 6; k++) color.setXYZ(k, .39, .46, .83);
    }
  }

  // IMG_2206/08. Let the woody canes carry the existing high spray down
  // the short return, with uneven growth above the gate's right jamb.
  // The kit grows along +X from x=-.97, so turn the roots towards the lawn.
  const vine = (at: P2, yaw: number, height: number) => {
    plants.vine(0, 0);
    return plants.takeGeometry().translate(.97, 0, 0).scale(1, height / 2.38, 1)
      .rotateY(yaw).translate(at[0], 0, at[1]);
  };
  const greenery = mergeGeometries([
    cover,
    vine([-184.38, 29.57], Math.PI / 2, 1.71),
    vine([-183.87, 29.61], Math.PI / 2, 2.04),
    vine(here(-1.02, .19), Math.PI / 2 - turn, 1.82),
  ]);
  const leaves = new Mesh(greenery, new MeshStandardMaterial({ vertexColors: true, roughness: .86, side: DoubleSide }));
  leaves.name = "NP2-patio-planting";
  leaves.receiveShadow = true;
  const planting = new Group();
  planting.add(leaves);
  bindCoastMaterials(planting);
  group.add(planting);
}
