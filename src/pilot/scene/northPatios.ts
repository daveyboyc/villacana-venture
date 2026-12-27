import fronts from "../../../data/north_pool_frontages.json";
import terraces from "../../../data/raised_terraces.json";
import { distToPolyline, pointInPoly, toWorld, type P2 } from "../util/geom";
import { MeshBuilder, type V3 } from "../util/mesh";
import { GATE } from "./site";
import type { Builders } from "./architecture";
import { stoneGLSL } from "../render/materials/paving";
import { pilotMaterial } from "../render/materials/common";

// IMG_2204/2205. Mirror the existing Inspect surface in Elena metres.
// Only the *rise* transfers to the pilot. No public path enters this floor.
const patio = terraces.terraces.find(t => t.id === "north-pool-north-patios")!;
const west = terraces.terraces.find(t => t.id === "north-pool-west-terrace")!;
export const westPatioY = west.rise;
export const westOutline = west.outline as P2[];
export const westPlanting = west.planting!;
export const northPatioY = patio.rise;
export const planting = patio.planting!;
function edges({outline,openings,rise,edges}: typeof patio) {
  return edges.map(({kind},i) => {
    const a = outline[i], b = outline[(i+1)%outline.length];
    const len = Math.hypot(b[0]-a[0],b[1]-a[1]);
    const dx = (b[0]-a[0])/len, dz = (b[1]-a[1])/len;
    // Both traces wind clockwise in plan. Positive setbacks point indoors.
    const point = (s:number, setback=0):P2 =>
      [a[0]+dx*s+dz*setback,a[1]+dz*s-dx*setback];
    const cut = openings.find(o => o.edge===i);
    const solid: P2[] = cut ? [[0,cut.at],[cut.at+cut.width,len]] : [[0,len]];
    return {kind,point,dx,dz,len,solid,cut,rise};
  });
}
export const northEdges = edges(patio);
export const westEdges = edges(west);

// North-west stair from IMG_2204/2206 and the shared raised-terraces
// record. Preserve the 1.32 m surveyed-model cut and leave access closed.
// The survey bounds the rise at .90–1.10 m, the plan is provisional.
function westTerrace(B: Builders, paving:MeshBuilder) {
  const ring:P2[] = [];
  const {thickness, coping} = west.face;
  for(const {point,kind,dx,dz,len,cut,rise} of westEdges) {
    const slab = (m:MeshBuilder,a:number,b:number,c:number,d:number,y:number,h:number) => {
      const [x,z] = point((a+b)/2,(c+d)/2);
      m.obox(x,z,dx,dz,b-a,d-c,y,h);
    };
    if (!cut) {
      ring.push(point(0));
      if(kind==="house") continue;
      // The survey terminates at two untraced ends. Keep these plain.
      slab(B.stucco,-.04,len+.04,0,thickness,-.06,rise-.005);
      if(kind==="face")
        slab(B.painted,-.04,len+.04,-coping.overhang,thickness,rise-.005,rise+coping.height);
      continue;
    }
    const {stair,width} = cut, step = rise/stair.risers;
    const run = (stair.risers-1)*stair.tread;
    // Edge 3 is the full opening. Keep the tiny rounding difference
    // between its endpoints and the recorded width in the right cheek.
    ring.push(point(0),point(0,run),point(width,run),point(width));
    for(const s of [-thickness,width]) {
      slab(B.stucco,s,s+thickness,0,run,-.06,rise-.005);
      slab(B.painted,s,s+thickness,0,run,rise-.005,rise+coping.height);
    }
    const at = (s:number,d:number,y:number):V3 => {
      const [x,z]=point(s,d);
      return [x,y,z];
    };
    for(let i=0;i<stair.risers;i++){
      const d = i*stair.tread, y = i*step;
      const last = i===stair.risers-1;
      slab(B.terra,0,width,d,last ? d+.04 : run,y,y+step-(last ? .004 : 0));
      // IMG_2206 x1050–1128. Preserve the existing step and width. The
      // warm leading edge fills the top fifth of each course above
      // roughly square blue and cream tiles. Both sizes are estimates.
      const n = Math.round(width/(step*.80));
      paving.quadUV(at(0,d-.002,y),at(width,d-.002,y),at(width,d-.002,y+step),at(0,d-.002,y+step),
        [0,0],[n,0],[n,1],[0,1]);
    }
    // Right handrail, anchored to the first tread, middle and landing.
    const u=width-.08, start=.12, finish=run+.35;
    const yAt=(d:number)=>step+.9+(rise-step)*(d-start)/(finish-start);
    for(const d of [start,run/2,finish]){
      const base=step*Math.min(stair.risers,1+Math.floor(d/stair.tread));
      // The photographed rail has a plain return. Estimate narrow
      // fixing shoes and a collar beneath each joint, all on the tread.
      slab(B.ironB,u-.02,u+.02,d-.02,d+.02,base-.004,yAt(d));
      slab(B.ironB,u-.049,u+.049,d-.05,d+.05,base-.003,base+.012);
      slab(B.ironB,u-.031,u+.031,d-.031,d+.031,base+.011,base+.037);
      slab(B.ironB,u-.025,u+.025,d-.025,d+.025,yAt(d)-.067,yAt(d)-.036);
    }
    const rail = B.ironB, r=.0225;
    const section=(d:number)=>[at(u-r,d,yAt(d)-r),at(u+r,d,yAt(d)-r),
      at(u+r,d,yAt(d)+r),at(u-r,d,yAt(d)+r)] as const;
    const a=section(start-r), b=section(finish+r);
    rail.quad(...a);
    rail.quad(b[3],b[2],b[1],b[0]);
    for(let i=0;i<4;i++){
      const j=(i+1)%4;
      rail.quad(a[i],b[i],b[j],a[j]);
    }
  }
  paving.horizontal(ring,westPatioY);
  furnishWest(B,westPatioY,paving);
}

