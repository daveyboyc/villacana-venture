import * as THREE from "three";
import data from "../data/dali_car_park_details.json";
import layout from "../data/dali_cervantes.json";
import threshold from "../data/dali_cervantes_threshold.json";
import { carParkCar, type CarStyle } from "./car-park-cars";
import { clippedHedge, looseShrub, wallClimber } from "./clipped-plants";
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

export function buildSeawardLamp(height: number): THREE.Group {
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

  addDaliCars(root);

  // 2. West eucalyptus & Mediterranean tree screen outside the chain-link fence.
  const sprites: Partial<Record<SpriteKind, SpritePlacement[]>> = {};
  const addPlant = (kind: SpriteKind, x: number, y: number, z: number, scale: number, clearance?: number) => {
    (sprites[kind] ??= []).push(clearance !== undefined ? { x, y, z, scale, clearance } : { x, y, z, scale });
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

  // 4. Eva/Dalí corner lantern already stands on eva-west-lawn-island via src/eva-lane.ts (IMG_2552);
  // keep the twin-camera CCTV post disabled here so we do not stack two poles 1.2 m apart at the corner.
  void buildCctvPost;

  // 5. Seaward turning area: yellow no-parking lines, south bay line, no-parking signs, modern lamp, gate shrub, bollard, pier plaque, wheelie bin, reeds & both tall palms.
  type SeawardEndExt = typeof data.seawardEnd & {
    yellowLineWest?: number[][];
    southBayMark?: number[][];
    apronBollard?: { at: number[]; height: number };
    gatePierPlaque?: { at: number[]; normal: number[] };
    wheelieBin?: { at: number[]; yawDeg: number };
    westReeds?: { at: number[]; width: number; depth: number; height: number; yawDeg: number; seed: number }[];
    coastalPalms?: { id: string; at: number[]; scale: number }[];
  };
  const sea = data.seawardEnd as SeawardEndExt;
  const paintRibbon = (lines: Vec2[][], color: string, halfW: number, lift: number, name: string) => {
    const pos: number[] = [];
    for (const pts of lines) {
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i + 1];
        const dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz) || 1;
        const nx = (-dz / len) * halfW, nz = (dx / len) * halfW;
        const n = Math.max(1, Math.ceil(len / 0.5));
        for (let k = 0; k < n; k++) {
          const t0 = k / n, t1 = (k + 1) / n;
          const p0: Vec2 = [a[0] + dx * t0, a[1] + dz * t0];
          const p1: Vec2 = [a[0] + dx * t1, a[1] + dz * t1];
          const v = (x: number, z: number) => [x, siteY(x, z) + ASPHALT + lift, z];
          const a0 = v(p0[0] + nx, p0[1] + nz), b0 = v(p0[0] - nx, p0[1] - nz);
          const a1 = v(p1[0] + nx, p1[1] + nz), b1 = v(p1[0] - nx, p1[1] - nz);
          pos.push(...a0, ...a1, ...b1, ...a0, ...b1, ...b0);
        }
      }
    }
    if (!pos.length) return;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.computeVertexNormals();
    const mat = new THREE.MeshStandardMaterial({
      color,
      roughness: 0.85,
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -3,
      polygonOffsetUnits: -3,
    });
    const m = new THREE.Mesh(g, mat);
    m.name = name;
    m.receiveShadow = true;
    root.add(m);
  };
  paintRibbon(
    [sea.yellowLine as Vec2[], ...(sea.yellowLineWest ? [sea.yellowLineWest as Vec2[]] : [])],
    "#d8b42a",
    0.06,
    0.018,
    "dali-seaward-yellow-line",
  );
  if (sea.southBayMark?.length) {
    paintRibbon([sea.southBayMark as Vec2[]], "#ecebe4", 0.055, 0.016, "dali-seaward-south-bay-mark");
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
  lamp.position.set(lx, siteY(lx, lz) + 0.08, lz);
  lamp.rotation.y = (sea.seawardLamp.yawDeg * Math.PI) / 180;
  root.add(lamp);

  const gs = sea.gateShrub;
  const [gx, gz] = gs.at as Vec2;
  const shrub = looseShrub({
    width: gs.width,
    depth: gs.depth,
    height: gs.height,
    seed: 2284,
    leaf: "small",
    leafSize: [0.05, 0.025],
    greens: ["#5a6b52", "#6d7d63", "#495942"],
    stems: 5,
    flowers: { count: 28, colour: "#8c74a8", size: 0.045 },
  });
  shrub.name = "dali-coastal-gate-shrub";
  shrub.position.set(gx, siteY(gx, gz) + ASPHALT + 0.08, gz);
  shrub.rotation.y = (gs.yawDeg * Math.PI) / 180;
  root.add(shrub);

  if (sea.apronBollard) {
    const [bx, bz] = sea.apronBollard.at as Vec2;
    const bh = sea.apronBollard.height;
    const bollard = new THREE.Group();
    bollard.name = "dali-coastal-apron-bollard";
    const postWhite = new THREE.MeshStandardMaterial({ color: "#f3f1ea", roughness: 0.5 });
    const bandRed = new THREE.MeshStandardMaterial({ color: "#c42b2b", roughness: 0.5 });
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, bh, 12), postWhite);
    shaft.position.y = bh / 2;
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.047, 0.047, bh * 0.28, 12), bandRed);
    band.position.y = bh * 0.78;
    for (const m of [shaft, band]) { m.castShadow = m.receiveShadow = true; bollard.add(m); }
    bollard.position.set(bx, siteY(bx, bz) + ASPHALT, bz);
    root.add(bollard);
  }

  if (sea.gatePierPlaque) {
    const [px2, pz2] = sea.gatePierPlaque.at as Vec2;
    const [nx, nz] = sea.gatePierPlaque.normal as Vec2;
    const plaqueGroup = new THREE.Group();
    plaqueGroup.name = "dali-coastal-gate-pier-plaque";
    const notice = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.14, 0.015),
      new THREE.MeshStandardMaterial({ color: "#222528", roughness: 0.55 }),
    );
    notice.position.set(0, 1.48, 0.01);
    const intercom = new THREE.Mesh(
      new THREE.BoxGeometry(0.09, 0.14, 0.03),
      new THREE.MeshStandardMaterial({ color: "#e8e7e2", roughness: 0.45 }),
    );
    intercom.position.set(0.06, 1.24, 0.015);
    plaqueGroup.add(notice, intercom);
    plaqueGroup.position.set(px2, siteY(px2, pz2) + ASPHALT, pz2);
    plaqueGroup.rotation.y = Math.atan2(nx, nz);
    root.add(plaqueGroup);
  }

  if (sea.wheelieBin) {
    const [wx, wz] = sea.wheelieBin.at as Vec2;
    const binG = new THREE.Group();
    binG.name = "dali-coastal-wheelie-bin";
    const bodyMat = new THREE.MeshStandardMaterial({ color: "#4d5256", roughness: 0.72 });
    const lidMat = new THREE.MeshStandardMaterial({ color: "#3b3f42", roughness: 0.65 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.92, 0.64), bodyMat);
    body.position.y = 0.50;
    const lid = new THREE.Mesh(new THREE.BoxGeometry(0.60, 0.08, 0.68), lidMat);
    lid.position.y = 1.00;
    for (const m of [body, lid]) { m.castShadow = m.receiveShadow = true; binG.add(m); }
    binG.position.set(wx, siteY(wx, wz) + 0.06, wz);
    binG.rotation.y = (sea.wheelieBin.yawDeg * Math.PI) / 180;
    root.add(binG);
  }

  for (const r of sea.westReeds ?? []) {
    const [rx, rz] = r.at as Vec2;
    const reed = looseShrub({
      width: r.width,
      depth: r.depth,
      height: r.height,
      seed: r.seed,
      leaf: "small",
      leafSize: [0.06, 0.24],
      greens: ["#49593a", "#5d6c48", "#747e54"],
      stems: 9,
      flowers: { count: 24, colour: "#c6b99c", size: 0.14 },
    });
    reed.name = `dali-coastal-west-reeds-${r.seed}`;
    reed.position.set(rx, siteY(rx, rz) + 0.1, rz);
    reed.rotation.y = (r.yawDeg * Math.PI) / 180;
    root.add(reed);
  }

  // Both tall Canary Island date palms flanking the seaward facade of 6263501UF1366S_part1 (IMG_2281, IMG_2296, IMG_2298, IMG_2299, IMG_2989).
  // Use trunk clearance (0.3 m) per photographed overhanging-canopy rule so the east palm near the paseo is not filtered out.
  const palmSpecs = sea.coastalPalms?.length ? sea.coastalPalms : [{ id: "dali-coastal-palm-west", ...sea.coastalPalm }];
  for (const palmSpec of palmSpecs) {
    const [px, pz] = palmSpec.at as Vec2;
    addPlant("palm", px, siteY(px, pz) + 0.05, pz, palmSpec.scale, 0.3);
  }

  // 6. Northern Dalí hedges, flowering borders, bougainvillea climbers, arched-gateway wall lanterns & apron dog-waste bin.
  const north = data.northDaliDetails;
  const surfaceAt = (x: number, z: number) => daliStripSurface(x, z) ?? (siteY(x, z) + ASPHALT + 0.12);
  for (const h of north.hedges) {
    const a = h.from as Vec2, b = h.to as Vec2;
    const mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2;
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const rotY = -Math.atan2(b[1] - a[1], b[0] - a[0]);
    if (h.kind === "low-border") {
      const count = Math.max(3, Math.round(len / 1.1));
      for (let k = 0; k < count; k++) {
        const t = (k + 0.5) / count;
        const bx = a[0] + (b[0] - a[0]) * t, bz = a[1] + (b[1] - a[1]) * t;
        const clump = looseShrub({
          width: Math.min(1.2, len / count + 0.18),
          depth: h.depth,
          height: h.height * (0.85 + ((k * 29) % 10) * 0.03),
          seed: h.seed + k * 23,
          leaf: "small",
          leafSize: [0.06, 0.04],
          greens: ["#2f5525", "#3f6a30", "#4f7c3a"],
          stems: 3,
          flowers: { count: 22, colour: h.flowerColour, size: 0.05 },
        });
        clump.name = `${h.id}-${k}`;
        clump.position.set(bx, surfaceAt(bx, bz) - 0.02, bz);
        clump.rotation.y = rotY;
        root.add(clump);
      }
    } else {
      const hedge = clippedHedge({
        length: len,
        depth: h.depth,
        height: h.height,
        seed: h.seed,
        clip: 4.0,
        density: 190,
        leaf: "glossy",
        leafSize: [0.09, 0.12],
        greens: ["#2c5223", "#3a652b", "#497635"],
        inside: "#1d3517",
        flowers: { count: Math.round(len * 18), colour: h.flowerColour, size: [0.075, 0.075] },
      });
      hedge.name = h.id;
      hedge.position.set(mx, surfaceAt(mx, mz) - 0.02, mz);
      hedge.rotation.y = rotY;
      root.add(hedge);
    }
  }
  for (const cl of north.climbers) {
    const [cx, cz] = cl.at as Vec2;
    const vine = wallClimber({
      length: cl.length,
      height: cl.height,
      depth: cl.depth,
      seed: cl.seed,
      flowers: 48,
      flowerColour: cl.flowerColour,
      sparse: true,
    });
    const holder = new THREE.Group();
    holder.name = cl.id;
    vine.position.set(-cl.length / 2, 0, 0);
    holder.add(vine);
    holder.position.set(cx, surfaceAt(cx, cz), cz);
    holder.rotation.y = Math.atan2(cl.face[0], cl.face[1]);
    root.add(holder);
  }
  const lanternIron = new THREE.MeshStandardMaterial({ color: "#202326", roughness: 0.55, metalness: 0.45 });
  const lanternGlow = new THREE.MeshStandardMaterial({ color: "#fff1c6", emissive: "#e8b44c", emissiveIntensity: 0.4, roughness: 0.4 });
  for (const gl of north.gatewayLanterns) {
    const [gx2, gz2] = gl.at as Vec2;
    const lamp2 = new THREE.Group();
    lamp2.name = gl.id;
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.16), lanternIron);
    arm.position.set(0, 0, 0.08);
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.068, 0.24, 6), lanternGlow);
    body.position.set(0, 0.12, 0.14);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.135, 0.11, 6), lanternIron);
    cap.position.set(0, 0.29, 0.14);
    lamp2.add(arm, body, cap);
    lamp2.position.set(gx2, surfaceAt(gx2, gz2) + gl.y, gz2);
    lamp2.rotation.y = Math.atan2(gl.face[0], gl.face[1]);
    root.add(lamp2);
  }
  {
    // White dog-waste bin & dark-green bag dispenser beside the Cervantes apron mailbox pier (IMG_2267, IMG_3089).
    const db = north.dogBin;
    const [dx2, dz2] = db.at as Vec2;
    const binGroup = new THREE.Group();
    binGroup.name = db.id;
    const binWhite = new THREE.MeshStandardMaterial({ color: "#f3f1eb", roughness: 0.5 });
    const binGreen = new THREE.MeshStandardMaterial({ color: "#254032", roughness: 0.65 });
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 1.12, 8), binGreen);
    post.position.y = 0.56;
    const bin = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.34, 0.18), binWhite);
    bin.position.set(0, 0.68, 0.08);
    const disp = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.12, 0.14), binGreen);
    disp.position.set(0, 1.0, 0.07);
    for (const m of [post, bin, disp]) { m.castShadow = m.receiveShadow = true; binGroup.add(m); }
    binGroup.position.set(dx2, surfaceAt(dx2, dz2), dz2);
    binGroup.rotation.y = Math.atan2(db.face[0], db.face[1]);
    root.add(binGroup);
  }

  // Emit sprites inside `root` (noDrape = true) so drapeScene does not lift them twice.
  root.userData.decorationClearance = scene.userData.decorationClearance;
  for (const [kind, places] of Object.entries(sprites)) {
    addSprites(root as unknown as THREE.Scene, kind as SpriteKind, places!);
  }

  scene.add(root);
}

/** Narrow to a paved row and let streamed regions await the Base cars before batching. */
export function addDaliCars(root: THREE.Group, ring?: number,
  surface = (x: number, z: number) => siteY(x, z) + ASPHALT, pending?: Promise<void>[]) {
  // 1. Parked cars at exact marked bay centres (Show details only).
  const byRing = buildDaliBaySlots();
  for (const spec of data.parkedCars.items) {
    if (ring !== undefined && spec.ring !== ring) continue;
    const slot = byRing.get(spec.ring)?.[spec.bay];
    if (!slot) continue;
    // Nose along +n (facing houses/lawn) unless reversed (backed in, nose along -n toward aisle).
    const dirX = spec.reversed ? -slot.nx : slot.nx;
    const dirZ = spec.reversed ? -slot.nz : slot.nz;
    const car = carParkCar({
      style: spec.style as CarStyle,
      color: spec.color,
      name: `dali-car-r${spec.ring}-b${spec.bay}`,
    }, pending);
    car.position.set(slot.cx, surface(slot.cx, slot.cz), slot.cz);
    car.rotation.y = Math.atan2(-dirZ, dirX);
    root.add(car);
  }
}
