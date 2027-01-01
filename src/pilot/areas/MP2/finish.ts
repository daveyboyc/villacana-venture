import { Mesh, Vector3 } from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import plan from "../../../../data/middle_pool_garden.json";
import { gateway } from "../../../../data/middle_pool.json";
import { middleGatewayFrame } from "../../../middle-pool";
import { streetKit, type Placement } from "../../kit";
import { Planting } from "../../kit/planting";
import { frameFrom, toWorld } from "../../util/geom";
import type { MeshBuilder, V3 } from "../../util/mesh";
import type { Mats } from "../../scene/materials";
import { rod } from "../W1/forms";
import { fronts as houses } from "../MP1/frontPlan";
import { gateHedges } from "../MP1/patios";
import { benchPlants } from "./gate";
import { axis, beds } from "./plan";

type Batch = (material: keyof Mats) => MeshBuilder;

// IMG_2678. Dress the existing clipped cores only. Each strip is inset
// slightly so that the twigs start inside the crown, clear of the path.
function clippedTips() {
  const plants = new Planting(2678);
  const strips = gateHedges.map(({ from: [x, z], to: [u, v], height, depth }) => {
    const length = Math.hypot(u - x, v - z);
    plants.hedge(new Vector3(), length, false, true, true);
    return plants
      .takeGeometry()
      .scale(1, 1, (depth - 0.1) / 0.46)
      .rotateY(-Math.atan2(v - z, u - x))
      .translate((x + u) / 2, height - 0.36, (z + v) / 2);
  });
  // The seat returns are close to the geraniums in IMG_2334. Add the
  // kit's leaf tips to their existing stems without a second solid core.
  for (const { at: [x, z], radius } of benchPlants.geraniums) {
    plants.cover(
      new Vector3(x, benchPlants.soil + 0.04, z),
      new Vector3(radius * 0.74, radius, radius * 0.74),
    );
  }
  return [...strips, plants.takeGeometry()];
}

// Projecting curved profile above the east gate's existing straight lintel.
// Keep the opening, pier faces and the folded leaf from scene/south.
function eastCrown(b: MeshBuilder) {
  const { at } = middleGatewayFrame();
  const half = gateway.opening[1] + 0.46,
    base = gateway.pier.height + 0.1;
  const point = (u: number, depth: number, y: number): V3 => {
    const [x, z] = at(u, depth);
    return [x, base + y, z];
  };
  const rise = (u: number) => 0.031 + 0.116 * (1 - (u / half) ** 2);
  for (let i = 0; i < 24; i++) {
    const l = half * (i / 12 - 1),
      r = half * ((i + 1) / 12 - 1);
    const a = rise(l),
      c = rise(r);
    for (const d of [-0.22, 0.22]) {
      const p = point(l, d, -0.005),
        q = point(r, d, -0.005),
        s = point(l, d, a),
        t = point(r, d, c);
      if (d > 0) b.quad(p, q, t, s);
      else b.quad(q, p, s, t);
    }
    b.quad(
      point(l, 0.22, a),
      point(r, 0.22, c),
      point(r, -0.22, c),
      point(l, -0.22, a),
    );
  }
  for (const u of [-half, half]) {
    const d = Math.sign(u) * 0.22;
    b.quad(
      point(u, d, 0),
      point(u, -d, 0),
      point(u, -d, rise(u)),
      point(u, d, rise(u)),
    );
  }
}

