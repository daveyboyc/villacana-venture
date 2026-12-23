import terraces from "../../../data/raised_terraces.json";
import type { P2 } from "../util/geom";
import { MeshBuilder, type V3 } from "../util/mesh";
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
      const n = Math.round(width/step);
      paving.quadUV(at(0,d-.002,y),at(width,d-.002,y),at(width,d-.002,y+step),at(0,d-.002,y+step),
        [0,0],[n,0],[n,1],[0,1]);
    }
    // Right handrail, anchored to the first tread, middle and landing.
    const u=width-.08, start=.12, finish=run+.35;
    const yAt=(d:number)=>step+.9+(rise-step)*(d-start)/(finish-start);
    for(const d of [start,run/2,finish]){
      const base=step*Math.min(stair.risers,1+Math.floor(d/stair.tread));
      slab(B.ironB,u-.02,u+.02,d-.02,d+.02,base-.004,yAt(d));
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
  return paving;
}

export function northPatioStone() {
  return pilotMaterial({
    key:"north-patio-stone",
    surface: stoneGLSL + /* glsl */ `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = brokenStone(wp.xz, length(fwidth(wp.xz)), s.rough, s.height);
  // Only the six vertical riser faces have tile UVs. Match the
  // red ground, blue diamonds and cream dots in Inspect's riserTiles.
  vec2 p=abs(fract(uv)-.5);
  float w=clamp(length(fwidth(uv))*.42,.01,.4);
  if(abs(wn.y)<.5) {
    float blue=1.-smoothstep(.406-w,.406+w,p.x+p.y);
    float dots=min(length(p)-.11,length(.5-p)-.14);
    float seam=.5-max(p.x,p.y);
    s.albedo=mix(vec3(.392,.038,.024),vec3(.019,.070,.254),blue);
    s.albedo=mix(s.albedo,vec3(.863,.791,.645),1.-smoothstep(-w,w,min(dots,seam-.014)));
    s.rough=.55;
    s.height=0.;
  }
  return s;
}`,
  });
}
