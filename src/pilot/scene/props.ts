import { alberto22BigLeaf, alberto22FarPots, alberto22Jade, HALL_22_FLOOR } from "./alberto22";
import { elena25FarPots, elena25Pot, threshold } from "./elena25";
import { addElenaPosts } from "./streetLanterns";
import poolFronts from "../../../data/north_pool_frontages.json";
import { northPatioY } from "./northPatios";
import * as THREE from "three";
import { MeshBuilder } from "../util/mesh";
import { toWorld, type P2 } from "../util/geom";
import { groundY, INNER_LENGTH, INNER, RISE, MIGUEL, MIGUEL_HW, WALK, WALK_FLOOR } from "./site";
import type { Mats } from "./materials";
import type { Architecture } from "./architecture";
import type { PlantBall } from "./foliage";
import { pilotMaterial } from "../render/materials/common";
import { ceramic } from "../render/materials/surfaces";
import frontages from "../../../data/north_pool_frontages.json";
import objects from "../../../data/objects.json";

export interface Props {
  group: THREE.Group;
  balls: PlantBall[];
  obstacles: { x: number; z: number; r: number }[];
}

/** Blue-on-white azulejo street plaque drawn on a canvas (no residents' names anywhere). */
function signTexture(text: string, w: number, darkTiles = false): THREE.CanvasTexture {
  const cw = 512;
  const ch = Math.max(96, Math.round((cw / w) * 0.22));
  const c = document.createElement("canvas");
  c.width = cw;
  c.height = ch;
  const g = c.getContext("2d")!;
  g.fillStyle = "#e9e6dc";
  g.fillRect(0, 0, cw, ch);
  // tile joints
  const tiles = Math.max(1, Math.round(w / 0.15));
  g.strokeStyle = "rgba(120,120,110,0.55)";
  g.lineWidth = 2;
  for (let i = 1; i < tiles; i++) {
    g.beginPath();
    g.moveTo((i / tiles) * cw, 0);
    g.lineTo((i / tiles) * cw, ch);
    g.stroke();
  }
  g.strokeStyle = "#1d3f8f";
  g.lineWidth = ch * 0.06;
  g.strokeRect(ch * 0.07, ch * 0.07, cw - ch * 0.14, ch - ch * 0.14);
  g.fillStyle = "#1d3f8f";
  g.font = "600 " + Math.round(ch * 0.5) + "px Georgia, 'Times New Roman', serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(text, cw / 2, ch * 0.54, cw * 0.86);
  if (text === "CALLE ELENA 18 36") {
    g.clearRect(0, 0, cw, ch);
    let x = 0;
    for (const word of text.split(" ")) {
      const width = word.length * 34;
      g.fillStyle = "#14181e";
      g.fillRect(x, 15, width, 66);
      g.fillStyle = "#faf9ed";
      g.font = "bold 44px Georgia, serif";
      g.fillText(word, x + width / 2, 50, width - 6);
      x += width + 12;
    }
  }
  if (darkTiles || text === "CALLE DE ELENA" || text === "CALLE MIGUEL 1 19") {
    // IMG_2800 and IMG_2967 at the mouth, IMG_2286 and IMG_2342
    // at the ramp. Both show light capitals on dark individual tiles.
    const width = cw / text.length;
    g.clearRect(0,0,cw,ch);
    g.font = "bold " + Math.round(ch*0.81) + "px Georgia, serif";
    [...text].forEach((letter,i)=>{
      if (letter === " ") return;
      g.fillStyle = "#181923";
      g.fillRect(i*width+1,0,width-2,ch);
      g.fillStyle = "#fffced";
      g.fillText(letter,(i+0.5)*width,ch*0.54,width-5);
    });
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function lathe(profile: [number, number][], seg = 18): THREE.BufferGeometry {
  return new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(r, y)), seg);
}

// IMG_3169: estimated metres from the o13 trunk to the pool-facing edge
// of its bed. The planting uses the same offset to leave the slats clear.
export const BIN_OFFSET: P2 = [-0.57, -0.834];

