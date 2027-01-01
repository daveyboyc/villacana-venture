import * as T from "three";
import plan from "../../../../data/south_pool_fronts.json";
import { candelabraCactus } from "../../../candelabra-cactus";
import { seeded } from "../../../clipped-plants";
import type { Skeleton, Vec2 } from "../../../types";
import { MeshBuilder } from "../../util/mesh";
import { rod, xyz } from "../W1/forms";
import { finishes, frontEdge, type FrontKit } from "./frontKit";

type Plant = {
  id: string; kind: string; building: string; edge: number; s: [number, number];
  out: number | [number, number]; height: number; root?: number; flower?: string;
};
const plants = plan.planting as unknown as Plant[];
type Point = { at: T.Vector3; n: T.Vector3 };
function addCore(group: T.Group, core: T.BufferGeometry, render = true) {
  const inside = new T.Mesh(core, new T.MeshStandardMaterial({ color: 0x1f2f1a, roughness: 1 }));
  inside.material.visible = render;
  inside.castShadow = inside.receiveShadow = render;
  inside.userData.walkSolid = true;
  group.add(inside);
}

// IMG_2645, wall 32: the low clump under the grille has arching ribbons,
// unlike its round neighbours. Adapt Elena's segmented strap to the existing
// shrub envelope. Only the visible leaves change, never the solid or origin.
function strapLeaves(length: number, depth: number, height: number, seed: number) {
  const rng = seeded(seed), blades = new MeshBuilder();
  blades.addAttr("color", 3);
  const a = length / 2, b = depth / 2;
  const shade = new T.Color(0x344321), light = new T.Color(0x97a451);
  for (let i = 0; i < 175; i++) {
    const angle = i * 2.4 + rng() * 0.21;
    const dx = Math.cos(angle), dz = Math.sin(angle);
    const spread = 0.13 + rng() ** 0.68 * 0.87;
    const width = 0.013 + rng() * 0.014;
    const bend = (rng() - 0.5) * 0.11;
    const tint = shade.clone().lerp(light, rng() ** 2);
    // Upright inner blades, outer tips curling back towards the ground.
    const peak = height * (0.97 - 0.38 * spread + rng() * 0.09);
    const tip = peak * (0.98 - 0.96 * spread ** 1.5);
    function point(t: number, edge: number) {
      const side = bend * t * t + edge * width * (1 - 0.93 * t ** 3);
      const reach = spread * (0.16 + 0.84 * t);
      const crest = 0.73 - spread * 0.26;
      const y = t < crest
        ? peak * (1 - (1 - t / crest) ** 2)
        : peak - (peak - tip) * ((t - crest) / (1 - crest)) ** 2;
      // The Jorge lawn can sit 35 mm below the folded base. Bury only
      // the first row in both backings, leaving the crest and tips alone.
      const root = t === 0 ? 0.045 : 0;
      return new T.Vector3(dx * a * reach - dz * side, y + Math.abs(edge) * 0.006 - root, dz * b * reach + dx * side);
    }
    for (let k = 0; k < 9; k++) {
      const t = k / 9, u = (k + 1) / 9;
      for (const j of [-1, 0]) {
        const color = tint.clone().multiplyScalar((0.46 + 0.62 * t) * (j ? 1 : 0.78)).toArray();
        blades.quad(xyz(point(t, j)), xyz(point(t, j + 1)), xyz(point(u, j + 1)), xyz(point(u, j)), 0, 0, { color });
      }
    }
  }
  const leaves = new T.Mesh(blades.build(), new T.MeshStandardMaterial({
    side: T.DoubleSide, vertexColors: true, roughness: 0.58,
  }));
  leaves.castShadow = leaves.receiveShadow = true;
  return leaves;
}

// IMG_2642 at the kerb, IMG_2645 and 3033 from the lawn. One broad,
// cupped leaf per shoot. The instance scales x/y but z is in metres.
function gateLeaf() {
  const leaf = new T.BufferGeometry();
  leaf.setAttribute("position", new T.Float32BufferAttribute([
    0, 0, 0, 0.61, 0.53, 0.039, 0.32, 0.94, 0.046,
    -0.25, 1, 0.044, -0.62, 0.62, 0.036,
  ], 3));
  leaf.setAttribute("color", new T.Float32BufferAttribute([
    0.48, 0.44, 0.32, 0.84, 0.77, 0.56, 1.21, 1.09, 0.78,
    1.15, 1.04, 0.73, 0.76, 0.69, 0.49,
  ], 3));
  leaf.setIndex([0, 1, 2, 0, 2, 3, 0, 3, 4]);
  leaf.computeVertexNormals();
  return leaf;
}

