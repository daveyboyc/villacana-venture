import * as THREE from "three";
import { MeshBuilder } from "../util/mesh";
import type { Mats } from "./materials";
import { middle, north } from "./poolPlan";
import { buildPools, ringMount, ringRadius, wrapRadius, type PoolBuild } from "./poolKit";
import { clamp, type P2 } from "../util/geom";

// A post alone misses the sides of the ring at crouched eye height.
// Project the upright torus onto the deck, with the same 20 cm player
// clearance as the other fittings. The existing post still guards the back.
const northRings = (north.rings ?? []).map(([x, z]) => {
  const angle = Math.atan2(north.centre[0] - x, north.centre[1] - z);
  const sin = Math.sin(angle), cos = Math.cos(angle);
  return { x: x + ringMount * sin, z: z + ringMount * cos, ax: cos, az: -sin };
});

export function slidePastRing(x: number, z: number): P2 | undefined {
  const clearance = wrapRadius + 0.2;
  for (const ring of northRings) {
    const dx = x - ring.x, dz = z - ring.z;
    if (Math.max(Math.abs(dx), Math.abs(dz)) >= ringRadius + clearance) continue;
    const along = clamp(dx * ring.ax + dz * ring.az, -ringRadius, ringRadius);
    const nx = dx - along * ring.ax, nz = dz - along * ring.az;
    const distance = Math.hypot(nx, nz);
    if (distance >= clearance) continue;
    // The centreline is blocked, with no preferred direction of travel.
    if (distance === 0) return [x, z];
    const scale = (clearance + 1e-6) / distance - 1;
    return [x + nx * scale, z + nz * scale];
  }
}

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
