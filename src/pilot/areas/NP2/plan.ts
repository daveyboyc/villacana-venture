import data from "../../../../data/north_pool_frontages.json";
import ground from "../../../../data/ground_plan_north_pool.json";
import terraceData from "../../../../data/raised_terraces.json";
import { pointInPoly, type P2 } from "../../util/geom";
import { frontOn, type Front } from "../MP1/frontPlan";

/**
 * House fronts and front patios round the north pool.
 *
 * Shapes shared with the 3D model: the two raised patios and their steps (data/raised_terraces.json), and the furniture,
 * awnings, gates and arch (data/north_pool_frontages.json).
 * North and west fronts: measured through the solved cameras of IMG_2204, IMG_2205 and IMG_2206. Places along each wall are
 * good to about 0.3 m. The photographed houses stand about 0.7 m taller than Afterlight's, so heights are scaled by about 0.9.
 * East fronts: IMG_3168, a camera fitted to four house corners; good to about 0.5 m.
 */
const roof = ["IMG_2204.jpg", "IMG_2205.jpg", "IMG_2206.jpg"];
const east = ["IMG_3168.jpg", "IMG_3167.jpg"];

/** Floor of the terrace in front of the north-west houses, and of the low patios of the north row. */
const HIGH = 1, LOW = 0.4;

