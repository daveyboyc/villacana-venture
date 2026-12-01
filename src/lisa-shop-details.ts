import * as THREE from "three";
import data from "../data/lisa_shop_details.json";
import { centroid } from "./geom";
import { plasterMaterial, surfaceTexture } from "./materials";
import { addSprites, type SpriteKind, type SpritePlacement } from "./sprites";
import { refine, siteY } from "./terrain";
import type { Vec2 } from "./types";

/**
 * Architectural build and ground-level details for 6268806UF1366N (Lisa's Shop occupying the
 * recessed SE corner bay of part4, plus the residential Calle Bolivia frontage, blank
 * bougainvillea-lined west wall of part2, central residential doorway, two-tone tennis court
 * net & hedges, Calle de la Luz diagonal parking, and Macdonald south pool courtyard).
 *
 * Calle Bolivia frontage matched to Google Street View Oct 2024 (Imagery © Google,
 * reference/google-maps/09..12-street-view-bolivia-*.jpg).
 */
export const lisaShopDetailsData = data;

const ZONE_LIFT = 0.22;
const PATH_LIFT = 0.244;
const LAWN_LIFT = 0.5;
const BUILDING_FOUNDATION = 2.0;

const hash = (a: number, b: number) => {
  const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return v - Math.floor(v);
};

function shapeOf(ring: Vec2[]): THREE.Shape {
  return new THREE.Shape(ring.map(([x, z]) => new THREE.Vector2(x, -z)));
}

/** Exact 2 m survey-grid terrain draping using `siteY` directly so `terrain.ts` clips identically. */
function drapedSurface(
  ring: Vec2[],
  lift: number,
  material: THREE.Material,
  name: string,
): THREE.Mesh {
  const raw = new THREE.ShapeGeometry(shapeOf(ring));
  raw.rotateX(-Math.PI / 2);
  const pos = raw.getAttribute("position");
  const uvs = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    uvs[i * 2] = pos.getX(i);
    uvs[i * 2 + 1] = pos.getZ(i);
  }
  raw.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  const geo = refine(raw, siteY, new THREE.Matrix4());
  if (geo !== raw) raw.dispose();
  const mesh = new THREE.Mesh(geo, material);
  mesh.position.y = lift;
  mesh.name = name;
  mesh.receiveShadow = true;
  mesh.userData.noDrape = true;
  mesh.userData.structural = true;
  return mesh;
}

/** Local frame helper: +u runs SW -> NE along the front of 6268806; +v points SE toward Calle Bolivia. */
function localFrame() {
  const [ox, oz] = data.frame.origin as Vec2;
  const [ux, uz] = data.frame.u as Vec2;
  const [vx, vz] = data.frame.v as Vec2;
  const yaw = (data.frame.yawDeg * Math.PI) / 180;
  const uv = (u: number, v: number): Vec2 => [ox + ux * u + vx * v, oz + uz * u + vz * v];
  return { ox, oz, ux, uz, vx, vz, yaw, uv };
}

/** Shared datum elevation for all 4 connected parts of 6268806UF1366N. */
function buildingDatumY(): number {
  const rings = [
    data.building.part1.ring as Vec2[],
    data.building.part2.ring as Vec2[],
    data.building.part3.ring as Vec2[],
    data.building.part4.ring as Vec2[],
  ];
  let sx = 0;
  let sz = 0;
  for (const r of rings) {
    const c = centroid(r);
    sx += c.x;
    sz += c.z;
  }
  return siteY(sx / rings.length, sz / rings.length) + ZONE_LIFT;
}

/** Square terracotta tiles for the continuous Calle Bolivia sidewalk (09..12-street-view). */
function terracottaSidewalkTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const g = canvas.getContext("2d")!;
  g.fillStyle = "#b9a794";
  g.fillRect(0, 0, size, size);
  const n = 4;
  const cell = size / n;
  const tones = ["#c68466", "#be7b5e", "#cc8c6e", "#b87458"];
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      g.fillStyle = tones[Math.floor(hash(r * 7 + c, c * 11) * tones.length)];
      g.fillRect(c * cell + 3, r * cell + 3, cell - 6, cell - 6);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.setScalar(1 / 1.35);
  tex.anisotropy = 8;
  return tex;
}