// South row facing the pool, west of the Calle Elena gate. Work in
// GATE metres (a towards the lane, c west along the houses). IMG_3170
// gives two treads below a private landing. The rise is provisional.
export const southPatioY = .45;
const localBeds: P2[][] = [
  // GATE projection of #503 north-pool-gateway-patio on the later
  // Base model. Simplified bends. The return past c=12.17 is inferred
  // from the hedge under the timber gallery in IMG_3167.
  [[-5.32,2.98],[-5.53,3.49],[-5.69,4.12],[-5.82,4.94],[-5.79,5.88],
   [-5.54,9.48]],
  [[-5.46,10.80],[-5.34,12.17],[-5.93,14.83],[-5.76,15.19],[-5.42,15.41],[-.22,15.43]],
];
// These three positions moved in #503 relative to this pilot's older
// inventory. Keep the furniture and its soft contact on the same anchors.
export const stationSetting = {
  table: [-2.39,5.61], shade: [-4.33,6.45], fire: [-3.97,5.82], grey: [-3,10.95]
} satisfies Record<string,P2>;
const atGate = ([a,c]:P2) => toWorld(GATE,a,c);
export const southBeds = localBeds.map(line=>line.map(atGate));
const [eastBed,westBed] = localBeds;

// The narrow opening beside the gate and the one opposite the pool
// ladder in IMG_3167 face different directions. Each cross-section runs
// from left to right as seen from the public approach.
function flight(start:P2, end:P2, run:number, bow:number) {
  const dx=end[0]-start[0], dz=end[1]-start[1], width=Math.hypot(dx,dz);
  const line = (i:number, setback=0) => Array.from({length:13},(_,k):P2=>{
    const t=k/12, d=(2-i)*run+bow*4*t*(1-t)-setback;
    return atGate([start[0]+dx*t-dz*d/width,start[1]+dz*t+dx*d/width]);
  });
  return {line};
}
const gateSteps=flight([-3.86,2.60],[-4.78,3.27],.32,.048);
const poolSteps=flight([-5.12,9.67],[-5.05,10.52],.30,.013);
const landing:P2[] = [
  ...([[-.12,1.62],[-3.6,1.62],[-3.79,1.83]] as P2[]).map(atGate),
  ...gateSteps.line(2), ...eastBed.map(atGate), ...poolSteps.line(2),
  ...westBed.map(atGate),
  // Tuck the far edge into part1 and part3. Leave the lane untouched.
  ...([[.54,15.43],[.54,11.43],[.22,7.08],[-.12,2.49]] as P2[]).map(atGate)
];