export const northFronts: Front[] = [
  {
    id: "north-pool-nw-front-by-alley", from: [-184.28, 9.32], to: [-187.71, 11.38], base: HIGH, flat: true,
    openings: [
      { u: 1.8, width: 1.78, y: HIGH + 0.04, top: 3.05, kind: "shutters" },
      { u: 1.83, width: 1.8, y: 3.45, top: 5.45, kind: "shutters", hood: true, rail: true },
    ],
    lamps: [[0.5, 2.55], [3.1, 2.55]], confidence: "photographed", evidence: roof,
  },
  {
    id: "north-pool-nw-front-middle", from: [-187.5, 11.75], to: [-191.57, 14.07], base: HIGH, flat: true, whole: true,
    openings: [
      { u: 2.05, width: 1.75, y: HIGH + 0.04, top: 3, kind: "shutters" },
      { u: 2.08, width: 0.88, y: 3.45, top: 5.42, kind: "shutters", rail: true, railWidth: 2.4, cap: true },
    ],
    bay: { from: 0.85, to: 3.25, top: 3.4 },
    lamps: [[0.55, 2.5], [3.6, 2.5]], confidence: "photographed", evidence: roof,
  },
  {
    // The map's one-storey projection here is only the balcony, open below (balconyCuts).
    id: "north-pool-nw-front-balcony", from: [-192.01, 13.19], to: [-195.63, 15.28], base: HIGH, flat: true,
    openings: [
      { u: 1.03, width: 0.9, y: HIGH + 0.04, top: 3, kind: "shutters" },
      { u: 2.87, width: 0.92, y: HIGH + 0.04, top: 3, kind: "shutters" },
      { u: 1.03, width: 0.95, y: 3.47, top: 5.35, kind: "shutters" },
      { u: 2.9, width: 0.98, y: 3.47, top: 5.35, kind: "shutters" },
    ],
    balcony: { from: 0.05, to: 3.9, floor: 3.45, depth: 1.7 },
    lamps: [], confidence: "photographed", evidence: roof,
  },
  {
    id: "north-pool-nw-front-terracotta", from: [-195.13, 16.11], to: [-198.73, 18.24], base: HIGH, flat: true,
    openings: [
      { u: 1.85, width: 1.45, y: HIGH + 0.04, top: 3.02, kind: "window" },
      { u: 1.3, width: 1, y: 4.3, top: 5.3, kind: "shutters" },
    ],
    lamps: [], confidence: "photographed", evidence: roof,
  },
  {
    id: "north-pool-west-front", from: [-194.47, 24.95], to: [-189.97, 32.55], base: HIGH, flat: true,
    openings: [
      { u: 0.85, width: 1.4, y: HIGH + 0.04, top: 3.05, kind: "shutters" },
      { u: 3.27, width: 0.85, y: 2.05, top: 3, kind: "shutters" },
      { u: 6.1, width: 0.85, y: HIGH + 0.04, top: 2.95, kind: "shutters" },
      { u: 0.75, width: 0.9, y: 3.6, top: 5.5, kind: "shutters", rail: true },
      { u: 6.3, width: 0.85, y: 3.6, top: 5.5, kind: "shutters", rail: true },
    ],
    lamps: [], confidence: "estimated", evidence: ["IMG_2206.jpg"],
  },
  {
    id: "north-pool-north-front-west", from: [-174.06, 3.53], to: [-181.78, 8.14], base: LOW, flat: true,
    openings: [
      { u: 6.1, width: 1.3, y: LOW + 0.04, top: 2.55, kind: "window" },
      { u: 6.38, width: 1.5, y: 4.08, top: 5.2, kind: "window", cap: true },
      { u: 2.4, width: 1.5, y: LOW + 0.04, top: 2.5, kind: "window" },
      { u: 2.2, width: 2.04, y: 4.12, top: 5.2, kind: "shutters" },
    ],
    bay: { from: 4.92, to: 7.95, top: 4.02 },
    lamps: [[4.55, 2], [8.3, 2]], confidence: "photographed", evidence: roof,
  },
  {
    id: "north-pool-north-front-balcony", from: [-171.27, 0.53], to: [-174.66, 2.51], base: LOW, flat: true,
    openings: [
      { u: 1.8, width: 1.5, y: LOW + 0.04, top: 2.4, kind: "window" },
      { u: 0.6, width: 0.75, y: 3.07, top: 5, kind: "shutters" },
      { u: 1.7, width: 0.8, y: 3.07, top: 5, kind: "shutters" },
      { u: 2.85, width: 0.8, y: 3.07, top: 5, kind: "shutters" },
    ],
    balcony: { from: 0.05, to: 3.85, floor: 3.05, depth: 1.14 },
    lamps: [], confidence: "photographed", evidence: roof,
  },
  {
    id: "north-pool-north-front-plain", from: [-166.83, -0.9], to: [-170.69, 1.45], base: LOW, flat: true,
    openings: [{ u: 2.45, width: 0.8, y: 3.4, top: 5.05, kind: "shutters", rail: true }],
    lamps: [], confidence: "photographed", evidence: roof,
  },
  {
    id: "north-pool-north-side-wall", from: [-164.15, 3.54], to: [-166.83, -0.9], base: LOW, flat: true,
    openings: [
      { u: 4.55, width: 0.72, y: 3.95, top: 5, kind: "shutters" },
      { u: 0.98, width: 0.82, y: 3.95, top: 5, kind: "shutters" },
      { u: 1.02, width: 0.8, y: 1.45, top: 2.5, kind: "shutters" },
    ],
    lamps: [], confidence: "photographed", evidence: roof,
  },
  {
    // The garden wall and trees hide its ground floor: those two doors are inferred.
    id: "north-pool-north-front-bays", from: [-156.41, -1.14], to: [-164.15, 3.54], flat: true,
    openings: [
      { u: 7.1, width: 0.92, y: 3.1, top: 5, kind: "shutters", rail: true },
      { u: 1.62, width: 0.85, y: 3.1, top: 5, kind: "shutters", rail: true },
      { u: 7.1, width: 1.3, y: 0.06, top: 2.3, kind: "shutters" },
      { u: 1.62, width: 1.3, y: 0.06, top: 2.3, kind: "shutters" },
    ],
    lamps: [], confidence: "estimated", evidence: ["IMG_2205.jpg"],
  },
  {
    id: "north-pool-east-front-bays", from: [-160.67, 8.75], to: [-156.05, 16.44], flat: true,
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
    id: "north-pool-east-front-balcony", from: [-156.05, 16.44], to: [-153.87, 19.79], flat: true,
    openings: [
      { u: 1.1, width: 0.75, y: 0.06, top: 2.15, kind: "shutters" },
      { u: 2.9, width: 0.78, y: 0.06, top: 2.15, kind: "shutters" },
      { u: 0.75, width: 0.7, y: 2.78, top: 4.95, kind: "shutters" },
      { u: 2, width: 0.75, y: 2.78, top: 4.95, kind: "shutters" },
      { u: 3.2, width: 0.72, y: 2.78, top: 4.95, kind: "shutters" },
    ],
    balcony: { from: 0.05, to: 3.95, floor: 2.75, depth: 0.95 },
    lamps: [], confidence: "estimated", evidence: east,
  },
  {
    id: "north-pool-east-front-end", from: [-153.87, 19.79], to: [-151.61, 23.59], flat: true,
    openings: [
      { u: 1.85, width: 0.85, y: 2.75, top: 4.95, kind: "shutters", rail: true },
      { u: 1.8, width: 1.45, y: 0.9, top: 2.1, kind: "shutters", hood: true },
    ],
    lamps: [[0.45, 1.75]], confidence: "estimated", evidence: east,
  },
  {
    id: "north-pool-east-side-wall", from: [-151.46, 23.88], to: [-155.95, 26.52], flat: true,
    openings: [
      { u: 1.85, width: 0.5, y: 4.2, top: 4.8, kind: "shutters" },
      { u: 3.4, width: 0.95, y: 0.7, top: 1.95, kind: "shutters" },
    ],
    lamps: [], confidence: "estimated", evidence: east,
  },
];
export const northFrontOn = (p: P2, q: P2) => frontOn(p, q, northFronts);
/** Short returns beside these fronts carry the same flat white roof edge round the corner. */
export const flatReturn = (p: P2, q: P2) => northFronts.some((f) => [f.from, f.to].some((c) => [p, q].some((e) => Math.hypot(c[0] - e[0], c[1] - e[1]) < 0.1)));

