import * as THREE from "three";
import { addAlbertoPassage } from "./alberto-passage";
import { addBoundaryReference, barrierRings } from "./boundaries";
import { addCervantesEastDetails } from "./cervantes-east-details";
import { addCervantesEastHedge } from "./cervantes-east-hedge";
import { addCervantesEastSouthPatios, cervantesEastSouthRings, inCervantesEastSouthPatios } from "./cervantes-east-south-patios";
import { addCervantesEastStructure, cervantesEastStructureRings } from "./cervantes-east-structure";
import { addCervantesGardenDoor, gardenDoorRings, gardenGroundOffset } from "./cervantes-garden-door";
import { addCervantesLaneEdgePlanting, addCervantesLaneEdges, cervantesLaneEdgeRings } from "./cervantes-lane-edges";
import { addCervantesNorthPatios, cervantesNorthPartitionRings, inCervantesNorthPatios } from "./cervantes-north-patios";
import { addCervantesPatioWalls, cervantesPatioWallRings, inCervantesWallReview } from "./cervantes-walls";
import { addDaliCarParkDetails } from "./dali-car-park-details";
import { addDaliCoastalPatioDetails, addDaliCoastalPatios, daliCoastalPatioRings, inDaliCoastalPatios } from "./dali-coastal-patios";
import { addDaliFrontageDetails, addDaliFrontages, daliFrontageRings, inDaliFrontages } from "./dali-frontages";
import { addDaliStreet } from "./dali-street";
import { addDaliStripLevels } from "./dali-strip-levels";
import { addDaliThreshold } from "./dali-threshold";
import { addDoorSills, doorSillsGroundOffset, inDoorSillReview } from "./door-sills";
import { addElenaEastPatios, elenaEastPatioRings, inElenaEastPatios } from "./elena-east-patios";
import { addElenaGatedEntry, elenaEntryRings } from "./elena-gated-entry";
import { addElenaJunctionDetails } from "./elena-junction-details";
import { addElenaNorth, elenaNorthRings, inElenaNorthReview } from "./elena-north";
import { addElenaNorthCornerDetails } from "./elena-north-corner-details";
import { addElenaWalkway, elenaWalkwayGroundOffset } from "./elena-walkway";
import { addEvaLane, suppressInEvaLane } from "./eva-lane";
import { addEvaLawn, evaWallRings, suppressInEvaLawn } from "./eva-walled-lawn";
import { addEvaWestFrontageDetails, addEvaWestFrontages, evaWestFrontageRings } from "./eva-west-frontages";
import { inReviewedFrontage } from "./frontages";
import { addGregorioRestaurant, gregorioRestaurantRings } from "./gregorio-restaurant";
import { addGregorioSurroundings, gregorioSurroundingsRings } from "./gregorio-surroundings";
import { groundPlanSolidRings } from "./ground-plan";
import { addJorgeLane } from "./jorge-lane";
import { addJuanGrisDetails } from "./juan-gris-details";
import { addJuanGrisPergolas, juanGrisPergolaPostRings } from "./juan-gris-pergolas";
import { addJuanGrisWestPatioDetails, addJuanGrisWestPatios } from "./juan-gris-west-patios";
import { addLaneWalls, laneWallRings } from "./lane-walls";
import { addLisaShopDetails, addLisaShopStructure } from "./lisa-shop-details";
import { addLisaShopNeOutlines, lisaShopNeOutlinesRings } from "./lisa-shop-ne-outlines";
import { addLoiraBoundary, loiraWallRings } from "./loira-boundary";
import { addLoiraNorthOutlines, loiraNorthOutlinesRings } from "./loira-north-outlines";
import { addLoweredLanes } from "./lowered-lanes";
import { addMiddlePool, middlePoolRings, suppressInMiddlePoolReview } from "./middle-pool";
import { addMiddleSouthGate, middleSouthRings } from "./middle-pool-south-gate";
import { addMiddleSwGateway, middleSwRings } from "./middle-pool-sw-gateway";
import { addNorthPoolFrontageDetails, addNorthPoolFrontageStructure, replacedGardenWall } from "./north-pool-frontages";
import { addNorthWestCanopies } from "./north-west-canopies";
import { addPicassoBeachLane, addPicassoBeachLaneDetails, picassoBeachLaneRings } from "./picasso-beach-lane";
import { addPicassoBinStoreDetails } from "./picasso-bin-store-details";
import { addPicassoCarPark, picassoCarParkRings } from "./picasso-car-park";
import { addPicassoCarParkDetails } from "./picasso-car-park-details";
import { addPicassoEntranceDetails, addPicassoEntranceStructure, picassoEntranceRings } from "./picasso-entrance-details";
import { addPicassoForecourt, addPicassoForecourtDetails, picassoForecourtRings } from "./picasso-forecourt";
import { addPicassoFormalGardenDetails, addPicassoFormalGardenStructure } from "./picasso-formal-garden";
import { addPicassoFrontPatioDetails, addPicassoFrontPatios, inPicassoFrontPatios, picassoFrontPatioRings } from "./picasso-front-patios";
import { addPicassoServiceFrontage, picassoServiceFrontageRings } from "./picasso-service-frontage";
import { addPicassoServiceRoad, picassoServiceRings } from "./picasso-service-road";
import { addPicassoWestLawn, picassoWestLawnRings } from "./picasso-west-lawn";
import { poolGroundY } from "./pool-levels";
import { addRaisedTerraces, raisedTerraceGroundOffset, raisedTerraceRings, suppressInRaisedTerraces } from "./raised-terraces";
import { addRampSteps, stepsGroundOffset } from "./ramp-steps";
import type { Seaside } from "./seaside";
import { addSouthPoolPassage, inSouthPoolPassage } from "./south-pool-passage";
import { suppressInAlbertoPorch } from "./alberto-passage";
import type { BoundaryReference, Skeleton, Vec2 } from "./types";

