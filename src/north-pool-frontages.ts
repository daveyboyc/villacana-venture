import * as THREE from "three";
import data from "../data/north_pool_frontages.json";
import { plasterMaterial } from "./materials";
import { crazyPavingTexture } from "./north-pool-gardens";
import { addKitModel, addPoolFittings } from "./pool-kit";
import { raisedTerraceGroundOffset } from "./raised-terraces";
import { addSprites } from "./sprites";
import { siteY } from "./terrain";
import type { Vec2 } from "./types";

/**
 * Front gardens and facade details of the houses across the north pool from the roof station
 * (data/north_pool_frontages.json): white patio furniture and parasols, awnings on the house walls,
 * bougainvillea climbing them, pool showers, inspection hatches/covers, garden bollards, rooftop
 * water tanks, flowering shrubs, the white arch over the alley mouth and arched patio doors beside the
 * Elena gateway. The arch and the doors are structure and show in Layout; the rest is detail and shows with Show details.
 */

type Furniture = { id: string; kind: string; at: number[]; turn?: number; count?: number; seats?: number; open?: boolean; colour?: string; height?: number; size?: number };
type Awning = { id: string; wall: number[][]; out: number[]; height: number; depth: number; colour: string; stripes?: string; drop?: number };
type Climber = { id: string; at: number[]; height: number; spread: number; from?: number };
type Gate = { id: string; at: number[]; along: number[]; width: number; height: number; wall: number; rise: number; colour: string };
type Arch = { id: string; from: number[]; to: number[]; height: number; rise: number; depth: number; style?: "arch" | "canopy" };
type FrontDoor = { id: string; at: number[]; out: number[]; width: number; height: number; rise: number; leaves: "glazed" | "louvred"; step?: number; surround?: number; hood?: number; lanterns?: number[] };
type Shower = { id: string; at: number[]; turn?: number };
type RoofFixture = { id: string; kind: string; at: number[]; height: number; turn?: number };
type Hatch = { id: string; at: number[]; size: number[]; turn?: number };
type Cover = { id: string; at: number[]; turn?: number };
type Bollard = { id: string; at: number[] };
type Shrub = { id: string; kind: string; at: number[]; width?: number; height?: number; depth?: number; turn?: number; scale?: number };

/**
 * A pool-facing wall in the photographed north frontage (data/north_pool_frontages.json): its awnings and
 * climbers are the photographed ones, so the generator adds none there.
 */
export function inPhotographedFrontage(x: number, z: number, nx: number, nz: number): boolean {
  const f = data.photographedFrontage;
  return x >= f.box[0] && z >= f.box[1] && x <= f.box[2] && z <= f.box[3] && nx * f.facing[0] + nz * f.facing[1] > 0.5;
}

/** A generated garden wall or gate that gives way to what the photos show there (`replacesGardenWalls`). */
export function replacedGardenWall(x: number, z: number): boolean {
  return data.replacesGardenWalls.some(({ box: b }) => x >= b[0] && z >= b[1] && x <= b[2] && z <= b[3]);
}

