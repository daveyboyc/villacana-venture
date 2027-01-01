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
  const turn = -10.09,
    west = -11.67,
    east = -13.1;
  // Roll the grass down onto the existing D2 bank, clear of the three
  // post pads. Behind the rolled edge match the walking surface so that
  // the coarse backing cannot show through when the Player leaves D2.
  const r0 = local(...point(0, 1))[1],
    dr = local(...point(1, 0))[1];
  function verge(x: number, t: number, margin = west): V3 {
    const edge = -(8.15 - x * r0) / dr;
    const z = lerp(edge, margin, t);
    const foot =
      x < 3.8
        ? lerp(0.938, stripSurface(...point(-z, x)), (x - 2.22) / 1.58)
        : stripSurface(...point(-z, x));
    const blend = Math.min(1, (edge - z) / 0.78);
    return [x, lerp(foot, ground(x, z), blend), z];
  }
  const y = (x: number, z: number) =>
    x < 2 ? lerp(0.57, ground(2, z), (x - 1.03) / 0.97) : ground(x, z);
  const v = (x: number, z: number, lift = 0): V3 => [x, y(x, z) + lift, z];
  // Four square tiles across with metric joints and a small margin. The
  // Eva grid turns to a different pitch at the steps, so use its lane end
  // throughout this strip, keeping the UV phase continuous across quads.
  function path(a: number, b: number, z0: number, z1: number) {
    const uv = (x: number, z: number): [number, number] => [
      8 + (z - east) * 1.25,
      x * 1.25 + 2,
    ];
    tile.quadUV(
      v(a, z0),
      v(b, z0),
      v(b, z1),
      v(a, z1),
      uv(a, z0),
      uv(b, z0),
      uv(b, z1),
      uv(a, z1),
    );
  }
  function rim(a: number, b: number, z: number, width: number, h: number) {
    slab(
      lime,
      [v(a, z, h), v(b, z, h), v(b, z - width, h), v(a, z - width, h)],
      h + 0.09,
    );
  }
  const doors = plan.pieces.filter((p) => p.kind === "door");
  const end = 40.92;
  // Follow the W1 apron past its existing return before turning
  // into the garden. Do not run across the white corner or its drain.
  const cuts = [1.03, 2, 2.22];
  for (let x = 2.42; x < end - 0.01; x += 0.2) cuts.push(x);
  cuts.push(end);
  for (let i = 1; i < cuts.length; i++) {
    const a = cuts[i - 1],
      b = cuts[i];
    // Stay on the apron alignment until past the existing column of
    // foliage. A full-width landing turns towards the projecting bay.
    const outer = a < 14.8 ? turn : west;
    const inner = a < 13.2 ? -11.52 : east;
    for (let j = 0; j < 8; j++)
      path(a, b, lerp(outer, inner, j / 8), lerp(outer, inner, (j + 1) / 8));
    if (a >= 2.22) {
      for (let j = 0; j < 12; j++)
        lawn.quad(
          verge(a, j / 12, outer),
          verge(b, j / 12, outer),
          verge(b, (j + 1) / 12, outer),
          verge(a, (j + 1) / 12, outer),
        );
      rim(a, b, outer + 0.12, 0.12, 0.09);
      rim(a, b, outer + 0.107, 0.094, 0.103);
    }
    // Keep the garden against the existing building line. An independent
    // screen would sever a reachable strip between the street and houses.
    if (a < 3.4) {
      if (a >= 2) lawn.quad(v(a, inner), v(b, inner), v(b, -15.6), v(a, -15.6));
      continue;
    }
    const door = doors.find((p) => Math.abs((a + b) / 2 - p.x) < 0.75);
    const back = door?.z ?? -15.6;
    for (let j = 0; j < 8; j++) {
      const left = lerp(inner, back, j / 8),
        right = lerp(inner, back, (j + 1) / 8);
      if (door) path(a, b, left, right);
      else lawn.quad(v(a, left), v(b, left), v(b, right), v(a, right));
    }
    if (!door) rim(a, b, inner, 0.09, 0.09);
  }

  // Return towards W2's existing paved margin beside the Strelitzia.
  // Stop at its kerb. Neither this surface nor the bank grants access.
  for (let i = 0; i < 7; i++) {
    const a = end + i * 0.19,
      b = a + 0.19;
    for (let j = 0; j < 9; j++)
      path(a, b, lerp(turn, -13.1, j / 9), lerp(turn, -13.1, (j + 1) / 9));
    rim(a, b, turn + 0.12, 0.12, 0.09);
    for (let j = 0; j < 10; j++)
      lawn.quad(
        verge(a, j / 10, turn),
        verge(b, j / 10, turn),
        verge(b, (j + 1) / 10, turn),
        verge(a, (j + 1) / 10, turn),
      );
  }
  const lip = end + 7 * 0.19;
  for (let j = 0; j < 10; j++) {
    const a = lerp(turn, -13.1, j / 10),
      b = lerp(turn, -13.1, (j + 1) / 10);
    lime.quad(v(lip, a), v(lip, a, -0.32), v(lip, b, -0.32), v(lip, b));
  }

  // IMG_2555 and 3085. Deep lintel caps and short coping courses
  // pick out the garden screens between existing shuttered windows.
  for (const { x, z } of doors) {
    const h = ground(x, z);
    lime.box(x - 0.68, h + 2.25, z - 0.05, x + 0.68, h + 2.32, z + 0.49);
    lime.box(x - 0.62, h + 2.32, z - 0.03, x + 0.62, h + 2.36, z + 0.45);
  }
  for (const { x, z, width, height } of plan.pieces.filter(
    (p) => p.kind === "wall",
  )) {
    const h = ground(x, z) + height!,
      w = width! / 2;
    lime.box(x - w, h - 0.06, z - 0.03, x + w, h + 0.045, z + 0.18);
  }
  for (const { x, z } of plan.pieces.filter((p) => p.kind === "vine")) {
    const l = x - 0.37,
      r = x + 0.37,
      edge = z + 0.54;
    soil.quad(
      v(l, edge, 0.055),
      v(r, edge, 0.055),
      v(r, z, 0.055),
      v(l, z, 0.055),
    );
    rim(l, r, edge + 0.06, 0.06, 0.09);
  }

  // The timber canopy in IMG_2555 is inferred over the projecting bay.
  // Tie the two brackets into the same shell as the returned railing.
  const balcony = plan.pieces.find(
    (p) => p.kind === "balcony" && p.x === 34.08,
  )!;
  const eave = ground(balcony.x, balcony.z) + balcony.height! + 1.72;
  for (const side of [-1, 1]) {
    const c = balcony.x + side * 0.86;
    timber.box(c - 0.055, eave - 0.05, -14.35, c + 0.055, eave + 0.075, -13.43);
    rod(
      timber,
      new Vector3(c, eave - 0.51, -14.32),
      new Vector3(c, eave, -13.53),
      0.045,
      0.045,
      6,
    );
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
    rod(
      tiles,
      new Vector3(c, eave + 0.155, -13.365),
      new Vector3(c, eave + 0.445, -14.34),
      0.056,
      0.046,
      8,
    );
  }

  // IMG_3083. A single low, ribbed green light on a flared base beside
  // the kerb. Run the foot into the bank, below both visible ground skins.
  const x = 10.6,
    z = turn + 0.3,
    h = ground(x, z);
  const p = (dy: number) => new Vector3(x, h + dy, z);
  // Join each ring edge to edge so the pedestal bears the lens.
  rod(iron, p(-0.18), p(0.055), 0.119, 0.105, 12);
  rod(iron, p(0.055), p(0.072), 0.105, 0.084, 12);
  rod(iron, p(0.072), p(0.26), 0.084, 0.078, 12);
  rod(iron, p(0.26), p(0.28), 0.078, 0.09, 12);
  rod(globe, p(0.28), p(0.46), 0.09, 0.09, 12);
  rod(iron, p(0.46), p(0.478), 0.09, 0.086, 12);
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