/** Terracotta square tiles with small white diamond corner insets (Lisa's Shop landing & entry walk). */
function terracottaDiamondTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const g = canvas.getContext("2d")!;
  g.fillStyle = "#c8b7a3";
  g.fillRect(0, 0, size, size);
  const n = 4;
  const cell = size / n;
  const tones = ["#b95f44", "#c3674b", "#af573d", "#bf6347"];
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      g.fillStyle = tones[Math.floor(hash(r * 13 + c, c * 5) * tones.length)];
      g.fillRect(c * cell + 2, r * cell + 2, cell - 4, cell - 4);
    }
  }
  g.fillStyle = "#efeae0";
  for (let r = 0; r <= n; r++) {
    for (let c = 0; c <= n; c++) {
      const cx = c * cell;
      const cy = r * cell;
      g.beginPath();
      g.moveTo(cx, cy - 6);
      g.lineTo(cx + 6, cy);
      g.lineTo(cx, cy + 6);
      g.lineTo(cx - 6, cy);
      g.closePath();
      g.fill();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.setScalar(1 / 1.25);
  tex.anisotropy = 8;
  return tex;
}

/** Crisp white awning valance lettered in dark blue: "Lisa's Shop" (09 & 10-street-view). */
function whiteAwningValanceTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 96;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const g = canvas.getContext("2d")!;
  g.fillStyle = "#f2f1ec";
  g.fillRect(0, 0, w, h);
  g.fillStyle = "#e3e1da";
  g.fillRect(0, h - 10, w, 10);
  g.fillStyle = "#223b66";
  g.font = "bold italic 52px Georgia, serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText("Lisa's Shop", w / 2, h * 0.48);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/** Royal-blue barred window graphic: "Lisa's Shop" over a colourful fruit-and-veg heart (10-street-view). */
function blueFruitHeartWindowTexture(): THREE.CanvasTexture {
  const w = 384;
  const h = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const g = canvas.getContext("2d")!;
  g.fillStyle = "#163b88";
  g.fillRect(0, 0, w, h);

  // Hand-lettered "Lisa's / Shop"
  g.fillStyle = "#76a9e8";
  g.strokeStyle = "#d9ebff";
  g.lineWidth = 2;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.font = "bold 62px Georgia, serif";
  g.fillText("Lisa's", w / 2, 105);
  g.strokeText("Lisa's", w / 2, 105);
  g.font = "bold 58px Georgia, serif";
  g.fillText("Shop", w / 2, 175);
  g.strokeText("Shop", w / 2, 175);

  // Colourful heart of fruit & vegetables
  const fruitColors = ["#d93829", "#f2b705", "#ef6c1c", "#4ea832", "#8b3da6", "#f0d426", "#c92b4b", "#6cc24a"];
  const cx = w / 2;
  const cy = 355;
  for (let i = 0; i < 68; i++) {
    const a = hash(i * 3.1, 7.2) * Math.PI * 2;
    const rad = Math.sqrt(hash(i * 5.7, 1.9));
    // Parametric heart shape
    const t = a;
    const hx = 16 * Math.pow(Math.sin(t), 3);
    const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    const px = cx + hx * 6.8 * rad;
    const py = cy + hy * 6.8 * rad;
    const r = 10 + hash(i, 9.3) * 11;
    g.fillStyle = fruitColors[i % fruitColors.length];
    g.beginPath();
    g.arc(px, py, r, 0, Math.PI * 2);
    g.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/** Red-framed blue Coca-Cola poster inside the side barred window on part4 south wall (09-street-view). */
function cocaColaPosterTexture(): THREE.CanvasTexture {
  const w = 256;
  const h = 384;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const g = canvas.getContext("2d")!;
  g.fillStyle = "#b82921";
  g.fillRect(0, 0, w, h);
  g.fillStyle = "#568cc6";
  g.fillRect(36, 10, w - 72, h - 20);
  g.fillStyle = "#f4f6f9";
  g.font = "italic bold 34px Georgia, serif";
  g.textAlign = "center";
  g.fillText("Coca-Cola", w / 2, 74);
  g.fillStyle = "#e33b2e";
  g.fillRect(72, 200, 32, 130);
  g.fillStyle = "#f1c42f";
  g.fillRect(114, 210, 32, 120);
  g.fillStyle = "#2b425c";
  g.fillRect(156, 205, 30, 125);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/** Round projecting red-and-white Coca-Cola corner sign (09 & 10-street-view). */
function cocaColaRoundSignTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const g = canvas.getContext("2d")!;
  g.fillStyle = "#f5f4f0";
  g.fillRect(0, 0, size, size);
  g.fillStyle = "#c92727";
  g.beginPath();
  g.arc(size / 2, size / 2, size * 0.44, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = "#ffffff";
  g.font = "italic bold 48px Georgia, serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText("Coca-Cola", size / 2, size / 2);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/** Smooth rounded whitewashed plaster retaining wall around Calle Bolivia front lawns (09..12-street-view). */
function addWhiteRetainingKerb(
  parent: THREE.Group,
  ring: Vec2[],
  wallMat: THREE.Material,
  name: string,
): void {
  const n = ring.length;
  for (let i = 1; i < n; i++) {
    const a = ring[i];
    const b = ring[(i + 1) % n];
    const dx = b[0] - a[0];
    const dz = b[1] - a[1];
    const len = Math.hypot(dx, dz);
    if (len < 0.25) continue;
    const mx = (a[0] + b[0]) / 2;
    const mz = (a[1] + b[1]) / 2;
    const my = (siteY(a[0], a[1]) + siteY(b[0], b[1])) / 2 + ZONE_LIFT;
    const yaw = Math.atan2(-dz, dx);

    const kerb = new THREE.Mesh(new THREE.BoxGeometry(len + 0.14, 0.44, 0.2), wallMat);
    kerb.position.set(mx, my + 0.12, mz);
    kerb.rotation.y = yaw;
    kerb.castShadow = kerb.receiveShadow = true;
    kerb.name = `${name}-wall-${i + 1}`;
    parent.add(kerb);
  }
}

/** Add whitewashed parapet wall segments along the outer perimeter of a flat roof ring. */
function addRoofParapet(
  parent: THREE.Group,
  ring: Vec2[],
  roofY: number,
  height: number,
  thickness: number,
  wallMat: THREE.Material,
  copingMat: THREE.Material,
  name: string,
  skipPredicate?: (a: Vec2, b: Vec2) => boolean,
): void {
  const n = ring.length;
  for (let i = 0; i < n; i++) {
    const a = ring[i];
    const b = ring[(i + 1) % n];
    if (skipPredicate && skipPredicate(a, b)) continue;
    const dx = b[0] - a[0];
    const dz = b[1] - a[1];
    const len = Math.hypot(dx, dz);
    if (len < 0.25) continue;
    const yaw = Math.atan2(-dz, dx);
    const mx = (a[0] + b[0]) / 2;
    const mz = (a[1] + b[1]) / 2;

    const wall = new THREE.Mesh(new THREE.BoxGeometry(len + thickness * 0.6, height, thickness), wallMat);
    wall.position.set(mx, roofY + height / 2, mz);
    wall.rotation.y = yaw;
    wall.castShadow = wall.receiveShadow = true;
    wall.name = `${name}-parapet-${i + 1}`;
    parent.add(wall);

    const cap = new THREE.Mesh(new THREE.BoxGeometry(len + thickness * 0.65, 0.06, thickness + 0.04), copingMat);
    cap.position.set(mx, roofY + height + 0.03, mz);
    cap.rotation.y = yaw;
    cap.castShadow = cap.receiveShadow = true;
    parent.add(cap);
  }
}

/** Add a clipped evergreen cypress hedgerow that follows siteY smoothly in ~4 m spans. */
function addClippedHedge(
  parent: THREE.Group,
  pts: Vec2[],
  width: number,
  height: number,
  mat: THREE.Material,
  name: string,
): void {
  for (let s = 0; s < pts.length - 1; s++) {
    const a = pts[s];
    const b = pts[s + 1];
    const dx = b[0] - a[0];
    const dz = b[1] - a[1];
    const total = Math.hypot(dx, dz);
    const count = Math.max(1, Math.ceil(total / 4.0));
    const yaw = Math.atan2(-dz, dx);
    for (let k = 0; k < count; k++) {
      const tm = (k + 0.5) / count;
      const mx = a[0] + dx * tm;
      const mz = a[1] + dz * tm;
      const segLen = total / count;
      const baseY = siteY(mx, mz) + ZONE_LIFT;
      const block = new THREE.Mesh(new THREE.BoxGeometry(segLen + 0.1, height + 0.3, width), mat);
      block.position.set(mx, baseY + height / 2 - 0.15, mz);
      block.rotation.y = yaw;
      block.castShadow = block.receiveShadow = true;
      block.name = `${name}-${s}-${k}`;
      parent.add(block);
    }
  }
}

/** Helper for an upper arched brown-wood French door + black wrought-iron Juliet balcony (09..12-street-view). */
function addArchedJulietBalcony(
  parent: THREE.Group,
  x: number,
  y: number,
  z: number,
  yaw: number,
  nx: number,
  nz: number,
  woodMat: THREE.Material,
  glassMat: THREE.Material,
  ironMat: THREE.Material,
  wallMat: THREE.Material,
  name: string,
): void {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = yaw;
  g.name = name;

  const frame = new THREE.Mesh(new THREE.BoxGeometry(1.18, 1.95, 0.24), woodMat);
  g.add(frame);
  const pane = new THREE.Mesh(new THREE.BoxGeometry(0.96, 1.72, 0.27), glassMat);
  g.add(pane);
  const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.74, 0.29), woodMat);
  g.add(mullion);
  // Small projecting white balcony sill slab
  const sill = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.12, 0.44), wallMat);
  sill.position.set(0, -1.0, 0.22);
  sill.castShadow = true;
  g.add(sill);
  // Black wrought-iron Juliet railing (top rail, bottom rail, vertical pickets)
  const railH = 0.88;
  const railW = 1.44;
  const railZ = 0.4;
  const topBar = new THREE.Mesh(new THREE.BoxGeometry(railW, 0.04, 0.04), ironMat);
  topBar.position.set(0, -0.94 + railH, railZ);
  g.add(topBar);
  const botBar = new THREE.Mesh(new THREE.BoxGeometry(railW, 0.04, 0.04), ironMat);
  botBar.position.set(0, -0.84, railZ);
  g.add(botBar);
  for (let p = 0; p <= 8; p++) {
    const px = -railW / 2 + (p / 8) * railW;
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.025, railH, 0.025), ironMat);
    bar.position.set(px, -0.94 + railH / 2, railZ);
    g.add(bar);
  }
  for (const side of [-railW / 2, railW / 2]) {
    const sideBar = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.04, 0.36), ironMat);
    sideBar.position.set(side, -0.94 + railH, 0.22);
    g.add(sideBar);
  }
  // Suppress unused outward normal parameters if unused elsewhere by nudging tiny shadow relief
  g.position.x += nx * 0.01;
  g.position.z += nz * 0.01;
  parent.add(g);
}