function plankTexture(colour: string): THREE.CanvasTexture {
  const c = document.createElement("canvas"); c.width = 64; c.height = 64;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = colour; ctx.fillRect(0, 0, 64, 64);
  ctx.fillStyle = "rgba(0,0,0,0.28)";
  for (let x = 0; x < 64; x += 9) ctx.fillRect(x, 0, 1.5, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

/** The floor under a point: a raised terrace or patio floor where there is one, else the surveyed ground. */
const floorY = (x: number, z: number) => siteY(x, z) + raisedTerraceGroundOffset(x, z);

const white = () => new THREE.MeshStandardMaterial({ color: "#f3f3ef", roughness: 0.45, metalness: 0.15 });

function box(w: number, h: number, d: number, m: THREE.Material, x: number, y: number, z: number): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  mesh.position.set(x, y, z); mesh.castShadow = true; return mesh;
}

/** A white aluminium chair facing -z in its own frame. */
function chair(m: THREE.Material, arms = false): THREE.Group {
  const g = new THREE.Group();
  g.add(box(0.46, 0.04, 0.46, m, 0, 0.44, 0));
  g.add(box(0.46, 0.42, 0.03, m, 0, 0.67, 0.22));
  for (const [x, z] of [[-0.21, -0.21], [0.21, -0.21], [-0.21, 0.21], [0.21, 0.21]]) g.add(box(0.03, 0.44, 0.03, m, x, 0.22, z));
  if (arms) for (const x of [-0.24, 0.24]) g.add(box(0.04, 0.04, 0.46, m, x, 0.64, 0));
  return g;
}

function table(m: THREE.Material, w: number, d: number, h = 0.74): THREE.Group {
  const g = new THREE.Group();
  g.add(box(w, 0.03, d, m, 0, h, 0));
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) g.add(box(0.04, h, 0.04, m, x * (w / 2 - 0.06), h / 2, z * (d / 2 - 0.06)));
  return g;
}

function piece(f: Furniture, m: THREE.Material, canvas: THREE.Material): THREE.Group {
  const g = new THREE.Group();
  if (f.kind === "dining-set") {
    const seats = f.seats ?? 4, long = seats > 4;
    const w = long ? 1.8 : 1.0, d = 0.9;
    g.add(table(m, w, d));
    const along = long ? [-0.55, 0, 0.55] : [-0.25, 0.25];
    for (const x of along) for (const side of [-1, 1]) {
      const c = chair(m); c.position.set(x, 0, side * (d / 2 + 0.3)); c.rotation.y = side > 0 ? 0 : Math.PI; g.add(c);
    }
  } else if (f.kind === "bistro-set") {
    g.add(table(m, 0.7, 0.7));
    for (const side of [-1, 1]) { const c = chair(m); c.position.set(side * 0.62, 0, 0); c.rotation.y = side * Math.PI / 2; g.add(c); }
  } else if (f.kind === "armchair") {
    for (let i = 0; i < (f.count ?? 1); i++) { const c = chair(m, true); c.position.set(i * 0.7, 0, 0); g.add(c); }
  } else if (f.kind === "loungers") {
    for (let i = 0; i < (f.count ?? 1); i++) {
      const l = new THREE.Group();
      l.add(box(0.68, 0.06, 1.35, m, 0, 0.3, 0.25));
      const back = box(0.68, 0.06, 0.65, m, 0, 0.5, -0.66); back.rotation.x = 0.7; l.add(back);
      for (const [x, z] of [[-0.3, -0.35], [0.3, -0.35], [-0.3, 0.85], [0.3, 0.85]]) l.add(box(0.04, 0.3, 0.04, m, x, 0.15, z));
      l.position.x = i * 0.85; g.add(l);
    }
  } else if (f.kind === "side-table") {
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.03, 20), m); top.position.y = 0.5; g.add(top);
    g.add(box(0.04, 0.5, 0.04, m, 0, 0.25, 0));
  } else if (f.kind === "parasol") {
    const steel = new THREE.MeshStandardMaterial({ color: "#d7d7d2", roughness: 0.4, metalness: 0.5 });
    const pole = (f.height ?? 2.55) - 0.05;
    g.add(box(0.05, pole, 0.05, steel, 0, pole / 2, 0));
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.28, 0.08, 16), steel); base.position.y = 0.04; g.add(base);
    if (f.open) {
      // A square canopy (four sides), shallow and pale, as photographed.
      const top = new THREE.Mesh(new THREE.ConeGeometry(f.size ?? 1.55, 0.45 * (f.size ?? 1.55) / 1.55, 4, 1, true), canvas); top.position.y = pole + 0.05; top.rotation.y = Math.PI / 4; top.castShadow = true; g.add(top);
    } else {
      const furled = new THREE.Mesh(new THREE.ConeGeometry(0.16, 1.5, 8), canvas); furled.position.y = 1.85; furled.rotation.x = Math.PI; furled.castShadow = true; g.add(furled);
    }
  } else if (f.kind === "wrapped-parasol") {
    // Tall white-wrapped folded parasol on a square cream stone base (IMG_2205, IMG_2207).
    const stone = new THREE.MeshStandardMaterial({ color: "#e5dfd0", roughness: 0.85 });
    const wrap = new THREE.MeshStandardMaterial({ color: "#f6f5f0", roughness: 0.78 });
    g.add(box(0.5, 0.14, 0.5, stone, 0, 0.07, 0));
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.15, 2.05, 10), wrap);
    sleeve.position.y = 1.16; sleeve.castShadow = true; g.add(sleeve);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 6), wrap);
    cap.position.y = 2.18; g.add(cap);
  } else if (f.kind === "chiminea") {
    // Small terracotta chiminea / brazier on a dark iron stand (IMG_2207).
    const clay = new THREE.MeshStandardMaterial({ color: "#b66848", roughness: 0.88 });
    const iron = new THREE.MeshStandardMaterial({ color: "#2d2a28", roughness: 0.7, metalness: 0.4 });
    const belly = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 8), clay); belly.position.y = 0.44; belly.castShadow = true; g.add(belly);
    const flue = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.13, 0.36, 10), clay); flue.position.y = 0.76; flue.castShadow = true; g.add(flue);
    for (let i = 0; i < 3; i++) {
      const a = (i * 2 * Math.PI) / 3;
      g.add(box(0.03, 0.24, 0.03, iron, Math.cos(a) * 0.18, 0.12, Math.sin(a) * 0.18));
    }
  }
  return g;
}

