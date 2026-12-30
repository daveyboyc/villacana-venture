import { poolAccess } from "../../../pool-levels";
import { bbox, distToSeg } from "../../util/geom";

export const flight = poolAccess.find(a => a.id === "main-pool-ramp")!;
const [x0,z0,x1,z1] = bbox(flight.points);

// A coarse background triangle can bridge from an upper tread to the
// lower deck. Keep both sheets behind the actual flight and cheek walls.
export function underFlight(x: number, z: number, margin: number) {
  const r = flight.width/2 + margin;
  return x >= x0-r && z >= z0-r && x <= x1+r && z <= z1+r &&
    flight.points.some((p,i) => i > 0 && distToSeg(x,z,...flight.points[i-1],...p) <= r);
}
