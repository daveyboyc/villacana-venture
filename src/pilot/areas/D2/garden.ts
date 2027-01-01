import { Group, Mesh, Vector3 } from "three";
import plan from "../../../../data/streets/dali.json";
import { addStreetKit } from "../../kit/streets";
import type { Mats } from "../../scene/materials";
import { MeshBuilder, type V3 } from "../../util/mesh";
import { clamp, lerp } from "../../util/geom";
import { slab } from "../../util/solid";
import { lane, point, station } from "../W1/plan";
import { rod } from "../W1/forms";
import { axis, floor, locate } from "../W2/plan";
import { paving } from "../W2/surfaces";
import { local, stripSurface } from "./plan";
import { climbers } from "./climbers";

type Ground = (x: number, z: number) => number;

// Only lower the interpolated 1 m backing under the two banks. Include
// neighbouring grid vertices so a high corner cannot pierce the verge.
// This is a render floor for groundPatch, never a Player height.
export function gardenFloorAbove(x: number, z: number) {
  const [u, c] = station(x, z);
  if (u >= 9.1 && u <= 12.5 && c >= -2.3 && c <= 0) return 0.57;
  if (u >= 7 && u <= 12.5 && c >= 0 && c <= 4.5) {
    if (c < 1.9) return 0.57;
    if (u < 10.1) return 0.7;
    return 1.15;
  }
  if (c >= 40 && c <= 47) {
    const [s, t] = locate(x, z);
    if (s >= 2.5 && s <= 11.45 && t >= -6.4 && t <= 0) return floor(s);
  }
}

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
    turfSide = new MeshBuilder(),
    lime = new MeshBuilder();
  const soil = new MeshBuilder(),
    iron = new MeshBuilder(),
    globe = new MeshBuilder();
  const timber = new MeshBuilder(),
    tiles = new MeshBuilder();
  const meshes = [
    ["tiles", tile, paving()],
    ["grass", lawn, m.lawn],
    ["turf-side", turfSide, m.foliageCore],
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
    // At the short W1 return place the roll lower down the grass so
    // the upper verge meets the same grade as the path. Even at the
    // widest point it stays clear of the pad at r = 6.78.
    const toe = lerp(7.28, 8.15, clamp((x - 5) / 2, 0, 1));
    const edge = -(toe - x * r0) / dr;
    const z = lerp(edge, margin, t);
    const foot =
      x < 3.8
        ? lerp(0.938, stripSurface(...point(-z, x)), (x - 2.22) / 1.58)
        : stripSurface(...point(-z, x));
    const blend = Math.min(1, (edge - z) / 0.78);
    return [x, lerp(foot, ground(x, z), blend), z];
  }
  const v = (x: number, z: number, lift = 0): V3 => [x, ground(x, z) + lift, z];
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
  // The drain apron and the house path are separated by a reservation
  // and a 0.61 m rise. Continue W1's raised turf and white edge across
  // the gap (inferred), leaving the grate and the low paving intact.
  const innerTurn = -11.52;
  lime.box(1.03, 0.5, innerTurn, 1.13, 0.98, turn);
  for (let j = 0; j < 8; j++) {
    const a = lerp(turn, innerTurn, j / 8),
      b = lerp(turn, innerTurn, (j + 1) / 8);
    lawn.quad([1.13, 0.938, a], v(1.89, a), v(1.89, b), [1.13, 0.938, b]);
    lawn.quad(v(1.89, a), v(2.12, a), v(2.12, b), v(1.89, b));
    lime.quad(v(2.12, a), v(2.22, a), v(2.22, b), v(2.12, b));
  }
  // Close the side and back of the bank against W1's lower turf.
  for (let j = 0; j < 12; j++) {
    const a = verge(2.22, j / 12, turn),
      b = verge(2.22, (j + 1) / 12, turn);
    lime.quad(a, b, [2.22, 0.93, b[2]], [2.22, 0.93, a[2]]);
  }
  lime.quad(
    [1.13, 0.938, turn],
    [2.22, 0.938, turn],
    v(2.22, turn),
    v(1.89, turn),
  );
  const cuts = [2.22];
  for (let x = 2.42; x < end - 0.01; x += 0.2) cuts.push(x);
  cuts.push(end);
  for (let i = 1; i < cuts.length; i++) {
    const a = cuts[i - 1],
      b = cuts[i];
    // Stay on the apron alignment until past the existing column of
    // foliage. A full-width landing turns towards the projecting bay.
    const outer = a < 14.8 ? turn : west;
    const inner = a < 13.2 ? innerTurn : east;
    for (let j = 0; j < 8; j++)
      path(a, b, lerp(outer, inner, j / 8), lerp(outer, inner, (j + 1) / 8));
    for (let j = 0; j < 12; j++)
      lawn.quad(
        verge(a, j / 12, outer),
        verge(b, j / 12, outer),
        verge(b, (j + 1) / 12, outer),
        verge(a, (j + 1) / 12, outer),
      );
    rim(a, b, outer + 0.12, 0.12, 0.09);
    rim(a, b, outer + 0.107, 0.094, 0.103);
    // Keep the garden against the existing building line. An independent
    // screen would sever a reachable strip between the street and houses.
    if (a < 3.4) {
      lawn.quad(v(a, inner), v(b, inner), v(b, -15.6), v(a, -15.6));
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

  // Close the tiles with a flush band before the Strelitzia. No paved
  // link across the change of level to Eva is established here.
  for (let i = 0; i < 7; i++) {
    const a = end + i * 0.19,
      b = a + 0.19;
    for (let j = 0; j < 9; j++) {
      const l = lerp(turn, east, j / 9),
        r = lerp(turn, east, (j + 1) / 9);
      if (i === 6) lime.quad(v(a, l), v(b, l), v(b, r), v(a, r));
      else path(a, b, l, r);
    }
    lime.quad(v(a, east), v(b, east), [b, 0.82, east], [a, 0.82, east]);
    rim(a, b, turn + 0.12, 0.12, 0.09);
    for (let j = 0; j < 10; j++)
      lawn.quad(
        verge(a, j / 10, turn),
        verge(b, j / 10, turn),
        verge(b, (j + 1) / 10, turn),
        verge(a, (j + 1) / 10, turn),
      );
  }
  // Inferred turf over the walking bank, ending at the existing W2
  // lawn just inside its white border. Sample both sides of the grade
  // breaks in Eva's frame. Leave the apron, lamp and covers exposed.
  const lip = end + 7 * 0.19;
  // The first riser is the surveyed bank. The lower breaks occur
  // where terrainY samples the 0.77 m Eva walking margin along world Z.
  const riser = -3.6;
  const edge = (r: number) => -0.77 - r * axis.cz;
  // Duplicate sections make vertical faces. Read the two heights
  // either side without extending the level change into a false ramp.
  const rows = [
    -4.4,
    -4,
    -3.8,
    -3.7,
    riser,
    riser,
    -3.2,
    -2.8,
    -2.4,
    -2,
    edge(1.2),
    edge(1.2),
    -1.67,
    -1.65,
    edge(0.9),
    edge(0.9),
    -1.5,
    -1.12,
  ];
  function bank(z: number) {
    const [, t] = locate(...point(-z, lip));
    const scale = locate(...point(-z, lip + 1))[1] - t;
    const row = [v(lip, z)];
    const side = clamp((-z - 6.6) / 0.8, 0, 1);
    for (const [i, offset] of rows.entries()) {
      const x = lip + (offset - t) / scale;
      const [a] = locate(...point(-z, x));
      const grass = floor(a) + 0.07;
      const lamp = offset >= -1.65 ? clamp((9.705 - a) / 0.02, 0, 1) : 1;
      const sample =
        offset === rows[i + 1]
          ? x - 0.001
          : offset === rows[i - 1]
            ? x + 0.001
            : x;
      const weight = side * lamp;
      row.push([
        x,
        lerp(grass, ground(sample, z), offset === -1.12 ? 0 : weight),
        z,
      ]);
    }
    return row;
  }
  // Close the short end of the pre-existing verge beside the return.
  for (let j = 0; j < 10; j++) {
    const a = verge(lip, j / 10, turn);
    if (a[2] <= -6.6) break;
    const b = verge(lip, (j + 1) / 10, turn);
    const endPoint = b[2] < -6.6 ? v(lip, -6.6) : b;
    lime.quad(a, [lip, 0.81, a[2]], [lip, 0.81, endPoint[2]], endPoint);
  }
  let prev = bank(-6.6);
  lime.quad(prev[0], prev[1], [prev[1][0], 0.81, -6.6], [lip, 0.81, -6.6]);
  // Narrow cutback around the existing 9.77 m W2 lamp base.
  const sections = Array.from({ length: 38 }, (_, i) =>
    lerp(-6.6, east, (i + 1) / 39),
  );
  sections.push(-13.02, -13.04, east);
  for (const z of sections) {
    const next = bank(z);
    for (let i = 1; i < prev.length; i++) {
      // The lawn is sampled in XZ. Use the kit's volumetric green
      // texture on vertical turf cuts so the grass grain cannot streak.
      const vertical = i > 1 && rows[i - 1] === rows[i - 2];
      const face = !vertical ? lawn : rows[i - 1] === riser ? lime : turfSide;
      face.quad(prev[i - 1], prev[i], next[i], next[i - 1]);
    }
    prev = next;
  }
  // White return down to the lawn along the side of the W2 apron.
  for (let i = 1; i < prev.length; i++) {
    const a = prev[i - 1],
      b = prev[i];
    lime.quad(a, b, [b[0], 0.82, east], [a[0], 0.82, east]);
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
