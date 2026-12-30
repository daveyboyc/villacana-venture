import { tunnel, type TunnelBay } from "../../tunnel-kit";
import { alleyHeight } from "../areas/NP3/plan";
import { patioHeight } from "../areas/NP1/plan";
import { eastHeight } from "../areas/E1/plan";
import { daliHeight } from "../areas/D2/plan";
import { gateHeight } from "../areas/MP1/gateGrade";
import { westGrade, rise as poolRise } from "../areas/MP1/grade";
import { height } from "../areas/W2/plan";
import sw from "../../../data/middle_pool_steps.json";
import courtyard from "../../../data/middle_pool_north.json";
import { streets } from "../../../data/street_layout.json";
/**
 * Pilot site layout in repo metres (+x east, +z south, compass heading h points along (sin h, -cos h)).
 *
 * Lane centrelines come from public/map/skeleton.json streets (elena-north, cervantes, elena-south). The covered
 * walkway frame comes from data/elena_walkway.json. The north pool centre comes from the registry pool ring. The
 * Calle Miguel passage and its inner lane are estimated from the IMG_2541 / IMG_2469 / IMG_2544 pins.
 * Everything here is an estimate for a rendering study, not a survey.
 */
import { frameFrom, toLocal, toWorld, type Frame, type P2 } from "../util/geom";

import beds from "../../../data/elena_south_beds.json";
import north from "../../../data/elena_north.json";
import { w1Ground } from "../areas/W1/plan";
import steps from "../../../data/cervantes_elena_steps.json";
import walkway from "../../../data/elena_walkway.json";
import gate from "../../../data/elena_gated_entry.json";

export interface Lane {
  id: string;
  name: string;
  pts: P2[];
  /** half width of the paving */
  hw: number;
  /** distance from the centreline to the frontage (bed edge) */
  front: number;
  /** walkable arc-length range [from, to] along pts (metres) */
  walk: [number, number];
  /** 1 terracotta squares, 2 octagon-and-dot glazed */
  kind: number;
}

// Intersect the mapped lane with the wall, as in src/elena-north.ts.
// The opening is offset from the centre of the two unequal wings.
const [west, east] = north.gateway.points as P2[];
const lane = frameFrom(north.lane.from as P2, [north.lane.to[0] - north.lane.from[0], north.lane.to[1] - north.lane.from[1]]);
const alongWall = frameFrom(west, [east[0] - west[0], east[1] - west[1]]);
export const GATE_S = -toLocal(alongWall, lane.ox, lane.oz)[1] / (alongWall.cx * lane.ax + alongWall.cz * lane.az);
export const GATE = frameFrom(toWorld(lane, GATE_S, 0), [alongWall.cx, alongWall.cz]);
export const RAMP = frameFrom(steps.foot as P2, [steps.toward[0] - steps.foot[0], steps.toward[1] - steps.foot[1]]);
export const RISE = 0.6;
export const RUN = steps.end;
export const RISERS = steps.risers;

const {foot,toward} = courtyard.steps;
export const SIDE_STAIR = frameFrom(foot as P2, [toward[0]-foot[0],toward[1]-foot[1]]);
export const SOUTH = frameFrom(beds.axis.origin as P2, beds.axis.along as P2);
// Elena south, public/map/skeleton.json. The approach peaks at the pergola.
export const SOUTH_LANE: Lane = {
  id: "elena-south", name: "Calle Elena (south)",
  // Straight between the beds, then through the north-west gate and along the planter, as in data/street_layout.json.
  pts: streets.find(s => s.id === "elena-south")!.points as P2[],
  hw: 0.75, front: 1.37, walk: [0,99], kind: 1,
};
// Pilot-only inference. The long courtyard hole of 6265801UF1366N_part5
// leads towards the IMG_2546–49 pins. The exit through the block is not solved.
export const EVA = frameFrom(sw.foot as P2, [sw.toward[0]-sw.foot[0],sw.toward[1]-sw.foot[1]]);
export const bank = westGrade(SIDE_STAIR,EVA);
export const EVA_END = 15.8;
export const LINK: P2 = [-154.45,99.4];
const outlet = toWorld(EVA,EVA_END,0);
export const INNER = frameFrom(LINK,[outlet[0]-LINK[0],outlet[1]-LINK[1]]);
export const INNER_LENGTH = Math.hypot(outlet[0]-LINK[0],outlet[1]-LINK[1]);
export const EVA_LANE: Lane = {
  id: "eva-west", name: "Calle Eva", pts: [SOUTH_LANE.pts[SOUTH_LANE.pts.length-1],sw.foot as P2,toWorld(EVA,3.45,0)],
  hw: 1.0, front: 1.8, walk:[0,99], kind: 1,
};
const MIGUEL_INNER: Lane = { id: "miguel-inner", name: "Calle Miguel inner walk", pts: [[-168.53, 75.51], [-163.6, 83.7], LINK], hw: 0.85, front: 2.3, walk: [0, 99], kind: 2 };
export const LANES: Lane[] = [
  { id: "pool-link", name: "North pool path", pts: [[-168.6, 19.7], [-164.75, 18.93]], hw: 0.8, front: 2.2, walk: [0, 99], kind: 1 },
  { id: "elena-north", name: "Calle Elena", pts: [north.lane.from as P2, north.lane.to as P2], hw: 0.75, front: 2.0, walk: [0, 99], kind: 1 },
  {
    id: "cervantes",
    name: "Calle Miguel de Cervantes",
    pts: [[-133.0, 45.55], [-142.06, 50.89], [-154.127, 58.085], [-158.44, 60.66], [-162.75, 63.22], [-186.03, 77.1], [-192.0, 80.7]],
    hw: 0.75,
    front: 1.9,
    walk: [7.5, 54.5],
    kind: 1,
  },
  SOUTH_LANE,
  MIGUEL_INNER,
  EVA_LANE,
];

