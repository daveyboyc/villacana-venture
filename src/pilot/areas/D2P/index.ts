import * as THREE from "three";
import inventory from "../../../../data/dali_car_park_details.json";
import { pilotMaterial } from "../../render/materials/common";
import type { Mats } from "../../scene/materials";
import { MeshBuilder, type V3 } from "../../util/mesh";
import { grade, local, road, street } from "../D2/plan";
import { addVehicles } from "./vehicles";

// Build once at the end of buildD2, after the lawn triangles exist.
export function buildParking(m: Mats, host: THREE.Group) {
  const group = new THREE.Group();
  group.name = "D2P";
  addVehicles(group);
  const point = (s: number, r: number, y: number): V3 => {
    const [x, z] = street(s, r);
    return [x, y, z];
  };
  function add(name: string, geometry: THREE.BufferGeometry, material: THREE.Material) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.name = "D2P-" + name;
    mesh.receiveShadow = true;
    mesh.castShadow = name !== "wire";
    group.add(mesh);
  }

  // IMG_2269/2270. Keep the D2 plinth, trees and hedge. The visible wire
  // is set just behind the white toe. Panel station and pitch are estimates.
  const posts = new MeshBuilder(), wire = new MeshBuilder();
  for (let i = 0; i <= 16; i++) {
    const s = 2 + 2.5 * i;
    const [x, z] = street(s, -2.255);
    posts.obox(x, z, road.ax, road.az, .042, .042, grade(s) + .11, grade(s) + 1.91);
    if (i === 16) break;
    const at = (u: number, h: number) => point(u, -2.255, grade(u) + h);
    wire.quad(at(s,.41), at(s+2.5,.41), at(s+2.5,1.89), at(s,1.89));
  }
  add("posts", posts.build(), m.ironBlack);
  add("wire", wire.build(), pilotMaterial({
    key: "dali-link",
    params: { side: THREE.DoubleSide },
    alphaTest: .5,
    surface: `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 cell = vec2(uv.x+uv.y,uv.x-uv.y)*12.;
  vec2 d = abs(fract(cell+.5)-.5);
  float footprint = max(fwidth(cell.x),fwidth(cell.y));
  s.alpha = min(d.x,d.y) < .032 && footprint < .55 ? 1. : 0.;
  s.albedo = mix(vec3(.045,.026,.017),vec3(.19,.077,.035),vnoise2(wp.xy*21.));
  s.metal=.38;
  s.rough=.73;
  return s;
}`,
  }));

  // IMG_3082/3084. The old map offsets miss the pilot lawn. Preserve
  // longitudinal positions and follow the actual triangulated turf.
  const turf = host.children.filter(o => o instanceof THREE.Mesh && o.material === m.lawn);
  const ground = (s: number, r: number) => {
    const [x,z] = street(s,r);
    const ray = new THREE.Raycaster(new THREE.Vector3(x,2,z),new THREE.Vector3(0,-1,0),0,2);
    const hit = ray.intersectObjects(turf, false)[0];
    if (!hit) throw Error("Missing Dalí verge at " + [x,z]);
    return hit.point.y;
  };
  const lights = inventory.lawnBollards;
  const bases = new THREE.InstancedMesh(new THREE.CylinderGeometry(lights.radius, lights.radius, .45, 12),
    m.ironGreen, lights.items.length);
  const globes = new THREE.InstancedMesh(new THREE.SphereGeometry(.087, 12, 8),
    m.ceramicWhite, lights.items.length);
  lights.items.forEach(([x,z],i) => {
    const [s] = local(x,z);
    const y = ground(s,8.75);
    const translate = (h: number) => new THREE.Matrix4().makeTranslation(...point(s,8.75,y+h));
    bases.setMatrixAt(i, translate(.207));
    globes.setMatrixAt(i, translate(lights.height-.087));
  });
  bases.name = "D2P-bollards";
  globes.name = "D2P-globes";
  bases.castShadow = bases.receiveShadow = globes.receiveShadow = true;
  group.add(bases,globes);

  // Folded leaves fan out from the base of each bird-of-paradise clump.
  const leaves = new MeshBuilder();
  for (const s of [6.4, 13.5, 19.7]) {
    const root = new THREE.Vector3(...point(s, 7.72, ground(s,7.72)-.025));
    for (let i=0; i<19; i++) {
      const angle=i*2.4+s;
      const reach=.24+.69*i/18;
      const height=2.28-i*.072+.16*Math.sin(i);
      const forward=new THREE.Vector3(Math.sin(angle),0,Math.cos(angle));
      const side=new THREE.Vector3(-forward.z,0,forward.x);
      const blade=(t:number, w:number):V3=>{
        const p=root.clone().addScaledVector(forward,reach*t*t).addScaledVector(side,w);
        p.y+=height*(1.3*t-.3*t*t)-Math.abs(w)*.38;
        return p.toArray() as V3;
      };
      for (let j=0; j<8; j++) {
        const a=j/8,b=(j+1)/8;
        const width=(t:number)=>.009+.135*Math.sin(Math.PI*Math.max(0,(t-.38)/.62));
        leaves.quad(blade(a,0),blade(a,width(a)),blade(b,width(b)),blade(b,0));
        leaves.quad(blade(a,-width(a)),blade(a,0),blade(b,0),blade(b,-width(b)));
      }
    }
  }
  add("verge",leaves.build(),pilotMaterial({
    key:"dali-verge",params:{side:THREE.DoubleSide},translucency:true,
    surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s=newPS();
  s.albedo=mix(vec3(.018,.067,.014),vec3(.092,.216,.043),vnoise2(wp.xz*9.));
  s.trans=.24;
  s.rough=.54;
  return s;
}`,
  }));
  return group;
}