// The public route stops at the actual planter and lowest nosing,
// including the arc at each planter end. No public floor height change.
export function atSouthPatio(x:number,z:number) {
  if (x < -177 || x > -160 || z < 21 || z > 37) return false;
  return pointInPoly(x,z,landing) ||
    southBeds.some(b=>distToPolyline(x,z,b)<.47) ||
    toes.some(t=>pointInPoly(x,z,t) || distToPolyline(x,z,t)<.20);
}
const toes = [gateSteps,poolSteps].map(f=>{
  const outline=[...f.line(0),...f.line(2).reverse()];
  return [...outline,outline[0]];
});

// Offset the centreline with mitred bends and semicircular ends. Share
// the same points between the soil, plaster lip and vertical returns.
function bedRing(line:P2[],r:number):P2[] {
  const angles=line.slice(1).map(([x,z],i)=>Math.atan2(z-line[i][1],x-line[i][0]));
  const pts:P2[]=[];
  const push=(i:number,angle:number,radius=r)=>{
    pts.push([line[i][0]+radius*Math.cos(angle),line[i][1]+radius*Math.sin(angle)]);
  };
  for(const side of [1,-1]){
    const first=side===1 ? 0 : line.length-1;
    const a=angles[side===1 ? 0 : angles.length-1];
    for(let k=0;k<=16;k++) push(first,a+side*Math.PI/2+Math.PI*(1-k/16));
    for(let i=first+side;i>0 && i<line.length-1;i+=side) {
      const a0=angles[i-1], a1=angles[i];
      push(i,(a0+a1)/2+side*Math.PI/2,r/Math.cos((a1-a0)/2));
    }
  }
  return pts;
}

// The public stone path flares towards the two entrances. Match
// the apron in #503, leaving the leaning yucca's soil bed open.
const apron:P2[]=[[-3.1,.52],[-6.42,.58],[-6.46,2.4],[-6.99,3.11],
    [-7.09,4.36],[-6.87,9.45],[-6.75,10.34],[-6.41,11.62],[-6.05,12.47],[-5.,12.19],
    [-4.88,9.69],[-5.54,5.88],[-5.4,4.04],[-5.06,3.41],[-3.54,2.73]];
export const southApron = apron.map(atGate);

