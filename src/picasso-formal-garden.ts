import * as THREE from "three";
import data from "../data/picasso_formal_garden.json";
import { seeded } from "./clipped-plants";
import { pointInRing } from "./geom";
import { plasterMaterial } from "./materials";
import { addSprites, type SpriteKind, type SpritePlacement } from "./sprites";
import { siteY } from "./terrain";
import type { Vec2 } from "./types";

/**
 * Formal parterre garden, fountain, VILLACANA directory sign + solar lamp, bench,
 * and lower-courtyard planting south-east of the Picasso car park (data/picasso_formal_garden.json).
 *
 * - addPicassoFormalGardenStructure: Layout + Show details (low white kerb, gravel bed, tiered fountain).
 * - addPicassoFormalGardenDetails: Show details only (clipped perimeter & parterre hedges, lantana,
 *   NW topiary drum, directory sign + solar lamp, bench, yucca, shade tree, Canary palm and 4 fan palms).
 */

const EXCLUSION_RING: Vec2[] = [
  [-46.5, 32.0],
  [-37.2, 26.5],
  [-33.2, 33.0],
  [-28.8, 35.8],
  [-27.2, 39.0],
  [-24.6, 45.3],
  [-19.0, 56.5],
  [-32.5, 64.0],
  [-45.3, 43.4],
  [-46.5, 41.0],
];

/** True inside the formal parterre + lower courtyard polygon (used to exclude generic cover.png scatter). */
export function inPicassoFormalGarden(x: number, z: number): boolean {
  return x >= -46.5 && x <= -19.0 && z >= 26.5 && z <= 64.0 && pointInRing(x, z, EXCLUSION_RING);
}

type ParterreFrame = {
  cx: number;
  cz: number;
  ux: number;
  uz: number;
  vx: number;
  vz: number;
  halfU: number;
  halfV: number;
};

/** Local orthonormal frame of the formal parterre: +u from NW to NE (~9.6 m), +v from NW to SW (~17.7 m). */
function parterreFrame(): ParterreFrame {
  const [nw, ne, se, sw] = data.parterre.corners as Vec2[];
  const cx = (nw[0] + ne[0] + se[0] + sw[0]) / 4;
  const cz = (nw[1] + ne[1] + se[1] + sw[1]) / 4;
  const uDx = ne[0] - nw[0], uDz = ne[1] - nw[1];
  const uLen = Math.hypot(uDx, uDz) || 1;
  const ux = uDx / uLen, uz = uDz / uLen;
  const vDx = sw[0] - nw[0], vDz = sw[1] - nw[1];
  const vLen = Math.hypot(vDx, vDz) || 1;
  const vx = vDx / vLen, vz = vDz / vLen;
  return { cx, cz, ux, uz, vx, vz, halfU: uLen / 2, halfV: vLen / 2 };
}

function toWorld(f: ParterreFrame, u: number, v: number): Vec2 {
  return [f.cx + f.ux * u + f.vx * v, f.cz + f.uz * u + f.vz * v];
}

