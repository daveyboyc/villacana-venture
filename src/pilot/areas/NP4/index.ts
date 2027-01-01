import { Color, Group, InstancedMesh, Matrix4, Mesh, Object3D, PlaneGeometry, Vector3, type BufferGeometry, type Material } from "three";
import { streetKit, type Placement } from "../../kit";
import { cloth } from "../../render/materials/surfaces";
import type { Mats } from "../../scene/materials";
import { northPatioStone } from "../../scene/northPatios";
import { toWorld, type Frame, type P2 } from "../../util/geom";
import { MeshBuilder, normal, type V3 } from "../../util/mesh";
import { mulberry32 } from "../../util/rng";
import { patioStone } from "../MP1/patios";
import { lathe } from "../NP1/forms";
import { rod } from "../W1/forms";
import { EAST, LANE, bed, cover, door, gate, low, margin, opening, passage, patio, patioY, paving, plinthEnd, steps, wall, wallEnd, wallTop } from "./plan";

const FLOOR = 0.012;

/** Calle Isabel's gate at the north pool: creeper wall, side door, steps, iron leaves and the start of the lane (IMG_2205). */
export function buildIsabelGate(M: Mats): Group {
  const group = new Group();
  group.name = "NP4-isabel-gate";
  group.userData.confidence = "estimated";
  const white = new MeshBuilder(), iron = new MeshBuilder(), clay = new MeshBuilder(), stone = new MeshBuilder(), tread = new MeshBuilder();
  const soil = new MeshBuilder(), gravel = new MeshBuilder(), wood = new MeshBuilder(), bark = new MeshBuilder(), lid = new MeshBuilder();
  const at = (f: Frame, s: number, c: number, y: number): V3 => { const [x, z] = toWorld(f, s, c); return [x, y, z]; };
  const way = (f: Frame, s: number, c: number): V3 => [f.ax * s + f.cx * c, 0, f.az * s + f.cz * c];
  const face = (b: MeshBuilder, p: V3[], out: V3) => {
    const n = normal(p[0], p[1], p[3]);
    if (n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0) p = [p[1], p[0], p[3], p[2]];
    b.quad(p[0], p[1], p[2], p[3]);
  };
  const block = (b: MeshBuilder, f: Frame, s: P2, c: P2, y: P2) => {
    b.obox(...toWorld(f, (s[0] + s[1]) / 2, (c[0] + c[1]) / 2), f.ax, f.az, s[1] - s[0], c[1] - c[0], y[0], y[1]);
    b.horizontal([[s[0], c[0]], [s[1], c[0]], [s[1], c[1]], [s[0], c[1]]].map(([a, d]) => toWorld(f, a, d)), y[0], false);
  };
  /** Masonry between two curves. */
  const arched = (f: Frame, s: P2, c: P2, lo: (s: number) => number, hi: (s: number) => number) => {
    const n = 20;
    for (let i = 0; i < n; i++) {
      const a = s[0] + ((s[1] - s[0]) * i) / n, b = s[0] + ((s[1] - s[0]) * (i + 1)) / n;
      for (const [d, k] of [[c[0], -1], [c[1], 1]]) face(white, [at(f, a, d, lo(a)), at(f, b, d, lo(b)), at(f, b, d, hi(b)), at(f, a, d, hi(a))], way(f, 0, k));
      face(white, [at(f, a, c[0], hi(a)), at(f, b, c[0], hi(b)), at(f, b, c[1], hi(b)), at(f, a, c[1], hi(a))], [0, 1, 0]);
      face(white, [at(f, a, c[0], lo(a)), at(f, b, c[0], lo(b)), at(f, b, c[1], lo(b)), at(f, a, c[1], lo(a))], [0, -1, 0]);
    }
    for (const [e, k] of [[s[0], -1], [s[1], 1]]) face(white, [at(f, e, c[0], lo(e)), at(f, e, c[1], lo(e)), at(f, e, c[1], hi(e)), at(f, e, c[0], hi(e))], way(f, k, 0));
  };
  const bow = (s: P2, rise: number) => (e: number) => rise * Math.max(0, 1 - ((2 * e - s[0] - s[1]) / (s[1] - s[0])) ** 2);

  // The garden wall, from the house to the gate, with the side door through it.
  const thick: P2 = [-0.2, 0], [d0, d1] = door.s, head = bow(door.s, door.rise);
  block(white, wall, [0, d0], thick, [-0.05, wallTop]);
  block(white, wall, [d1, wallEnd], thick, [-0.05, wallTop]);
  block(white, wall, [d0, d1], thick, [-0.05, door.sill]);
  arched(wall, [d0, d1], thick, (s) => door.head + head(s), () => wallTop + 0.32);
  // The hood is a thick white moulding, standing proud of the wall and curving down to short shoulders.
  const over: P2 = [d0 - 0.13, d1 + 0.13], brow = bow(over, 0.2);
  arched(wall, over, [-0.02, 0.17], (s) => door.head + 0.1 + brow(s), (s) => door.head + 0.2 + brow(s));
  for (const s of [d0 - 0.1, d1]) block(white, wall, [s, s + 0.1], [0, 0.045], [door.sill, door.head + 0.16]);
  // Two boarded panels in a plain frame.
  block(wood, wall, [d0, d1], [-0.13, -0.09], [door.sill, door.head + 0.02]);
  arched2(wood);
  for (const s of [d0, d1 - 0.07]) block(wood, wall, [s, s + 0.07], [-0.13, -0.055], [door.sill, door.head]);
  for (const y of [door.sill, 1.18, door.head - 0.11]) block(wood, wall, [d0, d1], [-0.13, -0.062], [y, y + 0.11]);
  block(iron, wall, [d0 + 0.085, d0 + 0.105], [-0.09, -0.02], [1.38, 1.5]);
  function arched2(b: MeshBuilder) {
    const n = 12;
    for (let i = 0; i < n; i++) {
      const p = d0 + ((d1 - d0) * i) / n, q = d0 + ((d1 - d0) * (i + 1)) / n;
      for (const [c, k] of [[-0.13, -1], [-0.09, 1]]) face(b, [at(wall, p, c, door.head), at(wall, q, c, door.head), at(wall, q, c, door.head + head(q)), at(wall, p, c, door.head + head(p))], way(wall, 0, k));
    }
  }

  // The plinth's last metre, two steps in the gap, and the white bed the creeper grows from.
  const [corner] = patio, edge = (a: P2, b: P2, y0: number, y1: number, b2 = white) => {
    const mid: V3 = [b[1] - a[1], 0, -(b[0] - a[0])];
    const inward = [patio[4][0] - a[0], patio[4][1] - a[1]], s = mid[0] * inward[0] + mid[2] * inward[1] > 0 ? -1 : 1;
    face(b2, [[a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]]], [mid[0] * s, 0, mid[2] * s]);
  };
  tread.horizontal(patio, patioY);
  {
    const f: Frame = frame(corner, plinthEnd), l = Math.hypot(plinthEnd[0] - corner[0], plinthEnd[1] - corner[1]);
    block(white, f, [-0.02, l], [-0.2, 0], [-0.06, patioY - 0.005]);
    block(white, f, [-0.02, l + 0.02], [-0.2, 0.025], [patioY - 0.005, patioY + 0.035]);
  }
  const [s0, s1] = steps.s, [c0, c1] = steps.c;
  edge(toWorld(wall, s0, c1), toWorld(wall, s1, c1), -0.05, patioY, white);
  block(white, wall, [s0 - 0.01, s1], [c0 - 0.01, c1], [-0.05, patioY / 2]);
  block(white, wall, [s0 - 0.05, s0], [c0 - 0.01, c1], [-0.05, patioY + 0.004]);
  tread.horizontal([[s0, c0], [s1 - 0.05, c0], [s1 - 0.05, c1], [s0, c1]].map(([s, c]) => toWorld(wall, s, c)), patioY / 2 + 0.004);
  const rim = 0.07, dirt = bed.high - 0.06, [b0, b1] = bed.s;
  block(white, wall, [b0, b1], [bed.deep - rim, bed.deep], [-0.05, bed.high]);
  for (const s of [b0, b1 - rim]) block(white, wall, [s, s + rim], [0, bed.deep - rim], [-0.05, bed.high]);
  soil.horizontal([[b0 + rim, 0], [b1 - rim, 0], [b1 - rim, bed.deep - rim], [b0 + rim, bed.deep - rim]].map(([s, c]) => toWorld(wall, s, c)), dirt);

  // The gate: a pier each side under a low curved head, and the lane's walls behind.
  const W = opening.width, span: P2 = [-0.2, W + 0.2], arc = bow(span, opening.rise), deep = opening.deep;
  block(white, gate, [-0.2, 0], deep, [-0.05, opening.spring]);
  block(white, gate, [W, W + 0.2], deep, [-0.05, opening.spring]);
  arched(gate, span, deep, () => opening.spring, (s) => opening.spring + 0.12 + arc(s));
  arched(gate, [span[0] - 0.03, span[1] + 0.03], [deep[0] - 0.03, deep[1] + 0.06], (s) => opening.spring + 0.11 + arc(s), (s) => opening.spring + 0.18 + arc(s));
  block(white, gate, [-0.2, 0], [-LANE.wall, deep[0]], [-0.05, LANE.top]);
  block(white, gate, [-0.225, 0.025], [-LANE.wall - 0.02, deep[0]], [LANE.top, LANE.top + 0.045]);
  block(white, gate, [W + 0.2, low.to], [-0.08, 0.08], [-0.05, low.top]);
  block(white, gate, [low.to - 0.16, low.to], [-0.79, -0.08], [-0.05, low.top]);
  block(white, gate, [W + 0.2, low.to + 0.02], [-0.1, 0.1], [low.top, low.top + 0.045]);
  block(white, gate, [low.to - 0.18, low.to + 0.02], [-0.79, -0.1], [low.top, low.top + 0.045]);
  block(iron, gate, [0, 0.014], [-1.45, -1.05], [1.58, 1.78]); // the small dark plate; its lettering is not legible

  // Red tile threshold across the opening.
  block(clay, gate, [0, W], [-0.09, 0.09], [-0.02, 0.034]);

  // Both leaves: a square frame, close bars and scrolls at half height.
  for (const k of [0, 1]) {
    const s = k ? W - 0.04 : 0.04, L = opening.leaf, y0 = 0.055, y1 = opening.high, h = 0.09 + (y1 - y0) * 0.5;
    const post = (c: number, w: number, p: number, q: number) => block(iron, gate, [s - w / 2, s + w / 2], [-c - w / 2, -c + w / 2], [p, q]);
    for (const c of [0.03, L]) post(c, 0.034, y0, y1);
    for (const y of [y0, y0 + 0.62, h + 0.27, y1 - 0.034]) block(iron, gate, [s - 0.014, s + 0.014], [-L, -0.03], [y, y + 0.03]);
    for (let i = 1; i < 6; i++) post(0.03 + ((L - 0.03) * i) / 6, 0.014, y0 + 0.02, y1 - 0.02);
    for (const y of [0.35, 1.62]) block(iron, gate, k ? [s, W + 0.01] : [-0.01, s], [-0.045, -0.015], [y, y + 0.06]);
    const p = (c: number, y: number) => new Vector3(...at(gate, s, -c, y));
    for (const m of [0.24, 0.44]) for (const f of [-1, 1]) for (let i = 0; i < 12; i++) {
      const q = (t: number): [number, number] => { const a = Math.PI * 1.7 * t; return [m + 0.066 * Math.cos(a) * f, h + 0.05 + f * (0.075 + 0.07 * Math.sin(a))]; };
      rod(iron, p(...q(i / 12)), p(...q((i + 1) / 12)), 0.007, 0.007, 5);
    }
    block(iron, gate, [s - 0.026, s + 0.026], [-L + 0.02, -L + 0.07], [0.98, 1.12]);
  }

  // Inferred beyond IMG_2205. Follow the photographed garden's white
  // kerb treatment, ending inside the hedge before the open crossing.
  const end = passage.near + 0.23;
  block(white, gate, [-0.2, -0.075], [end, -LANE.wall], [-0.025, 0.09]);
  block(white, gate, [-0.2, -0.055], [end, -LANE.wall], [0.09, 0.12]);
  block(white, gate, [-0.76, -0.2], [end, end + 0.14], [-0.025, 0.12]);

  // The registry wall steps in twice. Leave the whole tun-007 mouth
  // between the second and third runs, and the turn at the last corner.
  const pieces: Placement[] = [];
  const frontage = (a: P2, b: P2, depth: number, details: [number, Placement["kind"], number][], pipe = false) => {
    const f = frame(a, b), length = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const yaw = Math.atan2(-f.cx, -f.cz) * 180 / Math.PI;
    // Leave the last 40 cm for the existing downpipe and its shoe.
    const runs: P2[] = [[0, length - (pipe ? 0.4 : 0)]];
    for (const [along, kind, width] of details) {
      // Set the reveals slightly into the render. The closed shutters
      // and the projecting sill remain on the lane side of the shell.
      const [x, z] = toWorld(f, along, kind === "vine" ? 0.045 : 0.04);
      pieces.push({ kind, x, z, yaw, width, lift: kind === "vine" ? 0.21 : 0 });
      if (kind === "terrace" || kind === "gallery") {
        // These two wide bays put the 1.34 m threshold on the left in this frame.
        const middle = along - width * 0.24;
        // On the gallery wall the terrain breaks through the paving at
        // both exits and under the lamp. Keep the full projecting cap on
        // stable stone, restarting under the window beyond the doorway.
        const gallery = kind === "gallery";
        runs[0] = [gallery ? 1.74 : 0, middle - 0.67];
        runs.push(gallery ? [3.84, 5.36] : [middle + 0.67, length]);
      }
    }
    for (const run of runs) {
      block(white, f, run, [-depth, 0.018], [-0.045, 0.19]);
      block(white, f, run, [-depth - 0.012, 0.018], [0.19, 0.225]);
    }
  };
  // 6265401UF1366N_part3 edges 8 and 10, part4 edges 12–13 and 15.
  // Existing green shutters, arched windows and their upper floors stay.
  frontage([-160.33, 8.53], [-156.64, 6.31], 0.07, [[3.62, "vine", 1.1]]);
  frontage([-156.86, 5.97], [-152.6, 3.41], 0.07, [[0.58, "vine", 1.22]], true);
  frontage([-149.83, 1.57], [-145.41, -0.9], 0.075, [[0.92, "vine", 1.4]], true);
  frontage([-145.25, -0.59], [-141.35, -2.94], 0.15, [[2.3, "terrace", 4.1]]);
  // End wall across the lane, 6265501UF1366N_part2 edge 0. Only
  // dress the stretch over NP4's paving. Both lateral exits stay clear.
  frontage([-132.97, -5.39], [-136.36, -11.13], 0.075, [
    [1.82, "vine", 1.3], [3.56, "gallery", 3.8], [5.29, "vine", 0.66],
  ]);
  const detail = streetKit("NP4", pieces, () => FLOOR);
  for (const m of detail.children) m.userData.source = "NP4/index.ts · inferred Calle Isabel fronts";
  group.add(detail);

  // Ground: crazy paving with the round cover set flush.
  for (const ring of paving) stone.horizontal(ring, FLOOR);
  // The lane edge used to leave a soil wedge between the folded leaf
  // and the short return. Butt the stone against its inner face.
  stone.horizontal([paving[1].at(-1)!, EAST, toWorld(gate, low.to - 0.16, -0.79),
    toWorld(gate, low.to - 0.16, -0.15)], FLOOR);
  gravel.horizontal(margin, FLOOR / 2);
  lathe(lid, cover.at, 0, [[cover.r, FLOOR + 0.001], [cover.r - 0.012, FLOOR + 0.006], [0, FLOOR + 0.006]], 28);

  // The creeper: two trunks out of the bed, limbs along and over the wall, leaves on the limbs.
  const r = mulberry32(2205), leaves: { m: Matrix4; c: Color }[] = [], pose = new Object3D(), facing = Math.atan2(wall.cx, wall.cz);
  const green = (k: number, warm = 0) => new Color(0.125 + warm, 0.25 + warm * 0.8, 0.065).multiplyScalar((0.55 + r() * 0.85) * k);
  const put = (p: Vector3, size: number, c: Color) => {
    pose.position.copy(p); pose.rotation.set(0.35 + r() * 2.1, facing + (r() - 0.5) * 2.6, (r() - 0.5) * 2, "YXZ"); pose.scale.setScalar(size); pose.updateMatrix();
    leaves.push({ m: pose.matrix.clone(), c });
  };
  const v = (s: number, c: number, y: number) => new Vector3(...at(wall, s, c, y));
  const limb = (from: Vector3, to: Vector3, w: number, thickAt: number, drop = 0.5) => {
    rod(bark, from, to, w, w * 0.55);
    const n = Math.max(4, Math.round(from.distanceTo(to) / 0.05));
    for (let k = 0; k < n; k++) {
      const base = from.clone().lerp(to, (k + 0.5) / n);
      const tip = base.clone().add(new Vector3(...way(wall, (r() - 0.5) * 0.5, 0.03 + r() * thickAt))).add(new Vector3(0, (r() - drop) * 0.72, 0));
      rod(bark, base, tip, 0.006, 0.002, 4);
      for (let j = 0; j < 32; j++) put(base.clone().lerp(tip, r()).add(new Vector3((r() - 0.5) * 0.08, (r() - 0.5) * 0.08, (r() - 0.5) * 0.08)), 0.058 + r() * 0.045, green(0.62));
    }
    return to;
  };
  for (const root of [2.75, 3.75]) {
    let p = v(root, 0.17, dirt - 0.04);
    [0.95, 1.4, 1.85, 2.3].forEach((y, i) => {
      const q = v(root + (i % 2 ? 0.07 : -0.05), 0.09, y);
      rod(bark, p, q, 0.042 - i * 0.006, 0.036 - i * 0.006, 8);
      p = q;
      limb(q, v(root - 0.62, 0.06, y - 0.08 + i * 0.05), 0.014, 0.2);
      limb(q, v(Math.min(root + 0.55, 4.05), 0.06, y - 0.1 + i * 0.04), 0.014, 0.2);
      limb(q, v(root - 0.3, 0.07, y + 0.25), 0.012, 0.2);
    });
  }
  // It thins out over the wall top towards the house and hangs a little way down its face.
  let along = v(2.4, 0.06, 2.62);
  limb(v(2.82, 0.09, 2.3), along, 0.022, 0.16);
  for (const [s, y] of [[1.95, 2.84], [1.35, 2.8], [0.75, 2.56], [0.22, 2.42]]) {
    const next = v(s, -0.04, y);
    limb(along, next, 0.017, 0.24, 0.55);
    limb(next, v(s - 0.22, 0.02, y + 0.24), 0.008, 0.16, 0.4);
    along = next;
  }
  limb(v(3.82, 0.09, 2.3), v(4.3, 0.05, 2.5), 0.014, 0.14);
  // IMG_2205 loses the left shoulder of the arch in the creeper.
  // Carry one stem over it from the wall, leaving the ironwork clear.
  const shoulder = limb(v(3.82, 0.09, 2.3), new Vector3(...at(gate, 0.12, 0.12, 2.42)), 0.015, 0.09);
  limb(shoulder, new Vector3(...at(gate, 0.64, 0.09, 2.57)), 0.009, 0.11);
  // A small pale shrub at the gate end of the bed.
  for (let k = 0; k < 11; k++) {
    const a = k * 2.4, root = v(3.78, 0.22, dirt - 0.03), tip = root.clone().add(new Vector3(Math.cos(a) * 0.17, 0.2 + 0.035 * (k % 5), Math.sin(a) * 0.17));
    rod(bark, root, tip, 0.008, 0.003, 5);
    for (let j = 0; j < 26; j++) put(root.clone().lerp(tip, 0.35 + r() * 0.7), 0.05 + r() * 0.03, green(1.15, 0.1));
  }

  const add = (name: string, b: MeshBuilder, m: Material, solid = false, casts = true) => {
    const mesh = new Mesh(b.build(), m);
    mesh.name = "NP4-" + name;
    mesh.userData.walkSolid = solid;
    mesh.castShadow = casts;
    mesh.receiveShadow = true;
    group.add(mesh);
  };
  add("white", white, M.painted, true);
  add("iron", iron, M.ironBlack, true);
  add("clay", clay, M.pot);
  add("stone", stone, patioStone(), false, false);
  add("margin", gravel, M.soilMound, false, false);
  add("patio", tread, northPatioStone(), false, false);
  add("soil", soil, M.soilMound, false, false);
  add("door", wood, M.timber);
  add("trunks", bark, M.bark);
  add("cover", lid, cloth(new Color(0.07, 0.075, 0.08), "np-isabel-cover"), false, false);
  const mesh = new InstancedMesh(leaf(), M.leaves, leaves.length);
  leaves.forEach((l, i) => { mesh.setMatrixAt(i, l.m); mesh.setColorAt(i, l.c); });
  mesh.name = "NP4-leaves";
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.computeBoundingSphere();
  group.add(mesh);
  return group;
}

const frame = (a: P2, b: P2): Frame => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), ax = (b[0] - a[0]) / l, az = (b[1] - a[1]) / l;
  return { ox: a[0], oz: a[1], ax, az, cx: -az, cz: ax };
};

/** A small folded oval leaf. */
function leaf(): BufferGeometry {
  const g = new PlaneGeometry(1, 1, 2, 3), p = g.getAttribute("position"), uv = g.getAttribute("uv");
  for (let j = 0; j < p.count; j++) {
    const t = uv.getY(j), u = uv.getX(j) - 0.5;
    p.setXYZ(j, u * 0.95 * Math.sin(Math.PI * (0.06 + 0.9 * t)), t, Math.abs(u) * 0.28 - 0.18 * t * t);
  }
  g.computeVertexNormals();
  return g;
}