function southTerrace(B:Builders,paving:MeshBuilder) {
  const v=([x,z]:P2,y:number):V3=>[x,y,z];
  const paintSeed=B.painted.seed, stoneSeed=paving.seed;
  B.painted.seed=paving.seed=3170;
  paving.horizontal(landing,southPatioY);
  paving.horizontal(southApron,.009);
  // Close the side returns between the round planter noses and the
  // top risers. Those short lengths are visible even through the steps.
  const close=(p:P2,q:P2)=>{
    B.painted.quad(v(q,-.02),v(q,southPatioY),v(p,southPatioY),v(p,-.02));
  };
  const g=gateSteps.line(2), f=poolSteps.line(2);
  const [east,west]=southBeds;
  close(landing[0],landing[1]);
  close(landing[1],landing[2]);
  close(landing[2],g[0]);
  close(g[g.length-1],east[0]);
  close(east[east.length-1],f[0]);
  close(f[f.length-1],west[0]);
  for (const line of southBeds) {
    // Run the whitewash down below the turf. The turned lip catches
    // a narrow highlight above the darker inner face, as at the gate.
    const profile = [[.27,-.035],[.27,.457],[.268,.464],[.261,.47],
                     [.22,.47],[.214,.465],[.212,.457]];
    const rings=profile.map(([r])=>bedRing(line,r));
    for (let k=1;k<rings.length;k++) {
      const a=rings[k-1], b=rings[k], y=profile[k-1][1], h=profile[k][1];
      for(let i=0;i<a.length;i++){
        const j=(i+1)%a.length;
        B.painted.quad(v(a[i],y),v(a[j],y),v(b[j],h),v(b[i],h));
      }
    }
    B.coir.horizontal(rings[rings.length-1],.457);
  }
  for (const step of [gateSteps,poolSteps]){
    for (let i=0;i<3;i++){
      const y=southPatioY*(i+1)/3, edge=step.line(i), face=step.line(i,.014);
      const back=step.line(i+1,.014);
      if(i<2) paving.horizontal([...edge,...back.slice().reverse()],y);
      // IMG_3170. The facing and underside are exposed stone over
      // whitewashed risers. Preserve the original lip and tread vertices.
      B.painted.seed=3171;
      for(let j=1;j<edge.length;j++){
        const a=face[j], b=face[j-1], p=edge[j], q=edge[j-1];
        B.painted.quad(v(a,y-.157),v(a,y-.028),v(b,y-.028),v(b,y-.157));
        paving.quad(v(p,y-.028),v(p,y),v(q,y),v(q,y-.028));
        paving.quad(v(a,y-.028),v(p,y-.028),v(q,y-.028),v(b,y-.028));
      }
      B.painted.seed=3170;
      if(i<2) for(const j of [0,edge.length-1]){
        const [p,q]=j===0 ? [edge[j],back[j]] : [back[j],edge[j]];
        B.painted.quad(v(p,-.025),v(p,y),v(q,y),v(q,-.025));
      }
    }
  }
  B.painted.seed=paintSeed;
  paving.seed=stoneSeed;
}

export function northPatios(B: Builders) {
  const paving = new MeshBuilder(), ring:P2[] = [];
  const {thickness, coping} = patio.face;
  const rise = northPatioY;
  for (const {kind,point,dx,dz,solid,cut} of northEdges) {
    const slab = (target:MeshBuilder,s:number,t:number,d:number,e:number,y:number,h:number) => {
      const [x,z] = point((s+t)/2,(d+e)/2);
      target.obox(x,z,dx,dz,t-s,e-d,y,h);
    };
    ring.push(point(0));
    if (kind==="house") continue;
    for (const [start,end] of solid) {
      // Join adjacent faces under the coping. Never extend across a stair.
      const s = start===0 ? start-.02 : start;
      const t = cut && start===0 ? end : end+.02;
      slab(B.stucco,s,t,0,thickness,-.06,rise-.005);
      if (kind==="face") slab(B.painted,s,t,-coping.overhang,thickness,rise-.005,rise+coping.height);
    }
    if (!cut) continue;
    const {at,width,stair} = cut, end = at+width;
    const run = stair.tread, half = rise/stair.risers;
    ring.push(point(at),point(at,run),point(end,run),point(end));
    // Each of these three private flights has one inset stone tread
    // below the landing. White noses overlap the riser by a few mm.
    slab(B.stucco,at,end,0,run,-.06,half-.004);
    slab(B.stucco,at,end,run,run+.04,half-.006,rise-.004);
    paving.horizontal([point(at),point(at,run),point(end,run),point(end)],half);
    for (const d of [0,run]) {
      const h = d===0 ? half : rise;
      slab(B.painted,at,end,d-.004,d+.052,h-.018,h+.006);
    }
    for (const s of [at-thickness,end]) {
      slab(B.stucco,s,s+thickness,thickness-.002,run,-.06,rise-.005);
      slab(B.painted,s,s+thickness,thickness,run,rise-.005,rise+coping.height);
    }
  }
  paving.horizontal(ring,rise);
  westTerrace(B,paving);
  southTerrace(B,paving);
  return paving;
}