/** Covered walkway frame (data/elena_walkway.json): along runs west-south-west from the lane-side portal. */
export const WALK: Frame = frameFrom(walkway.frame.origin as P2, walkway.frame.along as P2);
// IMG_2537 looks across between two entrances. The eastern returns are
// visible in IMG_2518 and 2690. Fit the first bay beyond the red ramp.
// Keep the registry walls fixed. The recess depths are estimates.
export const THRESHOLD = 0.087;
export const BAY_DEPTH = 0.94;
export const BAY_WIDTH = 0.94;
export const ELENA_SIDES = walkway.doors.map(door => {
  const along = Math.max(door.along, walkway.level.rampLength + BAY_WIDTH + 0.26 + door.width / 2);
  const offset = door.width / 2 + 0.26 + BAY_WIDTH / 2;
  return { ...door, along, bays: [along - offset, along + offset], window: 6.55 };
});
export const ELENA_END = { ...walkway.level, split: walkway.level.rampAcross[0] };
export const ELENA_TUNNEL = tunnel({
  width: walkway.frame.halfWidth * 2, length: walkway.frame.length, height: 2.65,
  pattern: "octagon", entry: ELENA_END,
  bays: ELENA_SIDES.flatMap(({side, along, width, bays, window}): TunnelBay[] => [
    ...bays.map(a => ({ side, kind: "entrance" as const, from: a-BAY_WIDTH/2, to: a+BAY_WIDTH/2 })),
    { side, kind: "door", from: along-width/2-0.1, to: along+width/2+0.1 },
    { side, kind: "window", from: window-0.44, to: window+0.44 },
  ]),
});

export const WALK_LEN = ELENA_TUNNEL.length;
export const WALK_HW = ELENA_TUNNEL.half;
export const WALK_FLOOR = ELENA_END.rise;
export const WALK_CEIL = WALK_FLOOR + ELENA_TUNNEL.height;

export function inEntrance(a: number, c: number, clearance = 0): boolean {
  return Math.abs(c) <= WALK_HW + BAY_DEPTH - clearance &&
    ELENA_SIDES.some(s => s.side * c > 0 && s.bays.some(mid => Math.abs(mid - a) < BAY_WIDTH / 2 - clearance));
}

const ends = gate.points.map(([x, z]) => toLocal(WALK, x, z));
export const WALK_COURT = {
  a0: WALK_LEN, a1: (ends[0][0] + ends[1][0]) / 2,
  hw: Math.abs(ends[0][1] - ends[1][1]) / 2,
};
export const WALK_APRON = { a0: -1.6, a1: 0, hw: WALK_HW };
// Only scenery behind the private gates. The extent beyond them is uncertain.
export const WALK_GARDEN = { a0: WALK_COURT.a1, a1: WALK_COURT.a1 + 5, hw: 1.7, path: 0.95 };

/** Calle Miguel covered passage: from Cervantes south-south-east into the block (IMG_2541 heading 160). */
export const MIGUEL: Frame = frameFrom([-170.75, 68.45], [0.3, 0.954]);
// Keep the near arch and its returns off the full width of Cervantes.
export const MIGUEL_START = 1.15;
export const MIGUEL_TUNNEL = tunnel({
  width: 2.9, length: 7.4, height: 2.85, pattern: "octagon",
  bays: [-1, 1].flatMap((side): TunnelBay[] => [
    { side, kind: "door", from: 2.24, to: 3.96 },
    { side, kind: "window", from: 5.13, to: 5.91 },
  ]),
});
export const MIGUEL_LEN = MIGUEL_TUNNEL.length;
export const MIGUEL_HW = MIGUEL_TUNNEL.half;
export const MIGUEL_CEIL = RISE + MIGUEL_TUNNEL.height;

