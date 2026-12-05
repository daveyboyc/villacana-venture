import * as THREE from "three";
import data from "../data/dali_coastal_patios.json";
import sills from "../data/door_sills.json";
import { barrierRings } from "./boundaries";
import { clippedHedge, looseShrub, roundClippedTree, wallClimber } from "./clipped-plants";
import { pointInRing } from "./geom";
import { photoTexture, plasterMaterial, surfaceTexture } from "./materials";
import { addSprites } from "./sprites";
import { refine, siteY } from "./terrain";
import type { Boundary, Vec2 } from "./types";

/**
 * Seaward Pintor Dalí & coastal gate front gardens, terraced patios, low white kerbs,
 * and enclosing white patio/garden walls wrapping the west, south-west and south (seaward)
 * faces of 6263501UF1366S_part1 (data/dali_coastal_patios.json).
 *
 * - Structure (`addDaliCoastalPatios`, visible in Layout & Show details): terrain-following
 *   patio slabs (terracotta on west/SW, bright pale cream tiles on seaward south), front
 *   garden lawn/soil beds, low white parking/border kerbs, and enclosing white plaster walls
 *   (including the tall white west garden end wall to the paseo sandstone wall end).
 * - Collision (`daliCoastalPatioRings`): solid rings for all tall/enclosing patio walls.
 * - Suppression (`inDaliCoastalPatios`): suppresses generic auto-generated garden walls/gates.
 */

type PatioSpec = (typeof data.patios)[number];
type GardenSpec = (typeof data.gardens)[number];
type WallSpec = (typeof data.walls)[number] & { coping?: boolean; topY?: number };
type KerbSpec = (typeof data.kerbs)[number];

const WEST_COS = Math.cos(-data.westRowYaw);
const WEST_SIN = Math.sin(-data.westRowYaw);
const SOUTH_COS = Math.cos(-data.southRowYaw);
const SOUTH_SIN = Math.sin(-data.southRowYaw);

const SUPPRESSION_RINGS: Vec2[][] = [
  ...(data.patios as PatioSpec[]).map((p) => p.ring as Vec2[]),
  ...(data.gardens as GardenSpec[]).map((g) => g.ring as Vec2[]),
];

export function inDaliCoastalPatios(x: number, z: number): boolean {
  if (x < -133 || x > -86 || z < 191 || z > 233) return false;
  return SUPPRESSION_RINGS.some((ring) => pointInRing(x, z, ring));
}

export function daliCoastalPatioRings(): Vec2[][] {
  return barrierRings(
    (data.walls as WallSpec[])
      .filter((w) => w.solid)
      .map((w) => ({
        id: w.id,
        name: w.name,
        points: w.points as Vec2[],
        height: w.height,
        thickness: w.thickness,
        solid: true,
        trust: w.trust,
      })) as Boundary[],
  );
}

/** Pale cream/limestone square tile canvas texture for seaward front patios S1–S4 (IMG_2298, Esri aerial). */
function creamPatioTileTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  g.fillStyle = "#d5cec0";
  g.fillRect(0, 0, 256, 256);
  const unit = 64;
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      const n = ((row * 7 + col * 13) % 5) * 3;
      g.fillStyle = `rgb(${238 - n},${233 - n},${222 - n})`;
      g.fillRect(col * unit + 2, row * unit + 2, unit - 4, unit - 4);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}

/** Refined terrain-following surface polygon aligned to row UVs. */
function groundPolygon(
  ring: Vec2[],
  yLift: number,
  material: THREE.Material,
  name: string,
  uvScale: number,
  cosR: number,
  sinR: number,
): THREE.Mesh {
  const shape = new THREE.Shape(ring.map(([x, z]) => new THREE.Vector2(x, -z)));
  const raw = new THREE.ShapeGeometry(shape).rotateX(-Math.PI / 2);
  raw.translate(0, yLift, 0);
  const geometry = refine(raw, siteY, new THREE.Matrix4());
  if (geometry !== raw) raw.dispose();
  const pos = geometry.getAttribute("position");
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    uv[i * 2] = (x * cosR - z * sinR) / uvScale;
    uv[i * 2 + 1] = (x * sinR + z * cosR) / uvScale;
  }
  geometry.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  geometry.computeVertexNormals();
  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = name;
  mesh.receiveShadow = true;
  mesh.userData.noDrape = true;
  mesh.userData.structural = true;
  return mesh;
}

