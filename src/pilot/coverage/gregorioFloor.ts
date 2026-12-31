import boundary from "../../../data/walkable_boundary.json";
import data from "../../../data/gregorio_surroundings.json";
import { siteY } from "../../terrain";
import { polylineRibbon } from "../../mesh-kit";
import { B0_OFFSET } from "../areas/X3/plan";
import { bbox, distToPolyline, pointInPoly, type P2 } from "../util/geom";

// The coarse aerial follows the fallback camera. Cap its triangles only
// under the mounted Gregorio surfaces, never changing the walking grade.
const guard = Math.SQRT2;
const rings = [
  data.drivewayForecourt.ring as P2[],
  data.swRaisedLawn.ring as P2[],
  data.neLawnIsland.ring as P2[],
  polylineRibbon(data.calleDeLaLuz.points as P2[], data.calleDeLaLuz.width),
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
  if (x < west-guard || x > east+guard || z < north-guard || z > south+guard) return;
  if (!rings.some(({ ring, rim }) => pointInPoly(x,z,ring) || distToPolyline(x,z,rim) <= guard)) return;
  const distance = setback(x,z);
  if (!distance) return;
  // groundPatch subtracts 120 mm before its normal 35 mm visual offset.
  // Start flush with the fallback grade. Never lower a public vertex.
  const cap = B0_OFFSET + 0.27;
  return siteY(x,z) + cap + (0.06 + 0.12 - cap) * Math.max(0, 1 - distance / 2.5);
}
