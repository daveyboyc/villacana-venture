import type { SkeletonPool } from "./types";

/** Preserve registry order, including the correspondence with Base's per-ring styles. */
export function poolSource(pools: SkeletonPool[]) {
  const seen = new Set<string>();
  for (const {id, ring} of pools) {
    if (seen.has(id) || ring.length < 3 || ring.some(([x,z]) => !Number.isFinite(x + z)))
      throw Error("Invalid or duplicate registry pool: " + id);
    seen.add(id);
  }
  return {
    rings: pools.map(pool => pool.ring),
    require(id: string) {
      const pool = pools.find(p => p.id === id);
      if (!pool) throw Error("Missing registry pool: " + id);
      return pool.ring;
    },
  };
}
