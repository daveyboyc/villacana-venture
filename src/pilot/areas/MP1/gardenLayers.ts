import { Color, Float32BufferAttribute, IcosahedronGeometry, Vector3, BufferGeometry } from "three";
import middle from "../../../../data/middle_pool.json";
import { Planting } from "../../kit/planting";
import { SIDE_STAIR, bank } from "../../scene/site";
import { frameFrom, toWorld, type P2 } from "../../util/geom";
import { mulberry32 } from "../../util/rng";
import type { MeshBuilder } from "../../util/mesh";
import { rod } from "../W1/forms";
import patios from "./patioPlan";
import { northHedges } from "./northGarden";

// Inferred leaf detail only. Append to #864's opaque foliage batch, keeping
// its random stream and the shared canopy and obstacle positions intact.
export function gardenLayers(batches: BufferGeometry[], timber: MeshBuilder) {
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
  for (const side of patios.sides) {
    if (side.id !== "middle-pool-west-front-patios" && side.id !== "middle-pool-north-front-patios") continue;
    const [a, b] = side.front;
    const frame = frameFrom(a as P2, [b[0] - a[0], b[1] - a[1]]);
    for (const h of side.hedges) {
      clipped(toWorld(frame, h.from[0], h.from[1]), toWorld(frame, h.to[0], h.to[1]), h.depth, h.height + side.level);
    }
  }
  // West hibiscus behind the drain, then its short return (IMG_2332, 2713).
  clipped([-137.88, 92.2], [-134.84, 98.71], 0.8, 1.44);
  clipped([-134.96, 98.59], [-136.61, 99.59], 0.66, 1.42);

  // Narrow, arching leaves through the round ground cover. Each blade
  // shares its root and ridge between two differently lit halves.
  const vertices: number[] = [], colours: number[] = [];
  function fan([x, z]: P2, y: number, spread: number, h: number) {
    const root = new Vector3(x, y - 0.035, z);
    for (let i = 0; i < 23; i++) {
      const angle = i * 2.4 + random() * 0.35;
      const out = new Vector3(Math.cos(angle), 0, Math.sin(angle));
      const width = new Vector3(-out.z, 0, out.x).multiplyScalar(0.014 + random() * 0.015);
      const t = (i + random()) / 23;
      const tip = root.clone().addScaledVector(out, spread * (0.16 + 0.84 * t));
      tip.y += h * (1.1 - 0.75 * t) * (0.85 + random() * 0.25);
      const ridge = root.clone().lerp(tip, 0.52);
      ridge.y += h * (0.13 + 0.2 * t);
      const tone = new Color(i % 3 ? 0x749449 : 0x97ac65).multiplyScalar(0.65 + random() * 0.55);
      for (const sign of [-1, 1]) {
        const edge = ridge.clone().addScaledVector(width, sign);
        edge.y -= 0.014;
        for (const v of [root, ridge, edge, ridge, tip, edge]) {
          vertices.push(v.x, v.y, v.z);
          const light = v === root ? 0.34 : sign < 0 ? 0.82 : 1;
          colours.push(tone.r * light, tone.g * light, tone.b * light);
        }
      }
    }
  }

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
    // The bank plane continues under the raised planter. Taper the
    // exposed strip against its rear face, leaving the white rim clear.
    [2, 2.4, -0.87, 0.17, 0.33],
    [2.115, 2.45, -1.19, 0.14, 0.27],
    [2.23, 2.47, -1.5, 0.105, 0.21],
    [2.31, 2.46, -1.76, 0.1, 0.18],
    [2.415, 2.46, -2, 0.105, 0.16],
    [3.14, 4.66, -0.59, 0.15, 0.19],
    [2.61, 4.73, 0.66, 0.19, 0.23],
    [3.45, 4.73, 0.98, 0.24, 0.34],
  ]) {
    for (let u = from; u <= to; u += radius * 1.1) {
      const p = toWorld(SIDE_STAIR, u, offset + 0.05 * (random() - 0.5));
      const y = bank.height(...p);
      if (y === undefined) continue;
      mound(p, y, radius, h * (0.75 + 0.46 * random()));
      if (random() < 0.58) fan(p, y, radius * 1.18, h * 1.65);
    }
  }

  for (const [u, offset] of [[2.9, 0.82], [4.22, 1.09], [4.57, 1.12], [2.27, -1.15]]) {
    const p = toWorld(SIDE_STAIR, u, offset);
    const y = bank.height(...p);
    if (y !== undefined) fan(p, y, offset < 0 ? 0.28 : 0.34, 0.67);
  }

  // Fill the bare crescent below the strelitzia, on the existing west
  // planter soil. Leave the white rolled edge visible from the steps.
  const soil = middle.planter.height - 0.025;
  for (const p of [[-138.26, 90.04], [-138.02, 90.055], [-137.92, 90.28], [-138.33, 90.37]] as P2[]) {
    mound(p, soil, 0.195, 0.28 + 0.21 * random());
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
    // Turn the planting against the short return, below the balcony.
    [11.92, 4.16, 0.43, 0.64], [12.19, 4.7, 0.49, 0.89],
    [12.16, 5.31, 0.52, 0.78], [12.68, 5.81, 0.56, 1.03],
    [13.49, 5.94, 0.61, 1.14], [14.24, 5.92, 0.49, 0.78],
  ]) mound(toWorld(row, u, d), 0.012, width, height);
  for (const [u, d] of [[0.68, 3.56], [2.9, 3.42], [6.64, 3.63], [11.55, 3.62], [11.85, 4.92], [13.31, 6.22]]) {
    fan(toWorld(row, u, d), 0.012, 0.46, 0.82);
  }
  const blades = new BufferGeometry();
  blades.setAttribute("position", new Float32BufferAttribute(vertices, 3));
  blades.setAttribute("color", new Float32BufferAttribute(colours, 3));
  blades.computeVertexNormals();
  batches.push(blades, plants.takeGeometry());

  // IMG_2332, 2341 and 2505. The bougainvillea spreads horizontally
  // above the shade. Branch from the three canes in gardenFinish and
  // root a fourth at the far end of the same tile strip. All inferred.
  const pink = new Color(0xcb2668), plum = new Color(0x95235a);
  function branch(u: number, d: number, y: number, reach: number, lift: number) {
    const point = (along: number, depth: number, h: number) => {
      const [x, z] = toWorld(row, along, depth);
      return new Vector3(x, h, z);
    };
    let prev = point(u, d, y);
    const count = Math.ceil(Math.hypot(reach, lift) / 0.22);
    for (let i = 1; i <= count; i++) {
      const t = i / count;
      const tip = point(u + reach * t, d + 0.11 * Math.sin(4 * t) + random() * 0.06,
        y + t * lift + 0.16 * Math.sin(t * 5));
      rod(timber, prev, tip, 0.026 - 0.013 * t, 0.024 - 0.013 * t, 5);
      if (tip.y > 0.54) {
        const radius = 0.16 + random() * 0.12;
        plants.cover(tip, new Vector3(radius, 0.18 + 0.15 * random(), radius));
      }
      prev = tip;
    }
    const sprays = plants.takeGeometry();
    const { position, color } = sprays.attributes;
    for (let i = 0; i < position.count; i += 6) {
      if (position.getY(i) < 2.45 || random() > 0.24) continue;
      const tint = random() < 0.42 ? pink : plum;
      for (let j = i; j < i + 6; j++) color.setXYZ(j, tint.r, tint.g, tint.b);
    }
    batches.push(sprays);
  }
  // Keep the woody forks continuous to the tile, even where the
  // original canes bend away from their axes.
  for (const [u, h] of [[0.42, 2.58], [3.72, 3.43], [7.89, 2.31]]) {
    const [x, z] = toWorld(row, u, 0.39);
    rod(timber, new Vector3(x, 0.018, z), new Vector3(x, h, z), 0.033, 0.023, 6);
  }
  branch(0.42, 0.39, 2.58, 1.49, 0.36);
  branch(3.72, 0.39, 3.43, -1.44, 0.18);
  branch(3.72, 0.39, 2.26, 0.94, 0.88);
  branch(7.89, 0.39, 2.31, -1.05, 0.67);
  branch(7.89, 0.39, 1.78, 1.76, 1.36);
  branch(11.98, 0.36, 0.018, -0.18, 3.69);
  branch(12.39, 4.59, 0.008, -0.23, 3.56);
  branch(13.64, 5.93, 0.008, 0.96, 2.89);
}
