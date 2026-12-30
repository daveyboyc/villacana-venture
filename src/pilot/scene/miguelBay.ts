import type { Builders, EdgeInfo } from "./architecture";
import { MIGUEL, MIGUEL_HW, RAMP, RISE } from "./site";
import type { Box6 } from "./tunnel";
import { lane, point, station } from "../areas/W1/plan";
import { cervantes } from "../render/materials/paving";
import { toLocal, toWorld, type P2 } from "../util/geom";
import type { MeshBuilder } from "../util/mesh";
import polygonClipping from "polygon-clipping";

// IMG_3094. The palm and three covers identify the first exterior bay
// beyond the arch. These are clipped endpoints, not registry coordinates.
export function miguelBay(e: EdgeInfo, bay: number) {
  return bay === 0 && e.kind === "lane" &&
    Math.hypot(e.p[0]+168.741,e.p[1]-69.004) < .01 &&
    Math.hypot(e.q[0]+161.778,e.q[1]-64.853) < .01;
}

// Estimated from the adjacent W1 grilles. The return lands against the
// far end of the projecting foot, leaving paving across the whole window.
export const bedEnd = 31.10;
export function barredWindow(B: Builders, e: EdgeInfo, box: Box6, mid: number) {
  const sill = RISE+.53, head = RISE+2.26, half = .59;
  const band = (m: MeshBuilder, w: number, depth: number, y: number, top: number) => {
    box(m, mid-w, mid+w, 0, depth, y, top);
    // obox omits its bottom. Close the projecting lips from below.
    if (y > RISE) {
      const at = (u: number, d: number): P2 =>
        [e.p[0]+e.d[0]*(mid+u)+e.n[0]*d, e.p[1]+e.d[1]*(mid+u)+e.n[1]*d];
      m.horizontal([at(-w,0),at(w,0),at(w,depth),at(-w,depth)],y,false);
    }
  };
  band(B.painted,.78,.29,0,RISE+.095);
  band(B.painted,.745,.22,RISE+.095,sill-.105);
  band(B.painted,.765,.265,sill-.105,sill-.055);
  band(B.terra,.775,.32,sill-.055,sill);
  box(B.glass,mid-half,mid+half,-.01,.01,sill,head);
  box(B.timberDark,mid-.018,mid+.018,.01,.04,sill,head);
  box(B.timberDark,mid-half,mid+half,.01,.035,head-.48,head-.446);
  for (const side of [-1,1]) {
    const u = mid+side*half;
    box(B.painted,u,u+side*.135,0,.155,sill,head);
    box(B.painted,u+side*.135,u+side*.16,0,.115,sill,head);
  }
  band(B.painted,.75,.27,head,head+.065);
  band(B.painted,.805,.31,head+.065,head+.115);
  band(B.painted,.835,.335,head+.115,head+.16);

  // The projecting cage seats on the tile and returns into both jambs.
  const width = .65;
  for (let i=-7;i<=7;i++) {
    const u = mid+width*i/7;
    box(B.ironG,u-.009,u+.009,.223,.241,sill,head);
  }
  for (const y of [sill+.055,sill+.54,head-.54,head-.055]) {
    box(B.ironG,mid-width,mid+width,.216,.25,y-.012,y+.012);
    for (const side of [-1,1]) {
      const u = mid+side*width;
      box(B.ironG,u-.011,u+.011,.145,.248,y-.011,y+.011);
    }
  }
}

// The raised lane stops at RAMP -1.12. Fit the apron to that exact
// edge and to the oblique passage, including the triangle by the pier.
export function miguelApron(B: Builders, mortar: MeshBuilder) {
  const verge = (s: number) => {
    const across = toLocal(RAMP,...point(s,0))[1];
    return (-1.12-across)/(RAMP.cx*lane.cx+RAMP.cz*lane.cz);
  };
  const side = (a: number) => toWorld(MIGUEL,a,-MIGUEL_HW);
  const across = (a: number) => toLocal(RAMP,...side(a))[1];
  const meet = (-1.12-across(0))/(across(1)-across(0));
  const start = station(...side(meet));
  const end = bedEnd-.05;
  const outline: P2[] = [start,[end,verge(end)],[end,1.91],[29,1.916],station(...side(1.15))];
  mortar.horizontal(outline.map(([s,o])=>point(s,o)),RISE);

  // Continue the W1 square courses up to the sill. Cut the rows of
  // clay to the apron and leave the recessed mortar visible between them.
  const pitch = cervantes.lane.pitch, joint = .006;
  const origin = cervantes.crossing;
  const first = Math.floor((outline[3][0]-origin)/pitch);
  for (let i=first; origin+i*pitch<end; i++) {
    const x = origin+i*pitch;
    for (let j=3;j<=5;j++) {
      const z = j*pitch;
      const tile: P2[] = [[x+joint,z+joint],[x+pitch-joint,z+joint],
        [x+pitch-joint,z+pitch-joint],[x+joint,z+pitch-joint]];
      for (const [ring] of polygonClipping.intersection([outline],[tile])) {
        B.eaveClay.horizontal(ring.slice(0,-1).map(([s,o])=>point(s,o)),RISE+.002);
      }
    }
  }
}
