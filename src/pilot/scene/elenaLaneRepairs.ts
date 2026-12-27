import * as THREE from "three";
import { bark } from "../render/materials/surfaces";
import { pilotMaterial } from "../render/materials/common";
import { GATE, LANES, WALK_HW, rectRing } from "./site";
import type { Mats } from "./materials";
import { mulberry32 } from "../util/rng";
import north from "../../../data/elena_north.json";
import { frameFrom, toLocal, toWorld, type Frame, type P2 } from "../util/geom";
import { MeshBuilder, type V3 } from "../util/mesh";
import type { Builders } from "./architecture";

const grilleStation = 29.04;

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

/** Clearance from open leaves, planters and the patio wall in GATE metres. */
export function atGateFrontage(a: number, c: number): boolean {
  // The rounded planter extends beyond the old hedge pins at its tip.
  if (a < -3.6 && Math.hypot(a+3.6,c-1.775) < .419+.20) return true;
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
  if (c < 0) {
    // East privacy wall with shallow trim.
    return touches(.13,8.75,-1.33,-1.125);
  }
  for (const t of gateTroughs)
    if (touches(t-.4,t+.4,.79,1.36)) return true;
  return false;
}

/** Provisional 200 mm player clearance from the WALK portal mouldings.
 * Follow the widest foot and spring rings in addElenaRepairs and the
 * south spring band in buildArchitecture, with rounded corner clearance. */
