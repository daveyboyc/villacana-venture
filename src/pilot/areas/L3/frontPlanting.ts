import * as T from "three";
import plan from "../../../../data/south_pool_fronts.json";
import { candelabraCactus } from "../../../candelabra-cactus";
import { seeded } from "../../../clipped-plants";
import type { Skeleton, Vec2 } from "../../../types";
import { MeshBuilder } from "../../util/mesh";
import { rod, xyz } from "../W1/forms";
import { finishes } from "./frontKit";
import { frontEdge } from "./fronts";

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
      return new T.Vector3(dx * a * reach - dz * side, y + Math.abs(edge) * 0.006, dz * b * reach + dx * side);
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

// IMG_2642 close to the kerb, IMG_2645 and 3033 from the lawn. Clipped
// shoots end in little fans of leathery, spoon-shaped leaves. The instance
// frame scales x and y by leaf size but leaves z (the outward normal) in metres.
function gateLeafFan() {
  const blades = new MeshBuilder();
  blades.addAttr("color", 3);
  for (const angle of [-0.88, 0, 0.93]) {
    const reach = angle === 0 ? 1 : 0.76;
    function point(t: number, edge: number) {
      const width = 0.06 + 0.36 * Math.sin(Math.PI * t ** 1.35) ** 0.58;
      const x = edge * width, y = t * reach;
      const z = 0.068 * t - 0.024 * t * t + edge * width * angle * 0.015;
      return new T.Vector3(x * Math.cos(angle) + y * Math.sin(angle), y * Math.cos(angle) - x * Math.sin(angle), z);
    }
    // Three strips per leaf: the two hedges already carry thousands of instances.
    for (let k = 0; k < 3; k++) {
      const t = k / 3, u = (k + 1) / 3;
      const tone = (0.53 + 0.75 * t) * (angle === 0 ? 1 : 0.81);
      blades.quad(xyz(point(t, -1)), xyz(point(t, 1)), xyz(point(u, 1)), xyz(point(u, -1)),
        0, 0, { color: [tone * 1.13, tone, tone * 0.68] });
    }
  }
  return blades.build();
}

/** A coat of glossy leaves over the points `surface` picks, round a dark core. */
function leafy(core: T.BufferGeometry | null, count: number, rng: () => number, surface: () => Point, flower?: string, petals = 0.09, scale = 1, gate = false): T.Group {
  const group = new T.Group();
  if (core) addCore(group, core);
  // One leaf: a shallow fold along the midrib.
  const leaf = new T.BufferGeometry();
  leaf.setAttribute("position", new T.Float32BufferAttribute([0, 0, 0, 0.5, 0.45, 0.1, 0, 1, 0.04, 0, 0, 0, 0, 1, 0.04, -0.5, 0.45, 0.1], 3));
  leaf.computeVertexNormals();
  const leaves = new T.InstancedMesh(gate ? gateLeafFan() : leaf,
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
  return leafy(new T.BoxGeometry(length - 0.1, height - 0.05, depth - 0.1).translate(0, (height - 0.05) / 2, 0), Math.round(total * 620), rng, () => {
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
        // Gate setbacks are in the data so the collision and leaf runs agree.
        const depth = b - a, gate = p.id === "west-gate-hedge-sea" || p.id === "west-gate-hedge-north";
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
