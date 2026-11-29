import * as THREE from "three";
import data from "../data/cervantes_east_structure.json";
import { plasterMaterial, surfaceTexture } from "./materials";
import { siteY } from "./terrain";
import type { Vec2 } from "./types";

/**
 * Structural ground and masonry on the north side of Calle Miguel de Cervantes east
 * (data/cervantes_east_structure.json):
 * - Two flush green north lawns (foreground junction lawn + further north lawn)
 * - Ramped white garden wall with brown arched door and low ramped white lawn kerb (IMG_2446)
 * - White sculpted seat pillar (bench) with stepped/curved crest, azulejo tile crest,
 *   recessed white meter hatch, and three brick-edged steps (IMG_2442, IMG_3203)
 */

const { origin, along, right } = data.axis;
const DATUM = data.datum;
const FOOT = 0.18;
const LANE_YAW = -Math.atan2(along[1], along[0]);

function at(s: number, o: number): Vec2 {
  return [origin[0] + along[0] * s + right[0] * o, origin[1] + along[1] * s + right[1] * o];
}

function groundAt(s: number, o: number): number {
  const [x, z] = at(s, o);
  return siteY(x, z) + DATUM;
}

/** Solid collision rings for the garden wall and seat pillar (flush lawns remain walkable). */
export function cervantesEastStructureRings(): Vec2[][] {
  return [
    data.gardenWall.ring as Vec2[],
    data.seatPillar.ring as Vec2[],
  ];
}

/** Build a terrain-following subdivided surface mesh over a lane-frame rectangle [s0, s1] x [o0, o1]. */
function buildTerrainPatch(
  s0: number,
  s1: number,
  o0: number,
  o1: number,
  lift: number,
  material: THREE.Material,
  name: string,
  uvScale = 1.6,
): THREE.Mesh {
  const ns = Math.max(1, Math.ceil((s1 - s0) / 0.85));
  const no = Math.max(1, Math.ceil((o1 - o0) / 0.85));
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= ns; i++) {
    const s = s0 + ((s1 - s0) * i) / ns;
    for (let j = 0; j <= no; j++) {
      const o = o0 + ((o1 - o0) * j) / no;
      const [x, z] = at(s, o);
      positions.push(x, siteY(x, z) + DATUM + lift, z);
      uvs.push(x / uvScale, z / uvScale);
    }
  }

  const stride = no + 1;
  for (let i = 0; i < ns; i++) {
    for (let j = 0; j < no; j++) {
      const a = i * stride + j;
      const b = (i + 1) * stride + j;
      const c = (i + 1) * stride + (j + 1);
      const d = i * stride + (j + 1);
      indices.push(a, d, c, a, c, b);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();

  const mesh = new THREE.Mesh(geom, material);
  mesh.receiveShadow = true;
  mesh.name = name;
  return mesh;
}

/** Build a terrain-following ramped wall strip along s in [s0, s1] at offset o. */
function buildRampedWall(
  s0: number,
  s1: number,
  o: number,
  thickness: number,
  h0: number,
  h1: number,
  material: THREE.Material,
  name: string,
): THREE.Mesh {
  const steps = Math.max(1, Math.ceil((s1 - s0) / 0.8));
  const half = thickness / 2;
  const positions: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const s = s0 + (s1 - s0) * t;
    const h = h0 + (h1 - h0) * t;
    const [sx, sz] = at(s, o + half);
    const [nx, nz] = at(s, o - half);
    const yS = siteY(sx, sz) + DATUM;
    const yN = siteY(nx, nz) + DATUM;
    const yMid = (yS + yN) / 2;
    const foot = Math.min(yS, yN) - FOOT;
    const top = yMid + h;
    positions.push(
      sx, foot, sz,
      sx, top, sz,
      nx, top, nz,
      nx, foot, nz,
    );
  }

  const quad = (a: number, b: number, c: number, d: number) => indices.push(a, b, c, a, c, d);
  for (let i = 0; i < steps; i++) {
    const k = i * 4;
    const m = (i + 1) * 4;
    // South face, top coping, north face
    quad(k, m, m + 1, k + 1);
    quad(k + 1, m + 1, m + 2, k + 2);
    quad(k + 2, m + 2, m + 3, k + 3);
  }
  // West end cap and east end cap
  quad(0, 1, 2, 3);
  const last = steps * 4;
  quad(last, last + 3, last + 2, last + 1);

  const geom = new THREE.BufferGeometry();
  geom.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geom.setIndex(indices);
  geom.computeVertexNormals();

  const mesh = new THREE.Mesh(geom, material);
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.name = name;
  return mesh;
}

/** Place a lane-aligned box centred at (s, o) with bottom at y0 and top at y1 (world y). */
function laneBox(
  s: number,
  o: number,
  lenS: number,
  lenO: number,
  y0: number,
  y1: number,
  material: THREE.Material,
  name: string,
): THREE.Mesh {
  const [x, z] = at(s, o);
  const h = Math.max(0.01, y1 - y0);
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(lenS, h, lenO), material);
  mesh.position.set(x, y0 + h / 2, z);
  mesh.rotation.y = LANE_YAW;
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.name = name;
  return mesh;
}