function stripedTexture(colour: string, stripe: string): THREE.CanvasTexture {
  const c = document.createElement("canvas"); c.width = 64; c.height = 8;
  const ctx = c.getContext("2d")!;
  for (let i = 0; i < 8; i++) { ctx.fillStyle = i % 2 ? stripe : colour; ctx.fillRect(i * 8, 0, 8, 8); }
  const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** A retractable awning: fabric sloping out from the wall, with a valance along its front edge. */
function awning(a: Awning): THREE.Group {
  const g = new THREE.Group(); g.name = a.id;
  const [ax, az] = a.wall[0], [bx, bz] = a.wall[1];
  const width = Math.hypot(bx - ax, bz - az), drop = a.drop ?? 0.45;
  const mat = new THREE.MeshStandardMaterial({ color: a.stripes ? "#ffffff" : a.colour, roughness: 0.85, side: THREE.DoubleSide });
  if (a.stripes) { const t = stripedTexture(a.colour, a.stripes); t.repeat.set(width / 1.2, 1); mat.map = t; }
  const slope = Math.hypot(a.depth, drop);
  const cloth = new THREE.Mesh(new THREE.PlaneGeometry(width, slope), mat);
  cloth.rotation.x = -Math.PI / 2 + Math.atan2(drop, a.depth);
  cloth.position.set(0, -drop / 2, a.depth / 2); cloth.castShadow = true; g.add(cloth);
  const valance = new THREE.Mesh(new THREE.PlaneGeometry(width, 0.22), mat);
  valance.position.set(0, -drop - 0.11, a.depth); g.add(valance);
  const bar = box(width, 0.06, 0.08, new THREE.MeshStandardMaterial({ color: "#d9d9d4", roughness: 0.5 }), 0, -drop, a.depth); g.add(bar);
  // Placed on the wall's midpoint, its local +z along the outward normal.
  const mx = (ax + bx) / 2, mz = (az + bz) / 2;
  g.position.set(mx, floorY(mx + a.out[0] * 0.5, mz + a.out[1] * 0.5) + a.height + drop, mz);
  g.rotation.y = Math.atan2(a.out[0], a.out[1]);
  return g;
}

/** The front of a segmental-arched opening: `width` wide, `height` to the crown, the arch `rise` high. */
function archedFront(width: number, height: number, rise: number, depth: number): THREE.ExtrudeGeometry {
  const half = width / 2, r = (half * half + rise * rise) / (2 * rise), th = Math.asin(half / r), shape = new THREE.Shape();
  shape.moveTo(half, 0); shape.lineTo(half, height - rise);
  shape.absarc(0, height - r, r, Math.PI / 2 - th, Math.PI / 2 + th, false);
  shape.lineTo(-half, 0);
  return new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 16 });
}