function wallSegment(
  a: Vec2,
  b: Vec2,
  height: number,
  thickness: number,
  material: THREE.Material,
  name: string,
  coping = false,
  fixedTopY?: number,
): THREE.Group {
  const g = new THREE.Group();
  const dx = b[0] - a[0], dz = b[1] - a[1];
  const len = Math.hypot(dx, dz);
  if (len < 0.02) return g;
  const yaw = -Math.atan2(dz, dx);
  const mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2;
  // Use explicit level topY when specified so walls across terrain fades stay cleanly level (no spikes or stair-steps).
  const topY = fixedTopY ?? (siteY(mx, mz) + 0.24 + height);
  const lowBase = Math.min(siteY(...a), siteY(...b)) - 0.14;
  const totalH = topY - lowBase;

  const body = new THREE.Mesh(new THREE.BoxGeometry(len, totalH, thickness), material);
  body.position.set(mx, lowBase + totalH / 2, mz);
  body.rotation.y = yaw;
  body.castShadow = body.receiveShadow = true;
  body.name = name;
  g.add(body);

  if (coping) {
    const cap = new THREE.Mesh(
      new THREE.BoxGeometry(len + 0.06, 0.07, thickness + 0.08),
      material,
    );
    cap.position.set(mx, topY + 0.035, mz);
    cap.rotation.y = yaw;
    cap.castShadow = cap.receiveShadow = true;
    cap.name = `${name}-coping`;
    g.add(cap);
  }
  return g;
}

/** Structural patios, front garden beds, low white kerbs, and enclosing walls (Layout & Show details). */
export function addDaliCoastalPatios(scene: THREE.Scene): void {
  const root = new THREE.Group();
  root.name = data.id;
  root.userData.noDrape = true;
  root.userData.structural = true;

  const white = plasterMaterial("#fbfaf3");
  const terraMat = new THREE.MeshStandardMaterial({
    color: "#ffffff",
    map: photoTexture("terracotta"),
    roughness: 0.92,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });
  const creamMat = new THREE.MeshStandardMaterial({
    color: "#ffffff",
    map: creamPatioTileTexture(),
    roughness: 0.88,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });
  const lawnMat = new THREE.MeshStandardMaterial({
    color: "#698251",
    map: surfaceTexture("turf"),
    roughness: 0.98,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  const soilMat = new THREE.MeshStandardMaterial({
    color: "#5b4a3a",
    roughness: 0.98,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });

  // 1. Front garden beds & seaward green lawn (seaward lawn at +0.035 sits cleanly below the +0.06 m paseo coping).
  // photoTexture("terracotta") and surfaceTexture("turf") already carry their metre repeat, so pass uvScale = 1.0.
  for (const g of data.gardens as GardenSpec[]) {
    const isLawn = g.surface === "lawn";
    const lift = g.id === "dali-south-seaward-lawn" ? 0.035 : 0.295;
    root.add(
      groundPolygon(
        g.ring as Vec2[],
        lift,
        isLawn ? lawnMat : soilMat,
        g.id,
        1.0,
        WEST_COS,
        WEST_SIN,
      ),
    );
  }

  // 2. Front patio floor slabs (west/SW terracotta uvScale = 1.0; south seaward pale cream tile uvScale = 1.8).
  for (const p of data.patios as PatioSpec[]) {
    const isSouth = p.side === "south";
    const lift = isSouth ? 0.1 : 0.31;
    root.add(
      groundPolygon(
        p.ring as Vec2[],
        lift,
        p.surface === "cream-tile" ? creamMat : terraMat,
        p.id,
        p.surface === "cream-tile" ? 1.8 : 1.0,
        isSouth ? SOUTH_COS : WEST_COS,
        isSouth ? SOUTH_SIN : WEST_SIN,
      ),
    );
  }

  // 3. Enclosing white garden & patio walls (including tall white west garden end wall to paseo).
  for (const w of data.walls as WallSpec[]) {
    const pts = w.points as Vec2[];
    for (let i = 0; i < pts.length - 1; i++) {
      root.add(
        wallSegment(
          pts[i],
          pts[i + 1],
          w.height,
          w.thickness,
          white,
          w.id,
          Boolean(w.coping),
          w.topY,
        ),
      );
    }
  }

  // 4. Low white kerbs edging the parking-bay backs, tunnel south garden and SW planted border.
  for (const k of data.kerbs as KerbSpec[]) {
    const pts = k.points as Vec2[];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz);
      if (len < 0.02) continue;
      const mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2;
      const base = Math.min(siteY(...a), siteY(...b)) + 0.26;
      const top = Math.max(siteY(...a), siteY(...b)) + 0.28 + k.height;
      const kerbMesh = new THREE.Mesh(
        new THREE.BoxGeometry(len, top - base, k.width),
        white,
      );
      kerbMesh.position.set(mx, base + (top - base) / 2, mz);
      kerbMesh.rotation.y = -Math.atan2(dz, dx);
      kerbMesh.castShadow = kerbMesh.receiveShadow = true;
      kerbMesh.name = k.id;
      root.add(kerbMesh);
    }
  }

  scene.add(root);
}

