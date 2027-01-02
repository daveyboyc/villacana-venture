import { Color, Group, Mesh, Vector3 } from "three";
import plan from "../../../../data/streets/dali.json";
import { addStreetKit } from "../../kit/streets";
import type { Mats } from "../../scene/materials";
import { MeshBuilder, type V3 } from "../../util/mesh";
import { clamp, lerp } from "../../util/geom";
import { slab } from "../../util/solid";
import { lane, point, station } from "../W1/plan";
import { rod } from "../W1/forms";
import { at, axis, floor, locate } from "../W2/plan";
import { iron as agedIron } from "../../render/materials/surfaces";
import { paving } from "../W2/surfaces";
import { local } from "./plan";
import { finishFronts } from "./fronts";
import { daliSites } from "../../scene/streetLanterns";
import { streetLanterns } from "../../../../data/street_lanterns";
import { climbers } from "./climbers";

type Ground = (x: number, z: number) => number;

// Only lower the interpolated 1 m backing under the two banks. Include
// neighbouring grid vertices so a high corner cannot pierce the verge.
// This is a render floor for groundPatch, never a Player height.
export function gardenFloorAbove(x: number, z: number) {
  const [u, c] = station(x, z);
  // Confine the low W1 backing to the drain. In particular, do not
  // depress any parking vertices. Their triangles reach past the toe.
  if (u >= 8.8 && u <= 12.3 && c >= -1 && c < 1.9) return 0.57;
  if (u >= 9.1 && u <= 12.5 && c >= -2.3 && c < -1) return 0.57;
  if (c >= 41 && c <= 47) {
    const [s, t] = locate(x, z);
    // Keep the low clay visible at the mouth of the apron. One extra
    // grid corner (-160,112) straddles the 26 cm step. Its triangle
    // otherwise clips the upper apron on the low side of t = -3.60.
    if (s > 11 && s < 11.43 && t > -3.7 && t < -3.5) return floor(s);
    const apronMouth = s > 10.45 && s <= 11.45 && t >= -1.5;
    if (s >= 1.7 && (s <= 10.45 || apronMouth) && t >= -4.45 && t <= -0.7)
      return floor(s);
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
    black = new MeshBuilder(),
    lids = new MeshBuilder(),
    lime = new MeshBuilder();
  const soil = new MeshBuilder(),
    iron = new MeshBuilder(),
    globe = new MeshBuilder();
  const timber = new MeshBuilder(),
    tiles = new MeshBuilder();
  const meshes = [
    ["tiles", tile, paving()],
    ["grass", lawn, m.lawn],
    ["ironwork", black, m.ironBlack],
    ["covers", lids, agedIron(new Color(0.19, 0.082, 0.054), "eva-oxide")],
    ["lime", lime, m.painted],
    ["earth", soil, m.soil],
    ["lamp", iron, m.ironGreen],
    ["lamp-glass", globe, m.lanternPane],
    ["balcony", timber, m.timberDark],
    ["canopy", tiles, m.terracotta],
  ] as const;
  const turn = -10.09,
    west = -11.67,
    east = -13.1;
  // Follow the accessible high side of the bank all the way to the
  // parked row. The pads below are on the lower road datum. Keep the
  // original W1 and W2 returns, easing into the straight kerb between.
  const r0 = local(...point(0, 1))[1],
    dr = local(...point(1, 0))[1];
  function verge(x: number, t: number, margin = west): V3 {
    const k = clamp(Math.min((x - 6.3) / 2, (40.92 - x) / 3), 0, 1);
    const toe = lerp(x < 20 ? 5.8 : 6.98, 6.59, k * k * (3 - 2 * k));
    const z = lerp(-(toe - x * r0) / dr, margin, t);
    return [x, ground(x, z), z];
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
  // The W1 bed ends at 2.22, but the public bank begins at 1.90.
  // Carry the turf over its last 33 cm and return the fascia to the
  // bed on the reserved side. The drain remains on the low side.
  for (const [start, stop] of [
    [-5.5, turn],
    [innerTurn, -14],
  ]) {
    const n = Math.ceil((start - stop) / 0.16);
    for (let i = 0; i < n; i++) {
      const l = lerp(start, stop, i / n),
        r = lerp(start, stop, (i + 1) / n);
      lawn.quad(v(1.89, l), v(2.22, l), v(2.22, r), v(1.89, r));
      lime.quad(v(1.89, l), v(1.89, r), [1.89, 0.9, r], [1.89, 0.9, l]);
    }
  }
  // Close the two triangular ends of the roll above the W1 bed.
  for (const z of [turn, innerTurn]) {
    const foot: V3 = [1.13, 0.938, z];
    const back: V3 = [1.89, 0.9, z];
    const front: V3 = [1.13, 0.9, z];
    const top = v(1.89, z);
    if (z === turn) lime.quad(back, top, foot, front);
    else lime.quad(back, front, foot, top);
  }

  // W1's smaller grate extends to -1.5. Clearing its backing also
  // touches the far bank. Keep that bank at grade behind the slot,
  // setting it back around the lamp pad and the existing wall.
  const farEdge = (u: number) =>
    -1.89 - 0.17 * clamp((0.26 - Math.abs(u - 9.58)) / 0.1, 0, 1);
  for (const [start, stop] of [
    [8.3, 9.32],
    [9.32, 9.84],
    [9.84, 10.1],
    [10.1, 11.5],
    [11.5, 13.9],
  ]) {
    const n = Math.ceil((stop - start) / 0.1);
    for (let i = 0; i < n; i++) {
      const a = lerp(start, stop, i / n),
        b = lerp(start, stop, (i + 1) / n);
      const l = start >= 11.5 ? -2.11 : farEdge(a);
      const r = start >= 11.5 ? -2.11 : farEdge(b);
      const row = (t: number) =>
        [v(lerp(l, -3.7, t), -a), v(lerp(r, -3.7, t), -b)] as const;
      const [left, right] = row(0);
      for (let j = 0; j < 6; j++) {
        const [p, q] = row(j / 6),
          [s, t] = row((j + 1) / 6);
        lawn.quad(s, p, q, t);
      }
      if (start === 10.1)
        lawn.quad(left, [-1.5, 0.57, -a], [-1.5, 0.57, -b], right);
      else if (start < 10.1)
        lime.quad(left, [l, 1.01, -a], [r, 1.01, -b], right);
    }
  }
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
    // Whitewash the long cut face and turn a narrow rounded lip
    // over the grass. Stop the face at the original parking shoulder.
    const l = verge(a, 0),
      r = verge(b, 0);
    lime.quad(l, [a, 0.78, l[2]], [b, 0.78, r[2]], r);
    if (a >= 6.22) {
      slab(
        lime,
        [
          v(a, l[2], 0.038),
          v(b, r[2], 0.038),
          v(b, r[2] - 0.095, 0.038),
          v(a, l[2] - 0.095, 0.038),
        ],
        0.065,
      );
      slab(
        lime,
        [
          v(a, l[2] - 0.014, 0.047),
          v(b, r[2] - 0.014, 0.047),
          v(b, r[2] - 0.081, 0.047),
          v(a, l[2] - 0.081, 0.047),
        ],
        0.012,
      );
    }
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

  // Turn the edging around the clipped corners of the landing
  // and the two tile ends, entirely on the grass side.
  function arc(x: number, z: number, dx: number, dz: number, radius: number) {
    const cut = (a: number, r: number) =>
      v(x + dx * Math.cos(a) * r, z + dz * Math.sin(a) * r, 0.088);
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 20,
        b = ((i + 1) * Math.PI) / 20;
      const p = cut(a, radius),
        q = cut(b, radius),
        r = cut(b, radius + 0.09),
        s = cut(a, radius + 0.09);
      slab(lime, dx * dz > 0 ? [p, q, r, s] : [s, r, q, p], 0.13);
    }
  }
  for (const [x, dx, z, t, dz] of [
    [14.82, 1, west, turn, 1],
    [13.22, -1, innerTurn, east, -1],
    [end, -1, west, turn, 1],
  ]) {
    arc(x + dx * 0.36, z + dz * 0.36, -dx, -dz, 0.27);
    const a = Math.min(x, x + dx * 0.09),
      b = Math.max(x, x + dx * 0.09);
    const l = z + dz * 0.36;
    rim(a, b, Math.max(l, t), Math.abs(l - t), 0.088);
    arc(x, t, dx, dz, 0.008);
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

    rim(a, b, turn + 0.12, 0.12, 0.09);
    for (let j = 0; j < 10; j++)
      lawn.quad(
        verge(a, j / 10, turn),
        verge(b, j / 10, turn),
        verge(b, (j + 1) / 10, turn),
        verge(a, (j + 1) / 10, turn),
      );
  }
  // The raised Eva island is a constant offset in W2's frame, not
  // Dalí's. Match its full width, including the two strips next to the
  // lamps. Only drop to W2's lower edging inside the closed margin.
  const lip = end + 7 * 0.19;
  const edge = (r: number) => -0.77 - r * axis.cz;
  const riser = -3.6;
  const rows = [
    -4.4,
    -4.2,
    // Resolve the shallow change of slope at the back of the apron.
    -4.1,
    -4.05,
    -4,
    -3.8,
    -3.7,
    riser,
    riser,
    -3.2,
    -2.8,
    -2.4,
    -2,
    -1.82, // W2 clay alongside the sign beyond the apron
    edge(1.2),
    edge(1.2),
    -1.7, // Eva garden clip outside the raised island
    -1.7,
    edge(0.9),
    edge(0.9),
    -1.5,
    -1.12,
  ];
  // Keep both sides of each discontinuity at the same station. The
  // duplicated vertices make vertical reveals between the two grades.
  const sections = [
    0.1, 1.4, 1.4, 2.285, 2.915, 9.79, 9.9, 11.43, 11.43, 11.45, 12,
  ];
  const scale = station(...at(0, 1))[1] - station(...at(0, 0))[1];
  const lipOffset = (s: number) => (lip - station(...at(s, 0))[1]) / scale;
  function bank(s: number, sampleS: number) {
    const apron = s >= 9.79;
    const offsets = [lipOffset(s), ...rows];
    return offsets.map((t, i) => {
      const [u, x] = station(...at(s, t));
      const dt =
        t === offsets[i + 1] ? -0.001 : t === offsets[i - 1] ? 0.001 : 0;
      const h =
        t === -1.12
          ? floor(s) + (apron ? 0 : 0.07)
          : terrain(...at(sampleS, t + dt));
      return { p: [x, h, -u] as V3, uv: [s, t] as [number, number] };
    });
  }
  // From the back of the apron to the tile end, finish the narrow
  // side strip between the frames. Preserve the 9.79–9.90 kerb
  // and start the apron clay on its existing t = -5.15 line.
  function cheek(t: number, s: number) {
    const [u, x] = station(...at(s, t));
    return [x, ground(x, -u), -u] as V3;
  }
  for (const [a, b, material] of [
    [9.79, 9.9, lime],
    [9.9, 11.45, tile],
    [11.45, 12, lawn],
  ] as const) {
    const n = Math.ceil((b - a) / 0.16);
    for (let i = 0; i < n; i++) {
      const l = lerp(a, b, i / n),
        r = lerp(a, b, (i + 1) / n);
      const ends = (s: number) => [
        -6,
        -5.7,
        -5.4,
        -5.25,
        -5.15,
        -4.9,
        lipOffset(s),
      ];
      const left = ends(l),
        right = ends(r);
      for (let j = 1; j < left.length; j++) {
        const surface =
          material === tile && left[j - 1] < -5.15
            ? left[j - 1] === -5.25
              ? lime
              : soil
            : material;
        surface.quadUV(
          cheek(left[j - 1], l),
          cheek(left[j], l),
          cheek(right[j], r),
          cheek(right[j - 1], r),
          [l, left[j - 1]],
          [l, left[j]],
          [r, right[j]],
          [r, right[j - 1]],
        );
      }
    }
  }
  // IMG_2551/55. Resurface the W2 castings on the intact bank at the
  // original centres and sizes. The nearer lid spans a change of pitch,
  // so fit each strip to the same two triangles as its lawn cell.
  type Corner = ReturnType<typeof bank>[number];
  function covers(l: Corner, r: Corner, q: Corner, p: Corner) {
    const [s0, t0] = l.uv,
      [s1, t1] = q.uv;
    if (s0 > 3 || s1 < 1.9 || t1 < -3 || t0 > -1.6) return;
    function surface(s: number, t: number, lift: number): V3 {
      const a = (s - s0) / (s1 - s0),
        b = (t - t0) / (t1 - t0);
      const y =
        (1 - Math.max(a, b)) * l.p[1] +
        Math.min(a, b) * q.p[1] +
        Math.abs(a - b) * (a > b ? p : r).p[1];
      const [u, x] = station(...at(s, t));
      return [x, y + lift, -u];
    }
    for (const [s, t, w] of [
      [2.6, -1.9, 0.63],
      [2.2, -2.7, 0.57],
    ]) {
      function layer(
        mesh: MeshBuilder,
        x: number,
        half: number,
        depth: number,
        lift: number,
      ) {
        const a = Math.max(s0, x - half),
          b = Math.min(s1, x + half);
        const c = Math.max(t0, t - depth),
          d = Math.min(t1, t + depth);
        if (a >= b || c >= d) return;
        mesh.quad(
          surface(a, c, lift),
          surface(a, d, lift),
          surface(b, d, lift),
          surface(b, c, lift),
        );
      }
      layer(black, s, w * 0.5, w * 0.42, 0.002);
      layer(lids, s, w * 0.46, w * 0.38, 0.004);
      for (let i = -5; i <= 5; i++)
        layer(black, s + i * w * 0.075, 0.004, w * 0.34, 0.006);
    }
  }
  // W2's buried lantern cap is now the plinth. Seat a matching square
  // post on it, leaving the second fitting at the sign untouched.
  const [uLight, xLight] = station(...at(2.2, -3.35));
  const yLight = ground(xLight, -uLight);
  // Close the underside of each piece. The glass is wider than the
  // shaft and needs a full seat under its four corners.
  function post(b: MeshBuilder, width: number, lo: number, hi: number) {
    const r = width / 2;
    const corner = (ds: number, dt: number): V3 => {
      const [u, x] = station(...at(2.2 + ds, -3.35 + dt));
      return [x, yLight + hi, -u];
    };
    slab(
      b,
      [corner(-r, -r), corner(-r, r), corner(r, r), corner(r, -r)],
      hi - lo,
    );
  }
  post(iron, 0.278, -0.08, 0.055);
  post(iron, 0.13, 0.055, 0.43);
  post(iron, 0.232, 0.43, 0.45);
  post(globe, 0.22, 0.45, 0.652);
  post(black, 0.266, 0.652, 0.696);

  let prev = bank(sections[0], sections[0]);
  for (let j = 1; j < sections.length; j++) {
    const a = sections[j - 1],
      b = sections[j];
    const n = Math.max(1, Math.ceil((b - a) / 0.16));
    for (let k = 1; k <= n; k++) {
      const s = lerp(a, b, k / n);
      const next = bank(
        s,
        a === b ? s + 0.001 : k === n && b === sections[j + 1] ? s - 0.001 : s,
      );
      for (let i = 1; i < next.length; i++) {
        const l = prev[i - 1],
          r = prev[i],
          q = next[i],
          p = next[i - 1];
        const vertical = i > 1 && rows[i - 2] === rows[i - 1];
        if (vertical || a === b) {
          if (a === b && vertical) continue;
          // The island and the garden clip are active on different spans.
          if (
            Math.abs(l.p[1] - (vertical ? r : p).p[1]) < 0.005 &&
            Math.abs(q.p[1] - (vertical ? p : r).p[1]) < 0.005
          )
            continue;
          // White rendered edging on the cheek and clay step returns.
          // Carry the nearer cover down its short change of pitch.
          const casting = a === 2.285 && rows[i - 1] === edge(1.2);
          (casting ? lids : lime).quad(l.p, r.p, q.p, p.p);
        } else if (
          a === 9.9 ||
          a === 11.43 ||
          (a === 11.45 && l.uv[1] >= -1.82)
        ) {
          // Same footprint and metric UVs as the W2 apron. Its original
          // low surface remains exposed at the Eva end of the reservation.
          tile.quadUV(l.p, r.p, q.p, p.p, l.uv, r.uv, q.uv, p.uv);
        } else {
          if (a < 9.79) covers(l, r, q, p);
          (a === 9.79 ? lime : lawn).quad(l.p, r.p, q.p, p.p);
        }
      }
      prev = next;
    }
  }

  finishFronts(lime, black, tiles, ground);
  // IMG_2551. Bring the foot of the existing Eva post through the
  // raised turf. Keep the shaft, lantern and camera where they are.
  function foot(x: number, z: number) {
    const h = ground(x, z);
    // The steel post tapers and has a 49 mm collar. Sweep an annular
    // boot with a clear bore, so no cap crosses the existing shaft.
    const rings = [
      [0.057, -0.08],
      [0.115, -0.08],
      [0.115, 0.046],
      [0.092, 0.054],
      [0.082, 0.219],
      [0.089, 0.224],
      [0.089, 0.236],
      [0.065, 0.25],
      [0.057, 0.25],
      [0.057, -0.08],
    ];
    for (let i = 0; i < 12; i++) {
      const v = (j: number, k: number): V3 => {
        const a = (j * Math.PI) / 6,
          [r, y] = rings[k];
        return [x + r * Math.cos(a), h + y, z + r * Math.sin(a)];
      };
      for (let k = 1; k < rings.length; k++)
        iron.quad(v(i, k - 1), v(i, k), v(i + 1, k), v(i + 1, k - 1));
    }
  }
  // Preserve the three lower mounts. Return the foot around each
  // shaft where it passes through the new high side (IMG_2554).
  for (const post of daliSites) {
    if (!post.pad) continue;
    const [u, x] = station(post.at[0], post.at[1]);
    foot(x, -u);
  }
  for (const post of streetLanterns.evaWest) {
    if (post.id !== "eva-west-lantern") continue;
    const [u, x] = station(...at(post.s, post.c));
    foot(x, -u);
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
