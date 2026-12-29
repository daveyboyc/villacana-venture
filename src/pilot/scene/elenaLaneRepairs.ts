import fittings from "../../../data/elena_portal_fittings.json";
import * as THREE from "three";
import { pilotMaterial } from "../render/materials/common";
import { LANES, rectRing, WALK, WALK_HW } from "./site";
import type { Mats } from "./materials";
import { mulberry32 } from "../util/rng";
import north from "../../../data/elena_north.json";
import { frameFrom, toLocal, toWorld, type Frame, type P2 } from "../util/geom";
import { MeshBuilder, type V3 } from "../util/mesh";
import type { Builders } from "./architecture";

const { grilleStation, lantern, shoulderStations } = fittings;
// IMG_2974/2806. The first cage is directly behind the wall light.
// Here the pilot's gate return is at lane offset ~1.62, in front of
// the registry wall. Keep the shutter in front of that return and
// leave soil between the sill and trough lip. Projection estimated.
const gateShift = -.36;
const grilleBays = [
  { centre: shoulderStations[0], shift: gateShift },
  { centre: shoulderStations[1], shift: 0 },
  { centre: grilleStation, shift: 0 }
];

// IMG_2201 and 2974. The troughs are on the west side only. The
// plaster returns and lane centreline use slightly different axes.
export const gateTroughs = [1.3, 2.2, 4.7, 5.6, 6.5, 7.4] as const;

// IMG_2974 shows both gates open towards the lawn. The east leaf is
// slightly further back against the vine. Estimated angles about the
// existing hinge pins. Share the exact segment with the clearance test.
export function gateLeaf(side:number) {
  const angle=(side<0 ? 29 : 21)*Math.PI/180;
  const hingeA=-.165, hingeC=side*(north.gateway.opening[1]-.022);
  const da=Math.cos(angle), dc=-side*Math.sin(angle);
  return {a:hingeA-.75*da,c:hingeC-.75*dc,da,dc};
}

/** Clearance from open leaves and west troughs in GATE metres. */
export function atGateFrontage(a: number, c: number): boolean {
  if (a < -1.116 || a > 8.96 || c < -1.56 || c > 1.57) return false;
  const touches = (a0: number, a1: number, c0: number, c1: number) => {
    const da = Math.max(a0-a, 0, a-a1);
    const dc = Math.max(c0-c, 0, c-c1);
    return da*da + dc*dc < .20*.20;
  };
  if (a < -.1) {
    const {a:x,c:z,da,dc}=gateLeaf(c<0?-1:1);
    const along=Math.max(0,Math.min(.75,(a-x)*da+(c-z)*dc));
    return Math.hypot(a-x-along*da,c-z-along*dc)<.216;
  }
  // The registered east wall follows the lane, not the angled gate.
  // Its positions and the NP1 planter stay on their existing guards.
  if (c < 0) return false;
  for (const t of gateTroughs)
    if (touches(t-.4,t+.4,.79,1.36)) return true;
  return false;
}

// IMG_2967, 2800 and 2197. North from the crossing along Elena, west
// along Cervantes. The lane centrelines differ from square by 0.58°.
const crossing = frameFrom(north.lane.to as P2,
  [north.lane.to[0]-north.lane.from[0],north.lane.to[1]-north.lane.from[1]]);
const skew = .0101;
const rim = .742;
const cornerPoint = (n: number,w: number): P2 => toWorld(crossing,-n+skew*w,w);

/** Trim the two north corners and the south bed from the 3.2 m apron.
 * The lane walk limits are 0.70 m on either side of each centreline. */
export function atElenaCornerBed(x: number,z: number): boolean {
  if (Math.abs(x-crossing.ox)>2.1 || Math.abs(z-crossing.oz)>2.1) return false;
  const [s,w] = toLocal(crossing,x,z);
  const n = -s+skew*w;
  if (Math.abs(w)>=1.43 || Math.abs(n)>=1.43) return false;
  return n<-.705 || (n>.705 && Math.abs(w)>.705);
}