/** Build a terrain-following strip (kerb or hedge core) along a polyline of world (x, z) points. */
function buildStripMesh(
  pts: Vec2[],
  width: number,
  height: number,
  footDepth: number,
  lift: number,
  material: THREE.Material,
  name: string,
  closed = false,
): THREE.Mesh {
  const sampled: Vec2[] = [];
  const segCount = closed ? pts.length : pts.length - 1;
  for (let i = 0; i < segCount; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const steps = Math.max(1, Math.ceil(len / 0.8));
    for (let s = 0; s < steps; s++) {
      sampled.push([a[0] + (b[0] - a[0]) * s / steps, a[1] + (b[1] - a[1]) * s / steps]);
    }
  }
  if (!closed) sampled.push(pts[pts.length - 1]);

  const n = sampled.length;
  const half = width / 2;
  const positions: number[] = [];
  const index: number[] = [];

  for (let i = 0; i < n; i++) {
    const prev = sampled[closed ? (i - 1 + n) % n : Math.max(0, i - 1)];
    const curr = sampled[i];
    const next = sampled[closed ? (i + 1) % n : Math.min(n - 1, i + 1)];
    let tx = next[0] - prev[0], tz = next[1] - prev[1];
    const tl = Math.hypot(tx, tz) || 1;
    tx /= tl; tz /= tl;
    const nx = tz * half, nz = -tx * half;
    const y = siteY(curr[0], curr[1]);
    const foot = y - footDepth;
    const top = y + lift + height;
    positions.push(
      curr[0] + nx, foot, curr[1] + nz,
      curr[0] + nx, top, curr[1] + nz,
      curr[0] - nx, top, curr[1] - nz,
      curr[0] - nx, foot, curr[1] - nz,
    );
  }

  const quad = (p: number, q: number, r: number, u: number) => index.push(p, q, r, p, r, u);
  const loopCount = closed ? n : n - 1;
  for (let i = 0; i < loopCount; i++) {
    const k = i * 4;
    const m = ((i + 1) % n) * 4;
    quad(k, m, m + 1, k + 1);
    quad(k + 1, m + 1, m + 2, k + 2);
    quad(k + 2, m + 2, m + 3, k + 3);
  }
  if (!closed) {
    const last = (n - 1) * 4;
    quad(0, 1, 2, 3);
    quad(last, last + 3, last + 2, last + 1);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = name;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/** Subdivided terrain-following gravel floor inside the parterre rectangle. */
function buildParterreFloor(f: ParterreFrame): THREE.Mesh {
  const segU = 10, segV = 18;
  const inset = data.parterre.kerb.width * 0.45;
  const hu = f.halfU - inset, hv = f.halfV - inset;
  const positions: number[] = [];
  const uvs: number[] = [];
  const index: number[] = [];

  for (let iv = 0; iv <= segV; iv++) {
    const fv = iv / segV;
    const v = -hv + fv * (hv * 2);
    for (let iu = 0; iu <= segU; iu++) {
      const fu = iu / segU;
      const u = -hu + fu * (hu * 2);
      const [wx, wz] = toWorld(f, u, v);
      positions.push(wx, siteY(wx, wz) + 0.04, wz);
      uvs.push(fu * 5, fv * 9);
    }
  }
  for (let iv = 0; iv < segV; iv++) {
    for (let iu = 0; iu < segU; iu++) {
      const a = iv * (segU + 1) + iu;
      const b = a + 1;
      const c = a + (segU + 1);
      const d = c + 1;
      index.push(a, c, b, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(index);
  geo.computeVertexNormals();

  const mat = new THREE.MeshStandardMaterial({
    color: "#d4cbb8",
    roughness: 0.96,
    metalness: 0.0,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = "picasso-formal-garden-parterre-floor";
  mesh.receiveShadow = true;
  return mesh;
}

/** Circular pale-stone tiered fountain basin + water disc + central pedestal/bowl. */
function buildFountain(): THREE.Group {
  const { centre, outerRadius, rimHeight, tierHeight } = data.parterre.fountain;
  const [fx, fz] = centre as Vec2;
  const ground = siteY(fx, fz) + 0.04;

  const group = new THREE.Group();
  group.name = "picasso-formal-garden-fountain";
  group.position.set(fx, ground, fz);

  const stone = new THREE.MeshStandardMaterial({ color: "#e6dfd0", roughness: 0.85 });
  const stoneTrim = new THREE.MeshStandardMaterial({ color: "#eee8dc", roughness: 0.78 });
  const basinInner = new THREE.MeshStandardMaterial({ color: "#6aa4b2", roughness: 0.65 });
  const waterMat = new THREE.MeshStandardMaterial({
    color: "#3d95ad",
    roughness: 0.16,
    metalness: 0.12,
    transparent: true,
    opacity: 0.86,
  });

  const wallT = 0.2;
  const innerR = outerRadius - wallT;

  // Basin outer wall ring (lathe profile from y = -0.1 to rimHeight with a coping lip).
  const basinProfile = [
    new THREE.Vector2(innerR, 0.08),
    new THREE.Vector2(outerRadius + 0.04, -0.1),
    new THREE.Vector2(outerRadius, rimHeight - 0.06),
    new THREE.Vector2(outerRadius + 0.05, rimHeight - 0.05),
    new THREE.Vector2(outerRadius + 0.05, rimHeight),
    new THREE.Vector2(innerR - 0.02, rimHeight),
    new THREE.Vector2(innerR - 0.02, rimHeight - 0.06),
    new THREE.Vector2(innerR, rimHeight - 0.06),
    new THREE.Vector2(innerR, 0.08),
  ];
  const basin = new THREE.Mesh(new THREE.LatheGeometry(basinProfile, 40), stone);
  basin.castShadow = basin.receiveShadow = true;
  basin.name = "picasso-fountain-basin";
  group.add(basin);

  // Submerged basin floor
  const floor = new THREE.Mesh(new THREE.CircleGeometry(innerR, 36), basinInner);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0.1;
  floor.receiveShadow = true;
  group.add(floor);

  // Water surface disc
  const water = new THREE.Mesh(new THREE.CircleGeometry(innerR - 0.01, 36), waterMat);
  water.rotation.x = -Math.PI / 2;
  water.position.y = rimHeight - 0.08;
  water.receiveShadow = true;
  water.name = "picasso-fountain-water";
  group.add(water);

  // Central pedestal + tiered bowls (lathe up to tierHeight = 1.35 m)
  const pedProfile = [
    new THREE.Vector2(0.0, 0.08),
    new THREE.Vector2(0.34, 0.08),
    new THREE.Vector2(0.32, 0.24),
    new THREE.Vector2(0.22, 0.34),
    new THREE.Vector2(0.18, 0.72),
    new THREE.Vector2(0.28, 0.8),
    new THREE.Vector2(0.62, 0.88),
    new THREE.Vector2(0.66, 0.94),
    new THREE.Vector2(0.58, 0.95),
    new THREE.Vector2(0.16, 0.88),
    new THREE.Vector2(0.13, 1.16),
    new THREE.Vector2(0.32, 1.24),
    new THREE.Vector2(0.34, 1.28),
    new THREE.Vector2(0.12, 1.25),
    new THREE.Vector2(0.06, tierHeight),
    new THREE.Vector2(0.0, tierHeight),
  ];
  const pedestal = new THREE.Mesh(new THREE.LatheGeometry(pedProfile, 32), stoneTrim);
  pedestal.castShadow = pedestal.receiveShadow = true;
  pedestal.name = "picasso-fountain-pedestal";
  group.add(pedestal);

  // Upper bowl water disc
  const midWater = new THREE.Mesh(new THREE.CircleGeometry(0.56, 24), waterMat);
  midWater.rotation.x = -Math.PI / 2;
  midWater.position.y = 0.92;
  group.add(midWater);

  return group;
}

/** Structural elements visible in Layout and Show details: perimeter kerb, gravel bed, fountain. */
export function addPicassoFormalGardenStructure(scene: THREE.Scene): void {
  const root = new THREE.Group();
  root.name = data.id;
  root.userData.structural = true;
  root.userData.noDrape = true;

  const f = parterreFrame();
  const white = plasterMaterial("#f4f1e8");
  white.side = THREE.DoubleSide;

  // Low white rendered perimeter kerb around the 4 parterre corners
  const kerb = buildStripMesh(
    data.parterre.corners as Vec2[],
    data.parterre.kerb.width,
    data.parterre.kerb.height,
    0.12,
    0.0,
    white,
    "picasso-formal-garden-kerb",
    true,
  );
  root.add(kerb);

  // Pale gravel floor inside the parterre
  root.add(buildParterreFloor(f));

  // Circular pale-stone tiered fountain
  root.add(buildFountain());

  scene.add(root);
}

/** Add jittered leafy foliage blocks along a clipped hedge polyline so it reads as boxwood, not a smooth bar. */
function addHedgeFoliage(
  parent: THREE.Group,
  pts: Vec2[],
  width: number,
  height: number,
  seed: number,
  name: string,
  closed = false,
): void {
  const rng = seeded(seed);
  const palette = ["#24391f", "#2f5327", "#385b2d", "#2b4a24"];
  const mats = palette.map((color) => new THREE.MeshStandardMaterial({ color, roughness: 0.92 }));
  mats[0].side = THREE.DoubleSide;

  // Continuous inner core so no gaps show between foliage puffs
  const core = buildStripMesh(pts, width * 0.86, height * 0.92, 0.04, 0.04, mats[0], `${name}-core`, closed);
  parent.add(core);

  // Jittered clipped blocks along the run
  const blockGeo = new THREE.BoxGeometry(1, 1, 1);
  const segCount = closed ? pts.length : pts.length - 1;
  for (let i = 0; i < segCount; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (len < 0.05) continue;
    const yaw = Math.atan2(-(b[1] - a[1]), b[0] - a[0]);
    const step = 0.42;
    const count = Math.max(1, Math.round(len / step));
    for (let s = 0; s < count; s++) {
      const t = (s + 0.5) / count;
      const wx = a[0] + (b[0] - a[0]) * t + (rng() - 0.5) * 0.05;
      const wz = a[1] + (b[1] - a[1]) * t + (rng() - 0.5) * 0.05;
      const bw = step * (1.02 + rng() * 0.25);
      const bd = width * (0.9 + rng() * 0.22);
      const bh = height * (0.9 + rng() * 0.16);
      const m = new THREE.Mesh(blockGeo, mats[1 + Math.floor(rng() * (mats.length - 1))]);
      m.scale.set(bw, bh, bd);
      m.position.set(wx, siteY(wx, wz) + 0.04 + bh / 2, wz);
      m.rotation.y = yaw + (rng() - 0.5) * 0.12;
      m.castShadow = true;
      m.receiveShadow = true;
      parent.add(m);
    }
  }
}

/** Build a low flowering lantana cushion (dark-green mound with orange/red/gold flower clusters, IMG_3184). */
function buildLantanaPocket(wx: number, wz: number, rx: number, rz: number, h: number, seed: number): THREE.Group {
  const rng = seeded(seed);
  const g = new THREE.Group();
  g.position.set(wx, siteY(wx, wz) + 0.04, wz);

  const leafMats = ["#2a4a22", "#355a2a", "#3f6831"].map(
    (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.9 }),
  );
  const flowerMats = ["#e85a14", "#d43812", "#f2a81d", "#ee7018"].map(
    (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.78 }),
  );
  const sphere = new THREE.DodecahedronGeometry(1, 1);

  // 4-6 overlapping leafy mounds
  for (let i = 0; i < 6; i++) {
    const a = rng() * Math.PI * 2;
    const r = rng() * 0.55;
    const m = new THREE.Mesh(sphere, leafMats[i % leafMats.length]);
    const sx = rx * (0.42 + rng() * 0.28);
    const sy = h * (0.55 + rng() * 0.35);
    const sz = rz * (0.42 + rng() * 0.28);
    m.scale.set(sx, sy, sz);
    m.position.set(Math.cos(a) * rx * r, sy * 0.65, Math.sin(a) * rz * r);
    m.castShadow = m.receiveShadow = true;
    g.add(m);
  }

  // Bright orange-red flower umbels dotted across the top
  const dot = new THREE.IcosahedronGeometry(0.055, 0);
  for (let i = 0; i < 28; i++) {
    const a = rng() * Math.PI * 2;
    const r = Math.sqrt(rng()) * 0.85;
    const ox = Math.cos(a) * rx * r;
    const oz = Math.sin(a) * rz * r;
    const oy = h * (0.55 + (1 - r * 0.6) * 0.45 + (rng() - 0.5) * 0.15);
    const f = new THREE.Mesh(dot, flowerMats[i % flowerMats.length]);
    const sc = 0.8 + rng() * 0.6;
    f.scale.set(sc, sc * 0.75, sc);
    f.position.set(ox, oy, oz);
    g.add(f);
  }
  return g;
}

/** Rounded clipped dark-green topiary drum at the NW corner (IMG_3184). */
function buildTopiaryDrum(wx: number, wz: number): THREE.Group {
  const rng = seeded(8421);
  const g = new THREE.Group();
  g.name = "picasso-formal-garden-nw-topiary";
  g.position.set(wx, siteY(wx, wz) + 0.04, wz);

  const trunkMat = new THREE.MeshStandardMaterial({ color: "#5b4a3a", roughness: 0.95 });
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.38, 10), trunkMat);
  trunk.position.y = 0.19;
  trunk.castShadow = true;
  g.add(trunk);

  const palette = ["#24391f", "#2f5327", "#385b2d", "#2b4a24"];
  const mats = palette.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.92 }));

  // Rounded drum core (cylinder + domed cap)
  const core = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.6, 1.05, 18), mats[0]);
  core.position.y = 0.85;
  core.castShadow = core.receiveShadow = true;
  g.add(core);

  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.62, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2), mats[1]);
  dome.scale.set(1, 0.48, 1);
  dome.position.y = 1.36;
  dome.castShadow = dome.receiveShadow = true;
  g.add(dome);

  // Leafy surface puffs for texture
  const puffGeo = new THREE.DodecahedronGeometry(0.2, 0);
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2 + rng() * 0.2;
    const y = 0.45 + rng() * 1.0;
    const rad = y > 1.25 ? 0.44 : 0.56;
    const p = new THREE.Mesh(puffGeo, mats[1 + (i % (mats.length - 1))]);
    p.position.set(Math.cos(a) * rad, y, Math.sin(a) * rad);
    p.scale.set(0.9 + rng() * 0.4, 0.8 + rng() * 0.4, 0.9 + rng() * 0.4);
    p.castShadow = true;
    g.add(p);
  }
  return g;
}

