import type { MeshBuilder } from "../util/mesh";
import { toWorld } from "../util/geom";
import { BAY_DEPTH, BAY_WIDTH, ELENA_SIDES, WALK, WALK_CEIL, WALK_HW, rectRing } from "./site";

// IMG_2203, 2538 and 2456 show plaster between the east crown and
// ceiling. Provisional 120 mm web. Scale the opening and lining together
// above their existing spring, keeping the walking width unchanged.
export const ELENA_EAST_RISE_SCALE = (WALK_CEIL - .12 - 1.72) / (WALK_HW - .05);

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
    // IMG_2974 and 2456. A higher lime foot and one thin, stepped
    // impost turn the north pier. Both offsets and heights provisional.
    if (side > 0) {
      // Profile rings in WALK coordinates. The shallow jog follows
      // the outside arris. Keep the opening and the existing sill clear.
      const cast = (a:number,b:number,c:number,d:number, profile:[number,number][]) => {
        const ring = (e:number) => [
          toWorld(WALK,a-e,c-e),toWorld(WALK,b+e,c-e),
          toWorld(WALK,b+e,d+e),toWorld(WALK,a-.012-e,d+e),
          toWorld(WALK,a-.012-e,1.622),toWorld(WALK,a-e,1.622),
        ];
        let [lo,out] = profile[0];
        let base = ring(out);
        if (lo>0) B.painted.horizontal(base,lo,false);
        for (const [hi,offset] of profile.slice(1)) {
          const next = ring(offset);
          for (let i=0;i<base.length;i++) {
            const j=(i+1)%base.length;
            const [x,z]=base[i], [u,v]=base[j], [s,t]=next[j], [p,q]=next[i];
            B.painted.quad([u,lo,v],[x,lo,z],[p,hi,q],[s,hi,t]);
          }
          lo=hi;
          base=next;
        }
        B.painted.horizontal(base,lo);
      };
      cast(-.309,.035,WALK_HW-.115,shell+.018,
        [[0,0],[.89,0],[.898,.008],[.918,.008],[.936,-.007]]);
      cast(-.321,.025,WALK_HW-.086,shell+.011,
        [[1.681,0],[1.689,0],[1.697,.011],[1.728,.011],[1.734,.005]]);
      // IMG_2974, 2456. The stepped lime return continues from the foot
      // around the lamp-side spring. Provisional 20 mm lining, inside
      // atWalkPier at eye level. Bury the feathered end in the arch wall.
      type Point = [number,number,number];
      const section = (k:number): Point[] => {
        // Match archWall's 56 chords over the half ellipse.
        const angle = Math.max(0,k)*Math.PI/56;
        const fade = Math.max(0,k-6)/10;
        const front = -.308 + .033*fade;
        const rear = .018 - .033*fade;
        const inner = WALK_HW-.070 + .033*fade;
        const edge = WALK_HW+.076;
        return [[front,inner],[rear,inner],[rear,edge],[front-.019,edge],
                [front-.019,1.648],[front,1.648]].map(([a,r]):Point => {
          const [x,z] = toWorld(WALK,a,r*Math.cos(angle));
          return [x,k<0 ? .910 : 1.72+r*ELENA_EAST_RISE_SCALE*Math.sin(angle),z];
        });
      };
      let last = section(-1);
      const cap = (ring:Point[], bottom:boolean) => {
        const [a,b,c,d,e,f] = ring;
        if (bottom) {
          B.painted.quad(a,b,c,f);
          B.painted.quad(f,c,d,e);
        } else {
          B.painted.quad(f,c,b,a);
          B.painted.quad(e,d,c,f);
        }
      };
      cap(last,true);
      for (let k=0;k<=16;k++) {
        const ring = section(k);
        for (let i=0;i<ring.length;i++) {
          const j=(i+1)%ring.length;
          B.painted.quad(last[j],last[i],ring[i],ring[j]);
        }
        last = ring;
      }
      cap(last,false);
      continue;
    }
    // White pier foot and stepped cap as seen from the ramp (IMG_2689).
    close(B.painted, -.32, .035, WALK_HW-.115, shell+.018, 0, .74);
    close(B.painted, -.33, .048, WALK_HW-.126, shell+.028, .74, .776);
  }
}
