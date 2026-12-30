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
  balcony: { from: 0.05, to: 3.95, floor: 2.75, depth: 0.95, tiled: true },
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
    porch: { from: 0.35, to: 4.1, beam: 3.2, top: 4.35, depth: 0.7 },
    strips: [[4.6, 4.85, 0, 0, 0.07], [6.6, 6.75, 3.95, 5.25, 0.09]],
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
      { u: 4.5, width: 0.7, y: 1.1, top: 2.1, kind: "shutters" }, // half behind the climber in IMG_2206
      { u: 6.1, width: 0.85, y: 0.06, top: 2.15, kind: "shutters" },
      { u: 0.95, width: 0.9, y: 3.15, top: 5.1, kind: "shutters", rail: true },
      { u: 6.3, width: 0.85, y: 3.15, top: 5.1, kind: "shutters", rail: true },
    ],
    bays: [{ from: 0, to: 2.4, out: 0.07, low: 5.35, high: 5.85, cap: 6.25 }, { from: 5.4, to: 8.4, out: 0.07, low: 5.35, high: 5.85, cap: 6.25 }],
    lamps: [[5.2, 1.75]], confidence: "estimated", evidence: ["IMG_2206.jpg"],
  },
];

/**
 * The north row's corner house, either side of Calle Isabel's gate (areas/NP4). Read through IMG_2205's solved camera on the
 * mapped walls, whose visible corners fall within 0.15 m. The bays' depth comes from both bays agreeing at 0.45 m.
 */
const corner = ["IMG_2205.jpg"];
fronts.push(
  {
    id: "north-row-corner-patio-side", from: [-166.83, -0.9], to: [-164.15, 3.54],
    openings: [
      { u: 4.12, width: 0.78, y: 1.55, top: 2.65, kind: "shutters", clay: true },
      { u: 0.62, width: 0.77, y: 4.38, top: 5.52, kind: "shutters", clay: true },
      { u: 4.17, width: 0.78, y: 4.38, top: 5.52, kind: "shutters", clay: true },
    ],
    lamps: [], confidence: "estimated", evidence: corner,
  },
  {
    id: "north-row-corner-lane-side", from: [-164.15, 3.54], to: [-156.41, -1.14],
    openings: [
      { u: 1.6, width: 0.8, y: 3.35, top: 5.5, kind: "shutters", rail: true, clay: true },
      // Only the head and upper shutters show over the tree. Its foot and balcony copy the first bay.
      { u: 6.98, width: 0.8, y: 3.35, top: 5.5, kind: "shutters", rail: true, clay: true },
    ],
    bays: [{ from: 0.28, to: 2.82, out: 0.45, low: 5.87, high: 6.27, cap: 6.66 }, { from: 5.68, to: 8.22, out: 0.45, low: 5.87, high: 6.27, cap: 6.66 }],
    lamps: [], confidence: "estimated", evidence: corner,
  },
);

/** The west house has a flat roof behind a plain white parapet all round (IMG_2206). */
export const flatRoofed = (ring: P2[]) => ring.some((p, i) => { const f = northFront(p, ring[(i + 1) % ring.length]); return f && f !== "open" && f.front.id === "north-pool-west-front"; });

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
const eastPatio = [[0.4, -0.1], [17.2, -0.1], [17.2, 2.4], [15.6, 3], [9.8, 2.95], [4.2, 2.95], [0.4, 2.75]].map(eastAt);
const eastLawn = [[0.4, 2.6], [17.2, 2.2], [17.2, 5.2], [0.4, 4.3]].map(eastAt);

// ---- South-west corner

/** IMG_2206 and IMG_2208 show the walls and gates. The floor back to the house behind is inferred. */
export const walledPatio: P2[] = [[-183.3, 30.08], [-180.4, 34.3], [-183.22, 36.04], [-187, 38.3], [-187, 29.75], [-184, 29.8]];
export const patioWalls = [
  { from: [-187, 38.25] as P2, to: [-187, 29.75] as P2, gate: data.gates.find((g) => g.id === "west-patio-gate-1")! },
  { from: [-187, 29.75] as P2, to: [-184, 29.8] as P2, gate: undefined },
  { from: [-184, 29.8] as P2, to: [-183.3, 30.08] as P2, gate: undefined },
  { from: [-183.3, 30.08] as P2, to: [-180.5, 34.15] as P2, gate: data.gates.find((g) => g.id === "west-patio-gate-2")! },
];
/**
 * Grass and broken stone, picked by the one ground material (render/materials/surfaces.ts) so they join the lawn and
 * paths already there without a seam. Existing stone always wins. IMG_2208 shows the stone path to the east gate.
 */
