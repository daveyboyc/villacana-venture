import * as THREE from "three";
import sills from "../data/door_sills.json";
import type { Skeleton } from "./types";
import { silviaGroundParts, silviaWallRings } from "./silvia-map";
import { cervantesEastSouthRings } from "./cervantes-east-south-patios";
import { middleSwRings } from "./middle-pool-sw-gateway";
import { raisedTerraceRings } from "./raised-terraces";
import { picassoServiceRings } from "./picasso-service-road";
import { picassoCarParkRings } from "./picasso-car-park";
import { picassoServiceFrontageRings } from "./picasso-service-frontage";
import { picassoBeachLaneRings } from "./picasso-beach-lane";
import { picassoForecourtRings } from "./picasso-forecourt";
import { picassoWestLawnRings } from "./picasso-west-lawn";
import { picassoEntranceRings } from "./picasso-entrance-details";
import { picassoFrontPatioRings } from "./picasso-front-patios";
import { evaWallRings } from "./eva-walled-lawn";
import { evaWestFrontageRings } from "./eva-west-frontages";
import { southPoolGroundParts } from "./south-pool-passage";
import { elenaEntryRings } from "./elena-gated-entry";
import { elenaEastPatioRings } from "./elena-east-patios";
import { cervantesNorthPartitionRings } from "./cervantes-north-patios";
import { barrakaBarbecueBoat } from "./barraka-boardwalk";
import { middleSouthRings } from "./middle-pool-south-gate";
import { gardenDoorRings } from "./cervantes-garden-door";
import { coastalWallRings, GatedSolids } from "./coastal-gate";
import { cervantesPatioWallRings } from "./cervantes-walls";
import { daliCoastalPatioRings } from "./dali-coastal-patios";
import { daliFrontageRings } from "./dali-frontages";
import { elenaNorthRings } from "./elena-north";
import { middlePoolRings } from "./middle-pool";
import { pointInRing, Solids } from "./geom";
import { accessWallRings, poolTerraceRing, POOL_TERRACE_ID } from "./pool-levels";
import { restaurantFixtureRings, restaurantGroundParts } from "./restaurant-interiors";
import { seafrontFenceRings } from "./seafront-fence";
import { picassoLawnWallRings } from "./picasso-lawn-wall";
import { juanGrisPergolaPostRings } from "./juan-gris-pergolas";
import { loiraWallRings } from "./loira-boundary";
import { gregorioRestaurantRings } from "./gregorio-restaurant";
import { gregorioSurroundingsRings } from "./gregorio-surroundings";
import { loiraNorthOutlinesRings } from "./loira-north-outlines";
import { lisaShopNeOutlinesRings } from "./lisa-shop-ne-outlines";
import { laneWallRings } from "./lane-walls";
import { cervantesLaneEdgeRings } from "./cervantes-lane-edges";
import { cervantesEastStructureRings } from "./cervantes-east-structure";
import { lawnSolidRings } from "./main-pool-lawn";
import { groundPlanSolidRings } from "./ground-plan";
import { seaWallRings } from "./south-pool";
import { paseoWallCovers, paseoWallRings } from "./paseo-wall";
import { barrierRings } from "./boundaries";

// Read the whole-resort model's own collision outlines. There are no pilot
// polygons here. The registry passage levels stay open under the upper floors.
// Keep this set in sync with slice.ts (checked by test_roam_browser.mjs).
function cameraObstacles(s: Skeleton) {
  const buildings = s.buildings.filter(b => !b.passage && b.floors > 0).flatMap(b =>
    restaurantGroundParts(b, southPoolGroundParts(b, silviaGroundParts(b))).map(p => ({...p,id:b.id})));
  const rings = [
    ...buildings.map(b => b.id === POOL_TERRACE_ID ? poolTerraceRing : b.ring),
    ...s.pools.map(p => p.ring), // Roam has no swimming mode.
    ...restaurantFixtureRings(), ...silviaWallRings(), ...barrierRings(s.boundaryReference?.barriers ?? []),
    ...elenaEntryRings(), ...groundPlanSolidRings(), ...cervantesEastSouthRings(), ...elenaEastPatioRings(),
    ...evaWallRings(), ...evaWestFrontageRings(), ...loiraWallRings(), ...gregorioRestaurantRings(),
    ...gregorioSurroundingsRings(), ...loiraNorthOutlinesRings(), ...lisaShopNeOutlinesRings(),
    ...juanGrisPergolaPostRings(), ...laneWallRings(), ...cervantesLaneEdgeRings(), ...cervantesEastStructureRings(),
    ...picassoServiceRings(), ...picassoCarParkRings(), ...picassoServiceFrontageRings(), ...picassoBeachLaneRings(),
    ...picassoForecourtRings(), ...picassoWestLawnRings(), ...picassoFrontPatioRings(), ...picassoEntranceRings(),
    ...daliCoastalPatioRings(), ...daliFrontageRings(), ...raisedTerraceRings(), ...middleSwRings(),
    ...middleSouthRings(), ...middlePoolRings(), ...cervantesPatioWallRings(), ...cervantesNorthPartitionRings(),
    ...gardenDoorRings(), ...elenaNorthRings(), ...coastalWallRings(), ...accessWallRings(),
    ...seaWallRings(s.seaWall?.points ?? [],paseoWallCovers), ...paseoWallRings(), ...seafrontFenceRings(),
    ...lawnSolidRings(), ...picassoLawnWallRings(), barrakaBarbecueBoat,
  ];
  const ceilings = Object.fromEntries(buildings.flatMap((b,i)=>b.id === POOL_TERRACE_ID ? [[i,-.5]] : []));
  const holes = Object.fromEntries(buildings.map((b,i)=>[i,b.holes]));
  return new GatedSolids(new Solids(rings,ceilings,holes),()=>false);
}