function addCornerBeds(B: Pick<Builders,"painted"|"coir">): void {
  // Extrude a single non-overlapping outline through each bend. Wrap
  // the pilot's existing 0.75–0.87 m kerbs rather than laying a face
  // on them. The resulting 0.144 m thickness is provisional.
  const solid = (m: MeshBuilder, side: number, height: number, outline: P2[]) => {
    const ring = outline.map(([n,w]) => cornerPoint(n,side*w));
    if (side<0) ring.reverse();
    m.horizontal(ring,height);
    for (let i=0;i<ring.length;i++) {
      const [x,z]=ring[i], [u,v]=ring[(i+1)%ring.length];
      m.quad([x,-.012,z],[u,-.012,v],[u,height,v],[x,height,z]);
    }
  };
  // Fan bed dimensions from elena_north_corner and cervantes_lane_edges.
  // On the tree side only complete the low return between the kerb ends.
  for (const side of [1,-1]) {
    const fan=side>0, n=fan ? 5.91 : 1.67, w=fan ? 7.34 : 1.81;
    const a=rim, b=.886, soil=b-.006;
    solid(B.painted,side,fan ? .50 : .208,[[a,a],[n,a],[n,b],[b,b],[b,w],[a,w]]);
    if (fan) {
      solid(B.coir,side,.385,[[soil,soil],[n,soil],[n,2.09],[1.93,2.09],[1.93,w],[soil,w]]);
    } else {
      solid(B.coir,side,.138,[[soil,soil],[n,soil],[n,w],[soil,w]]);
    }
  }
}

// IMG_2197 looking east, IMG_2799 looking west. The north lane ends
// at a planted frontage. Elena south branches about 10 m farther west.
// Provisional profile matched to the existing ends on segment 1.
function addOppositeFrontage(B: Pick<Builders,"stucco"|"painted"|"coir">): void {
  const [,a,b] = LANES.find(l => l.id==="cervantes")!.pts;
  const f = frameFrom(a,[b[0]-a[0],b[1]-a[1]]);
  // Westward metres from a. Each span butts against the two existing
  // end faces, without duplicating them or placing a cap over a cap.
  const join = (m: MeshBuilder, start: number, end: number, front: number,
    back: number, low: number, high: number) => {
    const [p,q,r,s] = rectRing(f,start,end,-back,-front);
    const at = ([x,z]: P2,y: number): V3 => [x,y,z];
    m.quad(at(s,low),at(r,low),at(r,high),at(s,high));
    m.quad(at(q,low),at(p,low),at(p,high),at(q,high));
    m.horizontal([p,q,r,s],high);
  };
  // The generated coping extends 10 mm past each wall end. Turn its
  // overhanging edges underneath while keeping the ledges at 1.91 m.
  join(B.stucco,.90,6,1.90,2.16,-.02,1.85);
  join(B.painted,.91,5.99,1.87,2.19,1.85,1.91);
  underside(B.painted,f,1.85,.91,5.99,-1.90,-1.87);
  underside(B.painted,f,1.85,.91,5.99,-2.19,-2.16);
  join(B.painted,.90,6,1.93,2.13,1.91,1.97);
  join(B.painted,1.80,5.10,.75,.87,0,.20);
  // Tuck the soil under both neighbouring shrubs and into the kerb.
  const [x,z] = toWorld(f,3.45,-1.385);
  B.coir.obox(x,z,f.ax,f.az,4.55,1.045,-.01,.138);
}

// IMG_2967. A flush red slotted casting set in a grey aggregate band.
// Provisional 0.16 m grate and 30 mm pitch. The dark seat remains
// visible down each slot. All geometry is below 7 mm above grade.
function addCornerDrain(group: THREE.Group): void {
  const metal = new MeshBuilder();
  const strip = (a: number,b: number,c: number,d: number,low: number,high: number) => {
    const [x,z] = toWorld(crossing,-(a+b)/2,(c+d)/2);
    metal.obox(x,z,crossing.ax,crossing.az,b-a,d-c,low,high);
  };
  metal.seed=-1;
  strip(.768,1.205,-rim,rim,-.006,.0015);
  metal.seed=0;
  strip(.9,1.06,-rim,rim,.0015,.003);
  metal.seed=1;
  strip(.9,.914,-rim,rim,.003,.006);
  strip(1.046,1.06,-rim,rim,.003,.006);
  for (let i=0;i<=49;i++) {
    const w=(i-24.5)*.03;
    strip(.914,1.046,Math.max(-rim,w-.008),Math.min(rim,w+.008),.003,.006);
  }
  const finish = pilotMaterial({
    key: "elena-corner-drain",
    surface: /* glsl */ `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float grit = vnoise2(wp.xz*170.);
  if (vPSeed < -.5) {
    s.albedo = vec3(.39,.36,.32)*(.56+.81*grit);
    s.height = grit*.001;
  } else if (vPSeed < .5) {
    s.albedo = vec3(.016,.009,.007);
    s.ao = .34;
  } else {
    s.albedo = vec3(.31,.046,.052)*(.76+.42*grit);
    s.rough = .57+.17*grit;
    s.metal = .09;
  }
  return s;
}`
  });
  const grate=new THREE.Mesh(metal.build(),finish);
  grate.name="elena-corner-drain";
  grate.receiveShadow=true;
  group.add(grate);
}

// obox has an open base. Close only the visible projection, leaving
// the supporting wall's top alone at shared heights.
function underside(m: MeshBuilder, f: Frame, y: number, a: number, b: number, c: number, d: number) {
  m.horizontal(rectRing(f,a,b,c,d),y,false);
}

