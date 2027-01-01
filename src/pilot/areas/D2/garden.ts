import { Group, Mesh, Vector3 } from "three";
import plan from "../../../../data/streets/dali.json";
import { addStreetKit } from "../../kit/streets";
import type { Mats } from "../../scene/materials";
import { MeshBuilder, type V3 } from "../../util/mesh";
import { lerp } from "../../util/geom";
import { slab } from "../../util/solid";
import { lane, point } from "../W1/plan";
import { rod } from "../W1/forms";
import { paving } from "../W2/surfaces";
import { local, stripSurface } from "./plan";
import { climbers } from "./climbers";

type Ground = (x: number, z: number) => number;

// The access layer supplies the actual walking grade here. D2's road and
// W1's apron use different datums from the ground behind the parked cars.
// Keep the kit, footing samples and collision triangles in the same frame.
export function addDaliGarden(parent: Group, m: Mats, terrain: Ground) {
  const group = new Group();
  group.name = plan.scene;
  group.position.set(lane.ox, 0, lane.oz);
  group.rotation.y = Math.atan2(-lane.cz, lane.cx);
  const ground = (x: number, z: number) => terrain(...point(-z, x));
  addStreetKit(group, ground);
  group.name = "D2-garden";
  parent.add(group);

  const tile = new MeshBuilder(),
    lawn = new MeshBuilder(),
    lime = new MeshBuilder();
  const soil = new MeshBuilder(),
    iron = new MeshBuilder(),
    globe = new MeshBuilder();
  const timber = new MeshBuilder(),
    tiles = new MeshBuilder();
  const meshes = [
    ["tiles", tile, paving()],
    ["grass", lawn, m.lawn],
    ["lime", lime, m.painted],
    ["earth", soil, m.soil],
    ["lamp", iron, m.ironGreen],
    ["glass", globe, m.lanternPane],
    ["balcony", timber, m.timberDark],
    ["canopy", tiles, m.terracotta],
  ] as const;
  const west = -10.09,
    east = -11.52;
  // Roll the grass down onto the existing D2 bank, clear of the three
  // post pads. Behind the rolled edge match the walking surface so that
  // the coarse backing cannot show through when the Player leaves D2.
  const r0 = local(...point(0, 1))[1],
    dr = local(...point(1, 0))[1];
  function verge(x: number, t: number): V3 {
    const edge = -(8.15 - x * r0) / dr;
    const z = lerp(edge, west, t);
    const foot =
      x < 3.8 ? lerp(0.938, stripSurface(...point(-z, x)), (x - 2.22) / 1.58) : stripSurface(...point(-z, x));
    const blend = Math.min(1, (edge - z) / 0.78);
    return [x, lerp(foot, ground(x, z), blend), z];
  }
  const y = (x: number, z: number) => (x < 2 ? lerp(0.57, ground(2, z), (x - 1.03) / 0.97) : ground(x, z));
  const v = (x: number, z: number, lift = 0): V3 => [x, y(x, z) + lift, z];
  // Four square tiles across with metric joints and a small margin. The
  // Eva grid turns to a different pitch at the steps, so use its lane end
  // throughout this strip, keeping the UV phase continuous across quads.
  function path(a: number, b: number, z0: number, z1: number) {
    const uv = (x: number, z: number): [number, number] => [8 + (z - east) * 1.25, x * 1.25 + 2];
    tile.quadUV(v(a, z0), v(b, z0), v(b, z1), v(a, z1), uv(a, z0), uv(b, z0), uv(b, z1), uv(a, z1));
  }
  function rim(a: number, b: number, z: number, width: number, h: number) {
    slab(lime, [v(a, z, h), v(b, z, h), v(b, z - width, h), v(a, z - width, h)], h + 0.09);
  }
  const end = 40.92;
  const cuts = [1.03, 2, 2.22];
  for (let x = 2.42; x < end - 0.01; x += 0.2) cuts.push(x);
  cuts.push(end);
  for (let i = 1; i < cuts.length; i++) {
    const a = cuts[i - 1],
      b = cuts[i];
    for (let j = 0; j < 4; j++) path(a, b, lerp(west, east, j / 4), lerp(west, east, (j + 1) / 4));
    if (a >= 2.22) {
      for (let j = 0; j < 10; j++) {
        lawn.quad(verge(a, j / 10), verge(b, j / 10), verge(b, (j + 1) / 10), verge(a, (j + 1) / 10));
      }
      rim(a, b, west + 0.12, 0.12, 0.09);
      rim(a, b, west + 0.107, 0.094, 0.103);
    }
    // Close the private side below the screen, including the backs of
    // closed doors when looking diagonally across from the two junctions.
    if (a >= 2) lawn.quad(v(a, east), v(b, east), v(b, -15.6), v(a, -15.6));
  }

  // Return towards W2's existing paved margin beside the Strelitzia.
  // Stop at its kerb. Neither this surface nor the bank grants access.
  for (let i = 0; i < 7; i++) {
    const a = end + i * 0.19,
      b = a + 0.19;
    for (let j = 0; j < 9; j++) path(a, b, lerp(west, -13.1, j / 9), lerp(west, -13.1, (j + 1) / 9));
    rim(a, b, west + 0.12, 0.12, 0.09);
    for (let j = 0; j < 10; j++)
      lawn.quad(verge(a, j / 10), verge(b, j / 10), verge(b, (j + 1) / 10), verge(a, (j + 1) / 10));
  }
  const lip = end + 7 * 0.19;
  for (let j = 0; j < 10; j++) {
    const a = lerp(west, -13.1, j / 10),
      b = lerp(west, -13.1, (j + 1) / 10);
    lime.quad(v(lip, a), v(lip, a, -0.32), v(lip, b, -0.32), v(lip, b));
  }

  // IMG_2555, 3085. A thick cap returns over the wooden leaf. Small
  // kerbed pockets between doors leave a tile landing at each threshold.
  const doors = plan.pieces.filter((p) => p.kind === "door");
  for (const { x } of doors) {
    const h = ground(x, -11.54);
    lime.box(x - 0.57, h + 1.82, -11.72, x + 0.57, h + 2.21, -11.53);
    lime.box(x - 0.68, h + 2.2, -11.78, x + 0.68, h + 2.27, -11.24);
    lime.box(x - 0.62, h + 2.27, -11.75, x + 0.62, h + 2.31, -11.28);
  }
  for (let i = 1; i < doors.length; i++) {
    const a = doors[i - 1].x + 0.82,
      b = doors[i].x - 0.82;
    for (let x = a; x < b; x += 0.25) {
      const t = Math.min(x + 0.25, b);
      rim(x, t, -11.17, 0.065, 0.098);
      soil.quad(v(x, -11.235, 0.065), v(t, -11.235, 0.065), v(t, east, 0.065), v(x, east, 0.065));
    }
    for (const x of [a, b - 0.065]) rim(x, x + 0.065, -11.23, 0.29, 0.098);
  }

  // The timber canopy in IMG_2555 is inferred over the projecting bay.
  // Tie the two brackets into the same shell as the returned railing.
  const balcony = plan.pieces.find((p) => p.kind === "balcony" && p.x === 34.08)!;
  const eave = ground(balcony.x, balcony.z) + balcony.height! + 1.72;
  for (const side of [-1, 1]) {
    const c = balcony.x + side * 0.86;
    timber.box(c - 0.055, eave - 0.05, -14.35, c + 0.055, eave + 0.075, -13.43);
    rod(timber, new Vector3(c, eave - 0.51, -14.32), new Vector3(c, eave, -13.53), 0.045, 0.045, 6);
  }
  timber.box(33.04, eave, -13.58, 35.12, eave + 0.1, -13.47);
  slab(
    tiles,
    [
      [33, eave + 0.15, -13.39],
      [35.16, eave + 0.15, -13.39],
      [35.16, eave + 0.44, -14.35],
      [33, eave + 0.44, -14.35],
    ],
    0.066,
  );
  for (let i = 0; i < 14; i++) {
    const c = 33.065 + i * 0.156;
    rod(tiles, new Vector3(c, eave + 0.155, -13.365), new Vector3(c, eave + 0.445, -14.34), 0.056, 0.046, 8);
  }

  // IMG_3083. A single low, ribbed green light on a flared base beside
  // the kerb. Run the foot into the bank, below both visible ground skins.
  const x = 10.6,
    z = -9.79,
    h = ground(x, z);
  const p = (dy: number) => new Vector3(x, h + dy, z);
  rod(iron, p(-0.4), p(0.055), 0.119, 0.105, 12);
  rod(iron, p(0.055), p(0.28), 0.084, 0.078, 12);
  rod(globe, p(0.275), p(0.465), 0.077, 0.077, 12);
  for (const t of [0.06, 0.26, 0.46]) rod(iron, p(t), p(t + 0.018), 0.09, 0.09, 12);
  for (const [name, b, material] of meshes) {
    const mesh = new Mesh(b.build(), material);
    mesh.name = "D2-garden-" + name;
    mesh.userData.walkSolid = b === iron || b === globe;
    mesh.receiveShadow = true;
    mesh.castShadow = b !== tile && b !== lawn;
    group.add(mesh);
  }
  climbers(
    group,
    m,
    plan.pieces.filter((p) => p.kind === "vine"),
    ground,
  );
}
