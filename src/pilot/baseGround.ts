import { silviaProfile } from "./coverage/silvia";
import { northLaneHeight } from "./coverage/northLane";
import { passageGrade } from "./coverage/passages";
import { shop } from "../../data/main_pool_lawn.json";
import boundary from "../../data/walkable_boundary.json";
import map from "../../public/map/skeleton.json";
import { baseWalk, MAX_GROUND_STEP } from "../base-walk";
import { barrakaBarbecueBoat } from "../barraka-boardwalk";
import { coastalClosedGateRings } from "../coastal-gate";
import { centroid, closestOnSegment, pointInRing, Solids } from "../geom";
import { laneDrop, loweredRoads } from "../lowered-lanes";
import { WALK_RADIUS } from "../player";
import { accessSection, poolAccess, poolGroundY } from "../pool-levels";
import { restaurantInView, restaurantLayout } from "../restaurant-interiors";
import { makeSeaside } from "../seaside";
import { shoreline } from "../shoreline";
import { silviaFloor } from "../silvia-map";
import { suppressAreaSkeleton } from "../slice-areas";
import { siteY } from "../terrain";
import type { Skeleton, Vec2 } from "../types";
import { approaches } from "./areas/P2/flight";
import { drawnClearance } from "./drawnSolids";
import { groundRegion } from "./groundRegions";
import { onJoin, type RegionId } from "./joins";
import type { World } from "./scene/world";

const line = boundary.ring as Vec2[];
export const insideBoundary = (x: number, z: number) => pointInRing(x, z, line);