// ---- Stage 5: Show-details helpers for tunnel archway, front gardens & patios ----

function stripedAwningTexture(stripeA: string, stripeB: string): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256; c.height = 64;
  const g = c.getContext("2d")!;
  for (let i = 0; i < 16; i++) {
    g.fillStyle = i % 2 === 0 ? stripeA : stripeB;
    g.fillRect(i * 16, 0, 16, 64);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}

function buildPatioTableSet(withParasol = false): THREE.Group {
  const g = new THREE.Group();
  const frame = new THREE.MeshStandardMaterial({ color: "#3b3e40", roughness: 0.65, metalness: 0.25 });
  const topMat = new THREE.MeshStandardMaterial({ color: "#ebe6dc", roughness: 0.55 });
  const cushMat = new THREE.MeshStandardMaterial({ color: "#f5f2e9", roughness: 0.85 });

  const top = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.54, 0.04, 16), topMat);
  top.position.y = 0.74;
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.72, 8), frame);
  stem.position.y = 0.36;
  const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.03, 12), frame);
  foot.position.y = 0.015;
  g.add(top, stem, foot);

  for (const ang of [0, Math.PI / 2, Math.PI, -Math.PI / 2]) {
    const ch = new THREE.Group();
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.045, 0.42), frame);
    seat.position.y = 0.44;
    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.04, 0.38), cushMat);
    pad.position.y = 0.48;
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.40, 0.04), frame);
    back.position.set(0, 0.66, -0.19);
    ch.add(seat, pad, back);
    for (const sx of [-0.18, 0.18]) for (const sz of [-0.18, 0.18]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.44, 6), frame);
      leg.position.set(sx, 0.22, sz);
      ch.add(leg);
    }
    ch.position.set(Math.sin(ang) * 0.82, 0, Math.cos(ang) * 0.82);
    ch.rotation.y = ang + Math.PI;
    g.add(ch);
  }

  if (withParasol) {
    const poleMat = new THREE.MeshStandardMaterial({ color: "#dedad0", roughness: 0.55 });
    const canopyMat = new THREE.MeshStandardMaterial({ color: "#f6f3ea", roughness: 0.88, side: THREE.DoubleSide });
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.028, 2.35, 10), poleMat);
    pole.position.y = 1.18;
    const canopy = new THREE.Mesh(new THREE.ConeGeometry(1.38, 0.42, 8, 1, true), canopyMat);
    canopy.position.y = 2.26;
    g.add(pole, canopy);
  }

  g.traverse((o) => {
    const m = o as THREE.Mesh;
    if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; }
  });
  return g;
}

function buildTerracottaPot(radius = 0.22, height = 0.38, flowerColour?: string, seed = 1): THREE.Group {
  const g = new THREE.Group();
  const clay = new THREE.MeshStandardMaterial({ color: "#b66544", roughness: 0.85 });
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius * 0.72, height, 12), clay);
  pot.position.y = height / 2;
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(radius * 1.08, radius * 1.02, 0.055, 12), clay);
  rim.position.y = height - 0.02;
  pot.castShadow = pot.receiveShadow = rim.castShadow = true;
  g.add(pot, rim);
  const bush = looseShrub({
    width: radius * 2.2,
    depth: radius * 2.2,
    height: height * 1.15,
    seed,
    leaf: "small",
    leafSize: [0.05, 0.035],
    greens: ["#2f5c28", "#3e6f32", "#4e803e"],
    stems: 3,
    ...(flowerColour ? { flowers: { count: 16, colour: flowerColour, size: 0.045 } } : {}),
  });
  bush.position.y = height - 0.03;
  g.add(bush);
  return g;
}