/** White VILLACANA directory board texture (IMG_3184, IMG_3097). */
function directorySignTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 1024;
  const g = c.getContext("2d")!;

  // White enamel board with subtle border
  g.fillStyle = "#f4f5f6";
  g.fillRect(0, 0, 512, 1024);
  g.strokeStyle = "#b8bec4";
  g.lineWidth = 8;
  g.strokeRect(6, 6, 500, 1012);

  // Header: VILLACANA
  g.fillStyle = "#263b52";
  g.font = "bold 54px sans-serif";
  g.textAlign = "center";
  g.fillText("VILLACANA", 256, 76);

  const rows: { text: string; sub?: string; arrow: string }[] = [
    { text: "OFFICE • TELEPHONE", arrow: "↑" },
    { text: "90 MILES", sub: "FOOD • MUSIC BAR", arrow: "↑" },
    { text: "PROPERTY SALES & SERVICES", arrow: "↑" },
    { text: "BISTRO ENRIQUE'S", arrow: "↵" },
    { text: "LAUNDERETTE • LAVANDERIA", arrow: "↵" },
    { text: "HAIR AND BEAUTY BY JUDE", arrow: "↵" },
    { text: "RESTAURANTE AZTEC", arrow: "↵" },
  ];

  let y = 104;
  const rowH = 102;
  g.strokeStyle = "#5c6874";
  g.lineWidth = 3;
  for (const r of rows) {
    g.beginPath();
    g.moveTo(22, y);
    g.lineTo(490, y);
    g.stroke();

    g.fillStyle = "#202b36";
    g.textAlign = "left";
    if (r.sub) {
      g.font = "bold 30px sans-serif";
      g.fillText(r.text, 32, y + 46);
      g.font = "bold 20px sans-serif";
      g.fillStyle = "#3a4958";
      g.fillText(r.sub, 32, y + 78);
    } else {
      g.font = "bold 26px sans-serif";
      g.fillText(r.text, 32, y + 60);
    }

    g.fillStyle = "#263b52";
    g.font = "bold 44px sans-serif";
    g.textAlign = "right";
    g.fillText(r.arrow, 478, y + 66);
    y += rowH;
  }

  g.beginPath();
  g.moveTo(22, y);
  g.lineTo(490, y);
  g.stroke();

  // Three red-bordered prohibition roundels at the bottom (IMG_3184)
  const cy = y + 96;
  const xs = [112, 256, 400];
  for (const cx of xs) {
    g.beginPath();
    g.arc(cx, cy, 52, 0, Math.PI * 2);
    g.fillStyle = "#ffffff";
    g.fill();
    g.lineWidth = 10;
    g.strokeStyle = "#c82828";
    g.stroke();

    // Dark silhouette placeholder inside roundel
    g.fillStyle = "#222629";
    g.fillRect(cx - 22, cy - 12, 44, 24);

    // Diagonal prohibition bar
    g.beginPath();
    g.moveTo(cx - 36, cy - 36);
    g.lineTo(cx + 36, cy + 36);
    g.lineWidth = 9;
    g.strokeStyle = "#c82828";
    g.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** VILLACANA directory sign + galvanized pole + angled solar street lamp (IMG_3184, IMG_3097). */
function buildDirectorySignAndLamp(wx: number, wz: number, facingYaw: number): THREE.Group {
  const group = new THREE.Group();
  group.name = "picasso-formal-garden-directory-sign";
  group.position.set(wx, siteY(wx, wz), wz);
  group.rotation.y = facingYaw;

  const steel = new THREE.MeshStandardMaterial({ color: "#9ba3a8", roughness: 0.45, metalness: 0.65 });
  const darkMetal = new THREE.MeshStandardMaterial({ color: "#34393e", roughness: 0.55, metalness: 0.5 });
  const solarPanel = new THREE.MeshStandardMaterial({ color: "#1c2838", roughness: 0.25, metalness: 0.4 });
  const ledMat = new THREE.MeshStandardMaterial({ color: "#f6f3e4", roughness: 0.3, emissive: "#fff8dc", emissiveIntensity: 0.15 });

  // Galvanized pole (~3.25 m)
  const poleH = 3.25;
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.042, poleH + 0.15, 10), steel);
  pole.position.y = (poleH - 0.15) / 2;
  pole.castShadow = true;
  group.add(pole);

  // White directory board mounted on the front of the pole
  const boardW = 0.72, boardH = 1.44;
  const tex = directorySignTexture();
  const faceMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.55 });
  const boardBack = new THREE.Mesh(new THREE.BoxGeometry(boardW, boardH, 0.024), steel);
  boardBack.position.set(0, 1.56, 0.052);
  boardBack.castShadow = boardBack.receiveShadow = true;
  group.add(boardBack);

  const frontFace = new THREE.Mesh(new THREE.PlaneGeometry(boardW - 0.02, boardH - 0.02), faceMat);
  frontFace.position.set(0, 1.56, 0.066);
  group.add(frontFace);

  const backFace = new THREE.Mesh(new THREE.PlaneGeometry(boardW - 0.02, boardH - 0.02), faceMat);
  backFace.position.set(0, 1.56, 0.038);
  backFace.rotation.y = Math.PI;
  group.add(backFace);

  // Mounting collar & small sensor unit above board
  const sensor = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.08, 0.14), darkMetal);
  sensor.position.set(0, 2.75, 0.08);
  group.add(sensor);

  // Angled solar panel + LED street lamp head at top of pole
  const head = new THREE.Group();
  head.position.set(0, poleH, 0);
  head.rotation.x = -0.32; // tilted upward toward sun / sky as in IMG_3184

  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.05, 0.25), darkMetal);
  arm.position.set(0, 0, 0.12);
  head.add(arm);

  const body = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.05, 0.68), darkMetal);
  body.position.set(0, 0.02, 0.42);
  body.castShadow = true;
  head.add(body);

  const panel = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.62), solarPanel);
  panel.rotation.x = -Math.PI / 2;
  panel.position.set(0, 0.047, 0.42);
  head.add(panel);

  const diffuser = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.34), ledMat);
  diffuser.rotation.x = Math.PI / 2;
  diffuser.position.set(0, -0.007, 0.54);
  head.add(diffuser);

  group.add(head);
  return group;
}