export { inPool } from "./poolPlan";
export const POOL_C: P2 = [-176.66,20.09];
export const MIDDLE_C: P2 = [-128.57,91.95];
export const POOL_WATER_Y = -0.16;
export const POOL_DEPTH = 1.35;
/** Walkable garden envelope, independent of the fitted paving edge. */
export const DECK = { x0: -185.0, x1: -168.3, z0: 10.6, z1: 29.4 };

/** Oriented rectangles (in a frame) that are walkable paving. */
export interface RectArea {
  id: string;
  f: Frame;
  a0: number;
  a1: number;
  c0: number;
  c1: number;
  /** floor kind for the ground shader: 1 terracotta squares, 2 octagon-and-dot glazed, 3 travertine deck */
  kind: number;
  y: number;
}

export const RECTS: RectArea[] = [
  { id: "walk-apron", f: WALK, a0: WALK_APRON.a0, a1: 0.02, c0: -WALK_HW, c1: WALK_HW, kind: 1, y: 0 },
  { id: "walkway", f: WALK, a0: 0, a1: WALK_LEN, c0: -WALK_HW, c1: WALK_HW, kind: ELENA_TUNNEL.tileKind, y: WALK_FLOOR },
  { id: "walk-court", f: WALK, a0: WALK_COURT.a0, a1: WALK_COURT.a1, c0: -WALK_COURT.hw, c1: WALK_COURT.hw, kind: 2, y: WALK_FLOOR },
  { id: "miguel", f: MIGUEL, a0: 0, a1: MIGUEL_LEN, c0: -MIGUEL_HW, c1: MIGUEL_HW, kind: MIGUEL_TUNNEL.tileKind, y: RISE },
  { id: "junction", f: frameFrom([-145.08, 52.69], [0.5034, 0.864]), a0: -1.6, a1: 1.6, c0: -1.6, c1: 1.6, kind: 1, y: 0 },
  { id: "walk-garden", f: WALK, a0: WALK_GARDEN.a0, a1: WALK_GARDEN.a1 - 0.5, c0: -WALK_GARDEN.path, c1: WALK_GARDEN.path, kind: 1, y: WALK_FLOOR },
  { id: "miguel-return", f: INNER, a0: -0.25, a1: INNER_LENGTH, c0: -1.27, c1: 1.27, kind: 2, y: RISE },
];

/** Walkway floor height: three 0.133 m risers at along 0, 0.5, 1.0 on the south share; a red ramp on the north share. */
export const walkwayFloorAt = ELENA_TUNNEL.floorAt;

/** Exterior levels use Elena as the local datum. Positive cross is the north stair. */
export function evaHeight(a: number,c: number) {
  if (a < 0) return 0;
  if (a >= sw.end) return 0.5 + (RISE-0.5)*Math.min(1,(a-sw.end)/(EVA_END-sw.end));
  if (c >= sw.across[0] && c <= sw.across[1]) return 0.5*sw.risers.filter(r=>a>=r).length/sw.risers.length;
  return 0.5*a/sw.end;
}
export function groundY(x: number, z: number): number {
  const patio = patioHeight(x,z);
  if (patio !== undefined) return patio;
  const alley = alleyHeight(x,z);
  if (alley !== undefined) return alley;
  const east = eastHeight(x,z);
  if (east !== undefined) return east;
  const w1 = w1Ground(x,z);
  if (w1 !== undefined) return w1;
  const w2 = height(x,z);
  if(w2 !== undefined) return w2;
  const dali = daliHeight(x,z);
  if (dali !== undefined) return dali;
  const [a, c] = toLocal(WALK, x, z);
  if (a >= 0 && a <= WALK_LEN && Math.abs(c) <= WALK_HW) return walkwayFloorAt(a, c);
  if (inEntrance(a, c)) return WALK_FLOOR + THRESHOLD;
  if (a > WALK_LEN && a <= WALK_COURT.a1 && Math.abs(c) <= WALK_COURT.hw) return WALK_FLOOR;
  if (a > WALK_COURT.a1 && a <= WALK_GARDEN.a1 + 0.3 && Math.abs(c) <= WALK_GARDEN.hw + 0.3) return WALK_FLOOR;
  const [u,v] = toLocal(SIDE_STAIR,x,z);
  if (u >= 0 && u <= courtyard.steps.end && Math.abs(v) <= courtyard.steps.width/2)
    return poolRise * courtyard.steps.risers.filter(r => u >= r).length / courtyard.steps.count;
  const grade = gateHeight(x,z) ?? bank.height(x,z);
  if (grade !== undefined) return grade;
  const [s, across] = toLocal(RAMP, x, z);
  if (s > 0 && Math.abs(across) < 2.2) {
    if (s >= RUN) return RISE;
    if (across >= steps.across[0]) return RISE * RISERS.filter(r => s >= r).length / RISERS.length;
    return RISE * s / RUN;
  }
  const [e,ec] = toLocal(EVA,x,z);
  if (e >= 0 && e < EVA_END+1.1 && Math.abs(ec) < 1.1) return evaHeight(e,ec);
  const [ia,ic] = toLocal(INNER,x,z);
  if (ia > -0.5 && ia <= INNER_LENGTH && Math.abs(ic)<1.4) return RISE;
  const [m, side] = toLocal(MIGUEL, x, z);
  if ((m > -1 && m < MIGUEL_LEN + 1 && Math.abs(side) < 2) || laneProject(MIGUEL_INNER, x, z).d < 2) return RISE;
  return 0;
}

