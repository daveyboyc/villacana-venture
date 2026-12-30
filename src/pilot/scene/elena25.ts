import * as THREE from "three";
import { MeshBuilder } from "../util/mesh";
import { pilotMaterial } from "../render/materials/common";
import { TERRACOTTA_GLSL } from "../render/materials/surfaces";
import plan from "../../../data/elena_25.json";
import { frameFrom, toLocal, toWorld, type P2 } from "../util/geom";
import { lanePoint, SOUTH_LANE } from "./site";
import { archWall, fbox, tunnelSide } from "./tunnel";
import { tunnel } from "../../tunnel-kit";
import type { Builders } from "./architecture";

const { p, d } = lanePoint(SOUTH_LANE, plan.station);
const bay = frameFrom(p, [d[1], -d[0]]);
export const elena25Pot = (side: number) => toWorld(bay, plan.potDepth, side * plan.potSide);
export const threshold = .006;

export function atElena25(x: number, z: number) {
  const [depth, across] = toLocal(bay, x, z);
  return depth > SOUTH_LANE.hw && depth < plan.back && Math.abs(across) < plan.halfSpan;
}

// Lift only the transverse face of the surveyed recess. The side walls,
// upper storey, court elevation and collision polygon stay in place.
export function elena25WallBase(a: P2, b: P2) {
  const [x, u] = toLocal(bay, ...a), [y, v] = toLocal(bay, ...b);
  return u*v < 0 && Math.min(x,y) > 1.93 && Math.max(x,y) < 2.05 &&
    Math.min(Math.abs(u),Math.abs(v)) > 1.55 && Math.max(Math.abs(u),Math.abs(v)) < 1.65
    ? plan.ceiling : -.02;
}

// Keep the shadow falloff behind the visual stop, short of the court.
const halfLength = (plan.hallEnd + 2 - plan.front) / 2;
export const elena25Cover: [number,number,number,number,number,number,number,number] = [
  ...toWorld(bay, plan.front + halfLength, 0), bay.ax, bay.az,
  halfLength, plan.halfSpan, plan.ceiling, 2
];

function nearHall(B: Builders) {
  const { front, thickness, hallEnd, halfSpan, ceiling, doorFrom, doorTo, doorHeight, sill } = plan;
  const start = front + thickness;
  const kit = tunnel({
    width: 2*(halfSpan-thickness), length: hallEnd, height: ceiling, pattern: "square",
    bays: [-1,1].map(side => ({side, kind:"door", from:doorFrom, to:doorTo}))
  });
  for (const { side, walls } of kit.sides) {
    const { box, doubleDoor } = tunnelSide(B, bay, kit, threshold, side);
    for (const [a,b] of walls) box(B.stucco, Math.max(start,a), b, -thickness, 0, 0, ceiling-threshold);
    box(B.stucco, doorFrom, doorTo, -.25, 0, doorHeight+.08, ceiling-threshold);
    box(B.painted, doorFrom, doorTo, -.25, .055, 0, sill-.025);
    box(B.terra, doorFrom, doorTo, -.25, .055, sill-.025, sill);
    doubleDoor((doorFrom+doorTo)/2, doorTo-doorFrom-.2, doorHeight, sill);
  }
  fbox(B.coir, bay, doorFrom+.1, doorTo-.3, -.79, .79, threshold, threshold+.012);
  // The far end is unsolved. Terminate in shade beyond the doors, inside
  // the private mass, without creating an exit or exposing the court.
  fbox(B.soffit, bay, hallEnd, hallEnd+.04, -kit.half, kit.half, threshold, ceiling);
}

export function elena25Mouth(B: Builders, group: THREE.Group) {
  const { front, back, halfSpan, opening, spring, rise, thickness, ceiling } = plan;
  nearHall(B);
  const top = ceiling + .35;
  const arch = archWall(bay, front, halfSpan, -.01, top, opening, spring, thickness, rise);
  fbox(B.stucco, bay, front + thickness, back, -halfSpan, halfSpan, ceiling, top);
  // fbox omits its bottom face. Continue the soffit past both doors.
  B.painted.horizontal([
    toWorld(bay, front + thickness, -halfSpan), toWorld(bay, front + thickness, halfSpan),
    toWorld(bay, plan.hallEnd, halfSpan), toWorld(bay, plan.hallEnd, -halfSpan)
  ], ceiling, false);
  // IMG_2507/8. The small blue inserts meet plain lane clay without a step.
  const floor = new MeshBuilder();
  fbox(floor, bay, SOUTH_LANE.hw, plan.hallEnd, -halfSpan, halfSpan, -.02, threshold);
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
    const centre = side * (halfSpan + opening) / 2;
    const half = (halfSpan - opening) / 2;
    fbox(B.painted, bay, front - .045, front,
      centre - half - .035, centre + half + .035, spring - .05, spring + .015);
    fbox(B.painted, bay, front - .01, front,
      centre - half - .018, centre + half + .018, 0, .32);
  }
  return arch;
}