/** Dark wooden slat bench with black metal legs/armrests (IMG_3097, IMG_3098). */
function buildBench(wx: number, wz: number, facingYaw: number): THREE.Group {
  const g = new THREE.Group();
  g.name = "picasso-formal-garden-bench";
  g.position.set(wx, siteY(wx, wz), wz);
  g.rotation.y = facingYaw;

  const wood = new THREE.MeshStandardMaterial({ color: "#4a3222", roughness: 0.85 });
  const iron = new THREE.MeshStandardMaterial({ color: "#232629", roughness: 0.6, metalness: 0.6 });
  const length = 1.55;

  // Seat slats
  for (let i = 0; i < 4; i++) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(length, 0.032, 0.095), wood);
    slat.position.set(0, 0.44, -0.14 + i * 0.11);
    slat.castShadow = slat.receiveShadow = true;
    g.add(slat);
  }
  // Backrest slats
  for (let i = 0; i < 3; i++) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(length, 0.09, 0.03), wood);
    slat.position.set(0, 0.58 + i * 0.115, -0.22 - i * 0.022);
    slat.rotation.x = -0.18;
    slat.castShadow = slat.receiveShadow = true;
    g.add(slat);
  }
  // End leg frames + armrests
  for (const sx of [-length / 2 + 0.12, length / 2 - 0.12]) {
    const frontLeg = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.44, 0.045), iron);
    frontLeg.position.set(sx, 0.22, 0.18);
    frontLeg.castShadow = true;
    g.add(frontLeg);

    const backLeg = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.84, 0.045), iron);
    backLeg.position.set(sx, 0.42, -0.2);
    backLeg.castShadow = true;
    g.add(backLeg);

    const tie = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.42), iron);
    tie.position.set(sx, 0.4, -0.01);
    g.add(tie);

    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.035, 0.4), iron);
    arm.position.set(sx, 0.62, -0.01);
    arm.castShadow = true;
    g.add(arm);

    const armPost = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.2, 0.035), iron);
    armPost.position.set(sx, 0.52, 0.17);
    g.add(armPost);
  }
  return g;
}

