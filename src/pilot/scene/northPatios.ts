import terraces from "../../../data/raised_terraces.json";
import type { P2 } from "../util/geom";
import { MeshBuilder } from "../util/mesh";
import type { Builders } from "./architecture";
import { stoneGLSL } from "../render/materials/paving";
import { pilotMaterial } from "../render/materials/common";

// IMG_2204/2205. Mirror the existing Inspect surface in Elena metres.
// Only the *rise* transfers to the pilot. No public path enters this floor.
const patio = terraces.terraces.find(t => t.id === "north-pool-north-patios")!;
const { outline, openings, rise, face } = patio;
export const northPatioY = rise;
export const planting = patio.planting!;
export const northEdges = patio.edges.map(({kind},i) => {
  const a = outline[i], b = outline[(i+1)%outline.length];
  const len = Math.hypot(b[0]-a[0],b[1]-a[1]);
  const dx = (b[0]-a[0])/len, dz = (b[1]-a[1])/len;
  // The frontage runs west to east. Positive setback is into the garden.
  const point = (s:number, setback=0):P2 =>
    [a[0]+dx*s+dz*setback,a[1]+dz*s-dx*setback];
  const cut = openings.find(o => o.edge===i);
  const solid: P2[] = cut ? [[0,cut.at],[cut.at+cut.width,len]] : [[0,len]];
  return {kind,point,dx,dz,len,solid,cut,rise};
});

export function northPatios(B: Builders) {
  const paving = new MeshBuilder(), ring:P2[] = [];
  const {thickness, coping} = face;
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
  return paving;
}

export function northPatioStone() {
  return pilotMaterial({
    key:"north-patio-stone",
    surface: stoneGLSL + /* glsl */ `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = brokenStone(wp.xz, length(fwidth(wp.xz)), s.rough, s.height);
  return s;
}`,
  });
}