/** A coat of glossy leaves over the points `surface` picks, round a dark core. */
function leafy(core: T.BufferGeometry | null, count: number, rng: () => number, surface: () => Point, flower?: string, petals = 0.09, scale = 1, gate = false): T.Group {
  const group = new T.Group();
  if (core) addCore(group, core);
  // One leaf: a shallow fold along the midrib.
  const leaf = new T.BufferGeometry();
  leaf.setAttribute("position", new T.Float32BufferAttribute([0, 0, 0, 0.5, 0.45, 0.1, 0, 1, 0.04, 0, 0, 0, 0, 1, 0.04, -0.5, 0.45, 0.1], 3));
  leaf.computeVertexNormals();
  const leaves = new T.InstancedMesh(gate ? gateLeaf() : leaf,
    new T.MeshStandardMaterial({ roughness: gate ? 0.4 : 0.55, side: T.DoubleSide, vertexColors: gate }), count);
  for (let i = 0; i < count; i++) {
    const { at, n } = surface(), petal = !!flower && n.y > -0.1 && rng() < petals;
    const out = n.clone().add(new T.Vector3(rng() - 0.5, rng() - 0.25, rng() - 0.5).multiplyScalar(1.3)).normalize();
    at.addScaledVector(n, -0.05 + rng() * 0.055 + (petal ? 0.03 : 0));
    const up = new T.Vector3(rng() - 0.5, 0.75, rng() - 0.5).addScaledVector(n, 0.45), x = up.cross(out).normalize();
    const size = (0.055 + rng() * 0.045) * scale;
    leaves.setMatrixAt(i, new T.Matrix4().makeBasis(x.clone().multiplyScalar(size * 0.6), out.clone().cross(x).multiplyScalar(size), out).setPosition(at));
    leaves.setColorAt(i, new T.Color(petal ? flower : ["#3d5534", "#4c663d", "#5f7a49", "#354a2f"][Math.floor(rng() * 4)]).offsetHSL(0, 0, (rng() - 0.5) * 0.06));
  }
  leaves.receiveShadow = true;
  leaves.computeBoundingSphere();
  leaves.castShadow = !core; // a hedge's core casts for it
  return group.add(leaves);
}
/** A square-clipped hedge, x along it, z across. */
function clipped(length: number, depth: number, height: number, seed: number, gate: boolean): T.Group {
  const rng = seeded(seed), a = length / 2, b = depth / 2;
  const faces: [number, (u: number, v: number) => T.Vector3, T.Vector3][] = [
    [length * height, (u, v) => new T.Vector3(u * a, v * height, b), new T.Vector3(0, 0, 1)],
    [length * height, (u, v) => new T.Vector3(u * a, v * height, -b), new T.Vector3(0, 0, -1)],
    [depth * height, (u, v) => new T.Vector3(a, v * height, u * b), new T.Vector3(1, 0, 0)],
    [depth * height, (u, v) => new T.Vector3(-a, v * height, u * b), new T.Vector3(-1, 0, 0)],
    [length * depth, (u, v) => new T.Vector3(u * a, height, (v * 2 - 1) * b), new T.Vector3(0, 1, 0)],
  ];
  const total = faces.reduce((n, f) => n + f[0], 0);
  // Three triangles per gate leaf at two thirds density keeps the
  // original two-triangle coat budget on each clipped face.
  const count = Math.round(total * 620);
  return leafy(new T.BoxGeometry(length - 0.1, height - 0.05, depth - 0.1).translate(0, (height - 0.05) / 2, 0), gate ? Math.floor(count * 2 / 3) : count, rng, () => {
    let pick = rng() * total;
    const f = faces.find((x) => (pick -= x[0]) <= 0) ?? faces[4];
    return { at: f[1](rng() * 2 - 1, rng()), n: f[2].clone() };
  }, undefined, 0.09, 1, gate);
}
/** A full, rounded shrub that sits on the ground: widest a third of the way up. */
function mound(length: number, depth: number, height: number, seed: number, plant: Plant): T.Group {
  const rng = seeded(seed), mid = height * 0.36, a = length / 2, b = depth / 2, lump = rng() * 6;
  const skin = (t: number, y: number, k: number) => {
    const r = Math.sqrt(1 - y * y) * (1 + 0.07 * Math.sin(t * 3 + lump) + 0.05 * Math.sin(t * 5 + y * 4 + lump)) * k;
    return new T.Vector3(Math.cos(t) * r * a, mid + y * k * (height - mid), Math.sin(t) * r * b);
  };
  const core = new T.SphereGeometry(1, 18, 12), p = core.getAttribute("position") as T.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const q = skin(Math.atan2(p.getZ(i), p.getX(i)), T.MathUtils.clamp(p.getY(i), -1, 1), 0.9);
    p.setXYZ(i, q.x, q.y, q.z);
  }
  core.computeVertexNormals();
  if (plant.id === "west-strap-leaves") {
    const group = new T.Group();
    // Keep the existing walkSolid envelope. The ribbons cast their own shadows.
    addCore(group, core, false);
    return group.add(strapLeaves(length, depth, height, seed));
  }
  return leafy(core, Math.round(Math.PI * (a + b) * height * 900), rng, () => {
    const t = rng() * Math.PI * 2, y = -0.55 + rng() * 1.55, at = skin(t, Math.min(1, y), 1);
    return { at, n: new T.Vector3(at.x / a / a, (at.y - mid) / (height - mid) ** 2, at.z / b / b).normalize() };
  }, plant.flower);
}
const CACTUS_TRUNK = 0.45;