export function gardenDetails(batch: Batch) {
  const placements: Placement[] = [];
  // The kit cane sits 10 cm forward of its origin. Plant inside the
  // existing soil and face the foliage towards the tiled lane.
  for (const { bed, along, across, width, height } of plan.lane) {
    const soil = beds.find((b) => b.id === bed)!.height - 0.052;
    const [x, z] = toWorld(axis, along, across + 0.1);
    placements.push({
      kind: "vine",
      x,
      z,
      yaw: (Math.atan2(-axis.cx, -axis.cz) * 180) / Math.PI,
      width,
      height,
      lift: soil,
    });
  }
  // Infer only the less visible continuation from the next patio.
  // Keep stems off the tiles by giving them clay pots with a rolled lip.
  for (const { front, along, out, width, height, kind } of plan.gardens) {
    const { from, to } = houses.find((h) => h.id === front)!;
    const frame = frameFrom(from, [to[0] - from[0], to[1] - from[1]]);
    const side = front.startsWith("middle-pool-east-") ? 1 : -1;
    const [x, z] = toWorld(frame, along, side * out);
    const yaw = (Math.atan2(side * frame.cx, side * frame.cz) * 180) / Math.PI;
    if (kind === "vine") {
      const [px, pz] = toWorld(frame, along, side * (out + 0.1));
      const pot = (
        y: number,
        top: number,
        r: number,
        t: number,
        m: keyof Mats = "terracotta",
      ) =>
        rod(
          batch(m),
          new Vector3(px, y, pz),
          new Vector3(px, top, pz),
          r,
          t,
          12,
        );
      pot(0, 0.315, 0.105, 0.163);
      pot(0.29, 0.345, 0.171, 0.176);
      pot(0.344, 0.349, 0.151, 0.151, "soilMound");
    }
    placements.push({
      kind: kind === "lamp" ? "lamp" : kind === "shrub" ? "shrub" : "vine",
      x,
      z,
      yaw,
      width,
      height,
      lift: kind === "vine" ? 0.34 : 0.02,
    });
  }
  const { at, inward } = middleGatewayFrame();
  for (const offset of [-1.53, 1.36]) {
    const [x, z] = at(offset, 0.23);
    placements.push({
      kind: "vine",
      x,
      z,
      yaw: (Math.atan2(inward[0], inward[1]) * 180) / Math.PI,
      width: 1.72,
      height: 3.13,
    });
  }
  eastCrown(batch("painted"));

  const garden = streetKit(plan.id, placements, () => 0);
  for (const mesh of garden.children) {
    mesh.userData.source = "data/middle_pool_garden.json#" + plan.id;
    mesh.userData.confidence = "estimated";
    if (!(mesh instanceof Mesh) || mesh.userData.walkSolid) continue;
    // Small clusters of pink bracts above the foliage line (IMG_2193,
    // IMG_2340). Colour existing leaves in place, without alpha cards.
    const { position, color } = mesh.geometry.attributes;
    for (let i = 0; i < position.count; i += 3) {
      const x = position.getX(i),
        y = position.getY(i),
        z = position.getZ(i);
      if (
        y < 2.24 ||
        color.getY(i) < color.getX(i) ||
        Math.sin(x * 17 + y * 12) + Math.cos(z * 18 - y * 7) < 0.72
      )
        continue;
      for (let j = i; j < i + 3; j++)
        color.setXYZ(
          j,
          0.67 + 0.17 * Math.sin(x * 41),
          0.019,
          0.16 + 0.08 * Math.cos(z * 24),
        );
    }
    const strips = clippedTips();
    mesh.geometry = mergeGeometries([mesh.geometry, ...strips]);
  }

  // IMG_2679. Dark flared foot and ribbed cream diffuser by the bin.
  const [x, z] = plan.light;
  const post = (m: keyof Mats, y: number, top: number, r: number, end = r) =>
    rod(batch(m), new Vector3(x, y, z), new Vector3(x, top, z), r, end, 12);
  post("coping", 0, 0.044, 0.137);
  post("ironBlack", 0.043, 0.075, 0.122);
  post("ironBlack", 0.074, 0.38, 0.109, 0.088);
  post("coping", 0.38, 0.59, 0.084);
  for (let i = 0; i < 5; i++)
    post("coping", 0.398 + i * 0.038, 0.41 + i * 0.038, 0.09, 0.087);
  post("coping", 0.59, 0.637, 0.084, 0.062);
  post("coping", 0.637, 0.657, 0.062, 0.012);
  garden.userData.dispose = () => {
    for (const mesh of garden.children)
      if (mesh instanceof Mesh) {
        mesh.geometry.dispose();
        mesh.material.map?.dispose();
        mesh.material.dispose();
      }
  };
  return garden;
}