/** Small blue-and-yellow Andalusian azulejo crest texture for the seat pillar front face (IMG_2442). */
function azulejoTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#f4f1e6";
    ctx.fillRect(0, 0, 64, 64);
    ctx.strokeStyle = "#1f4e8c";
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, 56, 56);
    ctx.fillStyle = "#e0b12a";
    ctx.beginPath();
    ctx.arc(32, 32, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#1f4e8c";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(32, 12);
    ctx.lineTo(32, 52);
    ctx.moveTo(12, 32);
    ctx.lineTo(52, 32);
    ctx.stroke();
    ctx.fillStyle = "#1f4e8c";
    ctx.beginPath();
    ctx.arc(32, 32, 6, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Build an arched surround or door panel (extruded in the lane frame facing south). */
function archedPanel(
  s: number,
  o: number,
  width: number,
  height: number,
  depth: number,
  archRise: number,
  baseY: number,
  material: THREE.Material,
  name: string,
): THREE.Mesh {
  const hw = width / 2;
  const springY = Math.max(0.1, height - archRise);
  const shape = new THREE.Shape();
  shape.moveTo(-hw, 0);
  shape.lineTo(hw, 0);
  shape.lineTo(hw, springY);
  shape.quadraticCurveTo(0, height + archRise * 0.4, -hw, springY);
  shape.closePath();

  const geom = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 12 });
  geom.translate(0, 0, -depth / 2);
  const mesh = new THREE.Mesh(geom, material);
  const [x, z] = at(s, o);
  mesh.position.set(x, baseY, z);
  mesh.rotation.y = LANE_YAW;
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.name = name;
  return mesh;
}