/** A door's frame on its wall: x to the right seen from outside, z out of the wall, y from the floor it stands on. */
function doorGroup(d: FrontDoor, name: string): THREE.Group {
  const g = new THREE.Group(); g.name = name; g.userData.noDrape = true;
  // The drawn floor lies 0.06 m over floorY, as raised terraces and the open ground are drawn.
  g.position.set(d.at[0], floorY(d.at[0] + d.out[0] * 0.4, d.at[1] + d.out[1] * 0.4) + 0.06 + (d.step ?? 0), d.at[1]);
  g.rotation.y = Math.atan2(d.out[0], d.out[1]);
  return g;
}

/** Structure: wide arched double doors standing on the patio floor (IMG_3167, IMG_3169, IMG_3170). */
function addFrontDoors(scene: THREE.Scene, plaster: THREE.Material): void {
  const timber = new THREE.MeshStandardMaterial({ color: "#4a2d1f", roughness: 0.75 }), slat = new THREE.MeshStandardMaterial({ color: "#5b3a29", roughness: 0.75 });
  const glass = new THREE.MeshStandardMaterial({ color: "#26333a", roughness: 0.15, metalness: 0.4 });
  for (const d of data.frontDoors as FrontDoor[]) {
    const g = doorGroup(d, d.id), border = d.surround ?? 0.08, spring = d.height - d.rise, leaf = d.width / 2;
    g.userData.structural = true;
    const add = (mesh: THREE.Mesh) => { mesh.castShadow = mesh.receiveShadow = true; g.add(mesh); };
    // A white border stands proud of the wall, so the timber inside it reads as set back.
    const frame = archedFront(d.width + 2 * border, d.height + border, d.rise, 0.1), rim = new THREE.Mesh(frame, plaster);
    const back = new THREE.Mesh(archedFront(d.width, d.height, d.rise, 0.105), timber);
    add(rim); add(back);
    // Each leaf: louvres in two panels, or a pane, below the arch.
    if (d.step) { // a white riser under a dark red tread, up from the patio (IMG_3170)
      const wide = d.width + 2 * border;
      add(box(wide, d.step - 0.03, 0.34, plaster, 0, -0.03 - (d.step - 0.03) / 2, 0.17));
      add(box(wide + 0.02, 0.03, 0.37, new THREE.MeshStandardMaterial({ color: "#6e2f28", roughness: 0.7 }), 0, -0.015, 0.18));
    }
    const slats: THREE.Matrix4[] = [];
    for (const side of [-1, 1]) {
      const x = side * leaf / 2, w = leaf - 0.16;
      if (d.leaves === "glazed") { add(box(w, spring - 0.28, 0.012, glass, x, (spring + 0.18) / 2 - 0.02, 0.11)); continue; }
      for (const [y0, y1] of [[0.12, spring * 0.48], [spring * 0.54, spring - 0.02]])
        for (let y = y0; y < y1; y += 0.075) slats.push(new THREE.Matrix4().compose(new THREE.Vector3(x, y, 0.112), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), 0.5), new THREE.Vector3(w, 0.055, 0.012)));
    }
    if (slats.length) {
      const louvres = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), slat, slats.length);
      slats.forEach((m, i) => louvres.setMatrixAt(i, m)); louvres.computeBoundingSphere(); g.add(louvres);
    }
    add(box(0.05, spring, 0.03, slat, 0, spring / 2, 0.115));
    scene.add(g);
  }
}

