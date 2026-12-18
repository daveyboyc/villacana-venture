import * as THREE from "three";
import { MeshBuilder } from "../util/mesh";
import type { Mats } from "./materials";
import { middle, north } from "./poolPlan";
import { buildPools, type PoolBuild } from "./poolKit";

export function buildPool(M: Mats): PoolBuild {
  const { group, obstacles } = buildPools(M, [north, middle]);

  // Pump enclosure o4. Footprint and turn fitted jointly to IMG_2204/2205.
  const casing = new MeshBuilder(), vent = new MeshBuilder();
  casing.box(-0.55,0,-0.45,0.55,0.51,0.45);
  casing.box(-0.575,0.51,-0.475,0.575,0.57,0.475);
  for(const side of [-1,1]) {
    const x=side*0.265;
    vent.box(x-0.235,0.048,0.45,x+0.235,0.477,0.454);
    for(let k=0;k<10;k++) casing.box(x-0.228,0.062+0.04*k,0.454,x+0.228,0.09+0.04*k,0.472);
    vent.box(x-0.02,0.38,0.471,x+0.02,0.42,0.485);
  }
  for (const [mb,mat] of [[casing,M.painted],[vent,M.ironBlack]] as const) {
    const mesh = new THREE.Mesh(mb.build(),mat);
    mesh.position.set(-171.28,0,19.6);
    mesh.rotation.y = 40.1*Math.PI/180;
    mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
  }
  obstacles.push({x:-171.28,z:19.6,r:0.72});
  return { group, obstacles };
}
