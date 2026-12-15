import { Group, Mesh, type Material } from "three";
import beds from "../../../../data/cervantes_lane_edges.json";
import east from "../../../../data/cervantes_east_structure.json";
import { MeshBuilder, type V3 } from "../../util/mesh";
import { slab } from "../../util/solid";
import type { Mats } from "../../scene/materials";
import { point } from "../W1/plan";
import { crest, end, foot, level, lower, risers, split, start } from "./plan";

export function buildE1(m: Mats, terrain: Material) {
  const group = new Group();
  group.name = "E1";
  const batches = new Map<Material, MeshBuilder>();
  function batch(mat: Material) {
    if (!batches.has(mat)) batches.set(mat,new MeshBuilder());
    return batches.get(mat)!;
  }
  function v(s:number,o:number,y:number):V3 {
    const [x,z] = point(s,o);
    return [x,y,z];
  }
  function box(mat:Material,a:number,b:number,l:number,r:number,y:number,h:number,k=h) {
    slab(batch(mat),[v(a,l,h),v(a,r,h),v(b,r,k),v(b,l,k)],0,y);
  }
  // Four sloping verges and a continuous substrate under the paving. Restore
  // B0 zero at the perimeter. Foundation below the unchanged registry mass.
  const y = lower-.04;
  const base = batch(terrain);
  const outer = [v(start,-6,0),v(start,3,0),v(130,3,0),v(130,-6,0)];
  const inner = [v(start+.5,-5,y),v(start+.5,2,y),v(128,2,y),v(128,-5,y)];
  for(let i=0;i<4;i++) {
    const j=(i+1)%4;
    base.quad(outer[i],outer[j],inner[j],inner[i]);
  }
  base.quad(inner[0],inner[1],inner[2],inner[3]);
  box(m.stucco,97.58,108.64,.856,2.1,-.4,.002);
  const tile=m.terracotta;
  box(tile,start,crest,-.95,.95,-.4,0);
  box(tile,crest,foot,split,.95,-.4,0,lower);
  // IMG_2448–49. White risers below exposed aggregate nosings.
  for (const [i,a] of [crest,risers[1],risers[0]].entries()) {
    const b=[risers[1],risers[0],foot][i];
    const top=level((a+b)/2,-.4);
    box(m.stucco,a,b,-.95,split,-.4,top-.032);
    const edge=i===2?b:b-.085;
    box(tile,a,edge,-.95,split,top-.032,top);
    if(edge<b) box(m.coping,edge,b,-.95,split,top-.032,top);
  }
  box(tile,foot,96.6,-.95,.95,-.4,lower);
  box(tile,94.6,96.6,-2,-.95,-.4,lower);
  box(tile,96.6,128,-.95,.95,-.4,lower);
  box(m.lawnLime,96.6,110.75,-4.8,-.95,-.4,lower);
  const wall=east.gardenWall;
  box(m.stucco,...pair(wall.s),-4.76,-4.54,-.4,lower+wall.heightStart,lower+wall.heightEnd);
  box(m.stucco,...pair(wall.s),-4.23,-4.07,-.4,lower+.15,lower+.38);
  box(m.stucco,start,78.2,1.25,1.45,-.4,1.85);
  box(m.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+level(93,.6));
  for(const bed of beds.planters) {
    const [a,b]=bed.s;
    if(a<71 || b>end) continue;
    const [l,r]=[...bed.o].sort((a,b)=>a-b);
    const top=(s:number)=>level(s,l)+bed.height;
    box(m.stucco,a,b,l,r,-.4,top(a),top(b));
    if(bed.coping==="brick") box(m.terracotta,a,b,l-.015,r+.015,top(a),top(a)+.038);
  }
  // A private side flight, excluded from public movement.
  const pillar=east.seatPillar;
  box(m.stucco,...pair(pillar.s),-1.8,-.95,-.4,lower+pillar.seatHeight);
  box(m.stucco,...pair(pillar.s),-1.8,-1.37,lower+pillar.seatHeight,lower+pillar.pillarHeight);
  box(m.stucco,118.56,119.29,-1.8,-1.37,lower+pillar.pillarHeight,lower+pillar.crestHeight);
  const stair=east.brickSteps;
  for(let i=0;i<stair.risers;i++) {
    const r=-.95-i*.28;
    const h=lower+stair.totalRise*(i+1)/stair.risers;
    box(m.stucco,...pair(stair.s),r-.28,r,-.4,h-.036);
    box(m.terracotta,...pair(stair.s),r-.28,r+.015,h-.036,h);
  }
  box(m.terracotta,...pair(stair.s),-2.18,-1.79,-.4,lower+stair.totalRise);
  for(const [mat,b] of batches) {
    const mesh = new Mesh(b.build(),mat);
    mesh.receiveShadow = true;
    mesh.castShadow = mat!==terrain;
    mesh.name="E1-"+mat.name;
    group.add(mesh);
  }
  return group;
}

function pair(s:number[]):[number,number] {return [s[0],s[1]];}
