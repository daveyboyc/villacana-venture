import * as THREE from "three";
import { MeshBuilder, type V3 } from "../util/mesh";
import type { P2 } from "../util/geom";
import { POOL_WATER_Y } from "./site";
import type { PoolPlan } from "./poolPlan";
import { water } from "../render/materials/surfaces";
import type { Mats } from "./materials";
import { mergeGeoms } from "./foliage";

// Shared by the visible torus and the clearance check on the north deck.
export const ringMount = 0.104, ringRadius = 0.287, wrapRadius = 0.066;

export interface PoolBuild {
  group: THREE.Group;
  obstacles: { x: number; z: number; r: number }[];
}

/** Shared edge vertices avoid gaps around the lobes. The narrow rolled lip
 * sits over the inlaid cream border in the ground material. */
function basin(group: THREE.Group, plan: PoolPlan, M: Mats) {
  const { water: ring, id: name } = plan;
  const lip = new MeshBuilder(), wall = new MeshBuilder(), surface = new MeshBuilder();
  // Both registry outlines have re-entrant corners. A centre fan crosses the deck.
  surface.horizontal(ring, POOL_WATER_Y);
  const at = ring.map(([x,z], i) => {
    const [ax,az] = ring[(i+ring.length-1)%ring.length];
    const [bx,bz] = ring[(i+1)%ring.length];
    const d = Math.hypot(bz-az,bx-ax);
    return (offset: number, y: number): V3 => [x+(bz-az)*offset/d, y, z-(bx-ax)*offset/d];
  });
  let arc = 0;
  for (let i=0; i<ring.length; i++) {
    const j = (i+1)%ring.length;
    const a = at[i], b = at[j];
    const end = arc + Math.hypot(ring[i][0]-ring[j][0],ring[i][1]-ring[j][1]);
    wall.quadUV(a(0,-0.4), b(0,-0.4), b(0,0), a(0,0), [arc,-0.4],[end,-0.4],[end,0],[arc,0]);
    const profile: P2[] = [[0,-0.018],[-0.032,-0.012],[-0.042,0.006],[-0.034,0.023],[-0.02,0.03],[0.06,0.002],[0.063,0]];
    for(let k=1; k<profile.length; k++) {
      const lo=profile[k-1], hi=profile[k];
      lip.quadUV(a(...lo),b(...lo),b(...hi),a(...hi),[arc,0],[end,0],[end,0.03],[arc,0.03]);
    }
    arc = end;
  }
  for (const [builder, material, id] of [
    [wall,M.poolTile,"mosaic"], [lip,M.coping,"coping"], [surface,water(plan),"water"],
  ] as const) {
    const mesh = new THREE.Mesh(builder.build(),material);
    mesh.name = name + "-" + id;
    mesh.receiveShadow = true;
    mesh.castShadow = id === "coping";
    group.add(mesh);
  }
}

