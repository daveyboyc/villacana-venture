import terraces from "../../../../data/raised_terraces.json";
import { frameFrom, pointInPoly, toWorld, type Frame, type P2 } from "../../util/geom";

/**
 * Calle Isabel's iron gate at the north pool, cast through the solved IMG_2205 camera (sigma 0.6 m along the view).
 * `wall` runs from the north row's mapped corner to the gate, `across` positive towards the pool.
 * `gate` runs along the opening from that wall towards the east house, parallel to its mapped front. The lane is at
 * negative `across`.
 */
const HOUSE: P2 = [-164.15, 3.54], HINGE: P2 = [-162.45, 7.4];
export const EAST: P2 = [-160.67, 8.75], EAST_END: P2 = [-151.61, 23.59];
export const wall: Frame = frameFrom(HOUSE, [HINGE[0] - HOUSE[0], HINGE[1] - HOUSE[1]]);
export const wallEnd = Math.hypot(HINGE[0] - HOUSE[0], HINGE[1] - HOUSE[1]);
export const gate: Frame = frameFrom(HINGE, [EAST_END[0] - EAST[0], EAST_END[1] - EAST[1]]);

export const wallTop = 2.22;
/** Narrow brown side door under a white hood, from the patio. */
export const door = { s: [1.42, 2.2] as P2, sill: 0.4, head: 2.28, rise: 0.14 };
/** Opening, head and leaves. Both leaves stand open against the lane's walls. */
export const opening = { width: 1.52, spring: 2.08, rise: 0.26, deep: [-0.15, 0.13] as P2, leaf: 0.64, high: 1.98 };
export const LANE = { width: 2.04, wall: 2.6, top: 1.92 };
/** Where the lane meets the cross passage, and the far side of that passage, read off the aerial. */
export const passage = { near: -25.6, far: -32.5, s: [-1.8, 3.2] as P2 };
export const low = { to: 2.36, top: 1.72 };
export const cover = { at: [-163.72, 9.95] as P2, r: 0.29 };

const plinth = terraces.terraces.find((t) => t.id === "north-pool-north-patios")!;
export const patioY = plinth.rise;
const [corner, back] = plinth.outline.slice(7, 9) as P2[];
/** Raised bed the creeper grows from, and the two steps between it and the plinth, in the wall's frame. */
export const bed = { s: [2.5, 3.99] as P2, deep: 0.4, high: 0.52 };
export const steps = { s: [3.62, 3.98] as P2, c: [0.4, 1.18] as P2 };
/** The last metre of the plinth, beyond the outline Base holds back from the lane. */
export const plinthEnd: P2 = toWorld(wall, steps.s[1], steps.c[1]);
export const patio: P2[] = [corner, plinthEnd, toWorld(wall, steps.s[0], steps.c[1]), toWorld(wall, steps.s[0], 0), HOUSE, back];

const dx = plinthEnd[0] - corner[0], dz = plinthEnd[1] - corner[1], l = Math.hypot(dx, dz), inset = 0.44;
const along = (s: number): P2 => [corner[0] + (dx * s - dz * -inset) / l, corner[1] + (dz * s - dx * inset) / l];
/** The clipped hedge carries on to the step. */
export const hedge = { from: along(0.05), to: along(l - 0.14), height: 1.5, depth: 0.62, leaf: 0.072 };
/** Inferred. The aerial shows a planted garden along the lane's north side, from the end of its wall to the passage. */
export const laneHedge = { from: toWorld(gate, -0.42, -LANE.wall - 0.05), to: toWorld(gate, -0.42, passage.near + 0.2), height: 1.85, depth: 0.66, leaf: 0.072 };

/** The mapped faces either side of the lane: the east house, then the north row back to the wall. */
const eastFace: P2[] = [EAST, [-160.33, 8.53], [-156.64, 6.31], [-156.86, 5.97], [-152.6, 3.41]], rowEnd: P2 = [-156.41, -1.14];
const G = (s: number, c: number) => toWorld(gate, s, c), { near, far } = passage, houses = eastFace.slice(1).reverse();
/** Lane and cross passage, on from the gate. */
const beyond: P2[] = [G(passage.s[0], near), G(passage.s[0], far), G(passage.s[1], far), G(passage.s[1], near), G(LANE.width, near), G(LANE.width, -15), G(2.3, -13.8), G(2.3, -10.6), ...houses, EAST];
/** Crazy paving from the plinth to the gate, and the lane behind it. No photo shows the lane's floor: it is inferred. */
export const paving: P2[][] = [
  [[-167.21, 8.95], corner, plinthEnd, toWorld(wall, steps.s[1], 0), HINGE, toWorld(gate, 0, -0.15), toWorld(gate, LANE.width, -0.15),
    toWorld(gate, low.to, -0.15), toWorld(gate, low.to, 0.3), [-164.9, 9.75], [-167.21, 9.5]],
  [G(0, -0.15), G(0, near), ...beyond, G(LANE.width, -0.15)],
];
/** Garden soil north of the lane: behind the side door and under the hedge. */
export const margin: P2[] = [HOUSE, rowEnd, G(-0.8, -9.6), G(-0.8, near), G(0, near), HINGE];

/**
 * Private ground, closed on purpose. The north row's raised patios, from the plinth's edge to the house walls, with
 * this patio, its steps and the planted bed; and the garden court behind the side door. Visitors keep the path below.
 */
const row: P2[] = [[-165.5, 1.3], [-166.83, -0.9], [-170.69, 1.45], [-171.27, 0.53], [-174.66, 2.51], [-174.06, 3.53], [-181.78, 8.14]];
export const closed: P2[][] = [
  [...(plinth.outline.slice(0, 8) as P2[]), plinthEnd, toWorld(wall, steps.s[1], 0), toWorld(wall, wallEnd, 0), HOUSE, ...row],
  [HOUSE, rowEnd, G(-0.8, -9.6), G(-0.05, -9.6), HINGE],
];
export const isabelClosed = (x: number, z: number) => x > -182 && x < -153 && z > -2 && z < 10.3 && closed.some((ring) => pointInPoly(x, z, ring));

/**
 * Ground this world draws itself: the path, lawn and paving from the north patios round to Calle Elena's gateway, the
 * east house's patio, the lane between the two houses and the crossing at its far end. Visitors could already walk
 * here, on the coarse aerial sheet about 0.8 m up. Nothing new opens: the same collision decides, and only the floor under it changes.
 */
export const garden: P2[] = [
  [-178, 10.2], [-176.3, 10.18], [-173.6, 9.93], [-169, 9.2], [-167.21, 8.97], corner, plinthEnd, HINGE,
  HOUSE, rowEnd, G(-0.8, -9.6), G(-0.8, near), ...beyond, EAST_END, [-155.95, 26.52], [-160, 29.5], [-178, 29.5],
];
export const gardenFloor = (x: number, z: number) => x > -178 && x < -132 && z > -13 && z < 29.5 && pointInPoly(x, z, garden);
