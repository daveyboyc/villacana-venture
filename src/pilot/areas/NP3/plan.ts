import fronts from "../../../../data/north_pool_frontages.json";
import terraces from "../../../../data/raised_terraces.json";
import { frameFrom, lerp, toLocal, toWorld, type Frame, type P2 } from "../../util/geom";

/**
 * The gate where the north alley reaches the pool path (IMG_3164-3167, IMG_2204/2205).
 * `s` runs along the alley towards the pool from the mapped arch's east foot. `c` runs west.
 * The walls are the registry's: 2.75 m apart beside the gate, 1.7 m apart farther in.
 */
const arch = fronts.arches.find((a) => a.id === "np-alley-arch")!;
const EAST_WALL: [P2, P2] = [[-184.11, 4.2], [-181.78, 8.14]];
export const alley: Frame = frameFrom(arch.to as P2, [EAST_WALL[1][0] - EAST_WALL[0][0], EAST_WALL[1][1] - EAST_WALL[0][1]]);
export const span = Math.hypot(arch.from[0] - arch.to[0], arch.from[1] - arch.to[1]);

/** National laser survey along the alley, less the pool deck (0.82 m). The lane falls about 0.5 m to the gate. */
const survey: P2[] = [[-9, 0.53], [-8, 0.55], [-6, 0.57], [-5, 0.51], [-4, 0.42], [-3, 0.32], [-2, 0.21], [-1, 0.11], [0, 0.09], [1, 0.07], [2, 0.06], [3, 0.012]];
export function level(s: number): number {
  if (s <= survey[0][0]) return survey[0][1];
  for (let i = 1; i < survey.length; i++) {
    const [a, y] = survey[i - 1], [b, h] = survey[i];
    if (s <= b) return lerp(y, h, (s - a) / (b - a));
  }
  return survey[survey.length - 1][1];
}

/** Lane ends: the north mouth of the narrow part, and the pool path. */
export const NORTH = -8.3, STEP_IN = -4.56, APRON_END = 3.3;
/** Wall faces across the lane. */
export const walls = (s: number): P2 => (s < STEP_IN ? [0.53, 2.2] : [0, 2.75]);

const line = (points: P2[]) => (s: number) => {
  for (let i = 1; i < points.length; i++) {
    const [a, c] = points[i - 1], [b, d] = points[i];
    if (s <= b) return lerp(c, d, Math.max(0, s - a) / (b - a));
  }
  return points[points.length - 1][1];
};
const outline = (id: string) => terraces.terraces.find((t) => t.id === id)!.outline as P2[];
const local = ([x, z]: P2) => toLocal(alley, x, z);
const plinth = outline("north-pool-north-patios");
/** The apron lies between the patio plinth and the raised terrace's wall, both mapped. */
export const plinthAt = line([local(plinth[plinth.length - 1]), ...plinth.slice(0, 4).map(local)]);
const west = outline("north-pool-west-terrace");
const corner = west.findIndex(([x, z]) => x === -184.28 && z === 9.32);
export const terraceWall = frameFrom(west[corner], [west[corner - 1][0] - west[corner][0], west[corner - 1][1] - west[corner][1]]);
export const terraceAt = line([local(west[corner]), local(west[corner - 1])]);

/** Opening 1.5 m wide under a shallow arc: IMG_3165 has the frame about 1.3 times as high as it is wide, and the
 * crown about 2.4 m above the lane. Widths by eye. The hood stands out on the alley side only. */
export const gate = { east: 0.26, west: 1.76, half: 0.13, head: 2, rise: 0.22, leaf: 0.72, crown: [0.1, 2.42] as P2, hood: 0.2 };

/** Raised white beds along the walls: [from, to, depth, height, west side]. Sizes by eye from IMG_3164/3165. */
export const beds: { s: P2; deep: number; high: number; west: boolean; plant: "straps" | "vine" | "jade" }[] = [
  { s: [-0.66, -0.16], deep: 0.36, high: 0.4, west: true, plant: "jade" },
  { s: [-3.02, -2.2], deep: 0.46, high: 0.42, west: true, plant: "vine" },
  { s: [-6.3, -4.9], deep: 0.27, high: 0.38, west: true, plant: "straps" },
  { s: [-4.42, -3.1], deep: 0.3, high: 0.38, west: false, plant: "straps" },
  { s: [-8.1, -6.95], deep: 0.27, high: 0.38, west: false, plant: "straps" },
];
/** Two tiled steps along the west wall (IMG_3165): the lower tread stands out farther. */
export const doorSteps = { s: [-4.34, -3.06] as P2, tread: 0.32, rise: 0.17 };
/** Barred windows on projecting tiled sills: one each side of the gate bay (IMG_3165/3166) and one each side of the
 * narrow part (IMG_3164), where the shuttered window sits higher than the sill. Placed by eye between the beds. */
