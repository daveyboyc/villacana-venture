import * as THREE from "three";
import f from "../data/middle_pool_south_gate.json";
import {photoTexture, plasterMaterial } from "./materials";
import type { Vec2 } from "./types";
import { addLaneFrontages,laneFrontageRings,LANE_PAVING_LIFT } from "./middle-pool-lane-frontages";
import {addSouthBenchPlanting} from "./middle-south-planting";
import { addSprites } from "./sprites";
import {roundedBedRing,planterBed} from './planter-bed';
import {addEntranceBeds,entranceBedRings} from './entrance-planters';
import {routeClearance} from './route-clearance';
import {siteY} from './terrain';

/** How far the forecourt stone stands above the ground where the ground rises past the flat slab. */
const STONE_LIFT=.03;
/** Over its last half metre the stone comes up to the lane's tiles, so the two meet flush under the arch. */
const JOIN=.5;

// Local +along points south into the lane; +across is the planter on the photo's right.
export const middleSouthAt = (along: number, across = 0): Vec2 => [f.center[0]+f.forward[0]*along-f.forward[1]*across,f.center[1]+f.forward[1]*along+f.forward[0]*across];
export const middleSouthRect = (a:number,b:number,c:number,d:number):Vec2[] => [middleSouthAt(a,c),middleSouthAt(b,c),middleSouthAt(b,d),middleSouthAt(a,d)];
export const middleSouthForecourtRing = (): Vec2[] => middleSouthRect(...f.forecourt.along as [number,number],...f.forecourt.across as [number,number]);
export const middleSouthPlanterParts=()=>[[f.planter.along[0],f.bench.along[0]],[f.bench.along[1],f.planter.along[1]]].map(([a,b])=>roundedBedRing(f.planter.across[0],a,f.planter.across[1],b,f.planter.cornerRadius));

