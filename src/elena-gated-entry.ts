import * as THREE from "three";
import entry from "../data/elena_gated_entry.json";
import walkway from "../data/elena_walkway.json";
import { elenaFloorCanvas, FLOOR_UNITS } from "./elena-walkway-canvas";
import { plasterMaterial } from "./materials";
import { segmentStrip as strip } from "./mesh-kit";
import { addSprites } from "./sprites";
import type { Vec2 } from "./types";

export const elenaEntry = entry;
export const elenaEntryRing = entry.ring as Vec2[];
const [a,b] = entry.points as Vec2[];
const length = Math.hypot(b[0]-a[0],b[1]-a[1]);
const along: Vec2 = [(b[0]-a[0])/length,(b[1]-a[1])/length];
const at = (offset:number):Vec2 => [(a[0]+b[0])/2+along[0]*offset,(a[1]+b[1])/2+along[1]*offset];
/** The closed private gates are solid; no wall crosses the covered passage. */
export const elenaEntryRings = ():Vec2[][] => [strip(a,b,entry.thickness)];
export function addElenaGatedEntry(scene:THREE.Scene):void {
 const plaster=plasterMaterial("#fffdf5"),iron=new THREE.MeshStandardMaterial({color:"#202622",roughness:.8});
 const slab=(p:Vec2,q:Vec2,h:number,w:number,y:number,mat:THREE.Material)=>{
  const mesh=new THREE.Mesh(new THREE.BoxGeometry(Math.hypot(q[0]-p[0],q[1]-p[1]),h,w),mat);
  mesh.position.set((p[0]+q[0])/2,y+h/2,(p[1]+q[1])/2);mesh.rotation.y=-Math.atan2(q[1]-p[1],q[0]-p[0]);
  mesh.name=entry.id;mesh.castShadow=mesh.receiveShadow=true;scene.add(mesh);
 };
 // Two piers and a centre mullion, with a shallow shaped white lintel above.
 for(const offset of [-1.06,0,1.06])slab(at(offset-entry.pierWidth/2),at(offset+entry.pierWidth/2),entry.height,entry.thickness,0,plaster);
 for(const side of [-1,1]){
  const lo=side<0?-.9:.16,hi=side<0?-.16:.9;
  for(let o=lo+.06;o<hi;o+=.14)slab(at(o-.012),at(o+.012),1.8,.025,.12,iron);
  for(const y of [.12,.85,1.9])slab(at(lo),at(hi),.035,.04,y,iron);
 }
 const head=new THREE.Shape();head.moveTo(-length/2,entry.height-.12);head.lineTo(length/2,entry.height-.12);
 head.lineTo(length/2,entry.height+.1);head.quadraticCurveTo(length/4,entry.height+.25,0,entry.height+.1);
 head.quadraticCurveTo(-length/4,entry.height+.25,-length/2,entry.height+.1);head.closePath();
 const lintel=new THREE.Mesh(new THREE.ExtrudeGeometry(head,{depth:entry.thickness,bevelEnabled:false}).translate(0,0,-entry.thickness/2),plaster);
 const c=at(0);lintel.position.set(c[0],0,c[1]);lintel.rotation.y=-Math.atan2(along[1],along[0]);lintel.name=entry.id;scene.add(lintel);
 // The covered walkway's patterned floor runs on out to the gates in one lattice (IMG_2202, 2811, 2520).
 const tex=new THREE.CanvasTexture(elenaFloorCanvas(false));tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;
 const shape=new THREE.Shape(elenaEntryRing.map(([x,z])=>new THREE.Vector2(x,-z)));
 const floor=new THREE.ShapeGeometry(shape).rotateX(-Math.PI/2),pos=floor.getAttribute("position"),uv=floor.getAttribute("uv");
 const f=walkway.frame,m=walkway.measured.floor,size=m.insert*FLOOR_UNITS;
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i)-f.origin[0],z=pos.getZ(i)-f.origin[1];
  uv.setXY(i,(x*f.along[0]+z*f.along[1]-m.insertAt[0])/size,(x*f.across[0]+z*f.across[1]-m.insertAt[1])/size);
 }
 const paving=new THREE.Mesh(floor,new THREE.MeshStandardMaterial({map:tex,roughness:.75}));
 paving.position.y=.075;paving.name=entry.id+"-tiles";paving.receiveShadow=true;scene.add(paving);
 // addSprites enforces Details-only visibility and the shared route-clearance guard.
 addSprites(scene,"bougainvillea",entry.planting);
}
