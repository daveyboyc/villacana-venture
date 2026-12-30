import * as THREE from "three";
import { MeshBuilder } from "../util/mesh";
import { pilotMaterial } from "../render/materials/common";
import { TERRACOTTA_GLSL } from "../render/materials/surfaces";
import plan from "../../../data/elena_25.json";
import { frameFrom, toLocal, toWorld } from "../util/geom";
import { lanePoint, SOUTH_LANE } from "./site";
import { archWall, fbox } from "./tunnel";
import type { Builders } from "./architecture";

const { p, d } = lanePoint(SOUTH_LANE, plan.station);
const bay = frameFrom(p, [d[1], -d[0]]);
export const elena25Pot = (side: number) => toWorld(bay, plan.potDepth, side * plan.potSide);
export const threshold = .006;

export function atElena25(x: number, z: number) {
  const [depth, across] = toLocal(bay, x, z);
  return depth > SOUTH_LANE.hw && depth < plan.back && Math.abs(across) < plan.halfSpan;
}

// IMG_2507. Fit the street arch inside the existing recess. The registered
// back face still closes it. No guessed excavation through the house.
export function elena25Mouth(B: Builders, group: THREE.Group) {
  const { front, back, halfSpan, opening, spring, rise, thickness, ceiling } = plan;
  const top = ceiling + .35;
  const arch = archWall(bay, front, halfSpan, -.01, top, opening, spring, thickness, rise);
  fbox(B.stucco, bay, front + thickness, back, -halfSpan, halfSpan, ceiling, top);
  // fbox omits its bottom face. Close the reveal to the registered back.
  B.painted.horizontal([
    toWorld(bay, front + thickness, -halfSpan), toWorld(bay, front + thickness, halfSpan),
    toWorld(bay, back, halfSpan), toWorld(bay, back, -halfSpan)
  ], ceiling, false);
  // IMG_2507/8. The small blue inserts meet plain lane clay without a step.
  const floor = new MeshBuilder();
  fbox(floor, bay, SOUTH_LANE.hw, back, -halfSpan, halfSpan, -.02, threshold);
  const tile = new THREE.Mesh(floor.build(), pilotMaterial({
    key: "elena-25-tiles",
    surface: TERRACOTTA_GLSL + `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  g_fw = pfwidth(uv);
  float glaze;
  s.albedo = elenaTile(uv, false, s.rough, s.height, glaze);
  return s;
}`
  }));
  tile.name = "elena-25-threshold";
  tile.receiveShadow = true;
  group.add(tile);
  // Butt the mouldings against the street face without intersecting the piers.
  for (const side of [-1, 1]) {
    // clipBuffers cuts both house lips back to the lane frontage (1.37 m).
    // Bridge that missing quarter metre, stopping at the actual rendered wall.
    const edge = side * halfSpan;
    fbox(B.stucco, bay, front + thickness, SOUTH_LANE.front,
      Math.min(edge, edge - side * thickness), Math.max(edge, edge - side * thickness),
      threshold, ceiling);
    const centre = side * (halfSpan + opening) / 2;
    const half = (halfSpan - opening) / 2;
    fbox(B.painted, bay, front - .045, front,
      centre - half - .035, centre + half + .035, spring - .05, spring + .015);
    fbox(B.painted, bay, front - .01, front,
      centre - half - .018, centre + half + .018, 0, .32);
  }
  return arch;
}