function masonry(f: Frame) {
  const box = (m: MeshBuilder, a: number, b: number, c: number, d: number, low: number, high: number) => {
    const [x,z] = toWorld(f, (a+b)/2, (c+d)/2);
    m.obox(x,z,f.ax,f.az,b-a,d-c,low,high);
  };

  // Split the overhang into disjoint strips around its rectangular seat.
  type Footprint = [number, number, number, number];
  const cap = (m: MeshBuilder, low: number, high: number,
    [a,b,c,d]: Footprint, [u,v,w,r]: Footprint) => {
    box(m,a,b,c,d,low,high);
    if (a<u) underside(m,f,low,a,u,c,d);
    if (v<b) underside(m,f,low,v,b,c,d);
    if (c<w) underside(m,f,low,u,v,c,w);
    if (r<d) underside(m,f,low,u,v,r,d);
  };

  return { box, cap };
}

/**
 * Provisional returns between existing wall ends, measured in the pilot
 * from the pool end of Elena. Stations increase toward Cervantes, positive
 * offsets are west. Only the wall junctions are inferred. No public opening
 * is closed. Refit these positions if the traced garden wall replaces the
 * current lane generator (its east face is about 1.35 m nearer the path).
 */
export function addElenaLaneRepairs(B: LaneBuilders): void {
  const { from, to } = north.lane;
  const f = frameFrom(from as P2, [to[0] - from[0], to[1] - from[1]]);
  const { box, cap } = masonry(f);

  // IMG_2200/2201, 2363 and 2974. The east gateway wing ends at offset
  // -1.00, the garden wall starts at -2.00. Retain the photographed dark
  // shutter and grille facing down the lane. Window size comes from the
  // trace, fitted to the shorter space between the built wall ends.
  box(B.stucco,19.46,19.68,-2.15,-.935,-.02,1.89);
  cap(B.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);
  const { sill, height, width } = north.gardenWindow;
  const left = -1.50-width/2, right = -1.50+width/2;
  const head = sill+height;
  box(B.timberDark,19.675,19.715,left,right,sill,head);
  for (let i=0; i<24; i++) {
    const y = sill + i*height/24;
    box(B.timberDark,19.713,19.73,left+.025,right-.025,y,y+height/24-.007);
    if (i>0) underside(B.timberDark,f,y,19.715,19.73,left+.025,right-.025);
  }
  box(B.painted,19.66,19.84,left-.045,right+.045,sill-.075,sill-.021);
  underside(B.painted,f,sill-.075,19.68,19.84,left-.045,right+.045);
  cap(B.terra,sill-.021,sill+.005,[19.66,19.855,left-.053,right+.053],
    [19.66,19.84,left-.045,right+.045]);
  for (let k=0;k<=6;k++) {
    const c = left + .02 + k*(width-.04)/6;
    box(B.ironG,19.782,19.802,c-.009,c+.009,sill,head);
  }
  for (const y of [sill+.05,head-.055]) {
    box(B.ironG,19.798,19.822,left,right,y,y+.023);
    for (const c of [left+.02,right-.02]) box(B.ironG,19.672,19.8,c-.012,c+.012,y,y+.023);
  }

  // IMG_2974, left of the lane as it leaves the arch. A generated
  // kerb at 19.50–20.10 ended in mid-bed, 0.89 m short of the final
  // planter. Angle the infill back to that planter and return the other
  // end into the portal plinth. The exact taper is provisional.
  const start = toWorld(f,18.55,1.16), end = toWorld(f,19.55,.819);
  const run = end[0]-start[0], rise = end[1]-start[1];
  const span = Math.hypot(run,rise);
  B.painted.obox((start[0]+end[0])/2,(start[1]+end[1])/2,run/span,rise/span,span,.119,0,.202);
  box(B.painted,19.985,20.099,.826,1.11,0,.201);

  // IMG_2974. Turn the impost moulding around the pier and mount
  // a tapered black carriage lamp over the bed. Size, attachment and
  // frosted daylight finish are provisional. No additional light source.
  // Keep both pilasters square to the arch. The existing face band
  // projects to -0.36. The fillets return along the sides of the pier.
  for (const side of [-1,1]) {
    const centre = side*(WALK_HW+.125);
    const moulding = (a:number,b:number,r:number,y:number,top:number) => {
      const [x,z] = toWorld(WALK,(a+b)/2,centre);
      B.painted.obox(x,z,WALK.ax,WALK.az,b-a,2*r,y,top);
      underside(B.painted,WALK,y,a,b,centre-r,centre+r);
    };
    moulding(-.325,-.29,.153,.776,1.633);
    moulding(-.339,.014,.182,1.633,1.67);
    moulding(-.357,.043,.201,1.67,1.75);
    moulding(-.367,.049,.206,1.75,1.768);
  }

  const { station, offset } = lantern;
  // The fixture sits beyond the end of the pier. Wrap the anchoring
  // strap round to the masonry and carry the lamp on a scrolled arm.
  const iron = (a:number,b:number,c:number,d:number,y:number,top:number) => {
    box(B.ironB,a,b,c,d,y,top);
    underside(B.ironB,f,y,a,b,c,d);
  };
  iron(station-.044,station+.044,1.333,1.373,1.816,2.112);
  for (const h of [1.86,2.046]) iron(station-.018,20.076,1.35,1.389,h,h+.032);
  iron(station-.016,station+.016,offset-.016,1.35,1.971,2.001);
  iron(station-.021,station+.021,offset-.021,offset+.021,1.95,2.04);
  // A curled strip of flat iron in the plane of the bracket.
  const scroll = (i:number,j:number):V3 => {
    const t=i/28, a=t*Math.PI*1.7;
    const r=.128-.105*t+(j<2?.009:-.009);
    const [x,z]=toWorld(f,station+(j===0||j===3?.011:-.011),1.208+r*Math.cos(a));
    return [x,1.93-r*Math.sin(a),z];
  };
  for (let i=0;i<28;i++) for (let j=0;j<4;j++) {
    const k=(j+1)%4;
    B.ironB.quad(scroll(i,j),scroll(i,k),scroll(i+1,k),scroll(i+1,j));
  }
  B.ironB.quad(scroll(28,0),scroll(28,1),scroll(28,2),scroll(28,3));
  const lamp = (half:number,y:number,top:number) =>
    iron(station-half,station+half,offset-half,offset+half,y,top);
  lamp(.047,2.021,2.04);
  lamp(.081,2.04,2.066);
  lamp(.129,2.292,2.316);
  lamp(.032,2.36,2.381);
  lamp(.015,2.381,2.431);
  const shade = (m: MeshBuilder, y: number, r: number, h: number, R: number, trim: number) => {
    const corner = (i: number, radius: number, height: number, inset=0): V3 => {
      const u = i%4 < 2 ? 1 : -1, v = (i+1)%4 < 2 ? 1 : -1;
      const [x,z] = toWorld(f,station+u*radius-v*inset,offset+v*radius+u*inset);
      return [x,height,z];
    };
    for (let j=0;j<4;j++) {
      m.quad(corner(j,r,y),corner(j+1,r,y),corner(j+1,R,h),corner(j,R,h));
      if (trim) {
        for (const k of [j,j+1]) {
          const inset = k === j ? trim : -trim;
          const a=corner(k,r+.002,y), b=corner(k,r+.002,y,inset);
          const c=corner(k,R+.002,h,inset), d=corner(k,R+.002,h);
          if (inset>0) B.ironB.quad(a,b,c,d);
          else B.ironB.quad(b,a,d,c);
        }
      }
    }
  };
  shade(B.ceramic,2.065,.072,2.294,.112,.012);
  shade(B.ironB,2.315,.121,2.369,.03,0);
  shade(B.ironB,2.384,.014,2.404,.027,0);
  shade(B.ironB,2.404,.027,2.428,.012,0);
  // Soil behind the new kerb follows the same taper as the planting.
  B.coir.obox((start[0]+end[0])/2+.15*f.cx,(start[1]+end[1])/2+.15*f.cz,
    run/span,rise/span,span,.18,0,.174);
  box(B.coir,19.51,19.994,.864,1.34,0,.175);

  // IMG_2363. Stitch the 0.10 m sliver at the west gateway jamb into
  // the house. Stay on the private side of the existing wing.
  box(B.stucco,10.655,10.855,2.38,2.58,-.02,2.01);
  cap(B.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);

  for (const {centre,shift} of grilleBays) {
    const [ox,oz] = toWorld(f,0,shift);
    addGrille(B,{...f,ox,oz},centre,shift ? 2.24 : 2.04);
  }

  addCornerBeds(B);
  addOppositeFrontage(B);

  // IMG_2455 and 2800. Narrow return from the generated low wall into
  // the taller plaque wall. Their ends are 40 mm apart longitudinally.
  box(B.stucco,32.965,33.115,2.045,2.335,-.02,1.84);
  box(B.painted,32.96,33.13,2.025,2.35,1.84,1.945);

  // IMG_2540. Return the white wall around the garden corner behind
  // the planting. Join the two perpendicular runs, including their coping.
  box(B.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845);
  box(B.painted,36.53,37.065,-2.71,-2.04,1.845,1.965);
  // The segmented Cervantes wall has a second 1 cm slit at its kink.
  box(B.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855);
  box(B.painted,36.84,37.18,-3.56,-3.445,1.855,1.975);
}