/** Mapped projections that are only balconies and their roofs, open below: taken out of the solid houses. */
export const balconyCuts: P2[][] = [
  [[-195.63, 15.28], [-192.01, 13.19], [-191.57, 14.07], [-191.15, 14.74], [-193.52, 16.1], [-194.77, 16.8], [-195.13, 16.11]],
  [[-156.05, 16.44], [-156.85, 16.88], [-154.76, 20.38], [-153.87, 19.79]],
];

// ---- Raised patios

interface Opening { edge: number; at: number; width: number; stair: { risers: number; tread: number } }
export interface Terrace { id: string; rise: number; ring: P2[]; faces: number[]; planted: number[]; openings: Opening[]; thickness: number; hedge: number }
const traced = (id: string) => terraceData.terraces.find((t) => t.id === id) as unknown as
  { rise: number; outline: P2[]; edges: { kind: string }[]; openings: Opening[]; planting: { edges: number[] }; face: { thickness: number } };

function terrace(id: string, hedge: number): Terrace {
  const t = traced(id);
  return { id, rise: t.rise, ring: t.outline, faces: t.edges.flatMap((e, i) => (e.kind === "face" ? [i] : [])), planted: t.planting.edges, openings: t.openings, thickness: t.face.thickness, hedge };
}
const west = terrace("north-pool-west-terrace", 0.85), low = terrace("north-pool-north-patios", 0.95);
/** IMG_2206: the same wall, hedge and floor run on in front of the west house, down to the walled patio. Its far end is inferred. */
const further: P2[] = [[-191.35, 30.22], [-187.5, 29.25], [-188.5, 28.2], [-189.6, 26.6]];
const n = further.length;
const shift = (i: number) => i + n;
west.ring = [...further, ...west.ring.slice(0, -1)];
west.faces = [0, 1, 2, 3, ...west.faces.map(shift)];
west.planted = [1, 2, 3, ...west.planted.map(shift)];
west.openings = west.openings.map((o) => ({ ...o, edge: shift(o.edge) }));
export const terraces: Terrace[] = [west, low];

