import restaurant from "../../../data/gregorio_restaurant.json";
import { centroid } from "../../geom";
import boundary from "../../../data/walkable_boundary.json";
import data from "../../../data/gregorio_surroundings.json";
import { siteY } from "../../terrain";
import { polylineRibbon } from "../../mesh-kit";
import { B0_OFFSET, NORTH_ENTRANCE_RING } from "../areas/X3/plan";
import { bbox, distToPolyline, pointInPoly, type P2 } from "../util/geom";

// The coarse aerial follows the fallback camera. Cap its triangles only
// under the mounted Gregorio surfaces, never changing the walking grade.
const guard = Math.SQRT2;
const luz = data.calleDeLaLuz;
const ribbon = polylineRibbon(luz.points as P2[], luz.width);

// Only depress backing vertices whose incident triangles are entirely
// covered by the road, apron, shoulder or the entrance paving.
const [a,b] = luz.points;
export function entrance(x: number, z: number, dx: number, dz: number): P2 {
  let t = 0;
  while (t < 20 && !pointInPoly(x+dx*t,z+dz*t,NORTH_ENTRANCE_RING)) t += 0.025;
  return [x+dx*(t+0.06), z+dz*(t+0.06)];
}
const len = Math.hypot(a[0]-b[0],a[1]-b[1]);
export const forward: P2 = [(a[0]-b[0])/len,(a[1]-b[1])/len];
const westEnd = entrance(...ribbon[ribbon.length-1], ...forward);
export const shoulderDirection: P2 = [1,0.55]; // inferred crossfall toward Bolivia
const sideEnd = entrance(...ribbon[1], ...shoulderDirection);
const cover = [ribbon[1], ...ribbon.slice(2), westEnd, ...NORTH_ENTRANCE_RING.slice(2,4), sideEnd];
// Neighbours in the one-metre PlaneGeometry grid. All six incident
// triangles must lie beneath solid cover before lowering a shared vertex.
const neighbours = [[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]];
function covered(x: number, z: number) {
  return pointInPoly(x,z,cover) || pointInPoly(x,z,NORTH_ENTRANCE_RING);
}

const deck = restaurant.terrace.ring as P2[];
const deckEdge = [...deck, deck[0]];
const hall = centroid(restaurant.mainBuilding.ring as P2[]);
const slabY = siteY(hall.x,hall.z) + restaurant.mainBuilding.floorOffset + B0_OFFSET;
const rings = [
  deck,
  data.drivewayForecourt.ring as P2[],
  data.swRaisedLawn.ring as P2[],
  data.neLawnIsland.ring as P2[],
  ribbon,
].map(ring => ({ ring, rim: [...ring, ring[0]] }));
const [west, north, east, south] = bbox(rings.flatMap(({ ring }) => ring));

// Distance behind the public limit. Keep the visitor side at the existing
// terrain height, including the blend from Loira down to the X3 approach.
const limit = boundary.ring as P2[];
function setback(x: number, z: number) {
  return pointInPoly(x,z,limit) ? 0 : distToPolyline(x,z,limit);
}

export function apronY(x: number, z: number, original: number, terrainY: (x: number, z: number) => number) {
  // Retain the higher datum across the barrier. Ease back to the Base
  // forecourt behind it, a grid diagonal after the backing starts to fall.
  const blend = Math.min(1, Math.max(0, (setback(x,z) - 1.6) / 2.5));
  return blend === 1 ? original : original * blend + (terrainY(x,z) - B0_OFFSET) * (1 - blend);
}

export function gregorioFloor(x: number, z: number) {
  if (x >= westEnd[0]-guard && x <= sideEnd[0] && z >= ribbon[1][1] && z <= westEnd[1] &&
      pointInPoly(x,z,cover) && neighbours.every(([dx,dz]) => covered(x+dx,z+dz))) {
    return siteY(x,z) + B0_OFFSET;
  }
  if (x < west-guard || x > east+guard || z < north-guard || z > south+guard) return;
  if (!rings.some(({ ring, rim }) => pointInPoly(x,z,ring) || distToPolyline(x,z,rim) <= guard)) return;
  const distance = setback(x,z);
  if (!distance) return;
  // groundPatch subtracts 120 mm before its normal 35 mm visual offset.
  // Start flush with the fallback grade. Never lower a public vertex.
  const cap = B0_OFFSET + 0.27;
  const backing = siteY(x,z) + cap + (0.06 + 0.12 - cap) * Math.max(0, 1 - distance / 2.5);
  // The survey rises behind the terrace. A one-metre backing triangle
  // can protrude through the flat slab even with every foot on the deck.
  return pointInPoly(x,z,deck) || distToPolyline(x,z,deckEdge) <= guard ? Math.min(slabY,backing) : backing;
}