// Project the furniture onto its own landing. The table and chair
// blocks share their dimensions and rotations with the model below.
const nearTable = [0,.2,.70,.70] as const;
const westDining = [.86,.20,1,.9] as const;
const shadeTable = [0,0,.7,.7] as const;
function settingContact(id:string,table:readonly number[],chairs:number[][]) {
  const {at,turn=0}=fronts.furniture.find(f=>f.id===id)!;
  const spans=id==="nw-terrace-bistro" ? ".2,.205" : ".205,.2";
  const theta=turn*Math.PI/180, c=Math.cos(theta), s=Math.sin(theta);
  const [x,z,w,d]=table;
  return `{
    vec2 q=mat2(${c},${s},${-s},${c})*(wp.xz-vec2(${at.join(",")}));
    if(dot(q,q)<6.25){
      contact*=footprint(q-vec2(${x},${z}),vec2(${w/2-.048},${d/2-.048}),.0205,.755);
      ${chairs.map(([u,v])=>`contact*=footprint(q-vec2(${u},${v}),vec2(${spans}),.015,.455);`).join("\n")}
    }
  }`;
}

// IMG_2205 x245–560. Mirror the local frames and foot positions in
// props.ts patioFurniture. Leave the shaded passage and lower treads alone.
function northContact(id:string, body:string) {
  const {at,turn=0}=fronts.furniture.find(f=>f.id===id)!;
  const angle=turn*Math.PI/180, c=Math.cos(angle), s=Math.sin(angle);
  return `{
    vec2 q=mat2(${c},${s},${-s},${c})*(wp.xz-vec2(${at.join(",")}));
    ${body}
  }`;
}