export const cages: { s: P2; west: boolean; deep: number; window?: number }[] = [
  { s: [-2.06, -0.76], west: true, deep: 0.27 },
  { s: [-2.96, -1.62], west: false, deep: 0.27 },
  { s: [-7.66, -6.4], west: true, deep: 0.27, window: 0.38 },
  { s: [-6.72, -5.12], west: false, deep: 0.27, window: 0.38 },
];
/** Heights were set on the bay by the gate. Farther up, they rise with the lane. */
export const cageLift = (s: P2) => Math.max(0, level((s[0] + s[1]) / 2) - 0.21);
/** A point on either wall of the lane, where the photographed openings replace generated ones. */
export function onAlleyWall(x: number, z: number) {
  const [s, c] = toLocal(alley, x, z);
  if (s < NORTH - 1 || s > gate.half) return false;
  const [a, b] = walls(s);
  return Math.abs(c - a) < 0.2 || Math.abs(c - b) < 0.2;
}
/** Red-topped box and tiled step against the terrace wall, in its own frame (metres along it, metres out). */
export const box = { a: [1.75, 2.55] as P2, out: 0.24, high: 0.86 };
export const step = { a: [0.5, 1.45] as P2, out: 0.4, high: 0.27 };

/** Burgundy covers in the stone: [s, c, length along s, width]. The double one is two lids. */
export const covers: [number, number, number, number][] = [
  [0.98, 0.5, 0.29, 0.5], [1.29, 0.5, 0.29, 0.5], [1.05, 1.24, 0.24, 0.38], [1.42, 1.16, 0.16, 0.24], [1.66, 1.3, 0.16, 0.24], [2.55, 0.98, 0.27, 0.46],
];

/** Narrowest free width at `s`, between everything that stands on the floor. */
export function clear(s: number): P2 {
  let [lo, hi] = s > gate.half ? [plinthAt(s), terraceAt(s)] : walls(s);
  // The mitred corner of the wall steps in over a few centimetres.
  if (Math.abs(s - STEP_IN) < 0.25) [lo, hi] = [0.53, 2.2];
  const take = (west: boolean, deep: number) => {
    const [a, b] = walls(s);
    if (west) hi = Math.min(hi, b - deep); else lo = Math.max(lo, a + deep);
  };
  const near = ([a, b]: P2, m = 0.2) => s > a - m && s < b + m;
  for (const b of beds) if (near(b.s)) take(b.west, b.deep);
  for (const b of cages) if (near(b.s)) take(b.west, b.deep);
  if (near(doorSteps.s)) take(true, 2 * doorSteps.tread);
  if (near([-gate.half, gate.leaf], 0.12)) { lo = Math.max(lo, gate.east + 0.03); hi = Math.min(hi, gate.west - 0.03); }
  if (s > gate.half) for (const b of [box, step]) {
    for (const a of b.a) {
      const [e, f] = local(toWorld(terraceWall, a, -b.out));
      if (Math.abs(s - e) < 0.75) hi = Math.min(hi, f);
    }
  }
  return [lo, hi];
}

const SHOULDER = 0.22;
const inside = (s: number, c: number) => {
  if (s < NORTH || s > APRON_END) return false;
  const [a, b] = s > gate.half ? [plinthAt(s), terraceAt(s)] : walls(s);
  return c > a && c < b;
};
/** The older terrain sheet is coarse, so its cells beside the lane must stay under the lane's floor. */
export function floorAbove(x: number, z: number): number | undefined {
  const [s, c] = toLocal(alley, x, z);
  return s > NORTH && s < APRON_END && c > -1.6 && c < 4.4 ? level(s) : undefined;
}
/** true or false inside the alley and its apron, undefined elsewhere. */
export function alleyWalk(x: number, z: number): boolean | undefined {
  if (x < -188.5 || x > -178 || z < 0 || z > 13) return undefined;
  const [s, c] = toLocal(alley, x, z);
  if (!inside(s, c)) return undefined;
  const [lo, hi] = clear(s);
  return c > lo + SHOULDER && c < hi - SHOULDER;
}
export function alleyHeight(x: number, z: number): number | undefined {
  if (x < -188.5 || x > -178 || z < 0 || z > 13) return undefined;
  const [s, c] = toLocal(alley, x, z);
  return inside(s, c) ? level(s) : undefined;
}