type LaneBuilders = Pick<Builders,"stucco"|"painted"|"timberDark"|"ironG"|"terra"|"ironB"|"ceramic"|"coir">;

function addGrille(B: LaneBuilders, f: Frame, centre: number, seat: number): void {
  // H7, IMG_2461 and 2201. The camera ray meets the blank west
  // frontage at station 28.99, offset 2.00. The rendered lane wall
  // stands forward of the house here. Return the surround to the house
  // above its coping and keep the adjacent bay beyond 30.2 separate.
  // All dimensions and this station are provisional photographic fits.
  const { box, cap } = masonry(f);
  const bay = (m: MeshBuilder, a: number, b: number, front: number, back: number, y: number, top: number) =>
    box(m, centre+a, centre+b, front, back, y, top);
  bay(B.stucco,-.565,.565,1.925,2.415,1.81,2.565);
  bay(B.painted,-.565,.565,1.925,seat,.34,1.82);
  bay(B.painted,-.63,.63,1.57,2.02,.055,.37);
  underside(B.painted,f,.055,centre-.63,centre+.63,1.57,2.02);
  cap(B.terra,.37,.405,[centre-.657,centre+.657,1.546,2.02],[centre-.63,centre+.63,1.57,2.02]);
  bay(B.terra,-.475,.475,1.805,1.95,1.365,1.404);
  underside(B.terra,f,1.365,centre-.475,centre+.475,1.805,1.925);
  underside(B.stucco,f,1.81,centre-.565,centre+.565,seat,2.415);
  // IMG_2971. Stepped plaster throat under the projecting cornice.
  cap(B.painted,2.436,2.485,[centre-.578,centre+.578,1.851,2.395],[centre-.565,centre+.565,1.925,2.395]);
  cap(B.painted,2.485,2.585,[centre-.60,centre+.60,1.79,2.41],[centre-.578,centre+.578,1.851,2.395]);
  for (const y of [.46,1.14,1.98,2.39]) {
    bay(B.ironG,-.557,.557,1.606,1.629,y,y+.018);
    for (const s of [-.548,.548]) bay(B.ironG,s-.01,s+.01,1.615,1.932,y,y+.018);
  }
  // A square wrought bar makes two turns above and below its forged
  // eye. The eye and bars share the existing green iron batch.
  const point = (u: number, c: number, y: number): V3 => {
    const [x,z] = toWorld(f,centre+u,c);
    return [x,y,z];
  };
  for (let k=0;k<11;k++) {
    const u=(k-5)*.109;
    const eye = k%2===1;
    const bar = (base:number, top:number) => {
      const steps = eye ? 20 : 1;
      const corner = (i:number,j:number) => {
        const a = Math.PI*(4*i/steps+j/2+.25);
        return point(u+.013*Math.cos(a),1.608+.013*Math.sin(a),base+(top-base)*i/steps);
      };
      for (let i=0;i<steps;i++) for (let j=0;j<4;j++)
        B.ironG.quad(corner(i,j),corner(i+1,j),corner(i+1,j+1),corner(i,j+1));
    };
    if (!eye) { bar(.40,2.409); continue; }
    bar(.40,1.526);
    bar(1.654,2.409);
    const loop = (i:number,r:number,c:number) => {
      const a = Math.PI*i/8;
      return point(u+(.045+r)*Math.cos(a),c,1.59+(.069+r)*Math.sin(a));
    };
    for (let i=0;i<16;i++) {
      for (const face of [1.598,1.618]) {
        const a=face===1.618?i:i+1,b=2*i+1-a;
        B.ironG.quad(loop(a,.008,face),loop(b,.008,face),loop(b,-.008,face),loop(a,-.008,face));
      }
      for (const r of [-.008,.008]) {
        const a=r<0?i:i+1,b=2*i+1-a;
        B.ironG.quad(loop(a,r,1.618),loop(b,r,1.618),loop(b,r,1.598),loop(a,r,1.598));
      }
    }
  }
}