export function edge(t: Terrace, i: number) {
  const a = t.ring[i], b = t.ring[(i + 1) % t.ring.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const u: P2 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
  const area = t.ring.reduce((s, p, k) => { const q = t.ring[(k + 1) % t.ring.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0);
  const s = area > 0 ? 1 : -1, inn: P2 = [-u[1] * s, u[0] * s];
  /** `d` metres along the edge, `e` metres in from it. */
  return { l, u, inn, at: (d: number, e = 0): P2 => [a[0] + u[0] * d + inn[0] * e, a[1] + u[1] * d + inn[1] * e] };
}
/** Stretches of an edge between its openings. */
export function solid(t: Terrace, i: number): [number, number][] {
  const parts: [number, number][] = [], { l } = edge(t, i);
  let from = 0;
  for (const o of t.openings.filter((v) => v.edge === i).sort((a, b) => a.at - b.at)) { if (o.at - from > 0.05) parts.push([from, o.at]); from = o.at + o.width; }
  if (l - from > 0.05) parts.push([from, l]);
  return parts;
}

/** The patios are gardens to look at, not walk on: they stand above the path, which stops at their walls. */
export const onNorthPatio = (x: number, z: number) => terraces.some((t) => pointInPoly(x, z, t.ring));

// ---- East side, in metres along the house fronts from their north corner and out towards the pool

const E0: P2 = [-160.67, 8.75], E1: P2 = [-151.61, 23.59], el = Math.hypot(E1[0] - E0[0], E1[1] - E0[1]);
const ex = (E1[0] - E0[0]) / el, ez = (E1[1] - E0[1]) / el;
export const eastAt = ([u, v]: number[]): P2 => [E0[0] + ex * u - ez * v, E0[1] + ez * u + ex * v];
export const eastTurn = Math.atan2(ez, ex);
export const eastPatio = [[0.4, -0.1], [17.2, -0.1], [17.2, 2.4], [15.6, 3.0], [9.8, 2.95], [4.2, 2.95], [0.4, 2.75]].map(eastAt);
export const eastLawn = [[0.6, 2.6], [17.2, 2.2], [17.2, 4.1], [9.8, 4.4], [0.6, 4.1]].map(eastAt);

/** Stone paving from the lawn's edge to the east fronts and the iron gate (data/ground_plan_north_pool.json). */
export const eastPaving = ground.surfaces.find((s) => s.id === "calle-isabel-east-paving")!.outline as P2[];
/** Grass between the stone path and the walled patio (IMG_2206). */
export const southLawn: P2[] = [[-186.9, 29.2], [-186.9, 26.4], [-186.2, 27], [-184.3, 28.65], [-182.5, 28.95], [-181.2, 29.5], [-180.3, 30.2], [-180.15, 30.7], [-180.35, 31.4], [-180.3, 34.1], [-183.05, 30.1], [-184, 29.55]];
/** Pollarded to bare, knuckled stumps, on the patio of the second house (IMG_2204, IMG_2205). */
export const stump = { at: [-175.3, 7] as P2, limbs: [[0, 0.4, 0, 0.16], [0.05, 1.75, 0.02, 0.14], [-0.28, 2.6, 0.1, 0.12], [-0.42, 3.15, 0.12, 0.17], [0.05, 1.75, 0.02, 0.13], [0.33, 2.7, -0.08, 0.12], [0.44, 3.35, -0.1, 0.18]] };

// ---- Walled patio with two brown gates, south-west of the pool (IMG_2206, IMG_2208). Its floor back to the house is inferred.
export const walledPatio: P2[] = [[-183.14, 30.06], [-180.35, 34.25], [-183.22, 36.04], [-187, 38.3], [-187, 29.3], [-184, 29.45]];
export const patioWalls = [
  { from: [-187, 33.4] as P2, to: [-187, 29.3] as P2, gate: data.gates[0] },
  { from: [-187, 29.3] as P2, to: [-184, 29.45] as P2, gate: undefined },
  { from: [-184, 29.45] as P2, to: [-183.14, 30.06] as P2, gate: undefined },
  { from: [-183.14, 30.06] as P2, to: [-180.9, 33.42] as P2, gate: data.gates[1] },
];
export const arch = data.arches.find((a) => a.id === "np-alley-arch")!;

// ---- Awnings and furniture

const heights: Record<string, { y: number; rise: number }> = {
  "np-awning-blue-stripes": { y: 3.2, rise: 0.12 }, "np-awning-grey": { y: 3.25, rise: 0.75 }, "np-awning-white": { y: 2.85, rise: 0.6 },
};
export const awnings = data.awnings.filter((a) => a.id in heights).map((a) => ({
  wall: a.wall as P2[], out: a.out as P2, depth: a.depth, blue: a.id === "np-awning-blue-stripes", white: a.id === "np-awning-white", ...heights[a.id],
}));

export interface Piece { kind: string; at: P2; y: number; angle: number; chairs?: number; color?: string; closed?: boolean; dark?: boolean }
const floorAt = (x: number, z: number) => terraces.find((t) => pointInPoly(x, z, t.ring))?.rise ?? 0.02;
const kinds: Record<string, string> = { "dining-set": "table", "bistro-set": "bistro", loungers: "lounger", armchair: "armchair", "side-table": "side-table", parasol: "parasol" };
export const furniture: Piece[] = data.furniture.filter((f) => !f.id.startsWith("station-")).flatMap((f) => {
  const [x, z] = f.at, angle = (-(f.turn ?? 0) * Math.PI) / 180, count = f.kind === "loungers" || f.kind === "armchair" ? f.count ?? 1 : 1;
  return Array.from({ length: count }, (_, i): Piece => {
    const side = (i - (count - 1) / 2) * 0.85, along = f.kind === "loungers" ? [-Math.sin(angle), Math.cos(angle)] : [Math.cos(angle), Math.sin(angle)];
    return {
      kind: kinds[f.kind], at: [x + along[0] * side, z + along[1] * side], y: floorAt(x, z), angle, chairs: f.seats,
      closed: f.open === false, color: f.id === "west-patio-parasol" ? "lilac" : f.id === "np-patio-parasol" ? "grey" : "white",
    };
  });
});
furniture.push(
  // IMG_2206: a small table and folded parasol in front of the west house.
  { kind: "bistro", at: [-191.4, 27.4], y: HIGH, angle: 0.5, dark: true },
  { kind: "parasol", at: [-191.9, 26.4], y: HIGH, angle: 0, closed: true, color: "white" },
  // IMG_3168: dark metal tables and loungers along the east fronts.
  { kind: "table", at: eastAt([2.3, 1.75]), y: 0.022, angle: eastTurn + 0.2, chairs: 6, dark: true },
  { kind: "lounger", at: eastAt([0.95, 2.1]), y: 0.022, angle: eastTurn + 1.3, dark: true },
  { kind: "lounger", at: eastAt([6.2, 1.25]), y: 0.022, angle: eastTurn + 1.4, dark: true },
  { kind: "lounger", at: eastAt([7.1, 1.2]), y: 0.022, angle: eastTurn + 1.4, dark: true },
  { kind: "table", at: eastAt([14.9, 1.35]), y: 0.022, angle: eastTurn, chairs: 4, dark: true },
);

// ---- Planting, drawn by the shared planting (scene/foliage.ts)

export const northHedges = [
  ...terraces.flatMap((t) => t.planted.flatMap((i) => solid(t, i).map(([a, b]) => {
    const e = edge(t, i), inset = t.thickness + 0.36;
    return { from: e.at(a + 0.1, inset), to: e.at(b - 0.1, inset), height: t.rise + t.hedge, depth: 0.68 };
  }))),
  // IMG_2205: hedges between the low patios.
  { from: [-170.75, 2.05] as P2, to: [-169.8, 3.6] as P2, height: LOW + 1.1, depth: 0.8 },
  { from: [-166.75, 0.95] as P2, to: [-165.1, 3.55] as P2, height: LOW + 1.1, depth: 0.8 },
  { from: [-177.4, 6.3] as P2, to: [-176.45, 5.75] as P2, height: LOW + 0.95, depth: 0.7 },
  // IMG_3168: clipped blocks between the east patios.
  ...[[3.35, 5.6], [7.75, 9.95], [10.75, 13.8]].map(([a, b]) => ({ from: eastAt([a, 2.15]), to: eastAt([b, 2.15]), height: 1.5, depth: 0.85 })),
  // IMG_2206, IMG_2208: two hibiscus hedges south of the lawn, with the stone path between them.
  { from: [-179.05, 29.55] as P2, to: [-176.75, 30.1] as P2, height: 0.95, depth: 0.95 },
  { from: [-174.75, 30.55] as P2, to: [-172.75, 29.15] as P2, height: 0.95, depth: 0.95 },
];
export const northShrubs = [
  { at: [-178.0, 6.35] as P2, radius: 0.27, height: LOW + 1.5 },
  { at: [-172.9, 5.7] as P2, radius: 0.72, height: LOW + 1.55 },
  { at: [-185.4, 13.0] as P2, radius: 0.62, height: HIGH + 1.75 },
  { at: [-188.6, 15.6] as P2, radius: 0.68, height: HIGH + 1.85 },
  { at: [-193.6, 17.35] as P2, radius: 0.62, height: HIGH + 1.7 },
  { at: [-181.75, 34.0] as P2, radius: 0.85, height: 2.3 },
  { at: [-181.75, 30.2] as P2, radius: 0.5, height: 1.15 },
];
export const northTrees = [
  { at: [-168.5, 11.7] as P2, height: 5.4, crown: 3.4, lean: [0.1, 0.05] },
  { at: [-193.2, 20.6] as P2, height: 6.6, crown: 3.9, lean: [-0.5, -0.3] },
  { at: eastAt([5.2, 2.85]), height: 4.3, crown: 2.6, lean: [0, 0], pollard: true },
  { at: eastAt([15.9, 2.75]), height: 4.3, crown: 2.6, lean: [0, 0], pollard: true },
];
/** Climbers as lines on the walls. `pink`: share of bougainvillea flowers. */
const out: P2 = [0.515, 0.857], face: P2 = [-ez, ex];
const climb = (at: P2, o: P2, base: number, top: number, spread: number, leaves: number, pink: number) => ({
  path: [0, 0.35, 0.7, 1].map((t, i): [number, number, number] => [at[0] + o[0] * 0.08 - o[1] * (i % 2 ? 0.16 : -0.08), base + (top - base) * t, at[1] + o[1] * 0.08 + o[0] * (i % 2 ? 0.16 : -0.08)]),
  out: o, spread, leaves, pink,
});
export const northVines = [
  climb([-187.45, 11.3], out, HIGH, 4, 0.95, 1500, 0.55),
  climb([-184.4, 9.4], out, HIGH, 4.1, 0.95, 1500, 0.5),
  climb([-177.7, 5.75], out, LOW, 4.3, 0.95, 1500, 0.45),
  climb([-183.3, 30.0], [-0.83, 0.55], 0.9, 2.5, 0.95, 1300, 0.6),
  climb(eastAt([0.75, 0]), face, 0.1, 3.1, 0.5, 420, 0),
  climb(eastAt([3.75, 0]), face, 0.1, 3, 0.5, 420, 0),
  climb(eastAt([8.6, 0]), face, 0.1, 2.9, 0.6, 520, 0.06),
  climb(eastAt([15.9, 0]), face, 0.1, 2.6, 0.7, 600, 0),
];