export function atWalkPier(a: number, c: number): boolean {
  const offset = Math.abs(c);
  if (a < -.56 || a > .25 || offset < WALK_HW-.326 || offset > WALK_HW+.53) return false;
  const touches = (front: number, back: number, inner: number, outer: number) => {
    const da = Math.max(front-a, 0, a-back);
    const dc = Math.max(inner-offset, 0, offset-outer);
    return da*da + dc*dc < .20*.20;
  };
  const shell = WALK_HW+.30;
  if (c < 0) {
    return touches(-.33,.048,WALK_HW-.126,shell+.028)
        || touches(-.36,-.28,WALK_HW-.05,shell);
  }
  // The front edge of each north ring steps out 12 mm at c=1.622.
  return touches(-.317,.043,WALK_HW-.123,shell+.026)
      || touches(-.329,-.317,1.622,shell+.026)
      || touches(-.332,.036,WALK_HW-.097,shell+.022)
      || touches(-.344,-.332,1.622,shell+.022);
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

// IMG_3170. The hedge on the right looking back from the lawn sits
// in a white trough. Broaden its estimated semicircular
// end into the private landing. Keep the walkway edge at c=1.356.
function addGateBed(B: Pick<Builders,"painted"|"coir">): void {
  const nose = -3.6, centre = 1.775, steps = 40;
  // Square back at -.300, half-round lawn end and eased plaster lip.
  // Carry the inner return down to the exact edge of the soil.
  const profile: P2[] = [
    [.244,-.012],[.244,.494],[.2424,.500],[.238,.5044],
    [.232,.506],[.191,.506],[.18534,.50366],[.183,.498],[.183,.465]
  ];
  const outline = (rim:number): P2[] => {
    const r = rim+.175;
    const back = -.544+rim;
    const ring: P2[] = [toWorld(GATE,back,centre-r)];
    for (let i=0; i<=steps; i++) {
      const t = i*Math.PI/steps;
      ring.push(toWorld(GATE,nose-r*Math.sin(t),centre-r*Math.cos(t)));
    }
    ring.push(toWorld(GATE,back,centre+r));
    return ring;
  };
  const shell = B.painted;
  const savedSeed=shell.seed;
  shell.seed=3170;
  const rings = profile.map(([r])=>outline(r));
  shell.horizontal(rings[0],profile[0][1],false);
  // Use the chord normal for each narrow facet. Rotating it across a
  // face stretches the painted material's world-space plaster grain.
  const point = (k:number,i:number): V3 => {
    const [x,z] = rings[k][i];
    return [x,profile[k][1],z];
  };
  for (let i=0; i<rings[0].length; i++) {
    const j = (i+1)%rings[0].length;
    for (let k=1; k<profile.length; k++)
      shell.quad(point(k-1,i),point(k-1,j),point(k,j),point(k,i));
  }
  shell.seed=savedSeed;
  B.coir.horizontal(rings[rings.length-1],profile[profile.length-1][1]);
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
    // Identify only these two corner returns in paintedWhite.
    const seed = B.painted.seed;
    B.painted.seed = fan ? 2800 : 2197;
    solid(B.painted,side,fan ? .50 : .208,[[a,a],[n,a],[n,b],[b,b],[b,w],[a,w]]);
    B.painted.seed = seed;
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
  vec2 axis = normalize(vec2(19.67,33.76));
  vec2 rel = wp.xz-vec2(-145.08,52.69);
  float along = dot(rel,vec2(-axis.y,axis.x));
  float across = -dot(rel,axis);
  float span = length(vec2(dFdx(along),dFdy(along)));
  float pixel = max(length(dFdx(wp.xz)),length(dFdy(wp.xz)));
  float grit = (vnoise2(wp.xz*155.)-.5)*(1.-smoothstep(.003,.009,pixel));
  float chip = (vnoise2(wp.xz*62.)-.5)*(1.-smoothstep(.008,.021,pixel));
  if (vPSeed < -.5) {
    // Pale exposed chips and a narrow dirt line against the iron.
    float dirt = 1.-smoothstep(.080,.099,abs(across-.98));
    s.albedo = vec3(.40,.377,.341)*(.97+1.02*grit+.79*chip)*(1.-.28*dirt);
    s.height = grit*.0011+chip*.0015;
    s.rough = .91;
  } else {
    // IMG_2967. Weathered oxide-red ribs over a darker seat. When
    // individual bars are unresolved, blend both towards their 16:14
    // area average. The longitudinal rails remain continuous.
    float rust = vnoise2(wp.xz*16.);
    float ribs = 1.-smoothstep(.009,.022,span);
    float rail = smoothstep(.063,.069,abs(across-.98));
    float cover = mix(16./30.,step(.5,vPSeed),max(ribs,rail));
    vec3 red = vec3(.41,.091,.087)*(.88+.25*rust+.26*grit);
    s.albedo = mix(vec3(.019,.009,.007),red,cover);
    float sky = uBounce*smoothstep(.12,.63,uSunDir.y);
    // Keep the indirect term weighted by the brighter ribs at distance.
    float reflected = cover/(cover+.058*(1.-cover));
    s.ao = mix(.34,1.+1.4*sky,reflected);
    s.rough = mix(.88,.66,cover)+.09*chip;
    s.metal = .07*cover;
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

/**
 * Provisional returns between existing wall ends, measured in the pilot
 * from the pool end of Elena. Stations increase toward Cervantes, positive
 * offsets are west. Only the wall junctions are inferred. No public opening
 * is closed. Refit these positions if the traced garden wall replaces the
 * current lane generator (its east face is about 1.35 m nearer the path).
 */
export function addElenaLaneRepairs(B: Pick<Builders,"stucco"|"painted"|"timberDark"|"ironG"|"terra"|"ironB"|"ceramic"|"coir">): void {
  const { from, to } = north.lane;
  const f = frameFrom(from as P2, [to[0] - from[0], to[1] - from[1]]);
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

  // IMG_2974 and reverse IMG_3172. Unlit carriage lantern on the
  // north face of the portal pier. All bracket dimensions provisional.
  {
    const s=19.952, o=.954, iron=B.ironB;
    const point = (a:number,c:number,y:number): V3 => {
      const [x,z]=toWorld(f,s+a,c);
      return [x,y,z];
    };
    const solid = (a:number,b:number,c:number,d:number,y:number,h:number) => {
      box(iron,s+a,s+b,c,d,y,h);
      underside(iron,f,y,s+a,s+b,c,d);
    };
    // Plate overlaps the pier face at station 19.98. A lower arm
    // seats the lamp and the ends of the wrought scroll behind it.
    solid(.002,.045,1.253,1.349,1.807,2.035);
    solid(-.014,.014,.913,1.318,1.973,1.993);
    const join = (m:MeshBuilder,lo:V3[],hi:V3[]) => {
      for (let i=0;i<lo.length;i++) {
        const j=(i+1)%lo.length;
        m.quad(lo[i],lo[j],hi[j],hi[i]);
      }
    };
    // Sweep a square iron bar around the two curls, sealing both ends.
    const curve = new THREE.CatmullRomCurve3([
      [.958,1.928],[.961,1.916],[.947,1.912],[.929,1.925],[.933,1.955],
      [.956,1.974],[.996,1.963],[1.108,1.856],[1.198,1.82],[1.26,1.841],
      [1.282,1.907],[1.248,1.969],[1.199,1.973],[1.167,1.937],[1.181,1.899],
      [1.212,1.894],[1.226,1.915],[1.215,1.928],[1.205,1.921],
    ].map(([c,y])=>new THREE.Vector3(0,y,c)));
    const section = (t:number) => {
      const p=curve.getPoint(t), n=curve.getTangent(t);
      const side = (a:number,b:number) => point(a,p.z-b*n.y,p.y+b*n.z);
      return [side(-.006,-.005),side(.006,-.005),side(.006,.005),side(-.006,.005)];
    };
    let prev=section(0);
    iron.quad(prev[3],prev[2],prev[1],prev[0]);
    for(let i=1;i<=54;i++){
      const next=section(i/54);
      join(iron,prev,next);
      prev=next;
    }
    iron.quad(prev[0],prev[1],prev[2],prev[3]);

    // Tapered frosted panes with full-depth corner straps, stepped
    // eaves and a hipped lid. End the tapers inside the metal seats.
    const square = (r:number,y:number,a=0,c=o): V3[] =>
      [point(a+r,c+r,y),point(a+r,c-r,y),point(a-r,c-r,y),point(a-r,c+r,y)];
    solid(-.074,.074,o-.074,o+.074,2.054,2.072);
    join(B.ceramic,square(.063,2.07),square(.107,2.304));
    for (const i of [-1,1]) for (const j of [-1,1])
      join(iron,square(.007,2.069,.062*i,o+.062*j),square(.007,2.305,.106*i,o+.106*j));
    solid(-.118,.118,o-.118,o+.118,2.302,2.315);
    solid(-.128,.128,o-.128,o+.128,2.314,2.329);
    join(iron,square(.114,2.327),square(.077,2.418));
    solid(-.079,.079,o-.079,o+.079,2.416,2.423);

    // Turned socket and finial. The first ring sits in solid metal.
    const turned = (profile:number[][]) => {
      const ring = ([r,y]:number[])=>Array.from({length:10},(_,k)=>{
        const t=k*Math.PI/5;
        return point(r*Math.cos(t),o-r*Math.sin(t),y);
      });
      let base=ring(profile[0]);
      for (const step of profile.slice(1)) {
        const next=ring(step);
        join(iron,base,next);
        base=next;
      }
      iron.horizontal(base.map(([x,,z])=>[x,z]),base[0][1]);
    };
    turned([[.013,1.99],[.022,2.001],[.014,2.008],[.016,2.036],[.03,2.049],[.03,2.057]]);
    turned([[.024,2.42],[.024,2.435],[.034,2.442],[.034,2.451],[.016,2.463],[.009,2.482]]);
  }
  // Soil behind the new kerb follows the same taper as the planting.
  B.coir.obox((start[0]+end[0])/2+.15*f.cx,(start[1]+end[1])/2+.15*f.cz,
    run/span,rise/span,span,.18,0,.174);
  box(B.coir,19.51,19.994,.864,1.34,0,.175);

  // IMG_2363. Stitch the 0.10 m sliver at the west gateway jamb into
  // the house. Stay on the private side of the existing wing.
  box(B.stucco,10.655,10.855,2.38,2.58,-.02,2.01);
  cap(B.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);

  // H7, IMG_2461 and 2201. The camera ray meets the blank west
  // frontage at station 28.99, offset 2.00. The rendered lane wall
  // stands forward of the house here. Return the surround to the house
  // above its coping and keep the adjacent bay beyond 30.2 separate.
  // All dimensions and this station are provisional photographic fits.
  const centre = grilleStation;
  const bay = (m: MeshBuilder, a: number, b: number, front: number, back: number, y: number, top: number) =>
    box(m, centre+a, centre+b, front, back, y, top);
  bay(B.stucco,-.565,.565,1.925,2.415,1.81,2.565);
  bay(B.painted,-.565,.565,1.925,2.04,.34,1.82);
  bay(B.painted,-.63,.63,1.57,2.02,.055,.37);
  underside(B.painted,f,.055,centre-.63,centre+.63,1.57,2.02);
  // IMG_2461 and 2460. Keep the two clay beds and their exposed
  // undersides. Their red faces share the local shutter batch below.
  underside(B.terra,f,.37,centre-.657,centre-.63,1.546,2.02);
  underside(B.terra,f,.37,centre+.63,centre+.657,1.546,2.02);
  underside(B.terra,f,.37,centre-.63,centre+.63,1.546,1.57);
  // A continuous limewashed plinth steps out to the weathered bead.
  // Seat the returns in the sill and solid plaster, clear of the cane.
  bay(B.painted,-.563,.563,1.882,1.925,.404,.832);
  cap(B.stucco,.832,.853,[centre-.564,centre+.564,1.858,1.925],
    [centre-.563,centre+.563,1.882,1.925]);
  // Shallow white reveals ahead of the louvres, retaining the
  // established shutter frame and the backed gaps between the slats.
  for(const a of [-.474,.438])
    bay(B.painted,a,a+.036,1.822,1.929,1.403,2.486);
  bay(B.painted,-.438,.438,1.823,1.927,2.429,2.487);
  underside(B.painted,f,2.429,centre-.438,centre+.438,1.823,1.925);
  underside(B.terra,f,1.365,centre-.475,centre+.475,1.805,1.925);
  underside(B.stucco,f,1.81,centre-.565,centre+.565,2.04,2.415);
  cap(B.painted,2.485,2.585,[centre-.60,centre+.60,1.79,2.41],[centre-.565,centre+.565,1.925,2.41]);
  for (const y of [.46,1.14,1.98,2.39]) {
    bay(B.ironG,-.557,.557,1.606,1.629,y,y+.018);
    underside(B.ironG,f,y,centre-.557,centre+.557,1.606,1.629);
    for (const s of [-.548,.548]) {
      bay(B.ironG,s-.01,s+.01,1.615,1.932,y,y+.018);
      underside(B.ironG,f,y,centre+s-.01,centre+s+.01,1.629,1.925);
    }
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
    const halfBar=.013*Math.SQRT1_2;
    B.ironG.horizontal(rectRing(f,centre+u-halfBar,centre+u+halfBar,1.608-halfBar,1.608+halfBar),2.409);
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

  addGateBed(B);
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

/** IMG_2461. The two weathered shutters share one local material. The
 * projecting lips catch diffuse light from the opposite limewashed wall.
 * Stain, edge bevel and falloff into the recess are provisional. */
function addGrilleShutter(group: THREE.Group, f: Frame): void {
  const wood = new MeshBuilder();
  const board = (u: number, width: number, front: number, back: number, low: number, high: number) => {
    const [x,z] = toWorld(f,grilleStation+u,(front+back)/2);
    wood.obox(x,z,f.ax,f.az,width,back-front,low,high);
  };
  // Original ledge envelopes. The shutter is not instanced, so each
  // negative seed reaches its own local finish without remapping.
  wood.seed = -3;
  board(0,1.314,1.546,2.02,.37,.405);
  wood.seed = -2;
  board(0,.95,1.805,1.95,1.365,1.404);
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
      const u = grilleStation+offset;
      if (y>1.404) underside(wood,f,y,u-.172,u+.172,1.852,1.896);
    }
    // IMG_2461. About fifteen blades below the middle rail. Estimate
    // the same rhythm above it. Start each bank 4.5 mm above its rail
    // so the first blade never shares a face with the rail below.
    for (const bank of [0,1]) for (let k=0;k<15;k++) {
      wood.seed = 1+k+15*bank+(offset>0 ? 30 : 0);
      const y=1.4595+.486*bank+.0287*k;
      // Set the eased lip 6 mm behind the stiles. The ends embed
      // 2 mm in the stiles and the heel 4 mm in the opaque backing.
      const edge = (side: number, depth: number, h: number): V3 => {
        const [x,z] = toWorld(f,grilleStation+offset+side*.174,1.859+depth);
        return [x,y+h,z];
      };
      const strip = (d0: number, h0: number, d1: number, h1: number) =>
        wood.quad(edge(1,d0,h0),edge(-1,d0,h0),edge(-1,d1,h1),edge(1,d1,h1));
      strip(0,0,0,.005);
      strip(0,.005,.0025,.0075);
      strip(.0025,.0075,.041,.025);
      strip(.041,.0175,0,0);
    }
  }
  const finish = pilotMaterial({
    key: "elena-grille-shutter",
    surface: /* glsl */ `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${f.ax},${f.az});
  vec2 p = wp.xz - vec2(${f.ox},${f.oz});
  float u = dot(p,lane) - ${grilleStation};
  float depth = dot(p,vec2(-lane.y,lane.x)) - 1.852;
  float span=max(fwidth(u),.001);
  if (vPSeed < -1.5) {
    // IMG_2461. Estimate seven and five cut clay tiles. Carry the
    // same fine joints down the red edge, filtered at grazing angles.
    bool lower=vPSeed < -2.5;
    float halfWidth=lower?.657:.475;
    float pitch=2.*halfWidth/(lower?7.:5.);
    float tile=(u+halfWidth)/pitch;
    float gap=abs(fract(tile+.5)-.5)*pitch;
    float joint=clamp((.002-gap)/span+.5,0.,1.)-clamp((-.002-gap)/span+.5,0.,1.);
    joint*=1.-smoothstep(halfWidth-.008,halfWidth-.003,abs(u));
    float kiln=hash11(floor(tile)+vPSeed*7.);
    float wear=vnoise(wp*27.)-.5;
    s.albedo=mix(vec3(.254,.062,.039),vec3(.35,.105,.068),kiln)*(.98+.29*wear);
    s.albedo=mix(s.albedo,vec3(.21,.137,.103),joint);
    s.rough=.78+.12*wear;
    s.height=.00023*wear-.00052*joint;
    return s;
  }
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
  s.albedo=mix(s.albedo,vec3(dot(s.albedo,vec3(.2126,.7152,.0722))),.23);
  // IMG_2461. A cooler return from the open lane reaches the timber
  // between the projecting blades. The slat lips already receive a
  // stronger return than the backing. Keep the relief at the stiles.
  float sky = uBounce*smoothstep(.19,.64,uSunDir.y)
    *(.77+.23*smoothstep(1.44,2.28,wp.y));
  bool backing = vPSeed < -.5;
  float recess = backing ? 1. : (slat ? 1.-edge : .18);
  // Provisional faded stain in diffuse daylight. The shared bay
  // lighting also reads ao on the slats, so limit the leading edge.
  s.albedo *= 1.+sky*(vec3(.16,.32,.55)+vec3(.40,.48,.61)*recess);
  s.ao *= 1.+sky*(backing ? .95 : .17+.38*recess);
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
  const spray = (a: THREE.Vector3,b: THREE.Vector3, cane=false) => {
    stem(a,b,.007,.002);
    for (let i=0;i<9;i++) {
      const p = a.clone().lerp(b,.20+.10*i);
      const angle = i*2.4+random()*.5;
      const dir = new THREE.Vector3(Math.cos(angle),random()-(cane ? .87 : .53),Math.sin(angle)).normalize();
      const rot = new THREE.Quaternion().setFromUnitVectors(up,dir);
      rot.multiply(new THREE.Quaternion().setFromAxisAngle(up,random()*Math.PI));
      const size=cane ? .072+.057*random() : .061+.047*random();
      leaves.push(new THREE.Matrix4().compose(p,rot,new THREE.Vector3(size,size,size)));
      colours.push((cane ? new THREE.Color(.046,.064,.031) : new THREE.Color(.066,.147,.031)).multiplyScalar(.58+random()*.83));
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
    // Close the pruned ends and the root with the actual end rings.
    for (const end of [0,steps]) {
      const axis = curve.getTangent(end/steps).multiplyScalar(end ? 1 : -1).toArray();
      const mid = stems.vertex(knots[end].toArray(),axis,0,0);
      const rim = rings[end].map(v=>stems.vertex(v,axis,v[0],v[2]));
      for (let j=0;j<10;j++) {
        const k = (j+1)%10;
        stems.tri(mid,rim[end ? j : k],rim[end ? k : j]);
      }
    }
    return knots;
  };
  const fork = pos(28.264,1.861,.961);
  const main = bough([pos(28.205,1.83,-.012),pos(28.173,1.865,.445),pos(28.249,1.84,.755),
    fork,pos(28.398,1.84,1.176),pos(28.47,1.79,1.36),pos(28.46,1.81,1.58),
    pos(28.41,1.84,1.74),pos(28.34,1.87,1.88)],.064,.026);
  const limbs = [
    bough([fork,pos(28.168,1.86,1.034),pos(28.13,1.87,1.163),
      pos(27.96,1.85,1.22),pos(27.648,1.82,1.407)],.044,.019),
    bough([main[24],pos(28.413,1.78,1.239),pos(28.352,1.73,1.368)],.022,.006),
    bough([main[48],pos(28.23,1.86,1.93),pos(28.028,1.85,2.04),
      pos(27.94,1.82,2.18),pos(27.71,1.81,2.42)],.029,.012),
    bough([main[43],pos(28.43,1.78,1.96),pos(28.39,1.76,2.11),pos(28.32,1.79,2.32)],.019,.005),
    bough([main[17],pos(28.253,1.78,1.04),pos(28.148,1.77,1.181)],.015,.005)
  ];
  // IMG_2461. The dark leaf clusters hang outside the outermost
  // ironwork. Give each shoot room for the leaf length and sway.
  const train = (p:THREE.Vector3,offset:THREE.Vector3) => {
    const q=p.clone().add(offset);
    const [s,c]=toLocal(f,q.x,q.z);
    spray(p,pos(Math.min(s,28.31-.035*Math.sin(7*q.y)**2),Math.min(c,1.759),q.y),true);
  };
  for (const limb of limbs) {
    for (let i=0;i<7;i++) {
      const p = limb[Math.round((limb.length-1)*(.46+.089*i))];
      const offset = new THREE.Vector3((random()-.5)*.27,random()*.22-.075,(random()-.5)*.27);
      train(p,offset.addScaledVector(new THREE.Vector3(f.cx,0,f.cz),-.105));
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
  // Append after the other hedge to preserve its scatter and leaf IDs.
  // Leave the crooked lower fork visible between the drooping tips.
  for (const p of [main[13],main[16],main[36],main[47],limbs[0][16],limbs[0][21],
      limbs[0][24],limbs[1][12],limbs[2][14],limbs[2][22],limbs[3][14],limbs[4][10]]) {
    for (const dz of [-.085,.093])
      train(p,new THREE.Vector3(.17*(random()-.5),.24*random()-.113,dz));
  }
  const blade = new THREE.BufferGeometry();
  blade.setAttribute("position",new THREE.Float32BufferAttribute(
    [0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.20,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3));
  blade.setAttribute("uv",new THREE.Float32BufferAttribute(
    [.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2));
  blade.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]);
  blade.computeVertexNormals();
  const foliage = new THREE.InstancedMesh(blade,M.leaves,leaves.length);
  leaves.forEach((m,i) => { foliage.setMatrixAt(i,m); foliage.setColorAt(i,colours[i]); });
  const wood = new THREE.Mesh(stems.build(),bark(new THREE.Color(.2,.15,.11),"elena-fork-bark"));
  wood.name = "elena-grille-cane";
  foliage.name = "elena-grille-leaves";
  for (const mesh of [wood,foliage]) {
    mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
  }
}
