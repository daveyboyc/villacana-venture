import * as THREE from "three";
import data from "../data/lisa_shop_details.json";
import { centroid } from "./geom";
import { lanternPost } from "./lantern-post";
import { plasterMaterial, surfaceTexture } from "./materials";
import { addSprites, type SpriteKind, type SpritePlacement } from "./sprites";
import { refine, siteY } from "./terrain";
import type { Vec2 } from "./types";

/**
 * Architectural model and ground-level details for Lisa's Shop / Macdonald Villacana Reception
 * (Catastro 6268806UF1366N_part1-4) and its immediate surroundings (Calle Bolivia front lawns &
 * terracotta walkway, two-tone tennis court net & cypress hedges, Calle de la Luz diagonal parking,
 * Macdonald south pool loungers/parasols, and Mediterranean planting).
 *
 * Structure (`addLisaShopStructure`) renders in both Inspect Layout and Show details;
 * fittings, glazing, signage, vehicles, loungers and planting (`addLisaShopDetails`) render
 * with Show details.
 */
export const lisaShopDetailsData = data;

const ZONE_LIFT = 0.22;
const PATH_LIFT = 0.244;
const LAWN_LIFT = 0.252;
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

/** Local frame helper: +u runs SW -> NE along the front of Lisa's Shop; +v points SE toward Calle Bolivia. */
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

/** Terracotta square paving tiles for the front entrance walkway and shop apron. */
function terracottaTileTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const g = canvas.getContext("2d")!;
  g.fillStyle = "#c9b9a3";
  g.fillRect(0, 0, size, size);
  const n = 4;
  const cell = size / n;
  const tones = ["#bf7a58", "#c88260", "#b36e4e", "#c47d5a"];
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      g.fillStyle = tones[Math.floor(hash(r * 7 + c, c * 11) * tones.length)];
      g.fillRect(c * cell + 3, r * cell + 3, cell - 6, cell - 6);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.setScalar(1 / 1.4);
  tex.anisotropy = 8;
  return tex;
}

/** Striped terracotta-and-cream canvas awning texture for the Lisa's Shop frontage. */
function stripedAwningTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 128;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const g = canvas.getContext("2d")!;
  const stripes = 16;
  const sw = w / stripes;
  for (let i = 0; i < stripes; i++) {
    g.fillStyle = i % 2 === 0 ? "#b84f36" : "#f4ede0";
    g.fillRect(i * sw, 0, sw + 1, h);
  }
  g.fillStyle = "rgba(40,25,18,0.12)";
  g.fillRect(0, h - 14, w, 14);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/** Painted fascia signboard for Lisa's Shop / Supermercado. */