function northGardenFittings(M: Mats, group: THREE.Group, obstacles: Props["obstacles"]) {
  const fit = (name: string, x: number, z: number, r: number, ...parts: THREE.Mesh[]) => {
    const fitting = new THREE.Group();
    fitting.name = name;
    fitting.position.set(x, groundY(x, z), z);
    for (const part of parts) {
      part.castShadow = part.receiveShadow = true;
      fitting.add(part);
    }
    group.add(fitting);
    obstacles.push({ x, z, r });
  };

  // IMG_2363, 2207 and 3169: flanged dark post and a pale rounded diffuser.
  // The cap only reflects the scene light.
  const post = frontages.bollards.find(b => b.id === "np-bollard-east")!;
  const body = lathe([
    [.12,-.015],[.12,.025],[.115,.033],[.1,.033],[.096,.052],
    [.09,.06],[.09,.288],[.093,.292],[.093,.31],[.088,.315],[0,.315],
  ], 24);
  const cap = lathe([
    [.08,.312],[.08,.465],[.077,.49],[.066,.512],[.048,.528],[.026,.537],[0,.54],
  ], 24);
  // Afterlight's stone extends .36 m beyond the .75 m lane half-width
  // (surfaces.ts). An estimated .191 m east of the shared anchor puts the
  // centre 1.331 m off the lane axis, leaving .10 m of grass past the foot.
  const eastOffset = .191;
  fit(post.id, post.at[0] + eastOffset, post.at[1], .12,
    new THREE.Mesh(body, M.ironGreen), new THREE.Mesh(cap, M.ceramicWhite));

  // IMG_3169: daylight under the basket, long supporting slats, a narrow
  // metal lip and a dark open liner. Dimensions and slat count are estimates.
  const tree = objects.find(o => o.id === "o13")!;
  const slats = new MeshBuilder();
  for (let i = 0; i < 27; i++) {
    const angle = i * 2 * Math.PI / 27;
    const x = Math.sin(angle), z = -Math.cos(angle);
    slats.seed = i / 27;
    slats.obox(.22 * x, .22 * z, -z, x, .039, .028, i % 9 === 0 ? -.015 : .16, .747);
  }
  const liner = lathe([
    [0,.17],[.2,.17],[.207,.18],[.207,.758],[.194,.758],[.194,.198],[0,.198],
  ], 36);
  const rim = lathe([
    [.203,.745],[.231,.745],[.236,.751],[.236,.773],[.229,.78],
    [.193,.78],[.188,.775],[.188,.746],[.196,.746],
  ], 36);
  fit("o13-bin", tree.x + BIN_OFFSET[0], tree.z + BIN_OFFSET[1], .24,
    new THREE.Mesh(slats.build(), M.timberBench), new THREE.Mesh(liner, M.ironBlack), new THREE.Mesh(rim, M.steel));
}

