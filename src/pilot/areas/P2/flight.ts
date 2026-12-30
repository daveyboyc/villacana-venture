import { guillermoPlanter as wall, guillermoPaving as lane } from "../../../../data/jorge_lane.json";
import { at, axis } from "../J2/views";
import { accessSection, LOWER_POOL_Y, poolAccess } from "../../../pool-levels";
import { siteY, siteYStreet } from "../../../terrain";
import { bbox, distToSeg, pointInPoly, toLocal, type P2 } from "../../util/geom";

// IMG_2773–77 and IMG_2765. Keep the protected Guillermo planter and
// upper bend fixed. Finish the estimated lower run against its pool face.
// Recess the west cheek into the planter so only one white wall shows.
const source = poolAccess.find(a => a.id === "main-pool-ramp")!;
const [, foot] = toLocal(axis, ...source.points.at(-1)!);
const centre = wall.along + wall.thickness / 2 - 0.10 + source.width / 2;
export const flight = {
  ...source,
  points: [...source.points.slice(0, -1), at(centre, -wall.to), at(centre, foot)],
};
export const approaches = poolAccess.map(a => a === source ? flight : a);
const [x0,z0,x1,z1] = bbox(flight.points);

export const sections = Array.from({ length: flight.count + 1 }, (_, i) => {
  const mid = accessSection(flight, Math.min(1, (i + 0.5) / flight.count)).c;
  return { ...accessSection(flight, i / flight.count),
    y: siteY(...mid) + 0.06 + LOWER_POOL_Y * i / flight.count };
});

// IMG_2776/77. Continue Guillermo's last course up to the shop turn.
// The thin landing clears the terrace roof (y=0). Fit its return to the
// head and west cheek. Its exact extent behind the counter is estimated.
export const streetMedian = (start: number) =>
  Array.from({ length: 9 }, (_, i) => siteYStreet(...at(lane.along, start + i)))
    .sort((a, b) => a - b)[4] + 0.32;
const streetY = streetMedian(-lane.to);
const head = sections[0];
const [s,d] = toLocal(axis,...head.l);
const west = lane.along - lane.half;
export const approach: P2[] = [
  at(west,-lane.to), at(west,d-flight.width), at(s,d-flight.width), head.l,
  ...sections.map(a => a.r).filter(p => toLocal(axis,...p)[1] < -lane.to),
  at(lane.along+lane.half,-lane.to),
];
const [ax,az,bx,bz] = bbox(approach);
export function approachY(x: number, z: number) {
  return streetY + (0.02-streetY)*(toLocal(axis,x,z)[1]+lane.to)/(d+lane.to);
}

// At the fan a nearest-line projection can select the next riser. Sample
// the same quadrilaterals the visitor sees, including the level tread tops.
const treads = sections.slice(1).map((b, i) => {
  const a = sections[i];
  return { ring: [a.l, a.r, b.r, b.l], y: a.y };
});
export function treadFloor(x: number, z: number, y: number) {
  if (x >= ax && x <= bx && z >= az && z <= bz && pointInPoly(x,z,approach)) return approachY(x,z);
  if (x < x0 - 1 || x > x1 + 1 || z < z0 - 1 || z > z1 + 1) return y;
  return treads.find(t => pointInPoly(x, z, t.ring))?.y ?? y;
}

// A coarse background triangle can bridge from an upper tread to the
// lower deck. Keep both sheets behind the actual flight and cheek walls.
export function underFlight(x: number, z: number, margin: number) {
  const r = flight.width/2 + margin;
  return x >= x0-r && z >= z0-r && x <= x1+r && z <= z1+r &&
    flight.points.some((p,i) => i > 0 && distToSeg(x,z,...flight.points[i-1],...p) <= r);
}