function shopSignTexture(title: string, subtitle: string): THREE.CanvasTexture {
  const w = 1024;
  const h = 192;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const g = canvas.getContext("2d")!;
  g.fillStyle = "#1f4d43";
  g.fillRect(0, 0, w, h);
  g.strokeStyle = "#e8c882";
  g.lineWidth = 8;
  g.strokeRect(10, 10, w - 20, h - 20);
  g.fillStyle = "#faf6ec";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.font = "bold 74px Georgia, serif";
  g.fillText(title, w / 2, h * 0.42);
  g.fillStyle = "#f0d396";
  g.font = "600 30px sans-serif";
  g.fillText(subtitle, w / 2, h * 0.78);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/** Add a continuous low white kerb wall with red-brick coping around a lawn polygon. */
function addKerbBorder(
  parent: THREE.Group,
  ring: Vec2[],
  kerbMat: THREE.Material,
  brickMat: THREE.Material,
  name: string,
): void {
  const n = ring.length;
  for (let i = 0; i < n; i++) {
    const a = ring[i];
    const b = ring[(i + 1) % n];
    const dx = b[0] - a[0];
    const dz = b[1] - a[1];
    const len = Math.hypot(dx, dz);
    if (len < 0.25) continue;
    const mx = (a[0] + b[0]) / 2;
    const mz = (a[1] + b[1]) / 2;
    const ya = siteY(a[0], a[1]) + ZONE_LIFT;
    const yb = siteY(b[0], b[1]) + ZONE_LIFT;
    const my = (ya + yb) / 2;
    const yaw = Math.atan2(-dz, dx);

    const kerb = new THREE.Mesh(new THREE.BoxGeometry(len + 0.12, 0.36, 0.22), kerbMat);
    kerb.position.set(mx, my + 0.14, mz);
    kerb.rotation.y = yaw;
    kerb.castShadow = kerb.receiveShadow = true;
    kerb.name = `${name}-kerb-${i + 1}`;
    parent.add(kerb);

    const cap = new THREE.Mesh(new THREE.BoxGeometry(len + 0.14, 0.08, 0.26), brickMat);
    cap.position.set(mx, my + 0.34, mz);
    cap.rotation.y = yaw;
    cap.castShadow = cap.receiveShadow = true;
    cap.name = `${name}-cap-${i + 1}`;
    parent.add(cap);
  }
}

/** Add parapet wall segments along the outer perimeter of a flat roof ring. */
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

    const cap = new THREE.Mesh(new THREE.BoxGeometry(len + thickness * 0.7, 0.07, thickness + 0.06), copingMat);
    cap.position.set(mx, roofY + height + 0.035, mz);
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
      const t0 = k / count;
      const t1 = (k + 1) / count;
      const tm = (t0 + t1) / 2;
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

/**
 * Structural build for Lisa's Shop / Macdonald Reception and immediate grounds
 * (shown in both Layout and Show details).
 */
export function addLisaShopStructure(scene: THREE.Scene): void {
  const group = new THREE.Group();
  group.name = "lisa-shop-structure";
  group.userData.noDrape = true;
  group.userData.structural = true;
  scene.add(group);

  const b = data.building;
  const datumY = buildingDatumY();

  const wallMat = plasterMaterial(b.wallColor);
  const roofMat = new THREE.MeshStandardMaterial({ color: b.roofColor, roughness: 0.9 });
  const copingMat = new THREE.MeshStandardMaterial({ color: b.copingColor, roughness: 0.88 });
  const brickMat = new THREE.MeshStandardMaterial({ color: "#a45740", roughness: 0.9 });
  const terraMat = new THREE.MeshStandardMaterial({ map: terracottaTileTexture(), roughness: 0.88 });
  const lawnMat = new THREE.MeshStandardMaterial({ color: "#6e8e54", map: surfaceTexture("turf"), roughness: 0.95 });
  const apronMat = new THREE.MeshStandardMaterial({ color: "#cbc3b6", roughness: 0.92 });
  const bayMat = new THREE.MeshStandardMaterial({ color: "#9c9890", roughness: 0.94 });
  const outlineMat = new THREE.LineBasicMaterial({ color: "#686258", transparent: true, opacity: 0.5 });

  // 1. Building main volumes (parts 1-4 on exact Catastro footprints, unified 6.0 m roof on parts 2 & 4).
  const partEntries: { id: string; ring: Vec2[]; height: number; isMain: boolean }[] = [
    { id: "lisa-shop-part1", ring: b.part1.ring as Vec2[], height: b.part1.height, isMain: false },
    { id: "lisa-shop-part2", ring: b.part2.ring as Vec2[], height: b.part2.height, isMain: true },
    { id: "lisa-shop-part3", ring: b.part3.ring as Vec2[], height: b.part3.height, isMain: false },
    { id: "lisa-shop-part4", ring: b.part4.ring as Vec2[], height: b.part4.height, isMain: true },
  ];

  // Skip shared internal seam edges between part2 and part4 when adding roof parapets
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
  // Outer sloping white stair parapet wall (stays well clear of tennisCourt.ring and part3)
  const { vx, vz } = localFrame();
  const rampH = b.part3.height;
  const railOffset = stW / 2 + 0.11;
  const rampMidX = (stA[0] + stB[0]) / 2 - vx * railOffset;
  const rampMidZ = (stA[1] + stB[1]) / 2 - vz * railOffset;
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
  const frame = localFrame();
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

  // 4. Draped Calle Bolivia entrance walkway, terracotta front path, raised front lawns & Calle de la Luz parking bay.
  const surf = data.surfaces;
  group.add(drapedSurface(surf.westApron as Vec2[], PATH_LIFT - 0.004, apronMat, "lisa-shop-west-apron"));
  group.add(drapedSurface(surf.parkingBay as Vec2[], PATH_LIFT - 0.004, bayMat, "lisa-shop-luz-parking-bay"));
  group.add(drapedSurface(surf.frontPath as Vec2[], PATH_LIFT, terraMat, "lisa-shop-front-path"));
  group.add(drapedSurface(surf.entryWalk as Vec2[], PATH_LIFT + 0.003, terraMat, "lisa-shop-entry-walk"));
  group.add(drapedSurface(surf.westLawn as Vec2[], LAWN_LIFT, lawnMat, "lisa-shop-west-lawn"));
  group.add(drapedSurface(surf.eastLawn as Vec2[], LAWN_LIFT, lawnMat, "lisa-shop-east-lawn"));

  addKerbBorder(group, surf.westLawn as Vec2[], wallMat, brickMat, "lisa-shop-west-lawn");
  addKerbBorder(group, surf.eastLawn as Vec2[], wallMat, brickMat, "lisa-shop-east-lawn");

  // 5. 3D central tennis net (two dark-green steel posts, mesh panel, white top tape).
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

  // 6. Clipped dark-green cypress hedgerows (north edge of tennis court & Calle de la Luz Macdonald garden edge).
  const hedgeMat = new THREE.MeshStandardMaterial({ color: "#3b5a34", map: surfaceTexture("turf"), roughness: 0.96 });
  for (const h of data.hedges) {
    addClippedHedge(group, h.points as Vec2[], h.width, h.height, hedgeMat, h.id);
  }
}

/**
 * Show-details fittings around Lisa's Shop: north gallery windows, Calle Bolivia shopfront,
 * striped awning, LISA'S SHOP signboard, street lamps, parked cars, poolside loungers/parasols,
 * and aerial-placed Mediterranean planting.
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

  const glassMat = new THREE.MeshStandardMaterial({ color: "#22303c", roughness: 0.22, metalness: 0.35 });
  const frameMat = new THREE.MeshStandardMaterial({ color: "#f2efe8", roughness: 0.78 });
  const darkMetalMat = new THREE.MeshStandardMaterial({ color: "#2b2f33", roughness: 0.55, metalness: 0.45 });
  const shutterMat = new THREE.MeshStandardMaterial({ color: "#6d4229", roughness: 0.85 });
  const woodMat = new THREE.MeshStandardMaterial({ color: "#8c5c39", roughness: 0.85 });
  const terraPotMat = new THREE.MeshStandardMaterial({ color: "#b66547", roughness: 0.88 });
  const foliageMat = new THREE.MeshStandardMaterial({ color: "#446c3a", roughness: 0.92 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: "#f4f2ec", roughness: 0.75 });
  const awningMat = new THREE.MeshStandardMaterial({
    map: stripedAwningTexture(),
    roughness: 0.85,
    side: THREE.DoubleSide,
  });
  const signMat = new THREE.MeshStandardMaterial({
    map: shopSignTexture(b.signText, b.signSubtext),
    roughness: 0.55,
  });

  // 1. North facade gallery windows overlooking the tennis court (7 upper windows, Apple Maps 3D).
  for (let i = 0; i < b.northWindowsU.length; i++) {
    const u = b.northWindowsU[i];
    const wv = northWallV(u);
    const [wx, wz] = frame.uv(u, wv);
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
  // North ground-floor service doors
  for (const u of [8.2, 14.5]) {
    const [dx, dz] = frame.uv(u, northWallV(u));
    const door = new THREE.Mesh(new THREE.BoxGeometry(1.15, 2.2, 0.24), darkMetalMat);
    door.position.set(dx, datumY + 1.1, dz);
    door.rotation.y = frame.yaw;
    group.add(door);
  }

  // 2. South facade (Calle Bolivia): Lisa's Shop glazed storefront, double doors, awning & signboard.
  // Glazed shopfront windows left & right of central double entrance
  for (const [wu, ww] of [
    [6.7, 4.4],
    [15.6, 5.2],
  ] as [number, number][]) {
    const [sx, sz] = frame.uv(wu, southWallV(wu));
    const casing = new THREE.Mesh(new THREE.BoxGeometry(ww + 0.24, 2.35, 0.24), darkMetalMat);
    casing.position.set(sx, datumY + 1.4, sz);
    casing.rotation.y = frame.yaw;
    group.add(casing);

    const glass = new THREE.Mesh(new THREE.BoxGeometry(ww, 2.15, 0.28), glassMat);
    glass.position.set(sx, datumY + 1.4, sz);
    glass.rotation.y = frame.yaw;
    group.add(glass);
  }
  // Central sliding double glass entrance door aligned with entryWalk (u = 10.9)
  const [ex, ez] = frame.uv(10.9, southWallV(10.9));
  const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(2.5, 2.45, 0.26), darkMetalMat);
  doorFrame.position.set(ex, datumY + 1.25, ez);
  doorFrame.rotation.y = frame.yaw;
  doorFrame.name = "lisa-shop-entrance-door";
  group.add(doorFrame);
  const doorGlass = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.25, 0.3), glassMat);
  doorGlass.position.set(ex, datumY + 1.25, ez);
  doorGlass.rotation.y = frame.yaw;
  group.add(doorGlass);
  const doorSplit = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.3, 0.32), darkMetalMat);
  doorSplit.position.set(ex, datumY + 1.25, ez);
  doorSplit.rotation.y = frame.yaw;
  group.add(doorSplit);

  // Striped terracotta-and-cream shop awning projecting 1.55 m over the front walkway
  const [ax, az] = frame.uv(11.4, 0.85);
  const awning = new THREE.Mesh(new THREE.BoxGeometry(14.8, 0.08, 1.65), awningMat);
  awning.position.set(ax, datumY + 2.72, az);
  awning.rotation.order = "YXZ";
  awning.rotation.y = frame.yaw;
  awning.rotation.x = 0.26;
  awning.castShadow = awning.receiveShadow = true;
  awning.name = "lisa-shop-awning";
  group.add(awning);

  // Painted LISA'S SHOP · SUPERMERCADO fascia signboard above the awning
  const signBaseV = southWallV(11.0);
  const [snx, snz] = frame.uv(11.0, signBaseV + 0.14);
  const signBack = new THREE.Mesh(new THREE.BoxGeometry(6.8, 1.05, 0.24), darkMetalMat);
  signBack.position.set(snx, datumY + 3.45, snz);
  signBack.rotation.y = frame.yaw;
  signBack.castShadow = true;
  signBack.name = "lisa-shop-signboard";
  group.add(signBack);

  const signFace = new THREE.Mesh(new THREE.PlaneGeometry(6.65, 0.95), signMat);
  const [sfx, sfz] = frame.uv(11.0, signBaseV + 0.27);
  signFace.position.set(sfx, datumY + 3.45, sfz);
  signFace.rotation.y = frame.yaw;
  group.add(signFace);

  // Outdoor shop fittings under the awning (produce display rack, ice-cream chest, terracotta urns)
  const [rx, rz] = frame.uv(7.2, 0.65);
  const stand = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.95, 0.65), woodMat);
  stand.position.set(rx, datumY + 0.48, rz);
  stand.rotation.y = frame.yaw;
  stand.castShadow = true;
  group.add(stand);

  const [fx, fz] = frame.uv(14.4, 0.62);
  const freezer = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.88, 0.68), whiteMat);
  freezer.position.set(fx, datumY + 0.44, fz);
  freezer.rotation.y = frame.yaw;
  freezer.castShadow = true;
  group.add(freezer);

  for (const pu of [9.2, 12.6]) {
    const [px, pz] = frame.uv(pu, 0.72);
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.2, 0.52, 10), terraPotMat);
    pot.position.set(px, datumY + 0.26, pz);
    pot.castShadow = true;
    group.add(pot);
    const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(0.36, 1), foliageMat);
    bush.position.set(px, datumY + 0.68, pz);
    bush.castShadow = true;
    group.add(bush);
  }

  // Upper-storey south Andalusian windows with shutters & wrought-iron railings
  for (let i = 0; i < b.southUpperWindowsU.length; i++) {
    const u = b.southUpperWindowsU[i];
    const sv = southWallV(u);
    const [wx, wz] = frame.uv(u, sv);
    const wy = datumY + 4.65;
    const win = new THREE.Mesh(new THREE.BoxGeometry(1.45, 1.55, 0.24), glassMat);
    win.position.set(wx, wy, wz);
    win.rotation.y = frame.yaw;
    group.add(win);
    for (const side of [-0.95, 0.95]) {
      const [shx, shz] = frame.uv(u + side, sv + 0.08);
      const shutter = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.55, 0.14), shutterMat);
      shutter.position.set(shx, wy, shz);
      shutter.rotation.y = frame.yaw;
      group.add(shutter);
    }
    const [bx, bz] = frame.uv(u, sv + 0.26);
    const rail = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.72, 0.06), darkMetalMat);
    rail.position.set(bx, wy - 0.45, bz);
    rail.rotation.y = frame.yaw;
    group.add(rail);
  }

  // 3. Andalusian lantern posts along the front walkway and Calle Bolivia corner.
  for (let i = 0; i < data.lanterns.length; i++) {
    const [lx, lz] = data.lanterns[i] as Vec2;
    const lamp = lanternPost({ height: 3.1, name: `lisa-shop-lantern-${i + 1}` });
    lamp.position.set(lx, siteY(lx, lz) + ZONE_LIFT, lz);
    group.add(lamp);
  }

  // 4. Tennis court player bench.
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
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.46, 0.44), darkMetalMat);
    leg.position.set(legX, 0.23, 0);
    bench.add(leg);
  }
  bench.name = "tennis-court-bench";
  group.add(bench);

  // 5. Parked cars in Calle de la Luz diagonal bays beside the tennis court (Apple Maps 3D).
  const wheelMat = new THREE.MeshStandardMaterial({ color: "#1d1f21", roughness: 0.9 });
  const cabinGlassMat = new THREE.MeshStandardMaterial({ color: "#2d3c47", roughness: 0.25, metalness: 0.3 });
  for (let i = 0; i < data.parkedCars.length; i++) {
    const c = data.parkedCars[i];
    const [cx, cz] = c.at as Vec2;
    const cy = siteY(cx, cz) + PATH_LIFT;
    const car = new THREE.Group();
    car.position.set(cx, cy, cz);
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

  // 6. Macdonald south pool sun loungers & parasols (visible in Apple Maps 3D).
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

  // 7. Aerial-placed Mediterranean trees, palms, bougainvillea and yuccas.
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
