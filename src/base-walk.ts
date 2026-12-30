import type { Skeleton, Vec2 } from "./types";
import { referenceGroundHeight } from "./boundaries";
import { coastalWallRings } from "./coastal-gate";
import { Solids } from "./geom";
import { lawnSolidRings } from "./main-pool-lawn";
import { paseoWallCovers, paseoWallRings } from "./paseo-wall";
import { picassoLawnWallRings } from "./picasso-lawn-wall";
import { accessWallRings, poolAccess, POOL_TERRACE_ID, poolGroundY, poolTerraceRing } from "./pool-levels";
import { restaurantFixtureRings, restaurantGroundParts, restaurantWalkOffset } from "./restaurant-interiors";
import { seafrontFenceRings } from "./seafront-fence";
import { type Seaside } from "./seaside";
import { inSilviaFloor, silviaGroundParts, silviaWallRings } from "./silvia-map";
import { registeredAreaSolidRings, registeredGroundOffset } from "./slice-areas";
import { seaWallRings } from "./south-pool";
import { passageFloorY, southPoolGroundParts } from "./south-pool-passage";
import { siteY } from "./terrain";

export const MAX_GROUND_STEP = 0.45;

/** Base's walk inputs, independent of cameras, renderers and the current gate animation. */
export function baseWalk({ skeleton, buildings, mainPool, approaches, restaurants, restaurantRails, seaside, silviaY, barrakaBarbecueBoat }: {
  skeleton: Skeleton;
  buildings: Skeleton["buildings"];
  mainPool: boolean;
  approaches?: typeof poolAccess;
  restaurants: boolean;
  restaurantRails?: Vec2[][];
  seaside?: Seaside;
  silviaY?: number;
  barrakaBarbecueBoat: [number, number][];
}) {
  const solidBuildings = buildings.filter((b) => !b.passage && b.floors > 0);
  const buildingParts = solidBuildings.flatMap((b) => restaurantGroundParts(b, southPoolGroundParts(b, silviaGroundParts(b))).map((p) => ({ ...p, id: b.id })));
  const rings = [
    ...buildingParts.map((b) => (b.id === POOL_TERRACE_ID ? poolTerraceRing : b.ring)),
    ...(restaurants ? restaurantFixtureRings(restaurantRails) : []),
    ...silviaWallRings(),
    ...registeredAreaSolidRings(skeleton),
    ...coastalWallRings(),
    ...accessWallRings(approaches),
    ...seaWallRings(skeleton.seaWall?.points ?? [], seaside ? paseoWallCovers : undefined),
    ...(seaside ? paseoWallRings() : []),
    ...(seaside && mainPool ? seafrontFenceRings() : []),
    ...(mainPool ? lawnSolidRings() : []),
    ...(mainPool ? picassoLawnWallRings() : []),
    barrakaBarbecueBoat,
  ];
  const ceilings = Object.fromEntries(buildingParts.flatMap((b, i) => (b.id === POOL_TERRACE_ID ? [[i, -0.5]] : [])));
  const holes = Object.fromEntries(buildingParts.map((b, i) => [i, b.holes]));

  const baseGround = (x: number, z: number): number =>
    silviaY !== undefined && inSilviaFloor(x, z)
      ? silviaY + 0.06
      : seaside?.inZone(x, z)
        ? seaside.y(x, z) + 0.06
        : siteY(x, z) +
          registeredGroundOffset(x, z, skeleton.boundaryReference) +
          poolGroundY(x, z, approaches) +
          (restaurants ? restaurantWalkOffset(x, z) : 0) +
          (skeleton.boundaryReference ? referenceGroundHeight(skeleton.boundaryReference, x, z) : 0.06);

  return {
    solids: new Solids(rings, ceilings, holes),
    groundHeight: (x: number, z: number) => passageFloorY(x, z, baseGround) ?? baseGround(x, z),
  };
}