export function northPatioStone() {
  const { table, shade, grey, fire }=stationSetting;
  return pilotMaterial({
    key:"north-patio-stone",
    surface: stoneGLSL + /* glsl */ `
// Soft sky loss under the top and a short, stronger contact at each
// leg. Only modulate diffuse bounce and reflections. Direct shadows
// remain the responsibility of the light's shadow map.
float footprint(vec2 q,vec2 span,float radius,float height){
  vec2 leg=abs(q)-span;
  float foot=length(max(abs(leg)-radius,vec2(0.)));
  float edge=length(max(leg,vec2(0.)));
  float shade=1.-smoothstep(.0,.52*height,edge);
  return (1.-.31*shade)*(.38+.62*smoothstep(.0,.084,foot));
}
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 stone = wp.xz;
  float stonePixel = length(fwidth(stone));
  bool gate = abs(vPSeed-3170.)<.01;
  float facePixel=max(length(dFdx(wp)),length(dFdy(wp)));
  if(gate){
    // Share the apron pattern with the public path. Register each
    // vertical lip to the cut of the stone on the tread directly above.
    float course=floor(wp.y/.15+.5);
    float down=.15*course-wp.y;
    if(course>0.) stone+=vec2(.53,-.78)*(.15*course);
    s.albedo=gateStone(stone,facePixel,step(2.5,course),s.rough,s.height);
    if(wn.y<.5){
      float wash=vnoise(wp*32.);
      float chip=(vnoise(wp*116.)-.5)*(1.-smoothstep(.005,.018,facePixel));
      float lip=1.-smoothstep(.001,.005+.008*wash,down);
      float nick=smoothstep(.56,.83,wash+.62*chip+.17*lip);
      s.albedo*=vec3(.59,.53,.48)*(.76+.49*wash+.65*chip-.29*nick+.48*lip);
      s.height+=.0013*chip-.002*nick-.001*lip;
      s.ao*=.52+.48*smoothstep(.0,.012,.028-down);
    }
    if(course<.5){
      // Continue the ground's IMG_3170 contact around the gate bed
      // where this apron covers the path surface (addGateBed).
      vec2 g=mat2(${GATE.ax},${GATE.cx},${GATE.az},${GATE.cz})*
             (wp.xz-vec2(${GATE.ox},${GATE.oz}));
      float toe=length(vec2(max(0.,-g.x-3.60),g.y-1.775))-.419;
      float grit=vnoise2(wp.xz*31.);
      float dust=(1.-smoothstep(.008,.04+.052*grit,toe))*(.43+.47*grit);
      s.albedo*=1.-dust*vec3(.38,.44,.52);
      s.rough=mix(s.rough,.98,dust);
      // Include both low planters along the stair and pool path.
      ${southBeds.map(line=>line.slice(1).map((b,i)=>`{
        vec2 a=vec2(${line[i].join(",")}), d=vec2(${b.join(",")})-a;
        vec2 q=wp.xz-a;
        toe=min(toe,length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.))-.27);
      }`).join("\n")).join("\n")}
      s.ao*=(.51+.49*smoothstep(.0,.064,toe))*(.76+.24*smoothstep(.0,.29,toe));
    }
  } else s.albedo = brokenStone(stone, stonePixel, s.rough, s.height);
  // Project the chair feet in the same GATE frame as the furniture.
  if(wn.y>.99 && abs(wp.y-${southPatioY.toFixed(3)})<.001 && wp.z>20.) {
    vec2 g = mat2(${GATE.ax},${GATE.cx},${GATE.az},${GATE.cz})*
             (wp.xz-vec2(${GATE.ox},${GATE.oz}));
    float contact=footprint(g-vec2(${table.join(",")}),vec2(.375,.84),.023,.755);
    vec2 seat=abs(g-vec2(${table.join(",")}))-vec2(.73,0.);
    contact*=footprint(seat,vec2(.2,.23),.0125,.45);
    contact*=footprint(seat-vec2(0.,.60),vec2(.2,.23),.0125,.45);
    float mast=min(length(max(abs(g-vec2(${shade.join(",")}))-.215,vec2(0.))),
                   length(max(abs(g-vec2(${grey[0].toFixed(2)},${grey[1]}))-.215,vec2(0.))));
    contact*=.40+.60*smoothstep(.0,.084,mast);
    contact*=.46+.54*smoothstep(.13,.30,length(g-vec2(${fire.join(",")})));
    // Indirect shadow from the tabletop. At sunset the light comes
    // mainly from the western sky over the hedge. Project a short soft
    // silhouette towards the gate, retaining individual foot contacts.
    float low=1.-smoothstep(.14,.48,uSunDir.y);
    vec2 offset=g-vec2(${table.join(",")})+low*vec2(-.08,.48);
    float covered=length(max(abs(offset)-vec2(.36,.81),vec2(0.)));
    contact*=1.-(.25+.26*low)*(1.-smoothstep(0.,.49,covered));
    s.ao*=contact;
  }
  if(wn.y>.99 && abs(wp.y-${northPatioY.toFixed(3)})<.001) {
    float root=length(wp.xz-vec2(-175.35,7.));
    float contact=.38+.62*smoothstep(.19,.38,root);
    ${northContact("np-patio-parasol",`
      float edge=length(max(abs(q)-.21,vec2(0.)));
      contact*=.40+.60*smoothstep(.0,.084,edge);`)}
    ${northContact("np-patio-armchair",`
      contact*=footprint(q,vec2(.21),.015,.46);`)}
    ${northContact("np-patio-dining-a",`
      if(dot(q,q)<3.24) {
        contact*=footprint(q,vec2(.84,.39),.02,.755);
        // Symmetric rows, three seats per side at 0.55 m centres.
        vec2 seat=abs(q)-vec2(.0,.75);
        contact*=footprint(seat,vec2(.21),.015,.46);
        contact*=footprint(seat-vec2(.55,0.),vec2(.21),.015,.46);
      }`)}
    s.ao*=contact;
  }
  if(wn.y>.99 && abs(wp.y-${westPatioY.toFixed(3)})<.001) {
    float contact=1.;
    ${settingContact("nw-terrace-table",nearTable,[[0,-.42]])}
    ${settingContact("nw-terrace-dining",westDining,[[.61,-.55],[1.11,-.55],[.61,.95],[1.11,.95]])}
    ${settingContact("nw-terrace-bistro",shadeTable,[[-.62,0],[.62,0]])}
    float base=length(max(abs(wp.xz-vec2(-191.7,15.9))-.215,vec2(0.)));
    s.ao*=contact*(.40+.60*smoothstep(.0,.084,base));
  }
  // Only the six vertical riser faces have tile UVs. IMG_2204 and
  // 2206 show a fine blue/cream lattice under each terracotta edge.
  // Filter it towards its mean beyond the pool to avoid sparkling.
  vec2 tile=uv*vec2(1.,1.25);
  vec2 p=abs(fract(tile)-.5);
  vec2 pixel=fwidth(tile);
  // Only the folded canopy is above the highest landing in this batch.
  // Warm unbleached cloth, with a darker valley down each pleat.
  if(wp.y>1.5) {
    vec2 radial=wp.xz-vec2(-191.7,15.9);
    float fold=dot(normalize(radial),normalize(wn.xz));
    float weave=vnoise2(vec2(wp.y,length(radial))*142.);
    s.albedo=vec3(.79,.72,.61)*(.63+.37*smoothstep(.36,.93,fold))*(.95+.09*weave);
    s.rough=.91;
    s.height=.00035*weave;
  } else if(!gate && abs(wn.y)<.5) {
    float w=clamp(.48*length(pixel),.008,.42);
    float lattice=abs(p.x+p.y-.5);
    float line=1.-smoothstep(.10-w,.10+w,lattice);
    float dotMask=1.-smoothstep(.12-w,.12+w,length(p));
    float grout=1.-smoothstep(.018-w,.018+w,.5-max(p.x,p.y));
    vec3 glaze=mix(vec3(.035,.083,.188),vec3(.71,.651,.537),max(line,dotMask));
    glaze=mix(glaze,vec3(.37,.32,.26),grout);
    glaze=mix(glaze,vec3(.308,.313,.327),smoothstep(.22,.60,length(pixel)));
    // Shaded joint below a worn clay edge, both integrated over
    // the pixel footprint even at a grazing viewing angle.
    float f=max(.008,pixel.y);
    float edge=clamp(.5+(tile.y-1.)/f,0.,1.);
    float shadow=clamp(.5+(tile.y-.925)/f,0.,1.)-edge;
    float wear=clamp(.5+(tile.y-1.19)/f,0.,1.);
    vec3 clay=mix(vec3(.40,.133,.092),vec3(.54,.196,.12),
      hash21(vec2(floor(tile.x*.5),floor(wp.y*6.-uv.y+.5))));
    s.albedo=glaze*(1.-edge-.53*shadow)+clay*edge+vec3(.22,.16,.115)*wear;
    s.rough=mix(.53,.81,edge);
    s.height=0.;
  }
  return s;
}`,
  });
}

