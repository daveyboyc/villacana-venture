import boundary from "../../data/walkable_boundary.json";
import map from "../../public/map/skeleton.json";
import { baseWalk, MAX_GROUND_STEP } from "../base-walk";
import { barrakaBarbecueBoat } from "../barraka-boardwalk";
import { coastalClosedGateRings } from "../coastal-gate";
import { centroid, pointInRing, Solids } from "../geom";
import { laneDrop, loweredRoads } from "../lowered-lanes";
import { WALK_RADIUS } from "../player";
import { poolGroundY } from "../pool-levels";
import { restaurantInView } from "../restaurant-interiors";
import { makeSeaside } from "../seaside";
import { shoreline } from "../shoreline";
import { silviaFloor } from "../silvia-map";
import { suppressAreaSkeleton } from "../slice-areas";
import { siteY } from "../terrain";
import type { Skeleton, Vec2 } from "../types";
import { groundRegion } from "./groundRegions";
import { onJoin, type RegionId } from "./joins";
import type { World } from "./scene/world";

const line = boundary.ring as Vec2[];
export const insideBoundary = (x: number, z: number) => pointInRing(x, z, line);

function resort() {
  // Base suppresses superseded skeleton features in place. Never modify
  // the imported copy used to build Eva and Jorge.
  const skeleton = structuredClone(map) as unknown as Skeleton;
  const roads = loweredRoads(skeleton.boundaryReference!);
  suppressAreaSkeleton(skeleton);
  const sf = skeleton.seafront!;
  const seaside = makeSeaside(sf, skeleton.viewRotation);
  const { x, z } = centroid(silviaFloor);
  const { solids, groundHeight } = baseWalk({
    skeleton, buildings: skeleton.buildings, mainPool: true, seaside, barrakaBarbecueBoat,
    restaurants: restaurantInView(skeleton.buildings),
    silviaY: siteY(x, z) + poolGroundY(x, z) + laneDrop(roads, x, z),
  });
  const sea: Vec2[] = [...shoreline(sf), [1500, 1500], [-1500, 1500]];
  const clear = solids.clearance(WALK_RADIUS);
  const dry = new Solids([...skeleton.pools.map(p => p.ring), ...coastalClosedGateRings(),
    sf.restaurant.ring]).clearance(WALK_RADIUS);
  const allows = (x: number, z: number) => {
    const height = () => groundHeight(x, z);
    return !pointInRing(x, z, sea) && dry(x, z, height) && clear(x, z, height);
  };
  return { allows, groundHeight };
}

let base: ReturnType<typeof resort> | undefined;
type Build = Omit<World, "arch" | "mats">;

export function extendGround(id: RegionId, world: Build) {
  const { allows, groundHeight } = base ??= resort();
  const own = world.walkable, originalY = world.groundY;
  const authored = (x: number, z: number) => own(x, z) || onJoin(id, x, z);
  // A rejected point on an authored floor is a collision, not missing ground.
  const fallback = (x: number, z: number) =>
    groundRegion(x, z, id, 0.85) === id && !world.reserved?.(x, z) && allows(x, z);
  world.walkable = (x, z) => insideBoundary(x, z) && (authored(x, z) || fallback(x, z));
  world.onBase = (x, z) => !authored(x, z) && insideBoundary(x, z) && fallback(x, z);
  world.canStep = (x, z, nx, nz) => {
    if (authored(x, z) && authored(nx, nz)) return true;
    return Math.abs(world.groundY(x, z) - world.groundY(nx, nz)) <= MAX_GROUND_STEP;
  };
  world.transfer = (x, z) => {
    const to = groundRegion(x, z, id, 0.35);
    return to !== id && world.onBase!(x, z) ? to : undefined;
  };
  // Continue terrain under blocked cells so one wall cannot lift the mesh
  // to the default height of a distant authored floor.
  world.terrainY = (x, z) => {
    if (authored(x, z)) return originalY(x, z);
    const y = groundHeight(x, z);
    // Approach the local datum of the nearest authored edge from the
    // unbuilt side. Never modify stair treads or a survey step in Base.
    for (const r of [0.1, 0.3, 0.6, 0.9, 1.2]) {
      for (const [dx, dz] of [[r, 0], [-r, 0], [0, r], [0, -r]]) {
        if (!authored(x + dx, z + dz)) continue;
        const edge = originalY(x + dx, z + dz);
        return edge + (y - edge) * (r - 0.1) / 1.3;
      }
    }
    return y;
  };
  world.groundY = (x, z) => world.onBase!(x, z) ? world.terrainY!(x, z) : originalY(x, z);
}
