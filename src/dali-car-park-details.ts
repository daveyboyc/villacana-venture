import * as THREE from "three";
import data from "../data/dali_car_park_details.json";
import layout from "../data/dali_cervantes.json";
import threshold from "../data/dali_cervantes_threshold.json";
import { carParkCar, type CarStyle } from "./car-park-cars";
import { daliDressedFence } from "./dali-street";
import { daliStripSurface } from "./dali-strip-levels";
import { closestOnSegment, pointInRing } from "./geom";
import { addSprites, type SpriteKind, type SpritePlacement } from "./sprites";
import { siteY } from "./terrain";
import type { Vec2 } from "./types";

const ASPHALT = 0.275;

interface BaySlot {
  ring: number;
  cx: number;
  cz: number;
  nx: number;
  nz: number;
}

/**
 * Derive exact marked bay centres from data/dali_cervantes.json (same bayLine & spacing as
 * src/boundaries.ts) so every parked car sits dead-centre between two white bay stripes, clear of
 * crossings and pedestrian lanes.
 */
function buildDaliBaySlots(): Map<number, BaySlot[]> {
  const bays = layout.parking;
  const bayRings = bays.bayRings as Vec2[][];
  const crossing = threshold.crossingRing as Vec2[];
  const walks = layout.roads.filter((r) => r.surface === "terracotta");
  const byRing = new Map<number, BaySlot[]>();
  for (let i = 0; i < bays.bayLine.length - 1; i++) {
    const a = bays.bayLine[i] as Vec2, b = bays.bayLine[i + 1] as Vec2;
    const dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz) || 1;
    const ux = dx / len, uz = dz / len;
    const nx = uz, nz = -ux; // road -> house direction
    for (let at = 0; at + bays.spacing <= len; at += bays.spacing) {
      const midAt = at + bays.spacing / 2;
      const cx = a[0] + ux * midAt + nx * (bays.depth / 2);
      const cz = a[1] + uz * midAt + nz * (bays.depth / 2);
      const ringIdx = bayRings.findIndex((r) => pointInRing(cx, cz, r));
      if (ringIdx < 0 || pointInRing(cx, cz, crossing)) continue;
      const hitsWalk = walks.some((r) =>
        r.points.slice(1).some((q, j) => {
          const p = r.points[j];
          return closestOnSegment(cx, cz, p[0], p[1], q[0], q[1]).d < r.width / 2 + 1.4;
        }),
      );
      if (hitsWalk) continue;
      const list = byRing.get(ringIdx) ?? [];
      list.push({ ring: ringIdx, cx, cz, nx, nz });
      byRing.set(ringIdx, list);
    }
  }
  return byRing;
}

/** Canvas texture for Spanish circular "No Parking" (Prohibido estacionar) sign: blue disc, red rim & slash. */
function noParkingTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const ctx = c.getContext("2d")!;
  ctx.clearRect(0, 0, 128, 128);
  ctx.beginPath();
  ctx.arc(64, 64, 58, 0, Math.PI * 2);
  ctx.fillStyle = "#1d4f91";
  ctx.fill();
  ctx.lineWidth = 14;
  ctx.strokeStyle = "#c92a2a";
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(24, 24);
  ctx.lineTo(104, 104);
  ctx.lineWidth = 13;
  ctx.strokeStyle = "#c92a2a";
  ctx.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildLawnBollard(height: number, radius: number, postMat: THREE.Material, globeMat: THREE.Material): THREE.Group {
  const g = new THREE.Group();
  const baseH = 0.035;
  const postH = height - 0.14 - baseH;
  const base = new THREE.Mesh(new THREE.CylinderGeometry(radius * 1.45, radius * 1.55, baseH, 12), postMat);
  base.position.y = baseH / 2;
  const post = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, postH, 12), postMat);
  post.position.y = baseH + postH / 2;
  const globe = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.92, radius * 0.96, 0.13, 12), globeMat);
  globe.position.y = baseH + postH + 0.065;
  const cap = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.92, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), globeMat);
  cap.position.y = baseH + postH + 0.13;
  for (const m of [base, post, globe, cap]) {
    m.castShadow = true;
    m.receiveShadow = true;
    g.add(m);
  }
  return g;
}