// IMG_2204 / 2206 share a station. Use the recorded turns, the Inspect
// furniture dimensions and the pilot landing datum. Offsets within the
// private patio and the cloth folds are provisional.
function furnishWest(B: Builders, floor: number, cloth: MeshBuilder) {
  const white = B.painted;
  function setting(id:string) {
    const {at,turn=0} = fronts.furniture.find(f=>f.id===id)!;
    const angle=turn*Math.PI/180, c=Math.cos(angle), s=Math.sin(angle);
    // x along the frontage, z towards the pool.
    function post(x:number,z:number,w:number,d:number,y:number,h:number) {
      const cx=at[0]+c*x+s*z, cz=at[1]-s*x+c*z;
      white.obox(cx,cz,c,-s,w,d,floor+y,floor+h);
      // obox omits the underside. The eye on the apron is just 0.62 m
      // above this terrace, so the underside of the table is visible.
      if(y>0) {
        const corner=(u:number,v:number):V3=>
          [cx+(u*c*w+v*s*d)/2,floor+y,cz+(v*c*d-u*s*w)/2];
        white.quad(corner(-1,-1),corner(1,-1),corner(1,1),corner(-1,1));
      }
    }
    function table(x:number,z:number,w:number,d:number) {
      for (const side of [-1,1]) {
        for (const end of [-1,1])
          post(x+side*(w/2-.048),z+end*(d/2-.048),.041,.041,0,.728);
        post(x,z+side*(d/2-.048),w-.112,.032,.667,.725);
        post(x+side*(w/2-.048),z,.032,d-.112,.667,.725);
      }
      // Powder-coated edge around narrow open joints.
      const n=8, step=(w-.06)/n;
      for (const side of [-1,1]) {
        post(x+side*(w/2-.015),z,.03,d,.725,.755);
        post(x,z+side*(d/2-.015),w-.06,.03,.725,.755);
      }
      for (let i=0;i<n;i++) post(x+(i-3.5)*step,z,step-.004,d-.06,.726,.754);
    }
    function chair(x:number,z:number,side:number,across=false) {
      const rail=(u:number,v:number,w:number,d:number,y:number,h:number)=>
        across ? post(x+v*side,z+u,d,w,y,h) : post(x+u,z+v*side,w,d,y,h);
      for(const end of [-1,1]) {
        rail(end*.205,-.2,.03,.03,0,.42);
        rail(end*.205,.20,.03,.03,0,.865);
      }
      rail(0,0,.46,.46,.42,.455);
      for(let i=0;i<5;i++) {
        const y=.485+i*.08;
        rail(0,.20,.397,.022,y,y+.057);
      }
    }
    return {table,chair};
  }

  // IMG_2206 x1040–1120. A single back shows between the small table
  // and the shutters. Bring the table forward to leave its chair clear
  // of the trim. The folded parasol retains the evidence anchor.
  const near=setting("nw-terrace-table");
  near.table(...nearTable);
  near.chair(0,-.42,-1);
  const [x,z]=fronts.furniture.find(f=>f.id==="nw-terrace-folded-parasol")!.at;
  white.obox(x,z,1,0,.43,.43,floor,floor+.075);
  white.obox(x,z,1,0,.042,.042,floor+.075,floor+2.54);
  white.obox(x,z,1,0,.076,.076,floor+2.51,floor+2.56);
  // Eight pleats flare from the crown to alternating hem lengths.
  const crease=(i:number,y:number,r:number):V3=>{
    const t=i*Math.PI/8;
    return [x+r*Math.cos(t),floor+y,z+r*Math.sin(t)];
  };
  const hem=(i:number)=>crease(i,i%2 ? 1.17 : 1.08,i%2 ? .117 : .169);
  const shoulder=(i:number)=>crease(i,2.2,i%2 ? .054 : .080);
  const crown=(i:number)=>crease(i,2.52,.032);
  for(let i=0;i<16;i++) {
    // The raised hem exposes the lower folds toward the pole.
    cloth.quad(hem(i),hem(i+1),crease(i+1,1.26,.020),crease(i,1.26,.020));
    cloth.quad(hem(i),shoulder(i),shoulder(i+1),hem(i+1));
    cloth.quad(shoulder(i),crown(i),crown(i+1),shoulder(i+1));
  }

  // IMG_2204 x150–220. The cast centre at the untraced end would put
  // two chairs through the return. Set the whole group inside the wall.
  const dining=setting("nw-terrace-dining");
  dining.table(...westDining);
  for (const side of [-1,1])
    for (const offset of [-.25,.25]) dining.chair(.86+offset,.20+side*.75,side);

  // IMG_2204 x700–750, beneath the striped shade.
  const bistro=setting("nw-terrace-bistro");
  bistro.table(...shadeTable);
  for (const side of [-1,1]) bistro.chair(.62*side,0,side,true);
}