/** Remove only the paved forecourt from a visual road ribbon. Route axes, levels and collision stay shared. */
export function outsideMiddleSouthForecourt(ring: Vec2[]): Vec2[][] {
 const local = ring.map(([x,z]):Vec2 => [(x-f.center[0])*f.forward[0]+(z-f.center[1])*f.forward[1],-(x-f.center[0])*f.forward[1]+(z-f.center[1])*f.forward[0]]);
 const [a,b]=f.forecourt.along,[c,d]=f.forecourt.across;
 if(local.every(p=>p[0]<a)||local.every(p=>p[0]>b)||local.every(p=>p[1]<c)||local.every(p=>p[1]>d))return [ring];
 const clip=(poly:Vec2[],axis:number,bound:number,sign:number):Vec2[]=>{
  const out:Vec2[]=[];
  for(let i=0;i<poly.length;i++) {
   const p=poly[i],q=poly[(i+1)%poly.length],dp=sign*(p[axis]-bound),dq=sign*(q[axis]-bound);
   if(dp>=0)out.push(p);
   if((dp>=0)!==(dq>=0)){const t=dp/(dp-dq);out.push([p[0]+t*(q[0]-p[0]),p[1]+t*(q[1]-p[1])]);}
  }
  return out;
 };
 // Each convex ribbon triangle is partitioned into disjoint outside pieces.
 const result:Vec2[][]=[];
 for(const ids of THREE.ShapeUtils.triangulateShape(local.map(p=>new THREE.Vector2(...p)),[])) {
  let inside=ids.map(i=>local[i]);
  for(const [axis,bound,sign] of [[0,a,1],[0,b,-1],[1,c,1],[1,d,-1]]) {
   const outside=clip(inside,axis,bound,-sign);
   const area=Math.abs(outside.reduce((sum,p,i)=>{const q=outside[(i+1)%outside.length];return sum+p[0]*q[1]-q[0]*p[1];},0))/2;
   if(area>1e-8)result.push(outside.map(([along,across])=>middleSouthAt(along,across)));
   inside=clip(inside,axis,bound,sign);
   if(!inside.length)break;
  }
 }
 return result;
}
export function middleSouthRings(includeLaneBeds=true):Vec2[][] {
 const w=f.opening/2,p=f.pier,s=f.bench,panel=f.panel;
 // Leaves are fixed open into the courtyard against the planter; the wall bench is set back past them, outside the through route.
 return [-1,1].flatMap(side=>{const c=side*(w+p/2);return [middleSouthRect(-p/2,p/2,c-p/2,c+p/2),middleSouthRect(-f.leafLength,0,side*w-.025,side*w+.025)];}).concat([
  ...middleSouthPlanterParts().map(ring=>ring.map(([c,a])=>middleSouthAt(a,c))),
  middleSouthRect(s.along[0],s.along[1],s.plinth.across[0],s.seat.across[1]),
  middleSouthRect(...panel.wallAlong as [number,number],panel.across,panel.across+.16),
  middleSouthRect(...f.returnWall.along as [number,number],...f.returnWall.across as [number,number]),
  ...(includeLaneBeds?laneFrontageRings():[]),
  ...entranceBedRings('pool'),
 ]);
}
export function addMiddleSouthGate(scene:THREE.Scene):void {
 addLaneFrontages(scene);
 addEntranceBeds(scene,'pool',!scene.userData.layoutOnly,true,(x,z,r)=>routeClearance(scene.userData.protectedRoutes??[],x,z,r));
 const group=new THREE.Group();group.position.set(f.center[0],.06,f.center[1]);
 // Reflect across so local x follows photo-right while local z follows the lane.
 group.rotation.y=Math.atan2(f.forward[0],f.forward[1]);group.scale.x=-1;
 const plaster=plasterMaterial("#fffdf5"),iron=new THREE.MeshStandardMaterial({color:"#202823",roughness:.6,metalness:.45}),stone=new THREE.MeshStandardMaterial({color:"#ffffff",map:photoTexture("crazy-paving"),roughness:1});
 const box=(a:number,c:number,w:number,h:number,d:number,y:number,mat:THREE.Material)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(c,y+h/2,a);group.add(m);return m;};
 const w=f.opening/2,p=f.pier;
 for(const side of [-1,1]) {
  box(0,side*(w+p/2),p,f.height+.2,p,0,plaster);
  for(const a of [-f.leafLength,0])box(a,side*w,.035,f.height-.08,.035,0,iron);
  for(const y of [.06,.78,1.38,f.height-.08])box(-f.leafLength/2,side*w,.04,.035,f.leafLength,y,iron);
  for(let n=1;n<8;n++)box(-n*f.leafLength/8,side*w,.018,f.height-.08,.018,0,iron);
  // IMG_2334: a pointed lozenge round the middle bar, reaching the rails above and below.
  for(const curl of [-1,1]){
   const points=Array.from({length:29},(_,i)=>{const t=i/28;return new THREE.Vector3(side*w,.8+t*.59,-f.leafLength/2+curl*.115*Math.sin(t*Math.PI)**.8);});
   group.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),28,.012,5,false),iron));
  }
 }
 const shape=new THREE.Shape();shape.moveTo(-w-p,f.height);shape.lineTo(w+p,f.height);shape.lineTo(w+p,f.height+.2);shape.quadraticCurveTo(0,f.height+.2+2*f.crownRise,-w-p,f.height+.2);shape.closePath();
 const head=new THREE.Mesh(new THREE.ExtrudeGeometry(shape,{depth:f.headDepth,bevelEnabled:false,curveSegments:24}),plaster);head.position.z=-f.headDepth/2;group.add(head);
 const r=f.returnWall;box((r.along[0]+r.along[1])/2,(r.across[0]+r.across[1])/2,r.across[1]-r.across[0],r.height,r.along[1]-r.along[0],0,plaster);
 const b=f.planter,s=f.bench,bm=(s.along[0]+s.along[1])/2,bl=s.along[1]-s.along[0];
 for(const ring of middleSouthPlanterParts())planterBed(group,ring,b.height,b.wall,plaster,'middle-south-bench-planter',0);
 // IMG_2335: a seat-height block recessed into the planter, with a low plinth in front of it.
 for(const part of [s.seat,s.plinth])box(bm,(part.across[0]+part.across[1])/2,part.across[1]-part.across[0],part.height,bl,0,plaster);
 // IMG_2192: pale vented utility box standing in the planter; services unknown.
 const cabinet=f.cabinet,paint=new THREE.MeshStandardMaterial({color:'#e5e6dc',roughness:.9});
 const [front,back]=cabinet.across,mid=(front+back)/2,top=cabinet.bottom+cabinet.height;
 box(cabinet.along,mid,back-front,cabinet.height,cabinet.width,cabinet.bottom,paint).userData.component='bench-end-cabinet';
 box(cabinet.along,mid,back-front+.06,.04,cabinet.width+.06,top,paint);
 const ventPaint=new THREE.MeshStandardMaterial({color:'#a5ada4',roughness:1});
 for(const y of [cabinet.bottom+.12,top-.26])for(let n=0;n<6;n++)box(cabinet.along,front-.002,.006,.008,cabinet.width*.6,y+n*.026,ventPaint);
 const panel=f.panel,pa=(panel.along[0]+panel.along[1])/2;
 box((panel.wallAlong[0]+panel.wallAlong[1])/2,panel.across+.08,.16,panel.wallHeight,panel.wallAlong[1]-panel.wallAlong[0],0,plaster);
 const canvas=document.createElement("canvas");canvas.width=384;canvas.height=256;const g=canvas.getContext("2d")!;
 g.fillStyle="#f4f3ee";g.fillRect(0,0,384,256);
 // Figure tiles along the top, bottom and gate-side edge (column 5 lands there once the group is mirrored); plain white tiles inside. The far edge is hidden by a cypress in the photo.
 for(let y=0;y<4;y++)for(let x=0;x<6;x++) {
  const border=y===0||y===3||x===5;g.strokeStyle="#c9c8bd";g.lineWidth=2;g.strokeRect(x*64,y*64,64,64);
  if(border){g.fillStyle="#e2c75a";g.fillRect(x*64+1,y*64+1,62,62);g.fillStyle="#5d8f3c";g.fillRect(x*64+1,y*64+1,62,10);g.fillStyle="#1f3f95";g.beginPath();g.arc(x*64+32,y*64+34,22,0,Math.PI*2);g.fill();g.fillStyle="#f2efe4";g.beginPath();g.ellipse(x*64+32,y*64+34,7,13,.3,0,Math.PI*2);g.fill();}
 }
 const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;
 box(pa,panel.across-.006,.012,panel.height,panel.width,panel.bottom,new THREE.MeshStandardMaterial({map:texture,roughness:.8}));
 // Original gate paving is extended as a bounded surface, not a new raised slab.
 const paving=f.forecourt,[near,far]=[paving.along[0],paving.along[1]];
 // Flat as before, but rising with the ground beside the planter, where grass used to come up through the slab.
 const floor=(a0:number,a1:number,c0:number,c1:number)=>{
  const g=new THREE.PlaneGeometry(c1-c0,a1-a0,Math.ceil((c1-c0)/.1),Math.ceil((a1-a0)/.1)).rotateX(-Math.PI/2).translate((c0+c1)/2,0,(a0+a1)/2);
  const p=g.getAttribute("position"),uv=g.getAttribute("uv");
  for(let i=0;i<p.count;i++){
   const c=p.getX(i),a=p.getZ(i);
   p.setY(i,Math.max(.02,siteY(...middleSouthAt(a,c))+THREE.MathUtils.lerp(STONE_LIFT,LANE_PAVING_LIFT,THREE.MathUtils.smoothstep(a,far-JOIN,far))-group.position.y));
   // The stone picture is laid in metres, at the same scale as the paths that meet it.
   uv.setXY(i,c-paving.across[0],far-a);
  }
  g.computeVertexNormals();group.add(new THREE.Mesh(g,stone));
 };
 floor(near,far,paving.across[0],paving.across[1]);
 // The stone runs on under the planter, so nothing shows along its foot or round its corners (IMG_2334).
 floor(f.planter.along[0]+f.planter.cornerRadius,far,paving.across[1],f.planter.across[0]+f.planter.cornerRadius+.06);
 const lid=f.cover;box(lid.along,lid.across,lid.width,.012,lid.length,.023,new THREE.MeshStandardMaterial({color:"#7a463b",roughness:.9}));
 const drain=f.drain;box(drain.along,drain.across,drain.width,.02,drain.length,.023,iron);
 for(let a=-drain.length/2+.04;a<drain.length/2;a+=.055)box(drain.along+a,drain.across,drain.width-.035,.012,.015,.045,new THREE.MeshStandardMaterial({color:"#65716d"}));
 group.traverse(m=>{m.name=f.id;m.userData.noDrape=true;if(m instanceof THREE.Mesh)m.castShadow=m.receiveShadow=true;});scene.add(group);
 if(!scene.userData.layoutOnly) {
  addSouthBenchPlanting(scene);
  const hedge=new THREE.Scene();hedge.userData={...scene.userData};
  const h=f.hedge,places=[];
  for(let a=h.along[0];a<=h.along[1]+1e-6;a+=h.spacing){const [x,z]=middleSouthAt(a,h.across);places.push({x,z,scale:h.spriteScale});}
  addSprites(hedge,"hedge",places);
  hedge.name=h.id;hedge.scale.y=h.heightScale;hedge.position.y=.06;
  hedge.traverse(m=>{m.userData.noDrape=true;});scene.add(hedge);
 }
}
