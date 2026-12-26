import * as T from "three";
import plan from "../../../../data/south_pool_fronts.json";
import { candelabraCactus } from "../../../candelabra-cactus";
import { seeded, wallClimber } from "../../../clipped-plants";
import type { Skeleton, Vec2 } from "../../../types";
import { finishes } from "./frontKit";
import { frontEdge } from "./fronts";

type Plant = {
  id: string; kind: string; building: string; edge: number; s: [number, number];
  out: number | [number, number]; height: number; foot?: number; flower?: string;
};
const plants = plan.planting as unknown as Plant[];
type Point = { at: T.Vector3; n: T.Vector3 };
/** A coat of glossy leaves over the points `surface` picks, round a dark core. */
function leafy(core: T.BufferGeometry, count: number, rng: () => number, surface: () => Point, flower?: string): T.Group {
  const group = new T.Group();
  const inside = new T.Mesh(core, new T.MeshStandardMaterial({ color: 0x1f2f1a, roughness: 1 }));
  inside.castShadow = inside.receiveShadow = true;
  // One leaf: a shallow fold along the midrib.
  const leaf = new T.BufferGeometry();
  leaf.setAttribute("position", new T.Float32BufferAttribute([0, 0, 0, 0.5, 0.45, 0.1, 0, 1, 0.04, 0, 0, 0, 0, 1, 0.04, -0.5, 0.45, 0.1], 3));
  leaf.computeVertexNormals();
  const leaves = new T.InstancedMesh(leaf, new T.MeshStandardMaterial({ roughness: 0.55, side: T.DoubleSide }), count);
  for (let i = 0; i < count; i++) {
    const { at, n } = surface(), petal = !!flower && n.y > -0.1 && rng() < 0.09;
    const out = n.clone().add(new T.Vector3(rng() - 0.5, rng() - 0.25, rng() - 0.5).multiplyScalar(1.3)).normalize();
    at.addScaledVector(n, -0.05 + rng() * 0.055 + (petal ? 0.03 : 0));
    const up = new T.Vector3(rng() - 0.5, 0.75, rng() - 0.5).addScaledVector(n, 0.45), x = up.cross(out).normalize();
    const size = 0.055 + rng() * 0.045;
    leaves.setMatrixAt(i, new T.Matrix4().makeBasis(x.clone().multiplyScalar(size * 0.6), out.clone().cross(x).multiplyScalar(size), out).setPosition(at));
    leaves.setColorAt(i, new T.Color(petal ? flower : ["#3d5534", "#4c663d", "#5f7a49", "#354a2f"][Math.floor(rng() * 4)]).offsetHSL(0, 0, (rng() - 0.5) * 0.06));
  }
  leaves.receiveShadow = true;
  leaves.computeBoundingSphere();
  return group.add(inside, leaves);
}
/** A square-clipped hedge, x along it, z across. */
function clipped(length: number, depth: number, height: number, seed: number): T.Group {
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
  });
}
/** A full, rounded shrub that sits on the ground: widest a third of the way up. */
function mound(length: number, depth: number, height: number, seed: number, flower?: string): T.Group {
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
  return leafy(core, Math.round(Math.PI * (a + b) * height * 900), rng, () => {
    const t = rng() * Math.PI * 2, y = -0.55 + rng() * 1.55, at = skin(t, Math.min(1, y), 1);
    return { at, n: new T.Vector3(at.x / a / a, (at.y - mid) / (height - mid) ** 2, at.z / b / b).normalize() };
  }, flower);
}
const CACTUS_TRUNK = 0.45;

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
      o = wallClimber({ length, height: p.height, depth: 0.38, seed, flowers: p.flower ? Math.round(length * p.height * 120) : 0, flowerColour: p.flower, sparse: !p.flower });
      s = mirrored ? p.s[1] : p.s[0];
      out = p.out as number;
    } else {
      const [a, b] = p.out as [number, number], along = length >= b - a;
      out = (a + b) / 2;
      if (p.kind === "hedge") {
        o = new T.Group().add(along ? clipped(length, b - a, p.height, seed) : clipped(b - a, length, p.height, seed));
        if (!along) o.children[0].rotation.y = Math.PI / 2;
      } else
        o = mound(length, b - a, p.height, seed, p.flower);
    }
    const [x, z] = f.at(s, out), [gx, gz] = f.at(mid, out + 0.3);
    o.position.set(x, (p.kind === "climber" ? Math.min(ground(x, z), ground(gx, gz)) + (p.foot ?? 0) : ground(x, z)) - 0.03, z);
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
