import {inDaliThreshold} from "./dali-threshold";
import * as THREE from "three";
import { groundElenaWall } from "./elena-wall-ground";
import divisions from "../data/frontage_divisions.json";
import { pointInRing } from "./geom";
import { plasterMaterial, surfaceTexture } from "./materials";
import type { Vec2 } from "./types";
import skeleton from '../public/map/skeleton.json';
import {applyElenaPavingUv,elenaPavingTexture} from './elena-lane-paving';

export const frontageRegions=divisions.regions.map(r=>({...r,ring:r.ring as Vec2[]}));
export const frontageBorders=divisions.borders.map(b=>({...b,points:b.points as Vec2[]}));
export const FRONTAGE_COLORS:Record<string,string>={patio:"#d9b393",lawn:"#718658",planting:"#405b3d",entrance:"#bba58b"};
/** Suppress invented garden-wall blocks where the reference now defines a surface. */
export const inReviewedFrontage=(x:number,z:number)=>inDaliThreshold(x,z)||frontageRegions.some(r=>pointInRing(x,z,r.ring));
export function addFrontageDivisions(scene:THREE.Scene):void {
  // The junction lawn trees are a Show-details piece now (src/elena-junction-details.ts).
  for(const region of frontageRegions) {
    if(region.kind==="patio") continue; // This registry enclosure is already modeled.
    const shape=new THREE.Shape(region.ring.map(([x,z])=>new THREE.Vector2(x,-z)));
    const geometry=new THREE.ShapeGeometry(shape).rotateX(-Math.PI/2);
    const positions=geometry.getAttribute("position"),uv=geometry.getAttribute("uv");
    for(let i=0;i<positions.count;i++)uv.setXY(i,positions.getX(i),positions.getZ(i));
    const elenaSpur=region.id==='cervantes-lawn-door-path';
    if(elenaSpur){const road=skeleton.boundaryReference.roads.find(r=>r.id==='elena-south')!;applyElenaPavingUv(geometry,{...road,points:road.points as Vec2[]});}
    const material=new THREE.MeshStandardMaterial({color:elenaSpur?'#ffffff':FRONTAGE_COLORS[region.kind],roughness:1,map:elenaSpur?elenaPavingTexture():region.kind==="entrance"?surfaceTexture("paving"):surfaceTexture("turf")});
    const mesh=new THREE.Mesh(geometry,material);mesh.name=region.id;mesh.position.y=(region as {lift?:number}).lift??.025;mesh.receiveShadow=true;mesh.userData.referenceSurface=true;scene.add(mesh);
  }
  // The narrow planted strip between the lawns and their west and far walls, at lawn level (IMG_2260, IMG_2261).
  const soil=new THREE.MeshStandardMaterial({color:"#5a4634",roughness:1});
  for(const region of frontageRegions) {
    const strip=region.wallBed;if(!strip)continue;
    const geometry=new THREE.ShapeGeometry(new THREE.Shape(strip.ring.map(([x,z])=>new THREE.Vector2(x,-z)))).rotateX(-Math.PI/2);
    const mesh=new THREE.Mesh(geometry,soil);mesh.name=region.id+'-wall-bed';mesh.position.y=strip.lift;mesh.receiveShadow=true;mesh.userData.referenceSurface=true;scene.add(mesh);
  }
  // The raised grass, path and soil are solid down to the ground, so no edge of them hangs over a gap.
  const side=(ring:Vec2[],lift:number,color:string,name:string)=>{
    const p:number[]=[];
    ring.forEach((a,i)=>{const b=ring[(i+1)%ring.length],t=lift-.005,f=-.02;p.push(a[0],f,a[1],b[0],f,b[1],b[0],t,b[1],a[0],f,a[1],b[0],t,b[1],a[0],t,a[1]);});
    const geometry=new THREE.BufferGeometry();geometry.setAttribute("position",new THREE.Float32BufferAttribute(p,3));geometry.setAttribute("uv",new THREE.Float32BufferAttribute(new Array(p.length/3*2).fill(0),2));geometry.computeVertexNormals();
    const mesh=new THREE.Mesh(geometry,new THREE.MeshStandardMaterial({color,roughness:1,side:THREE.DoubleSide}));mesh.name=name;mesh.receiveShadow=true;scene.add(groundElenaWall(mesh));
  };
  for(const region of frontageRegions) {
    if(region.lift)side(region.ring,region.lift,region.kind==="lawn"?"#5a4634":"#b9775c",region.id+"-sides");
    if(region.wallBed)side(region.wallBed.ring as Vec2[],region.wallBed.lift,"#5a4634",region.id+"-wall-bed-sides");
  }
  const stone=plasterMaterial("#fffdf3");
  for(const border of frontageBorders) for(let i=0;i<border.points.length-1;i++) {
    const [ax,az]=border.points[i],[bx,bz]=border.points[i+1],length=Math.hypot(bx-ax,bz-az);
    // Lane, lawns and door path are all drawn 0.27 m over the ground; the kerb stands 0.14 m above them as photographed.
    const top=.27+border.height-.06;
    const curb=new THREE.Mesh(new THREE.BoxGeometry(length,top,border.width),stone);
    curb.position.set((ax+bx)/2,top/2,(az+bz)/2);curb.rotation.y=-Math.atan2(bz-az,bx-ax);curb.receiveShadow=curb.castShadow=true;scene.add(groundElenaWall(curb)); // Bends with the ground, as the lawn beside it does.
  }
}
