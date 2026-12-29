import * as THREE from "three";
import data from "../data/juan_gris_west_patios.json";
import { fanPalm, looseShrub, roundClippedTree, wallClimber } from "./clipped-plants";
import { seawardPavingCanvas } from "./seaward-paving";
import { silviaPavingMaterial } from "./silvia-paving";
import { refine, siteY } from "./terrain";
import type { Vec2 } from "./types";

/**
 * Eight terraced front patios along the south side of western Calle de Juan Gris
 * (6165501UF1366N_part4, between Pintor Dalí and the north-row archway alley;
 * data/juan_gris_west_patios.json).
 *
 * - Structure (`addJuanGrisWestPatios`, visible in Layout & Show details): terrain-following
 *   patio floor slabs paved in the exact tunnel hopscotch tile pattern (`src/silvia-paving.ts`,
 *   4:1 terracotta + blue-and-white ceramic corner inserts) and handmade octagonal terracotta
 *   tiles (`src/seaward-paving.ts`, recessed bays), aligned square to the house row.
 *   The eight white partition walls live in `data/lane_walls.json` (solid collision + 2D map).
 * - Show details (`addJuanGrisWestPatioDetails`, gated off Layout in `src/slice.ts`): bistro
 *   sets, dining sets, reclining loungers with cream parasols, tapered terracotta pots with
 *   flowering shrubs, bougainvillea & star-jasmine climbers, fan palms and compact citrus trees.
 */
const SLAB_LIFT = 0.048;
const ROW_YAW = data.rowYaw;
const ROW_COS = Math.cos(-ROW_YAW);
const ROW_SIN = Math.sin(-ROW_YAW);
/** Silvia tunnel tile repeat period in metres (17 × 0.06 m = 1.02 m). */
const TUNNEL_PERIOD = 1.02;
/** Octagonal 4×4 tile repeat period in metres (4 × 0.40 m = 1.60 m). */
const OCTAGON_PERIOD = 1.6;

type PatioSpec = (typeof data.patios)[number];

function octagonalTileMaterial(): THREE.MeshStandardMaterial {
  const map = new THREE.CanvasTexture(seawardPavingCanvas("octagonal", 512));
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 8;
  return new THREE.MeshStandardMaterial({
    map,
    color: "#ffffff",
    roughness: 0.92,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
}

function tunnelTileMaterial(): THREE.MeshStandardMaterial {
  const mat = silviaPavingMaterial();
  mat.side = THREE.DoubleSide;
  mat.polygonOffset = true;
  mat.polygonOffsetFactor = -1;
  mat.polygonOffsetUnits = -1;
  return mat;
}

/** Densified terrain-following patio slab with UVs rotated square to the house row. */
function patioSlabMesh(ring: Vec2[], period: number, material: THREE.Material, name: string, followFacets: boolean): THREE.Mesh {
  const dense: Vec2[] = [];
  ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length];
    const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.75));
    for (let k = 0; k < n; k++) {
      dense.push([a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n]);
    }
  });
  const shape = new THREE.Shape(dense.map(([x, z]) => new THREE.Vector2(x, -z)));
  const geometry = new THREE.ShapeGeometry(shape).rotateX(-Math.PI / 2);
  const pos = geometry.getAttribute("position");
  const uv = geometry.getAttribute("uv");
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    pos.setY(i, followFacets ? SLAB_LIFT : siteY(x, z) + SLAB_LIFT);
    const u = (x * ROW_COS - z * ROW_SIN) / period;
    const v = (x * ROW_SIN + z * ROW_COS) / period;
    uv.setXY(i, u, v);
  }
  geometry.computeVertexNormals();
  // Long diagonals between perimeter samples can bridge a hollow. At eye
  // level split them on the same survey facets that support the props.
  const surface = followFacets ? refine(geometry, siteY, new THREE.Matrix4()) : geometry;
  if (surface !== geometry) geometry.dispose();
  const mesh = new THREE.Mesh(surface, material);
  mesh.name = name;
  mesh.receiveShadow = true;
  mesh.userData.noDrape = true;
  mesh.userData.structural = true;
  return mesh;
}

/** Structural patio floor slabs (visible in Layout & Show details). */
export function addJuanGrisWestPatios(scene: THREE.Scene, followFacets = false): void {
  const group = new THREE.Group();
  group.name = data.id;
  group.userData.noDrape = true;
  group.userData.structural = true;
  const tunnelMat = tunnelTileMaterial();
  const octagonMat = octagonalTileMaterial();
  for (const p of data.patios as PatioSpec[]) {
    const isOct = p.tile === "octagonal";
    group.add(patioSlabMesh(p.ring as Vec2[], isOct ? OCTAGON_PERIOD : TUNNEL_PERIOD, isOct ? octagonMat : tunnelMat, p.id, followFacets));
  }
  scene.add(group);
}

