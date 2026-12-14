import * as THREE from "three";
import { MeshBuilder, type V3 } from "../util/mesh";
import type { P2 } from "../util/geom";
import { POOL_WATER_Y } from "./site";
import { middleWater, northWater } from "./poolPlan";
import type { Mats } from "./materials";
import { mergeGeoms } from "./foliage";

export interface PoolBuild {
  group: THREE.Group;
  obstacles: { x: number; z: number; r: number }[];
}

/** Shared edge vertices avoid gaps around the lobes. The narrow rolled lip
 * sits over the inlaid cream border in the ground material. */
function basin(group: THREE.Group, ring: P2[], M: Mats, name: string) {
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
    [wall,M.poolTile,"mosaic"], [lip,M.coping,"coping"], [surface,M.water,"water"],
  ] as const) {
    const mesh = new THREE.Mesh(builder.build(),material);
    mesh.name = name + "-" + id;
    mesh.receiveShadow = true;
    mesh.castShadow = id === "coping";
    group.add(mesh);
  }
}

export function buildPool(M: Mats): PoolBuild {
  const group = new THREE.Group();
  group.name = "pool-gardens";
  const obstacles: PoolBuild["obstacles"] = [];
  basin(group,northWater,M,"north");
  basin(group,middleWater,M,"middle");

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
  ladder([-178.11,23.3],[-177.61,23.28],[-177.88,22.37]);
  ladder([-172.45,17.46],[-172.0,17.43],[-172.72,16.35]);
  ladder([-134.86,92.71],[-134.94,92.21],[-134.17,92.55]);

  // IMG_2204 and IMG_2195. The paired handrails descend over the stairs.
  for (const [x,z,ux,uz] of [[-179.26,17.59,0.44,0.898],[-125.17,87.38,0.25,0.968]]) {
    for (const side of [-0.35,0.35]) {
      const at = (s: number,y: number): V3 => [x+s*ux-side*uz,y,z+s*uz+side*ux];
      const start = at(-0.35,0);
      foot(start[0],start[2]);
      pipe([start,at(-0.35,0.68),at(-0.21,0.86),at(0.12,0.8),at(0.95,0.39),at(1.11,0.21),at(1.11,-0.74)]);
      obstacles.push({x:start[0],z:start[2],r:0.08});
    }
  }

  // IMG_2193, 2194 and 2679: paired swan-neck showers at the east lobe.
  // data/middle_pool.json estimates their position to roughly one metre.
  for (const z of [90.21,90.59]) {
    const x = -121.7;
    foot(x,z);
    pipe([[x,0,z],[x,1.8,z],[x-0.03,1.99,z],[x-0.19,2.13,z],[x-0.33,2.13,z],[x-0.36,2.09,z]],0.024);
    steel.push(new THREE.CylinderGeometry(0.031,0.068,0.046,20).translate(x-0.36,2.07,z));
    steel.push(new THREE.CylinderGeometry(0.027,0.03,0.07,16).rotateZ(Math.PI/2).translate(x-0.041,1.04,z));
    obstacles.push({x,z,r:0.07});
  }
  // IMG_2332 and 2713 distinguish the dark west path drain from the
  // pale flush inspection cover a little farther onto the deck.
  const covers = new MeshBuilder();
  covers.box(-136.69,0,92.81,-136.31,0.006,93.19);
  const cap = new THREE.CylinderGeometry(0.14,0.14,0.008,48).translate(-135.1,0.004,93.7);
  const slabs = new THREE.Mesh(mergeGeoms([covers.build(),cap]),M.coping);
  slabs.receiveShadow = true;
  group.add(slabs);
  const drain = new THREE.CylinderGeometry(0.15,0.15,0.006,48).translate(-136.5,0.009,93);
  const key = new THREE.CylinderGeometry(0.012,0.012,0.003,12).translate(-135.02,0.009,93.7);
  const iron = new THREE.Mesh(mergeGeoms([drain,key]),M.ironBlack);
  iron.receiveShadow = true;
  group.add(iron);
  for (const r of [0.054,0.079,0.104,0.129]) {
    steel.push(new THREE.TorusGeometry(r,0.004,6,48).rotateX(Math.PI/2).translate(-136.5,0.013,93));
  }
  for (let k=0;k<4;k++) {
    steel.push(new THREE.BoxGeometry(0.27,0.005,0.008).rotateY(k*Math.PI/4).translate(-136.5,0.014,93));
  }
  steel.push(new THREE.CylinderGeometry(0.042,0.042,0.01,24).translate(-136.5,0.015,93));

  // Individually mounted life rings (o5, o6, np-life-ring-west, o29, o30).
  const orange: THREE.BufferGeometry[] = [], wraps: THREE.BufferGeometry[] = [];
  for (const [x,z] of [[-181.36,16],[-170.94,16.86],[-178.35,24.68],[-121.37,89.15],[-135.77,95.35]]) {
    const angle = Math.atan2((z>80 ? -128.57 : -176.66)-x,(z>80 ? 91.95 : 20.09)-z);
    foot(x,z);
    steel.push(new THREE.CylinderGeometry(0.025,0.031,1.23,12).translate(x,0.615,z));
    const mount = (g: THREE.BufferGeometry) => g.translate(0,0,0.104).rotateY(angle).translate(x,0.92,z);
    steel.push(new THREE.BoxGeometry(0.042,0.04,0.21).rotateY(angle).translate(x+0.08*Math.sin(angle),1.135,z+0.08*Math.cos(angle)));
    orange.push(mount(new THREE.TorusGeometry(0.287,0.064,14,56)));
    for(let k=0;k<4;k++) {
      wraps.push(mount(new THREE.TorusGeometry(0.287,0.066,14,6,0.32).rotateZ(k*Math.PI/2-0.16)));
      wraps.push(mount(new THREE.TorusGeometry(0.351,0.006,6,16,Math.PI/2).rotateZ(k*Math.PI/2)));
    }
    obstacles.push({x,z,r:0.13});
  }
  for (const [parts,mat] of [[steel,M.steel],[orange,M.lifeRing],[wraps,M.lifeRingWhite]] as const) {
    const mesh = new THREE.Mesh(mergeGeoms(parts),mat);
    mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
  }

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
