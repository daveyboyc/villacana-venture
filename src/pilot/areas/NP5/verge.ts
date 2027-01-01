import { BufferGeometry, Color, DoubleSide, Float32BufferAttribute, Group, Mesh, Vector3 } from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { Planting } from "../../kit/planting";
import { mulberry32 } from "../../util/rng";
import { distToPolyline, type P2 } from "../../util/geom";
import { hedges } from "../NP2/plan";
import { pilotMaterial } from "../../render/materials/common";
import gardens from "../../../../data/ground_plan_north_pool.json";
import { edge, westPath } from "./plan";

// Grass side of the broken stone, sampled from the existing westVerge blend
// in surfaces.ts and the 1.3 m path in ground_plan_north_pool. These are
// planting guides only. The cut follows the stone round the south flare.
const cut: P2[] = [
  [-184.91, 15.25], [-185.93, 16], [-187.1, 17], [-187.76, 17.75],
  [-187.94, 18], [-188.28, 18.75], [-188.67, 20.25], [-188.86, 21.75],
  [-188.8, 22], [-188.66, 22.25], [-188.46, 22.5], [-187.91, 23],
  [-186.88, 23.75], [-186.74, 24], [-185.26, 26], [-184.72, 26.5],
];

// IMG_3168 is the other side of this lawn. Short, slightly uneven blades
// catch the light against the paving, with patches of straw farther in.
function cutGrass() {
  const random = mulberry32(22043168);
  const positions: number[] = [], colours: number[] = [];
  const green = new Color(0x77813e), dry = new Color(0xb09b59);
  const tuft = (x: number, z: number) => {
    const straw = Math.max(0, Math.sin(x * 3 + z) * Math.cos(z * 4)) * random();
    const colour = green.clone().lerp(dry, straw).multiplyScalar(0.65 + random() * 0.55);
    const height = (0.014 + 0.021 * random()) * (1 - 0.4 * straw);
    for (let k = 0; k < 4; k++) {
      const angle = k * 2.4 + random(), u = Math.cos(angle), v = Math.sin(angle);
      const a = x + u * 0.007, b = z + v * 0.007;
      const reach = height * (0.42 + 0.68 * random());
      positions.push(a - v * 0.0025, -0.002, b + u * 0.0025, a + v * 0.0025, -0.002, b - u * 0.0025,
        a + u * reach, height * (0.65 + random() * 0.45), b + v * reach);
      const { r, g, b: blue } = colour;
      colours.push(r * 0.62, g * 0.62, blue * 0.62, r * 0.62, g * 0.62, blue * 0.62, r, g, blue);
    }
  };

  for (let i = 1; i < cut.length; i++) {
    const [x0, z0] = cut[i - 1], [x1, z1] = cut[i];
    const length = Math.hypot(x1 - x0, z1 - z0);
    for (let j = 0; j < 150 * length; j++) {
      const t = random(), z = z0 + t * (z1 - z0);
      const d = 0.055 + 4.1 * random() ** 3;
      const x = x0 + t * (x1 - x0) + d;
      if (x < -184.75 && westPath(x, z)) tuft(x, z);
    }
  }

  // The small triangle on the garden side starts after the rounded
  // infill ends at z=26.24. Leave the path and hedge footprints bare.
  const path = gardens.surfaces.find(s => s.id === "north-pool-lawn-path")!;
  const line = path.lines![0] as P2[];
  for (let i = 0; i < 860; i++) {
    const x = -188.7 + 3.9 * random(), z = 26.29 + 2.87 * random();
    if (westPath(x, z) && distToPolyline(x, z, edge) > 0.74 &&
        distToPolyline(x, z, line) > path.width! / 2 + 0.08) tuft(x, z);
  }
  const grass = new BufferGeometry();
  grass.setAttribute("position", new Float32BufferAttribute(positions, 3));
  grass.setAttribute("color", new Float32BufferAttribute(colours, 3));
  grass.computeVertexNormals();
  return grass;
}

// IMG_2206, IMG_2208. A few sprays breaking the clipped outline near
// the white wall. Grow from inside the existing garden hedge so its
// closed ends and the path beside it keep their current clearances.
function gardenReturn() {
  const { from, to, height, depth } = hedges.find(h => h.from[0] < -185)!;
  const plants = new Planting(22062208);
  const length = Math.hypot(to[0] - from[0], to[1] - from[1]);
  const dx = (to[0] - from[0]) / length, dz = (to[1] - from[1]) / length;
  for (const [along, spread, lift] of [
    [0.29, 0.20, 0.19], [0.54, 0.29, 0.26], [0.84, 0.22, 0.17],
    [1.12, 0.19, 0.12], [1.82, 0.23, 0.15], [2.08, 0.21, 0.13],
    [2.86, 0.21, 0.16], [3.63, 0.22, 0.15], [3.87, 0.18, 0.18],
  ]) {
    const centre = new Vector3(from[0] + dx * along, height - 0.07, from[1] + dz * along);
    plants.cover(centre, new Vector3(spread, lift, spread));
    centre.x += dz * (depth / 2 - 0.08);
    centre.z -= dx * (depth / 2 - 0.08);
    centre.y -= 0.21;
    plants.cover(centre, new Vector3(0.15, spread, 0.15));
  }
  return plants.takeGeometry();
}

export function westVerge() {
  const group = new Group();
  const geometry = mergeGeometries([cutGrass(), gardenReturn()]);
  const count = geometry.attributes.position.count;
  geometry.setAttribute("aSeed", new Float32BufferAttribute(new Float32Array(count), 1));
  geometry.setAttribute("uv", new Float32BufferAttribute(new Float32Array(count * 2), 2));
  // The pilot's skylight and transmitted light keep the backs of the
  // blades legible against the ground at grazing angles.
  const leaves = new Mesh(geometry, pilotMaterial({
    key: "NP5-verge",
    params: { vertexColors: true, side: DoubleSide },
    translucency: true,
    surface: `PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
      PS s = newPS();
      s.albedo = vec3(1.);
      s.trans = .5;
      s.rough = .86;
      return s;
    }`,
  }));
  leaves.name = "NP5-verge-leaves";
  leaves.receiveShadow = true;
  leaves.userData = { confidence: "inferred", walkSolid: false };
  group.add(leaves);
  return group;
}
