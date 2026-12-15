import flight from "../../../../data/cervantes_alberto_steps.json";
import { clamp } from "../../util/geom";
import { point, station } from "../W1/plan";

// The western landing is the B0 zero (+0.54 m above middle pool in PNOA).
export const foot = 93.6;
export const crest = foot - flight.end;
export const lower = -0.27;
export const split = -flight.across[0];
export const risers = flight.risers.map((d) => foot - d);
export const start = 71.7;
export const end = 123;
export function level(s: number, o: number) {
  if (o < split)
    return (lower * risers.filter((r) => s > r).length) / risers.length;
  return lower * clamp((s - crest) / flight.end, 0, 1);
}

export function eastHeight(x: number, z: number) {
  const [s, o] = station(x, z);
  if (s >= start && s <= end && Math.abs(o) <= 0.95) return level(s, o);
  if (s >= 94.6 && s <= 96.6 && o >= -2 && o < -0.95) return lower;
}

export function eastWalk(x: number, z: number) {
  const [s, o] = station(x, z);
  // Overlap the existing 7.5 m walk limit. Leave room for the south footing.
  return (
    (s >= 64 && s < end - 0.35 && Math.abs(o) < (s < 71.7 ? 0.56 : 0.61)) ||
    (s >= 94.85 && s <= 96.35 && o > -1.76 && o < 0)
  );
}

export function view(s: number, o: number) {
  const [x, z] = point(s, o);
  return { x, z };
}