/** Details on those doors: the curved white moulding over one, and the white wall lanterns beside them. */
function addFrontDoorDetails(scene: THREE.Scene): void {
  const plaster = plasterMaterial("#fbf8ef"), metal = white(), pane = new THREE.MeshStandardMaterial({ color: "#8d8f88", roughness: 0.4 });
  for (const d of data.frontDoors as FrontDoor[]) {
    const g = doorGroup(d, d.id + "-fittings");
    if (d.hood) for (const [k, out] of [[0, 0.09], [1, 0.15]]) {
      // Two stepped courses of one thin curved band, resting on the border.
      const half = d.hood / 2 + k * 0.05, r = (half * half + d.rise * d.rise) / (2 * d.rise), th = Math.asin(half / r);
      const shape = new THREE.Shape(), cy = d.height + (d.surround ?? 0.08) + 0.12 + k * 0.07 - r;
      shape.absarc(0, cy, r, Math.PI / 2 - th, Math.PI / 2 + th, false);
      shape.absarc(0, cy, r + 0.07, Math.PI / 2 + th, Math.PI / 2 - th, true);
      const band = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: out, bevelEnabled: false, curveSegments: 16 }), plaster);
      band.castShadow = band.receiveShadow = true; g.add(band);
    }
    for (const x of d.lanterns ?? []) {
      g.add(box(0.05, 0.05, 0.12, metal, x, 1.72, 0.06), box(0.13, 0.26, 0.13, pane, x, 1.62, 0.13), box(0.17, 0.035, 0.17, metal, x, 1.48, 0.13), box(0.17, 0.035, 0.17, metal, x, 1.76, 0.13));
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(box(0.025, 0.28, 0.025, metal, x + sx * 0.065, 1.62, 0.13 + sz * 0.065));
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.1, 4), metal); cap.rotation.y = Math.PI / 4; cap.position.set(x, 1.825, 0.13); g.add(cap);
    }
    scene.add(g);
  }
}