function buildWallLantern(): THREE.Group {
  const g = new THREE.Group();
  const iron = new THREE.MeshStandardMaterial({ color: "#1d2023", roughness: 0.52, metalness: 0.45 });
  const glass = new THREE.MeshStandardMaterial({ color: "#fff1c6", emissive: "#e8b44c", emissiveIntensity: 0.35, roughness: 0.35 });
  const plate = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.20, 0.025), iron);
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.20), iron);
  arm.position.set(0, 0.02, 0.10);
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.075, 0.28, 6), glass);
  body.position.set(0, 0.16, 0.18);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.12, 6), iron);
  cap.position.set(0, 0.35, 0.18);
  for (const m of [plate, arm, body, cap]) { m.castShadow = true; g.add(m); }
  return g;
}

/**
 * Show-details pass for the Dalí coastal gate front gardens, patios and Calle de Jorge archway mouth
 * (IMG_2283, IMG_2294, IMG_2295, IMG_2296, IMG_2298, IMG_2299, IMG_2984, IMG_2989, Apple Maps).
 */
export function addDaliCoastalPatioDetails(scene: THREE.Scene): void {
  if (scene.userData.layoutOnly) return;

  const root = new THREE.Group();
  root.name = `${data.id}-details`;
  root.userData.noDrape = true;

  const arch = sills.approach.arch as Vec2;
  const out = sills.approach.outward as Vec2;
  const right: Vec2 = [out[1], -out[0]];
  const ap = (t: number, q: number): Vec2 => [arch[0] + out[0] * t + right[0] * q, arch[1] + out[1] * t + right[1] * q];
  const archYaw = Math.atan2(out[0], out[1]);

  // South face basis of 6263501UF1366S_part1: v[36]=(-110.83, 223.05) -> v[35]=(-90.61, 210.91)
  const s0: Vec2 = [-110.83, 223.05], s1: Vec2 = [-90.61, 210.91];
  const sLen = Math.hypot(s1[0] - s0[0], s1[1] - s0[1]);
  const su: Vec2 = [(s1[0] - s0[0]) / sLen, (s1[1] - s0[1]) / sLen];
  const sn: Vec2 = [-su[1], su[0]];
  const sp = (s: number, d: number): Vec2 => [s0[0] + su[0] * s + sn[0] * d, s0[1] + su[1] * s + sn[1] * d];
  const southYaw = Math.atan2(sn[0], sn[1]);

  // 1. Calle de Jorge archway mouth facade details (IMG_2283, IMG_2294, IMG_2295).
  {
    const archBaseY = siteY(...arch) + 0.28;
    const archGroup = new THREE.Group();
    archGroup.name = "dali-south-arch-facade-details";
    archGroup.position.set(arch[0], archBaseY, arch[1]);
    archGroup.rotation.y = archYaw;

    const white = plasterMaterial("#fbfaf3");
    const shutterWood = new THREE.MeshStandardMaterial({ color: "#4d3528", roughness: 0.78 });
    const shutterSlat = new THREE.MeshStandardMaterial({ color: "#3b271d", roughness: 0.85 });
    const tileRoofMat = new THREE.MeshStandardMaterial({
      color: "#ffffff",
      map: photoTexture("roof-tiles"),
      normalMap: photoTexture("roof-tiles", true),
      normalScale: new THREE.Vector2(0.7, 0.7),
      roughness: 0.88,
    });

    // Moulded white cornice band and flanking pilasters above the archway.
    const cornice = new THREE.Mesh(new THREE.BoxGeometry(3.16, 0.14, 0.18), white);
    cornice.position.set(0, 2.92, 0.08);
    cornice.castShadow = cornice.receiveShadow = true;
    archGroup.add(cornice);

    // Wide dark-brown 6-panel louvred upper shuttered window (IMG_2283, IMG_2294, IMG_2295).
    const shutterFrame = new THREE.Mesh(new THREE.BoxGeometry(2.68, 1.32, 0.10), shutterWood);
    shutterFrame.position.set(0, 3.72, 0.04);
    shutterFrame.castShadow = true;
    archGroup.add(shutterFrame);
    for (let k = -2.5; k <= 2.5; k += 1) {
      const divider = new THREE.Mesh(new THREE.BoxGeometry(0.03, 1.28, 0.12), shutterSlat);
      divider.position.set(k * 0.43, 3.72, 0.05);
      archGroup.add(divider);
    }

    // Sloped terracotta barrel-tile roof eaves canopy directly over the upper shutters (IMG_2283, IMG_2295).
    const eaves = new THREE.Mesh(new THREE.BoxGeometry(3.12, 0.14, 0.72), tileRoofMat);
    eaves.position.set(0, 4.78, 0.28);
    eaves.rotation.x = 0.34;
    eaves.castShadow = eaves.receiveShadow = true;
    archGroup.add(eaves);

    // Pair of black coach wall lanterns flanking the arch piers (IMG_2283, IMG_2294, IMG_2295).
    for (const side of [-1, 1]) {
      const lantern = buildWallLantern();
      lantern.position.set(side * 1.24, 2.18, 0.04);
      archGroup.add(lantern);
    }

    // Lush green vine & flowering climber framing the white archway top & piers (IMG_2283, IMG_2294, IMG_2295).
    const archVine = wallClimber({
      length: 2.9,
      height: 1.15,
      depth: 0.22,
      seed: 2283,
      flowers: 24,
      flowerColour: "#d95b8b",
      sparse: true,
    });
    archVine.position.set(-1.45, 1.85, 0.10);
    archGroup.add(archVine);

    root.add(archGroup);
  }

  // 2. Tunnel-south front garden bed planting (IMG_2283, IMG_2294, IMG_2295):
  // boxy clipped green hedge against south arch pier, yellow accent shrub, pink hibiscus & sky-blue plumbago.
  {
    const pierHedgePos = ap(1.45, 1.65);
    const pierHedge = clippedHedge({
      length: 1.05,
      depth: 0.75,
      height: 1.38,
      seed: 22941,
      clip: 3.5,
      density: 180,
      leaf: "glossy",
      leafSize: [0.08, 0.10],
      greens: ["#2a5122", "#39632c", "#477535"],
      inside: "#1b3316",
    });
    pierHedge.name = "dali-tunnel-south-pier-hedge";
    pierHedge.position.set(pierHedgePos[0], siteY(...pierHedgePos) + 0.28, pierHedgePos[1]);
    pierHedge.rotation.y = archYaw;
    root.add(pierHedge);

    const gardenShrubs: { t: number; q: number; w: number; d: number; h: number; flower?: string; greens: string[]; seed: number }[] = [
      { t: 2.35, q: 1.78, w: 0.85, d: 0.75, h: 0.68, greens: ["#8c8c30", "#a6a238", "#6d782a"], seed: 22942 },
      { t: 3.45, q: 2.15, w: 1.45, d: 1.15, h: 1.35, flower: "#e68ab6", greens: ["#35622a", "#447335", "#2b5222"], seed: 22943 },
      { t: 4.65, q: 2.35, w: 1.55, d: 1.25, h: 0.95, flower: "#7393e0", greens: ["#38642d", "#487639", "#2e5425"], seed: 22944 },
      { t: 5.55, q: 2.95, w: 1.40, d: 1.15, h: 0.82, flower: "#6d8ce0", greens: ["#325d27", "#427034", "#284c20"], seed: 22945 },
      { t: 3.85, q: 3.35, w: 1.35, d: 1.05, h: 1.15, flower: "#e892bc", greens: ["#2f5925", "#3f6c32", "#25491d"], seed: 22946 },
    ];
    for (const s of gardenShrubs) {
      const p = ap(s.t, s.q);
      const bush = looseShrub({
        width: s.w,
        depth: s.d,
        height: s.h,
        seed: s.seed,
        leaf: "small",
        leafSize: [0.06, 0.045],
        greens: s.greens,
        stems: 5,
        ...(s.flower ? { flowers: { count: 34, colour: s.flower, size: 0.055 } } : {}),
      });
      bush.position.set(p[0], siteY(...p) + 0.28, p[1]);
      bush.rotation.y = archYaw;
      root.add(bush);
    }
  }

  // 3. Tunnel-north garden bed (W4) planting & overhanging tree (IMG_2283, IMG_2294, IMG_2984) + W1–W3 front hedges.
  {
    for (const [t, q, w, h, seed, flower] of [
      [2.1, -1.72, 1.05, 0.88, 29841, "#d96ea0"],
      [3.3, -1.78, 1.15, 0.96, 29842, undefined],
      [4.55, -1.82, 1.20, 1.02, 29843, undefined],
      [5.55, -1.75, 1.05, 0.82, 29844, undefined],
    ] as const) {
      const p = ap(t, q);
      const bush = looseShrub({
        width: w,
        depth: 0.85,
        height: h,
        seed,
        leaf: "glossy",
        leafSize: [0.07, 0.05],
        greens: ["#2f5925", "#3f6d31", "#4f7e3c"],
        stems: 5,
        ...(flower ? { flowers: { count: 18, colour: flower, size: 0.05 } } : {}),
      });
      bush.position.set(p[0], siteY(...p) + 0.28, p[1]);
      bush.rotation.y = archYaw;
      root.add(bush);
    }
    const treePos = ap(4.5, -2.55);
    const leftTree = roundClippedTree({ trunk: 1.55, crown: 1.15, crownHeight: 1.55, seed: 22839 });
    leftTree.name = "dali-tunnel-north-garden-tree";
    leftTree.position.set(treePos[0], siteY(...treePos) + 0.28, treePos[1]);
    root.add(leftTree);

    // Clipped front hedges behind parking bays along W1–W3 (Apple Maps top-down).
    for (const [q0, q1, seed] of [[-23.8, -18.5, 3101], [-17.7, -11.8, 3102], [-11.0, -7.0, 3103]] as const) {
      const qMid = (q0 + q1) / 2;
      const tHedge = 4.39 + (6.6 - 4.39) * ((qMid + 26.04) / 25.04) - 0.58;
      const a = ap(tHedge, q0), b = ap(tHedge, q1);
      const mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2;
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const hedge = clippedHedge({
        length: len,
        depth: 0.65,
        height: 1.05,
        seed,
        clip: 3.8,
        density: 160,
        leaf: "glossy",
        leafSize: [0.08, 0.10],
        greens: ["#2c5424", "#3b672d", "#4b7938"],
        inside: "#1d3718",
      });
      hedge.position.set(mx, siteY(mx, mz) + 0.28, mz);
      hedge.rotation.y = -Math.atan2(b[1] - a[1], b[0] - a[0]);
      root.add(hedge);
    }
  }

  // 4. SW corner curved planted border (bougainvillea over white patio wall, orange lantana, yellow flowers & clipped shrubs, IMG_2296, IMG_2989).
  {
    const swBorderPlants: { at: Vec2; w: number; d: number; h: number; flower?: string; seed: number }[] = [
      { at: [-116.85, 220.25], w: 1.25, d: 0.72, h: 0.75, flower: "#e66b28", seed: 29891 },
      { at: [-116.15, 222.05], w: 1.35, d: 0.75, h: 0.82, flower: "#e8c432", seed: 29892 },
      { at: [-115.25, 223.85], w: 1.25, d: 0.72, h: 0.72, flower: "#e56c26", seed: 29893 },
      { at: [-114.35, 225.55], w: 1.10, d: 0.68, h: 0.85, seed: 29894 },
    ];
    for (const bp of swBorderPlants) {
      const bush = looseShrub({
        width: bp.w,
        depth: bp.d,
        height: bp.h,
        seed: bp.seed,
        leaf: "small",
        leafSize: [0.055, 0.04],
        greens: ["#315b26", "#427034", "#274a1f"],
        stems: 5,
        ...(bp.flower ? { flowers: { count: 32, colour: bp.flower, size: 0.05 } } : {}),
      });
      bush.position.set(bp.at[0], siteY(...bp.at) + 0.28, bp.at[1]);
      bush.rotation.y = -0.52;
      root.add(bush);
    }
    // Lush magenta bougainvillea cascading over the SW white patio wall (IMG_2296, IMG_2989).
    const swBoug = wallClimber({
      length: 3.4,
      height: 1.95,
      depth: 0.32,
      seed: 22961,
      flowers: 64,
      flowerColour: "#c92b7e",
      sparse: false,
    });
    const swBougHolder = new THREE.Group();
    swBougHolder.name = "dali-sw-patio-bougainvillea";
    swBoug.position.set(-1.7, 0.25, 0.16);
    swBougHolder.add(swBoug);
    swBougHolder.position.set(-115.65, siteY(-115.65, 221.65) + 0.25, 221.65);
    swBougHolder.rotation.y = Math.atan2(-0.88, 0.47);
    root.add(swBougHolder);
  }

  // 5. West & SW patio furniture + prominent white parasol in W4 (Apple Maps top-down).
  {
    const furnitureSpots: { at: Vec2; parasol: boolean; yaw: number }[] = [
      { at: ap(2.1, -21.2), parasol: false, yaw: archYaw },
      { at: ap(2.2, -14.7), parasol: false, yaw: archYaw },
      { at: ap(2.1, -9.0), parasol: false, yaw: archYaw },
      { at: ap(2.5, -4.0), parasol: true, yaw: archYaw },
      { at: [-114.2, 221.2], parasol: false, yaw: archYaw + 0.3 },
    ];
    for (const fs of furnitureSpots) {
      const set = buildPatioTableSet(fs.parasol);
      set.position.set(fs.at[0], siteY(...fs.at) + 0.31, fs.at[1]);
      set.rotation.y = fs.yaw;
      root.add(set);
    }
  }

  // 6. South (seaward) patios S1–S4 details (IMG_2298, IMG_2299, Apple Maps):
  // yellow-and-white striped awnings on bays 1 & 3, magenta bougainvillea on dividers, banana/strelitzia clump below Palm #1, and patio tables & pots.
  {
    const awningMat = new THREE.MeshStandardMaterial({
      map: stripedAwningTexture("#e8c84a", "#faf8f0"),
      roughness: 0.85,
      side: THREE.DoubleSide,
    });
    for (const [sMid, spanW, id] of [[2.95, 4.4, "dali-south-awning-1"], [14.65, 4.4, "dali-south-awning-3"]] as const) {
      const p = sp(sMid, 0.08);
      const aw = new THREE.Group();
      aw.name = id;
      const slope = new THREE.Mesh(new THREE.BoxGeometry(spanW, 0.04, 1.55), awningMat);
      slope.position.set(0, 2.52, 0.78);
      slope.rotation.x = 0.22;
      const valance = new THREE.Mesh(new THREE.BoxGeometry(spanW, 0.20, 0.03), awningMat);
      valance.position.set(0, 2.26, 1.52);
      slope.castShadow = valance.castShadow = true;
      aw.add(slope, valance);
      aw.position.set(p[0], siteY(...p) + 0.1, p[1]);
      aw.rotation.y = southYaw;
      root.add(aw);
    }

    // Magenta bougainvillea climbers on the south facade piers between bays 1/2, 2/3, 3/4 (IMG_2298).
    for (const [sPos, seed] of [[5.85, 22981], [11.65, 22982], [17.65, 22983]] as const) {
      const p = sp(sPos, 0.14);
      const climber = wallClimber({
        length: 1.5,
        height: 2.2,
        depth: 0.24,
        seed,
        flowers: 42,
        flowerColour: "#c82d7d",
        sparse: true,
      });
      const holder = new THREE.Group();
      climber.position.set(-0.75, 0.25, 0);
      holder.add(climber);
      holder.position.set(p[0], siteY(...p) + 0.1, p[1]);
      holder.rotation.y = southYaw;
      root.add(holder);
    }

    // Patio dining/seating sets & terracotta pots inside S1–S4.
    for (const [idx, sMid] of [2.95, 8.75, 14.65, 20.55].entries()) {
      const tp = sp(sMid, 1.65);
      const set = buildPatioTableSet(false);
      set.position.set(tp[0], siteY(...tp) + 0.10, tp[1]);
      set.rotation.y = southYaw;
      root.add(set);

      const pp = sp(sMid - 1.7, 2.45);
      const pot = buildTerracottaPot(0.22, 0.36, idx % 2 === 0 ? "#d93b5a" : "#e8a832", 22985 + idx);
      pot.position.set(pp[0], siteY(...pp) + 0.10, pp[1]);
      root.add(pot);
    }

    // Broad-leaved bird-of-paradise / banana clump at the west end of bay 1 right below Palm #1 (IMG_2298, IMG_2989).
    root.userData.decorationClearance = scene.userData.decorationClearance;
    addSprites(root as unknown as THREE.Scene, "banana", [
      { x: -111.4, y: siteY(-111.4, 224.9) + 0.04, z: 224.9, scale: 0.92 },
    ]);
  }

  scene.add(root);
}