/** IMG_2461. The two weathered shutters share one local material. The
 * projecting lips catch diffuse light from the opposite limewashed wall.
 * Stain, edge bevel and falloff into the recess are provisional. */
function addGrilleShutter(group: THREE.Group, lane: Frame): void {
  const wood = new MeshBuilder();
  for (const {centre,shift} of grilleBays) {
    const [ox,oz] = toWorld(lane,0,shift);
    const f = {...lane,ox,oz};
    const board = (u: number, width: number, front: number, back: number, low: number, high: number) => {
      const [x,z] = toWorld(f,centre+u,(front+back)/2);
      wood.obox(x,z,f.ax,f.az,width,back-front,low,high);
    };
    wood.seed = -1; // recessed backing
    board(0,.88,1.896,1.95,1.40,2.425);
    for (const offset of [-.22,.22]) {
      wood.seed = 0;
      for (const u of [offset-.194,offset+.194])
        board(u,.044,1.853,1.904,1.403,2.43);
      for (const y of [1.403,1.889,2.377]) {
        board(offset,.35,1.852,1.905,y,y+.052);
        // The lowest rail is bedded in the sill. The two higher ones
        // project from the backing between the inner faces of the stiles.
        const u = centre+offset;
        if (y>1.404) underside(wood,f,y,u-.172,u+.172,1.852,1.896);
      }
      for (let k=0;k<22;k++) {
        wood.seed = 1+k+(offset>0 ? 22 : 0);
        const y=1.456+.039*k+(k>=11?.052:0);
        // Keep the 34 mm rise in each 39 mm pitch. The upper leading
        // corner is eased within that profile. Ends embed in the stiles.
        const edge = (side: number, depth: number, h: number): V3 => {
          const [x,z] = toWorld(f,centre+offset+side*.174,1.852+depth);
          return [x,y+h,z];
        };
        const strip = (d0: number, h0: number, d1: number, h1: number) =>
          wood.quad(edge(1,d0,h0),edge(-1,d0,h0),edge(-1,d1,h1),edge(1,d1,h1));
        strip(0,0,0,.007);
        strip(0,.007,.003,.0115);
        strip(.003,.0115,.048,.034);
        strip(.048,.024,0,0);
      }
    }
  }
  const finish = pilotMaterial({
    key: "elena-grille-shutter",
    surface: /* glsl */ `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${lane.ax},${lane.az});
  vec2 p = wp.xz - vec2(${lane.ox},${lane.oz});
  float station = dot(p,lane);
  bool gate = abs(station - ${shoulderStations[0]}) < 1.;
  float u = gate ? station - ${shoulderStations[0]} :
    (abs(station - ${shoulderStations[1]}) < 1. ? station - ${shoulderStations[1]} : station - ${grilleStation});
  float depth = dot(p,vec2(-lane.y,lane.x)) - 1.852 - (gate ? ${gateShift} : 0.);
  bool slat = vPSeed > .5;
  vec2 grainUV = slat ? vec2(u,wp.y+depth) : vec2(wp.y,u);
  float grain = fbm2(grainUV*vec2(3.,83.)+vPSeed*3.19);
  float edge = 1.-smoothstep(.001,.019,depth);
  float exposed = slat ? edge : .54;
  // Leave direct sunlight to the renderer. Limit returned lane light
  // in the blade throats and along the two edges touching each stile.
  float nearStile = smoothstep(.145,.174,abs(abs(u)-.22));
  s.ao = slat ? mix(.50,.76+.24*uBounce,exposed)*(1.-.32*nearStile) : (vPSeed<0. ? .50 : .98);
  float worn = exposed*(.43+.45*grain);
  s.albedo = mix(vec3(.10,.061,.040),vec3(.24,.20,.177),worn)*(.83+.38*grain);
  s.rough = .57+.16*grain;
  s.height = .00045*grain;
  return s;
}`
  });
  const mesh = new THREE.Mesh(wood.build(),finish);
  mesh.name = "elena-grille-shutter";
  mesh.castShadow = mesh.receiveShadow = true;
  group.add(mesh);
}

