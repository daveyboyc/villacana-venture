import data from "../data/stone_paths.json";
import { closestOnSegment } from "./geom";
import type { Vec2 } from "./types";

type Lane = { id?: string; points: Vec2[]; width: number };
export const stoneStretches = data.stretches;

const length = (points: Vec2[]) => points.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - points[i][0], p[1] - points[i][1]), 0);

/** The part of a line between two distances along it. */
function between(points: Vec2[], from: number, to: number): Vec2[] {
  const out: Vec2[] = [];
  let along = 0;
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1], b = points[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const at = (d: number): Vec2 => [a[0] + (b[0] - a[0]) * d / l, a[1] + (b[1] - a[1]) * d / l];
    const s = Math.max(from, along) - along, e = Math.min(to, along + l) - along;
    if (e > s) { if (!out.length) out.push(at(s)); out.push(at(e)); }
    along += l;
  }
  return out;
}

/** The stone stretches of a lane, as lines. */
export const stoneLines = (road: Lane): Vec2[][] =>
  stoneStretches.filter((s) => s.road === road.id).map((s) => between(road.points, s.from, s.to));

/** Outlines beside a lane's stone stretches that are paved with them. */
export const stoneVerges = (road: Lane): Vec2[][] =>
  stoneStretches.filter((s) => s.road === road.id).flatMap((s) => ("verge" in s ? [s.verge as Vec2[]] : []));

/** What is left of a lane's own tiles. `points` is the line actually drawn, which may start part-way along the lane. */
export function tiledLines(road: Lane, points: Vec2[] = road.points): Vec2[][] {
  const stretches = stoneStretches.filter((s) => s.road === road.id).sort((a, b) => a.from - b.from);
  if (!stretches.length) return [points];
  // The drawn line may be cut short at its start, but always runs to the lane's end.
  const total = length(points), skipped = length(road.points) - total, lines: Vec2[][] = [];
  let at = 0;
  for (const s of stretches) { lines.push(between(points, at, s.from - skipped)); at = s.to - skipped; }
  if (total - at > 0.05) lines.push(between(points, at, total));
  return lines.filter((l) => l.length > 1);
}

/** Whether a point lies within `reach` metres of a stone stretch's centreline. */
export function nearStonePath(roads: Lane[], reach: number): (x: number, z: number) => boolean {
  const lines = roads.flatMap(stoneLines);
  const all = lines.flat(), minX = Math.min(...all.map((p) => p[0])) - reach, maxX = Math.max(...all.map((p) => p[0])) + reach;
  const minZ = Math.min(...all.map((p) => p[1])) - reach, maxZ = Math.max(...all.map((p) => p[1])) + reach;
  return (x, z) => x >= minX && x <= maxX && z >= minZ && z <= maxZ &&
    lines.some((l) => l.slice(1).some((q, i) => closestOnSegment(x, z, l[i][0], l[i][1], q[0], q[1]).d <= reach));
}