// Before static batching, index only the built Dalí walking surfaces. Their
// triangulated crowns, asphalt and terrain clamps aren't in the analytical
// ground approximation. Retain the existing floor on either side (including
// the Jorge arcade) and never treat nearby props, roofs or verticals as paving.
export function daliContact(scene: THREE.Scene, fallback: (x:number,z:number) => number) {
  const k = sills.footpathKerb;
  const names = new Set([
    ...["parking-apron", "path", "margins", "lawn", "sunken-bed", "kerb"].map(part => k.id+"-"+part),
    k.drain.id, "dali-patricia-ramp-hatch",
    ...["flagstones", "grooved-strip", "grooves", "kerbs"].map(part => sills.approach.id+"-"+part),
  ]);
  type Facet = { a: THREE.Vector3; b: THREE.Vector3; c: THREE.Vector3; levels: THREE.Vector3; apron: boolean };
  const cells = new Map<string, Facet[]>();
  scene.traverse(mesh => {
    if (!(mesh instanceof THREE.Mesh) || !names.has(mesh.name)) return;
    const apron = mesh.name === k.id+"-parking-apron";
    mesh.updateWorldMatrix(true, false);
    const { index, attributes: { position } } = mesh.geometry;
    const point = (i:number) => new THREE.Vector3()
      .fromBufferAttribute(position, index ? index.getX(i) : i).applyMatrix4(mesh.matrixWorld);
    for (let i = 0; i < (index?.count ?? position.count); i += 3) {
      const a = point(i), b = point(i+1), c = point(i+2);
      if (Math.abs((b.x-a.x)*(c.z-a.z) - (b.z-a.z)*(c.x-a.x)) < 1e-8) continue;
      const facet = { a, b, c, apron, levels: new THREE.Vector3(a.y, b.y, c.y) };
      a.y = b.y = c.y = 0;
      for (let x = Math.floor(Math.min(a.x,b.x,c.x)); x <= Math.max(a.x,b.x,c.x); x++) {
        for (let z = Math.floor(Math.min(a.z,b.z,c.z)); z <= Math.max(a.z,b.z,c.z); z++) {
          const key = x + "," + z;
          if (!cells.has(key)) cells.set(key, []);
          cells.get(key)!.push(facet);
        }
      }
    }
  });
  const p = new THREE.Vector3(), weights = new THREE.Vector3();
  return (x:number,z:number) => {
    const cell = cells.get(Math.floor(x) + "," + Math.floor(z));
    if (!cell) return fallback(x,z);
    p.set(x,0,z);
    let y = -Infinity;
    for (const {a,b,c,levels,apron} of cell) {
      if (!THREE.Triangle.getBarycoord(p,a,b,c,weights)) continue;
      // Include vertices rounded to Float32 at shared edges.
      if (Math.min(weights.x,weights.y,weights.z) < -1e-4) continue;
      y = Math.max(y, weights.dot(levels));
      // The apron overlaps the road by 20 cm. Keep the higher asphalt
      // where the road-side terrain would otherwise protrude through it.
      if (apron && (x-k.origin[0])*k.toward[0] + (z-k.origin[1])*k.toward[1] < 0) y = Math.max(y, fallback(x,z));
    }
    return y === -Infinity ? fallback(x,z) : y;
  };
}

export function cameraSurface(s: Skeleton, groundY: (x:number,z:number)=>number) {
  const obstacles = cameraObstacles(s);
  const covered = s.buildings.filter(b => b.passage);
  const roof = (x:number,z:number) => covered.some(b => pointInRing(x,z,b.ring));
  const walkable = (x:number,z:number) => {
    if (!pointInRing(x,z,s.area) || (s.seafront && pointInRing(x,z,s.seafront.sea.ring))) return false;
    const y = groundY(x,z);
    if (!Number.isFinite(y)) return false;
    const p = obstacles.resolve(x,z,.26,y);
    return Math.hypot(p.x-x,p.z-z) < .0001;
  };
  // Substeps prevent crossing thin walls. Resolve along a free axis when a
  // diagonal move would clip a jamb, and respect the model's step limit.
  function step(x:number,z:number,dx:number,dz:number) {
    const n = Math.max(1,Math.ceil(Math.hypot(dx,dz)/.08));
    const sx = dx/n, sz = dz/n;
    for (let i=0;i<n;i++) {
      const from = groundY(x,z);
      const open = (a:number,b:number) => walkable(a,b) && Math.abs(groundY(a,b)-from) <= .45;
      if (open(x+sx,z+sz)) { x+=sx; z+=sz; }
      else if (sx && open(x+sx,z)) x+=sx;
      else if (sz && open(x,z+sz)) z+=sz;
      else break;
    }
    return {x,z};
  }
  return {groundY,walkable,step,roof};
}

export type CameraSurface = ReturnType<typeof cameraSurface>;
export type RoamPose = { x:number; z:number; yaw:number; pitch:number; fov:number; eye:number; golden:boolean };
export type RoamHost = Window & {
  connectRoam(surface: CameraSurface, skeleton: Skeleton): void;
  readRoamCamera(): RoamPose | undefined;
};
