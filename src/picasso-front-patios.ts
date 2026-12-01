import * as THREE from "three";
import data from "../data/picasso_front_patios.json";
import { clippedHedge, fanPalm, looseShrub, roundClippedTree, wallClimber } from "./clipped-plants";
import { pointInRing } from "./geom";
import { photoTexture, plasterMaterial, surfaceTexture } from "./materials";
import { siteY } from "./terrain";
import type { Vec2 } from "./types";

/**
 * Marked-out front patio areas, enclosing white walls, piers and Show-details fittings
 * along the west side of Calle de Picasso (terraces 6265501, 6266801 and 6365201;
 * data/picasso_front_patios.json).
 *
 * Outlines are traced from Esri World Imagery zoom 19 against the registry footprints;
 * low rounded white walls, dark timber picket gates, clipped hedges, terracotta entry
 * walks with central grass strips and curved-crest azulejo bench piers follow IMG_3196.jpg.
 */
const [ox, oz] = data.frame.origin;
const [tx, tz] = data.frame.toward;
const frameLen = Math.hypot(tx - ox, tz - oz);
/** Unit vector south-southeast along Calle de Picasso. */
const U: Vec2 = [(tx - ox) / frameLen, (tz - oz) / frameLen];
/** Unit vector east (+o toward the car park, -o west toward the houses). */
const E: Vec2 = [U[1], -U[0]];
const yawAlong = -Math.atan2(U[1], U[0]);
/** Paving stands this far above terrain (matches boundaries.ts and picasso-west-lawn.ts). */
const PAVING = 0.27;

const at = (s: number, o: number): Vec2 => [ox + U[0] * s + E[0] * o, oz + U[1] * s + E[1] * o];

interface PatioSpec {
  id: string;
  name: string;
  terrace: string;
  kind: string;
  s0: number;
  s1: number;
  oFront: number;
  oBack: number;
  recess?: [number, number, number];
  gate?: [number, number];
  openEntry?: boolean;
  apronDepth?: number;
  bench: boolean;
  furniture: string;
  climber?: string | null;
  accent: string;
  northWall: boolean;
  southWall: boolean;
  ring: Vec2[];
}

const patios = data.patios as unknown as PatioSpec[];

/** World Y of a patio surface: level with the adjacent stretch of Calle de Picasso. */
function patioY(p: PatioSpec): number {
  const [px, pz] = at((p.s0 + p.s1) / 2, -0.9);
  return siteY(px, pz) + PAVING - 0.02;
}

/** Rectangle in path (s, o) coordinates as a closed world ring. */
function rectRing(s0: number, s1: number, o0: number, o1: number): Vec2[] {
  return [at(s0, o0), at(s1, o0), at(s1, o1), at(s0, o1)];
}

/** Centre and span [b0, b1] along s of the curved-crest bench-pier, if present. */
function benchInfo(p: PatioSpec): { centreS: number; s0: number; s1: number; southLonger: boolean } | null {
  if (!p.bench || !p.gate || p.kind !== "patio-garden") return null;
  const [gs0, gs1] = p.gate;
  const southLonger = p.s1 - gs1 >= gs0 - p.s0;
  const dir = southLonger ? 1 : -1;
  const centreS = (southLonger ? gs1 : gs0) + dir * 0.96;
  return { centreS, s0: centreS - 0.54, s1: centreS + 0.54, southLonger };
}

/** Compute the solid wall segments for one patio (splitting around gate openings and bench-piers). */
type WallSeg = { a: Vec2; b: Vec2; thickness: number; height: number };

function subtractSpan(spans: [number, number][], cut0: number, cut1: number): [number, number][] {
  const out: [number, number][] = [];
  for (const [a, b] of spans) {
    if (cut1 <= a || cut0 >= b) {
      out.push([a, b]);
    } else {
      if (cut0 - a > 0.18) out.push([a, cut0]);
      if (b - cut1 > 0.18) out.push([cut1, b]);
    }
  }
  return out;
}