/** A Show-details piece: adds to `into` whatever of it stands where `keep` says. */
export type DetailBuild = (into: THREE.Scene, keep: (x: number, z: number) => boolean) => void;
export type DetailStep = { label: string; build: DetailBuild; spatial?: boolean };

export type AreaBuildContext = {
  scene: THREE.Scene;
  skeleton: Skeleton;
  layoutOnly: boolean;
  seaside?: Seaside;
  liveGroundY: (x: number, z: number) => number;
  canPlaceDecoration: (x: number, z: number, radius: number) => boolean;
};

/**
 * Declarative registration for a traced resort area module.
 * Consolidates skeleton suppression, Layout structure, deferred Show-details steps,
 * solid collision rings, generated-filler exclusions, and ground height offsets in one place.
 */
export type AreaModule = {
  id: string;
  suppress?: (skeleton: Skeleton) => void;
  addStructure?: (ctx: AreaBuildContext) => void;
  detail?: { label: string; spatial?: boolean; build: DetailBuild };
  solidRings?: (skeleton: Skeleton) => Vec2[][];
  excludesGeneratedProps?: (x: number, z: number) => boolean;
  excludesGeneratedWalls?: (x: number, z: number) => boolean;
  excludesGeneratedGates?: (x: number, z: number) => boolean;
  groundOffset?: (x: number, z: number, reference?: BoundaryReference) => number;
};