type Slab = { s: [number, number]; out: number; y: [number, number] };
/**
 * A trained climber (IMG_2642, IMG_3034): a bare woody trunk or two, branches that fan out over the wall, and leaves in
 * loose clumps along them. x runs along the wall from the root in the `sign` direction, z out of it. Nothing grows through a slab.
 */
function vine(p: Plant, sign: number, slabs: Slab[], seed: number): T.Group {
  const rng = seeded(seed), wood = new MeshBuilder(), root = p.root!, H = p.height, V = T.Vector3;
  const inSlab = (q: T.Vector3) => slabs.some((b) => { const s = root + q.x * sign; return s > b.s[0] - 0.07 && s < b.s[1] + 0.07 && q.z < b.out + 0.07 && q.y > b.y[0] - 0.05 && q.y < b.y[1] + 0.04; });
  const lo = Math.min(...p.s.map((s) => (s - root) * sign)), hi = Math.max(...p.s.map((s) => (s - root) * sign));
  const clumps: { q: T.Vector3; r: number }[] = [];
  const stem = (a: T.Vector3, b: T.Vector3, r0: number, r1: number): boolean => {
    for (let i = 1; i <= 8; i++) if (inSlab(a.clone().lerp(b, i / 8))) return false;
    rod(wood, a, b, r0, r1, 6);
    return true;
  };
  const branch = (from: T.Vector3, lean: number, length: number, r: number, depth: number) => {
    let a = from, turn = lean;
    const steps = 4;
    for (let i = 0; i < steps; i++) {
      turn += (rng() - 0.5) * 0.7;
      const step = (length / steps) * (0.8 + rng() * 0.4);
      // Shoots turn back before the edge of their space rather than lining up along it.
      if (a.x + Math.sin(turn) * step > hi - rng() * 0.35 * (hi - lo) || a.x + Math.sin(turn) * step < lo + rng() * 0.35 * (hi - lo)) turn = (a.x > (lo + hi) / 2 ? -1 : 1) * rng() * 0.8;
      const b = new V(T.MathUtils.clamp(a.x + Math.sin(turn) * step, lo, hi), a.y + Math.cos(turn) * step, 0.06 + rng() * 0.13);
      if (b.y > H * (0.72 + 0.28 * rng())) return;
      if (!stem(a, b, r * (1 - i * 0.18), r * (0.82 - i * 0.18))) return;
      if (depth || i) clumps.push({ q: b, r: 0.1 + rng() * 0.2 });
      if (depth < 2 && rng() < 0.75) branch(b, turn + (rng() < 0.5 ? -1 : 1) * (0.6 + rng() * 0.7), length * 0.5, r * 0.5, depth + 1);
      a = b;
    }
  };
  for (let k = 0; k < 2; k++) {
    let a = new V((k - 0.5) * 0.12, 0, 0.09);
    const top = H * (p.flower ? 0.2 : 0.3) * (0.8 + rng() * 0.4);
    for (let i = 1; i <= 4; i++) {
      const b = new V(T.MathUtils.clamp((k - 0.5) * 0.12 + (rng() - 0.5) * 0.16, lo, hi), (top * i) / 4, 0.07 + rng() * 0.05);
      if (!stem(a, b, 0.032 - i * 0.003, 0.029 - i * 0.003)) break;
      a = b;
    }
    // One leader keeps to the root's own line, which the data puts clear of balconies.
    branch(a, 0, H - a.y, 0.018, 0);
    for (let i = 0; i < 3; i++) branch(a, (rng() - 0.5) * 2.9, (H - a.y) * (0.5 + rng() * 0.4), 0.014, 0);
  }
  const group = new T.Group(), bark = new T.Mesh(wood.build(), new T.MeshStandardMaterial({ color: 0x7c6a55, roughness: 0.95 }));
  bark.castShadow = bark.receiveShadow = true;
  group.add(bark);
  const spots = clumps.flatMap((c) => Array.from({ length: Math.round(c.r * (p.flower ? 230 : 120)) }, () => {
    const d = new V(rng() + rng() - 1, rng() + rng() - 1, (rng() - 0.35) * 0.9).multiplyScalar(c.r), at = c.q.clone().add(d);
    at.z = Math.max(0.05, at.z);
    return { at, n: new V(d.x * 1.5, d.y + 0.1, 0.35).normalize() };
  })).filter(({ at }) => at.x > lo - 0.12 && at.x < hi + 0.12 && !inSlab(at));
  let i = 0;
  return group.add(leafy(null, spots.length, rng, () => spots[i++], p.flower, 0.42, 1.05));
}
// IMG_2640, 2980–2982. Clipped returns at the drain and clumps rising
// along the window beds. One instanced coat for the whole private spur.
export function courtPlanting(frames: T.Matrix4[], end: T.Matrix4, kit: FrontKit) {
  const rng = seeded(2982), spots: Point[] = [];
  for (const frame of frames) {
    kit.on(frame);
    // Each origin is the inner corner of the mapped return. Leave the
    // door jamb and the slotted strip in front of the bed exposed.
    kit.box("white", [-0.67, 0.39], [-0.065, 0.2], [-0.49, 0.74]);
    kit.box("dark", [-0.61, 0.33], [0.2, 0.207], [-0.43, 0.68]);
    function bush(x: number, z: number, a: number, b: number, h: number, square = false) {
      const y = 0.19;
      const core = square
        ? new T.BoxGeometry(a * 1.76, h * 0.81, b * 1.76)
        : new T.SphereGeometry(1, 10, 6).scale(a * 0.86, h * 0.48, b * 0.86);
      core.translate(x, y + h * 0.49, z);
      kit.put("dark", core);
      const count = Math.round(540 * (a * b + h * (a + b)));
      for (let i = 0; i < count; i++) {
        const t = rng() * 2 * Math.PI, v = rng() * 1.92 - 0.92;
        const r = Math.sqrt(1 - v * v);
        const n = new T.Vector3(Math.cos(t) * r, v, Math.sin(t) * r);
        const p = n.clone();
        if (square) p.divideScalar(Math.max(Math.abs(p.x), Math.abs(p.y), Math.abs(p.z)));
        p.set(x + p.x * a, y + (p.y + 1) * h / 2, z + p.z * b);
        spots.push({ at: p.applyMatrix4(frame), n: n.transformDirection(frame) });
      }
    }
    bush(-0.14, 0.11, 0.48, 0.56, 0.79, true);
    for (let i = 0; i < 7; i++) bush(2.14 + i * 0.6, 0.29, 0.34, 0.26, [0.41, 0.62, 0.75, 1.83, 1.58, 1.04, 0.83][i]);
  }
  let i = 0;
  const group = leafy(null, spots.length, rng, () => spots[i++], undefined, 0, 1.38, true);
  // IMG_2982 has a flowering stem trained up the left of the far arch.
  // The sparse branch and pink clusters stay on the closed end wall.
  kit.on(end);
  const stem = (t: number) => new T.Vector3(0.53 + 2.67 * t ** 3, 3.09 * (1 - (1 - t) ** 3), 0.59);
  for (let j = 0; j < 12; j++) {
    const a = stem(j / 12), b = stem((j + 1) / 12);
    const branch = new T.CylinderGeometry(0.037, 0.042, a.distanceTo(b) + 0.012, 6);
    branch.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), b.clone().sub(a).normalize()));
    kit.put("timber", branch.translate(...a.lerp(b, 0.5).toArray()));
  }
  group.add(leafy(null, 1450, rng, () => {
    const t = 0.36 + rng() * 0.64, n = new T.Vector3(rng() - 0.5, rng() - 0.5, rng() - 0.25).normalize();
    const at = stem(t).addScaledVector(n, 0.13 + 0.11 * Math.sin(32 * t));
    return { at: at.applyMatrix4(end), n: n.transformDirection(end) };
  }, "#b53776", 0.24, 1.62));
  group.name = "jorge-court-planting";
  return group;
}