// IMG_2342. Provisional midpoint of two roof projections (±0.45 m).
// One closed casting seated in the turf. Radius and height above grass
// in millimetres, followed by normal angle from vertical in degrees.
function lawnCover() {
  const profile = [
    [428,-8,180],[430,-6,90],[430,8,90],[425,13,0],
    [329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],
    [106,9,0],[102,13,0],[96,13,0],[92,9,0],
    [69,9,0],[65,13,0],[60,13,0],[56,9,0],
  ];
  const b = new MeshBuilder();
  const count = 64;
  const bottom = b.vertex([0,-.008,0],[0,-1,0],0,0);
  const top = b.vertex([0,.009,0],[0,1,0],0,0);
  let previous: number[] = [];
  for (const [radius, height, angle] of profile) {
    const tilt = angle*Math.PI/180;
    const ring = Array.from({length:count},(_,i)=>{
      const a = 2*Math.PI*i/count, x = Math.cos(a), z = Math.sin(a);
      const u = x*radius/1000, v = z*radius/1000;
      return b.vertex([u,height/1000,v],[x*Math.sin(tilt),Math.cos(tilt),z*Math.sin(tilt)],u,v);
    });
    for (let i=0;i<count;i++) {
      const j = (i+1)%count;
      if (!previous.length) b.tri(bottom,ring[i],ring[j]);
      else {
        b.tri(previous[i],ring[i],ring[j]);
        b.tri(previous[i],ring[j],previous[j]);
      }
    }
    previous = ring;
  }
  for (let i=0;i<count;i++) b.tri(top,previous[(i+1)%count],previous[i]);
  const iron = pilotMaterial({
    key: "elena-lawn-cover",
    surface: `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float r = length(uv);
  float aa = clamp(.55*fwidth(r),.001,.012);
  float collar = smoothstep(.320-aa,.320+aa,r);
  float joint = 1.-smoothstep(.003,.006+aa,abs(r-.320));
  float ribs = min(abs(r-.0625),abs(r-.099));
  float worn = 1.-smoothstep(.003,.005+aa,ribs);
  float grain = (vnoise2(uv*255.)-.5)*(1.-smoothstep(.002,.008,pfwidth(uv)));
  float oxide = vnoise2(uv*19.)*.65+vnoise2(uv*72.)*.35;
  vec3 casting = mix(vec3(.15,.146,.13),vec3(.35,.342,.30),oxide);
  s.albedo = (casting+.115*collar+.09*worn)*(1.+.55*grain)*(1.-.81*joint);
  s.albedo *= 1.-.34*smoothstep(.41,.43,r);
  s.height = .00047*grain+.00035*oxide;
  s.metal = .42-.31*collar;
  s.rough = .74+.12*collar-.16*worn;
  return s;
}`,
  });
  const cover = new THREE.Mesh(b.build(),iron);
  cover.name = "elena-lawn-cover";
  cover.position.set(-154.68,.098,61.42);
  cover.receiveShadow = true;
  return cover;
}

