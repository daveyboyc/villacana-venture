import frontage from "../../../data/north_pool_frontages.json";
import { G } from "../render/globals";
import { pilotMaterial } from "../render/materials/common";
import { mergeGeoms } from "./foliage";
import * as THREE from "three";
import { MeshBuilder } from "../util/mesh";
import type { Mats } from "./materials";
import { middle, north } from "./poolPlan";
import { buildPools, northSteel, ringMount, ringRadius, wrapRadius, type PoolBuild } from "./poolKit";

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
  const finish = northSteel();
  const { group, obstacles } = buildPools(M, [north, middle], finish);
  northFittings({group, obstacles}, M, finish);

  // o4 has its own fit in objects.json. Keep its 1.10 × .90 m envelope,
  // rotation and .57 m top even though the generic kit is a different size.
  const casing = new MeshBuilder();
  // IMG_2204/2205 show one wide field of louvres on the +Z face only.
  // The recessed toe, stepped lid and blade section are provisional.
  casing.box(-.535,0,-.435,.535,.046,.435);
  casing.box(-.55,.046,-.45,.55,.51,.402);
  casing.box(-.55,.046,.402,.55,.14,.45);
  casing.box(-.55,.482,.402,.55,.51,.45);
  for (const x of [-.55,.48]) casing.box(x,.14,.402,x+.07,.482,.45);
  casing.box(-.575,.51,-.475,.575,.555,.475);
  casing.box(-.56,.555,-.46,.56,.57,.46);

  // Nine tilted blades as in build_north_pool_kit.py. Seat the ends
  // in the side jambs. Leave a narrow air space ahead of the backing.
  const c = Math.cos(.42), s = Math.sin(.42);
  for (let i=0;i<9;i++) {
    const centre = .159+.038*i;
    const edge = (x:number): [number,number,number][] =>
      [[-.007,-.021],[-.007,.021],[.007,.021],[.007,-.021]].map(([y,z]) =>
        [x,centre+c*y-s*z,.4275+s*y+c*z]);
    const left=edge(-.481), right=edge(.481);
    for (let j=0;j<4;j++) {
      const next=(j+1)%4;
      casing.quad(left[j],right[j],right[next],left[next]);
    }
  }
  // IMG_2204/2205. This low freestanding casing sees the open court
  // and pale deck. Jamb shading restricts the secondary return to
  // outward walls. Use the ordinary courtyard receiver here.
  // Film roughness, fine stipple and splash mark height are estimates.
  const enamel = pilotMaterial({
    key: "north-pump",
    uniforms: { uApronSun: G.uSunIntensity },
    surface: /* glsl */ `
uniform float uApronSun;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float px = length(fwidth(wp));
  float grain = (vnoise(wp*145.)-.5)*(1.-smoothstep(.003,.011,px));
  float wash = fbm3(wp*8.);
  float toe = 1.-smoothstep(.015,.086,wp.y+.022*(wash-.5));
  s.albedo = mix(vec3(.85,.838,.81),vec3(.58,.53,.45),toe)
    * (.969+.059*wash+.055*grain);
  s.rough = .41+.13*wash+.08*grain+.14*toe;
  s.height = .00012*grain;
  s.ao = .57+.43*smoothstep(.0,.058,wp.y);
  return s;
}`,
  });
  // The near ground here is cream stone instead of the generic clay.
  // Estimate the projected lower hemisphere covered by the apron,
  // allowing for the grass beyond it and shade beneath the housing.
  // The constant diffuse sky term is provisional. Retain the shared
  // shadows, visibility at the toe and the bounce switch.
  const compile = enamel.onBeforeCompile;
  enamel.onBeforeCompile = function(shader, renderer) {
    compile.call(this,shader,renderer);
    shader.fragmentShader = shader.fragmentShader.replace("#include <lights_fragment_end>", /* glsl */ `
    {
      vec3 n = inverseTransformDirection(geometryNormal,viewMatrix);
      float coverage = mix(.73,.45,smoothstep(.04,.57,vPWorld.y));
      float lower = .5*(1.-n.y)*coverage;
      vec3 incident = vec3(2.45,2.55,2.75)+.64*uSunColor*uApronSun*max(0.,uSunDir.y);
      vec3 stone = vec3(.81,.73,.60)*incident;
      iblIrradiance += uBounce*lower*max(vec3(0.),stone-.6*uGroundBounce);
    }
    #include <lights_fragment_end>`);
  };
  const housing = new THREE.Mesh(casing.build(), enamel);
  housing.position.set(-171.28,0,19.6);
  housing.rotation.y = THREE.MathUtils.degToRad(40.1);
  housing.castShadow = housing.receiveShadow = true;
  group.add(housing);
  obstacles.push({x:-171.28,z:19.6,r:0.72});
  return { group, obstacles };
}