/** Structure: the white arch over the alley mouth, the patio gates and the arched patio doors (Layout and Show details). */
export function addNorthPoolFrontageStructure(scene: THREE.Scene): void {
  const plaster = plasterMaterial("#fbf8ef");
  addFrontDoors(scene, plaster);
  // Brown plank gates in the patio walls' openings, each under a white capping that rises over it.
  for (const g of data.gates as Gate[]) {
    const [x, z] = g.at, base = siteY(x, z);
    const group = new THREE.Group(); group.name = g.id; group.userData.noDrape = true; group.userData.structural = true;
    const door = new THREE.Mesh(new THREE.BoxGeometry(g.width - 0.04, g.height, 0.05), new THREE.MeshStandardMaterial({ map: plankTexture(g.colour), roughness: 0.8 }));
    door.position.y = g.height / 2; door.castShadow = true; group.add(door);
    // Infill above the door up to the wall's top, then a segmental hump over the opening.
    const head = box(g.width + 0.02, g.wall - g.height, 0.26, plaster, 0, (g.wall + g.height) / 2, 0); group.add(head);
    const half = g.width / 2 + 0.25, shape = new THREE.Shape();
    shape.moveTo(-half, 0); shape.quadraticCurveTo(0, g.rise * 2, half, 0); shape.lineTo(-half, 0);
    const hump = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.3, bevelEnabled: false }).translate(0, 0, -0.15), plaster);
    hump.position.y = g.wall; hump.castShadow = true; group.add(hump);
    group.position.set(x, base, z); group.rotation.y = -Math.atan2(g.along[1], g.along[0]);
    scene.add(group);
  }
  for (const a of data.arches as Arch[]) {
    const [ax, az] = a.from, [bx, bz] = a.to, span = Math.hypot(bx - ax, bz - az);
    const g = new THREE.Group(); g.name = a.id; g.userData.noDrape = true; g.userData.structural = true;
    const base = Math.min(floorY(ax, az), floorY(bx, bz));
    if (a.style === "canopy") {
      // A thin curved white canopy on two slim posts, as photographed over the alley mouth.
      const half = span / 2, r = (half * half + a.rise * a.rise) / (2 * a.rise), th = Math.asin(half / r);
      const shell = new THREE.Mesh(new THREE.CylinderGeometry(r, r, a.depth, 24, 1, true, -th, 2 * th), plaster);
      shell.material = plaster.clone(); (shell.material as THREE.MeshStandardMaterial).side = THREE.DoubleSide;
      shell.rotation.z = Math.PI / 2; shell.rotation.x = -Math.PI / 2; shell.position.y = a.height + a.rise - r;
      const ring = new THREE.Group(); ring.add(shell); ring.rotation.y = Math.PI / 2; g.add(ring);
      for (const s of [-1, 1]) g.add(box(0.09, a.height, 0.09, plaster, s * (half - 0.05), a.height / 2, 0));
      g.position.set((ax + bx) / 2, base, (az + bz) / 2);
      g.rotation.y = -Math.atan2(bz - az, bx - ax);
      scene.add(g);
      continue;
    }
    // An arched band: a flat-topped slab with a segmental arch cut from its underside.
    const shape = new THREE.Shape();
    const top = a.height + a.rise + 0.25, half = span / 2;
    shape.moveTo(-half, a.height - 0.3); shape.lineTo(-half, top); shape.lineTo(half, top); shape.lineTo(half, a.height - 0.3);
    shape.lineTo(half - 0.25, a.height - 0.3);
    const r = (Math.pow(half - 0.25, 2) + a.rise * a.rise) / (2 * a.rise), cy = a.height + a.rise - r;
    const th = Math.asin((half - 0.25) / r);
    shape.absarc(0, cy, r, Math.PI / 2 - th, Math.PI / 2 + th, false);
    shape.lineTo(-half, a.height - 0.3);
    const geo = new THREE.ExtrudeGeometry(shape, { depth: a.depth, bevelEnabled: false });
    geo.translate(0, 0, -a.depth / 2);
    const band = new THREE.Mesh(geo, plaster); band.castShadow = band.receiveShadow = true; g.add(band);
    for (const s of [-1, 1]) g.add(box(0.25, a.height - 0.3, a.depth, plaster, s * (half - 0.125), (a.height - 0.3) / 2, 0));
    g.position.set((ax + bx) / 2, base, (az + bz) / 2);
    g.rotation.y = -Math.atan2(bz - az, bx - ax);
    scene.add(g);
  }
}

/** Stone-inlaid inspection hatch with a white slatted drainage border flush in the lawn (IMG_2204, IMG_2205). */
function stoneHatch(h: Hatch): THREE.Group {
  const g = new THREE.Group(); g.name = h.id; g.userData.noDrape = true;
  const [w, d] = h.size;
  const frameMat = new THREE.MeshStandardMaterial({ color: "#ebe9e2", roughness: 0.72 });
  const grateMat = new THREE.MeshStandardMaterial({ color: "#d5d3cb", roughness: 0.78 });
  const stoneMat = new THREE.MeshStandardMaterial({ map: crazyPavingTexture(), roughness: 0.92 });
  const frame = new THREE.Mesh(new THREE.BoxGeometry(w, 0.04, d), frameMat);
  frame.position.y = 0.02; frame.receiveShadow = true; g.add(frame);
  const inner = new THREE.Mesh(new THREE.BoxGeometry(w - 0.16, 0.045, d - 0.16), stoneMat);
  inner.position.y = 0.022; inner.receiveShadow = true; g.add(inner);
  // Subtle drainage slots along the perimeter frame.
  const bar = new THREE.Mesh(new THREE.BoxGeometry(w - 0.04, 0.042, 0.03), grateMat);
  for (const s of [-1, 1]) { const b = bar.clone(); b.position.set(0, 0.021, s * (d / 2 - 0.045)); g.add(b); }
  return g;
}

