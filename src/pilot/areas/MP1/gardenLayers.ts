import { Color, Float32BufferAttribute, IcosahedronGeometry, Vector3, type BufferGeometry } from "three";
import middle from "../../../../data/middle_pool.json";
import { Planting } from "../../kit/planting";
import { SIDE_STAIR, bank } from "../../scene/site";
import { frameFrom, toWorld, type P2 } from "../../util/geom";
import { mulberry32 } from "../../util/rng";
import { northHedges } from "./northGarden";

// Inferred leaf detail only. Append to #864's opaque foliage batch, keeping
// its random stream and the shared canopy and obstacle positions intact.
export function gardenLayers(batches: BufferGeometry[]) {
  const plants = new Planting(2714);
  const random = mulberry32(2331);

  // IMG_2341 and 2505. Dress the exposed sides as well as the crowns.
  // The original clipped cores finish 8 cm below nominal height, inset
  // 5 cm on either side. Seat the kit forks inside that envelope.
  function clipped(from: P2, to: P2, depth: number, height: number) {
    const dx = to[0] - from[0], dz = to[1] - from[1];
    const length = Math.hypot(dx, dz);
    const count = Math.ceil(length / 0.72);
    const step = length / count;
    for (let i = 0; i < count; i++) {
      const centre = new Vector3((i + 0.5) * step, height - 0.38 + 0.025 * random(), 0);
      plants.hedge(centre, step, false, i === 0, i === count - 1);
    }
    batches.push(plants.takeGeometry().scale(1, 1, (depth - 0.1) / 0.45)
      .rotateY(-Math.atan2(dz, dx)).translate(from[0], 0, from[1]));
  }
  for (const h of northHedges) clipped(h.from, h.to, h.depth, h.height);
  // West hibiscus behind the drain, then its short return (IMG_2332, 2713).
  clipped([-137.88, 92.2], [-134.84, 98.71], 0.8, 1.44);
  clipped([-134.96, 98.59], [-136.61, 99.59], 0.66, 1.42);

  // Low mounds with an opaque interior. Bury the centre a little so that
  // even on the steep cheek individual leaf fans meet the bank.
  function mound([x, z]: P2, ground: number, radius: number, height: number) {
    const base = new Vector3(x, ground - 0.025, z);
    const scale = new Vector3(radius, height, radius * (0.76 + 0.21 * random()));
    plants.cover(base, scale);
    const core = new IcosahedronGeometry(1, 1);
    core.deleteAttribute("uv");
    core.scale(0.91 * scale.x, 0.91 * scale.y, 0.91 * scale.z).translate(x, base.y, z);
    const colour = new Color(0x394e25).multiplyScalar(0.82 + 0.3 * random());
    const rgb = new Float32Array(core.attributes.position.count * 3);
    for (let i = 0; i < rgb.length; i += 3) colour.toArray(rgb, i);
    core.setAttribute("color", new Float32BufferAttribute(rgb, 3));
    batches.push(core);
  }

  // IMG_2331, 2680. Follow the two exposed wedges between the side
  // flight and the flags. The retained NW bed is separate, uphill.
  for (const [from, to, offset, radius, h] of [
    [1.03, 2.36, -0.87, 0.29, 0.43],
    [1.31, 2.39, -1.37, 0.35, 0.53],
    [1.59, 2.36, -1.88, 0.39, 0.64],
    [1.98, 2.4, -2.53, 0.42, 0.59],
    [2.19, 2.46, -3.16, 0.38, 0.52],
    [3.14, 4.66, -0.59, 0.15, 0.19],
    [2.61, 4.73, 0.66, 0.19, 0.23],
    [3.45, 4.73, 0.98, 0.24, 0.34],
  ]) {
    for (let u = from; u <= to; u += radius * 1.1) {
      const p = toWorld(SIDE_STAIR, u, offset + 0.05 * (random() - 0.5));
      const y = bank.height(...p);
      if (y !== undefined) mound(p, y, radius, h * (0.75 + 0.46 * random()));
    }
  }

  // Fill the bare crescent below the strelitzia, on the existing west
  // planter soil. Leave the white rolled edge visible from the steps.
  const soil = middle.planter.height - 0.025;
  for (const p of [[-138.26, 90.04], [-137.98, 90.02], [-137.86, 90.28], [-138.33, 90.37]] as P2[]) {
    mound(p, soil, 0.235, 0.28 + 0.21 * random());
  }

  // Behind the two feathery trees, on the lawn side of the tiled patios.
  // The low band breaks at the tables and stops before the public spur.
  const row = frameFrom([-134.32, 78.26], [10.97, -6.47]);
  for (const [u, d, width, height] of [
    [0.34, 3.15, 0.48, 0.87], [0.85, 3.34, 0.38, 0.56],
    [2.32, 3.22, 0.42, 0.71], [2.65, 3.59, 0.51, 0.52],
    [6.1, 3.46, 0.51, 0.74], [6.78, 3.19, 0.42, 0.53],
    [7.64, 3.32, 0.46, 0.94], [8.17, 3.1, 0.44, 0.83],
    [10.65, 3.06, 0.47, 0.62], [11.32, 3.18, 0.52, 0.86],
  ]) mound(toWorld(row, u, d), 0.012, width, height);
  batches.push(plants.takeGeometry());
}