// Reuse the Inspect anchors and +Z swan neck in build_north_pool_kit.py.
// IMG_2204/2205 share one elevated station. The eastern post conflicts
// with o4, so leave it out until the two bases can be separated.
function northFittings(pool: PoolBuild, M: Mats, metal: THREE.MeshStandardMaterial) {
  const steel: THREE.BufferGeometry[] = [];
  const cylinder = (r: number, base: number, top: number, z = 0) =>
    new THREE.CylinderGeometry(r,r,top-base,16).translate(0,(base+top)/2,z);
  // Follow the Inspect kit's tapered foot, flared button and angled
  // foot-wash spout. The photographed pipe enters the plate at its centre.
  steel.push(new THREE.CylinderGeometry(.075,.085,.018,16).translate(0,.009,0),
    cylinder(.032,1.04,1.12),
    new THREE.CylinderGeometry(.022,.016,.065,16).rotateX(Math.PI/2).translate(0,1.08,.0525),
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
      new THREE.Vector3(0,.36,.02), new THREE.Vector3(0,.36,.10),
      new THREE.Vector3(0,.35,.118), new THREE.Vector3(0,.31,.13),
    ]),10,.012,10,false));
  // IMG_3167 shows the two roses pointing apart. Only the upper neck
  // swivels. The angle is provisional and the shared valve turns stay fixed.
  const bend = new THREE.TorusGeometry(.19,.024,16,28,Math.PI)
    .rotateY(Math.PI/2).translate(0,2.02,.19);
  const rose = new THREE.LatheGeometry([
    new THREE.Vector2(.050,1.9),new THREE.Vector2(.058,1.9),
    new THREE.Vector2(.048,1.94),
    new THREE.Vector2(.026,1.98),new THREE.Vector2(.024,1.98),
  ],20).translate(0,0,.38);
  const head = mergeGeoms([cylinder(.024,.015,2.02),bend,cylinder(.024,1.97,2.02,.38),rose]);
  const nozzle = cylinder(.052,1.895,1.901,.38);
  for (const shower of frontage.showers.filter(s=>s.id.startsWith("np-shower-north-"))) {
    const [x,z] = shower.at;
    const fixture = new THREE.Group();
    const swivel = THREE.MathUtils.degToRad(shower.id==="np-shower-north-w" ? -27 : 27);
    const body = new THREE.Mesh(mergeGeoms([...steel,head.clone().rotateY(swivel)]),metal);
    const face = new THREE.Mesh(nozzle.clone().rotateY(swivel),M.ironBlack);
    for (const mesh of [body,face]) {
      mesh.castShadow = mesh.receiveShadow = true;
      fixture.add(mesh);
    }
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
  // The short end strip continues through both corners in IMG_3169.
  bool endStrip = edge.x < .076;
  float along = endStrip ? q.y : q.x;
  float across = endStrip ? edge.x : edge.y;
  float px = max(.0001,length(fwidth(q)));
  // IMG_3169. Small transverse slots run in rows. Average the void
  // fraction once individual slots become smaller than a pixel.
  float gap = abs(fract(along/.024)-.5)*.024;
  float row = abs(fract((across-.008)/.009)-.5)*.009;
  // At an oblique angle the rows can merge while the long bars are
  // still distinct. Integrate each axis independently, including corners.
  vec2 footprint = max(abs(dFdx(q)),abs(dFdy(q)));
  vec2 axes = endStrip ? footprint.yx : footprint;
  float bars = mix(1.-smoothstep(.007,.010,gap),.7083,smoothstep(.005,.014,axes.x));
  float rows = mix(1.-smoothstep(.001,.003,row),.4444,smoothstep(.0018,.005,axes.y));
  float slot = bars*rows;
  slot *= smoothstep(.005,.009,rim)*(1.-smoothstep(.067,.071,across));
  float seam = 1.-smoothstep(.0015,.0015+px,abs(rim-.077));
  float grit = mix(vnoise2(q*140.),.5,smoothstep(.003,.012,px));
  // Pale mortar border around a single piece of banded stone. The
  // grain direction and mineral colours are estimated from the corner.
  vec2 strata = vec2(q.x+.4*q.y,q.y-.4*q.x);
  float band = fbm2(strata*vec2(5.,16.)+.8*fbm2(q*7.));
  float vein = 1.-smoothstep(.006,.025+px,abs(band-.49));
  vec3 stone = mix(vec3(.46,.42,.39),vec3(.77,.75,.72),smoothstep(.18,.80,band));
  stone = mix(stone,vec3(.84,.81,.75),.65*vein);
  float chips = vnoise2(strata*vec2(39.,75.)+band*2.);
  float calcite = smoothstep(.58,.79,chips+.13*grit);
  stone = mix(stone,vec3(.90,.86,.79),.45*calcite*(1.-smoothstep(.009,.027,px)));
  stone = mix(vec3(.68,.56,.40)*(.85+.3*chips),stone,smoothstep(.125,.132,rim+.009*grit));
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