// The restaurant proxy puts fall rails across both the stair head and
// the adjoining street-side landing (IMG_2775–77). Cut only the span of
// the existing flight at each approach. Keep the ends and both cheek walls.
// The legacy Base render and movement continue to use the uncut proxy.
function terraceRails() {
  const flight = poolAccess.find(a => a.id === "main-pool-ramp")!;
  const { c } = accessSection(flight, 0);
  return restaurantLayout().rails.flatMap(ring => {
    const [a, b, end, start] = ring;
    const head = closestOnSegment(...c, ...a, ...b);
    const landing = closestOnSegment(shop.at[0], shop.at[1], ...a, ...b);
    const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
    // The side rail runs along the lane and ends beside the upper tread.
    // Ignore other edges even if a later shop fit moves towards them.
    if (!length || head.d > flight.width || (head.d >= 0.001 && landing.d > flight.width)) return [ring];
    const hit = head.d < 0.001 ? head : landing;
    const centre = Math.hypot(hit.x - a[0], hit.z - a[1]);
    const lo = Math.max(0, (centre - flight.width / 2) / length);
    const hi = Math.min(1, (centre + flight.width / 2) / length);
    const at = (p: Vec2, q: Vec2, t: number): Vec2 =>
      [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
    const pieces: Vec2[][] = [];
    if (lo > 0) pieces.push([a, at(a, b, lo), at(start, end, lo), start]);
    if (hi < 1) pieces.push([at(a, b, hi), b, end, at(start, end, hi)]);
    return pieces;
  });
}

function resort() {
  // Base suppresses superseded skeleton features in place. Never modify
  // the imported copy used to build Eva and Jorge.
  const skeleton = structuredClone(map) as unknown as Skeleton;
  const roads = loweredRoads(skeleton.boundaryReference!);
  suppressAreaSkeleton(skeleton);
  const sf = skeleton.seafront!;
  const seaside = makeSeaside(sf, skeleton.viewRotation, { gradeWest: true });
  const { x, z } = centroid(silviaFloor);
  const { solids, groundHeight } = baseWalk({
    skeleton, buildings: skeleton.buildings, mainPool: true, approaches, seaside, barrakaBarbecueBoat,
    restaurants: restaurantInView(skeleton.buildings), restaurantRails: terraceRails(),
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
type Build = Omit<World, "arch" | "mats"> & Partial<Pick<World, "mats">>;

export async function extendGround(id: RegionId, world: Build) {
  const { allows, groundHeight } = base ??= resort();
  const silvia = id === "elena" ? silviaProfile(groundHeight) : undefined;
  const previousFloor = world.floorAbove;
  if (silvia) world.floorAbove = (x,z) => {
    if (world.base?.has("covered-passages")) {
      // Pad only the coarse backing mesh. Walking grades must stop at
      // the walls, but vertices beyond them can lift a triangle inside.
      const cap = silvia.floorAbove(x,z);
      if (cap !== undefined) return cap;
      const lane = northLaneHeight(x,z,groundHeight,Math.SQRT2);
      if (lane !== undefined) return lane;
      const scale = passageGrade(x,z,Math.SQRT2);
      if (scale !== undefined) return groundHeight(x,z)*scale;
    }
    return previousFloor?.(x,z);
  };
  const permitted = (x: number, z: number) => insideBoundary(x, z) && !world.base?.blocked(x, z);
  const own = world.walkable, originalY = world.groundY;
  const authored = (x: number, z: number) => own(x, z) || onJoin(id, x, z);
  // A rejected point on an authored floor is a collision, not missing ground.
  const fallback = (x: number, z: number) =>
    groundRegion(x, z, id, 0.85) === id && !world.reserved?.(x, z) && allows(x, z) && clearScene(x, z);
  world.walkable = (x, z) => permitted(x, z) && (authored(x, z) || fallback(x, z));
  const floored = (x: number, z: number) => authored(x, z) || !!world.ownFloor?.(x, z);
  world.onBase = (x, z) => !floored(x, z) && permitted(x, z) && fallback(x, z);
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
    if (floored(x, z)) return originalY(x, z);
    if (silvia && world.base?.has("covered-passages")) {
      const apron = silvia.grade(x,z);
      if (apron !== undefined) return apron;
    }
    const height = groundHeight(x, z);
    const y = world.base?.floor(x, z, height) ?? height;
    if (id === "elena") {
      const lane = northLaneHeight(x,z,y);
      if (lane !== undefined) return lane;
      const scale = passageGrade(x,z);
      if (scale !== undefined) return y*scale;
    }
    // Approach the local datum of the nearest authored edge from the
    // unbuilt side. Never modify stair treads or a survey step in Base.
    for (const r of [0.1, 0.3, 0.6, 0.9, 1.2]) {
      for (const [dx, dz] of [[r, 0], [-r, 0], [0, r], [0, -r]]) {
        if (!floored(x + dx, z + dz)) continue;
        const edge = originalY(x + dx, z + dz);
        // The Guillermo planter separates the high lane from the lower
        // flight. A sample across that drop must never lift a stair tread.
        if (id === "jorge" && Math.abs(edge - y) > MAX_GROUND_STEP) continue;
        return edge + (y - edge) * (r - 0.1) / 1.3;
      }
    }
    return y;
  };
  // Dalí's house path follows the fallback survey surface. Fit it before
  // indexing permanent solids so the same kit faces stop the Player.
  if (id === "elena" && world.mats) {
    const { addDaliGarden, gardenFloorAbove } = await import("./areas/D2/garden");
    addDaliGarden(world.group, world.mats, world.terrainY);
    const floor = world.floorAbove;
    world.floorAbove = (x, z) => gardenFloorAbove(x, z) ?? floor?.(x, z);
  }
  // Only permanent meshes belong in the static index. The region loader
  // owns its live solid rings across leave, remount and rollback.
  const clearScene = drawnClearance(world.group, (x, z) => world.terrainY!(x, z));
  world.groundY = (x, z) => world.onBase!(x, z) ? world.terrainY!(x, z) : originalY(x, z);
  // Bind terrain before mounting so inherited floors sample the same
  // levels on first entry and on every subsequent region transition.
  await world.base?.mount();
}
