import { Color, Mesh, Vector3, type Group } from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import plan from "../../../../data/middle_pool_garden.json";
import { middleGatewayFrame } from "../../../middle-pool";
import { Planting } from "../../kit/planting";
import { toWorld, type P2 } from "../../util/geom";
import { mulberry32 } from "../../util/rng";
import { benchPlants } from "./gate";
import type { MeshBuilder, V3 } from "../../util/mesh";
import { axis, beds, sections } from "./plan";
import { gardenFronts } from "./returns";

// Second leaders growing from the reviewed stems. Bend the entire kit
// spray, including its twigs, so the leaves stay on the wood. Spread is
// inferred from IMG_2193, IMG_2666 and the upper-floor photograph.
export function canopy(garden: Group) {
  const leaves = garden.children.find((m) => m.name.endsWith(":plant"));
  if (!(leaves instanceof Mesh)) throw Error("Missing MP2 garden foliage");
  const kit = new Planting(2193),
    rng = mulberry32(2671);
  const parts = [leaves.geometry];
  const pink = new Color(0xc72664),
    rose = new Color(0xf75585);
  function leader(
    [x, z]: P2,
    along: P2,
    root: number,
    height: number,
    reach: number,
    flowers: number,
  ) {
    kit.vine(0, 0);
    const g = kit.takeGeometry(),
      { position: p, color } = g.attributes;
    const phase = rng() * Math.PI * 2;
    for (let i = 0; i < p.count; i++) {
      const t = p.getY(i) / 2.53;
      const u =
        p.getZ(i) * 1.46 + reach * t * t + 0.1 * t * Math.sin(8 * t + phase);
      const v = (p.getX(i) + 0.97) * 1.15;
      p.setXYZ(
        i,
        x + along[0] * u - along[1] * v,
        root + t * height,
        z + along[1] * u + along[0] * v,
      );
    }
    // Colour whole pairs of leaf triangles in patches on the outer sprays.
    for (let i = 0; i < p.count;) {
      if (color.getX(i) > color.getY(i)) {
        i += 3; // stem
        continue;
      }
      const y = p.getY(i);
      if (
        y > 2.15 &&
        Math.sin(5 * y + phase) + Math.cos(p.getX(i) * 6 - p.getZ(i) * 4) >
          0.1 &&
        rng() < flowers
      ) {
        const c = rng() < 0.34 ? rose : pink;
        for (let j = i; j < i + 6; j++) color.setXYZ(j, c.r, c.g, c.b);
      }
      i += 6;
    }
    g.computeVertexNormals();
    parts.push(g);
  }

  const houses = gardenFronts();
  for (const { front, along, out, kind, height } of plan.gardens) {
    if (kind !== "vine") continue;
    const { frame: f, side } = houses.find(({ house }) => house.id === front)!;
    const root = toWorld(f, along, side * (out + 0.1));
    const tangent: P2 = [side * f.ax, side * f.az];
    leader(root, tangent, 0.34, height * 0.86, 0.62 + rng() * 0.72, 0.48);
    leader(root, tangent, 0.34, height * 1.08, -0.75 - rng() * 0.8, 0.33);
  }
  for (const { bed, along, across, height } of plan.lane) {
    const soil = beds.find((b) => b.id === bed)!.height - 0.052;
    const root = toWorld(axis, along, across);
    leader(
      root,
      [-axis.ax, -axis.az],
      soil,
      height * 0.87,
      along > 6 && along < 8 ? 1.03 : -0.82,
      0.16,
    );
  }

  // Keep the gateway opening clear. Train the east branches along the
  // wall and pick up the existing trailing line over the south gate.
  const east = middleGatewayFrame();
  for (const u of [-1.53, 1.36]) {
    const root = east.at(u, 0.33);
    leader(root, east.along, 0, 2.96, Math.sign(u) * 1.36, 0.55);
    leader(root, east.along, 0, 3.38, -Math.sign(u) * 0.86, 0.6);
  }
  for (const [x, y, z] of benchPlants.climber.slice(3, 8))
    kit.cover(
      new Vector3(x, y - 0.035, z),
      new Vector3(0.23, 0.09 + rng() * 0.22, 0.21),
    );
  for (const {
    at: [x, z],
    radius,
  } of benchPlants.geraniums)
    kit.cover(
      new Vector3(x, benchPlants.soil + radius * 0.53, z),
      new Vector3(radius, radius * 0.74, radius),
    );
  const tips = kit.takeGeometry();
  const { position, color } = tips.attributes;
  for (let i = 0; i < position.count; i += 6) {
    if (
      rng() > (position.getY(i) > 2 && position.getX(i) < -124 ? 0.24 : 0.045)
    )
      continue;
    for (let j = i; j < i + 6; j++) color.setXYZ(j, pink.r, pink.g, pink.b);
  }
  parts.push(tips);
  // Same material, shadows and teardown as the garden's original leaves.
  leaves.geometry = mergeGeometries(parts);
  for (const g of parts) g.dispose();
}

// IMG_2334/2671/2666. The old bed was on the pool side of the arch.
// Beyond it the wall meets the tiles. Infer only short fans of strap
// leaves at the joint, skipping the two glazed bays and the doorway.
// Even a bent tip stays within the existing 230 mm centre clearance.
export function laneEdge(leaves: MeshBuilder) {
  const rng = mulberry32(2334);
  for (const [start, end] of [
    [3.68, 4.02],
    [5.6, 6.8],
    [8.9, 9.72],
    [10.38, 11.08],
  ]) {
    for (let along = start; along < end; along += 0.09 + rng() * 0.09) {
      const s = sections.find((s) => along <= s.b)!;
      const edge = s.l + ((s.r - s.l) * (along - s.a)) / (s.b - s.a);
      const height = 0.22 + rng() * 0.27;
      for (let i = 0; i < 19; i++) {
        const angle = i * 2.4;
        const reach = 0.035 + rng() * 0.15,
          bend = 0.22 * Math.cos(angle);
        const h = height * (0.57 + 0.43 * rng()),
          w = 0.009 + rng() * 0.009;
        leaves.seed = 0.18 + rng() * 0.62;
        const p = (t: number, width: number): V3 => {
          const [x, z] = toWorld(
            axis,
            along + bend * t + width,
            edge + 0.009 + reach * t * t,
          );
          return [x, h * t * (2.4 - 1.62 * t) - 0.003, z];
        };
        leaves.quad(p(0, -0.002), p(0, 0.002), p(0.58, w), p(0.58, -w));
        leaves.quad(p(0.58, -w), p(0.58, w), p(1, 0.001), p(1, -0.001));
      }
    }
  }
}