/**
 * Show-details layer for the formal parterre garden and lower courtyard.
 * Must be called ONLY inside `if (!layoutOnly) detailSteps.push(...)`.
 */
export function addPicassoFormalGardenDetails(scene: THREE.Scene): void {
  const root = new THREE.Group();
  root.name = `${data.id}-details`;
  root.userData.noDrape = true;

  const f = parterreFrame();
  const { hedge, innerRingRadius, nwCorner } = data.parterre;

  // 1. Clipped dark-green perimeter boxwood hedge inside the white kerb
  const hu = f.halfU - hedge.inset;
  const hv = f.halfV - hedge.inset;
  const perimRing: Vec2[] = [
    toWorld(f, -hu, -hv),
    toWorld(f, hu, -hv),
    toWorld(f, hu, hv),
    toWorld(f, -hu, hv),
  ];
  addHedgeFoliage(root, perimRing, hedge.width, hedge.height, 4101, "picasso-parterre-perimeter-hedge", true);

  // 2. Circular clipped low hedge ring around the fountain (r = 2.65 m)
  const [fx, fz] = data.parterre.fountain.centre as Vec2;
  const ringPts: Vec2[] = [];
  const ringSteps = 28;
  for (let i = 0; i < ringSteps; i++) {
    const a = (i / ringSteps) * Math.PI * 2;
    ringPts.push([fx + Math.cos(a) * innerRingRadius, fz + Math.sin(a) * innerRingRadius]);
  }
  addHedgeFoliage(root, ringPts, 0.36, 0.45, 4202, "picasso-parterre-fountain-ring", true);

  // 3. Four symmetrical curved-corner clipped-hedge quadrant beds inside the parterre
  const outerU = hu - 1.05;
  const outerV = hv - 1.15;
  const gapAxis = 0.72; // half-width of gravel cross-walk along central axes
  const arcR = innerRingRadius + 0.85;

  let quadIdx = 0;
  for (const su of [-1, 1] as const) {
    for (const sv of [-1, 1] as const) {
      quadIdx++;
      const pts: Vec2[] = [];
      // Outer corner
      pts.push(toWorld(f, su * outerU, sv * outerV));
      // Edge along outerV toward U-axis walk
      pts.push(toWorld(f, su * gapAxis, sv * outerV));
      // Edge along U-axis walk down to the central ring arc
      const vAtArc = Math.sqrt(Math.max(0.25, arcR * arcR - gapAxis * gapAxis));
      if (vAtArc < outerV - 0.3) {
        pts.push(toWorld(f, su * gapAxis, sv * vAtArc));
      }
      // Concave arc hugging the fountain ring toward V-axis walk
      const uAtArc = Math.sqrt(Math.max(0.25, arcR * arcR - gapAxis * gapAxis));
      const a0 = Math.atan2(vAtArc, gapAxis);
      const a1 = Math.atan2(gapAxis, Math.min(outerU, uAtArc));
      const arcSteps = 5;
      for (let k = 1; k < arcSteps; k++) {
        const a = a0 + (a1 - a0) * (k / arcSteps);
        const uu = Math.min(outerU, Math.cos(a) * arcR);
        const vv = Math.min(outerV, Math.sin(a) * arcR);
        pts.push(toWorld(f, su * uu, sv * vv));
      }
      if (uAtArc < outerU - 0.3) {
        pts.push(toWorld(f, su * uAtArc, sv * gapAxis));
      } else {
        pts.push(toWorld(f, su * outerU, sv * Math.max(gapAxis, Math.sqrt(Math.max(0, arcR * arcR - outerU * outerU)))));
      }
      // Back to outer edge along U
      pts.push(toWorld(f, su * outerU, sv * gapAxis));

      addHedgeFoliage(root, pts, 0.32, 0.42, 4300 + quadIdx * 37, `picasso-parterre-quad-${quadIdx}`, true);

      // Orange-red lantana flowering pocket in each corner (prominent at NW in IMG_3184)
      const [lx, lz] = toWorld(f, su * (outerU - 0.9), sv * (outerV - 1.1));
      root.add(buildLantanaPocket(lx, lz, 0.72, 0.72, 0.52, 4500 + quadIdx * 53));
    }
  }

  // Extra lush lantana pocket right inside the NW corner beside the yucca and sign (IMG_3184)
  {
    const [lx, lz] = toWorld(f, -(hu - 1.0), -(hv - 0.95));
    root.add(buildLantanaPocket(lx, lz, 0.85, 0.65, 0.56, 4611));
  }

  // 4. Rounded clipped topiary drum at NW corner (IMG_3184)
  {
    const [tx, tz] = nwCorner.topiaryAt as Vec2;
    root.add(buildTopiaryDrum(tx, tz));
  }

  // 5. VILLACANA directory sign + solar street lamp at NW corner (IMG_3184, IMG_3097)
  // Faces north-west toward the car park accessible bays (-v direction of the parterre).
  {
    const [sx, sz] = nwCorner.signAt as Vec2;
    const signYaw = Math.atan2(-f.vx, -f.vz);
    root.add(buildDirectorySignAndLamp(sx, sz, signYaw));
  }

  // 6. Dark wooden bench beside the west parterre hedge facing the office terracotta walk (IMG_3097, IMG_3098)
  // Faces -u (west-southwest toward the office walk).
  {
    const [bx, bz] = nwCorner.benchAt as Vec2;
    const benchYaw = Math.atan2(-f.ux, -f.uz);
    root.add(buildBench(bx, bz, benchYaw));
  }

  // 7. All .glb / sprite plants via addSprites inside `root` (noDrape = true), forwarding decorationClearance
  // BEFORE calling addSprites so there is zero double-draping and trunk-only clearance (0.3 m) is enforced.
  root.userData.decorationClearance = scene.userData.decorationClearance;

  const sprites: Partial<Record<SpriteKind, SpritePlacement[]>> = {};
  const queuePlant = (kind: SpriteKind, x: number, z: number, scale: number) => {
    (sprites[kind] ??= []).push({ x, y: siteY(x, z), z, scale, clearance: 0.3 });
  };

  // Yucca at NW corner (IMG_3184)
  queuePlant("yucca", nwCorner.yuccaAt[0], nwCorner.yuccaAt[1], 0.65);

  // Lower courtyard shade tree on open unkerbed ground (no kerb!)
  const { shadeTree, officePalm, southPalms } = data.courtyard;
  queuePlant(shadeTree.kind as SpriteKind, shadeTree.at[0], shadeTree.at[1], shadeTree.scale);

  // Canary palm beside office SE corner
  queuePlant(officePalm.kind as SpriteKind, officePalm.at[0], officePalm.at[1], officePalm.scale);

  // 4 fan palms along the pool building north wall
  for (const p of southPalms) {
    queuePlant(p.kind as SpriteKind, p.at[0], p.at[1], p.scale);
  }

  for (const [kind, places] of Object.entries(sprites)) {
    addSprites(root as unknown as THREE.Scene, kind as SpriteKind, places!);
  }

  scene.add(root);
}