export function buildPools(M: Mats, plans: PoolPlan[]): PoolBuild {
  const group = new THREE.Group();
  group.name = "pool-gardens";
  const obstacles: PoolBuild["obstacles"] = [];
  for (const plan of plans) basin(group,plan,M);

  const steel: THREE.BufferGeometry[] = [];
  const pipe = (points: V3[], radius = 0.022) => {
    const curve = new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));
    steel.push(new THREE.TubeGeometry(curve,points.length*7,radius,10,false));
  };
  const foot = (x: number,z: number) => {
    steel.push(new THREE.CylinderGeometry(0.055,0.07,0.028,16).translate(x,0.014,z));
  };
  // data/objects.json o2, o3 and o28. The anchors are on land, the
  // submerged runs fall inboard. Interpolate both sides from the pair.
  function ladder(a: P2, b: P2, base: P2) {
    const [mx,mz] = base;
    const dx = b[0]-a[0], dz = b[1]-a[1];
    const width = Math.hypot(dx,dz);
    for (const sign of [-1,1]) {
      const [x,z] = sign < 0 ? a : b;
      const fx = mx+dx*sign/2, fz = mz+dz*sign/2;
      foot(x,z);
      pipe([[x,0,z],[x,0.59,z],[(x+fx)/2,0.79,(z+fz)/2],[fx,0.56,fz],[fx,-0.96,fz]]);
      obstacles.push({x,z,r:0.09});
    }
    for (const y of [-0.12,-0.44,-0.76]) {
      steel.push(new THREE.BoxGeometry(width,0.028,0.1).rotateY(-Math.atan2(dz,dx)).translate(mx,y,mz));
    }
  }
  for (const plan of plans) {
    for (const args of plan.ladders ?? []) ladder(...args);
  }

  for (const { steps } of plans) {
    if (!steps) continue;
    const { start: [x,z], forward: [ux,uz] } = steps;
    for (const side of [-0.35,0.35]) {
      const at = (s: number,y: number): V3 => [x+s*ux-side*uz,y,z+s*uz+side*ux];
      const start = at(-0.35,0);
      foot(start[0],start[2]);
      pipe([start,at(-0.35,0.68),at(-0.21,0.86),at(0.12,0.8),at(0.95,0.39),at(1.11,0.21),at(1.11,-0.74)]);
      obstacles.push({x:start[0],z:start[2],r:0.08});
    }
  }

  for (const [x,z] of plans.flatMap(p => p.showers ?? [])) {
    foot(x,z);
    pipe([[x,0,z],[x,1.8,z],[x-0.03,1.99,z],[x-0.19,2.13,z],[x-0.33,2.13,z],[x-0.36,2.09,z]],0.024);
    steel.push(new THREE.CylinderGeometry(0.031,0.068,0.046,20).translate(x-0.36,2.07,z));
    steel.push(new THREE.CylinderGeometry(0.027,0.03,0.07,16).rotateZ(Math.PI/2).translate(x-0.041,1.04,z));
    obstacles.push({x,z,r:0.07});
  }

  const pale: THREE.BufferGeometry[] = [], dark: THREE.BufferGeometry[] = [];
  for (const [x,z] of plans.flatMap(p => p.covers ?? [])) {
    pale.push(new THREE.CylinderGeometry(0.14,0.14,0.008,48).translate(x,0.004,z));
    dark.push(new THREE.CylinderGeometry(0.012,0.012,0.003,12).translate(x+0.08,0.009,z));
  }
  for (const [x,z] of plans.flatMap(p => p.drains ?? [])) {
    const covers = new MeshBuilder();
    covers.box(x-0.19,0,z-0.19,x+0.19,0.006,z+0.19);
    pale.push(covers.build());
    dark.push(new THREE.CylinderGeometry(0.15,0.15,0.006,48).translate(x,0.009,z));
    for (const r of [0.054,0.079,0.104,0.129]) {
      steel.push(new THREE.TorusGeometry(r,0.004,6,48).rotateX(Math.PI/2).translate(x,0.013,z));
    }
    for (let k=0;k<4;k++) {
      steel.push(new THREE.BoxGeometry(0.27,0.005,0.008).rotateY(k*Math.PI/4).translate(x,0.014,z));
    }
    steel.push(new THREE.CylinderGeometry(0.042,0.042,0.01,24).translate(x,0.015,z));
  }
  for (const [parts,mat] of [[pale,M.coping],[dark,M.ironBlack]] as const) {
    if (!parts.length) continue;
    const mesh = new THREE.Mesh(mergeGeoms(parts),mat);
    mesh.receiveShadow = true;
    group.add(mesh);
  }

  const orange: THREE.BufferGeometry[] = [], wraps: THREE.BufferGeometry[] = [];
  for (const { centre, rings } of plans) for (const [x,z] of rings ?? []) {
    const angle = Math.atan2(centre[0]-x,centre[1]-z);
    foot(x,z);
    steel.push(new THREE.CylinderGeometry(0.025,0.031,1.23,12).translate(x,0.615,z));
    const mount = (g: THREE.BufferGeometry) => g.translate(0,0,ringMount).rotateY(angle).translate(x,0.92,z);
    steel.push(new THREE.BoxGeometry(0.042,0.04,0.21).rotateY(angle).translate(x+0.08*Math.sin(angle),1.135,z+0.08*Math.cos(angle)));
    orange.push(mount(new THREE.TorusGeometry(ringRadius,0.064,14,56)));
    for(let k=0;k<4;k++) {
      wraps.push(mount(new THREE.TorusGeometry(ringRadius,wrapRadius,14,6,0.32).rotateZ(k*Math.PI/2-0.16)));
      wraps.push(mount(new THREE.TorusGeometry(0.351,0.006,6,16,Math.PI/2).rotateZ(k*Math.PI/2)));
    }
    obstacles.push({x,z,r:0.13});
  }
  for (const [parts,mat] of [[steel,M.steel],[orange,M.lifeRing],[wraps,M.lifeRingWhite]] as const) {
    if (!parts.length) continue;
    const mesh = new THREE.Mesh(mergeGeoms(parts),mat);
    mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
  }

  return { group, obstacles };
}
