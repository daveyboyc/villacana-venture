import data from "../../../../data/north_pool_frontages.json";
import type { P2 } from "../../util/geom";
import { frontOn, type Front } from "../MP1/frontPlan";

/**
 * North pool: the house fronts and patios on its east side, and the walled patio and west house in its south-west corner.
 * The north, north-west and gateway patios are elsewhere (scene/northPatios.ts, areas/NP1).
 *
 * East: IMG_3168, through a camera fitted to four corners of the mapped house. Good to about 0.5 m.
 * South-west: IMG_2206 through its solved camera, and IMG_2208. The gates and parasol are the 3D model's own
 * (data/north_pool_frontages.json). The west house is seen at a slant: its openings are good to about 0.5 m, and the
 * level of the ground at its foot is not visible, so it is kept flat.
 */
const east = ["IMG_3168.jpg", "IMG_3167.jpg"];

const balconyFront: Front = {
  // The mapped projection here is only the balcony, open below (IMG_3168): the wall runs straight on behind it.
  id: "north-pool-east-front-balcony", from: [-156.05, 16.44], to: [-153.87, 19.79],
  openings: [
    { u: 1.1, width: 0.75, y: 0.06, top: 2.15, kind: "shutters" },
    { u: 2.9, width: 0.78, y: 0.06, top: 2.15, kind: "shutters" },
    { u: 0.75, width: 0.7, y: 2.78, top: 4.95, kind: "shutters" },
    { u: 2, width: 0.75, y: 2.78, top: 4.95, kind: "shutters" },
    { u: 3.2, width: 0.72, y: 2.78, top: 4.95, kind: "shutters" },
  ],
  balcony: { from: 0.05, to: 3.95, floor: 2.75, depth: 0.95 },
  lamps: [], confidence: "estimated", evidence: east,
};
const fronts: Front[] = [
  {
    id: "north-pool-east-front-bays", from: [-160.67, 8.75], to: [-156.05, 16.44],
    openings: [
      { u: 2.1, width: 1.55, y: 0.06, top: 2.5, kind: "shutters" },
      { u: 2.3, width: 0.95, y: 4.46, top: 5.5, kind: "shutters" },
      { u: 6.65, width: 1.78, y: 0.06, top: 2.35, kind: "shutters", hood: true },
      { u: 6.05, width: 0.85, y: 4, top: 5.35, kind: "shutters" },
      { u: 7.3, width: 0.85, y: 4, top: 5.35, kind: "shutters" },
    ],
    bay: { from: 0.5, to: 4, top: 4.4 },
    lamps: [[5.2, 1.9], [8.2, 1.85]], confidence: "estimated", evidence: east,
  },
  {
    id: "north-pool-east-front-end", from: [-153.87, 19.79], to: [-151.61, 23.59],
    openings: [
      { u: 1.85, width: 0.85, y: 2.75, top: 4.95, kind: "shutters", rail: true },
      { u: 1.8, width: 1.45, y: 0.9, top: 2.1, kind: "shutters", hood: true },
    ],
    lamps: [[0.45, 1.75]], confidence: "estimated", evidence: east,
  },
  {
    id: "north-pool-east-side-wall", from: [-151.46, 23.88], to: [-155.95, 26.52],
    openings: [
      { u: 1.85, width: 0.5, y: 4.2, top: 4.8, kind: "shutters" },
      { u: 3.4, width: 0.95, y: 0.7, top: 1.95, kind: "shutters" },
    ],
    lamps: [], confidence: "estimated", evidence: east,
  },
  {
    id: "north-pool-west-front", from: [-194.47, 24.95], to: [-189.97, 32.55],
    openings: [
      { u: 0.95, width: 1.4, y: 0.06, top: 2.2, kind: "shutters" },
      { u: 3.27, width: 0.85, y: 1.1, top: 2.1, kind: "shutters" },
      { u: 6.1, width: 0.85, y: 0.06, top: 2.15, kind: "shutters" },
      { u: 0.95, width: 0.9, y: 3.15, top: 5.1, kind: "shutters", rail: true },
      { u: 6.3, width: 0.85, y: 3.15, top: 5.1, kind: "shutters", rail: true },
    ],
    lamps: [], confidence: "estimated", evidence: ["IMG_2206.jpg"],
  },
];

/** The mapped outline of the balcony, round its three outer walls. */
const projection: P2[] = [[-156.05, 16.44], [-156.79, 16.88], [-154.74, 20.31], [-153.87, 19.79]];
const same = (a: P2, b: P2) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 0.05;

/** What stands on a mapped wall: a photographed front, the wall behind the balcony, or nothing (the balcony's open ends). */
export function northFront(p: P2, q: P2): { front: Front; wall?: [P2, P2] } | "open" | undefined {
  const i = projection.findIndex((c) => same(c, p)), k = projection.findIndex((c) => same(c, q));
  if (i >= 0 && k >= 0 && Math.abs(i - k) === 1) {
    if (Math.min(i, k) !== 1) return "open";
    const wall: [P2, P2] = [balconyFront.from, balconyFront.to];
    return { front: balconyFront, wall: i < k ? wall : [wall[1], wall[0]] };
  }
  const front = frontOn(p, q, fronts);
  return front && { front };
}

// ---- East patios, in metres along the fronts from their north corner and out towards the pool