function patioWallSegments(p: PatioSpec): WallSeg[] {
  const segs: WallSeg[] = [];
  const isVerge = p.kind === "verge";
  const h = isVerge ? data.wall.vergeHeight : data.wall.height;
  const th = isVerge ? data.wall.vergeThickness : data.wall.thickness;
  const oWall = p.oFront - th / 2;

  // Front wall along Calle de Picasso, split cleanly around the gate opening and bench-pier.
  let spans: [number, number][] = [[p.s0, p.s1]];
  if (p.gate) spans = subtractSpan(spans, p.gate[0], p.gate[1]);
  const bench = benchInfo(p);
  if (bench) spans = subtractSpan(spans, bench.s0, bench.s1);
  for (const [aS, bS] of spans) {
    segs.push({ a: at(aS, oWall), b: at(bS, oWall), thickness: th, height: h });
  }

  // Party / end return walls between adjacent patios or at terrace ends.
  const backAt = (s: number): number => {
    if (p.recess && s >= p.recess[0] - 0.05 && s <= p.recess[1] + 0.05) return p.recess[2];
    return p.oBack;
  };
  if (p.northWall) {
    segs.push({ a: at(p.s0, p.oFront), b: at(p.s0, backAt(p.s0)), thickness: th, height: h });
  }
  if (p.southWall) {
    segs.push({ a: at(p.s1, p.oFront), b: at(p.s1, backAt(p.s1)), thickness: th, height: h });
  }
  return segs;
}

/** Footprint ring of a wall segment for collision and map rendering. */
function wallRing(seg: WallSeg): Vec2[] {
  const dx = seg.b[0] - seg.a[0], dz = seg.b[1] - seg.a[1];
  const len = Math.hypot(dx, dz) || 1;
  const nx = (-dz / len) * (seg.thickness / 2), nz = (dx / len) * (seg.thickness / 2);
  return [
    [seg.a[0] + nx, seg.a[1] + nz],
    [seg.b[0] + nx, seg.b[1] + nz],
    [seg.b[0] - nx, seg.b[1] - nz],
    [seg.a[0] - nx, seg.a[1] - nz],
  ];
}

/** Solid wall and bench-pier footprints for collision (gate openings stay open). */
export function picassoFrontPatioRings(): Vec2[][] {
  const rings: Vec2[][] = [];
  for (const p of patios) {
    for (const seg of patioWallSegments(p)) rings.push(wallRing(seg));
    const bench = benchInfo(p);
    if (bench) rings.push(rectRing(bench.s0, bench.s1, p.oFront - 0.55, p.oFront));
  }
  return rings;
}

/** True when (x, z) lies inside any marked-out Calle de Picasso front patio area. */
export function inPicassoFrontPatios(x: number, z: number): boolean {
  return patios.some((p) => pointInRing(x, z, p.ring as Vec2[]));
}

export type PicassoPatioPlan = {
  lawns: { id: string; name: string; ring: Vec2[] }[];
  aprons: { id: string; name: string; ring: Vec2[] }[];
  walks: { id: string; ring: Vec2[] }[];
  walls: { id: string; ring: Vec2[] }[];
};