// IMG_2204/2205. The registry fixes the wall and Inspect supplies the
// turn and floor. Depth within the private garden remains provisional.
function patioFurniture(M: Mats, group: THREE.Group) {
  const place = (id:string, b:MeshBuilder, material=M.painted) => {
    const item=poolFronts.furniture.find(f=>f.id===id)!;
    const mesh=new THREE.Mesh(b.build(),material);
    mesh.name=id+(material===M.painted ? "" : "-canopy");
    mesh.rotation.y=(item.turn??0)*Math.PI/180;
    mesh.position.set(item.at[0],northPatioY,item.at[1]);
    mesh.castShadow=mesh.receiveShadow=true;
    group.add(mesh);
  };
  // Inspect dimensions, with open slatted backs and tubular-width rails.
  function chair(b:MeshBuilder,x:number,z:number,side:number,arms=false) {
    const back=z+side*.21;
    for(const u of [x-.21,x+.21]) {
      for(const v of [back,z-side*.21])
        b.box(u-.015,0,v-.015,u+.015,v===back ? .85 : arms ? .62 : .42,v+.015);
      if(arms) b.box(u-.02,.62,z-.23,u+.02,.66,z+.23);
    }
    b.box(x-.23,.42,z-.23,x+.23,.46,z+.23);
    for(let j=0;j<4;j++) {
      const y=.515+.097*j;
      b.box(x-.225,y,back-.016,x+.225,y+.072,back+.016);
    }
  }
  const dining=new MeshBuilder(), single=new MeshBuilder();
  dining.box(-.90,.725,-.45,.90,.755,.45);
  for(const side of [-1,1]) {
    for(const x of [-.84,.84])
      dining.box(x-.02,0,side*.39-.02,x+.02,.725,side*.39+.02);
    for(const x of [-.55,0,.55]) chair(dining,x,side*.75,side);
  }
  chair(single,0,0,1,true);
  place("np-patio-dining-a",dining);
  place("np-patio-armchair",single);
  // IMG_2205 x245–370. The Inspect pole is 0.92 m from the wall.
  // Limit the half-span to 0.79 m so the back hem clears the render
  // and the sill above. The pole and turn retain the evidence anchor.
  const mast = new MeshBuilder(), fabric = new MeshBuilder();
  mast.box(-.21,0,-.21,.21,.08,.21);
  mast.box(-.023,.08,-.023,.023,2.76,.023);
  mast.box(-.045,2.76,-.045,.045,2.81,.045);
  const r=.79;
  for(let i=0;i<4;i++){
    const a=i*Math.PI/2, x=Math.cos(a), z=Math.sin(a);
    const point=(u:number,y:number,d:number):[number,number,number] =>
      [u*x-d*z,y,u*z+d*x];
    fabric.quad(point(-r,2.33,r),point(r,2.33,r),point(.03,2.77,.03),point(-.03,2.77,.03));
    fabric.quad(point(-r,2.24,r),point(r,2.24,r),point(r,2.33,r),point(-r,2.33,r));
  }
  place("np-patio-parasol",mast);
  const canvas=pilotMaterial({
    key:"np-patio-canvas",params:{side:THREE.DoubleSide},
    surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(.337,.366,.397)*(.93+.14*fbm2(uv*6.));
  s.rough = .91;
  return s;
}`,
  });
  place("np-patio-parasol",fabric,canvas);
}

export function buildProps(M: Mats, archi: Architecture): Props {
  const group = new THREE.Group();
  group.name = "props";
  addElenaPosts(group);
  const balls: PlantBall[] = [];
  const obstacles: Props["obstacles"] = [];

  // street plaques
  for (const s of archi.signs) {
    const h = s.h ?? (s.text.length <= 3 ? 0.18 : 0.22);
    const g = new THREE.PlaneGeometry(s.w, h);
    const mat = ceramic(signTexture(s.text, s.w, s.darkTiles), new THREE.Color(0.8, 0.8, 0.76), "sign-" + s.text.replace(/\s/g, ""));
    const m = new THREE.Mesh(g, mat);
    m.position.set(s.x + s.nx * 0.012, s.y, s.z + s.nz * 0.012);
    m.lookAt(s.x + s.nx, s.y, s.z + s.nz);
    group.add(m);
  }

  // terracotta pots with shrubs: the pair at the walkway's west arch (IMG_2520), the Calle Miguel passage (IMG_2541 / 2469)
  const potGeo = lathe([[0.0, 0.0], [0.17, 0.0], [0.2, 0.05], [0.25, 0.42], [0.28, 0.46], [0.29, 0.5], [0.255, 0.5], [0.23, 0.46], [0.0, 0.44]]);
  const smallPot = lathe([[0, 0], [0.11, 0], [0.13, 0.04], [0.16, 0.28], [0.18, 0.31], [0.15, 0.31], [0, 0.29]]);
  const glazedPot = lathe([[0, 0], [0.12, 0], [0.2, 0.12], [0.24, 0.3], [0.2, 0.48], [0.16, 0.52], [0.18, 0.55], [0.14, 0.55], [0, 0.5]]);
  const saucerGeo = lathe([[0, 0], [0.22, 0], [0.27, 0.035], [0.255, 0.04], [0.2, 0.012], [0, 0.012]], 24);
  // IMG_2520, 2519, 2690. The south pot carries the heavier lime bloom.
  // Last two profile stations form a recessed soil surface inside the lip.
  const hallProfile: [number, number][] = [[0,0],[0.17,0],[0.18,0.023],[0.185,0.07],[0.245,0.41],
    [0.265,0.417],[0.272,0.476],[0.268,0.486],[0.249,0.486],[0.232,0.436],[0,0.436]];
  const hallPot = lathe(hallProfile, 32);
  // LatheGeometry stores a full profile per wedge. Collect the last quad
  // of every wedge into a single soil draw, preserving triangle winding.
  const indices = hallPot.getIndex()!.array;
  const stride = (hallProfile.length - 1) * 6;
  const clay: number[] = [], soil: number[] = [];
  for (let i = 0; i < indices.length; i += stride) {
    const end = i + stride;
    clay.push(...indices.subarray(i, end - 6));
    soil.push(...indices.subarray(end - 6, end));
  }
  hallPot.setIndex(clay.concat(soil));
  hallPot.clearGroups();
  hallPot.addGroup(0, clay.length, 0);
  hallPot.addGroup(clay.length, soil.length, 1);
  const hallClay = pilotMaterial({
    key: "elena-arch-clay",
    surface: `PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${WALK_FLOOR.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${WALK.ox},${WALK.oz}), vec2(${WALK.cx},${WALK.cz})));
      float grain = vnoise(wp * 135.);
      float patchiness = fbm3(wp * vec3(12.,17.,12.)) + .19*(grain-.5);
      // Dry salt blooms concentrate on the lower south wall of the pot.
      float lime = smoothstep(.57,.68,patchiness + .102*south - .25*height);
      vec3 clay = vec3(.25,.067,.032) * (.65 + .49*patchiness + .19*grain);
      s.albedo = mix(clay, vec3(.65,.53,.41), lime * mix(.11,.94,south));
      float lip = smoothstep(.411,.428,height) - smoothstep(.43,.447,height);
      float shade = .43 + .57*smoothstep(.025,.135,height);
      shade *= (1. - .33*lip) * (1. - .30*smoothstep(.37,.49,height));
      s.albedo *= shade * mix(.76,.54,south);
      s.rough = .87;
      s.height = grain*.001 + lime*.0013;
      return s;
    }`,
  });
  const pot = (x: number, y: number, z: number, big: boolean, flower: PlantBall["flower"] = "none", glazed = false, hallSide = 0, ownLeaves = false) => {
    const m = hallSide ? new THREE.Mesh(hallPot, [hallClay, M.soil]) : new THREE.Mesh(glazed ? glazedPot : big ? potGeo : smallPot, glazed ? M.ceramicBlue : M.pot);
    if (hallSide && !big) m.scale.set(.66, .64, .66);
    m.position.set(x, y + (hallSide ? 0.012 * (big ? 1 : 0.7) : 0.03), z);
    // terracotta saucer under every pot, with a dark damp ring
    const sc = new THREE.Mesh(saucerGeo, hallSide ? hallClay : M.pot);
    sc.position.set(x, y, z);
    sc.scale.setScalar(big ? 1.0 : 0.7);
    sc.receiveShadow = true;
    group.add(sc);
    m.rotation.y = x * 3.1;
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
    const top = big ? 0.5 : glazed ? 0.55 : 0.31;
    if (!ownLeaves) balls.push({ x, y: y + top + (hallSide && big ? 0.47 - hallSide * 0.055 : big ? 0.45 : 0.26), z, r: hallSide && big ? 0.46 : big ? 0.48 : 0.28, n: big ? 520 : 180, flower, hall: !!hallSide });
    obstacles.push({ x, z, r: big ? 0.38 : 0.25 });
  };
  for (const side of [-1, 1]) {
    const [x,z] = elena25Pot(side);
    pot(x, threshold, z, true, "none", false, 0, true);
  }
  for (const [x,z] of elena25FarPots) pot(x, threshold, z, true, "none", false, 0, true);
  for (const [x,z] of [...alberto22FarPots, alberto22Jade, alberto22BigLeaf]) pot(x, HALL_22_FLOOR + threshold, z, true, "none", false, 0, true);
  for (const c of [-1.0, 1.0]) {
    const [x, z] = toWorld(WALK, 8.25, c);
    pot(x, WALK_FLOOR, z, true, "none", false, c);
  }
  // IMG_2202. Short whitewashed beds under the four hedges. Estimated
  // 0.70 × 0.42 m rims stay inside the existing 0.45 m exclusion circles.
  const beds = new MeshBuilder(), compost = new MeshBuilder();
  for (const [a, c] of [[9.55, -0.91], [10.08, 0.92], [11.15, -0.93], [11.55, 0.94]]) {
    const [x, z] = toWorld(WALK, a, c);
    const bed = (mesh: MeshBuilder, u: number, v: number, len: number, w: number, low: number, high: number) => {
      const [px,pz] = toWorld(WALK,a+u,c+v);
      mesh.obox(px,pz,WALK.ax,WALK.az,len,w,WALK_FLOOR+low,WALK_FLOOR+high);
    };
    bed(beds,0,0,.677,.395,0,.255);
    bed(compost,0,0,.636,.357,.255,.292);
    for (const sign of [-1,1]) {
      bed(beds,sign*.33,0,.04,.42,.255,.314);
      bed(beds,0,sign*.19,.62,.04,.255,.314);
    }
    obstacles.push({x,z,r:.25});
    balls.push({x,y:WALK_FLOOR+.57,z,r:.28,n:180,flower:"none",hall:true});
    // The clipped hedges rise behind the pots toward the private gates.
    for (let i = 0; i < 3; i++) {
      const [bx, bz] = toWorld(WALK, a + 0.24 * i, c);
      balls.push({ x: bx, y: WALK_FLOOR + 0.81 + i * 0.23 + (c > 0 ? 0.12 : 0), z: bz, r: 0.34 + 0.03 * i, n: 235, hall: true });
    }
  }
  for (const mesh of [new THREE.Mesh(beds.build(),M.painted),new THREE.Mesh(compost.build(),M.soil)]) {
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.name = "elena-hedge-bed";
    group.add(mesh);
  }
  for (const [a, c, big] of [[1.78, -MIGUEL_HW + 0.35, true], [1.68, MIGUEL_HW - 0.35, true], [5.6, -MIGUEL_HW + 0.3, false]] as const) {
    const [x, z] = toWorld(MIGUEL, a, c);
    pot(x, RISE, z, big, "none", !big);
  }
  for(const side of [-1,1]) {
    const [x,z]=toWorld(INNER,INNER_LENGTH-1.72,side*0.86);
    pot(x,RISE,z,false,"red");
  }
  // geranium pots on the junction steps and by doors along the lanes
  pot(-150.6,0,46.7,false,"red");
  // IMG_3170 shows a shrub growing directly in the soil. Preserve the
  // former pot's position in the seeded foliage sequence only.
  balls.push({x:-158.6,y:.57,z:26.6,n:180,r:.28,flower:"red",retired:true});
  pot(-146.0,0,47.6,false,"red");

  // dark timber bench in the Calle Miguel passage (IMG_2541)
  {
    const b = new MeshBuilder();
    const [x, z] = toWorld(MIGUEL, 5.75, MIGUEL_HW - 0.28);
    const ux = MIGUEL.ax;
    const uz = MIGUEL.az;
    for (let j=-2;j<=2;j++) b.obox(x+MIGUEL.cx*j*0.082,z+MIGUEL.cz*j*0.082,ux,uz,1.5,0.074,0.42,0.46);
    for(const y of [0.55,0.67,0.79]) b.obox(x+MIGUEL.cx*0.17,z+MIGUEL.cz*0.17,ux,uz,1.5,0.045,y,y+0.105);
    for (const s of [-0.65, 0.65]) {
      b.obox(x + ux * s, z + uz * s, ux, uz, 0.06, 0.4, 0, 0.42);
      b.obox(x + ux * s + MIGUEL.cx * 0.17, z + uz * s + MIGUEL.cz * 0.17, ux, uz, 0.05, 0.05, 0.42, 0.9);
    }
    const m = new THREE.Mesh(b.build().translate(0,RISE,0), M.timberBench);
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
    obstacles.push({ x: x + ux * 0.5, z: z + uz * 0.5, r: 0.35 }, { x: x - ux * 0.5, z: z - uz * 0.5, r: 0.35 });
  }

  patioFurniture(M,group);
  group.add(lawnCover());
  northGardenFittings(M, group, obstacles);
  return { group, balls, obstacles };
}