function buildCctvPost(height: number): THREE.Group {
  const g = new THREE.Group();
  const darkGreen = new THREE.MeshStandardMaterial({ color: "#273b31", roughness: 0.72, metalness: 0.25 });
  const camWhite = new THREE.MeshStandardMaterial({ color: "#ecebe6", roughness: 0.45 });
  const lensMat = new THREE.MeshStandardMaterial({ color: "#15181b", roughness: 0.2, metalness: 0.4 });
  const plate = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.03, 0.28), darkGreen);
  plate.position.y = 0.015;
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.055, height, 10), darkGreen);
  pole.position.y = height / 2;
  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), darkGreen);
  finial.position.y = height + 0.04;
  g.add(plate, pole, finial);
  for (const [ang, tilt] of [[0.35, 0.22], [-2.55, 0.22]] as const) {
    const head = new THREE.Group();
    head.position.set(0, height - 0.18, 0);
    head.rotation.y = ang;
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.16), camWhite);
    arm.position.set(0, 0, 0.08);
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.058, 0.19, 10).rotateX(Math.PI / 2), camWhite);
    body.position.set(0, -0.02, 0.18);
    body.rotation.x = tilt;
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.02, 10).rotateX(Math.PI / 2), lensMat);
    lens.position.set(0, -0.04, 0.27);
    lens.rotation.x = tilt;
    head.add(arm, body, lens);
    g.add(head);
  }
  g.traverse((o) => {
    const m = o as THREE.Mesh;
    if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; }
  });
  return g;
}

function buildSeawardLamp(height: number): THREE.Group {
  const g = new THREE.Group();
  const poleMat = new THREE.MeshStandardMaterial({ color: "#e8e7e2", roughness: 0.55, metalness: 0.2 });
  const headMat = new THREE.MeshStandardMaterial({ color: "#cfd3d6", roughness: 0.45, metalness: 0.35 });
  const lensMat = new THREE.MeshStandardMaterial({ color: "#fff8e8", emissive: "#fff4d6", emissiveIntensity: 0.15, roughness: 0.3 });
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.068, height, 10), poleMat);
  pole.position.y = height / 2;
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.055, 0.52), headMat);
  head.position.set(0, height + 0.02, 0.14);
  const lens = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.02, 0.36), lensMat);
  lens.position.set(0, height - 0.01, 0.14);
  for (const m of [pole, head, lens]) {
    m.castShadow = true;
    m.receiveShadow = true;
    g.add(m);
  }
  return g;
}

/**
 * Show-details pass for Pintor Dalí car park (data/dali_car_park_details.json):
 * parked cars in marked bays, west eucalyptus tree screen, south lawn-strip bollard lamps,
 * Eva-corner CCTV post, and seaward turning-area markings, signs, lamp and planting.
 */
