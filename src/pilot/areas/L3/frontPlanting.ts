import * as T from "three";
import plan from "../../../../data/south_pool_fronts.json";
import { candelabraCactus } from "../../../candelabra-cactus";
import { looseShrub, seeded, wallClimber } from "../../../clipped-plants";
import type { Skeleton, Vec2 } from "../../../types";
import { finishes } from "./frontKit";
import { frontEdge } from "./fronts";

type Plant = {
  id: string; kind: string; building: string; edge: number; s: [number, number];
  out: number | [number, number]; height: number; foot?: number; flower?: string;
};
const plants = plan.planting as unknown as Plant[];
/** A square-clipped hedge: a dark core under a close coat of glossy leaves, x along it, z across. */
function clipped(length: number, depth: number, height: number, seed: number): T.Group {
  const rng = seeded(seed), group = new T.Group();
  const core = new T.Mesh(new T.BoxGeometry(length - 0.1, height - 0.05, depth - 0.1).translate(0, (height - 0.05) / 2, 0), new T.MeshStandardMaterial({ color: 0x1f2f1a, roughness: 1 }));
  core.castShadow = core.receiveShadow = true;
  // One leaf: a shallow fold along the midrib.
  const leaf = new T.BufferGeometry();
  leaf.setAttribute("position", new T.Float32BufferAttribute([0, 0, 0, 0.5, 0.45, 0.1, 0, 1, 0.04, 0, 0, 0, 0, 1, 0.04, -0.5, 0.45, 0.1], 3));
  leaf.computeVertexNormals();
  const faces: [number, (u: number, v: number) => T.Vector3, T.Vector3][] = [
    [length * height, (u, v) => new T.Vector3((u - 0.5) * length, v * height, depth / 2), new T.Vector3(0, 0, 1)],
    [length * height, (u, v) => new T.Vector3((u - 0.5) * length, v * height, -depth / 2), new T.Vector3(0, 0, -1)],
    [depth * height, (u, v) => new T.Vector3(length / 2, v * height, (u - 0.5) * depth), new T.Vector3(1, 0, 0)],
    [depth * height, (u, v) => new T.Vector3(-length / 2, v * height, (u - 0.5) * depth), new T.Vector3(-1, 0, 0)],
    [length * depth, (u, v) => new T.Vector3((u - 0.5) * length, height, (v - 0.5) * depth), new T.Vector3(0, 1, 0)],
  ];
  const place: T.Matrix4[] = [], tone: T.Color[] = [];
  for (const [area, at, n] of faces)
    for (let i = 0; i < area * 620; i++) {
      const p = at(rng(), rng()), out = n.clone().add(new T.Vector3(rng() - 0.5, rng() - 0.25, rng() - 0.5).multiplyScalar(1.3)).normalize();
      p.addScaledVector(n, -0.05 + rng() * 0.055);
      const up = new T.Vector3(rng() - 0.5, 0.75, rng() - 0.5).addScaledVector(n, 0.45), x = up.clone().cross(out).normalize();
      const size = 0.055 + rng() * 0.045;
      place.push(new T.Matrix4().makeBasis(x.clone().multiplyScalar(size * 0.6), out.clone().cross(x).multiplyScalar(size), out).setPosition(p));
      tone.push(new T.Color(["#3d5534", "#4c663d", "#5f7a49", "#354a2f"][Math.floor(rng() * 4)]).offsetHSL(0, 0, (rng() - 0.5) * 0.06));
    }
  const leaves = new T.InstancedMesh(leaf, new T.MeshStandardMaterial({ roughness: 0.55, side: T.DoubleSide }), place.length);
  place.forEach((m, i) => { leaves.setMatrixAt(i, m); leaves.setColorAt(i, tone[i]); });
  leaves.receiveShadow = true;
  leaves.computeBoundingSphere();
  group.add(core, leaves);
  return group;
}
const SHRUB_SINK = 1.45; // the shrub shape narrows to a stem: its lower third goes below ground so it sits full on the bed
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
        o = looseShrub({ width: length, depth: b - a, height: p.height * SHRUB_SINK, seed, leaf: "glossy", leafSize: [0.12, 0.055], greens: ["#3c5c2f", "#4d7038", "#64874a"], flowers: p.flower ? { count: 70, colour: p.flower } : undefined });
    }
    const [x, z] = f.at(s, out), [gx, gz] = f.at(mid, out + 0.3);
    o.position.set(x, (p.kind === "climber" ? Math.min(ground(x, z), ground(gx, gz)) + (p.foot ?? 0) : ground(x, z) - (p.kind === "shrub" ? p.height * (SHRUB_SINK - 1) : 0)) - 0.03, z);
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
