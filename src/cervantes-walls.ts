import * as THREE from "three";
import layout from "../data/cervantes_patio_walls.json";
import east from "../data/cervantes_east_hedge.json";
import { closestOnSegment } from "./geom";
import { barrierRings, roadHeight } from "./boundaries";
import { WALL_FOOT } from "./wall-foot";
import { plasterMaterial } from "./materials";
import type { Boundary, BoundaryReference, Vec2 } from "./types";

// A retired wall stays in the data as a tombstone for the evidence graph, but is neither drawn nor solid.
export const cervantesPatioWalls=[...layout.walls,...east.walls].filter(w=>!(w as {retired?:unknown}).retired).map(w=>({...w,points:w.points as Vec2[]}));
export const cervantesWallOpenings=layout.openings.map(o=>({...o,ring:o.ring as Vec2[]}));
export function inCervantesWallReview(x:number,z:number):boolean {
  const [a,b]=layout.review.points;
  // The kerb on this line is retired, but the photos show planting and a door path here, so generated walls stay off it.
  const [c,d]=east.walls[0].points;
  return closestOnSegment(x,z,a[0],a[1],b[0],b[1]).d<=layout.review.width/2 || closestOnSegment(x,z,c[0],c[1],d[0],d[1]).d<1.3;
}
export const cervantesPatioWallRings=():Vec2[][]=>barrierRings(cervantesPatioWalls as Boundary[]);

/** Ground levels follow the checked ramp; geometry and collision use the same lines. */
export function addCervantesPatioWalls(scene:THREE.Scene,reference:BoundaryReference):void {
  const road=reference.roads.find(r=>r.id==="cervantes");if(!road)return;
  const plaster=plasterMaterial("#fffdf5",THREE.DoubleSide);
  for(const wall of cervantesPatioWalls) for(let i=0;i<wall.points.length-1;i++) {
    const a=wall.points[i],b=wall.points[i+1],length=Math.hypot(b[0]-a[0],b[1]-a[1]);
    const cuts=Math.max(1,Math.ceil(length)); // Preserve the ramp's slope under the wall.
    const nx=(b[1]-a[1])/length*wall.thickness/2,nz=-(b[0]-a[0])/length*wall.thickness/2;
    const positions:number[]=[],uvs:number[]=[];
    const quad=(p:number[],q:number[],r:number[],s:number[])=>{for(const v of [p,q,r,p,r,s]){positions.push(...v);uvs.push(v[0]+v[2],v[1]);}};
    for(let j=0;j<cuts;j++) {
      const t=j/cuts,u=(j+1)/cuts,ax=a[0]+(b[0]-a[0])*t,az=a[1]+(b[1]-a[1])*t,bx=a[0]+(b[0]-a[0])*u,bz=a[1]+(b[1]-a[1])*u;
      // Heights are above the lane surface, which referenceGroundHeight lays 0.06 m over the ground at the
      // stored 0.27 road height; adding the raw 0.27 drew every wall 0.21 m too tall (17 Nov 2026).
      const lane=(x:number,z:number)=>roadHeight(road,x,z).height-0.27+0.06;
      const rise=((wall as {raise?:number}).raise??0)+wall.height,topA=lane(ax,az)+rise,topB=lane(bx,bz)+rise;
      const bottomA=Math.min(0,topA-rise)-WALL_FOOT,bottomB=Math.min(0,topB-rise)-WALL_FOOT;
      quad([ax+nx,bottomA,az+nz],[bx+nx,bottomB,bz+nz],[bx+nx,topB,bz+nz],[ax+nx,topA,az+nz]);
      quad([bx-nx,bottomB,bz-nz],[ax-nx,bottomA,az-nz],[ax-nx,topA,az-nz],[bx-nx,topB,bz-nz]);
      quad([ax+nx,topA,az+nz],[bx+nx,topB,bz+nz],[bx-nx,topB,bz-nz],[ax-nx,topA,az-nz]);
      if(j===0)quad([ax-nx,bottomA,az-nz],[ax+nx,bottomA,az+nz],[ax+nx,topA,az+nz],[ax-nx,topA,az-nz]);
      if(j===cuts-1)quad([bx+nx,bottomB,bz+nz],[bx-nx,bottomB,bz-nz],[bx-nx,topB,bz-nz],[bx+nx,topB,bz+nz]);
    }
    const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(positions,3));g.setAttribute("uv",new THREE.Float32BufferAttribute(uvs,2));g.computeVertexNormals();
    const mesh=new THREE.Mesh(g,plaster);mesh.name=wall.id;mesh.castShadow=mesh.receiveShadow=true;scene.add(mesh);
  }
}