/** Clipped hedges, shrubs, climbers, the big candelabra cactus and the white planters against the fronts. */
export function frontPlanting(map: Skeleton, ground: (x: number, z: number) => number): T.Group {
  const all = new T.Group();
  all.name = "south-pool-front-planting";
  plants.forEach((p, i) => {
    const f = frontEdge(map, p.building, p.edge), length = p.s[1] - p.s[0], mid = (p.s[0] + p.s[1]) / 2;
    const m = f.matrix(0), e = m.elements, seed = 4100 + i * 37;
    // The plants' own axes: x along the wall, z out of it. A mirrored wall is turned to face the same way.
    const mirrored = m.determinant() < 0, yaw = Math.atan2(e[8], e[10]);
    let o: T.Group, s = mid, out = 0;
    if (p.kind === "climber") {
      const slabs = plan.walls.filter((w) => w.building === p.building && w.edge === p.edge).flatMap((w) => {
        const x = w as unknown as { slabs?: Slab[]; awnings?: { s: [number, number]; out: number; y: number }[] };
        return [...(x.slabs ?? []), ...(x.awnings ?? []).map((a) => ({ s: a.s, out: a.out + 0.22, y: [a.y - 0.1, a.y + 0.1] as [number, number] }))];
      });
      s = p.root!;
      o = vine(p, mirrored ? -1 : 1, slabs, seed);
      out = p.out as number;
    } else {
      const [a, b] = p.out as [number, number], along = length >= b - a;
      out = (a + b) / 2;
      if (p.kind === "hedge") {
        // Continue the gate leaf onto the terrace hedges in IMG_2645 and 3033.
        const depth = b - a, gate = p.id.startsWith("west-");
        o = new T.Group().add(along ? clipped(length, depth, p.height, seed, gate) : clipped(depth, length, p.height, seed, gate));
        if (!along) o.children[0].rotation.y = Math.PI / 2;
      } else
        o = mound(length, b - a, p.height, seed, p);
    }
    const [x, z] = f.at(s, out), [gx, gz] = f.at(mid, out + 0.3);
    o.position.set(x, (p.kind === "climber" ? Math.min(ground(x, z), ground(gx, gz)) : ground(x, z)) - 0.03, z);
    o.rotation.y = yaw;
    o.name = `front-plant:${p.id}`;
    all.add(o);
  });
  const { at: [x, z], height, spread } = plan.cactus;
  const cactus = candelabraCactus({ height, spread, seed: 3034, trunks: 4 });
  (cactus.material as T.MeshStandardMaterial).color.setRGB(1.25, 1.22, 0.72); // the yellower green of IMG_2642
  cactus.position.set(x, ground(x, z) - 0.05, z);
  all.add(cactus);
  const boxes = plan.planters, f = frontEdge(map, boxes.building, boxes.edge);
  for (const s of boxes.s) {
    const [px, pz] = f.at((s[0] + s[1]) / 2, (boxes.out[0] + boxes.out[1]) / 2);
    const box = new T.Mesh(new T.BoxGeometry(s[1] - s[0], boxes.height + 0.1, boxes.out[1] - boxes.out[0]), finishes.white);
    const e = f.matrix(0).elements;
    box.rotation.y = Math.atan2(e[8], e[10]);
    box.position.set(px, ground(px, pz) + boxes.height / 2 - 0.05, pz);
    box.castShadow = box.receiveShadow = true;
    all.add(box);
  }
  return all;
}
/** Outlines of the hedges and shrubs that stand on the lawn, and round obstacles, for the walk test. */
export function plantObstacles(map: Skeleton): Vec2[][] {
  const flat = plants.filter((p) => p.kind !== "climber").map((p) => {
    const f = frontEdge(map, p.building, p.edge), [a, b] = p.out as [number, number];
    return [f.at(p.s[0], a), f.at(p.s[1], a), f.at(p.s[1], b), f.at(p.s[0], b)];
  });
  const [x, z] = plan.cactus.at, r = CACTUS_TRUNK;
  const boxes = plan.planters, f = frontEdge(map, boxes.building, boxes.edge);
  const row = [f.at(boxes.s[0][0], boxes.out[0]), f.at(boxes.s[2][1], boxes.out[0]), f.at(boxes.s[2][1], boxes.out[1]), f.at(boxes.s[0][0], boxes.out[1])];
  return [...flat, row, [[x - r, z - r], [x + r, z - r], [x + r, z + r], [x - r, z + r]]];
}
