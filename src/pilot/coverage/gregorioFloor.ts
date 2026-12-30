import data from "../../../data/gregorio_surroundings.json";
import { siteY } from "../../terrain";
import { polylineRibbon } from "../../mesh-kit";
import { B0_OFFSET } from "../areas/X3/plan";
import { bbox, distToSeg, distToPolyline, pointInPoly, type P2 } from "../util/geom";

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

// Luz is 27 cm above the survey in Base but X3 paving follows the survey.
// Blend to the existing X3 datum over the unkerbed end only, before the
// first yellow block and well clear of the barrier. No change to Loira.
const [a,b] = data.calleDeLaLuz.points;
const dx = b[0]-a[0], dz = b[1]-a[1];
export function luzTie(x: number, z: number) {
  const along = ((x-a[0])*dx + (z-a[1])*dz) / Math.hypot(dx,dz);
  return 0.27 * Math.max(0, 1 - Math.abs(along) / 2.5);
}

const [left, right] = data.drivewayForecourt.ring as P2[];
export function gregorioFloor(x: number, z: number) {
  if (x < west-guard || x > east+guard || z < north-guard || z > south+guard) return;
  if (!rings.some(({ ring, rim }) => pointInPoly(x,z,ring) || distToPolyline(x,z,rim) <= guard)) return;
  // The backing normally sits 155 mm below a floor. Bring it to within
  // 30 mm at the driveway mouth instead of exposing a step across the setts.
  const mouth = distToSeg(x,z,...left,...right);
  const apron = 0.125 * Math.max(0, Math.min(1, 2 - mouth / guard));
  const luz = distToPolyline(x,z,data.calleDeLaLuz.points as P2[]) <= data.calleDeLaLuz.width/2 + guard;
  return siteY(x,z) + B0_OFFSET + data.roadClearance + apron - (luz ? luzTie(x,z) : 0);
}