/** Ordered registry of resort area modules built into the 3D slice scene. */
export const AREA_MODULES: readonly AreaModule[] = [
  {
    id: "north-pool-frontages",
    addStructure: ({ scene }) => addNorthPoolFrontageStructure(scene),
    detail: { label: "north pool frontages", build: (into) => addNorthPoolFrontageDetails(into) },
    excludesGeneratedWalls: replacedGardenWall,
    excludesGeneratedGates: replacedGardenWall,
  },
  {
    id: "reviewed-frontage",
    excludesGeneratedWalls: inReviewedFrontage,
    excludesGeneratedGates: inReviewedFrontage,
  },
  {
    id: "boundary-reference",
    addStructure: ({ scene, skeleton }) => {
      if (skeleton.boundaryReference) addBoundaryReference(scene, skeleton.boundaryReference);
    },
    solidRings: (skeleton) => barrierRings(skeleton.boundaryReference?.barriers ?? []),
  },
  {
    id: "ground-plan-solids",
    solidRings: () => groundPlanSolidRings(),
  },
  {
    id: "dali-street",
    addStructure: ({ scene, skeleton }) => {
      if (skeleton.boundaryReference) addDaliStreet(scene);
    },
  },
  {
    id: "lowered-lanes",
    addStructure: ({ scene, skeleton, seaside }) => {
      if (skeleton.boundaryReference) {
        addLoweredLanes(scene, skeleton.boundaryReference, (x, z) => (seaside?.inZone(x, z) ? seaside.y(x, z) : poolGroundY(x, z)));
      }
    },
  },
  {
    id: "dali-threshold",
    addStructure: ({ scene, skeleton }) => {
      if (skeleton.boundaryReference) addDaliThreshold(scene);
    },
  },
  {
    id: "dali-strip-levels",
    addStructure: ({ scene, skeleton }) => {
      if (skeleton.boundaryReference) addDaliStripLevels(scene);
    },
  },
  {
    id: "cervantes-patio-walls",
    addStructure: ({ scene, skeleton }) => {
      if (skeleton.boundaryReference) addCervantesPatioWalls(scene, skeleton.boundaryReference);
    },
    solidRings: () => cervantesPatioWallRings(),
    excludesGeneratedWalls: inCervantesWallReview,
    excludesGeneratedGates: inCervantesWallReview,
  },
  {
    id: "cervantes-east-hedge",
    addStructure: ({ scene, skeleton }) => {
      if (skeleton.boundaryReference) addCervantesEastHedge(scene, skeleton.boundaryReference);
    },
  },
  {
    id: "ramp-steps",
    addStructure: ({ scene, skeleton }) => {
      if (skeleton.boundaryReference) addRampSteps(scene, skeleton.boundaryReference);
    },
    groundOffset: (x, z) => stepsGroundOffset(x, z),
  },
  {
    id: "cervantes-garden-door",
    addStructure: ({ scene, skeleton }) => {
      if (skeleton.boundaryReference) addCervantesGardenDoor(scene, skeleton.boundaryReference);
    },
    solidRings: () => gardenDoorRings(),
    groundOffset: (x, z, ref) => gardenGroundOffset(x, z, ref),
  },
  {
    id: "elena-north",
    addStructure: ({ scene, skeleton }) => {
      if (skeleton.boundaryReference) addElenaNorth(scene);
    },
    solidRings: () => elenaNorthRings(),
    excludesGeneratedProps: inElenaNorthReview,
    excludesGeneratedWalls: inElenaNorthReview,
    excludesGeneratedGates: inElenaNorthReview,
  },
  {
    id: "cervantes-north-patios",
    addStructure: ({ scene, skeleton }) => {
      if (skeleton.boundaryReference) addCervantesNorthPatios(scene, skeleton.boundaryReference);
    },
    solidRings: () => cervantesNorthPartitionRings(),
    excludesGeneratedWalls: inCervantesNorthPatios,
    excludesGeneratedGates: inCervantesNorthPatios,
  },
  {
    id: "door-sills",
    addStructure: ({ scene }) => addDoorSills(scene),
    excludesGeneratedWalls: inDoorSillReview,
    excludesGeneratedGates: inDoorSillReview,
    groundOffset: (x, z) => doorSillsGroundOffset(x, z),
  },
  {
    id: "middle-pool",
    suppress: suppressInMiddlePoolReview,
    addStructure: ({ scene, canPlaceDecoration }) => addMiddlePool(scene, canPlaceDecoration),
    solidRings: () => middlePoolRings(),
  },
  {
    id: "middle-pool-south-gate",
    addStructure: ({ scene }) => addMiddleSouthGate(scene),
    solidRings: () => middleSouthRings(),
  },
  {
    id: "elena-gated-entry",
    addStructure: ({ scene }) => addElenaGatedEntry(scene),
    solidRings: () => elenaEntryRings(),
  },
  {
    id: "elena-walkway",
    addStructure: ({ scene, layoutOnly }) => addElenaWalkway(scene, !layoutOnly),
    groundOffset: (x, z) => elenaWalkwayGroundOffset(x, z),
  },
  {
    id: "elena-east-patios",
    addStructure: ({ scene }) => addElenaEastPatios(scene),
    solidRings: () => elenaEastPatioRings(),
    excludesGeneratedProps: inElenaEastPatios,
    excludesGeneratedWalls: inElenaEastPatios,
    excludesGeneratedGates: inElenaEastPatios,
  },
  {
    id: "cervantes-east-south-patios",
    addStructure: ({ scene, skeleton }) => {
      if (skeleton.boundaryReference) addCervantesEastSouthPatios(scene, skeleton.boundaryReference);
    },
    solidRings: () => cervantesEastSouthRings(),
    excludesGeneratedProps: inCervantesEastSouthPatios,
    excludesGeneratedWalls: inCervantesEastSouthPatios,
    excludesGeneratedGates: inCervantesEastSouthPatios,
  },
  {
    id: "eva-walled-lawn",
    suppress: suppressInEvaLawn,
    addStructure: ({ scene }) => addEvaLawn(scene),
    solidRings: () => evaWallRings(),
  },
  {
    id: "eva-lane",
    suppress: suppressInEvaLane,
    addStructure: ({ scene }) => addEvaLane(scene),
  },
  {
    id: "eva-west-frontages",
    addStructure: ({ scene }) => addEvaWestFrontages(scene),
    detail: { label: "Calle Eva west frontages", build: (into) => addEvaWestFrontageDetails(into) },
    solidRings: () => evaWestFrontageRings(),
  },
  {
    id: "alberto-passage",
    suppress: suppressInAlbertoPorch,
    addStructure: ({ scene }) => addAlbertoPassage(scene),
  },
  {
    id: "south-pool-passage",
    addStructure: ({ scene }) => addSouthPoolPassage(scene),
    excludesGeneratedWalls: inSouthPoolPassage,
  },
  {
    id: "jorge-lane",
    addStructure: ({ scene }) => addJorgeLane(scene),
  },
  {
    id: "loira-boundary",
    addStructure: ({ scene }) => addLoiraBoundary(scene),
    solidRings: () => loiraWallRings(),
  },
  {
    id: "gregorio-restaurant",
    addStructure: ({ scene }) => addGregorioRestaurant(scene),
    solidRings: () => gregorioRestaurantRings(),
  },
  {
    id: "gregorio-surroundings",
    addStructure: ({ scene }) => addGregorioSurroundings(scene),
    solidRings: () => gregorioSurroundingsRings(),
  },
  {
    id: "loira-north-outlines",
    addStructure: ({ scene }) => addLoiraNorthOutlines(scene),
    solidRings: () => loiraNorthOutlinesRings(),
  },
  {
    id: "lisa-shop-ne-outlines",
    addStructure: ({ scene }) => addLisaShopNeOutlines(scene),
    solidRings: () => lisaShopNeOutlinesRings(),
  },
  {
    id: "lisa-shop-details",
    addStructure: ({ scene }) => addLisaShopStructure(scene),
    detail: { label: "Lisa's shop & frontage", build: (into) => addLisaShopDetails(into) },
  },
  {
    id: "juan-gris-pergolas",
    addStructure: ({ scene, liveGroundY }) => addJuanGrisPergolas(scene, liveGroundY),
    detail: { label: "Calle Juan Gris details", spatial: true, build: (into, keep) => addJuanGrisDetails(into, keep) },
    solidRings: () => juanGrisPergolaPostRings(),
  },
  {
    id: "juan-gris-west-patios",
    addStructure: ({ scene }) => addJuanGrisWestPatios(scene),
    detail: { label: "Juan Gris west patios", build: (into) => addJuanGrisWestPatioDetails(into) },
  },
  {
    id: "lane-walls",
    addStructure: ({ scene }) => addLaneWalls(scene),
    solidRings: () => laneWallRings(),
  },
  {
    id: "cervantes-lane-edges",
    addStructure: ({ scene }) => addCervantesLaneEdges(scene),
    solidRings: () => cervantesLaneEdgeRings(),
  },
  {
    id: "cervantes-east",
    addStructure: ({ scene }) => addCervantesEastStructure(scene),
    detail: { label: "Calle Cervantes east", build: (into) => addCervantesEastDetails(into) },
    solidRings: () => cervantesEastStructureRings(),
  },
  {
    id: "cervantes-lane-planting",
    detail: { label: "Cervantes lane planting", spatial: true, build: (into, keep) => addCervantesLaneEdgePlanting(into, keep) },
  },
  {
    id: "elena-junction-details",
    detail: { label: "Calle Elena junction", spatial: true, build: (into, keep) => addElenaJunctionDetails(into, keep) },
  },
  {
    id: "elena-north-corner-details",
    detail: { label: "Calle Elena north corner", spatial: true, build: (into, keep) => addElenaNorthCornerDetails(into, keep) },
  },
  {
    id: "picasso-service-road",
    addStructure: ({ scene, layoutOnly, canPlaceDecoration }) => addPicassoServiceRoad(scene, !layoutOnly, canPlaceDecoration),
    solidRings: () => picassoServiceRings(),
  },
  {
    id: "picasso-car-park",
    addStructure: ({ scene }) => addPicassoCarPark(scene),
    solidRings: () => picassoCarParkRings(),
  },
  {
    id: "picasso-formal-garden",
    addStructure: ({ scene }) => addPicassoFormalGardenStructure(scene),
  },
  {
    id: "picasso-service-frontage",
    addStructure: ({ scene }) => addPicassoServiceFrontage(scene),
    solidRings: () => picassoServiceFrontageRings(),
  },
  {
    id: "picasso-beach-lane",
    addStructure: ({ scene }) => addPicassoBeachLane(scene),
    detail: { label: "Picasso beach lane", spatial: true, build: (into, keep) => addPicassoBeachLaneDetails(into, keep) },
    solidRings: () => picassoBeachLaneRings(),
  },
  {
    id: "picasso-forecourt",
    addStructure: ({ scene }) => addPicassoForecourt(scene),
    detail: { label: "Picasso forecourt", spatial: true, build: (into, keep) => addPicassoForecourtDetails(into, keep) },
    solidRings: () => picassoForecourtRings(),
  },
  {
    id: "picasso-bin-store-details",
    detail: { label: "Picasso bin store", spatial: true, build: (into, keep) => addPicassoBinStoreDetails(into, keep) },
  },
  {
    id: "picasso-west-lawn",
    addStructure: ({ scene }) => addPicassoWestLawn(scene),
    solidRings: () => picassoWestLawnRings(),
  },
  {
    id: "picasso-front-patios",
    addStructure: ({ scene }) => addPicassoFrontPatios(scene),
    detail: { label: "Picasso front patios", build: (into) => addPicassoFrontPatioDetails(into) },
    solidRings: () => picassoFrontPatioRings(),
    excludesGeneratedWalls: inPicassoFrontPatios,
    excludesGeneratedGates: inPicassoFrontPatios,
  },
  {
    id: "picasso-entrance",
    addStructure: ({ scene }) => addPicassoEntranceStructure(scene),
    detail: { label: "Picasso north entrance", spatial: true, build: (into, keep) => addPicassoEntranceDetails(into, keep) },
    solidRings: () => picassoEntranceRings(),
  },
  {
    id: "picasso-car-park-details",
    detail: { label: "Picasso car park", build: (into) => addPicassoCarParkDetails(into) },
  },
  {
    id: "dali-car-park-details",
    detail: { label: "Dalí car park", build: (into) => addDaliCarParkDetails(into) },
  },
  {
    id: "dali-coastal-patios",
    addStructure: ({ scene }) => addDaliCoastalPatios(scene),
    detail: { label: "Dalí coastal patios", build: (into) => addDaliCoastalPatioDetails(into) },
    solidRings: () => daliCoastalPatioRings(),
    excludesGeneratedWalls: inDaliCoastalPatios,
    excludesGeneratedGates: inDaliCoastalPatios,
  },
  {
    id: "dali-frontages",
    addStructure: ({ scene }) => addDaliFrontages(scene),
    detail: { label: "Dalí frontages, archways & planting", build: (into) => addDaliFrontageDetails(into) },
    solidRings: () => daliFrontageRings(),
    excludesGeneratedWalls: inDaliFrontages,
    excludesGeneratedGates: inDaliFrontages,
  },
  {
    id: "picasso-formal-garden-details",
    detail: { label: "Picasso formal garden", build: (into) => addPicassoFormalGardenDetails(into) },
  },
  {
    id: "middle-pool-sw-gateway",
    addStructure: ({ scene }) => addMiddleSwGateway(scene),
    solidRings: () => middleSwRings(),
  },
  {
    id: "north-west-canopies",
    addStructure: ({ scene, skeleton }) => addNorthWestCanopies(scene, skeleton.buildings),
  },
  {
    id: "raised-terraces",
    suppress: suppressInRaisedTerraces,
    addStructure: ({ scene }) => addRaisedTerraces(scene),
    solidRings: () => raisedTerraceRings(),
    groundOffset: (x, z) => raisedTerraceGroundOffset(x, z),
  },
];