/**
 * Structural build for 6268806UF1366N (Lisa's Shop corner + residential frontage + grounds),
 * rendered in both Inspect Layout and Show details.
 */
export function addLisaShopStructure(scene: THREE.Scene): void {
  const group = new THREE.Group();
  group.name = "lisa-shop-structure";
  group.userData.noDrape = true;
  group.userData.structural = true;
  scene.add(group);

  const b = data.building;
  const frame = localFrame();
  const datumY = buildingDatumY();

  const wallMat = plasterMaterial(b.wallColor);
  const roofMat = new THREE.MeshStandardMaterial({ color: b.roofColor, roughness: 0.9 });
  const copingMat = plasterMaterial(b.copingColor);
  const sidewalkMat = new THREE.MeshStandardMaterial({ map: terracottaSidewalkTexture(), roughness: 0.9 });
  const diamondMat = new THREE.MeshStandardMaterial({ map: terracottaDiamondTexture(), roughness: 0.86 });
  const lawnMat = new THREE.MeshStandardMaterial({ color: "#6e8e54", map: surfaceTexture("turf"), roughness: 0.95 });
  const apronMat = new THREE.MeshStandardMaterial({ color: "#cbc3b6", roughness: 0.92 });
  const bayMat = new THREE.MeshStandardMaterial({ color: "#9c9890", roughness: 0.94 });
  const guardrailMat = new THREE.MeshStandardMaterial({ color: "#234632", roughness: 0.55, metalness: 0.35 });
  const outlineMat = new THREE.LineBasicMaterial({ color: "#686258", transparent: true, opacity: 0.5 });

  // 1. Building main volumes (parts 1-4 on exact Catastro footprints, unified 6.0 m roof on parts 2 & 4).
  const partEntries: { id: string; ring: Vec2[]; height: number; isMain: boolean }[] = [
    { id: "lisa-shop-part1", ring: b.part1.ring as Vec2[], height: b.part1.height, isMain: false },
    { id: "lisa-shop-part2", ring: b.part2.ring as Vec2[], height: b.part2.height, isMain: true },
    { id: "lisa-shop-part3", ring: b.part3.ring as Vec2[], height: b.part3.height, isMain: false },
    { id: "lisa-shop-part4", ring: b.part4.ring as Vec2[], height: b.part4.height, isMain: true },
  ];

  const isInternalMainSeam = (p: Vec2, q: Vec2): boolean => {
    const mx = (p[0] + q[0]) / 2;
    const mz = (p[1] + q[1]) / 2;
    return Math.hypot(mx - -100.28, mz - -95.08) < 2.0;
  };

  for (const part of partEntries) {
    const totalDepth = part.height + BUILDING_FOUNDATION;
    const geo = new THREE.ExtrudeGeometry(shapeOf(part.ring), { depth: totalDepth, bevelEnabled: false });
    geo.rotateX(-Math.PI / 2);
    const mesh = new THREE.Mesh(geo, [roofMat, wallMat]);
    mesh.position.y = datumY - BUILDING_FOUNDATION;
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.name = part.id;
    mesh.userData.structural = true;
    group.add(mesh);

    const roofY = datumY + part.height;
    addRoofParapet(
      group,
      part.ring,
      roofY,
      part.isMain ? b.parapetHeight : 0.9,
      b.parapetThickness,
      wallMat,
      copingMat,
      part.id,
      part.isMain ? isInternalMainSeam : undefined,
    );

    const outline = new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints(part.ring.map(([x, z]) => new THREE.Vector3(x, roofY + 0.03, z))),
      outlineMat,
    );
    outline.name = `${part.id}-outline`;
    group.add(outline);
  }

  // 2. Diagonal external white-walled staircase along part1's north recess climbing up to part3 (Apple Maps 3D).
  const stA = b.stairStart as Vec2;
  const stB = b.stairEnd as Vec2;
  const stW = b.stairWidth;
  const sdx = stB[0] - stA[0];
  const sdz = stB[1] - stA[1];
  const sLen = Math.hypot(sdx, sdz);
  const sYaw = Math.atan2(-sdz, sdx);
  const steps = 12;
  for (let i = 0; i < steps; i++) {
    const t = (i + 0.5) / steps;
    const sx = stA[0] + sdx * t;
    const sz = stA[1] + sdz * t;
    const stepTop = datumY + ((i + 1) / steps) * b.part3.height;
    const base = siteY(sx, sz) + ZONE_LIFT - 0.4;
    const h = Math.max(0.25, stepTop - base);
    const step = new THREE.Mesh(new THREE.BoxGeometry(sLen / steps + 0.04, h, stW), wallMat);
    step.position.set(sx, base + h / 2, sz);
    step.rotation.y = sYaw;
    step.castShadow = step.receiveShadow = true;
    step.name = `lisa-shop-east-stair-step-${i + 1}`;
    group.add(step);
  }
  const rampH = b.part3.height;
  const railOffset = stW / 2 + 0.11;
  const rampMidX = (stA[0] + stB[0]) / 2 - frame.vx * railOffset;
  const rampMidZ = (stA[1] + stB[1]) / 2 - frame.vz * railOffset;
  const rampSlope = Math.atan2(rampH, sLen);
  const stairRail = new THREE.Mesh(new THREE.BoxGeometry(Math.hypot(sLen, rampH), 0.95, 0.22), wallMat);
  stairRail.position.set(rampMidX, datumY + rampH / 2 + 0.45, rampMidZ);
  stairRail.rotation.order = "YXZ";
  stairRail.rotation.y = sYaw;
  stairRail.rotation.z = rampSlope;
  stairRail.castShadow = stairRail.receiveShadow = true;
  stairRail.name = "lisa-shop-east-stair-wall";
  group.add(stairRail);

  // 3. Rooftop mechanical / solar rack on part4 (visible in Apple Maps 3D).
  const [rx, rz] = frame.uv(16.8, -7.2);
  const mechMat = new THREE.MeshStandardMaterial({ color: "#767b82", roughness: 0.65, metalness: 0.25 });
  const solarMat = new THREE.MeshStandardMaterial({ color: "#2d3d52", roughness: 0.35, metalness: 0.35 });
  const mechUnit = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.7, 1.8), mechMat);
  mechUnit.position.set(rx, datumY + b.part4.height + 0.35, rz);
  mechUnit.rotation.y = frame.yaw;
  mechUnit.castShadow = true;
  mechUnit.name = "lisa-shop-roof-plant";
  group.add(mechUnit);

  for (let p = 0; p < 3; p++) {
    const [px, pz] = frame.uv(14.5 + p * 2.1, -4.6);
    const panel = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.08, 1.05), solarMat);
    panel.position.set(px, datumY + b.part4.height + 0.36, pz);
    panel.rotation.order = "YXZ";
    panel.rotation.y = frame.yaw;
    panel.rotation.x = 0.35;
    panel.castShadow = true;
    group.add(panel);
  }

  // 4. Draped Calle Bolivia terracotta sidewalk, central residential entry walk, raised lawns & parking bay.
  const surf = data.surfaces;
  group.add(drapedSurface(surf.westApron as Vec2[], PATH_LIFT - 0.004, apronMat, "lisa-shop-west-apron"));
  group.add(drapedSurface(surf.parkingBay as Vec2[], PATH_LIFT - 0.004, bayMat, "lisa-shop-luz-parking-bay"));
  group.add(drapedSurface(surf.boliviaSidewalk as Vec2[], PATH_LIFT, sidewalkMat, "lisa-shop-bolivia-sidewalk"));
  group.add(drapedSurface(surf.shopStepApron as Vec2[], PATH_LIFT + 0.001, sidewalkMat, "lisa-shop-step-apron"));
  group.add(drapedSurface(surf.entryWalk as Vec2[], PATH_LIFT + 0.003, diamondMat, "lisa-shop-entry-walk"));
  group.add(drapedSurface(surf.westLawn as Vec2[], LAWN_LIFT, lawnMat, "lisa-shop-west-lawn"));
  group.add(drapedSurface(surf.midLawn as Vec2[], LAWN_LIFT, lawnMat, "lisa-shop-mid-lawn"));
  group.add(drapedSurface(surf.eastShopLawn as Vec2[], LAWN_LIFT, lawnMat, "lisa-shop-east-lawn"));

  // Smooth whitewashed curved retaining walls (no red brick coping, matching 09..12-street-view)
  addWhiteRetainingKerb(group, surf.westLawn as Vec2[], wallMat, "lisa-shop-west-lawn");
  addWhiteRetainingKerb(group, surf.midLawn as Vec2[], wallMat, "lisa-shop-mid-lawn");
  addWhiteRetainingKerb(group, surf.eastShopLawn as Vec2[], wallMat, "lisa-shop-east-lawn");

  // 5. Lisa's Shop corner entrance: raised diamond-tiled landing, 2 white-riser steps, left ramp, right planter & green kerb guardrail.
  const rec = b.shopRecess;
  const landingRing = rec.landingRing as Vec2[];
  const lc = centroid(landingRing);
  const landBaseY = siteY(lc.x, lc.z) + PATH_LIFT;
  const landH = 0.36;
  const landGeo = new THREE.ExtrudeGeometry(shapeOf(landingRing), { depth: landH + 0.4, bevelEnabled: false });
  landGeo.rotateX(-Math.PI / 2);
  const landing = new THREE.Mesh(landGeo, [diamondMat, wallMat]);
  landing.position.y = landBaseY - 0.4;
  landing.castShadow = landing.receiveShadow = true;
  landing.name = "lisa-shop-entrance-landing";
  group.add(landing);

  // Two white-riser terracotta steps in front of the landing (u = 22.63..24.87; 09 & 10-street-view)
  for (let s = 0; s < 2; s++) {
    const sv = 0.52 + s * 0.34;
    const sh = landH * (1 - (s + 1) / 3);
    const [sx, sz] = frame.uv(23.75, sv);
    const stepMesh = new THREE.Mesh(new THREE.BoxGeometry(2.24, sh + 0.35, 0.36), [
      wallMat,
      wallMat,
      diamondMat,
      wallMat,
      wallMat,
      wallMat,
    ]);
    stepMesh.position.set(sx, landBaseY + (sh - 0.35) / 2, sz);
    stepMesh.rotation.y = frame.yaw;
    stepMesh.castShadow = stepMesh.receiveShadow = true;
    stepMesh.name = `lisa-shop-front-step-${s + 1}`;
    group.add(stepMesh);
  }

  // Left sloping terracotta access ramp beside the steps (u = 21.84..22.60, clear of midLawn kerb & steps; 10-street-view)
  const [rmx, rmz] = frame.uv(22.22, 0.72);
  const rampGeo = new THREE.BoxGeometry(0.76, 0.1, 0.96);
  const accessRamp = new THREE.Mesh(rampGeo, sidewalkMat);
  accessRamp.position.set(rmx, landBaseY + landH * 0.45, rmz);
  accessRamp.rotation.order = "YXZ";
  accessRamp.rotation.y = frame.yaw;
  accessRamp.rotation.x = 0.34;
  accessRamp.castShadow = accessRamp.receiveShadow = true;
  accessRamp.name = "lisa-shop-access-ramp";
  group.add(accessRamp);

  // Low white right-hand planter box beside the steps (09 & 10-street-view)
  const planterRing = rec.planterRing as Vec2[];
  const pc = centroid(planterRing);
  const pBaseY = siteY(pc.x, pc.z) + PATH_LIFT;
  const planterGeo = new THREE.ExtrudeGeometry(shapeOf(planterRing), { depth: 0.85, bevelEnabled: false });
  planterGeo.rotateX(-Math.PI / 2);
  const planterBox = new THREE.Mesh(planterGeo, [lawnMat, wallMat]);
  planterBox.position.y = pBaseY - 0.35;
  planterBox.castShadow = planterBox.receiveShadow = true;
  planterBox.name = "lisa-shop-right-planter";
  group.add(planterBox);

  // Dark bottle-green tubular steel pedestrian kerb guardrail in front of Lisa's Shop (09 & 10-street-view)
  const [grA, grB] = rec.guardrail as [Vec2, Vec2];
  const gdx = grB[0] - grA[0];
  const gdz = grB[1] - grA[1];
  const gLen = Math.hypot(gdx, gdz);
  const gYaw = Math.atan2(-gdz, gdx);
  for (let p = 0; p < 3; p++) {
    const t = p / 2;
    const px = grA[0] + gdx * t;
    const pz = grA[1] + gdz * t;
    const py = siteY(px, pz) + PATH_LIFT;
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.94, 8), guardrailMat);
    post.position.set(px, py + 0.47, pz);
    post.castShadow = true;
    post.name = `lisa-shop-guardrail-post-${p + 1}`;
    group.add(post);
  }
  const gmx = (grA[0] + grB[0]) / 2;
  const gmz = (grA[1] + grB[1]) / 2;
  const gmy = (siteY(grA[0], grA[1]) + siteY(grB[0], grB[1])) / 2 + PATH_LIFT;
  for (const ry of [0.48, 0.92]) {
    const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, gLen + 0.04, 8), guardrailMat);
    rail.rotation.order = "YXZ";
    rail.rotation.y = gYaw;
    rail.rotation.z = Math.PI / 2;
    rail.position.set(gmx, gmy + ry, gmz);
    rail.castShadow = true;
    group.add(rail);
  }

  // 6. 3D central tennis net (two dark-green steel posts, mesh panel, white top tape).
  const [npA, npB] = data.tennisDetails.netPosts as [Vec2, Vec2];
  const ndx = npB[0] - npA[0];
  const ndz = npB[1] - npA[1];
  const nLen = Math.hypot(ndx, ndz);
  const nYaw = Math.atan2(-ndz, ndx);
  const postMat = new THREE.MeshStandardMaterial({ color: "#1f422b", roughness: 0.65, metalness: 0.35 });
  const netMat = new THREE.MeshStandardMaterial({
    color: "#1b1d1e",
    roughness: 0.9,
    transparent: true,
    opacity: 0.55,
    side: THREE.DoubleSide,
  });
  const tapeMat = new THREE.MeshStandardMaterial({ color: "#f6f5f0", roughness: 0.6 });

  for (const [idx, pt] of [npA, npB].entries()) {
    const py = siteY(pt[0], pt[1]) + 0.26;
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.12, 8), postMat);
    post.position.set(pt[0], py + 0.56, pt[1]);
    post.castShadow = true;
    post.name = `tennis-net-post-${idx + 1}`;
    group.add(post);
  }
  const nmx = (npA[0] + npB[0]) / 2;
  const nmz = (npA[1] + npB[1]) / 2;
  const nmy = (siteY(npA[0], npA[1]) + siteY(npB[0], npB[1])) / 2 + 0.26;
  const netMesh = new THREE.Mesh(new THREE.PlaneGeometry(nLen, 0.95), netMat);
  netMesh.position.set(nmx, nmy + 0.52, nmz);
  netMesh.rotation.y = nYaw;
  netMesh.name = "tennis-court-net";
  group.add(netMesh);

  const netTape = new THREE.Mesh(new THREE.BoxGeometry(nLen, 0.08, 0.05), tapeMat);
  netTape.position.set(nmx, nmy + 1.0, nmz);
  netTape.rotation.y = nYaw;
  netTape.name = "tennis-court-net-tape";
  group.add(netTape);

  // 7. Clipped dark-green cypress hedgerows (north edge of tennis court & Calle de la Luz Macdonald garden edge).
  const hedgeMat = new THREE.MeshStandardMaterial({ color: "#3b5a34", map: surfaceTexture("turf"), roughness: 0.96 });
  for (const h of data.hedges) {
    addClippedHedge(group, h.points as Vec2[], h.width, h.height, hedgeMat, h.id);
  }
}

