import {inDaliThreshold} from "./dali-threshold";
import * as THREE from "three";
import { groundElenaWall } from "./elena-wall-ground";
import divisions from "../data/frontage_divisions.json";
import { closestOnSegment, pointInRing } from "./geom";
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
  const stone=plasterMaterial("#fffdf3");
  const elenaSouth=skeleton.boundaryReference.roads.find(r=>r.id==='elena-south')!;
  for(const border of frontageBorders) for(let i=0;i<border.points.length-1;i++) {
    const [ax,az]=border.points[i],[bx,bz]=border.points[i+1],length=Math.hypot(bx-ax,bz-az);
    // Beside the lane the kerb stands on the drawn tiles (0.27 m over the ground), 0.14 m above them as photographed.
    const besideLane=elenaSouth.points.slice(1).some((q,k)=>closestOnSegment((ax+bx)/2,(az+bz)/2,...elenaSouth.points[k] as Vec2,...q as Vec2).d<elenaSouth.width/2+.4);
    const top=besideLane?.27+border.height-.06:border.height;
    const curb=new THREE.Mesh(new THREE.BoxGeometry(length,top,border.width),stone);
    curb.position.set((ax+bx)/2,top/2,(az+bz)/2);curb.rotation.y=-Math.atan2(bz-az,bx-ax);curb.receiveShadow=curb.castShadow=true;scene.add(groundElenaWall(curb)); // Bends with the ground, as the lawn beside it does.
  }
}
