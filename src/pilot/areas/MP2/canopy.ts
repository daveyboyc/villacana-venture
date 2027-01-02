import { Color, Mesh, Vector3, type Group } from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import plan from "../../../../data/middle_pool_garden.json";
import { middleGatewayFrame } from "../../../middle-pool";
import { Planting } from "../../kit/planting";
import { frameFrom, toWorld, type P2 } from "../../util/geom";
import { mulberry32 } from "../../util/rng";
import { benchPlants } from "./gate";
import type { MeshBuilder, V3 } from "../../util/mesh";
import { axis, beds } from "./plan";
import patios from "../MP1/patioPlan";
import { border, gardenFronts } from "./returns";

// Keep a continuous woody core behind the loose tips. Existing kit shrubs
// are hemispheres, so use their actual radius at the height of each spray.
function gardenLeaves() {
  const plants = new Planting(2194),
    rng = mulberry32(2195);
  const houses = gardenFronts();
  for (const { front, along, out, kind, height, width } of plan.gardens) {
    if (kind !== "shrub") continue;
    const { frame, side } = houses.find((h) => h.house.id === front)!;
    const [x, z] = toWorld(frame, along, side * out);
    // Set the leaf bases just inside the existing kit ellipsoid. Distribute
    // by projected area so the larger clipped bushes have no bare fronts.
    for (let i = 0; i < Math.ceil(7 * width * height); i++) {
      plants.cover(
        new Vector3(x, 0.06, z),
        new Vector3(width * 0.463, height * 0.926, width * 0.463),
      );
    }
    for (let i = 0; i < 4; i++) {
      const t = 0.18 + 0.7 * rng(),
        a = i * 2.4;
      const r = width * 0.38 * Math.sqrt(1 - t * t);
      plants.cover(
        new Vector3(
          x + r * Math.cos(a),
          0.06 + height * 0.84 * t,
          z + r * Math.sin(a),
        ),
        new Vector3(0.14, 0.14 + rng() * 0.12, 0.14),
      );
    }
  }
  // Scatter over the two existing beds, well back from the private door.
  for (const { planting: p, height } of beds) {
    const [start, end] = p.along;
    for (let a = start + 0.18; a < end - 0.17; a += 0.26 + rng() * 0.16) {
      const [x, z] = toWorld(axis, a, p.across + 0.08 * rng() - 0.04);
      plants.cover(
        new Vector3(x, height - 0.05, z),
        new Vector3(0.21, 0.19 + rng() * 0.25, 0.21),
      );
    }
  }
  const shrubs = plants.takeGeometry();
  const { position: p } = shrubs.attributes;
  // Widen the leaf, not its stem spacing. Planting.cover emits two
  // triangles per blade with a common first vertex.
  for (let i = 0; i < p.count; i += 6) {
    const root = new Vector3().fromBufferAttribute(p, i);
    const f = 1.26 + rng() * 0.46;
    for (let j = i + 1; j < i + 6; j++) {
      const tip = new Vector3()
        .fromBufferAttribute(p, j)
        .sub(root)
        .multiplyScalar(f)
        .add(root);
      p.setXYZ(j, tip.x, Math.max(0.028, tip.y), tip.z);
    }
  }
  const parts = [shrubs];
  // IMG_2678 and IMG_2193. Only these two patio sides belong to MP2.
  for (const side of patios.sides.filter((s) =>
    /^middle-pool-(south|east)-/.test(s.id),
  )) {
    const [p, q] = side.front;
    const f = frameFrom(p as P2, [q[0] - p[0], q[1] - p[1]]);
    const world = ([a, c]: number[]) =>
      toWorld(f, a, "mirror" in side && side.mirror ? -c : c);
    for (const h of side.hedges) {
      const [x, z] = world(h.from),
        [u, v] = world(h.to);
      const length = Math.hypot(u - x, v - z);
      plants.hedge(new Vector3(), length, false, true, true);
      parts.push(
        plants
          .takeGeometry()
          .scale(1, 1, (h.depth - 0.085) / 0.46)
          .rotateY(-Math.atan2(v - z, u - x))
          .translate((x + u) / 2, h.height + side.level - 0.315, (z + v) / 2),
      );
    }
  }
  return parts;
}

