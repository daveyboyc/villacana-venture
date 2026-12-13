import * as THREE from "three";
import { MeshBuilder } from "../util/mesh";
import { toWorld } from "../util/geom";
import { MIGUEL, MIGUEL_HW, WALK, WALK_FLOOR, WALK_HW } from "./site";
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
  {
    const [x, z] = toWorld(WALK, 4.6, -WALK_HW + 0.3);
    pot(x, WALK_FLOOR, z, false, "red");
  }
  for (const [a, c, big] of [[1.0, -MIGUEL_HW + 0.35, true], [6.4, MIGUEL_HW - 0.35, true], [5.6, -MIGUEL_HW + 0.3, false]] as const) {
    const [x, z] = toWorld(MIGUEL, a, c);
    pot(x, 0, z, big, "none", !big);
  }
  // geranium pots on the junction steps and by doors along the lanes
  for (const [x, z] of [[-153.15, 60.55], [-151.45, 59.49], [-150.6, 46.7], [-158.6, 26.6], [-146.0, 47.6]] as const) pot(x, 0, z, false, "red");

  // dark timber bench in the Calle Miguel passage (IMG_2541)
  {
    const b = new MeshBuilder();
    const [x, z] = toWorld(MIGUEL, 3.9, MIGUEL_HW - 0.28);
    const ux = MIGUEL.ax;
    const uz = MIGUEL.az;
    b.obox(x, z, ux, uz, 1.5, 0.42, 0.42, 0.46);
    b.obox(x - MIGUEL.cx * 0.0, z, ux, uz, 1.5, 0.05, 0.75, 0.88);
    for (const s of [-0.65, 0.65]) {
      b.obox(x + ux * s, z + uz * s, ux, uz, 0.06, 0.4, 0, 0.42);
      b.obox(x + ux * s + MIGUEL.cx * 0.17, z + uz * s + MIGUEL.cz * 0.17, ux, uz, 0.05, 0.05, 0.42, 0.9);
    }
    const m = new THREE.Mesh(b.build(), M.timberBench);
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
    obstacles.push({ x: x + ux * 0.5, z: z + uz * 0.5, r: 0.35 }, { x: x - ux * 0.5, z: z - uz * 0.5, r: 0.35 });
  }

  // red cast slot drain and inset slabs at the junction (IMG_2540), meter hatch at the walkway portal (IMG_2518)
  {
    const d = new MeshBuilder();
    d.obox(-149.6, 54.9, 0.859, -0.512, 1.0, 0.14, -0.01, 0.006);
    d.obox(-143.4, 51.7, 0.859, -0.512, 0.7, 0.12, -0.01, 0.006);
    const m = new THREE.Mesh(d.build(), M.rubber);
    m.receiveShadow = true;
    group.add(m);
    const h = new MeshBuilder();
    const [x, z] = toWorld(WALK, -0.33, WALK_HW - 0.45);
    h.obox(x, z, WALK.cx, WALK.cz, 0.4, 0.04, 0.5, 0.95);
    const hm = new THREE.Mesh(h.build(), M.painted);
    hm.castShadow = true;
    group.add(hm);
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
  // lived-in clutter: coiled garden hoses on wall hooks, leaning brooms in recesses, spare saucers stacked by a bed
  {
    const hoseCoil = (x: number, y: number, z: number, nx: number, nz: number) => {
      const loops: THREE.BufferGeometry[] = [];
      for (let k = 0; k < 5; k++) {
        const g = new THREE.TorusGeometry(0.2 + k * 0.006, 0.011, 6, 36);
        g.rotateZ(k * 0.4);
        g.translate(0.004 * k, -0.012 * k, 0.022 * k);
        loops.push(g);
      }
      // the hose end dropping to the floor
      const tail = new THREE.CylinderGeometry(0.011, 0.011, y - 0.02, 6);
      tail.translate(0.17, -(y - 0.02) / 2 - 0.12, 0.05);
      loops.push(tail);
      for (const g of loops) {
        const m = new THREE.Mesh(g, M.hose);
        m.position.set(x + nx * 0.03, y, z + nz * 0.03);
        m.lookAt(x + nx, y, z + nz);
        m.castShadow = true;
        group.add(m);
      }
      // hook
      const hk = new MeshBuilder();
      hk.obox(x + nx * 0.04, z + nz * 0.04, -nz, nx, 0.04, 0.08, y + 0.17, y + 0.2);
      const hm = new THREE.Mesh(hk.build(), M.ironBlack);
      group.add(hm);
    };
    const broom = (x: number, z: number, y0: number, nx: number, nz: number, yaw: number) => {
      const g = new THREE.Group();
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.3, 8), M.timber);
      handle.position.y = 0.75;
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.05, 0.05), M.timberDark);
      head.position.y = 0.12;
      const brist = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.1, 0.045), M.coir);
      brist.position.y = 0.05;
      g.add(handle, head, brist);
      g.position.set(x - nx * 0.18, y0, z - nz * 0.18);
      g.rotation.set(0, yaw, 0, "YXZ");
      g.rotateX(-0.2);
      g.traverse((o) => { o.castShadow = true; o.receiveShadow = true; });
      group.add(g);
    };
    // walkway: hose on the south wall behind the red-flower pot, broom against the north wall by the arch
    {
      // coiled flat on the floor against the south wall, its end trailing to a tap
      const [x, z] = toWorld(WALK, 5.75, -WALK_HW + 0.32);
      for (let k = 0; k < 5; k++) {
        const g = new THREE.TorusGeometry(0.2 - k * 0.012, 0.012, 6, 36);
        g.rotateX(Math.PI / 2);
        g.translate(0.01 * k, 0.012 + k * 0.016, -0.008 * k);
        const m = new THREE.Mesh(g, M.hose);
        m.position.set(x, WALK_FLOOR, z);
        m.castShadow = true;
        group.add(m);
      }
      const [tx, tz] = toWorld(WALK, 5.75, -WALK_HW + 0.02);
      const tap = new MeshBuilder();
      tap.obox(tx, tz, WALK.ax, WALK.az, 0.05, 0.08, WALK_FLOOR + 0.55, WALK_FLOOR + 0.6);
      tap.obox(tx + WALK.cx * 0.04, tz + WALK.cz * 0.04, WALK.ax, WALK.az, 0.03, 0.03, WALK_FLOOR + 0.48, WALK_FLOOR + 0.58);
      const tm = new THREE.Mesh(tap.build(), M.steel);
      tm.castShadow = true;
      group.add(tm);
      const run = new THREE.CylinderGeometry(0.012, 0.012, 0.5, 6);
      const rm = new THREE.Mesh(run, M.hose);
      rm.position.set(tx + WALK.cx * 0.06, WALK_FLOOR + 0.25, tz + WALK.cz * 0.06);
      group.add(rm);
      void hoseCoil;
      const [bx, bz] = toWorld(WALK, 8.75, WALK_HW - 0.02);
      broom(bx, bz, WALK_FLOOR, -WALK.cx, -WALK.cz, Math.atan2(WALK.ax, WALK.az));
    }
    // Calle Miguel: broom in the corner by the far arch, stacked saucers by the bench
    {
      const [bx, bz] = toWorld(MIGUEL, 6.95, -MIGUEL_HW + 0.02);
      broom(bx, bz, 0, MIGUEL.cx, MIGUEL.cz, Math.atan2(MIGUEL.ax, MIGUEL.az));
      const sg = lathe([[0, 0], [0.16, 0], [0.2, 0.03], [0.19, 0.035], [0.15, 0.01], [0, 0.01]], 20);
      const [sx, sz] = toWorld(MIGUEL, 2.9, MIGUEL_HW - 0.25);
      for (let k = 0; k < 4; k++) {
        const m = new THREE.Mesh(sg, M.pot);
        m.position.set(sx, k * 0.022, sz);
        m.castShadow = true;
        group.add(m);
      }
    }
  }
  return { group, balls, obstacles };
}
