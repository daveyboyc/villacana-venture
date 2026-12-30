import * as THREE from "three";
import { MeshBuilder, type V3 } from "../util/mesh";
import type { P2 } from "../util/geom";
import { POOL_WATER_Y } from "./site";
import type { PoolPlan } from "./poolPlan";
import { G } from "../render/globals";
import { pilotMaterial } from "../render/materials/common";
import { water } from "../render/materials/surfaces";
import type { Mats } from "./materials";
import { mergeGeoms } from "./foliage";

// Shared by the visible torus and the clearance check on the north deck.
export const ringMount = 0.104, ringRadius = 0.287, wrapRadius = 0.066;

export interface PoolBuild {
  group: THREE.Group;
  obstacles: { x: number; z: number; r: number }[];
}

// IMG_2204/2205: narrow cream arris above the dark mosaic, warmer
// stone on the apron. Wetting, mineral flecks and joint width are
// provisional. Follow the rolled profile rather than the camera.
function northCoping() {
  return pilotMaterial({
    key: "north-pool-coping",
    surface: /* glsl */ `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 p = wp.xz - vec2(-176.66,20.09);
  float fw = max(.0005,length(fwidth(wp)));
  float wash = vnoise2(p*5.3);
  float grain = (vnoise2(p*68.+wash)-.5)*(1.-smoothstep(.005,.016,fw));
  float pit = smoothstep(.26,.47,grain);
  // The deck-side slope runs from +30 mm down to +2 mm. Keep
  // its thin bedding line off the pool-facing bevel.
  float top = smoothstep(.65,.92,wn.y);
  float seat = top*(1.-smoothstep(.002,.005+.2*fw,wp.y))*min(1.,.012/fw);
  float damp = (1.-top)*(1.-smoothstep(-.013,.012,wp.y+.006*(wash-.5)));
  float crest = smoothstep(.016,.03,wp.y);
  vec3 cream = mix(vec3(.90,.835,.715),vec3(.76,.635,.476),.59*wash);
  s.albedo = cream*(1.+.065*crest+.13*grain-.16*pit-.21*seat);
  s.albedo *= mix(vec3(1.),vec3(.66,.76,.82),damp);
  s.rough = .62+.09*pit-.22*damp-.08*crest;
  s.ao = 1.-.39*damp-.15*seat;
  s.height = .0005*grain-.00065*pit-.0006*seat;
  return s;
}`,
  });
}

/** Shared edge vertices avoid gaps around the lobes. The narrow rolled lip
 * sits over the inlaid cream border in the ground material. */
export function basin(group: THREE.Group, plan: PoolPlan, M: Pick<Mats, "poolTile" | "coping">, waterY = POOL_WATER_Y) {
  const { water: ring, id: name } = plan;
  const lip = new MeshBuilder(), wall = new MeshBuilder(), surface = new MeshBuilder();
  // Both registry outlines have re-entrant corners. A centre fan crosses the deck.
  surface.horizontal(ring, waterY);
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
    [wall,M.poolTile,"mosaic"], [lip,name === "north" ? northCoping() : M.coping,"coping"], [surface,water(plan),"water"],
  ] as const) {
    const mesh = new THREE.Mesh(builder.build(),material);
    mesh.name = name + "-" + id;
    mesh.receiveShadow = true;
    mesh.castShadow = id === "coping";
    group.add(mesh);
  }
}

