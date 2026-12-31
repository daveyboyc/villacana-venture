import * as THREE from "three";
import { MeshBuilder } from "../util/mesh";
import { pilotMaterial } from "../render/materials/common";
import { TERRACOTTA_GLSL } from "../render/materials/surfaces";
import plan from "../../../data/elena_25.json";
import { frameFrom, toLocal, toWorld, type P2 } from "../util/geom";
import { lanePoint, rectRing, SOUTH_LANE } from "./site";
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

function nearHall(B: Builders, lining: MeshBuilder) {
  const { front, thickness, hallEnd, halfSpan, ceiling, doorFrom, doorTo, doorHeight, sill } = plan;
  const start = front + thickness;
  const kit = tunnel({
    width: 2*(halfSpan-thickness), length: hallEnd, height: ceiling, pattern: "square",
    bays: [-1,1].map(side => ({side, kind:"door", from:doorFrom, to:doorTo}))
  });
  for (const { side, walls } of kit.sides) {
    const { box, doubleDoor } = tunnelSide(B, bay, kit, threshold, side);
    for (const [a,b] of walls) box(lining, Math.max(start,a), b, -thickness, 0, 0, ceiling-threshold);
    box(lining, doorFrom, doorTo, -.25, 0, doorHeight+.08, ceiling-threshold);
    // The box builder leaves the underside open. Seal the recessed lintel.
    lining.horizontal(rectRing(bay, doorFrom, doorTo, side*kit.half, side*(kit.half+.25)),
      threshold+doorHeight+.08, false);
    box(B.painted, doorFrom, doorTo, -.25, .055, 0, sill-.025);
    box(B.terra, doorFrom, doorTo, -.25, .055, sill-.025, sill);
    doubleDoor((doorFrom+doorTo)/2, doorTo-doorFrom-.2, doorHeight, sill);
  }
  fbox(B.coir, bay, doorFrom+.1, doorTo-.3, -.79, .79, threshold, threshold+.012);
  // The far end is unsolved. Terminate in shade beyond the doors, inside
  // the private mass, without creating an exit or exposing the court.
  // Overlap the floor, sides and soffit so no light shows through the seams.
  fbox(lining, bay, hallEnd, hallEnd+.04, -kit.half-.03, kit.half+.03, -.02, ceiling+.05);
}

export function elena25Mouth(B: Builders, group: THREE.Group) {
  const { front, back, halfSpan, opening, spring, rise, thickness, ceiling } = plan;
  const lining = new MeshBuilder();
  nearHall(B, lining);
  const top = ceiling + .35;
  const arch = archWall(bay, front, halfSpan, -.01, top, opening, spring, thickness, rise);
  fbox(lining, bay, front + thickness, back, -halfSpan, halfSpan, ceiling, top);
  // fbox omits its bottom face. Continue the soffit past both doors.
  lining.horizontal([
    toWorld(bay, front + thickness, -halfSpan), toWorld(bay, front + thickness, halfSpan),
    toWorld(bay, plan.hallEnd, halfSpan), toWorld(bay, plan.hallEnd, -halfSpan)
  ], ceiling, false);
  // IMG_2507/8. The small blue inserts meet plain lane clay without a step.
  fbox(lining, bay, SOUTH_LANE.hw, plan.hallEnd, -halfSpan, halfSpan, -.02, threshold);
  const hall = new THREE.Mesh(lining.build(), pilotMaterial({
    key: "elena-25-hall",
    surface: TERRACOTTA_GLSL + `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  g_fw = pfwidth(uv);
  if (wn.y > .9 && wp.y < .01) {
    float glaze;
    s.albedo = elenaTile(uv, false, s.rough, s.height, glaze);
  } else {
    s.albedo = vec3(.81,.78,.73);
  }
  // Local indirect light falls away beyond the door bays. Avoid a bright
  // terminal face suggesting another white facade in the unsurveyed space.
  float depth = dot(wp.xz - vec2(${bay.ox}, ${bay.oz}), vec2(${bay.ax}, ${bay.az}));
  float shade = smoothstep(${plan.doorFrom}, ${plan.hallEnd}, depth);
  s.ao = 1. - .48*shade;
  s.albedo *= 1. - (.60 + .12*smoothstep(.1, 2.6, wp.y))*shade;
  return s;
}`
  }));
  hall.name = "elena-25-hall";
  hall.castShadow = true;
  hall.receiveShadow = true;
  group.add(hall);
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
