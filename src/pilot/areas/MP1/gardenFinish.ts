import { Color, DoubleSide, Float32BufferAttribute, Group, Mesh, SphereGeometry, Vector3 } from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import north from "../../../../data/middle_pool_north.json";
import { offsetLine } from "../../../smooth-path";
import { Planting } from "../../kit/planting";
import { pilotMaterial } from "../../render/materials/common";
import { bank, SIDE_STAIR } from "../../scene/site";
import { frameFrom, toWorld, type P2 } from "../../util/geom";
import { MeshBuilder } from "../../util/mesh";
import { wallRun } from "../../util/solid";
import { rod } from "../W1/forms";
import { landingEnd, rise } from "./grade";
import { gardenJoinery } from "./gardenJoinery";
import { gardenLayers } from "./gardenLayers";
import { northBed, northHedges } from "./northGarden";
import patios from "./patioPlan";
import { patioStone } from "./patios";

// IMG_2331 and 2713. Dress only the existing tops. Polygon offset lets
// the flags share the exact tread and landing heights with the old mesh.
function stoneLanding(group: Group, white: MeshBuilder) {
  const flags = new MeshBuilder();
  const { risers, end, width, count } = north.steps;
  const strip = (start: number, stop: number, half: number, y: number) => {
    flags.horizontal([
      toWorld(SIDE_STAIR, start, -half), toWorld(SIDE_STAIR, stop, -half),
      toWorld(SIDE_STAIR, stop, half), toWorld(SIDE_STAIR, start, half),
    ], y);
  };
  // The white nosings and narrow white cheeks remain visible.
  risers.forEach((u, i) => strip(u + 0.065, risers[i + 1] ?? end, width / 2 - 0.02, rise * (i + 1) / count + 0.004));
  strip(end, landingEnd, width / 2, rise);
  // Carry the two painted margins of the last riser along the landing.
  // Both lie on the level bank, outside the 31 cm walking half-width.
  for (const side of [-1, 1]) {
    const offset = side * (width / 2 - 0.013);
    const [x, z] = toWorld(SIDE_STAIR, (end + landingEnd) / 2, offset);
    white.obox(x, z, SIDE_STAIR.ax, SIDE_STAIR.az, landingEnd - end, 0.026, rise - 0.01, rise + 0.003);
  }
  const material = patioStone();
  material.polygonOffset = true;
  material.polygonOffsetFactor = material.polygonOffsetUnits = -1;
  const mesh = new Mesh(flags.build(), material);
  mesh.name = "MP1-landing-flags";
  mesh.receiveShadow = true;
  group.add(mesh);
}