export function laneLength(l: Lane): number {
  let s = 0;
  for (let i = 0; i + 1 < l.pts.length; i++) s += Math.hypot(l.pts[i + 1][0] - l.pts[i][0], l.pts[i + 1][1] - l.pts[i][1]);
  return s;
}

/** Point and unit direction at arc length s along a lane. */
export function lanePoint(l: Lane, s: number): { p: P2; d: P2 } {
  let acc = 0;
  for (let i = 0; i + 1 < l.pts.length; i++) {
    const a = l.pts[i];
    const b = l.pts[i + 1];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (s <= acc + len || i + 2 === l.pts.length) {
      const t = Math.max(0, Math.min(1, (s - acc) / len));
      return { p: [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], d: [(b[0] - a[0]) / len, (b[1] - a[1]) / len] };
    }
    acc += len;
  }
  return { p: l.pts[0], d: [1, 0] };
}

/** Distance to a lane centreline and the arc length of the closest point. */
export function laneProject(l: Lane, x: number, z: number): { d: number; s: number; side: number } {
  let best = { d: Infinity, s: 0, side: 0 };
  let acc = 0;
  for (let i = 0; i + 1 < l.pts.length; i++) {
    const a = l.pts[i];
    const b = l.pts[i + 1];
    const dx = b[0] - a[0];
    const dz = b[1] - a[1];
    const len = Math.hypot(dx, dz);
    let t = ((x - a[0]) * dx + (z - a[1]) * dz) / (len * len);
    t = Math.max(0, Math.min(1, t));
    const px = a[0] + dx * t;
    const pz = a[1] + dz * t;
    const d = Math.hypot(x - px, z - pz);
    if (d < best.d) best = { d, s: acc + t * len, side: Math.sign(dx * (z - a[1]) - dz * (x - a[0])) };
    acc += len;
  }
  return best;
}

export function inRect(r: RectArea, x: number, z: number, m = 0): boolean {
  const [a, c] = toLocal(r.f, x, z);
  return a >= r.a0 - m && a <= r.a1 + m && c >= r.c0 - m && c <= r.c1 + m;
}

export function rectRing(f: Frame, a0: number, a1: number, c0: number, c1: number): P2[] {
  return [toWorld(f, a0, c0), toWorld(f, a1, c0), toWorld(f, a1, c1), toWorld(f, a0, c1)];
}

/** Capsule-ish ring around a lane segment chain with half width r (for building clipping). */
export function laneRings(l: Lane, r: number): P2[][] {
  const rings: P2[][] = [];
  for (let i = 0; i + 1 < l.pts.length; i++) {
    const a = l.pts[i];
    const b = l.pts[i + 1];
    const dx = b[0] - a[0];
    const dz = b[1] - a[1];
    const len = Math.hypot(dx, dz);
    const ux = dx / len;
    const uz = dz / len;
    const nx = -uz * r;
    const nz = ux * r;
    const e = 0.02;
    rings.push([
      [a[0] - ux * e + nx, a[1] - uz * e + nz],
      [b[0] + ux * e + nx, b[1] + uz * e + nz],
      [b[0] + ux * e - nx, b[1] + uz * e - nz],
      [a[0] - ux * e - nx, a[1] - uz * e - nz],
    ]);
    if (i > 0) {
      const ring: P2[] = [];
      for (let k = 0; k < 16; k++) {
        const t = (k / 16) * Math.PI * 2;
        ring.push([a[0] + Math.cos(t) * r, a[1] + Math.sin(t) * r]);
      }
      rings.push(ring);
    }
  }
  return rings;
}