// Low green bank beneath the opposite sills, not another run of tall
// climbers. Compress the kit tufts across the lane to fit the wall joint.
function verge() {
  const plants = new Planting(2666),
    rng = mulberry32(2335);
  const { frame: f, length } = border;
  for (let a = 0.16; a < length - 0.11; a += 0.18 + 0.1 * rng()) {
    const h = 0.21 + 0.29 * rng() + 0.24 * Math.max(0, Math.sin(1.84 * a));
    plants.cover(new Vector3(a, 0.067, 0), new Vector3(0.19, h, 0.16));
  }
  return plants
    .takeGeometry()
    .scale(1, 1, 0.5)
    .rotateY(-Math.atan2(f.az, f.ax))
    .translate(f.ox + f.cx * 0.063, 0, f.oz + f.cz * 0.063);
}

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
    // A trained cane turns out along the lintel. Keep its lowest third
    // upright, then let the last branches run almost horizontally.
    const trained = Math.abs(reach) > 1.6;
    for (let i = 0; i < p.count; i++) {
      const t = p.getY(i) / 2.53;
      const rise = trained ? t * (1.9 - 0.9 * t) : t;
      const u =
        p.getZ(i) * 1.46 + reach * t * t + 0.1 * t * Math.sin(8 * t + phase);
      const v = (p.getX(i) + 0.97) * 1.15;
      p.setXYZ(
        i,
        x + along[0] * u - along[1] * v,
        root + rise * height,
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
    // Gather small, overlapping flower heads around actual twig tips instead
    // of colouring every branch alike. The paired leaves begin at vertex 0.
    // The long canes stay visible below each crown.
    parts.push(g);
    const blooms = new Planting(Math.floor(rng() * 1e6));
    for (const t of trained
      ? [0.58, 0.76, 0.87, 0.94, 0.97, 0.996]
      : [0.54, 0.72, 0.86, 0.96]) {
      if (rng() < 0.15) continue;
      let pick = 0,
        best = Infinity;
      for (let i = 0; i < p.count; i += 3) {
        const err = Math.abs(p.getY(i) - (root + t * height));
        if (err < best && color.getY(i) > color.getX(i)) {
          best = err;
          pick = i;
        }
      }
      const centre = new Vector3().fromBufferAttribute(p, pick);
      blooms.cover(
        centre,
        new Vector3(0.15 + rng() * 0.12, 0.13 + rng() * 0.16, 0.16),
      );
    }
    const crown = blooms.takeGeometry();
    const { position: v, color: c } = crown.attributes;
    for (let i = 0; i < v.count; i += 6) {
      const patch =
        Math.sin(phase + v.getX(i) * 6) +
        Math.sin(v.getZ(i) * 4 - v.getY(i) * 7);
      if (
        v.getY(i) < 1.94 ||
        patch < -0.35 ||
        rng() > flowers * (1 + 0.55 * patch)
      )
        continue;
      const tint = rng() > 0.57 ? rose : pink;
      for (let j = i; j < i + 6; j++) c.setXYZ(j, tint.r, tint.g, tint.b);
    }
    parts.push(crown);
  }

  const houses = gardenFronts();
  for (const { front, along, out, kind, height } of plan.gardens) {
    if (kind !== "vine") continue;
    const { frame: f, side } = houses.find(({ house }) => house.id === front)!;
    const root = toWorld(f, along, side * (out + 0.1));
    const tangent: P2 = [side * f.ax, side * f.az];
    // IMG_2193/4 and the upper-floor view. Alternate trailing and upright
    // habits according to the available wall, leaving the balcony post clear.
    const balcony = out > 1;
    const end = front.endsWith("south-east-front") && along > 4;
    leader(
      root,
      tangent,
      0.34,
      height * (0.73 + 0.19 * rng()),
      balcony ? 0.84 : 1.68 + rng() * 0.57,
      0.56,
    );
    leader(
      root,
      tangent,
      0.34,
      height * (0.91 + 0.22 * rng()),
      end ? -2.69 : -0.58 - rng() * 0.77,
      0.39,
    );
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
    leader(root, east.along, 0, 3.38, -Math.sign(u) * 1.69, 0.6);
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
  const red = new Color(0xe03236);
  const tips = kit.takeGeometry();
  const { position, color } = tips.attributes;
  for (let i = 0; i < position.count; i += 6) {
    const high = position.getY(i) > 2;
    const cluster =
      Math.cos(29 * position.getX(i)) + Math.cos(20 * position.getZ(i));
    if (high ? rng() > 0.24 : cluster < 0.74 || rng() > 0.66) continue;
    const flower = high ? pink : red;
    for (let j = i; j < i + 6; j++)
      color.setXYZ(j, flower.r, flower.g, flower.b);
  }
  parts.push(tips, verge(), ...gardenLeaves());
  // Same material, shadows and teardown as the garden's original leaves.
  leaves.geometry = mergeGeometries(parts);
  for (const g of parts) g.dispose();
}

// IMG_2334/2671/2666. The old bed was on the pool side of the arch.
// Keep strap leaves inside the inferred cream edge beyond the gate.
// Alternate the heights and leave low stretches beneath the sills.
// Even a bent tip stays within the existing 230 mm centre clearance.
export function laneEdge(leaves: MeshBuilder) {
  const rng = mulberry32(2334);
  for (const [start, end] of [
    [3.91, 4.72],
    [5.25, 7.18],
    [8.18, 9.87],
    [10.38, 11.08],
  ]) {
    for (let along = start; along < end; along += 0.09 + rng() * 0.09) {
      const root = 0.038 + rng() * 0.026;
      const height = 0.22 + rng() * 0.27;
      for (let i = 0; i < 19; i++) {
        const angle = i * 2.4;
        const reach = 0.042 + rng() * 0.11,
          bend = 0.22 * Math.cos(angle);
        const h = height * (0.57 + 0.43 * rng()),
          w = 0.009 + rng() * 0.009;
        leaves.seed = 0.18 + rng() * 0.62;
        const p = (t: number, width: number): V3 => {
          const [x, z] = toWorld(
            border.frame,
            along - 3.8 + bend * t + width,
            root + reach * t * t,
          );
          return [x, h * t * (2.4 - 1.62 * t) + 0.067, z];
        };
        leaves.quad(p(0, -0.002), p(0, 0.002), p(0.58, w), p(0.58, -w));
        leaves.quad(p(0.58, -w), p(0.58, w), p(1, 0.001), p(1, -0.001));
      }
    }
  }
}