// ---- Show-details patio furniture & planting helpers ----

function buildChair(frame: THREE.Material, cushion: THREE.Material): THREE.Group {
  const g = new THREE.Group();
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.045, 0.44), frame);
  seat.position.y = 0.45;
  const pad = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.04, 0.40), cushion);
  pad.position.y = 0.49;
  const back = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.42, 0.04), frame);
  back.position.set(0, 0.67, -0.20);
  g.add(seat, pad, back);
  for (const sx of [-0.19, 0.19]) {
    for (const sz of [-0.19, 0.19]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.45, 6), frame);
      leg.position.set(sx, 0.225, sz);
      g.add(leg);
    }
  }
  return g;
}

function buildBistroSet(frame: THREE.Material, topMat: THREE.Material, cushion: THREE.Material): THREE.Group {
  const g = new THREE.Group();
  const top = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.035, 16), topMat);
  top.position.y = 0.72;
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.036, 0.70, 8), frame);
  stem.position.y = 0.35;
  const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.03, 12), frame);
  foot.position.y = 0.015;
  g.add(top, stem, foot);
  for (const side of [-1, 1]) {
    const c = buildChair(frame, cushion);
    c.position.set(side * 0.72, 0, 0);
    c.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2;
    g.add(c);
  }
  return g;
}

function buildDiningSet(frame: THREE.Material, topMat: THREE.Material, cushion: THREE.Material): THREE.Group {
  const g = new THREE.Group();
  const top = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.045, 0.84), topMat);
  top.position.y = 0.74;
  g.add(top);
  for (const sx of [-0.58, 0.58]) {
    for (const sz of [-0.36, 0.36]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.72, 0.045), frame);
      leg.position.set(sx, 0.36, sz);
      g.add(leg);
    }
  }
  for (const sx of [-0.34, 0.34]) {
    for (const sz of [-1, 1]) {
      const c = buildChair(frame, cushion);
      c.position.set(sx, 0, sz * 0.62);
      c.rotation.y = sz > 0 ? Math.PI : 0;
      g.add(c);
    }
  }
  return g;
}

function buildLoungerPair(frame: THREE.Material, cushion: THREE.Material, tableTop: THREE.Material): THREE.Group {
  const g = new THREE.Group();
  for (const sx of [-0.62, 0.62]) {
    const lg = new THREE.Group();
    const bed = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.06, 1.32), cushion);
    bed.position.set(0, 0.34, 0.24);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.06, 0.66), cushion);
    back.position.set(0, 0.54, -0.62);
    back.rotation.x = 0.62;
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.04, 1.72), frame);
    base.position.set(0, 0.29, 0.06);
    lg.add(base, bed, back);
    for (const lx of [-0.28, 0.28]) {
      for (const lz of [-0.66, 0.78]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.29, 0.04), frame);
        leg.position.set(lx, 0.145, lz);
        lg.add(leg);
      }
    }
    lg.position.x = sx;
    g.add(lg);
  }
  const sideTop = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.03, 14), tableTop);
  sideTop.position.y = 0.46;
  const sideStem = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.028, 0.45, 8), frame);
  sideStem.position.y = 0.225;
  g.add(sideTop, sideStem);
  return g;
}

function buildParasol(poleMat: THREE.Material, canopyMat: THREE.Material, open: boolean): THREE.Group {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.24, 0.06, 12), poleMat);
  base.position.y = 0.03;
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.025, 2.25, 8), poleMat);
  pole.position.y = 1.125;
  g.add(base, pole);
  if (open) {
    const canopy = new THREE.Mesh(new THREE.ConeGeometry(1.18, 0.34, 8), canopyMat);
    canopy.position.y = 2.18;
    g.add(canopy);
  } else {
    const furled = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.95, 8), canopyMat);
    furled.position.y = 1.82;
    g.add(furled);
  }
  return g;
}

function buildTerracottaPot(potMat: THREE.Material, soilMat: THREE.Material, flowerColour: string, seed: number, scale: number): THREE.Group {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.15, 0.36, 12), potMat);
  body.position.y = 0.18;
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.255, 0.245, 0.055, 12), potMat);
  rim.position.y = 0.355;
  const soil = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.02, 12), soilMat);
  soil.position.y = 0.36;
  const plant = looseShrub({
    width: 0.44,
    depth: 0.44,
    height: 0.42,
    seed,
    leaf: "glossy",
    leafSize: [0.065, 0.08],
    greens: ["#2f5724", "#3d6b2f", "#4d7d3a"],
    stems: 3,
    flowers: { count: 22, colour: flowerColour, size: 0.055 },
  });
  plant.position.y = 0.35;
  g.add(body, rim, soil, plant);
  g.scale.setScalar(scale);
  return g;
}

