import frontage from "../../../data/north_pool_frontages.json";
import { pilotMaterial } from "../render/materials/common";
import { mergeGeoms } from "./foliage";
import * as THREE from "three";
import { MeshBuilder } from "../util/mesh";
import type { Mats } from "./materials";
import { middle, north } from "./poolPlan";
import { buildPools, type PoolBuild } from "./poolKit";

export function buildPool(M: Mats): PoolBuild {
  const { group, obstacles } = buildPools(M, [north, middle]);
  northFittings({group, obstacles}, M);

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

// Reuse the Inspect anchors and +Z swan neck in build_north_pool_kit.py.
// IMG_2204/2205 share one elevated station. The eastern post conflicts
// with o4, so leave it out until the two bases can be separated.
function northFittings(pool: PoolBuild, M: Mats) {
  const steel: THREE.BufferGeometry[] = [], nozzles: THREE.BufferGeometry[] = [];
  const cylinder = (r: number, base: number, top: number, z = 0) =>
    new THREE.CylinderGeometry(r,r,top-base,16).translate(0,(base+top)/2,z);
  steel.push(cylinder(.085,0,.018), cylinder(.024,.015,2.02),
    cylinder(.032,1.04,1.12), cylinder(.024,1.97,2.02,.38));
  const arch = new THREE.TorusGeometry(.19,.024,10,28,Math.PI);
  steel.push(arch.rotateY(Math.PI/2).translate(0,2.02,.19),
    new THREE.CylinderGeometry(.026,.058,.08,20).translate(0,1.94,.38),
    new THREE.CylinderGeometry(.018,.018,.07,12).rotateX(Math.PI/2).translate(0,1.08,.05),
    new THREE.CylinderGeometry(.012,.012,.12,10).rotateX(Math.PI/2).translate(0,.36,.07),
    cylinder(.011,.31,.36,.13));
  nozzles.push(cylinder(.052,1.895,1.901,.38));
  const post = new THREE.Group();
  for (const [parts,mat] of [[steel,M.steel],[nozzles,M.ironBlack]] as const) {
    const mesh = new THREE.Mesh(mergeGeoms(parts),mat);
    mesh.castShadow = mesh.receiveShadow = true;
    post.add(mesh);
  }
  for (const shower of frontage.showers.filter(s=>s.id.startsWith("np-shower-north-"))) {
    const [x,z] = shower.at;
    const fixture = post.clone();
    fixture.name = shower.id;
    fixture.position.set(x,0,z);
    fixture.rotation.y = THREE.MathUtils.degToRad(shower.turn);
    pool.group.add(fixture);
    pool.obstacles.push({x,z,r:.085});
  }

  // IMG_3169 and 2205. Keep the two lane covers separate. Apply the
  // stone and drainage band as a decal across the uncertain turf joint.
  const hatch = frontage.hatches.find(h=>h.id==="np-east-deck-hatch")!;
  const [w,d] = hatch.size;
  const finish = pilotMaterial({
    key: "north-hatch",
    params: {polygonOffset:true, polygonOffsetFactor:-1, polygonOffsetUnits:-2},
    surface: `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = (uv-.5)*vec2(${w},${d});
  vec2 edge = vec2(${w},${d})*.5-abs(q);
  float rim = min(edge.x,edge.y);
  float along = edge.x<edge.y ? q.y : q.x;
  float px = max(.0001,length(fwidth(q)));
  // IMG_3169. Small transverse slots run in rows. Average the void
  // fraction once individual slots become smaller than a pixel.
  float gap = abs(fract(along/.024)-.5)*.024;
  float row = abs(fract((rim-.008)/.009)-.5)*.009;
  // At an oblique angle the rows can merge while the long bars are
  // still distinct. Integrate each axis independently, including corners.
  vec2 footprint = max(abs(dFdx(q)),abs(dFdy(q)));
  vec2 axes = edge.x<edge.y ? footprint.yx : footprint;
  float bars = mix(1.-smoothstep(.007,.010,gap),.7083,smoothstep(.005,.014,axes.x));
  float rows = mix(1.-smoothstep(.001,.003,row),.4444,smoothstep(.0018,.005,axes.y));
  float slot = bars*rows;
  slot *= smoothstep(.005,.009,rim)*(1.-smoothstep(.067,.071,rim));
  float seam = 1.-smoothstep(.0015,.0015+px,abs(rim-.077));
  float grit = vnoise2(q*140.);
  // Pale mortar border around a single piece of banded stone. The
  // grain direction and mineral colours are estimated from the corner.
  vec2 strata = vec2(q.x+.4*q.y,q.y-.4*q.x);
  float band = fbm2(strata*vec2(5.,16.)+.8*fbm2(q*7.));
  float vein = 1.-smoothstep(.006,.025+px,abs(band-.49));
  vec3 stone = mix(vec3(.46,.42,.39),vec3(.77,.75,.72),smoothstep(.18,.80,band));
  stone = mix(stone,vec3(.84,.81,.75),.65*vein);
  stone = mix(vec3(.68,.56,.40),stone,smoothstep(.125,.132,rim+.009*grit));
  s.albedo = mix(vec3(.84,.83,.77),stone,smoothstep(.076,.079,rim))
    *(.91+.17*grit)*(1.-.88*slot)*(1.-.76*seam);
  s.rough = .83;
  s.height = .0007*grit-.002*slot-.002*seam+.0006*vein;
  return s;
}`,
  });
  const inlay = new THREE.Mesh(new THREE.PlaneGeometry(w,d).rotateX(-Math.PI/2),finish);
  inlay.name = hatch.id;
  inlay.rotation.y = THREE.MathUtils.degToRad(hatch.turn);
  inlay.position.set(hatch.at[0],0,hatch.at[1]);
  inlay.receiveShadow = true;
  pool.group.add(inlay);
}