/** Organic leafy shrub or wall creeper cluster with optional flowers (IMG_2206, IMG_2208). */
function shrubCluster(s: Shrub): THREE.Group {
  const g = new THREE.Group(); g.name = s.id; g.userData.noDrape = true;
  const w = s.width ?? 1.5, h = s.height ?? 1.0, d = s.depth ?? 0.7;
  const leafDark = new THREE.MeshStandardMaterial({ color: s.kind === "creeper" ? "#2e5426" : "#3a6130", roughness: 0.9 });
  const leafLight = new THREE.MeshStandardMaterial({ color: s.kind === "creeper" ? "#457034" : "#4f7c40", roughness: 0.88 });
  const count = 9;
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1) - 0.5;
    const r = Math.min(w, d) * (0.38 + ((i * 37) % 10) * 0.02);
    const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 1), i % 2 ? leafLight : leafDark);
    puff.scale.set(1.15, (h / (r * 2)) * (0.72 + ((i * 17) % 5) * 0.08), 0.95);
    puff.position.set(t * w * 0.72, h * (0.42 + ((i * 13) % 4) * 0.08), (((i * 23) % 7) - 3) * d * 0.06);
    puff.castShadow = true; puff.receiveShadow = true; g.add(puff);
  }
  if (s.kind === "plumbago") {
    const blue = new THREE.MeshStandardMaterial({ color: "#8fa8df", roughness: 0.8 });
    const yellow = new THREE.MeshStandardMaterial({ color: "#d6b84e", roughness: 0.85 });
    for (let i = 0; i < 14; i++) {
      const a = (i * 2.39996) % (Math.PI * 2), f = (i + 0.5) / 14 - 0.5;
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.065, 6, 5), i < 11 ? blue : yellow);
      dot.position.set(f * w * 0.85, h * (0.55 + Math.abs(Math.sin(a)) * 0.35), Math.cos(a) * d * 0.38);
      g.add(dot);
    }
  }
  return g;
}

export function frontageFurniture(f: Furniture, m = white(), canvas: THREE.Material = m): THREE.Group {
  const g = piece(f, m, f.colour ? new THREE.MeshStandardMaterial({ color: f.colour, roughness: 0.9, side: THREE.DoubleSide }) : canvas);
  const [x, z] = f.at as Vec2;
  g.position.set(x, floorY(x, z), z); g.rotation.y = ((f.turn ?? 0) * Math.PI) / 180;
  g.name = f.id; g.userData.noDrape = true; return g;
}