export function addDaliCarParkDetails(scene: THREE.Scene): void {
  if (scene.userData.layoutOnly) return;

  const root = new THREE.Group();
  root.name = data.id;
  root.userData.noDrape = true;

  // 1. Parked cars at exact marked bay centres (Show details only).
  const byRing = buildDaliBaySlots();
  for (const spec of data.parkedCars.items) {
    const slot = byRing.get(spec.ring)?.[spec.bay];
    if (!slot) continue;
    // Nose along +n (facing houses/lawn) unless reversed (backed in, nose along -n toward aisle).
    const dirX = spec.reversed ? -slot.nx : slot.nx;
    const dirZ = spec.reversed ? -slot.nz : slot.nz;
    const car = carParkCar({
      style: spec.style as CarStyle,
      color: spec.color,
      name: `dali-car-r${spec.ring}-b${spec.bay}`,
    });
    car.position.set(slot.cx, siteY(slot.cx, slot.cz) + ASPHALT, slot.cz);
    car.rotation.y = Math.atan2(-dirZ, dirX);
    root.add(car);
  }

  // 2. West eucalyptus & Mediterranean tree screen outside the chain-link fence.
  const sprites: Partial<Record<SpriteKind, SpritePlacement[]>> = {};
  const addPlant = (kind: SpriteKind, x: number, y: number, z: number, scale: number) => {
    (sprites[kind] ??= []).push({ x, y, z, scale });
  };
  const dressed = daliDressedFence();
  const screen = data.westTreeScreen;
  let treeIdx = 0;
  for (let i = 0; i < dressed.length - 1; i++) {
    const a = dressed[i], b = dressed[i + 1];
    const dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz) || 1;
    let ox = dz / len, oz = -dx / len;
    if (ox > 0) { ox = -ox; oz = -oz; } // outward = west
    for (let at = 6; at < len - 4; at += screen.spacing) {
      const tx = a[0] + (dx / len) * at + ox * screen.outward;
      const tz = a[1] + (dz / len) * at + oz * screen.outward;
      const kind = screen.pattern[treeIdx % screen.pattern.length] as SpriteKind;
      const scale = 0.92 + (treeIdx % 4) * 0.1;
      addPlant(kind, tx, siteY(tx, tz), tz, scale);
      treeIdx++;
    }
  }

  // 3. Short green bollard lamps with white globes along the south lawn strip kerb (IMG_3082, IMG_3084).
  const bollardPostMat = new THREE.MeshStandardMaterial({ color: "#2d4236", roughness: 0.72, metalness: 0.2 });
  const bollardGlobeMat = new THREE.MeshStandardMaterial({
    color: "#f4f2ea",
    emissive: "#fff5dc",
    emissiveIntensity: 0.18,
    roughness: 0.35,
  });
  for (let i = 0; i < data.lawnBollards.items.length; i++) {
    const [bx, bz] = data.lawnBollards.items[i] as Vec2;
    const bollard = buildLawnBollard(data.lawnBollards.height, data.lawnBollards.radius, bollardPostMat, bollardGlobeMat);
    bollard.name = `dali-lawn-bollard-${i}`;
    const by = daliStripSurface(bx, bz) ?? (siteY(bx, bz) + ASPHALT + 0.12);
    bollard.position.set(bx, by, bz);
    root.add(bollard);
  }

  // 4. CCTV double-camera post on the NW corner of eva-west-lawn-island (IMG_2554, IMG_2555).
  const cctvSpec = data.cctvPost;
  const [cx, cz] = cctvSpec.at as Vec2;
  const cctv = buildCctvPost(cctvSpec.height);
  cctv.name = "dali-eva-cctv-post";
  cctv.position.set(cx, siteY(cx, cz) + 0.08, cz);
  cctv.rotation.y = (cctvSpec.yawDeg * Math.PI) / 180;
  root.add(cctv);

  // 5. Seaward turning area: yellow no-parking line, two no-parking signs, modern lamp, gate shrub & palm.
  const sea = data.seawardEnd;
  const yellowMat = new THREE.MeshStandardMaterial({ color: "#d8b42a", roughness: 0.85, side: THREE.DoubleSide });
  const yPts = sea.yellowLine as Vec2[];
  const yPos: number[] = [];
  const halfW = 0.06;
  for (let i = 0; i < yPts.length - 1; i++) {
    const a = yPts[i], b = yPts[i + 1];
    const dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz) || 1;
    const nx = (-dz / len) * halfW, nz = (dx / len) * halfW;
    const n = Math.max(1, Math.ceil(len / 1.0));
    for (let k = 0; k < n; k++) {
      const t0 = k / n, t1 = (k + 1) / n;
      const p0: Vec2 = [a[0] + dx * t0, a[1] + dz * t0];
      const p1: Vec2 = [a[0] + dx * t1, a[1] + dz * t1];
      const v = (x: number, z: number) => [x, siteY(x, z) + ASPHALT + 0.012, z];
      const a0 = v(p0[0] + nx, p0[1] + nz), b0 = v(p0[0] - nx, p0[1] - nz);
      const a1 = v(p1[0] + nx, p1[1] + nz), b1 = v(p1[0] - nx, p1[1] - nz);
      yPos.push(...a0, ...a1, ...b1, ...a0, ...b1, ...b0);
    }
  }
  if (yPos.length) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(yPos, 3));
    g.computeVertexNormals();
    const yellowMesh = new THREE.Mesh(g, yellowMat);
    yellowMesh.name = "dali-seaward-yellow-line";
    yellowMesh.receiveShadow = true;
    root.add(yellowMesh);
  }

  const signMat = new THREE.MeshStandardMaterial({ map: noParkingTexture(), transparent: true, roughness: 0.45, side: THREE.DoubleSide });
  for (const s of sea.noParkingSigns) {
    const [sx, sz] = s.at as Vec2;
    const [nx, nz] = s.normal as Vec2;
    const disc = new THREE.Mesh(new THREE.CircleGeometry(s.radius, 20), signMat);
    disc.name = s.id;
    disc.position.set(sx, siteY(sx, sz) + ASPHALT + s.heightAboveAsphalt, sz);
    disc.rotation.y = Math.atan2(nx, nz);
    root.add(disc);
  }

  const [lx, lz] = sea.seawardLamp.at as Vec2;
  const lamp = buildSeawardLamp(sea.seawardLamp.height);
  lamp.name = "dali-seaward-lamp";
  lamp.position.set(lx, siteY(lx, lz) + 0.15, lz);
  lamp.rotation.y = (sea.seawardLamp.yawDeg * Math.PI) / 180;
  root.add(lamp);

  const gs = sea.gateShrub;
  const [gx, gz] = gs.at as Vec2;
  const shrubMat = new THREE.MeshStandardMaterial({ color: "#4d6145", roughness: 0.96 });
  const shrub = new THREE.Mesh(new THREE.SphereGeometry(0.5, 10, 8), shrubMat);
  shrub.name = "dali-coastal-gate-shrub";
  shrub.scale.set(gs.width, gs.height * 1.4, gs.depth);
  shrub.position.set(gx, siteY(gx, gz) + ASPHALT + gs.height * 0.35, gz);
  shrub.rotation.y = (gs.yawDeg * Math.PI) / 180;
  shrub.castShadow = shrub.receiveShadow = true;
  root.add(shrub);

  const [px, pz] = sea.coastalPalm.at as Vec2;
  addPlant("palm", px, siteY(px, pz) + 0.25, pz, sea.coastalPalm.scale);

  // Emit sprites inside `root` (noDrape = true) so drapeScene does not lift them twice.
  root.userData.decorationClearance = scene.userData.decorationClearance;
  for (const [kind, places] of Object.entries(sprites)) {
    addSprites(root as unknown as THREE.Scene, kind as SpriteKind, places!);
  }

  scene.add(root);
}
