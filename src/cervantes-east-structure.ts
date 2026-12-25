import * as THREE from "three";
import data from "../data/cervantes_east_structure.json";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { brickCourseMaterial, plasterMaterial, surfaceTexture } from "./materials";
import { seawardPavingCanvas } from "./seaward-paving";
import { siteY } from "./terrain";
import type { Vec2 } from "./types";

/**
 * Structural ground and masonry on the north side of Calle Miguel de Cervantes east
 * (data/cervantes_east_structure.json):
 * - Two flush green north lawns (foreground junction lawn + further north lawn)
 * - Ramped white garden wall with brown arched door and low ramped white lawn kerb (IMG_2446)
 * - White hand-plastered seat pillar (bench) with soft edges, a two-step crest and cushion cap, an
 *   azulejo and a framed meter hatch, and three steps with brick-on-edge treads (IMG_2442, IMG_3203)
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

/** A terrain-following surface over the lane-frame rectangle [s0, s1] x [o0, o1] whose texture runs along the lane:
 * one texture image covers `metres` both ways, so a tile grid stays square to the lane. */
function laneSurface(s0: number, s1: number, o0: number, o1: number, lift: number, metres: number, material: THREE.Material, name: string): THREE.Mesh {
  const ns = Math.max(1, Math.ceil((s1 - s0) / 0.5)), no = Math.max(1, Math.ceil((o1 - o0) / 0.5));
  const positions: number[] = [], uvs: number[] = [], indices: number[] = [];
  for (let i = 0; i <= ns; i++) {
    const s = s0 + ((s1 - s0) * i) / ns;
    for (let k = 0; k <= no; k++) {
      const o = o0 + ((o1 - o0) * k) / no, [x, z] = at(s, o);
      positions.push(x, siteY(x, z) + DATUM + lift, z);
      uvs.push(o / metres, s / metres);
    }
  }
  for (let i = 0; i < ns; i++) for (let k = 0; k < no; k++) {
    const a = i * (no + 1) + k, b = a + no + 1;
    indices.push(a, a + 1, b + 1, a, b + 1, b);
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

/** A lane-aligned box with rounded edges and corners, like hand-applied render, centred at (s, o) from y0 to y1. */
function softBox(
  s: number,
  o: number,
  lenS: number,
  lenO: number,
  y0: number,
  y1: number,
  radius: number,
  material: THREE.Material,
  name: string,
): THREE.Mesh {
  const [x, z] = at(s, o);
  const h = Math.max(0.01, y1 - y0);
  const r = Math.max(0.002, Math.min(radius, lenS / 2 - 0.001, lenO / 2 - 0.001, h / 2 - 0.001));
  const mesh = new THREE.Mesh(new RoundedBoxGeometry(lenS, h, lenO, 3, r), material);
  mesh.position.set(x, y0 + h / 2, z);
  mesh.rotation.y = LANE_YAW;
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.name = name;
  return mesh;
}

/**
 * The glazed azulejo on the seat pillar (IMG_2442): a square tile with a cobalt border, an ochre and
 * yellow eight-pointed star on white and small corner quarter-motifs, in the Andalusian manner.
 * Painted, not a copy of the tile's exact design, which the photo does not resolve.
 */
function azulejoTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const g = canvas.getContext("2d")!;
  g.fillStyle = "#f3efe2";
  g.fillRect(0, 0, 128, 128);
  g.strokeStyle = "#1d4a8a";
  g.lineWidth = 7;
  g.strokeRect(5, 5, 118, 118);
  g.lineWidth = 2;
  g.strokeRect(13, 13, 102, 102);
  const star = (r1: number, r2: number, fill: string) => {
    g.beginPath();
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2 - Math.PI / 2, r = i % 2 ? r2 : r1;
      g.lineTo(64 + Math.cos(a) * r, 64 + Math.sin(a) * r);
    }
    g.closePath();
    g.fillStyle = fill;
    g.fill();
  };
  star(44, 24, "#1d4a8a");
  star(36, 19, "#e3a925");
  star(22, 12, "#c96a1c");
  g.fillStyle = "#1d4a8a";
  g.beginPath(); g.arc(64, 64, 7, 0, Math.PI * 2); g.fill();
  for (const [cx, cy] of [[13, 13], [115, 13], [13, 115], [115, 115]]) {
    g.fillStyle = "#e3a925";
    g.beginPath(); g.arc(cx, cy, 11, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#2f7a5c";
    g.beginPath(); g.arc(cx, cy, 5, 0, Math.PI * 2); g.fill();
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
  const hatchDoor = new THREE.MeshStandardMaterial({ color: "#f1eee6", roughness: 0.6 });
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
      door.surroundHeight + FOOT, // recorded from the ground; the foot is below it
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
      gw.o + gw.thickness / 2 + 0.038, // just clear of the surround face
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

  // Octagonal terracotta paving with square insets from the Alberto crossing to the Picasso end (IMG_2448, IMG_2445,
  // IMG_2442, IMG_3202, IMG_3203), laid over the square-tiled street ribbon.
  const op = data.octagonPaving;
  const octagons = new THREE.CanvasTexture(seawardPavingCanvas("octagonal", 1024));
  octagons.colorSpace = THREE.SRGBColorSpace;
  octagons.wrapS = octagons.wrapT = THREE.RepeatWrapping;
  octagons.anisotropy = 8;
  const octagonMat = new THREE.MeshStandardMaterial({ map: octagons, roughness: 0.9, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
  group.add(laneSurface(op.s[0], op.s[1], op.o[0], op.o[1], op.lift, op.tile * 4, octagonMat, op.id));

  // 3. White hand-plastered seat pillar (bench) (IMG_2442, IMG_3203): a low seat block on the lane side, a
  // tall pillar behind it whose top steps in twice and ends in a rounded cushion cap, an azulejo on the
  // lane face near the top and a framed meter hatch on the east face. Every mass has softly rounded
  // edges, as hand-applied render does in the photos; plain boxes read as hard concrete.
  const sp = data.seatPillar;
  const spS = (sp.s[0] + sp.s[1]) / 2;
  const spW = sp.s[1] - sp.s[0];
  const spBase = groundAt(spS, (sp.o[0] + sp.o[1]) / 2);

  // Seat block on the lane side, its top a separate slightly proud slab with a rounded nose.
  const seatO0 = sp.o[1] - sp.seatDepth;
  const seatO1 = sp.o[1];
  group.add(softBox(spS, (seatO0 + seatO1) / 2, spW, sp.seatDepth, spBase - FOOT, spBase + sp.seatHeight - 0.05, 0.04, white, `${sp.id}-seat-base`));
  group.add(softBox(spS, (seatO0 + seatO1) / 2 + 0.015, spW + 0.03, sp.seatDepth + 0.03, spBase + sp.seatHeight - 0.065, spBase + sp.seatHeight, 0.03, white, `${sp.id}-seat-top`));

  // Pillar shaft behind the seat.
  const pilO0 = sp.o[0];
  const pilO1 = seatO0;
  const pilO = (pilO0 + pilO1) / 2;
  const pilD = pilO1 - pilO0;
  const pilW = spW - 0.14;
  const shaftTop = spBase + sp.pillarHeight - 0.16;
  group.add(softBox(spS, pilO, pilW, pilD, spBase - FOOT, shaftTop, 0.035, white, `${sp.id}-pillar`));
  // Crest: two set-back steps, then a rounded cushion cap up to the crest height.
  const capTop = spBase + sp.crestHeight + 0.06;
  group.add(softBox(spS, pilO, pilW - 0.08, pilD - 0.06, shaftTop - 0.02, shaftTop + 0.1, 0.03, white, `${sp.id}-crest-step`));
  group.add(softBox(spS, pilO, pilW - 0.2, pilD - 0.12, shaftTop + 0.08, shaftTop + 0.2, 0.03, white, `${sp.id}-crest-step-2`));
  group.add(softBox(spS, pilO, pilW - 0.3, pilD - 0.16, shaftTop + 0.17, capTop, Math.min(0.11, (capTop - shaftTop - 0.17) / 2 - 0.005), white, `${sp.id}-crest-cap`));

  // Framed meter hatch on the east face (facing the brick steps): a raised frame and a flush door.
  const hatchS = spS + pilW / 2;
  group.add(softBox(hatchS + 0.012, pilO, 0.03, 0.36, spBase + 0.6, spBase + 1.16, 0.008, whiteTrim, `${sp.id}-meter-frame`));
  group.add(laneBox(hatchS + 0.026, pilO, 0.008, 0.29, spBase + 0.64, spBase + 1.12, hatchDoor, `${sp.id}-meter-door`));
  group.add(laneBox(hatchS + 0.031, pilO + 0.1, 0.006, 0.03, spBase + 0.86, spBase + 0.9, doorHardware, `${sp.id}-meter-lock`));

  // Glazed azulejo set into the lane face, near the top of the shaft.
  const azulejoMat = new THREE.MeshStandardMaterial({ map: azulejoTexture(), roughness: 0.22, metalness: 0.02 });
  group.add(laneBox(spS - pilW * 0.18, pilO1 + 0.008, 0.2, 0.012, shaftTop - 0.3, shaftTop - 0.1, azulejoMat, `${sp.id}-azulejo`));

  // 4. Three steps climbing north just east of the seat pillar (IMG_2442, IMG_3203): white rendered risers,
  // each tread a course of terracotta bricks laid on edge, their ends showing as a row of small headers
  // along the nosing.
  const bs = data.brickSteps;
  const bsS = (bs.s[0] + bs.s[1]) / 2;
  const bsW = bs.s[1] - bs.s[0];
  const bsBase = groundAt(bsS, bs.o[1]);
  const treadDepth = (bs.o[1] - bs.o[0]) / bs.risers;
  const stepRise = bs.totalRise / bs.risers;
  const brickThick = 0.07;
  const treadBrick = brickCourseMaterial(bsW + 0.03);

  for (let i = 0; i < bs.risers; i++) {
    const oFront = bs.o[1] - i * treadDepth;
    const oBack = bs.o[1] - (i + 1) * treadDepth;
    const oMid = (oFront + oBack) / 2;
    const topY = bsBase + (i + 1) * stepRise;
    group.add(softBox(bsS, oMid - 0.01, bsW, treadDepth, bsBase - FOOT, topY - brickThick + 0.005, 0.02, white, `${bs.id}-riser-${i}`));
    group.add(laneBox(bsS, oMid + 0.015, bsW + 0.03, treadDepth + 0.03, topY - brickThick, topY, treadBrick, `${bs.id}-tread-${i}`));
  }
  group.traverse((obj) => {
    obj.userData.noDrape = true;
    obj.userData.structural = true;
  });
  scene.add(group);
}
