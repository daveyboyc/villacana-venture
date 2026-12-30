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

export function gregorioFloor(x: number, z: number) {
  if (x < west-guard || x > east+guard || z < north-guard || z > south+guard) return;
  if (rings.some(({ ring, rim }) => pointInPoly(x,z,ring) || distToPolyline(x,z,rim) <= guard))
    return siteY(x,z) + B0_OFFSET + data.roadClearance;
}