const E0: P2 = [-160.67, 8.75], E1: P2 = [-151.61, 23.59], el = Math.hypot(E1[0] - E0[0], E1[1] - E0[1]);
const ex = (E1[0] - E0[0]) / el, ez = (E1[1] - E0[1]) / el;
const eastAt = ([u, v]: number[]): P2 => [E0[0] + ex * u - ez * v, E0[1] + ez * u + ex * v];
const eastTurn = Math.atan2(ez, ex);
export const eastPatio = [[0.4, -0.1], [17.2, -0.1], [17.2, 2.4], [15.6, 3], [9.8, 2.95], [4.2, 2.95], [0.4, 2.75]].map(eastAt);
export const eastLawn = [[0.6, 2.6], [17.2, 2.2], [17.2, 4.1], [9.8, 4.4], [0.6, 4.1]].map(eastAt);

// ---- South-west corner

/** IMG_2206 and IMG_2208 show the walls and gates. The floor back to the house behind is inferred. */
export const walledPatio: P2[] = [[-183.3, 30.08], [-180.4, 34.3], [-183.22, 36.04], [-187, 38.3], [-187, 29.75], [-184, 29.8]];
export const patioWalls = [
  { from: [-187, 38.25] as P2, to: [-187, 29.75] as P2, gate: data.gates.find((g) => g.id === "west-patio-gate-1")! },
  { from: [-187, 29.75] as P2, to: [-184, 29.8] as P2, gate: undefined },
  { from: [-184, 29.8] as P2, to: [-183.3, 30.08] as P2, gate: undefined },
  { from: [-183.3, 30.08] as P2, to: [-180.5, 34.15] as P2, gate: data.gates.find((g) => g.id === "west-patio-gate-2")! },
];
export const westPaving: P2[] = [[-194.4, 25.05], [-190, 32.5], [-187.12, 32.3], [-187.12, 29.9], [-190.6, 25.05]];
/** Grass from the stone path to the hedge and the patio wall. */
export const southLawns: P2[][] = [
  [[-190.2, 25.05], [-188.1, 25], [-187, 25.9], [-186.2, 27], [-184.3, 28.65], [-182.5, 28.95], [-181.2, 29.4], [-183.4, 29.95], [-184, 29.7], [-186.9, 29.65], [-187.3, 29.75]],
  [[-183.1, 29.65], [-180.3, 29.65], [-179.95, 31.4], [-180.35, 34.1]],
];

export interface Piece { kind: string; at: P2; angle: number; chairs?: number; color?: string; closed?: boolean; dark?: boolean }
const lilac = data.furniture.find((f) => f.id === "west-patio-parasol")!;
export const furniture: Piece[] = [
  { kind: "parasol", at: lilac.at as P2, angle: 0, color: "lilac" },
  // IMG_2206: a small dark table and a folded parasol before the west house.
  { kind: "bistro", at: [-190.7, 27.2], angle: 0.5, dark: true },
  { kind: "parasol", at: [-191.9, 26.3], angle: 0, closed: true, color: "white" },
  // IMG_3168: dark metal tables and loungers.
  { kind: "table", at: eastAt([2.3, 1.75]), angle: eastTurn + 0.2, chairs: 6, dark: true },
  { kind: "lounger", at: eastAt([0.95, 2.1]), angle: eastTurn + 1.3, dark: true },
  { kind: "lounger", at: eastAt([6.2, 1.25]), angle: eastTurn + 1.4, dark: true },
  { kind: "lounger", at: eastAt([7.1, 1.2]), angle: eastTurn + 1.4, dark: true },
  { kind: "table", at: eastAt([14.9, 1.35]), angle: eastTurn, chairs: 4, dark: true },
];

// ---- Planting, drawn by the shared planting (scene/foliage.ts)

export const hedges = [
  ...[[3.35, 5.6], [7.75, 9.95], [10.75, 13.8]].map(([a, b]) => ({ from: eastAt([a, 2.15]), to: eastAt([b, 2.15]), height: 1.5, depth: 0.85 })),
  { from: [-190, 25.75] as P2, to: [-187.65, 29.2] as P2, height: 1.15, depth: 0.7 },
];
export const shrubs = [
  { at: [-181.85, 33.55] as P2, radius: 0.75, height: 2.3 }, // np-near-block-creeper
  { at: [-182.5, 29.9] as P2, radius: 0.45, height: 1.05 }, // np-plumbago-bed
];
/** Pruned hard in IMG_3168, so the crowns are kept small. */
export const trees = [
  { at: eastAt([5.2, 2.85]), height: 4.2, crown: 1.7 },
  { at: eastAt([15.9, 2.75]), height: 4.2, crown: 1.7 },
];
/** A generated palm stood where the walled patio is. */
export const clearOfPalms = (x: number, z: number) => x > -188 && x < -180 && z > 29 && z < 38;

const face: P2 = [-ez, ex];
const climb = (at: P2, o: P2, base: number, top: number, spread: number, leaves: number, pink: number) => ({
  path: [0, 0.35, 0.7, 1].map((t, i): [number, number, number] => {
    const side = i % 2 ? 0.16 : -0.08;
    return [at[0] + o[0] * 0.08 - o[1] * side, base + (top - base) * t, at[1] + o[1] * 0.08 + o[0] * side];
  }),
  out: o, spread, leaves, pink,
});
export const vines = [
  climb([-183.35, 29.95], [0.5, -0.86], 0.9, 2.4, 0.95, 1300, 0.6), // west-patio-bougainvillea
  climb([-193.36, 26.84], [0.86, -0.51], 0.1, 3.0, 0.5, 520, 0), // IMG_2206: between the west doors
  climb(eastAt([0.75, 0]), face, 0.1, 3.1, 0.5, 420, 0),
  climb(eastAt([3.75, 0]), face, 0.1, 3, 0.5, 420, 0),
  climb(eastAt([8.6, 0]), face, 0.1, 2.9, 0.6, 520, 0.06),
  climb(eastAt([15.9, 0]), face, 0.1, 2.6, 0.7, 600, 0),
];