/** Details: furniture, parasols, awnings, climbers, pool showers, hatches, covers, bollards, roof tanks and shrubs (Show details only). */
export function addNorthPoolFrontageDetails(scene: THREE.Scene): void {
  addFrontDoorDetails(scene);
  const m = white(), canvas = new THREE.MeshStandardMaterial({ color: "#e9e7df", roughness: 0.9, side: THREE.DoubleSide });
  const steel = new THREE.MeshStandardMaterial({ color: "#d7dde0", roughness: 0.3, metalness: 0.85 });
  const darkMetal = new THREE.MeshStandardMaterial({ color: "#2d3033", roughness: 0.65, metalness: 0.35 });
  const GROUND = 0.06;
  const guard = scene.userData.decorationClearance as ((x: number, z: number, radius: number) => boolean) | undefined;

  for (const f of data.furniture as Furniture[]) {
    scene.add(frontageFurniture(f, m, canvas));
  }
  for (const a of data.awnings as Awning[]) { const g = awning(a); g.userData.noDrape = true; scene.add(g); }
  // The bougainvillea sprite is 2.6 m square: each climber runs from `from` (about 1 m) above its floor up to its photographed height.
  const before = scene.children.length;
  addSprites(scene, "bougainvillea", (data.climbers as Climber[]).map((c) => ({ x: c.at[0], z: c.at[1], y: floorY(c.at[0], c.at[1]) + (c.from ?? 1.0), scale: Math.max(c.spread, c.height - (c.from ?? 1.0)) / 2.6 })));
  for (const child of scene.children.slice(before)) child.userData.noDrape = true;

  // Kit models placed in world y (siteY + offset) live in a noDrape group so drapeScene does not lift them twice.
  const kitGroup = new THREE.Group(); kitGroup.name = "north-pool:kit-details"; kitGroup.userData.noDrape = true; scene.add(kitGroup);

  // Stainless swan-neck pool showers (public/models/pool/shower-post.glb).
  const showers = ((data as { showers?: Shower[] }).showers ?? []).map((s) => ({
    x: s.at[0], y: siteY(s.at[0], s.at[1]) + GROUND, z: s.at[1], turn: ((s.turn ?? 0) * Math.PI) / 180,
  }));
  if (showers.length) addPoolFittings(kitGroup, "shower-post", showers, steel);

  // Twin rooftop water tanks on the NW terrace house (public/models/pool/roof-water-tanks.glb).
  const tanks = ((data as { roofFixtures?: RoofFixture[] }).roofFixtures ?? []).map((r) => ({
    x: r.at[0], y: siteY(r.at[0], r.at[1]) + r.height, z: r.at[1], turn: ((r.turn ?? 0) * Math.PI) / 180,
  }));
  if (tanks.length) {
    const stand = new THREE.BoxGeometry(1.98, 1.25, 0.96).translate(0, 0.625, 0);
    addKitModel(kitGroup, "/models/pool/roof-water-tanks.glb", stand, tanks, m, "north-pool:roof-water-tanks");
  }

  // Stone-inlaid inspection hatch beside the east deck tongue.
  for (const h of (data as { hatches?: Hatch[] }).hatches ?? []) {
    const g = stoneHatch(h);
    g.position.set(h.at[0], siteY(h.at[0], h.at[1]) + GROUND, h.at[1]);
    g.rotation.y = ((h.turn ?? 0) * Math.PI) / 180;
    scene.add(g);
  }

  // Dark square cast-iron inspection covers flush in the lawn (public/models/lawn/cover.glb).
  const covers = ((data as { covers?: Cover[] }).covers ?? []).map((c) => ({
    x: c.at[0], y: siteY(c.at[0], c.at[1]) + GROUND, z: c.at[1], turn: ((c.turn ?? 0) * Math.PI) / 180,
  }));
  if (covers.length) {
    addKitModel(kitGroup, "/models/lawn/cover.glb", new THREE.BoxGeometry(0.42, 0.03, 0.42).translate(0, 0.015, 0), covers, darkMetal, "north-pool:lawn-cover");
  }

  // Dark mushroom-top garden bollard lights (public/models/lawn/bollard.glb).
  const bollards = ((data as { bollards?: Bollard[] }).bollards ?? [])
    .filter((b) => !guard || guard(b.at[0], b.at[1], 0.2))
    .map((b) => ({ x: b.at[0], y: siteY(b.at[0], b.at[1]) + GROUND, z: b.at[1], turn: 0 }));
  if (bollards.length) {
    addKitModel(kitGroup, "/models/lawn/bollard.glb", new THREE.CylinderGeometry(0.08, 0.08, 0.55, 8).translate(0, 0.275, 0), bollards, darkMetal, "north-pool:bollard");
  }

  // Photographed wall creeper, plumbago border, and NW terrace oleander accents.
  const oleanders: { x: number; y: number; z: number; scale?: number }[] = [];
  for (const s of (data as { shrubs?: Shrub[] }).shrubs ?? []) {
    if (s.kind === "oleander") {
      oleanders.push({ x: s.at[0], y: floorY(s.at[0], s.at[1]), z: s.at[1], scale: s.scale });
      continue;
    }
    if (guard && !guard(s.at[0], s.at[1], Math.min(s.width ?? 1, s.depth ?? 0.7) / 2)) continue;
    const g = shrubCluster(s);
    g.position.set(s.at[0], floorY(s.at[0], s.at[1]), s.at[1]);
    g.rotation.y = ((s.turn ?? 0) * Math.PI) / 180;
    scene.add(g);
  }
  if (oleanders.length) {
    const start = scene.children.length;
    addSprites(scene, "oleander", oleanders);
    for (const child of scene.children.slice(start)) child.userData.noDrape = true;
  }
}
