import * as THREE from "three";
import { MeshBuilder } from "../util/mesh";
import { toWorld } from "../util/geom";
import { RISE, MIGUEL, MIGUEL_HW, WALK, WALK_FLOOR } from "./site";
import type { Mats } from "./materials";
import type { Architecture } from "./architecture";
import type { PlantBall } from "./foliage";
import { ceramic } from "../render/materials/surfaces";

export interface Props {
  group: THREE.Group;
  balls: PlantBall[];
  obstacles: { x: number; z: number; r: number }[];
}

/** Blue-on-white azulejo street plaque drawn on a canvas (no residents' names anywhere). */
function signTexture(text: string, w: number): THREE.CanvasTexture {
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
  if (text === "CALLE DE ELENA" || text === "CALLE MIGUEL 1 19") {
    const dark = text.includes("MIGUEL");
    const width = cw / text.length;
    g.clearRect(0,0,cw,ch);
    g.font = "bold " + Math.round(ch*0.81) + "px Georgia, serif";
    [...text].forEach((letter,i)=>{
      if (letter === " ") return;
      g.fillStyle = dark ? "#181923" : "#fffced";
      g.fillRect(i*width+1,0,width-2,ch);
      g.fillStyle = dark ? "#fffced" : "#171827";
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

export function buildProps(M: Mats, archi: Architecture): Props {
  const group = new THREE.Group();
  group.name = "props";
  const balls: PlantBall[] = [];
  const obstacles: Props["obstacles"] = [];

  // street plaques
  for (const s of archi.signs) {
    const h = s.text.length <= 3 ? 0.18 : 0.22;
    const g = new THREE.PlaneGeometry(s.w, h);
    const mat = ceramic(signTexture(s.text, s.w), new THREE.Color(0.8, 0.8, 0.76), "sign-" + s.text.replace(/\s/g, ""));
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
  const pot = (x: number, y: number, z: number, big: boolean, flower: PlantBall["flower"] = "none", glazed = false) => {
    const m = new THREE.Mesh(glazed ? glazedPot : big ? potGeo : smallPot, glazed ? M.ceramicBlue : M.pot);
    m.position.set(x, y + 0.03, z);
    // terracotta saucer under every pot, with a dark damp ring
    const sc = new THREE.Mesh(saucerGeo, M.pot);
    sc.position.set(x, y, z);
    sc.scale.setScalar(big ? 1.0 : 0.7);
    sc.receiveShadow = true;
    group.add(sc);
    m.rotation.y = x * 3.1;
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
    const top = big ? 0.5 : glazed ? 0.55 : 0.31;
    balls.push({ x, y: y + top + (big ? 0.45 : 0.26), z, r: big ? 0.48 : 0.28, n: big ? 520 : 180, flower });
    obstacles.push({ x, z, r: big ? 0.38 : 0.25 });
  };
  for (const c of [-1.0, 1.0]) {
    const [x, z] = toWorld(WALK, 8.25, c);
    pot(x, WALK_FLOOR, z, true);
  }
  for (const [a, c] of [[9.55, -0.91], [10.08, 0.92], [11.15, -0.93], [11.55, 0.94]]) {
    const [x, z] = toWorld(WALK, a, c);
    pot(x, WALK_FLOOR, z, false);
    // The clipped hedges rise behind the pots toward the private gates.
    for (let i = 0; i < 3; i++) {
      const [bx, bz] = toWorld(WALK, a + 0.24 * i, c);
      balls.push({ x: bx, y: WALK_FLOOR + 0.81 + i * 0.23 + (c > 0 ? 0.12 : 0), z: bz, r: 0.34 + 0.03 * i, n: 235 });
    }
  }
  for (const [a, c, big] of [[1.0, -MIGUEL_HW + 0.35, true], [0.85, MIGUEL_HW - 0.35, true], [5.6, -MIGUEL_HW + 0.3, false]] as const) {
    const [x, z] = toWorld(MIGUEL, a, c);
    pot(x, RISE, z, big, "none", !big);
  }
  // geranium pots on the junction steps and by doors along the lanes
  for (const [x, z] of [[-153.15, 60.55], [-151.45, 59.49], [-150.6, 46.7], [-158.6, 26.6], [-146.0, 47.6]] as const) pot(x, 0, z, false, "red");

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

  // white-nosed steps at the start of Calle Elena south (IMG_2540, IMG_2327), seen from the junction
  {
    const st = new MeshBuilder();
    const tr = new MeshBuilder();
    const ox = -153.67;
    const oz = 57.81;
    const ux = 0.526;
    const uz = 0.85;
    for (let k = 0; k < 4; k++) {
      const s0 = 2.4 + k * 0.36;
      const s1 = k === 3 ? 7.5 : s0 + 0.36;
      const y = (k + 1) * 0.15;
      const cx = ox + ux * ((s0 + s1) / 2);
      const cz = oz + uz * ((s0 + s1) / 2);
      st.obox(cx, cz, ux, uz, s1 - s0, 1.5, 0, y - 0.02);
      tr.obox(cx + ux * 0.02, cz + uz * 0.02, ux, uz, s1 - s0 - 0.04, 1.5, y - 0.02, y);
      st.obox(ox + ux * (s0 + 0.02), oz + uz * (s0 + 0.02), ux, uz, 0.04, 1.5, y - 0.03, y + 0.003);
    }
    const sm = new THREE.Mesh(st.build(), M.painted);
    sm.castShadow = true;
    sm.receiveShadow = true;
    group.add(sm);
    const tm = new THREE.Mesh(tr.build(), M.terracotta);
    tm.castShadow = true;
    tm.receiveShadow = true;
    group.add(tm);
  }
  return { group, balls, obstacles };
}