/** 2D reference-map plan of the marked-out front patios, terracotta aprons, walks and walls. */
export function picassoFrontPatiosPlan(): PicassoPatioPlan {
  const lawns: PicassoPatioPlan["lawns"] = [];
  const aprons: PicassoPatioPlan["aprons"] = [];
  const walks: PicassoPatioPlan["walks"] = [];
  const walls: PicassoPatioPlan["walls"] = [];

  for (const p of patios) {
    lawns.push({ id: p.id, name: p.name, ring: p.ring as Vec2[] });
    if (p.kind === "patio-garden" && p.apronDepth) {
      aprons.push({
        id: `${p.id}-apron`,
        name: `${p.name} (terracotta apron)`,
        ring: rectRing(p.s0 + 0.15, p.s1 - 0.15, p.oBack, p.oBack + p.apronDepth),
      });
      if (p.gate) {
        const [gs0, gs1] = p.gate;
        walks.push({
          id: `${p.id}-walk`,
          ring: rectRing(gs0 - 0.05, gs1 + 0.05, p.oBack + p.apronDepth - 0.1, p.oFront + 0.06),
        });
      }
    } else if (p.kind === "front-border" && p.gate) {
      const [gs0, gs1] = p.gate;
      walks.push({ id: `${p.id}-walk`, ring: rectRing(gs0, gs1, p.oBack, p.oFront + 0.06) });
    }
    for (const seg of patioWallSegments(p)) {
      walls.push({ id: `${p.id}-wall`, ring: wallRing(seg) });
    }
    const bench = benchInfo(p);
    if (bench) {
      walls.push({ id: `${p.id}-bench`, ring: rectRing(bench.s0, bench.s1, p.oFront - 0.55, p.oFront) });
    }
  }
  return { lawns, aprons, walks, walls };
}

/** Build a flat horizontal polygon mesh at world height y with world-scaled UVs. */
function flatPoly(ring: Vec2[], y: number, repeat: number, material: THREE.Material, name: string): THREE.Mesh {
  const shape = new THREE.Shape(ring.map(([x, z]) => new THREE.Vector2(x, -z)));
  const geom = new THREE.ShapeGeometry(shape);
  geom.rotateX(-Math.PI / 2);
  const pos = geom.attributes.position;
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    uv[i * 2] = pos.getX(i) / repeat;
    uv[i * 2 + 1] = pos.getZ(i) / repeat;
  }
  geom.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  const mesh = new THREE.Mesh(geom, material);
  mesh.position.y = y;
  mesh.name = name;
  mesh.receiveShadow = true;
  return mesh;
}

