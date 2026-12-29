import type { MeshBuilder } from "../util/mesh";
import { frameFrom, toWorld } from "../util/geom";
import { BAY_DEPTH, BAY_WIDTH, ELENA_SIDES, LANES, WALK, WALK_CEIL, WALK_HW, rectRing } from "./site";

/**
 * Close the voids between the registry cutouts and the hall shell.
 * All dimensions are provisional returns on existing walls. No change to
 * the stair, ramp, landing, door or shutter opening.
 */
export function addElenaRepairs(B: { painted: MeshBuilder; stucco: MeshBuilder }): void {
  // The registry walls start 300 mm behind the hall finish. The bay
  // buffers in clipBuffers() cut 40 mm beyond each jamb, through both
  // floors, although the recess only belongs to the lower storey.
  const shell = WALK_HW + .30;
  const rear = WALK_HW + BAY_DEPTH + .12;
  const half = BAY_WIDTH / 2 + .04;
  for (const { side, bays } of ELENA_SIDES) {
    const close = (mb: MeshBuilder, a0: number, a1: number, inner: number, outer: number,
                   bottom: number, top: number) => {
      const [x, z] = toWorld(WALK, (a0+a1)/2, side*(inner+outer)/2);
      mb.obox(x, z, WALK.ax, WALK.az, a1-a0, outer-inner, bottom, top);
      // obox omits the bottom. Seal projections seen from the lane below.
      if (bottom > 0) mb.horizontal(rectRing(WALK, a0, a1, side*inner, side*outer), bottom, false);
    };
    for (const mid of bays) {
      // Carry the wall from the plaster vault to the neighbouring roof
      // cavity. Keep a few millimetres of overlap behind the cut edges.
      close(B.stucco, mid-half-.005, mid+half+.005, shell-.005, rear+.005, WALK_CEIL-.005, 5.80);
      close(B.stucco, mid-half-.005, mid+half+.005, rear-.06, rear+.005, 0, WALK_CEIL);
    }

    // IMG_2456 and 2689 show continuous limewash around the lane portal.
    // Join the existing 300 mm pier return to the staggered mass faces,
    // which start 0.72–0.96 m back. Stay behind the pier and its arch.
    close(B.stucco, .003, 1.02, shell-.005, WALK_HW+1.005, WALK_CEIL-.005, 5.76);
    // White pier foot and stepped cap as seen from the ramp (IMG_2689).
    close(B.painted, -.32, .035, WALK_HW-.115, shell+.018, 0, .74);
    close(B.painted, -.33, .048, WALK_HW-.126, shell+.028, .74, .776);
  }

  // IMG_3173, with the reverse in IMG_2517. Return the stair-side
  // planter into the pier foot above. The generated kerb starts at
  // station 23.70 and ends at offset .87. Its short return is estimated
  // to match the 120 mm kerb and tuck inside the pier at offset 1.10.
  const [a,b] = LANES.find(l => l.id === "elena-north")!.pts;
  const lane = frameFrom(a,[b[0]-a[0],b[1]-a[1]]);
  const [x,z] = toWorld(lane,23.70+.06,(.87+1.12)/2);
  B.painted.obox(x,z,lane.ax,lane.az,.12,1.12-.87,0,.20);
}
