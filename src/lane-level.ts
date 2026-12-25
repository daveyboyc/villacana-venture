import data from "../data/lane_levels.json";
import { closestOnSegment, pointInRing } from "./geom";
import type { Vec2 } from "./types";

const areas = data.areas.map((a) => {
  const ring = a.ring as Vec2[], xs = ring.map((p) => p[0]), zs = ring.map((p) => p[1]);
  return { ring, drop: a.drop, blend: a.blend, minX: Math.min(...xs) - a.blend, maxX: Math.max(...xs) + a.blend, minZ: Math.min(...zs) - a.blend, maxZ: Math.max(...zs) + a.blend };
});

/** How far the drawn lane surface is lowered here from its usual 0.27 m over the ground (data/lane_levels.json). */
export function laneDrop(x: number, z: number): number {
  let most = 0;
  for (const a of areas) {
    if (x < a.minX || x > a.maxX || z < a.minZ || z > a.maxZ) continue;
    if (pointInRing(x, z, a.ring)) { most = Math.max(most, a.drop); continue; }
    const d = Math.min(...a.ring.map((p, i) => { const q = a.ring[(i + 1) % a.ring.length]; return closestOnSegment(x, z, p[0], p[1], q[0], q[1]).d; }));
    if (d < a.blend) most = Math.max(most, a.drop * (1 - d / a.blend));
  }
  return most;
}

/** Whether any lowered lane, or its blend, reaches this box. */
export const laneDropNear = (minX: number, minZ: number, maxX: number, maxZ: number): boolean =>
  areas.some((a) => minX <= a.maxX && maxX >= a.minX && minZ <= a.maxZ && maxZ >= a.minZ);