/** Procedural blue-and-yellow Andalusian azulejo tile plaque (IMG_3196.jpg). */
function azulejoTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const g = canvas.getContext("2d")!;
  g.fillStyle = "#f4f2ea";
  g.fillRect(0, 0, 128, 128);
  g.strokeStyle = "#28508c";
  g.lineWidth = 4;
  g.strokeRect(5, 5, 118, 118);
  g.strokeStyle = "#c9c4b4";
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(64, 4); g.lineTo(64, 124);
  g.moveTo(4, 64); g.lineTo(124, 64);
  g.stroke();
  g.translate(64, 64);
  for (let i = 0; i < 8; i++) {
    g.rotate(Math.PI / 4);
    g.fillStyle = i % 2 === 0 ? "#e2b82a" : "#255090";
    g.beginPath();
    g.moveTo(0, -10);
    g.quadraticCurveTo(14, -26, 0, -48);
    g.quadraticCurveTo(-14, -26, 0, -10);
    g.fill();
  }
  g.fillStyle = "#255090";
  g.beginPath();
  g.arc(0, 0, 11, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = "#f4f2ea";
  g.beginPath();
  g.arc(0, 0, 5, 0, Math.PI * 2);
  g.fill();
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Layout (structural) geometry for Calle de Picasso's marked-out front patios:
 * flat lawn/garden beds, rear terracotta patio aprons, terracotta entry walks,
 * low rounded white enclosing & party walls, gate piers and white bench-piers.
 */
export function addPicassoFrontPatios(scene: THREE.Scene): void {
  const group = new THREE.Group();
  group.name = data.id;
  group.userData.noDrape = true;
  group.userData.structural = true;

  const white = plasterMaterial("#f7f5ee");
  const darkSlot = new THREE.MeshStandardMaterial({ color: "#3d3a35", roughness: 0.95 });
  const turf = new THREE.MeshStandardMaterial({
    color: "#6b8b46",
    map: surfaceTexture("turf"),
    roughness: 1,
    side: THREE.DoubleSide,
  });
  const terra = new THREE.MeshStandardMaterial({
    color: "#c68462",
    map: photoTexture("terracotta"),
    roughness: 0.9,
    side: THREE.DoubleSide,
  });
  const pebble = new THREE.MeshStandardMaterial({ color: "#8c877c", roughness: 0.96, side: THREE.DoubleSide });

  const addBox = (
    cx: number,
    cy: number,
    cz: number,
    lx: number,
    ly: number,
    lz: number,
    rotY: number,
    mat: THREE.Material,
    name: string,
    cast = true,
  ) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(lx, ly, lz), mat);
    mesh.position.set(cx, cy, cz);
    mesh.rotation.y = rotY;
    mesh.name = name;
    mesh.castShadow = cast;
    mesh.receiveShadow = true;
    group.add(mesh);
  };

  for (const p of patios) {
    const y = patioY(p);

    // 1. Marked-out garden / lawn base surface
    group.add(flatPoly(p.ring as Vec2[], y, 1.8, turf, `${p.id}-lawn`));

    // 2. Rear terracotta patio apron + entry walk (photoTexture already scales in metres, so repeat = 1)
    if (p.kind === "patio-garden" && p.apronDepth) {
      const apronRing = rectRing(p.s0 + 0.12, p.s1 - 0.12, p.oBack, p.oBack + p.apronDepth);
      group.add(flatPoly(apronRing, y + 0.014, 1, terra, `${p.id}-apron`));

      if (p.gate) {
        const [gs0, gs1] = p.gate;
        const oApronFront = p.oBack + p.apronDepth;
        const walkRing = rectRing(gs0 - 0.06, gs1 + 0.06, oApronFront - 0.05, p.oFront + 0.06);
        group.add(flatPoly(walkRing, y + 0.016, 1, terra, `${p.id}-walk`));
        // Central grass strip in the entry walk (IMG_3196.jpg) when walk is long enough
        if (p.oFront - oApronFront > 1.3) {
          const midS = (gs0 + gs1) / 2;
          const stripRing = rectRing(midS - 0.16, midS + 0.16, oApronFront + 0.25, p.oFront - 0.12);
          group.add(flatPoly(stripRing, y + 0.02, 1.2, turf, `${p.id}-walk-strip`));
        }
        // Pebble threshold band flush with Calle de Picasso's west edge (o = -0.90)
        const pebRing = rectRing(gs0 - 0.08, gs1 + 0.08, p.oFront - 0.04, p.oFront + 0.06);
        group.add(flatPoly(pebRing, y + 0.018, 0.8, pebble, `${p.id}-threshold`));
      }
    } else if (p.kind === "front-border" && p.gate) {
      const [gs0, gs1] = p.gate;
      group.add(flatPoly(rectRing(gs0, gs1, p.oBack, p.oFront + 0.06), y + 0.016, 1, terra, `${p.id}-walk`));
    }

    // 3. Low rounded-top white enclosing & party walls
    for (const seg of patioWallSegments(p)) {
      const dx = seg.b[0] - seg.a[0], dz = seg.b[1] - seg.a[1];
      const len = Math.hypot(dx, dz);
      if (len < 0.05) continue;
      const mx = (seg.a[0] + seg.b[0]) / 2, mz = (seg.a[1] + seg.b[1]) / 2;
      const rot = -Math.atan2(dz, dx);
      const totalH = seg.height + data.wall.below;
      addBox(mx, y - data.wall.below + totalH / 2, mz, len, totalH, seg.thickness, rot, white, `${p.id}-wall`);
      const cap = new THREE.Mesh(
        new THREE.CylinderGeometry(seg.thickness * 0.5, seg.thickness * 0.5, len, 10),
        white,
      );
      cap.rotation.z = Math.PI / 2;
      cap.rotation.y = rot;
      cap.position.set(mx, y + seg.height, mz);
      cap.name = `${p.id}-wall-cap`;
      cap.castShadow = true;
      cap.receiveShadow = true;
      group.add(cap);
    }

    // 4. Gate piers + drain slot + curved-crest white bench-pier (IMG_3196.jpg)
    if (p.gate && p.kind === "patio-garden") {
      const [gs0, gs1] = p.gate;
      const oWall = p.oFront - data.wall.thickness / 2;
      const pw = data.wall.pierWidth;
      const southLonger = p.s1 - gs1 >= gs0 - p.s0;
      // Clamp pier centres inside [p.s0 + pw/2, p.s1 - pw/2] so piers never overhang the patio boundary.
      const clampS = (s: number) => Math.max(p.s0 + pw / 2, Math.min(p.s1 - pw / 2, s));
      const pierS = clampS(southLonger ? gs0 - pw / 2 : gs1 + pw / 2);
      const benchSideS = clampS(southLonger ? gs1 + pw / 2 : gs0 - pw / 2);

      for (const [ps, ph] of [[pierS, data.wall.pierHeight], [benchSideS, data.wall.height + 0.12]] as const) {
        const [px, pz] = at(ps, oWall);
        const hTot = ph + data.wall.below;
        addBox(px, y - data.wall.below + hTot / 2, pz, pw, hTot, data.wall.thickness + 0.06, yawAlong, white, `${p.id}-pier`);
      }

      // Small recessed drain-slot niche on the east (path-facing) face of the low gate pier (IMG_3196.jpg)
      const pierEastFace = oWall + (data.wall.thickness + 0.06) / 2;
      const [sx, sz] = at(benchSideS, pierEastFace + 0.005);
      addBox(sx, y + 0.18, sz, 0.11, 0.16, 0.025, yawAlong, darkSlot, `${p.id}-drain-slot`, false);

      // Curved-crest white bench-pier beside the gate (replaces that front-wall span, IMG_3196.jpg)
      const bench = benchInfo(p);
      if (bench) {
        const oBackWall = p.oFront - 0.44;
        const [bx, bz] = at(bench.centreS, oBackWall);
        // Seat block facing east toward the path (front edge flush with oFront = -0.96, clear of path at -0.90)
        const [seatX, seatZ] = at(bench.centreS, p.oFront - 0.17);
        const seatH = 0.42 + data.wall.below;
        addBox(seatX, y - data.wall.below + seatH / 2, seatZ, 1.04, seatH, 0.34, yawAlong, white, `${p.id}-bench-seat`);
        // Back wall with gentle arched crest
        const backShape = new THREE.Shape();
        backShape.moveTo(-0.54, -data.wall.below);
        backShape.lineTo(0.54, -data.wall.below);
        backShape.lineTo(0.54, 0.88);
        backShape.quadraticCurveTo(0.28, 0.90, 0.18, 1.06);
        backShape.quadraticCurveTo(0, 1.18, -0.18, 1.06);
        backShape.quadraticCurveTo(-0.28, 0.90, -0.54, 0.88);
        backShape.closePath();
        const backGeom = new THREE.ExtrudeGeometry(backShape, { depth: 0.22, bevelEnabled: false, curveSegments: 14 });
        backGeom.translate(0, 0, -0.11);
        const backMesh = new THREE.Mesh(backGeom, white);
        backMesh.position.set(bx, y, bz);
        backMesh.rotation.y = yawAlong;
        backMesh.name = `${p.id}-bench-back`;
        backMesh.castShadow = true;
        backMesh.receiveShadow = true;
        group.add(backMesh);
      }
    }
  }

  scene.add(group);
}