export function gardenFinish(group: Group, white: MeshBuilder, clay: MeshBuilder, timber: MeshBuilder) {
  stoneLanding(group, white);

  // The Base terrace specifies the thickness and overhang. Stop at the
  // photographed face ends, leaving the grass opening entirely clear.
  const { wall, wallThickness, wallHeight, coping } = northBed;
  const back = offsetLine(wall, wallThickness + coping.overhang);
  const lip = offsetLine(wall, -coping.overhang);
  wallRun(white, back.map((left, i) => ({
    left, right: lip[i], base: wallHeight, top: wallHeight + coping.height,
  })));

  // IMG_2341, 2505 and 2679. Keep the existing clipped cores. Add finer
  // sprays at the crown and path face, including the lower run past the spur.
  const plants = new Planting(2505);
  for (const { from, to, depth, height } of northHedges) {
    const dx = to[0] - from[0], dz = to[1] - from[1], length = Math.hypot(dx, dz);
    const samples = Math.ceil(length / 0.34);
    for (let i = 0; i < samples; i++) {
      const t = (i + 0.5) / samples;
      const p = new Vector3(from[0] + t * dx, height - 0.12, from[1] + t * dz);
      if (i % 2 === 0) plants.cover(p, new Vector3(0.18, 0.105, 0.18));
      p.x -= dz / length * (depth / 2 - 0.14);
      p.z += dx / length * (depth / 2 - 0.14);
      p.y -= 0.08 + 0.07 * Math.sin(i * 1.7);
      plants.cover(p, new Vector3(0.16, 0.18, 0.16));
    }
  }

  // Couple the kit's outer leaves to a dark crown, as on a kit shrub.
  const batches = [plants.takeGeometry()];
  function tuft(root: Vector3, radius: number, height: number) {
    const scale = new Vector3(radius, height, radius);
    plants.cover(root, scale);
    const core = new SphereGeometry(1, 10, 5, 0, Math.PI * 2, 0, Math.PI / 2).toNonIndexed();
    core.deleteAttribute("uv");
    core.scale(radius * 0.91, height * 0.91, radius * 0.91).translate(root.x, root.y, root.z);
    const colour = new Color(0x394e25);
    const rgb = new Float32Array(core.attributes.position.count * 3);
    for (let i = 0; i < rgb.length; i += 3) colour.toArray(rgb, i);
    core.setAttribute("color", new Float32BufferAttribute(rgb, 3));
    batches.push(core);
  }

  // Inferred ground cover on the excluded sloping shoulder beyond the
  // last riser. Use the bank plane beneath each tuft, never the patio level.
  for (const [start, offset, count] of [[2.75, 0.66, 9], [2.85, 0.99, 8], [1.44, -0.71, 8], [1.82, -1.09, 5]]) {
    for (let i = 0; i < count; i++) {
      const [x, z] = toWorld(SIDE_STAIR, start + i * 0.21, offset + 0.045 * Math.sin(i * 2));
      const y = bank.height(x, z);
      if (y !== undefined) tuft(new Vector3(x, y - 0.065, z), 0.245, 0.34 + 0.08 * Math.cos(3 * i));
    }
  }

  // Inferred patio planting. Use the same frames as the existing furniture
  // and the actual tile/flag levels, behind the public path on both sides.
  function pots(id: string, level: number, places: [number, number, number][]) {
    const [a, b] = patios.sides.find(s => s.id === id)!.front;
    const frame = frameFrom(a as P2, [b[0] - a[0], b[1] - a[1]]);
    for (const [u, v, radius] of places) {
      const [x, z] = toWorld(frame, u, v);
      const at = (h: number) => new Vector3(x, level + h * radius, z);
      rod(clay, at(0), at(1.38), radius * 0.64, radius * 0.95, 14);
      rod(clay, at(1.32), at(1.57), radius, radius, 14);
      rod(timber, at(1.57), at(1.59), radius * 0.88, radius * 0.88, 14);
      tuft(at(1.585), radius, radius * 1.65);
    }
  }
  pots("middle-pool-north-front-patios", 0.022, [[4.91, 2.1, 0.21], [7.1, 1.5, 0.17], [14, 2, 0.235]]);
  pots("middle-pool-west-front-patios", 0.515, [[3.97, 1.03, 0.22], [9.32, 2.62, 0.20], [11.33, 1.35, 0.24], [13.6, 1.39, 0.17]]);

  batches.push(plants.takeGeometry());

  // IMG_2332/2713: canes rising between the north openings. Keep the
  // trained growth on the private tiles and off the first traced bay.
  const row = frameFrom([-134.32, 78.26], [10.97, -6.47]);
  for (const [station, height] of [[0.42, 2.9], [3.72, 3.4], [7.89, 2.55]]) {
    const [x, z] = toWorld(row, station, 0.39);
    plants.vine(0, 0);
    const cane = plants.takeGeometry();
    // Upper sprays of bougainvillea above the tables (IMG_2332, 2505).
    const { position, color } = cane.attributes;
    const pink = new Color(0xc32c72);
    for (let j = 0; j < position.count; j += 6) {
      if (color.getX(j) > color.getY(j) || position.getY(j) < 1.45 || Math.cos(j * 0.82) < 0.64) continue;
      for (let k = j; k < j + 6; k++) color.setXYZ(k, pink.r, pink.g, pink.b);
    }
    batches.push(cane.translate(0.97, 0, 0).scale(1, height / 2.53, 1)
      .rotateY(-Math.atan2(row.cz, row.cx)).translate(x, 0.022, z));
  }

  gardenJoinery(group);
  gardenLayers(batches, timber);
  const geometry = mergeGeometries(batches);
  const count = geometry.attributes.position.count;
  geometry.setAttribute("aSeed", new Float32BufferAttribute(new Float32Array(count), 1));
  geometry.setAttribute("uv", new Float32BufferAttribute(new Float32Array(count * 2), 2));
  const foliage = new Mesh(geometry, pilotMaterial({
    key: "MP1-garden-sprays",
    params: { vertexColors: true, side: DoubleSide },
    translucency: true,
    surface: `PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
      PS s=newPS();
      s.albedo=vec3(.9+.26*vnoise(wp*50.));
      s.trans=.45; s.rough=.74;
      return s;
    }`,
  }));
  foliage.name = "MP1-patio-sprays";
  foliage.receiveShadow = foliage.castShadow = true;
  group.add(foliage);
}