export function addCervantesEastStructure(scene: THREE.Scene): void {
  const group = new THREE.Group();
  group.name = data.id;
  group.userData.noDrape = true;
  group.userData.structural = true;

  const white = plasterMaterial("#f8f5ec");
  const whiteTrim = plasterMaterial("#efeae0");
  const doorWood = new THREE.MeshStandardMaterial({ color: "#5c3d28", roughness: 0.85 });
  const doorHardware = new THREE.MeshStandardMaterial({ color: "#2b2520", roughness: 0.5, metalness: 0.4 });
  const brick = new THREE.MeshStandardMaterial({ color: "#b35a38", roughness: 0.92 });
  const soil = new THREE.MeshStandardMaterial({ color: "#5a4634", roughness: 1 });
  const turf = new THREE.MeshStandardMaterial({
    color: "#6d8a48",
    map: surfaceTexture("turf"),
    roughness: 1,
    side: THREE.DoubleSide,
  });

  // 1. Two flush green north lawns (lift +0.012 m so they sit cleanly above the bare ground sheet).
  for (const lawn of data.lawns) {
    lawn.rects.forEach((rect, idx) => {
      group.add(buildTerrainPatch(rect.s[0], rect.s[1], rect.o[0], rect.o[1], 0.012, turf, `${lawn.id}-${idx}`));
    });
  }

  // 2. Ramped white garden wall with brown arched door and low ramped white lawn kerb (IMG_2446).
  const gw = data.gardenWall;
  group.add(buildRampedWall(gw.s[0], gw.s[1], gw.o, gw.thickness, gw.heightStart, gw.heightEnd, white, gw.id));
  group.add(
    buildRampedWall(
      gw.kerb.s[0],
      gw.kerb.s[1],
      gw.kerb.o,
      gw.kerb.thickness,
      gw.kerb.heightStart,
      gw.kerb.heightEnd,
      white,
      `${gw.id}-kerb`,
    ),
  );
  // Narrow soil planting terrace between the low kerb and the garden wall.
  group.add(
    buildTerrainPatch(
      gw.kerb.s[0] + 0.05,
      gw.kerb.s[1] - 0.05,
      gw.o + gw.thickness / 2,
      gw.kerb.o - gw.kerb.thickness / 2,
      0.16,
      soil,
      `${gw.id}-bed`,
      1.0,
    ),
  );

  // Arched white door surround and brown arched wooden door.
  const door = gw.door;
  const doorBaseY = groundAt(door.s, gw.o);
  group.add(
    archedPanel(
      door.s,
      gw.o + 0.02,
      door.surroundWidth,
      door.surroundHeight,
      gw.thickness + 0.08,
      0.16,
      doorBaseY - FOOT,
      white,
      `${gw.id}-door-surround`,
    ),
  );
  group.add(
    archedPanel(
      door.s,
      gw.o + gw.thickness / 2 + 0.03,
      door.width,
      door.height,
      0.06,
      0.13,
      doorBaseY + 0.02,
      doorWood,
      `${gw.id}-door`,
    ),
  );
  // Door handle on the right stile.
  group.add(
    laneBox(
      door.s + door.width * 0.34,
      gw.o + gw.thickness / 2 + 0.075,
      0.04,
      0.04,
      doorBaseY + 0.94,
      doorBaseY + 1.04,
      doorHardware,
      `${gw.id}-door-handle`,
    ),
  );

  // 3. White sculpted seat pillar (bench) with stepped/curved crest, azulejo crest and recessed meter hatch (IMG_2442, IMG_3203).
  const sp = data.seatPillar;
  const spS = (sp.s[0] + sp.s[1]) / 2;
  const spW = sp.s[1] - sp.s[0];
  const spBase = groundAt(spS, (sp.o[0] + sp.o[1]) / 2);

  // Front bench seat block (lane side).
  const seatO0 = sp.o[1] - sp.seatDepth;
  const seatO1 = sp.o[1];
  group.add(
    laneBox(
      spS,
      (seatO0 + seatO1) / 2,
      spW,
      sp.seatDepth,
      spBase - FOOT,
      spBase + sp.seatHeight - 0.04,
      white,
      `${sp.id}-seat-base`,
    ),
  );
  group.add(
    laneBox(
      spS,
      (seatO0 + seatO1) / 2 + 0.015,
      spW + 0.04,
      sp.seatDepth + 0.03,
      spBase + sp.seatHeight - 0.04,
      spBase + sp.seatHeight,
      white,
      `${sp.id}-seat-top`,
    ),
  );

  // Tall white pillar behind the seat.
  const pilO0 = sp.o[0];
  const pilO1 = seatO0;
  const pilO = (pilO0 + pilO1) / 2;
  const pilD = pilO1 - pilO0;
  const pilW = spW - 0.14;
  group.add(laneBox(spS, pilO, pilW, pilD, spBase - FOOT, spBase + sp.pillarHeight, white, `${sp.id}-pillar`));

  // Stepped shoulders + central curved/arched crest cap.
  group.add(
    laneBox(
      spS,
      pilO,
      pilW + 0.04,
      pilD + 0.04,
      spBase + sp.pillarHeight,
      spBase + sp.pillarHeight + 0.05,
      white,
      `${sp.id}-crest-step`,
    ),
  );
  group.add(
    archedPanel(
      spS,
      pilO,
      pilW * 0.72,
      sp.crestHeight - sp.pillarHeight,
      pilD - 0.04,
      0.1,
      spBase + sp.pillarHeight + 0.04,
      white,
      `${sp.id}-crest-arch`,
    ),
  );

  // Recessed white meter hatch on the east face of the pillar (facing the brick steps).
  const hatchS = spS + pilW / 2;
  group.add(
    laneBox(
      hatchS + 0.012,
      pilO,
      0.025,
      0.34,
      spBase + 0.64,
      spBase + 1.14,
      whiteTrim,
      `${sp.id}-meter-frame`,
    ),
  );
  group.add(
    laneBox(
      hatchS + 0.02,
      pilO,
      0.012,
      0.28,
      spBase + 0.67,
      spBase + 1.11,
      white,
      `${sp.id}-meter-door`,
    ),
  );

  // Azulejo ceramic tile crest on the upper front (south) face of the pillar.
  const azulejoMat = new THREE.MeshStandardMaterial({ map: azulejoTexture(), roughness: 0.35 });
  group.add(
    laneBox(
      spS,
      pilO1 + 0.01,
      0.26,
      0.02,
      spBase + 1.24,
      spBase + 1.5,
      azulejoMat,
      `${sp.id}-azulejo`,
    ),
  );

  // 4. Three brick-edged steps climbing north immediately east of the seat pillar (IMG_2442, IMG_3203).
  const bs = data.brickSteps;
  const bsS = (bs.s[0] + bs.s[1]) / 2;
  const bsW = bs.s[1] - bs.s[0];
  const bsBase = groundAt(bsS, bs.o[1]);
  const treadDepth = (bs.o[1] - bs.o[0]) / bs.risers;
  const stepRise = bs.totalRise / bs.risers;
  const brickThick = 0.055;

  for (let i = 0; i < bs.risers; i++) {
    const oFront = bs.o[1] - i * treadDepth;
    const oBack = bs.o[1] - (i + 1) * treadDepth;
    const oMid = (oFront + oBack) / 2;
    const topY = bsBase + (i + 1) * stepRise;
    // White plastered riser base
    group.add(
      laneBox(
        bsS,
        oMid,
        bsW,
        treadDepth,
        bsBase - FOOT,
        topY - brickThick,
        white,
        `${bs.id}-riser-${i}`,
      ),
    );
    // Warm terracotta brick-on-edge tread slab with slight nosing overhang
    group.add(
      laneBox(
        bsS,
        oMid + 0.01,
        bsW + 0.02,
        treadDepth + 0.02,
        topY - brickThick,
        topY,
        brick,
        `${bs.id}-tread-${i}`,
      ),
    );
  }

  group.traverse((obj) => {
    obj.userData.noDrape = true;
    obj.userData.structural = true;
  });
  scene.add(group);
}