/**
 * Show-details layer for Calle de Picasso's front patios (queued in detailSteps in src/slice.ts,
 * kept off Layout): dark timber picket gates, clipped hedges inside the low white walls,
 * azulejo tile plaques on the bench-piers, patio furniture/planters, accent planting and lanterns.
 */
export function addPicassoFrontPatioDetails(into: THREE.Object3D): void {
  const group = new THREE.Group();
  group.name = `${data.id}-details`;
  group.userData.noDrape = true;

  const timber = new THREE.MeshStandardMaterial({ color: "#4a3322", roughness: 0.88 });
  const iron = new THREE.MeshStandardMaterial({ color: "#232528", roughness: 0.55, metalness: 0.45 });
  const terracottaPot = new THREE.MeshStandardMaterial({ color: "#b66442", roughness: 0.85 });
  const glass = new THREE.MeshStandardMaterial({ color: "#d6e2e0", roughness: 0.2, metalness: 0.15, transparent: true, opacity: 0.72 });
  const cream = new THREE.MeshStandardMaterial({ color: "#ede6d6", roughness: 0.85 });
  const warmGlow = new THREE.MeshStandardMaterial({ color: "#fff1c6", emissive: "#e8b44c", emissiveIntensity: 0.45, roughness: 0.4 });
  const azulejoMat = new THREE.MeshStandardMaterial({ map: azulejoTexture(), roughness: 0.35 });

  const addMesh = (mesh: THREE.Object3D, name: string) => {
    mesh.name = name;
    group.add(mesh);
  };

  for (let idx = 0; idx < patios.length; idx++) {
    const p = patios[idx];
    const y = patioY(p);
    const seedBase = 7100 + idx * 137;

    // 1. Dark timber picket gate in each gate opening (IMG_3196.jpg)
    if (p.gate && !p.openEntry) {
      const [gs0, gs1] = p.gate;
      const gw = Math.max(0.7, gs1 - gs0 - 0.1);
      const gm = (gs0 + gs1) / 2;
      const [gx, gz] = at(gm, p.oFront - data.wall.thickness * 0.55);
      const gate = new THREE.Group();
      gate.position.set(gx, y, gz);
      gate.rotation.y = yawAlong;

      const gateH = 0.88;
      const pickets = 7;
      for (let i = 0; i < pickets; i++) {
        const px = -gw / 2 + 0.06 + (gw - 0.12) * (i / (pickets - 1));
        const picket = new THREE.Mesh(new THREE.BoxGeometry(0.065, gateH, 0.028), timber);
        picket.position.set(px, gateH / 2 + 0.04, 0);
        picket.castShadow = true;
        gate.add(picket);
      }
      for (const ry of [0.22, 0.70]) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(gw - 0.04, 0.055, 0.036), timber);
        rail.position.set(0, ry, -0.02);
        rail.castShadow = true;
        gate.add(rail);
      }
      const latch = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.04, 0.05), iron);
      latch.position.set(gw / 2 - 0.08, 0.68, 0.02);
      gate.add(latch);
      addMesh(gate, `${p.id}-picket-gate`);
    }

    // 2. Clipped dark-green hedges seated behind the front wall (IMG_3196.jpg)
    const hedgeDepth = p.kind === "verge" ? 0.42 : 0.62;
    const hedgeHeight = p.kind === "verge" ? 0.58 : 0.96;
    const oHedge = p.oFront - data.wall.thickness - hedgeDepth / 2 + 0.04;
    let hedgeSpans: [number, number][] = [[p.s0 + 0.18, p.s1 - 0.18]];
    if (p.gate) hedgeSpans = subtractSpan(hedgeSpans, p.gate[0] - 0.16, p.gate[1] + 0.16);
    const bench = benchInfo(p);
    if (bench) hedgeSpans = subtractSpan(hedgeSpans, bench.s0 - 0.06, bench.s1 + 0.06);

    for (let si = 0; si < hedgeSpans.length; si++) {
      const [startS, endS] = hedgeSpans[si];
      const hLen = endS - startS;
      if (hLen < 0.45) continue;
      const [hx, hz] = at((startS + endS) / 2, oHedge);
      const hedge = clippedHedge({
        length: hLen,
        depth: hedgeDepth,
        height: hedgeHeight,
        seed: seedBase + si * 29,
        clip: 4.5,
        density: 220,
        leaf: "glossy",
        leafSize: [0.11, 0.15],
        greens: ["#2e5324", "#3b652c", "#497534", "#23401c"],
        inside: "#1d3517",
      });
      hedge.position.set(hx, y + 0.08, hz);
      hedge.rotation.y = yawAlong;
      addMesh(hedge, `${p.id}-hedge-${si}`);
    }

    // 3. Azulejo tile plaque on the curved-crest bench-pier + wrought-iron pier lantern
    if (p.gate && p.kind === "patio-garden") {
      const [gs0, gs1] = p.gate;
      const pw = data.wall.pierWidth;
      const southLonger = p.s1 - gs1 >= gs0 - p.s0;
      if (bench) {
        // Flush on the east face of bench-back (o = oFront - 0.44 + 0.11 = oFront - 0.33)
        const [bx, bz] = at(bench.centreS, p.oFront - 0.32);
        const tile = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.36, 0.02), azulejoMat);
        tile.position.set(bx, y + 0.72, bz);
        tile.rotation.y = yawAlong;
        addMesh(tile, `${p.id}-azulejo`);
      }

      const pierS = Math.max(p.s0 + pw / 2, Math.min(p.s1 - pw / 2, southLonger ? gs0 - pw / 2 : gs1 + pw / 2));
      const [lx, lz] = at(pierS, p.oFront - data.wall.thickness / 2);
      const lantern = new THREE.Group();
      lantern.position.set(lx, y + data.wall.pierHeight, lz);
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.035, 0.12, 8), iron);
      stem.position.y = 0.06;
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.055, 0.18, 6), warmGlow);
      body.position.y = 0.20;
      const roof = new THREE.Mesh(new THREE.ConeGeometry(0.115, 0.09, 6), iron);
      roof.position.y = 0.33;
      lantern.add(stem, body, roof);
      addMesh(lantern, `${p.id}-lantern`);
    }

    // 4. Rear patio furniture & terracotta planters (on patio-garden aprons)
    if (p.kind === "patio-garden" && p.apronDepth) {
      const apronO = p.oBack + p.apronDepth * 0.52;
      const midS = p.gate
        ? (p.s1 - p.gate[1] >= p.gate[0] - p.s0 ? (p.gate[1] + p.s1) / 2 : (p.s0 + p.gate[0]) / 2)
        : (p.s0 + p.s1) / 2;

      if (p.furniture === "bistro") {
        const [fx, fz] = at(midS, apronO);
        const set = new THREE.Group();
        set.position.set(fx, y + 0.02, fz);
        set.rotation.y = yawAlong;
        const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.72, 8), iron);
        ped.position.y = 0.36;
        const base = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 0.03, 12), iron);
        base.position.y = 0.015;
        const top = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.03, 16), glass);
        top.position.y = 0.73;
        top.castShadow = true;
        set.add(ped, base, top);
        for (const side of [-1, 1]) {
          const ch = new THREE.Group();
          ch.position.set(side * 0.66, 0, 0);
          ch.rotation.y = side > 0 ? Math.PI : 0;
          const seat = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.04, 0.42), cream);
          seat.position.y = 0.44;
          seat.castShadow = true;
          const back = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.44, 0.42), iron);
          back.position.set(-0.20, 0.66, 0);
          back.castShadow = true;
          ch.add(seat, back);
          for (const lx of [-0.18, 0.18]) for (const lz of [-0.18, 0.18]) {
            const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.44, 6), iron);
            leg.position.set(lx, 0.22, lz);
            ch.add(leg);
          }
          set.add(ch);
        }
        addMesh(set, `${p.id}-bistro`);
      }

      const potPositions: [number, number, number][] = p.furniture === "pots"
        ? [[midS - 0.75, apronO, 0.24], [midS, apronO + 0.15, 0.30], [midS + 0.8, apronO - 0.1, 0.22]]
        : [[midS + 1.15, apronO - 0.25, 0.26]];
      for (let pi = 0; pi < potPositions.length; pi++) {
        const [ps, po, rad] = potPositions[pi];
        if (ps < p.s0 + 0.35 || ps > p.s1 - 0.35) continue;
        const [px, pz] = at(ps, po);
        const pot = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad * 0.72, rad * 1.45, 10), terracottaPot);
        pot.position.set(px, y + 0.02 + rad * 0.72, pz);
        pot.castShadow = true;
        addMesh(pot, `${p.id}-pot-${pi}`);
        const plant = looseShrub({
          width: rad * 2.2,
          depth: rad * 2.2,
          height: rad * 2.0,
          seed: seedBase + 200 + pi * 17,
          leaf: "small",
          leafSize: [0.09, 0.12],
          greens: ["#39642c", "#4d7c38"],
          flowers: { count: 16, colour: pi % 2 === 0 ? "#d94356" : "#f0a23a", size: 0.08 },
        });
        plant.position.set(px, y + 0.02 + rad * 1.35, pz);
        addMesh(plant, `${p.id}-pot-plant-${pi}`);
      }
    }

    // 5. Accent planting (tree in m1 matching aerial canopy, fan palms, yuccas, climbers)
    const gardenMidS = p.gate
      ? (p.s1 - p.gate[1] >= p.gate[0] - p.s0 ? (p.gate[1] + p.s1) / 2 : (p.s0 + p.gate[0]) / 2)
      : (p.s0 + p.s1) / 2;
    const gardenMidO = (p.oFront - 0.8 + (p.oBack + (p.apronDepth ?? 0))) / 2;

    if (p.accent === "tree") {
      const shallow = p.kind === "front-border";
      const oTree = shallow ? (p.oFront + p.oBack) / 2 : Math.max(p.oBack + 1.2, Math.min(p.oFront - 1.1, -5.2));
      const sTree = shallow ? p.s0 + 1.8 : p.s0 + 2.8;
      const [tx0, tz0] = at(sTree, oTree);
      const tree = roundClippedTree(
        shallow
          ? { trunk: 1.25, crown: 1.35, crownHeight: 1.45, seed: seedBase + 31 }
          : { trunk: 1.85, crown: 2.35, crownHeight: 2.1, seed: seedBase + 31 },
      );
      tree.position.set(tx0, y, tz0);
      addMesh(tree, `${p.id}-tree`);
    } else if (p.accent === "fan-palm") {
      const [fx0, fz0] = at(gardenMidS, gardenMidO);
      const palm = fanPalm({ width: 1.5, depth: 1.5, height: 1.65, seed: seedBase + 41 });
      palm.position.set(fx0, y, fz0);
      addMesh(palm, `${p.id}-fan-palm`);
    } else if (p.accent === "yucca" || p.accent === "shrub") {
      const [sx0, sz0] = at(gardenMidS, gardenMidO);
      const shrub = looseShrub({
        width: 1.15,
        depth: 1.15,
        height: 1.05,
        seed: seedBase + 53,
        leaf: p.accent === "yucca" ? "narrow" : "glossy",
        leafSize: p.accent === "yucca" ? [0.08, 0.28] : [0.11, 0.16],
        greens: ["#325b2a", "#467436", "#588642"],
        flowers: p.accent === "shrub" ? { count: 22, colour: "#c64b7c", size: 0.09 } : undefined,
      });
      shrub.position.set(sx0, y, sz0);
      addMesh(shrub, `${p.id}-accent`);
    }

    if (p.climber) {
      // wallClimber spreads along local +X (0..length) and projects along local +Z.
      // Rotating by yawAlong + Math.PI points local +Z east (+E, into the patio) and local +X along -U.
      const climbLen = Math.min(3.0, (p.s1 - p.s0) * 0.44);
      const startS = Math.min(p.s1 - 0.35, Math.max(p.s0 + climbLen + 0.35, gardenMidS + climbLen / 2));
      const [cx0, cz0] = at(startS, p.oBack + 0.06);
      const climber = wallClimber({
        length: climbLen,
        height: 2.1,
        depth: 0.32,
        seed: seedBase + 71,
        flowers: 34,
        flowerColour: p.climber === "bougainvillea" ? "#c92b6b" : undefined,
      });
      climber.position.set(cx0, y + 0.35, cz0);
      climber.rotation.y = yawAlong + Math.PI;
      addMesh(climber, `${p.id}-climber`);
    }
  }

  into.add(group);
}
