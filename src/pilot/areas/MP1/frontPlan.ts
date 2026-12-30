import type { P2 } from "../../util/geom";

/**
 * House fronts around the middle pool.
 *
 * South row: measured through the solved camera of the December 2020 view from an upper window across the pool
 * (reference/photos/02-pool-from-upper-floor-2020-12.png), on the mapped house line. Good to a few tenths of a metre.
 * East house: IMG_2193, IMG_2194 and IMG_2195. The order and size of the openings are photographed; their places along
 * the front are estimated (about 0.5 m), each set in the bay of the mapped outline that it fits.
 *
 * `u` is metres along the front from `from`; `y` heights from the paving. Openings are flat-sided with a low arched head.
 */
export interface Opening {
  u: number;
  width: number;
  y: number;
  top: number;
  /** door: panelled pair; shutters: louvred pair; window: glazed, shutters folded back */
  kind: "door" | "shutters" | "window" | "patio-louvres";
  /** Plaster moulding over the head. */
  hood?: boolean;
  /** Shallow iron balcony rail across the opening. */
  rail?: boolean;
  /** Red clay sill or balcony floor in place of white. */
  clay?: boolean;
}
export interface Front {
  id: string;
  from: P2;
  to: P2;
  openings: Opening[];
  /** Replace only the generated ground floor. Keep the upper fittings and planting. */
  groundOnly?: boolean;
  /** Wall lanterns: [u, y]. */
  lamps: number[][];
  /** Flat plaster bay standing just proud of the wall, with a moulded top. */
  bay?: { from: number; to: number; top: number };
  /** Timber balcony on posts that carry the roof, over the doors below. */
  balcony?: { from: number; to: number; floor: number; depth: number; /** Round clay tile ends along the eave, and a post between each pair of doors. */ tiled?: boolean };
  /** Bays standing a little proud, openings and all, each with two mouldings and a sloping cap above: heights of the three. */
  bays?: { from: number; to: number; out: number; low: number; high: number; cap: number }[];
  /** Porch: two columns and a deep moulded beam, open below. */
  porch?: { from: number; to: number; beam: number; top: number; depth: number };
  /** Raised plaster strips: [from, to, bottom, top, out]. A top of 0 runs to the roof. */
  strips?: number[][];
  confidence: "photographed" | "estimated" | "inferred";
  evidence: string[];
}

const upstairs = ["reference/photos/02-pool-from-upper-floor-2020-12.png"];
const east = ["IMG_2193.jpg", "IMG_2194.jpg", "IMG_2195.jpg"];

export const fronts: Front[] = [
  {
    // #769, 6265601UF1366N_part1 edge 70. First arch from the pergola.
    // Centre below the existing shutters. The hedge conceals the feet.
    id: "middle-pool-north-patio-doors",
    from: [-134.17, 78.5],
    to: [-138.19, 80.85],
    groundOnly: true,
    openings: [{ u: 2.32825, width: 1.84, y: 0.065, top: 2.35, kind: "patio-louvres" }],
    lamps: [[1.035, 1.57], [3.62, 1.57]],
    confidence: "estimated",
    evidence: ["IMG_2332.jpg", "IMG_2713.jpg", "IMG_2715.jpg", "IMG_2341.jpg"],
  },
  {
    // Two houses as one straight wall. The map shows the balcony's roof as a projection; the wall behind it runs straight on.
    id: "middle-pool-south-west-fronts",
    from: [-124.08, 106.29],
    to: [-112.53, 99.32],
    openings: [
      { u: 2.55, width: 1.8, y: 0.06, top: 2.3, kind: "shutters" },
      { u: 2.58, width: 0.9, y: 3.95, top: 5.35, kind: "shutters" },
      { u: 6.88, width: 1.88, y: 0.06, top: 2.33, kind: "door", hood: true },
      { u: 6.95, width: 0.94, y: 3.85, top: 5.25, kind: "window" },
      { u: 10.4, width: 0.92, y: 0.06, top: 2.25, kind: "shutters" },
      { u: 12.25, width: 0.92, y: 0.06, top: 2.25, kind: "shutters" },
      { u: 10.7, width: 0.95, y: 3.02, top: 5.2, kind: "shutters" },
      { u: 12.05, width: 0.95, y: 3.02, top: 5.2, kind: "shutters" },
    ],
    lamps: [[5.4, 1.85], [8.35, 1.85]],
    bay: { from: 1.2, to: 4.05, top: 3.9 },
    balcony: { from: 8.85, to: 13.4, floor: 3, depth: 1.38 },
    confidence: "photographed",
    evidence: upstairs,
  },
  {
    // Its first bay is photographed. Further along is out of the picture, so that bay is repeated once (inferred).
    id: "middle-pool-south-east-front",
    from: [-112.53, 99.32],
    to: [-105.42, 95.06],
    openings: [
      { u: 2.7, width: 1.15, y: 0.06, top: 2.3, kind: "shutters" },
      { u: 2.2, width: 1, y: 3.8, top: 5.15, kind: "shutters" },
      { u: 6.2, width: 1.15, y: 0.06, top: 2.3, kind: "shutters" },
      { u: 6.2, width: 1, y: 3.8, top: 5.15, kind: "shutters" },
    ],
    lamps: [],
    confidence: "estimated",
    evidence: upstairs,
  },
  {
    id: "middle-pool-east-front-gate-bay",
    from: [-113.25, 84.44],
    to: [-112.56, 85.77],
    openings: [{ u: 0.72, width: 0.95, y: 0.06, top: 2.2, kind: "door" }],
    lamps: [],
    confidence: "estimated",
    evidence: east,
  },
  {
    id: "middle-pool-east-front-first-bay",
    from: [-112.91, 86],
    to: [-111.69, 87.91],
    openings: [
      { u: 1.13, width: 1.6, y: 0.06, top: 2.35, kind: "shutters" },
      { u: 1.13, width: 1, y: 3.2, top: 5.1, kind: "shutters", rail: true },
    ],
    lamps: [[0.14, 1.85], [2.13, 1.85]],
    confidence: "estimated",
    evidence: east,
  },
  {
    // IMG_2195 shows its first lantern; the rest repeats the bay before it (inferred).
    id: "middle-pool-east-front-second-bay",
    from: [-111.1, 89.06],
    to: [-109.83, 91.09],
    openings: [
      { u: 1.2, width: 1.6, y: 0.06, top: 2.35, kind: "shutters" },
      { u: 1.2, width: 1, y: 3.2, top: 5.1, kind: "shutters", rail: true },
    ],
    lamps: [[0.16, 1.85], [2.24, 1.85]],
    confidence: "inferred",
    evidence: east,
  },
];

/** The mapped projection that is only the balcony and its roof: open below, so taken out of the solid house. */
export const balconyCut: P2[] = [[-116.64, 101.87], [-117.36, 100.62], [-113.19, 98.2], [-112.53, 99.32]];

/** The photographed front that a wall face belongs to, whichever way round the face runs. */
export function frontOn(p: P2, q: P2, among = fronts) {
  const on = (f: Front, [x, z]: P2) => {
    const dx = f.to[0] - f.from[0], dz = f.to[1] - f.from[1], l = Math.hypot(dx, dz);
    const u = ((x - f.from[0]) * dx + (z - f.from[1]) * dz) / l;
    return u > -0.05 && u < l + 0.05 && Math.abs((x - f.from[0]) * dz - (z - f.from[1]) * dx) / l < 0.12;
  };
  return among.find((f) => on(f, p) && on(f, q));
}
