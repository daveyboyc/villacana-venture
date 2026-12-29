import { silviaSections } from "../S1/plan";
import lane from "../../../../data/middle_pool_lane_frontages.json";
import gate from "../../../../data/middle_pool_south_gate.json";
import { frameFrom, toLocal, toWorld, type P2 } from "../../util/geom";

export const axis = frameFrom(lane.origin.center as P2, lane.origin.forward as P2);
/** The gate stands further into the lane than the point the lane is measured from. */
export const gateAxis = frameFrom(gate.center as P2, gate.forward as P2);
export const at = (a: number, c: number) => toWorld(axis, a, c);
export const local = (x: number, z: number) => toLocal(axis, x, z);
export const { openings, doorway, paving } = lane;
export const beds = lane.beds.filter((b) => !("retired" in b));
const rows = [...paving.sections, ...silviaSections];
export const sections = rows.slice(1).flatMap(([b, r, s], i) => {
  const [a, l, t] = rows[i];
  return a < b ? [{ a, b, l, r, t, s }] : [];
});

// Pilot centre clearance through the existing pool envelope and out to
// the mapped Silvia approach. The private threshold is not a public route.
export function frontageWalk(x: number, z: number) {
  if (z < 96 || z > 131 || x < -132 || x > -110) return false;
  const [a, c] = local(x, z);
  const [g, side] = toLocal(gateAxis, x, z);
  const margin = 0.23;
  if (a < -7.6 || a > rows.at(-1)![0] - margin) return false;
  // Between the open leaves and the bench planter, then on along the mapped street line to the pool.
  if (g < 0.35) return Math.abs(g < -3.4 ? c : side) < gate.opening / 2 - margin;
  const span = sections.find((p) => a <= p.b)!;
  const f = (a - span.a) / (span.b - span.a);
  return c > span.l + (span.r - span.l) * f + margin && c < span.t + (span.s - span.t) * f - margin;
}

export const fronts = openings.map((o) => {
  const [p, q] = o.facade as P2[];
  const dx = q[0] - p[0],
    dz = q[1] - p[1];
  const frame = frameFrom(p, [dx, dz]);
  return { ...o, frame, mid: Math.hypot(dx, dz) * o.at };
});