/** IMG_2461 and IMG_2201. Provisional trained cane rooted beside the
 * west grille. Offsets stay inside the planting strip. All leaves start
 * on a twig, with the centre of the shutter deliberately open. */
export function addElenaGrilleClimber(group: THREE.Group, M: Mats): void {
  const { from, to } = north.lane;
  const f = frameFrom(from as P2, [to[0]-from[0],to[1]-from[1]]);
  addGrilleShutter(group,f);
  addCornerDrain(group);
  const pos = (s: number, c: number, y: number) => {
    const [x,z] = toWorld(f,s,c);
    return new THREE.Vector3(x,y,z);
  };
  const random = mulberry32(2461);
  const stems = new MeshBuilder();
  const leaves: THREE.Matrix4[] = [];
  const colours: THREE.Color[] = [];
  const up = new THREE.Vector3(0,1,0);
  const stem = (a: THREE.Vector3, b: THREE.Vector3, radius: number, tip: number) => {
    const axis = b.clone().sub(a).normalize();
    const e = new THREE.Vector3(-f.cx,0,-f.cz).cross(axis).normalize();
    const w = axis.clone().cross(e);
    const ring = (p: THREE.Vector3,r: number,i: number): V3 => {
      const t=i*Math.PI/3;
      return p.clone().addScaledVector(e,r*Math.cos(t)).addScaledVector(w,r*Math.sin(t)).toArray();
    };
    const p = a.clone().addScaledVector(axis,-radius*.55);
    const q = b.clone().addScaledVector(axis,tip*.55);
    for (let i=0;i<6;i++)
      stems.quad(ring(p,radius,i),ring(p,radius,i+1),ring(q,tip,i+1),ring(q,tip,i));
  };
  const spray = (a: THREE.Vector3,b: THREE.Vector3) => {
    stem(a,b,.007,.002);
    for (let i=0;i<9;i++) {
      const p = a.clone().lerp(b,.20+.10*i);
      const angle = i*2.4+random()*.5;
      const dir = new THREE.Vector3(Math.cos(angle),random()-.53,Math.sin(angle)).normalize();
      const rot = new THREE.Quaternion().setFromUnitVectors(up,dir);
      rot.multiply(new THREE.Quaternion().setFromAxisAngle(up,random()*Math.PI));
      const size=.061+.047*random();
      leaves.push(new THREE.Matrix4().compose(p,rot,new THREE.Vector3(size,size,size)));
      colours.push(new THREE.Color(.066,.147,.031).multiplyScalar(.58+random()*.83));
    }
  };
  // IMG_2461. The old trunk divides beside the sill. The inner limb
  // rises close to the reja, the outer one follows the plaster seam.
  // Provisional fork positions. Share each bark ring across successive
  // spans so a turn cannot expose the open end of a stem.
  const bough = (points: THREE.Vector3[], base: number, tip: number) => {
    const curve = new THREE.CatmullRomCurve3(points);
    const steps = 6*(points.length-1);
    const knots = curve.getPoints(steps);
    const face = new THREE.Vector3(-f.cx,0,-f.cz);
    const rings = knots.map((p,i) => {
      const axis = curve.getTangent(i/steps);
      const e = face.clone().cross(axis).normalize();
      const w = axis.clone().cross(e);
      const radius = THREE.MathUtils.lerp(base,tip,i/steps)*(1+.06*Math.cos(1.2*i));
      return Array.from({length:10},(_,j): V3 => {
        const a = j*Math.PI/5+.016*i;
        const r = radius*(1+.09*Math.cos(3*a+.13*i));
        return p.clone().addScaledVector(e,r*Math.cos(a)).addScaledVector(w,r*Math.sin(a)).toArray();
      });
    });
    for (let i=1;i<rings.length;i++) {
      const p=rings[i-1], q=rings[i];
      for (let j=0;j<10;j++) stems.quad(p[j],p[(j+1)%10],q[(j+1)%10],q[j]);
    }
    return knots;
  };
  const fork = pos(28.33,1.875,1.015);
  const main = bough([pos(28.28,1.83,0),pos(28.29,1.87,.48),pos(28.31,1.89,.82),
    fork,pos(28.43,1.84,1.19),pos(28.47,1.79,1.36),pos(28.46,1.81,1.58),
    pos(28.41,1.84,1.74),pos(28.34,1.87,1.88)],.064,.026);
  const limbs = [
    bough([fork,pos(28.27,1.89,1.14),pos(28.20,1.87,1.23),
      pos(28.03,1.85,1.26),pos(27.79,1.82,1.39)],.044,.019),
    bough([main[24],pos(28.49,1.77,1.24),pos(28.53,1.73,1.37)],.022,.006),
    bough([main[48],pos(28.23,1.86,1.93),pos(28.06,1.85,2.04),
      pos(27.94,1.82,2.18),pos(27.81,1.81,2.42)],.029,.012),
    bough([main[43],pos(28.43,1.78,1.96),pos(28.39,1.76,2.11),pos(28.32,1.79,2.32)],.019,.005),
    bough([main[17],pos(28.33,1.78,.99),pos(28.24,1.77,1.15)],.015,.005)
  ];
  for (const limb of limbs) {
    for (let i=0;i<7;i++) {
      const p = limb[Math.round((limb.length-1)*(.13+.14*i))];
      const offset = new THREE.Vector3((random()-.5)*.27,random()*.22-.075,(random()-.5)*.27);
      spray(p,p.clone().add(offset).addScaledVector(new THREE.Vector3(f.cx,0,f.cz),-.105));
    }
  }
  // IMG_2974. A low hedge fills the tapered bed between the last
  // planter and the portal. Density and clipped profile provisional.
  for (let i=0;i<13;i++) {
    const s=18.65+.10*i, c=Math.max(1.04,1.32-.341*(s-18.55));
    const root=pos(s,c,.15), fork=pos(s,c,.35+random()*.09);
    stem(root,fork,.016,.011);
    for (let j=0;j<11;j++) {
      const angle=j*2.4+random()*.3;
      const end=pos(s+.105*Math.cos(angle),c+.15*Math.sin(angle),.43+random()*.21);
      spray(root.clone().lerp(fork,.35+.065*j),end);
    }
  }
  // IMG_2461/2971. Pruned side spurs carry short drooping shoots.
  // Work after the portal hedge to preserve its random sequence.
  const secondary = [
    bough([limbs[0][12],pos(28.16,1.83,1.36),pos(28.22,1.81,1.51)],.024,.008),
    bough([limbs[0][20],pos(27.87,1.83,1.48),pos(27.91,1.85,1.67),
      pos(27.86,1.84,1.83),limbs[2][15]],.028,.008),
    bough([limbs[2][7],pos(28.15,1.82,2.08),pos(28.21,1.81,2.32),
      pos(28.16,1.8,2.53)],.015,.004)
  ];
  const outer = new THREE.Vector3(-f.cx,0,-f.cz);
  const along = new THREE.Vector3(f.ax,0,f.az);
  const bladeAt = (p:THREE.Vector3,d:THREE.Vector3,size:number,width:number,tone:THREE.Color) => {
    const q = new THREE.Quaternion().setFromUnitVectors(up,d.normalize());
    q.multiply(new THREE.Quaternion().setFromAxisAngle(up,random()*Math.PI));
    leaves.push(new THREE.Matrix4().compose(p,q,new THREE.Vector3(size*width,size,size)));
    colours.push(tone);
  };
  for (const branch of [...secondary,limbs[0],limbs[2],limbs[3],main.slice(15)]) {
    for (let j=2;j<branch.length;j+=3) {
      const a=branch[j];
      const rise=random()*.18+.055;
      const end=a.clone().addScaledVector(along,(random()-.5)*.3)
        .addScaledVector(outer,.045+random()*.105).addScaledVector(up,rise);
      stem(a,end,.005,.0018);
      for (let i=0;i<8;i++) {
        const angle=i*2.4+j;
        const dir=along.clone().multiplyScalar(Math.cos(angle))
          .addScaledVector(outer,.4+.65*Math.sin(angle)).addScaledVector(up,random()-.9);
        const tone=new THREE.Color(.042,.087,.027).lerp(new THREE.Color(.145,.182,.044),random()**3);
        bladeAt(a.clone().lerp(end,.16+.12*i),dir,.078+.046*random(),1.24,tone);
      }
    }
  }

  // IMG_2461/2969. Extend the low existing bed masses with overlapping
  // whorls. Estimated growth, brightest by the cane. The roots are
  // inside the dark volume and the tips stay behind the .87 m kerb.
  const shrub = (s:number,height:number,r:number,gold:boolean) => {
    const centre=pos(s,1.45,height);
    for(let j=0;j<212;j++) {
      const y=.5+.5*Math.cos(j*2.39996);
      const a=random()*Math.PI*1.26-.63*Math.PI;
      const tilt=1.36*y-.36, radial=Math.sqrt(1-tilt*tilt);
      const normal=along.clone().multiplyScalar(radial*Math.sin(a))
        .addScaledVector(outer,radial*Math.cos(a)).addScaledVector(up,.85*tilt);
      const base=centre.clone().addScaledVector(normal,r*.87);
      const tip=centre.clone().addScaledVector(normal,r*(.96+.12*random()))
        .addScaledVector(up,.015+random()*.032);
      stem(base,tip,.003,.0016);
      const light=gold && random()<.29;
      const tint=light ? new THREE.Color(.32,.35,.076) : new THREE.Color(.059,.126,.038);
      for(let k=0;k<5;k++) {
        const angle=2.4*k+j;
        const d=normal.clone().multiplyScalar(.6).addScaledVector(up,.24+random()*.56)
          .addScaledVector(outer,.85*Math.cos(angle)).addScaledVector(along,.85*Math.sin(angle));
        const tone=tint.clone().multiplyScalar((.54+random()*.82)*(.82+.38*y));
        bladeAt(base.clone().lerp(tip,.32+.17*k),d,.071+random()*.043,1.08,tone);
      }
    }
  };
  shrub(28.05,.45,.395,true);
  shrub(29.85,.45,.395,false);
  const blade = new THREE.BufferGeometry();
  blade.setAttribute("position",new THREE.Float32BufferAttribute(
    [0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.20,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3));
  blade.setAttribute("uv",new THREE.Float32BufferAttribute(
    [.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2));
  blade.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]);
  blade.computeVertexNormals();
  const foliage = new THREE.InstancedMesh(blade,M.leaves,leaves.length);
  leaves.forEach((m,i) => { foliage.setMatrixAt(i,m); foliage.setColorAt(i,colours[i]); });
  const wood = new THREE.Mesh(stems.build(),M.bark);
  wood.name = "elena-grille-cane";
  foliage.name = "elena-grille-leaves";
  for (const mesh of [wood,foliage]) {
    mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
  }
}
