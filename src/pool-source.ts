import { nearestWall } from "./water";
import type { SkeletonPool, Vec2 } from "./types";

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

/** Base projects nearby ladders to the basin wall and turns each ring towards it. */
export function fittingAnchor(
  prop: { id: string; kind: string; x: number; z: number },
  rings: Vec2[][],
  ground: (x: number, z: number) => number,
) {
  const wall = nearestWall(prop.x, prop.z, rings);
  let { x, z } = prop;
  let turn = 0;
  if (wall && prop.kind === "pool_ladder") {
    // These three estimated photo pins identify a wall segment, not the
    // sockets. The ordinary 1 m snap leaves #16 dry and #17 in open water.
    const mainLadder = ["main-pool-15", "main-pool-16", "main-pool-17"].includes(prop.id);
    if (mainLadder || wall.d <= 1) [x, z] = wall.q;
    turn = Math.atan2(wall.n[0], wall.n[1]);
  } else if (wall && wall.d > 0.01) {
    turn = Math.atan2(wall.q[0] - x, wall.q[1] - z);
  }
  return { x, y: ground(x, z), z, turn };
}