/** Run every registered area module's skeleton suppression pass before filtering geometry. */
export function suppressAreaSkeleton(skeleton: Skeleton): void {
  for (const mod of AREA_MODULES) mod.suppress?.(skeleton);
}

/** Add every registered area module's Layout structure and enqueue its Show-details step (if any). */
export function addRegisteredAreas(ctx: AreaBuildContext, detailSteps: DetailStep[]): void {
  for (const mod of AREA_MODULES) {
    mod.addStructure?.(ctx);
    if (!ctx.layoutOnly && mod.detail) detailSteps.push(mod.detail);
  }
}

/** Collect all collision rings declared by registered area modules. */
export function registeredAreaSolidRings(skeleton: Skeleton): Vec2[][] {
  const rings: Vec2[][] = [];
  for (const mod of AREA_MODULES) {
    if (mod.solidRings) rings.push(...mod.solidRings(skeleton));
  }
  return rings;
}

export function isExcludedFromGeneratedProps(x: number, z: number): boolean {
  return AREA_MODULES.some((m) => m.excludesGeneratedProps?.(x, z));
}

export function isExcludedFromGeneratedWalls(x: number, z: number): boolean {
  return AREA_MODULES.some((m) => m.excludesGeneratedWalls?.(x, z));
}

export function isExcludedFromGeneratedGates(x: number, z: number): boolean {
  return AREA_MODULES.some((m) => m.excludesGeneratedGates?.(x, z));
}

export function registeredGroundOffset(x: number, z: number, reference?: BoundaryReference): number {
  let offset = 0;
  for (const mod of AREA_MODULES) {
    if (mod.groundOffset) offset += mod.groundOffset(x, z, reference);
  }
  return offset;
}