// IMG_2204 and 2205. Narrow dark garden reflections separate the pale
// deck and sky on the stainless rails. Use the north shower kit's steel
// (#e6eaec in linear light, 0.88 metallic). The finish and sky opening
// are estimates. Retain the normal sun response, including its shadows.
export function northSteel() {
  const steel = pilotMaterial({
    key: "north-pool-steel",
    uniforms: { uCourtSkyGain: G.uSkyGain, uCourtSun: G.uSunIntensity },
    surface: /* glsl */ `
uniform float uCourtSkyGain;
uniform float uCourtSun;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(.791,.823,.839);
  s.metal = .88;
  s.rough = .25+.06*vnoise(wp*40.);
  // Dark contact under the rolled edge and at the post seat.
  s.ao = .52+.48*smoothstep(.001,.012,abs(wp.y));
  return s;
}`,
  });
  // The environment cube contains sky and a constant ground colour.
  // Estimate reflected local radiance before the standard GGX integration.
  const compile = steel.onBeforeCompile;
  steel.onBeforeCompile = function(shader, renderer) {
    compile.call(this,shader,renderer);
    shader.fragmentShader = shader.fragmentShader.replace("#include <lights_fragment_end>", /* glsl */ `
#if defined(USE_ENVMAP) && defined(RE_IndirectSpecular)
  {
    vec3 r = inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix);
    float blur = .5*material.roughness;
    // Looking down from the pool edge, the cream apron gives way to
    // darker water toward the centre. Keep the transition broad.
    vec2 inward = normalize(vec2(-176.66,20.09)-vPWorld.xz);
    float basin = smoothstep(.06,.67,dot(inward,r.xz));
    vec3 deck = vec3(.62,.54,.43)*(.87+uSunColor*uCourtSun*max(0.,uSunDir.y)*RECIPROCAL_PI);
    vec3 ground = mix(deck,vec3(.18,.48,.56),basin);
    // Approximate 6 m eaves across a 13 m opening, with hedge below.
    float eave = (6.-vPWorld.y)/13.;
    float plaster = smoothstep(.11-blur,.11+blur,r.y);
    vec3 bank = mix(vec3(.08,.11,.065),vec3(1.65,1.56,1.40),plaster);
    vec3 court = mix(ground,bank,smoothstep(-.08-blur,-.08+blur,r.y));
    float sky = smoothstep(eave-blur,eave+blur,r.y);
    float dry = smoothstep(-.16,-.02,vPWorld.y);
    radiance = mix(radiance,mix(court,radiance*uCourtSkyGain,sky),dry*uBounce);
  }
#endif
#include <lights_fragment_end>`);
  };
  return steel;
}

// IMG_2204/2205 show rounded stainless shoulders. Redistribute the
// original 35 spans without changing the Catmull path. These provisional
// arc stations (in old ring units) limit chord error on both ladder widths.
// Keep the socket, crown (12–13) and waterline through shaft (25–35) fixed.
const ladderStations = [
  0, 1, 3.79, 4.77, 5.46, 5.91, 6.37, 6.87, 7.66, 8.64, 9.78, 10.95, 12,
  13, 14.08, 15.14, 16.11, 17, 17.83, 18.56, 19.29, 19.94, 20.75, 21.79, 23.15, 25,
];
class NorthLadderRail extends THREE.CatmullRomCurve3 {
  // TubeGeometry uses this mapping for both ring centres and tangents.
  override getUtoTmapping(u: number, distance: number) {
    const ring = u * 35, i = Math.floor(ring);
    if (ring > 1 && ring < 25)
      u = THREE.MathUtils.lerp(ladderStations[i],ladderStations[i+1],ring-i) / 35;
    return super.getUtoTmapping(u,distance);
  }
}