export const groundPatches: { stone: boolean; ring: P2[] }[] = [
  { stone: false, ring: eastLawn },
  { stone: false, ring: [[-190.4, 24.3], [-186.6, 24.4], [-184, 28], [-181, 29.3], [-177.6, 29.3], [-177.6, 33], [-180.35, 34.2], [-183.3, 30.1], [-184, 29.85], [-187, 29.8], [-187.1, 32.3], [-189, 32.3]] },
  { stone: true, ring: eastPatio },
  { stone: true, ring: [[-194.5, 24.6], [-194.4, 25.05], [-190, 32.5], [-187, 32.4], [-187, 29.8], [-188.6, 28.6], [-190.2, 26.2], [-189.3, 25.2], [-189.6, 23.4], [-190.6, 23.4], [-190.9, 24.3]] },
  { stone: true, ring: [[-182.72, 30.75], [-181.2, 30.2], [-179.7, 29.9], [-179.7, 31.2], [-181, 31.35], [-182.1, 31.75]] },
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
  { kind: "lounger", at: eastAt([0.65, 2.1]), angle: eastTurn + 1.3, dark: true },
  { kind: "lounger", at: eastAt([6.2, 1.25]), angle: eastTurn + 1.4, dark: true },
  { kind: "lounger", at: eastAt([7.1, 1.2]), angle: eastTurn + 1.4, dark: true },
  { kind: "table", at: eastAt([14.9, 1.35]), angle: eastTurn, chairs: 4, dark: true },
];

// ---- Planting, drawn by the shared planting (scene/foliage.ts)

export const hedges = [
  ...[[3.35, 5.6], [7.75, 9.95], [10.75, 13.8]].map(([a, b]) => ({ from: eastAt([a, 2.15]), to: eastAt([b, 2.15]), height: 1.5, depth: 0.85 })),
  { from: [-190, 25.75] as P2, to: [-187.65, 29.2] as P2, height: 1.15, depth: 0.7 },
];
/** Loose mounds of leaf, each [x, z, half width along x, half width along z, height], with the share and colour of flowers. */
export const mounds: { bloom?: { colour: [number, number, number]; share: number }; at: number[][] }[] = [
  // np-near-block-creeper: a tall, uneven mass against the near house and the patio wall (IMG_2206, IMG_2208).
  { at: [[-182, 33.8, 0.85, 0.75, 2.3], [-182.8, 34.5, 0.75, 0.7, 2.6], [-181.35, 33, 0.55, 0.5, 1.5]] },
  // west-patio-bougainvillea: it spills over the corner of the patio wall to the ground.
  { bloom: { colour: [0.6, 0.03, 0.29], share: 0.6 }, at: [[-183.6, 30, 0.9, 0.5, 2.25], [-184.5, 29.85, 0.6, 0.4, 2]] },
  // Pale blue plumbago at its foot, and np-plumbago-bed the other side of the gate.
  { bloom: { colour: [0.36, 0.45, 0.84], share: 0.13 }, at: [[-182.85, 30.15, 0.36, 0.34, 1.05], [-181.4, 32.35, 0.42, 0.42, 1.35]] },
];
/** Pruned hard in IMG_3168, so the crowns are kept small. */
export const trees = [
  { at: eastAt([5.2, 2.85]), height: 4.2, crown: 1.7, pollard: true },
  { at: eastAt([15.9, 2.75]), height: 4.2, crown: 1.7, pollard: true },
];
/** A generated palm stood where the walled patio is. */
export const clearOfPalms = (x: number, z: number) => x > -188 && x < -180 && z > 29 && z < 38;

const face: P2 = [-ez, ex];
const climb = (at: P2, o: P2, base: number, top: number, spread: number, leaves: number, pink: number) => ({
  path: [0, 0.35, 0.7, 1].map((t, i): [number, number, number] => {
    const side = i % 2 ? 0.16 : -0.08;
    return [at[0] + o[0] * 0.08 - o[1] * side, base + (top - base) * t, at[1] + o[1] * 0.08 + o[0] * side];
  }),
  out: o, spread, leaves, pink, stem: 1.3,
});
/** A woody stem through points given in metres along the east front, out from it and up. */
const trained = (points: number[][], spread: number, leaves: number) => ({
  path: points.map(([u, v, y]): [number, number, number] => { const [x, z] = eastAt([u, v]); return [x, y, z]; }),
  out: face, spread, leaves, pink: 0, stem: 2,
});
export const vines = [
  climb([-193.2, 27], [0.86, -0.51], 0, 3.0, 0.42, 1100, 0), // IMG_2206: between the west doors
  climb([-191.95, 29.2], [0.86, -0.51], 0, 3.3, 0.42, 1100, 0),
  // IMG_3168: two old vines trained up the porch columns and across under its beam.
  trained([[0.95, 0.75, 0], [0.8, 0.8, 0.9], [0.95, 0.8, 1.9], [1.35, 0.8, 2.7], [2.2, 0.8, 3.05], [3.1, 0.8, 2.85]], 0.34, 1500),
  trained([[3.6, 0.75, 0], [3.75, 0.8, 1], [3.6, 0.8, 1.9], [3.7, 0.8, 2.7], [3.2, 0.8, 3.0]], 0.3, 900),
  climb(eastAt([8.6, 0]), face, 0, 2.9, 0.42, 1100, 0.04),
  climb(eastAt([15.9, 0]), face, 0, 2.6, 0.42, 900, 0),
];