/** Show-details patio furniture, parasols, potted flowers, climbers and patio trees (off Layout). */
export function addJuanGrisWestPatioDetails(into: THREE.Scene): void {
  const root = new THREE.Group();
  root.name = `${data.id}-details`;
  root.userData.noDrape = true;

  const ironMat = new THREE.MeshStandardMaterial({ color: "#2d3033", roughness: 0.58, metalness: 0.35 });
  const rattanMat = new THREE.MeshStandardMaterial({ color: "#6c523c", roughness: 0.85 });
  const creamTop = new THREE.MeshStandardMaterial({ color: "#ece6da", roughness: 0.6 });
  const terracottaCushion = new THREE.MeshStandardMaterial({ color: "#c97a57", roughness: 0.88 });
  const creamCushion = new THREE.MeshStandardMaterial({ color: "#efe8db", roughness: 0.88 });
  const canvasMat = new THREE.MeshStandardMaterial({ color: "#f3ece0", roughness: 0.86, side: THREE.DoubleSide });
  const potMat = new THREE.MeshStandardMaterial({ color: "#b66849", roughness: 0.86 });
  const soilMat = new THREE.MeshStandardMaterial({ color: "#453425", roughness: 0.96 });

  const floorY = (x: number, z: number) => siteY(x, z) + SLAB_LIFT;

  for (const p of data.patios as PatioSpec[]) {
    const [cx, cz] = p.center as Vec2;
    const cy = floorY(cx, cz);

    // 1. Patio furniture set (centred in patio, oriented square to the house row).
    let set: THREE.Group;
    if (p.furniture === "bistro") {
      set = buildBistroSet(ironMat, creamTop, terracottaCushion);
    } else if (p.furniture === "dining-parasol" || p.furniture === "dining-furled") {
      set = buildDiningSet(rattanMat, creamTop, creamCushion);
      const parasol = buildParasol(ironMat, canvasMat, p.furniture === "dining-parasol");
      set.add(parasol);
    } else {
      set = buildLoungerPair(rattanMat, creamCushion, creamTop);
      const parasol = buildParasol(ironMat, canvasMat, true);
      parasol.position.set(0, 0, -0.1);
      set.add(parasol);
    }
    set.name = `${p.id}-furniture`;
    set.position.set(cx, cy, cz);
    set.rotation.y = ROW_YAW;
    set.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; }
    });
    root.add(set);

    // 2. Corner accent plant (compact fan palm or citrus/olive clipped tree).
    if (p.accent !== "none") {
      const [ax, az] = p.accentAt as Vec2;
      const ay = floorY(ax, az);
      if (p.accent === "fan-palm") {
        const palm = fanPalm({ width: 1.05, depth: 1.05, height: 1.35, seed: p.seed + 11 });
        palm.name = `${p.id}-fan-palm`;
        palm.position.set(ax, ay, az);
        root.add(palm);
      } else if (p.accent === "citrus") {
        const tree = roundClippedTree({ trunk: 1.05, crown: 1.15, crownHeight: 1.15, seed: p.seed + 17 });
        tree.name = `${p.id}-citrus`;
        tree.position.set(ax, ay, az);
        root.add(tree);
      }
    }

    // 3. Tapered terracotta flower pots.
    for (let k = 0; k < p.pots.length; k++) {
      const potSpec = p.pots[k];
      const [px, pz] = potSpec.at as Vec2;
      const pot = buildTerracottaPot(potMat, soilMat, potSpec.color, p.seed + 31 + k * 19, potSpec.scale);
      pot.name = `${p.id}-pot-${k}`;
      pot.position.set(px, floorY(px, pz), pz);
      pot.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; }
      });
      root.add(pot);
    }

    // 4. Climbing bougainvillea or white star jasmine on the east partition wall.
    if (p.climber !== "none") {
      const [vx, vz] = p.climberAt as Vec2;
      const vine = wallClimber({
        length: 1.85,
        height: 1.55,
        depth: 0.24,
        seed: p.seed + 53,
        flowers: p.climber === "bougainvillea" ? 42 : 48,
        flowerColour: p.climber === "bougainvillea" ? "#c92b7e" : undefined,
        sparse: true,
      });
      const holder = new THREE.Group();
      holder.name = `${p.id}-${p.climber}`;
      vine.position.set(-0.925, 0, 0);
      holder.add(vine);
      holder.position.set(vx, floorY(vx, vz), vz);
      holder.rotation.y = Math.atan2(p.climberFace[0], p.climberFace[1]);
      root.add(holder);
    }
  }

  into.add(root);
}