/**
 * Show-details fittings: recessed SE corner Lisa's Shop (white awning, barred door, blue fruit-heart
 * window, Coca-Cola side window & round corner sign), residential central doorway & Juliet balconies,
 * north gallery windows, lawn steel bollards, parked cars, pool loungers/parasols, and planting.
 */
export function addLisaShopDetails(parent: THREE.Object3D): void {
  const group = new THREE.Group();
  group.name = "lisa-shop-details";
  group.userData.noDrape = true;
  group.userData.decorationClearance = parent.userData.decorationClearance;
  group.userData.layoutOnly = parent.userData.layoutOnly;
  parent.add(group);

  const b = data.building;
  const frame = localFrame();
  const datumY = buildingDatumY();

  // Exact Catastro wall plane v(u) along the tapered part2/part4 north and south facades so casings sit flush.
  const northWallV = (u: number): number => -13.916 + ((u - 0.273) / (25.058 - 0.273)) * (-13.622 - -13.916);
  const southWallV = (u: number): number =>
    u <= 10.93 ? (u / 10.946) * 0.109 : -0.134 + ((u - 10.922) / (21.911 - 10.922)) * 0.134;

  const wallMat = plasterMaterial(b.wallColor);
  const glassMat = new THREE.MeshStandardMaterial({ color: "#22303c", roughness: 0.22, metalness: 0.35 });
  const frameMat = new THREE.MeshStandardMaterial({ color: "#f2efe8", roughness: 0.78 });
  const ironMat = new THREE.MeshStandardMaterial({ color: "#1d2023", roughness: 0.5, metalness: 0.55 });
  const woodMat = new THREE.MeshStandardMaterial({ color: "#7a4428", roughness: 0.82 });
  const tanDoorMat = new THREE.MeshStandardMaterial({ color: "#9c7c52", roughness: 0.78 });
  const darkDoorMat = new THREE.MeshStandardMaterial({ color: "#3d271c", roughness: 0.82 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: "#f4f2ec", roughness: 0.75 });
  const steelMat = new THREE.MeshStandardMaterial({ color: "#b6bcc2", roughness: 0.35, metalness: 0.75 });
  const warmGlowMat = new THREE.MeshStandardMaterial({
    color: "#fff3d6",
    emissive: "#ffe4a8",
    emissiveIntensity: 0.25,
    roughness: 0.4,
  });
  const awningTopMat = new THREE.MeshStandardMaterial({ color: "#f3f2ed", roughness: 0.85, side: THREE.DoubleSide });
  const awningValanceMat = new THREE.MeshStandardMaterial({ map: whiteAwningValanceTexture(), roughness: 0.7 });
  const fruitWinMat = new THREE.MeshStandardMaterial({ map: blueFruitHeartWindowTexture(), roughness: 0.45 });
  const cokePosterMat = new THREE.MeshStandardMaterial({ map: cocaColaPosterTexture(), roughness: 0.45 });
  const cokeRoundMat = new THREE.MeshStandardMaterial({
    map: cocaColaRoundSignTexture(),
    roughness: 0.4,
    side: THREE.DoubleSide,
  });

  // 1. North facade gallery windows overlooking the tennis court (7 upper windows, Apple Maps 3D).
  for (let i = 0; i < b.northWindowsU.length; i++) {
    const u = b.northWindowsU[i];
    const [wx, wz] = frame.uv(u, northWallV(u));
    const wy = datumY + 4.15;
    const surround = new THREE.Mesh(new THREE.BoxGeometry(2.05, 1.85, 0.22), frameMat);
    surround.position.set(wx, wy, wz);
    surround.rotation.y = frame.yaw;
    group.add(surround);
    const pane = new THREE.Mesh(new THREE.BoxGeometry(1.78, 1.56, 0.26), glassMat);
    pane.position.set(wx, wy, wz);
    pane.rotation.y = frame.yaw;
    pane.name = `lisa-shop-north-window-${i + 1}`;
    group.add(pane);
    const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.58, 0.28), frameMat);
    mullion.position.set(wx, wy, wz);
    mullion.rotation.y = frame.yaw;
    group.add(mullion);
  }
  for (const u of [8.2, 14.5]) {
    const [dx, dz] = frame.uv(u, northWallV(u));
    const door = new THREE.Mesh(new THREE.BoxGeometry(1.15, 2.2, 0.24), ironMat);
    door.position.set(dx, datumY + 1.1, dz);
    door.rotation.y = frame.yaw;
    group.add(door);
  }

  // 2. Central residential double doorway at u = 10.9 (tan glazed wood doors + small black wall lantern, 12-street-view).
  const cu = b.centralEntryU;
  const cv = southWallV(cu);
  const [cx, cz] = frame.uv(cu, cv);
  const resDoor = new THREE.Mesh(new THREE.BoxGeometry(1.85, 2.32, 0.24), tanDoorMat);
  resDoor.position.set(cx, datumY + 1.16, cz);
  resDoor.rotation.y = frame.yaw;
  resDoor.name = "residential-central-door";
  group.add(resDoor);
  for (const gx of [-0.42, 0.42]) {
    const [pgx, pgz] = frame.uv(cu + gx, cv + 0.08);
    const pane = new THREE.Mesh(new THREE.BoxGeometry(0.62, 1.12, 0.14), glassMat);
    pane.position.set(pgx, datumY + 1.52, pgz);
    pane.rotation.y = frame.yaw;
    group.add(pane);
  }
  // Small black wall lantern above the residential doorway
  const [wlx, wlz] = frame.uv(cu, cv + 0.22);
  const wallLamp = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.28, 0.18), ironMat);
  wallLamp.position.set(wlx, datumY + 2.6, wlz);
  wallLamp.rotation.y = frame.yaw;
  group.add(wallLamp);

  // 3. Mid part4 south wall: outdoor AC unit (u = 15.8), upper Juliet balconies (10.9, 16.5), upper corner window (20.2),
  //    and arched barred Coca-Cola side window (u = 20.1) + projecting round Coca-Cola corner sign (09..11-street-view).
  const acV = southWallV(b.acUnitU);
  const [acx, acz] = frame.uv(b.acUnitU, acV + 0.24);
  const acBox = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.62, 0.36), whiteMat);
  acBox.position.set(acx, datumY + 0.72, acz);
  acBox.rotation.y = frame.yaw;
  acBox.castShadow = true;
  acBox.name = "part4-south-ac-unit";
  group.add(acBox);
  const [acfx, acfz] = frame.uv(b.acUnitU - 0.14, acV + 0.43);
  const acFan = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.04, 12), ironMat);
  acFan.rotation.order = "YXZ";
  acFan.rotation.y = frame.yaw;
  acFan.rotation.x = Math.PI / 2;
  acFan.position.set(acfx, datumY + 0.72, acfz);
  group.add(acFan);

  for (let i = 0; i < b.southJulietBalconiesU.length; i++) {
    const bu = b.southJulietBalconiesU[i];
    const [bx, bz] = frame.uv(bu, southWallV(bu));
    addArchedJulietBalcony(
      group,
      bx,
      datumY + 4.35,
      bz,
      frame.yaw,
      frame.vx,
      frame.vz,
      woodMat,
      glassMat,
      ironMat,
      wallMat,
      `part4-juliet-balcony-${i + 1}`,
    );
  }

  // Upper 4-pane arched brown-framed window above the Coca-Cola side window (09-street-view top-left)
  const cwU = b.southCornerWindowU;
  const [cwx, cwz] = frame.uv(cwU, southWallV(cwU));
  const cwFrame = new THREE.Mesh(new THREE.BoxGeometry(1.38, 1.38, 0.24), woodMat);
  cwFrame.position.set(cwx, datumY + 4.45, cwz);
  cwFrame.rotation.y = frame.yaw;
  group.add(cwFrame);
  const cwGlass = new THREE.Mesh(new THREE.BoxGeometry(1.18, 1.18, 0.27), glassMat);
  cwGlass.position.set(cwx, datumY + 4.45, cwz);
  cwGlass.rotation.y = frame.yaw;
  group.add(cwGlass);
  const cwMullionV = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.2, 0.29), woodMat);
  cwMullionV.position.set(cwx, datumY + 4.45, cwz);
  cwMullionV.rotation.y = frame.yaw;
  group.add(cwMullionV);

  // Barred Coca-Cola side window on part4 south wall right next to Lisa's Shop corner (09-street-view left)
  const ckU = b.cocaColaWindowU;
  const ckV = southWallV(ckU);
  const [ckx, ckz] = frame.uv(ckU, ckV);
  const ckPoster = new THREE.Mesh(new THREE.BoxGeometry(1.75, 2.02, 0.22), cokePosterMat);
  ckPoster.position.set(ckx, datumY + 1.45, ckz);
  ckPoster.rotation.y = frame.yaw;
  ckPoster.name = "lisa-shop-coca-cola-window";
  group.add(ckPoster);
  for (let k = 0; k < 7; k++) {
    const offU = -0.78 + (k / 6) * 1.56;
    const [bx, bz] = frame.uv(ckU + offU, ckV + 0.13);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.025, 2.04, 0.025), ironMat);
    bar.position.set(bx, datumY + 1.45, bz);
    bar.rotation.y = frame.yaw;
    group.add(bar);
  }

  // 4. ACTUAL LISA'S SHOP CORNER RECESS (u = 21.91..24.96, v = -2.44..0.00; 09 & 10-street-view):
  const rec = b.shopRecess;
  const eastYaw = frame.yaw + Math.PI / 2; // faces +u (east) across the shop entrance landing!

  // Round projecting red-and-white Coca-Cola sign projecting straight +v from SE corner of part4,
  // parallel to blueWin (normal +-u) with two upright CircleGeometry faces so both sides read right-side up.
  const [cbx, cbz] = frame.uv(21.91, 0.17);
  const cokeBracket = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.34), ironMat);
  cokeBracket.position.set(cbx, datumY + 2.75, cbz);
  cokeBracket.rotation.y = frame.yaw;
  group.add(cokeBracket);
  const [csx, csz] = frame.uv(21.91, 0.42);
  const cokeRim = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.08, 24), ironMat);
  cokeRim.rotation.order = "YXZ";
  cokeRim.rotation.y = frame.yaw;
  cokeRim.rotation.z = Math.PI / 2;
  cokeRim.position.set(csx, datumY + 2.75, csz);
  cokeRim.castShadow = true;
  cokeRim.name = "lisa-shop-coca-cola-sign";
  group.add(cokeRim);
  for (const [du, ry] of [
    [0.044, eastYaw],
    [-0.044, eastYaw + Math.PI],
  ] as [number, number][]) {
    const [fx, fz] = frame.uv(21.91 + du, 0.42);
    const face = new THREE.Mesh(new THREE.CircleGeometry(0.34, 24), cokeRoundMat);
    face.position.set(fx, datumY + 2.75, fz);
    face.rotation.y = ry;
    group.add(face);
  }

  // 4a. East-facing return wall of part4: blue barred "Lisa's Shop" fruit-heart window (10-street-view)
  const [bwx, bwz] = frame.uv(rec.eastWallU, rec.eastWindowV);
  const blueWin = new THREE.Mesh(new THREE.BoxGeometry(1.52, 2.02, 0.22), fruitWinMat);
  blueWin.position.set(bwx, datumY + 1.5, bwz);
  blueWin.rotation.y = eastYaw;
  blueWin.name = "lisa-shop-blue-heart-window";
  group.add(blueWin);
  for (let k = 0; k < 7; k++) {
    const offV = -0.68 + (k / 6) * 1.36;
    const [bx, bz] = frame.uv(rec.eastWallU + 0.13, rec.eastWindowV + offV);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.025, 2.04, 0.025), ironMat);
    bar.position.set(bx, datumY + 1.5, bz);
    bar.rotation.y = eastYaw;
    group.add(bar);
  }
  // Two small white shop hours/notice plaques to the left of the blue window
  const [plx, plz] = frame.uv(rec.eastWallU + 0.1, -0.25);
  const plaque = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.34, 0.04), whiteMat);
  plaque.position.set(plx, datumY + 1.95, plz);
  plaque.rotation.y = eastYaw;
  group.add(plaque);

  // 4b. Recessed south-facing entrance bay (u = 23.45, v = -2.44): dark wood door + iron security gate,
  //     short crisp white "Lisa's Shop" awning ONLY over this bay, and upper Juliet balcony!
  const lc = centroid(rec.landingRing as Vec2[]);
  const shopFloorY = siteY(lc.x, lc.z) + PATH_LIFT + 0.36;
  const [sdx, sdz] = frame.uv(rec.frontCenterU, rec.frontWallV);
  const shopDoor = new THREE.Mesh(new THREE.BoxGeometry(1.68, 2.36, 0.24), darkDoorMat);
  shopDoor.position.set(sdx, shopFloorY + 1.18, sdz);
  shopDoor.rotation.y = frame.yaw;
  shopDoor.name = "lisa-shop-entrance-door";
  group.add(shopDoor);
  for (let k = 0; k < 7; k++) {
    const offU = -0.76 + (k / 6) * 1.52;
    const [bx, bz] = frame.uv(rec.frontCenterU + offU, rec.frontWallV + 0.14);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.024, 2.36, 0.024), ironMat);
    bar.position.set(bx, shopFloorY + 1.18, bz);
    bar.rotation.y = frame.yaw;
    group.add(bar);
  }

  // Short white retractable awning (2.92 m wide) with "Lisa's Shop" in dark blue on the front valance
  const [awx, awz] = frame.uv(rec.frontCenterU, rec.frontWallV + 0.5);
  const awningTop = new THREE.Mesh(new THREE.BoxGeometry(rec.awningWidth, 0.06, 0.96), awningTopMat);
  awningTop.position.set(awx, datumY + 2.86, awz);
  awningTop.rotation.order = "YXZ";
  awningTop.rotation.y = frame.yaw;
  awningTop.rotation.x = 0.22;
  awningTop.castShadow = awningTop.receiveShadow = true;
  awningTop.name = "lisa-shop-awning";
  group.add(awningTop);

  const [vlx, vlz] = frame.uv(rec.frontCenterU, rec.frontWallV + 0.96);
  const valance = new THREE.Mesh(new THREE.BoxGeometry(rec.awningWidth, 0.32, 0.04), [
    awningTopMat,
    awningTopMat,
    awningTopMat,
    awningTopMat,
    awningValanceMat,
    awningTopMat,
  ]);
  valance.position.set(vlx, datumY + 2.66, vlz);
  valance.rotation.y = frame.yaw;
  valance.castShadow = true;
  valance.name = "lisa-shop-awning-valance";
  group.add(valance);

  // Upper arched Juliet balcony directly above Lisa's Shop awning (09 & 10-street-view)
  const [sbx, sbz] = frame.uv(rec.frontCenterU, rec.frontWallV);
  addArchedJulietBalcony(
    group,
    sbx,
    datumY + 4.38,
    sbz,
    frame.yaw,
    frame.vx,
    frame.vz,
    woodMat,
    glassMat,
    ironMat,
    wallMat,
    "lisa-shop-upper-balcony",
  );

  // 4c. Small arched upper window on stepped east wing (part3 south face, 09-street-view right)
  const ew = b.eastWingWindow;
  const [ewx, ewz] = frame.uv(ew.u, ew.v);
  const ewFrame = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.96, 0.24), woodMat);
  ewFrame.position.set(ewx, datumY + ew.yOffset, ewz);
  ewFrame.rotation.y = frame.yaw;
  group.add(ewFrame);
  const ewPane = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.78, 0.27), glassMat);
  ewPane.position.set(ewx, datumY + ew.yOffset, ewz);
  ewPane.rotation.y = frame.yaw;
  group.add(ewPane);

  // 5. Low stainless-steel garden bollard lights on westLawn & midLawn (11 & 12-street-view).
  for (let i = 0; i < data.bollards.length; i++) {
    const [lx, lz] = data.bollards[i] as Vec2;
    const ly = siteY(lx, lz) + LAWN_LIFT;
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.052, 0.44, 10), steelMat);
    post.position.set(lx, ly + 0.22, lz);
    post.castShadow = true;
    post.name = `lisa-shop-bollard-${i + 1}`;
    group.add(post);
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.08, 10), warmGlowMat);
    lens.position.set(lx, ly + 0.44, lz);
    group.add(lens);
  }

  // 6. Tennis court player bench.
  const [tbx, tbz] = data.tennisDetails.benchAt as Vec2;
  const tby = siteY(tbx, tbz) + 0.26;
  const benchYaw = (data.tennisDetails.benchYawDeg * Math.PI) / 180;
  const bench = new THREE.Group();
  bench.position.set(tbx, tby, tbz);
  bench.rotation.y = benchYaw;
  const seat = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.08, 0.48), woodMat);
  seat.position.y = 0.46;
  seat.castShadow = true;
  bench.add(seat);
  const back = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.36, 0.06), woodMat);
  back.position.set(0, 0.74, -0.2);
  back.castShadow = true;
  bench.add(back);
  for (const legX of [-0.9, 0.9]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.46, 0.44), ironMat);
    leg.position.set(legX, 0.23, 0);
    bench.add(leg);
  }
  bench.name = "tennis-court-bench";
  group.add(bench);

  // 7. Parked cars in Calle de la Luz diagonal bays beside the tennis court (Apple Maps 3D).
  const wheelMat = new THREE.MeshStandardMaterial({ color: "#1d1f21", roughness: 0.9 });
  const cabinGlassMat = new THREE.MeshStandardMaterial({ color: "#2d3c47", roughness: 0.25, metalness: 0.3 });
  for (let i = 0; i < data.parkedCars.length; i++) {
    const c = data.parkedCars[i];
    const [carX, carZ] = c.at as Vec2;
    const carY = siteY(carX, carZ) + PATH_LIFT;
    const car = new THREE.Group();
    car.position.set(carX, carY, carZ);
    car.rotation.y = (c.yawDeg * Math.PI) / 180;
    const bodyMat = new THREE.MeshStandardMaterial({ color: c.color, roughness: 0.45, metalness: 0.25 });
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(4.1, 0.68, 1.72), bodyMat);
    chassis.position.y = 0.52;
    chassis.castShadow = chassis.receiveShadow = true;
    car.add(chassis);
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.56, 1.48), cabinGlassMat);
    cabin.position.set(-0.15, 1.08, 0);
    cabin.castShadow = true;
    car.add(cabin);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.08, 1.44), bodyMat);
    roof.position.set(-0.15, 1.38, 0);
    car.add(roof);
    for (const wx of [-1.25, 1.25]) {
      for (const wz of [-0.82, 0.82]) {
        const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.2, 10), wheelMat);
        wheel.rotation.x = Math.PI / 2;
        wheel.position.set(wx, 0.3, wz);
        car.add(wheel);
      }
    }
    car.name = `lisa-shop-luz-car-${i + 1}`;
    group.add(car);
  }

  // 8. Macdonald south pool sun loungers & parasols (visible in Apple Maps 3D).
  for (let i = 0; i < data.loungers.length; i++) {
    const l = data.loungers[i];
    const [lx, lz] = l.at as Vec2;
    const ly = siteY(lx, lz) + ZONE_LIFT;
    const lounger = new THREE.Group();
    lounger.position.set(lx, ly, lz);
    lounger.rotation.y = (l.yawDeg * Math.PI) / 180;
    const deck = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.1, 0.68), whiteMat);
    deck.position.y = 0.28;
    deck.castShadow = true;
    lounger.add(deck);
    const backrest = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.08, 0.64), whiteMat);
    backrest.position.set(-0.68, 0.52, 0);
    backrest.rotation.z = -0.58;
    backrest.castShadow = true;
    lounger.add(backrest);
    lounger.name = `macd-pool-lounger-${i + 1}`;
    group.add(lounger);
  }

  for (let i = 0; i < data.parasols.length; i++) {
    const p = data.parasols[i];
    const [px, pz] = p.at as Vec2;
    const py = siteY(px, pz) + ZONE_LIFT;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.35, 8), woodMat);
    pole.position.set(px, py + 1.18, pz);
    pole.castShadow = true;
    group.add(pole);
    const canopyMat = new THREE.MeshStandardMaterial({ color: p.color, roughness: 0.85, side: THREE.DoubleSide });
    const canopy = new THREE.Mesh(new THREE.ConeGeometry(1.55, 0.48, 8), canopyMat);
    canopy.position.set(px, py + 2.32, pz);
    canopy.castShadow = canopy.receiveShadow = true;
    canopy.name = `macd-pool-parasol-${i + 1}`;
    group.add(canopy);
  }

  // 9. Street-View & aerial-placed Mediterranean trees, palms, bougainvillea and shrubs.
  const byKind = new Map<SpriteKind, SpritePlacement[]>();
  for (const pl of data.planting) {
    const kind = pl.kind as SpriteKind;
    const list = byKind.get(kind) ?? [];
    list.push({
      x: pl.at[0],
      z: pl.at[1],
      y: siteY(pl.at[0], pl.at[1]) + ZONE_LIFT,
      scale: pl.scale,
    });
    byKind.set(kind, list);
  }
  for (const [kind, places] of byKind) {
    addSprites(group as unknown as THREE.Scene, kind, places);
  }
}