export function buildPools(M: Mats, plans: PoolPlan[], northFinish = M.steel): PoolBuild {
  const group = new THREE.Group();
  group.name = "pool-gardens";
  const obstacles: PoolBuild["obstacles"] = [];
  for (const plan of plans) basin(group,plan,M);

  const steel: THREE.BufferGeometry[] = [], court: THREE.BufferGeometry[] = [];
  const fittings = (plan: PoolPlan) => plan.id === "north" ? court : steel;
  const pipe = (parts: THREE.BufferGeometry[], points: V3[], radius = 0.022, Path = THREE.CatmullRomCurve3) => {
    const curve = new Path(points.map(p=>new THREE.Vector3(...p)));
    const tube = new THREE.TubeGeometry(curve,points.length*7,radius,10,false);
    parts.push(tube);
    return tube;
  };
  const foot = (parts: THREE.BufferGeometry[], x: number,z: number) => {
    if (parts === court) {
      // Provisional rolled socket inside the original 70 mm radius
      // and 28 mm height. The central opening seats around the tube.
      const section = [[.07,0],[.07,.003],[.068,.006],[.066,.007],
        [.063,.013],[.056,.024],[.05,.027],[.032,.027],[.028,.028],[.018,.028]];
      parts.push(new THREE.LatheGeometry(section.map(([r,y])=>new THREE.Vector2(r,y)),24).translate(x,0,z));
      return;
    }
    parts.push(new THREE.CylinderGeometry(0.055,0.07,0.028,16).translate(x,0.014,z));
  };
  // data/objects.json o2, o3 and o28. The anchors are on land, the
  // submerged runs fall inboard. Interpolate both sides from the pair.
  function ladder(parts: THREE.BufferGeometry[], a: P2, b: P2, base: P2) {
    const [mx,mz] = base;
    const dx = b[0]-a[0], dz = b[1]-a[1];
    const width = Math.hypot(dx,dz);
    let rings: THREE.Vector3[] = [];
    for (const sign of [-1,1]) {
      const [x,z] = sign < 0 ? a : b;
      const fx = mx+dx*sign/2, fz = mz+dz*sign/2;
      foot(parts,x,z);
      const path = parts === court ? NorthLadderRail : THREE.CatmullRomCurve3;
      const tube = pipe(parts,[[x,0,z],[x,0.59,z],[(x+fx)/2,0.79,(z+fz)/2],[fx,0.56,fz],[fx,-0.96,fz]],.022,path);
      // Both rails are translates. Sample the first at TubeGeometry's
      // actual ring centres so the bowed shaft meets each tread.
      if (parts === court && sign < 0)
        rings = tube.parameters.path.getSpacedPoints(tube.parameters.tubularSegments);
      obstacles.push({x,z,r:0.09});
    }
    // North kit ladder.glb. Restore the three underwater tread levels
    // while retaining the existing deck sockets and shaft endpoints.
    const treads = parts === court ? [-.22,-.48,-.74] : [-.12,-.44,-.76];
    for (const y of treads) {
      let x = mx, z = mz;
      if (parts === court) {
        const i = rings.findIndex(p => p.y <= y);
        const p = rings[i-1], q = rings[i];
        const centre = p.clone().lerp(q,(y-p.y)/(q.y-p.y));
        x = centre.x+dx/2;
        z = centre.z+dz/2;
      }
      parts.push(new THREE.BoxGeometry(width,0.028,0.1).rotateY(-Math.atan2(dz,dx)).translate(x,y,z));
    }
  }
  for (const plan of plans) {
    for (const args of plan.ladders ?? []) ladder(fittings(plan),...args);
  }

  for (const plan of plans) {
    const { steps } = plan;
    if (!steps) continue;
    const { start: [x,z], forward: [ux,uz] } = steps;
    for (const side of [-0.35,0.35]) {
      const at = (s: number,y: number): V3 => [x+s*ux-side*uz,y,z+s*uz+side*ux];
      const start = at(-0.35,0);
      foot(fittings(plan),start[0],start[2]);
      pipe(fittings(plan),[start,at(-0.35,0.68),at(-0.21,0.86),at(0.12,0.8),at(0.95,0.39),at(1.11,0.21),at(1.11,-0.74)]);
      obstacles.push({x:start[0],z:start[2],r:0.08});
    }
  }

  for (const [x,z] of plans.flatMap(p => p.showers ?? [])) {
    foot(steel,x,z);
    pipe(steel,[[x,0,z],[x,1.8,z],[x-0.03,1.99,z],[x-0.19,2.13,z],[x-0.33,2.13,z],[x-0.36,2.09,z]],0.024);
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
  for (const plan of plans) for (const [x,z] of plan.rings ?? []) {
    const { centre } = plan, parts = fittings(plan);
    const angle = Math.atan2(centre[0]-x,centre[1]-z);
    foot(parts,x,z);
    parts.push(new THREE.CylinderGeometry(0.025,0.031,1.23,12).translate(x,0.615,z));
    const mount = (g: THREE.BufferGeometry) => g.translate(0,0,ringMount).rotateY(angle).translate(x,0.92,z);
    parts.push(new THREE.BoxGeometry(0.042,0.04,0.21).rotateY(angle).translate(x+0.08*Math.sin(angle),1.135,z+0.08*Math.cos(angle)));
    orange.push(mount(new THREE.TorusGeometry(ringRadius,0.064,14,56)));
    for(let k=0;k<4;k++) {
      wraps.push(mount(new THREE.TorusGeometry(ringRadius,wrapRadius,14,6,0.32).rotateZ(k*Math.PI/2-0.16)));
      wraps.push(mount(new THREE.TorusGeometry(0.351,0.006,6,16,Math.PI/2).rotateZ(k*Math.PI/2)));
    }
    obstacles.push({x,z,r:0.13});
  }
  for (const [parts,mat] of [[steel,M.steel],[court,northFinish],[orange,M.lifeRing],[wraps,M.lifeRingWhite]] as const) {
    if (!parts.length) continue;
    const mesh = new THREE.Mesh(mergeGeoms(parts),mat);
    mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
  }

  return { group, obstacles };
}
