import { Vector3 as Vec, type Material } from "three";
import carPark from "../../../../data/picasso_car_park.json";
import entranceDetails from "../../../../data/picasso_entrance_details.json";
import serviceFrontage from "../../../../data/picasso_service_frontage.json";
import serviceRoad from "../../../../data/picasso_service_road.json";
import forecourt from "../../../../data/picasso_forecourt.json";
import beachLane from "../../../../data/picasso_beach_lane.json";
import lawnWall from "../../../../data/picasso_lawn_wall.json";
import frontPatios from "../../../../data/picasso_front_patios.json";
import cervantesEastDetails from "../../../../data/cervantes_east_details.json";
import laneEdges from "../../../../data/cervantes_lane_edges.json";
import skeleton from "../../../../public/map/skeleton.json";
import { REGISTRY } from "../../data/registry";
import { pilotMaterial } from "../../render/materials/common";
import {
  bbox,
  clamp,
  frameFrom,
  lerp,
  pointInPoly,
  polyCentroid,
  signedArea,
  toWorld,
  type Frame,
  type P2,
} from "../../util/geom";
import type { MeshBuilder, V3 } from "../../util/mesh";
import { moulding, slab } from "../../util/solid";
import { rod } from "../W1/forms";
import { point as cervantesPt } from "../W1/plan";
import type { X3Mats } from "./materials";
import { beachPt, servicePt, toB0, WALL_FRAME, WALL_LENGTH, x3Y } from "./plan";

interface SkelBuilding {
  id: string;
  floors?: number;
  ring: P2[];
  holes?: P2[][];
}

const REGISTRY_IDS = new Set(REGISTRY.map((b) => b.id));
const CUSTOM_BUILDING_IDS = new Set([
  "6465301UF1366N_part2",
  "6465301UF1366N_part3",
  "6465301UF1366N_part4",
  "6465801UF1366N_part2",
  "6465801UF1366N_part3",
]);

const p3 = (x: number, y: number, z: number): V3 => [x, y, z];
const v3 = (x: number, y: number, z: number): Vec => new Vec(x, y, z);

/**
 * Identical X3 lime-plaster appearance with `mat.name = "x3-plaster-clean"` so `X3/index.ts`
 * sets `castShadow = false, receiveShadow = true`. Pairing this outer shell with an inset
 * shadow-caster core eliminates grazing PCSS self-shadow striping on long walls and facades
 * while preserving 100% real cast and received shadows.
 */
function makePlasterCleanMat(): Material {
  const mat = pilotMaterial({
    key: "x3-plaster-clean",
    surface: `
vec3 x3CleanBounce(vec3 albedo, vec3 wn, float strength) {
  float up = clamp(wn.y * 0.5 + 0.5, 0.0, 1.0);
  float warm = max(uSkyWarm, smoothstep(0.32, 0.14, uSunDir.y));
  vec3 skyMid = vec3(0.115, 0.138, 0.172);
  vec3 gndMid = vec3(0.155, 0.138, 0.114);
  vec3 skyGold = vec3(0.175, 0.122, 0.074);
  vec3 gndGold = vec3(0.195, 0.125, 0.068);
  vec3 skyCol = mix(skyMid, skyGold, warm);
  vec3 gndCol = mix(gndMid, gndGold, warm);
  float sunScale = mix(clamp(uSunDir.y * 1.15 + 0.45, 0.55, 1.15), 0.72, warm);
  return albedo * mix(gndCol, skyCol, up) * (strength * sunScale);
}
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float broad = fbm3(wp * 0.36);
  float fine = vnoise(wp * 7.0);
  vec3 warm = mix(vec3(0.90, 0.88, 0.83), vec3(0.96, 0.94, 0.90), broad);
  float foot = smoothstep(0.0, 0.22, uv.y);
  warm *= mix(0.82, 1.0, foot) * (0.97 + 0.05 * fine);
  s.albedo = warm;
  s.emissive = x3CleanBounce(s.albedo, wn, 1.08);
  s.rough = 0.87;
  s.height = 0.0005 * fine + 0.0003 * broad;
  return s;
}`,
  });
  mat.name = "x3-plaster-clean";
  return mat;
}

function cleanRing(raw: P2[]): P2[] {
  const out: P2[] = [];
  for (const pt of raw) {
    const prev = out[out.length - 1];
    if (!prev || Math.hypot(pt[0] - prev[0], pt[1] - prev[1]) > 0.02) {
      out.push([pt[0], pt[1]]);
    }
  }
  while (out.length > 1) {
    const a = out[0];
    const b = out[out.length - 1];
    if (Math.hypot(a[0] - b[0], a[1] - b[1]) <= 0.02) out.pop();
    else break;
  }
  return out;
}

function orientRing(ring: P2[], cw: boolean): P2[] {
  const area = signedArea(ring);
  return (area > 0) === cw ? ring : [...ring].reverse();
}

function isConvexRing(ring: P2[]): boolean {
  if (ring.length < 3 || ring.length > 10) return false;
  let sign = 0;
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i];
    const b = ring[(i + 1) % ring.length];
    const c = ring[(i + 2) % ring.length];
    const cross = (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]);
    if (Math.abs(cross) < 1e-4) continue;
    const s = cross > 0 ? 1 : -1;
    if (sign === 0) sign = s;
    else if (sign !== s) return false;
  }
  return sign !== 0;
}

function minGroundOf(pts: P2[]): number {
  let m = Infinity;
  for (const [x, z] of pts) m = Math.min(m, x3Y(x, z));
  return Number.isFinite(m) ? m : -1.0;
}

/**
 * Watertight oriented rectangular solid with vertical UVs referenced to `groundRef`.
 * `ux, uz` is the unit axis along length `lu`; perpendicular is `vx = -uz, vz = ux` (right-hand side).
 * All 6 faces are closed and outward-facing.
 */
function orientedSolid(
  mesh: MeshBuilder,
  cx: number,
  cz: number,
  ux: number,
  uz: number,
  lu: number,
  lv: number,
  y0: number,
  y1: number,
  groundRef = y0,
): void {
  if (lu <= 1e-4 || lv <= 1e-4 || y1 <= y0) return;
  const vx = -uz;
  const vz = ux;
  const hu = lu * 0.5;
  const hv = lv * 0.5;
  const pt = (a: number, b: number): P2 => [cx + ux * a + vx * b, cz + uz * a + vz * b];
  const p00 = pt(-hu, -hv);
  const p10 = pt(hu, -hv);
  const p11 = pt(hu, hv);
  const p01 = pt(-hu, hv);
  const vo = y0 - groundRef;
  // Side faces: a->b horizontal left-to-right seen from outside, a->d vertical up => uv.y = height above groundRef.
  const side = (a: P2, b: P2) =>
    mesh.quad(p3(a[0], y0, a[1]), p3(b[0], y0, b[1]), p3(b[0], y1, b[1]), p3(a[0], y1, a[1]), 0, vo);
  side(p10, p00); // -v face
  side(p11, p10); // +u face
  side(p01, p11); // +v face
  side(p00, p01); // -u face
  // Top (+y) & bottom (-y)
  mesh.quad(
    p3(p00[0], y1, p00[1]),
    p3(p01[0], y1, p01[1]),
    p3(p11[0], y1, p11[1]),
    p3(p10[0], y1, p10[1]),
  );
  mesh.quad(
    p3(p10[0], y0, p10[1]),
    p3(p11[0], y0, p11[1]),
    p3(p01[0], y0, p01[1]),
    p3(p00[0], y0, p00[1]),
  );
}

/**
 * Watertight wall segment between `a` and `b` with sloping base/top and vertical UVs referenced to `groundRef`.
 * `leftMat` (optional) allows a distinct interior material (e.g. bin store grey dado) on the -across (left) face,
 * and `rightMat` on the +across (right) face when looking from `a` toward `b`.
 */
function wallBlock(
  mesh: MeshBuilder,
  a: P2,
  b: P2,
  thick: number,
  y0A: number,
  y1A: number,
  y0B = y0A,
  y1B = y1A,
  groundRef = Math.min(y0A, y0B),
  leftMesh: MeshBuilder = mesh,
  rightMesh: MeshBuilder = mesh,
): void {
  const dx = b[0] - a[0];
  const dz = b[1] - a[1];
  const len = Math.hypot(dx, dz);
  if (len < 0.01 || y1A <= y0A || y1B <= y0B) return;
  const ux = dx / len;
  const uz = dz / len;
  // Left looking a->b is (uz, -ux), right is (-uz, ux)
  const hx = (-uz * thick) * 0.5;
  const hz = (ux * thick) * 0.5;
  const aL: P2 = [a[0] - hx, a[1] - hz];
  const aR: P2 = [a[0] + hx, a[1] + hz];
  const bL: P2 = [b[0] - hx, b[1] - hz];
  const bR: P2 = [b[0] + hx, b[1] + hz];
  const voA = y0A - groundRef;
  const voB = y0B - groundRef;

  // Left face (-across): looking from left toward wall, right is a->b reversed (bL -> aL)
  leftMesh.quadUV(
    p3(bL[0], y0B, bL[1]),
    p3(aL[0], y0A, aL[1]),
    p3(aL[0], y1A, aL[1]),
    p3(bL[0], y1B, bL[1]),
    [0, voB],
    [len, voA],
    [len, y1A - groundRef],
    [0, y1B - groundRef],
  );
  // Right face (+across): looking from right toward wall, left-to-right is aR -> bR
  rightMesh.quadUV(
    p3(aR[0], y0A, aR[1]),
    p3(bR[0], y0B, bR[1]),
    p3(bR[0], y1B, bR[1]),
    p3(aR[0], y1A, aR[1]),
    [0, voA],
    [len, voB],
    [len, y1B - groundRef],
    [0, y1A - groundRef],
  );
  // End cap at a (-u)
  mesh.quadUV(
    p3(aL[0], y0A, aL[1]),
    p3(aR[0], y0A, aR[1]),
    p3(aR[0], y1A, aR[1]),
    p3(aL[0], y1A, aL[1]),
    [0, voA],
    [thick, voA],
    [thick, y1A - groundRef],
    [0, y1A - groundRef],
  );
  // End cap at b (+u)
  mesh.quadUV(
    p3(bR[0], y0B, bR[1]),
    p3(bL[0], y0B, bL[1]),
    p3(bL[0], y1B, bL[1]),
    p3(bR[0], y1B, bR[1]),
    [0, voB],
    [thick, voB],
    [thick, y1B - groundRef],
    [0, y1B - groundRef],
  );
  // Top face (+y)
  mesh.quad(
    p3(aL[0], y1A, aL[1]),
    p3(aR[0], y1A, aR[1]),
    p3(bR[0], y1B, bR[1]),
    p3(bL[0], y1B, bL[1]),
  );
  // Bottom face (-y)
  mesh.quad(
    p3(bL[0], y0B, bL[1]),
    p3(bR[0], y0B, bR[1]),
    p3(aR[0], y0A, aR[1]),
    p3(aL[0], y0A, aL[1]),
  );
}

/** Chamfered coping cap running along `a -> b` from `yTopA` to `yTopB`. */
function copingCap(
  mesh: MeshBuilder,
  a: P2,
  b: P2,
  baseWidth: number,
  yTopA: number,
  yTopB = yTopA,
  height = 0.08,
): void {
  const dx = b[0] - a[0];
  const dz = b[1] - a[1];
  const len = Math.hypot(dx, dz);
  if (len < 0.01) return;
  const ux = dx / len;
  const uz = dz / len;
  const rx = -uz;
  const rz = ux;
  const extend = 0.02;
  const pa: P2 = [a[0] - ux * extend, a[1] - uz * extend];
  const pb: P2 = [b[0] + ux * extend, b[1] + uz * extend];
  const hb = baseWidth * 0.5;
  const ht = baseWidth * 0.34;
  const mid = height * 0.42;
  // Lower drip skirt
  moulding(mesh, [
    [
      p3(pa[0] - rx * hb, yTopA, pa[1] - rz * hb),
      p3(pa[0] - rx * hb, yTopA + mid, pa[1] - rz * hb),
      p3(pa[0] + rx * hb, yTopA + mid, pa[1] + rz * hb),
      p3(pa[0] + rx * hb, yTopA, pa[1] + rz * hb),
    ],
    [
      p3(pb[0] - rx * hb, yTopB, pb[1] - rz * hb),
      p3(pb[0] - rx * hb, yTopB + mid, pb[1] - rz * hb),
      p3(pb[0] + rx * hb, yTopB + mid, pb[1] + rz * hb),
      p3(pb[0] + rx * hb, yTopB, pb[1] + rz * hb),
    ],
  ]);
  // Upper chamfered bevel
  moulding(mesh, [
    [
      p3(pa[0] - rx * hb, yTopA + mid, pa[1] - rz * hb),
      p3(pa[0] - rx * ht, yTopA + height, pa[1] - rz * ht),
      p3(pa[0] + rx * ht, yTopA + height, pa[1] + rz * ht),
      p3(pa[0] + rx * hb, yTopA + mid, pa[1] + rz * hb),
    ],
    [
      p3(pb[0] - rx * hb, yTopB + mid, pb[1] - rz * hb),
      p3(pb[0] - rx * ht, yTopB + height, pb[1] - rz * ht),
      p3(pb[0] + rx * ht, yTopB + height, pb[1] + rz * ht),
      p3(pb[0] + rx * hb, yTopB + mid, pb[1] + rz * hb),
    ],
  ]);
}

/** Extrude a closed polygon (with optional holes) as a solid with guaranteed outward-facing normals and ground-referenced UVs. */
function extrudePoly(
  wallMesh: MeshBuilder,
  roofMesh: MeshBuilder,
  rawOuter: P2[],
  y0: number,
  y1: number,
  rawHoles: P2[][] = [],
  groundRef = y0,
): void {
  const outer = cleanRing(rawOuter);
  const outerArea = signedArea(outer);
  if (outer.length < 3 || Math.abs(outerArea) < 0.1 || y1 <= y0) return;

  // In XZ (+x east, +z south), signedArea > 0 is clockwise seen from +Y.
  // For CW edge p -> q, quad(q_bot, p_bot, p_top, q_top) has CCW winding and outward normal (+dz, 0, -dx).
  const cwOuter = outerArea > 0 ? outer : [...outer].reverse();
  const ccwHoles = rawHoles
    .map(cleanRing)
    .filter((h) => h.length >= 3 && Math.abs(signedArea(h)) > 0.05)
    .map((h) => (signedArea(h) < 0 ? h : [...h].reverse()));

  roofMesh.horizontal(cwOuter, y1, true, undefined, ccwHoles);
  wallMesh.horizontal(cwOuter, y0, false, undefined, ccwHoles);

  const vo = y0 - groundRef;
  const emitWalls = (ring: P2[], expectCw: boolean) => {
    const area = signedArea(ring);
    const oriented = (area > 0) === expectCw ? ring : [...ring].reverse();
    for (let i = 0; i < oriented.length; i++) {
      const p = oriented[i];
      const q = oriented[(i + 1) % oriented.length];
      if (Math.hypot(q[0] - p[0], q[1] - p[1]) < 1e-4) continue;
      wallMesh.quad(
        p3(q[0], y0, q[1]),
        p3(p[0], y0, p[1]),
        p3(p[0], y1, p[1]),
        p3(q[0], y1, q[1]),
        0,
        vo,
      );
    }
  };

  emitWalls(cwOuter, true);
  for (const hole of ccwHoles) emitWalls(hole, false);
}

/** Add a pitched hipped terracotta roof for convex rings, or stepped overhanging eaves + parapet for concave rings. */
function addTerracottaRoof(
  roofMesh: MeshBuilder,
  eavesMesh: MeshBuilder,
  rawOuter: P2[],
  yTop: number,
  rawHoles: P2[][] = [],
): void {
  const outer = cleanRing(rawOuter);
  if (outer.length < 3 || Math.abs(signedArea(outer)) < 0.25) return;
  const cw = orientRing(outer, true);
  const ccwHoles = rawHoles
    .map(cleanRing)
    .filter((h) => h.length >= 3 && Math.abs(signedArea(h)) > 0.1)
    .map((h) => orientRing(h, false));

  // Terracotta eaves fascia along every outer edge
  for (let i = 0; i < cw.length; i++) {
    const p = cw[i];
    const q = cw[(i + 1) % cw.length];
    const dx = q[0] - p[0];
    const dz = q[1] - p[1];
    const len = Math.hypot(dx, dz);
    if (len < 0.1) continue;
    // Outward normal for CW ring edge p->q is (dz, -dx)/len
    const nx = dz / len;
    const nz = -dx / len;
    const midX = (p[0] + q[0]) * 0.5 + nx * 0.06;
    const midZ = (p[1] + q[1]) * 0.5 + nz * 0.06;
    orientedSolid(eavesMesh, midX, midZ, dx / len, dz / len, len + 0.16, 0.24, yTop - 0.06, yTop + 0.14);
  }

  if (ccwHoles.length === 0 && isConvexRing(cw)) {
    const [cx, cz] = polyCentroid(cw);
    const eavesY = yTop + 0.12;
    const peakY = yTop + 0.72;
    const inner: P2[] = cw.map(([x, z]) => [lerp(x, cx, 0.34), lerp(z, cz, 0.34)]);
    const outerEaves: P2[] = cw.map(([x, z]) => {
      const dx = x - cx;
      const dz = z - cz;
      const d = Math.hypot(dx, dz) || 1;
      return [x + (dx / d) * 0.14, z + (dz / d) * 0.14];
    });
    for (let i = 0; i < cw.length; i++) {
      const j = (i + 1) % cw.length;
      roofMesh.quad(
        p3(outerEaves[j][0], eavesY, outerEaves[j][1]),
        p3(outerEaves[i][0], eavesY, outerEaves[i][1]),
        p3(inner[i][0], peakY, inner[i][1]),
        p3(inner[j][0], peakY, inner[j][1]),
      );
    }
    roofMesh.horizontal(inner, peakY, true);
  } else {
    extrudePoly(roofMesh, roofMesh, cw, yTop + 0.02, yTop + 0.24, ccwHoles);
  }
}

/** Place a recessed window with dark glass, wooden shutters, and plaster sill on a wall face. */
function addShutteredWindow(
  mats: X3Mats,
  batch: (m: Material) => MeshBuilder,
  cx: number,
  cz: number,
  tx: number,
  tz: number,
  nx: number,
  nz: number,
  ySill: number,
  w: number,
  h: number,
  shutters = true,
): void {
  const glass = batch(mats.base.glass);
  const timber = batch(mats.base.timberDark);
  const plaster = batch(mats.plaster);
  // Dark glazing + surround proud by 0.025 m
  orientedSolid(glass, cx + nx * 0.02, cz + nz * 0.02, tx, tz, w, 0.04, ySill + 0.04, ySill + h - 0.04);
  // Frame surround (head, sill, jambs, centre mullion)
  orientedSolid(timber, cx + nx * 0.032, cz + nz * 0.032, tx, tz, w + 0.06, 0.05, ySill, ySill + 0.05);
  orientedSolid(timber, cx + nx * 0.032, cz + nz * 0.032, tx, tz, w + 0.06, 0.05, ySill + h - 0.05, ySill + h);
  for (const s of [-0.5, 0, 0.5]) {
    orientedSolid(
      timber,
      cx + tx * (s * w) + nx * 0.035,
      cz + tz * (s * w) + nz * 0.035,
      tx,
      tz,
      0.045,
      0.05,
      ySill + 0.04,
      ySill + h - 0.04,
    );
  }
  // Plaster sill
  orientedSolid(plaster, cx + nx * 0.055, cz + nz * 0.055, tx, tz, w + 0.14, 0.11, ySill - 0.05, ySill + 0.01);
  // Open flank wooden shutters
  if (shutters) {
    const sw = w * 0.44;
    for (const side of [-1, 1]) {
      const off = side * (w * 0.5 + sw * 0.5 + 0.03);
      orientedSolid(
        timber,
        cx + tx * off + nx * 0.04,
        cz + tz * off + nz * 0.04,
        tx,
        tz,
        sw,
        0.04,
        ySill + 0.02,
        ySill + h - 0.02,
      );
    }
  }
}

/** Framed strictly BLANK plaque (no text, names, or house numbers). */
function addBlankPlaque(
  frameMat: Material,
  faceMat: Material,
  batch: (m: Material) => MeshBuilder,
  cx: number,
  cz: number,
  tx: number,
  tz: number,
  nx: number,
  nz: number,
  yCenter: number,
  w: number,
  h: number,
  depth = 0.035,
): void {
  orientedSolid(
    batch(frameMat),
    cx + nx * (depth * 0.5),
    cz + nz * (depth * 0.5),
    tx,
    tz,
    w + 0.05,
    depth,
    yCenter - h * 0.5 - 0.025,
    yCenter + h * 0.5 + 0.025,
  );
  orientedSolid(
    batch(faceMat),
    cx + nx * (depth + 0.012),
    cz + nz * (depth + 0.012),
    tx,
    tz,
    w,
    0.024,
    yCenter - h * 0.5,
    yCenter + h * 0.5,
  );
}

/**
 * Slim opaque inset shadow-caster core tucked deeply inside a `plasterClean` wall run.
 * Keeps `castShadow = true` shadows onto roads/pavements/car-park while staying well behind
 * the outer plaster face so zero grazing PCSS self-shadow striping appears.
 */
function addWallShadowCore(
  shadowMesh: MeshBuilder,
  a: P2,
  b: P2,
  outerThick: number,
  y0A: number,
  y1A: number,
  y0B = y0A,
  y1B = y1A,
): void {
  const dx = b[0] - a[0];
  const dz = b[1] - a[1];
  const len = Math.hypot(dx, dz);
  if (len < 0.16) return;
  const topA = y1A - 0.08;
  const topB = y1B - 0.08;
  if (topA <= y0A + 0.05 || topB <= y0B + 0.05) return;
  const endInset = Math.min(0.06, len * 0.15);
  const ux = dx / len;
  const uz = dz / len;
  const ia: P2 = [a[0] + ux * endInset, a[1] + uz * endInset];
  const ib: P2 = [b[0] - ux * endInset, b[1] - uz * endInset];
  const coreThick = Math.max(0.02, outerThick - 0.22);
  wallBlock(shadowMesh, ia, ib, coreThick, y0A, topA, y0B, topB);
}

/** Compute an inward-inset CW polygon ring for an inset building shadow-caster core. */
function insetRing(rawOuter: P2[], dist: number): P2[] | null {
  const cleaned = cleanRing(rawOuter);
  const origArea = Math.abs(signedArea(cleaned));
  if (cleaned.length < 3 || origArea < 1.0) return null;
  const cw = orientRing(cleaned, true);
  const n = cw.length;
  const out: P2[] = [];
  for (let i = 0; i < n; i++) {
    const prev = cw[(i - 1 + n) % n];
    const curr = cw[i];
    const next = cw[(i + 1) % n];
    const d0x = curr[0] - prev[0];
    const d0z = curr[1] - prev[1];
    const l0 = Math.hypot(d0x, d0z);
    const d1x = next[0] - curr[0];
    const d1z = next[1] - curr[1];
    const l1 = Math.hypot(d1x, d1z);
    if (l0 < 1e-4 || l1 < 1e-4) return null;
    // CW outward normal is (dz, -dx)/l -> inward normal is (-dz, dx)/l
    const in0x = -d0z / l0;
    const in0z = d0x / l0;
    const in1x = -d1z / l1;
    const in1z = d1x / l1;
    const mx = in0x + in1x;
    const mz = in0z + in1z;
    const ml = Math.hypot(mx, mz);
    if (ml < 1e-3) {
      out.push([curr[0] + in0x * dist, curr[1] + in0z * dist]);
    } else {
      const ux = mx / ml;
      const uz = mz / ml;
      const denom = ux * in0x + uz * in0z;
      const scale = clamp(dist / Math.max(0.35, denom), dist * 0.5, dist * 2.4);
      out.push([curr[0] + ux * scale, curr[1] + uz * scale]);
    }
  }
  const newArea = signedArea(out);
  if (newArea < Math.max(0.25, origArea * 0.2)) return null;
  for (const pt of out) {
    if (!pointInPoly(pt[0], pt[1], cw)) return null;
  }
  return out;
}

/** Opaque inset shadow-caster core tucked `inset` m inside a `plasterClean` building footprint. */
function addPolyShadowCore(
  shadowMesh: MeshBuilder,
  rawOuter: P2[],
  y0: number,
  y1: number,
  inset = 0.14,
): void {
  const topY = y1 - 0.08;
  if (topY <= y0 + 0.1) return;
  const shrunk = insetRing(rawOuter, inset) ?? insetRing(rawOuter, inset * 0.65);
  if (shrunk) {
    extrudePoly(shadowMesh, shadowMesh, shrunk, y0, topY);
    return;
  }
  // Fallback for very complex/narrow concave footprints: inward-shifted thin shadow blades per edge
  const cw = orientRing(cleanRing(rawOuter), true);
  for (let i = 0; i < cw.length; i++) {
    const a = cw[i];
    const b = cw[(i + 1) % cw.length];
    const dx = b[0] - a[0];
    const dz = b[1] - a[1];
    const len = Math.hypot(dx, dz);
    if (len < 0.6) continue;
    const inX = -dz / len;
    const inZ = dx / len;
    const ux = dx / len;
    const uz = dz / len;
    const pa: P2 = [a[0] + ux * 0.2 + inX * inset, a[1] + uz * 0.2 + inZ * inset];
    const pb: P2 = [b[0] - ux * 0.2 + inX * inset, b[1] - uz * 0.2 + inZ * inset];
    if (pointInPoly((pa[0] + pb[0]) * 0.5, (pa[1] + pb[1]) * 0.5, cw)) {
      wallBlock(shadowMesh, pa, pb, 0.04, y0, topY);
    }
  }
}

/**
 * Single outward-facing flat textured quad with exact flat normal `(nx, 0, nz)` and clean `0..1` UVs
 * (guaranteed right-side-up and left-to-right non-mirrored when viewed from front `+n`).
 */
function addSignQuad(
  mesh: MeshBuilder,
  cx: number,
  cz: number,
  nx: number,
  nz: number,
  yCenter: number,
  w: number,
  h: number,
): void {
  const nl = Math.hypot(nx, nz) || 1;
  const onx = nx / nl;
  const onz = nz / nl;
  // Viewer looking along -n sees right = (-n) x (+y) = (onz, 0, -onx)
  const rx = onz;
  const rz = -onx;
  const hw = w * 0.5;
  const hh = h * 0.5;
  const bl = p3(cx - rx * hw, yCenter - hh, cz - rz * hw);
  const br = p3(cx + rx * hw, yCenter - hh, cz + rz * hw);
  const tr = p3(cx + rx * hw, yCenter + hh, cz + rz * hw);
  const tl = p3(cx - rx * hw, yCenter + hh, cz - rz * hw);
  mesh.quadUV(bl, br, tr, tl, [0, 0], [1, 0], [1, 1], [0, 1]);
}

/**
 * Public municipal/commercial landmark sign (`mats.sign(kind)`) mounted cleanly proud of a wall face
 * with optional slim solid frame/backing behind it. NEVER use for villa resident plaques.
 */
function addSignBoard(
  mats: X3Mats,
  batch: (m: Material) => MeshBuilder,
  kind: Parameters<X3Mats["sign"]>[0],
  wallX: number,
  wallZ: number,
  nx: number,
  nz: number,
  yCenter: number,
  w: number,
  h: number,
  proud = 0.024,
  frameMat?: Material,
  border = 0.025,
): void {
  const nl = Math.hypot(nx, nz) || 1;
  const onx = nx / nl;
  const onz = nz / nl;
  const rx = onz;
  const rz = -onx;
  if (frameMat) {
    const thick = Math.max(0.014, proud - 0.004);
    orientedSolid(
      batch(frameMat),
      wallX + onx * (thick * 0.5 + 0.002),
      wallZ + onz * (thick * 0.5 + 0.002),
      rx,
      rz,
      w + border * 2,
      thick,
      yCenter - h * 0.5 - border,
      yCenter + h * 0.5 + border,
    );
  }
  addSignQuad(batch(mats.sign(kind)), wallX + onx * proud, wallZ + onz * proud, onx, onz, yCenter, w, h);
}

/** Dark timber & cast-iron Mediterranean park bench (IMG_3098 left plaza walkway). */
function addMediterraneanParkBench(
  mats: X3Mats,
  batch: (m: Material) => MeshBuilder,
  cx: number,
  cz: number,
  faceX: number,
  faceZ: number,
  groundY: number,
): void {
  const fl = Math.hypot(faceX, faceZ) || 1;
  const fx = faceX / fl;
  const fz = faceZ / fl;
  // Tangent along bench length
  const tx = -fz;
  const tz = fx;
  const iron = batch(mats.base.ironBlack);
  const wood = batch(mats.base.timberDark);
  const benchLen = 1.65;

  // Cast-iron end legs, seat brackets, armrests & backrest stanchions (grounded -0.06 m)
  for (const side of [-0.72, 0.72]) {
    const sx = cx + tx * side;
    const sz = cz + tz * side;
    // Front & rear legs
    orientedSolid(iron, sx + fx * 0.2, sz + fz * 0.2, tx, tz, 0.055, 0.06, groundY - 0.06, groundY + 0.44);
    orientedSolid(iron, sx - fx * 0.22, sz - fz * 0.22, tx, tz, 0.055, 0.06, groundY - 0.06, groundY + 0.44);
    // Seat side rail & scrolled armrest
    orientedSolid(iron, sx - fx * 0.01, sz - fz * 0.01, tx, tz, 0.05, 0.48, groundY + 0.41, groundY + 0.46);
    orientedSolid(iron, sx + fx * 0.02, sz + fz * 0.02, tx, tz, 0.045, 0.42, groundY + 0.61, groundY + 0.65);
    orientedSolid(iron, sx + fx * 0.2, sz + fz * 0.2, tx, tz, 0.045, 0.045, groundY + 0.44, groundY + 0.63);
    // Slightly reclined backrest stanchion
    rod(
      iron,
      v3(sx - fx * 0.22, groundY + 0.42, sz - fz * 0.22),
      v3(sx - fx * 0.31, groundY + 0.86, sz - fz * 0.31),
      0.022,
      0.018,
      6,
    );
  }
  // Centre iron under-seat tie bar
  orientedSolid(iron, cx, cz, tx, tz, benchLen - 0.16, 0.04, groundY + 0.38, groundY + 0.42);
  // 4 horizontal dark-timber seat slats
  for (const fOff of [0.18, 0.06, -0.06, -0.18]) {
    orientedSolid(wood, cx + fx * fOff, cz + fz * fOff, tx, tz, benchLen, 0.085, groundY + 0.44, groundY + 0.475);
  }
  // 3 slightly reclined dark-timber backrest slats
  for (const [bOff, by] of [
    [-0.24, 0.56],
    [-0.27, 0.69],
    [-0.3, 0.82],
  ] as [number, number][]) {
    orientedSolid(wood, cx + fx * bOff, cz + fz * bOff, tx, tz, benchLen, 0.045, groundY + by - 0.04, groundY + by + 0.04);
  }
}

/** 1100 L wheeled grey municipal refuse dumpster (IMG_3105 beside left service shed). */
function addWheeledDumpster(
  mats: X3Mats,
  batch: (m: Material) => MeshBuilder,
  cx: number,
  cz: number,
  ux: number,
  uz: number,
  length = 1.36,
  width = 1.02,
  height = 1.32,
): void {
  const grey = batch(mats.greyBin);
  const dark = batch(mats.base.ironBlack);
  const steel = batch(mats.base.steel);
  const g = x3Y(cx, cz);
  const vx = -uz;
  const vz = ux;
  const wheelR = 0.1;
  // 4 black caster wheels
  for (const su of [-length * 0.38, length * 0.38]) {
    for (const sv of [-width * 0.36, width * 0.36]) {
      const wx = cx + ux * su + vx * sv;
      const wz = cz + uz * su + vz * sv;
      orientedSolid(dark, wx, wz, ux, uz, 0.18, 0.08, g - 0.01, g + wheelR * 2);
    }
  }
  // Main ribbed grey hopper body
  const y0 = g + wheelR * 1.8;
  const y1 = g + height - 0.14;
  orientedSolid(grey, cx, cz, ux, uz, length, width, y0, y1, g);
  // Moulded top rim collar & vertical reinforcement ribs
  orientedSolid(grey, cx, cz, ux, uz, length + 0.08, width + 0.08, y1 - 0.08, y1 + 0.02, g);
  for (const su of [-length * 0.28, 0, length * 0.28]) {
    orientedSolid(grey, cx + ux * su, cz + uz * su, ux, uz, 0.06, width + 0.05, y0 + 0.08, y1 - 0.08, g);
  }
  // Curved dark-grey/black flip lid crown
  orientedSolid(dark, cx, cz, ux, uz, length + 0.04, width + 0.04, y1 + 0.02, y1 + 0.12);
  orientedSolid(dark, cx, cz, ux, uz, length - 0.08, width - 0.14, y1 + 0.12, g + height);
  // Side steel trunnion lifting lugs
  for (const side of [-1, 1]) {
    orientedSolid(
      steel,
      cx + ux * (side * (length * 0.5 + 0.05)),
      cz + uz * (side * (length * 0.5 + 0.05)),
      ux,
      uz,
      0.08,
      0.08,
      y1 - 0.24,
      y1 - 0.16,
    );
  }
}

/** Arched dark-glazed window with green iron grille bars (used on the North Entrance Gatehouse). */
function addArchedGrilledWindow(
  mats: X3Mats,
  batch: (m: Material) => MeshBuilder,
  cx: number,
  cz: number,
  tx: number,
  tz: number,
  nx: number,
  nz: number,
  ySill: number,
  w: number,
  h: number,
): void {
  const plaster = batch(mats.plaster);
  const glass = batch(mats.base.glass);
  const timber = batch(mats.base.timberDark);
  const iron = batch(mats.base.ironGreen);

  const r = w * 0.5;
  const springY = ySill + h - r;
  // Lower rectangular glass + upper semicircular arch fan (built in vertical strips for clean solid relief)
  const strips = 10;
  for (let i = 0; i < strips; i++) {
    const t0 = -r + (w * i) / strips;
    const t1 = -r + (w * (i + 1)) / strips;
    const tm = (t0 + t1) * 0.5;
    const archH = Math.sqrt(Math.max(0, r * r - tm * tm));
    const sw = t1 - t0 + 0.004;
    orientedSolid(
      glass,
      cx + tx * tm + nx * 0.02,
      cz + tz * tm + nz * 0.02,
      tx,
      tz,
      sw,
      0.04,
      ySill + 0.03,
      springY + archH,
    );
    // Arch extrados trim
    const outerR = r + 0.07;
    const outerH = Math.sqrt(Math.max(0, outerR * outerR - tm * tm));
    orientedSolid(
      plaster,
      cx + tx * tm + nx * 0.04,
      cz + tz * tm + nz * 0.04,
      tx,
      tz,
      sw + 0.01,
      0.06,
      springY + archH,
      springY + outerH,
    );
  }
  // Jamb frames and sill
  orientedSolid(plaster, cx + nx * 0.06, cz + nz * 0.06, tx, tz, w + 0.2, 0.12, ySill - 0.07, ySill + 0.02);
  for (const side of [-1, 1]) {
    orientedSolid(
      timber,
      cx + tx * (side * (r + 0.02)) + nx * 0.03,
      cz + tz * (side * (r + 0.02)) + nz * 0.03,
      tx,
      tz,
      0.05,
      0.05,
      ySill,
      springY,
    );
  }
  // Green iron vertical grille bars + 2 horizontal crossbars + arched top bar
  const barOut = 0.065;
  for (const frac of [-0.72, -0.36, 0, 0.36, 0.72]) {
    const t = frac * r;
    const topY = springY + Math.sqrt(Math.max(0, r * r - t * t)) - 0.02;
    rod(
      iron,
      v3(cx + tx * t + nx * barOut, ySill + 0.01, cz + tz * t + nz * barOut),
      v3(cx + tx * t + nx * barOut, topY, cz + tz * t + nz * barOut),
      0.012,
      0.012,
      6,
    );
  }
  for (const ry of [ySill + 0.35, springY]) {
    rod(
      iron,
      v3(cx - tx * r + nx * barOut, ry, cz - tz * r + nz * barOut),
      v3(cx + tx * r + nx * barOut, ry, cz + tz * r + nz * barOut),
      0.012,
      0.012,
      6,
    );
  }
}

/** Crisp dark-recessed Andalusian arched window with plaster reveal jambs, arched drip hood and sill (IMG_3131). */
function addRecessedArchedWindow(
  mats: X3Mats,
  batch: (m: Material) => MeshBuilder,
  cx: number,
  cz: number,
  tx: number,
  tz: number,
  nx: number,
  nz: number,
  ySill: number,
  w: number,
  h: number,
  archRiseRatio = 0.22,
): void {
  const plaster = batch(mats.plaster);
  const glass = batch(mats.base.glass);
  const ironBlack = batch(mats.base.ironBlack);
  const timber = batch(mats.base.timberDark);

  const hw = w * 0.5;
  const archRise = Math.min(hw, h * archRiseRatio);
  const springY = ySill + h - archRise;
  const strips = 10;

  for (let i = 0; i < strips; i++) {
    const t0 = -hw + (w * i) / strips;
    const t1 = -hw + (w * (i + 1)) / strips;
    const tm = (t0 + t1) * 0.5;
    const sw = t1 - t0 + 0.004;
    const u = tm / hw;
    const archY = springY + archRise * Math.sqrt(Math.max(0, 1 - u * u));
    // Deep matte dark recess cavity
    orientedSolid(
      ironBlack,
      cx + tx * tm + nx * 0.018,
      cz + tz * tm + nz * 0.018,
      tx,
      tz,
      sw,
      0.036,
      ySill + 0.02,
      archY,
    );
    // Dark recessed glazing slightly in front of back shadow box
    orientedSolid(
      glass,
      cx + tx * tm + nx * 0.032,
      cz + tz * tm + nz * 0.032,
      tx,
      tz,
      sw,
      0.022,
      ySill + 0.05,
      archY - 0.03,
    );
    // Proud white plaster arched drip hood
    const outerHw = hw + 0.08;
    const outerU = tm / outerHw;
    const outerArchY = springY + (archRise + 0.08) * Math.sqrt(Math.max(0, 1 - outerU * outerU));
    orientedSolid(
      plaster,
      cx + tx * tm + nx * 0.048,
      cz + tz * tm + nz * 0.048,
      tx,
      tz,
      sw + 0.012,
      0.08,
      archY,
      outerArchY,
    );
  }
  // Proud plaster jamb reveals flanking the dark recess
  for (const side of [-1, 1]) {
    orientedSolid(
      plaster,
      cx + tx * (side * (hw + 0.045)) + nx * 0.042,
      cz + tz * (side * (hw + 0.045)) + nz * 0.042,
      tx,
      tz,
      0.09,
      0.075,
      ySill,
      springY + 0.02,
    );
    orientedSolid(
      timber,
      cx + tx * (side * (hw - 0.02)) + nx * 0.038,
      cz + tz * (side * (hw - 0.02)) + nz * 0.038,
      tx,
      tz,
      0.036,
      0.035,
      ySill + 0.03,
      springY,
    );
  }
  // Centre dark timber mullion
  orientedSolid(timber, cx + nx * 0.04, cz + nz * 0.04, tx, tz, 0.036, 0.035, ySill + 0.03, ySill + h - 0.04);
  // Crisp overhanging plaster sill + subtle shadow underside
  orientedSolid(plaster, cx + nx * 0.06, cz + nz * 0.06, tx, tz, w + 0.2, 0.12, ySill - 0.055, ySill + 0.015);
  orientedSolid(ironBlack, cx + nx * 0.04, cz + nz * 0.04, tx, tz, w + 0.14, 0.04, ySill - 0.075, ySill - 0.055);
}

// ---------------------------------------------------------------------------
// 1. Long white east car-park wall (IMG_3125, 3129, 3124)
// ---------------------------------------------------------------------------
/** White planter wall under the Cervantes hedge (IMG_2444, IMG_3202), from data/cervantes_lane_edges.json. */
function buildThujaPlanter(mats: X3Mats, batch: (m: Material) => MeshBuilder): void {
  const bed = laneEdges.planters.find((b) => b.id === "cervantes-east-north-thuja-planter");
  if (!bed) throw new Error("Cervantes thuja planter is missing from data/cervantes_lane_edges.json");
  const wall = batch(mats.plaster);
  const soil = batch(mats.base.soil);
  const [s0, s1] = bed.s;
  const h = bed.wall * 0.5;
  const near = bed.o[0] - h;
  const far = bed.o[1] + h;
  const mid = (near + far) * 0.5;
  const run = (from: P2, to: P2, mesh: MeshBuilder, width: number, height: number) => {
    const a = cervantesPt(from[0], from[1]) as P2;
    const b = cervantesPt(to[0], to[1]) as P2;
    const ga = x3Y(a[0], a[1]);
    const gb = x3Y(b[0], b[1]);
    wallBlock(mesh, a, b, width, ga - 0.3, ga + height, gb - 0.3, gb + height);
  };
  run([s0, near], [s1, near], wall, bed.wall, bed.height);
  run([s0, far], [s1, far], wall, bed.wall, bed.height);
  run([s0 + h, near - h], [s0 + h, far + h], wall, bed.wall, bed.height);
  run([s1 - h, near - h], [s1 - h, far + h], wall, bed.wall, bed.height);
  run([s0 + h, mid], [s1 - h, mid], soil, Math.abs(near - far) - bed.wall, bed.height - 0.06);
}

function buildLongCarParkWall(
  mats: X3Mats,
  batch: (m: Material) => MeshBuilder,
  plasterClean: MeshBuilder,
): void {
  const ironBlack = batch(mats.base.ironBlack);
  const steel = batch(mats.base.steel);
  const [wallN, wallS] = carPark.wall.points as [P2, P2];
  const topY = toB0(carPark.wall.top); // +2.03 m
  const thick = 0.26;
  const segCount = Math.max(1, Math.round(WALL_LENGTH / 12));

  // One continuous face: separate blocks leave hairline cracks that show sunlit end caps at every joint.
  const wx = (wallS[0] - wallN[0]) / WALL_LENGTH;
  const wz = (wallS[1] - wallN[1]) / WALL_LENGTH;
  const stations = Array.from({ length: segCount + 1 }, (_, i) => {
    const t = i / segCount;
    const x = lerp(wallN[0], wallS[0], t);
    const z = lerp(wallN[1], wallS[1], t);
    const h = thick * 0.5;
    return { u: t * WALL_LENGTH, g: x3Y(x, z), left: [x + wz * h, z - wx * h] as P2, right: [x - wz * h, z + wx * h] as P2 };
  });
  const face = (p: P2, gp: number, up: number, q: P2, gq: number, uq: number) =>
    plasterClean.quadUV(
      p3(p[0], gp - 0.3, p[1]),
      p3(q[0], gq - 0.3, q[1]),
      p3(q[0], topY, q[1]),
      p3(p[0], topY, p[1]),
      [up, -0.3],
      [uq, -0.3],
      [uq, topY - gq],
      [up, topY - gp],
    );
  for (let i = 0; i < segCount; i++) {
    const a = stations[i];
    const b = stations[i + 1];
    face(b.left, b.g, b.u, a.left, a.g, a.u);
    face(a.right, a.g, a.u, b.right, b.g, b.u);
  }
  const first = stations[0];
  const last = stations[segCount];
  face(first.left, first.g, 0, first.right, first.g, thick);
  face(last.right, last.g, 0, last.left, last.g, thick);
  copingCap(plasterClean, wallN, wallS, thick + 0.08, topY, topY, 0.09);
  // A hidden core throws the wall's shadow. One piece, so no light leaks between sections.
  const foot = Math.min(...stations.map((s) => s.g)) - 0.3;
  addWallShadowCore(batch(mats.plaster), wallN, wallS, thick, foot, topY);

  // 5 recessed dark square drainage/vent cutouts near the south foot on the road (+e) face (IMG_3124)
  const tx = WALL_FRAME.ax;
  const tz = WALL_FRAME.az;
  const nx = -WALL_FRAME.cx; // +e road side
  const nz = -WALL_FRAME.cz;
  for (const s of [-2.5, -3.25, -4.0, -4.75, -5.5]) {
    const [wx, wz] = servicePt(s, thick * 0.5);
    const g = x3Y(wx, wz);
    const y0 = g + 0.16;
    const size = 0.24;
    // Plaster recess surround
    orientedSolid(plasterClean, wx + nx * 0.01, wz + nz * 0.01, tx, tz, size + 0.07, 0.03, y0 - 0.035, y0 + size + 0.035);
    // Dark recessed aperture
    orientedSolid(ironBlack, wx + nx * 0.022, wz + nz * 0.022, tx, tz, size, 0.024, y0, y0 + size);
    // Two horizontal steel vent slats
    for (const fy of [0.33, 0.67]) {
      orientedSolid(
        steel,
        wx + nx * 0.034,
        wz + nz * 0.034,
        tx,
        tz,
        size - 0.02,
        0.014,
        y0 + size * fy - 0.01,
        y0 + size * fy + 0.01,
      );
    }
  }
}

// ---------------------------------------------------------------------------
// 2. North Entrance Gatehouse, Wing Walls, Plinth & Juan Gris Mouth Wall
// ---------------------------------------------------------------------------
function buildNorthEntrance(
  mats: X3Mats,
  batch: (m: Material) => MeshBuilder,
  plasterClean: MeshBuilder,
): void {
  const plaster = batch(mats.plaster);
  const terracotta = batch(mats.base.terracotta);
  const ring = carPark.gatehouse.ring as P2[];
  const [gcx, gcz] = polyCentroid(ring);
  const gBase = x3Y(gcx, gcz);
  const gMin = minGroundOf(ring);
  const yTop = gBase + carPark.gatehouse.height; // +2.9 m

  // Gatehouse main whitewashed body + parapet + terracotta eaves trim
  extrudePoly(plasterClean, plasterClean, ring, gMin - 0.3, yTop, [], gBase);
  addPolyShadowCore(plaster, ring, gMin - 0.3, yTop, 0.14);
  const cwRing = orientRing(cleanRing(ring), true);
  for (let i = 0; i < cwRing.length; i++) {
    const a = cwRing[i];
    const b = cwRing[(i + 1) % cwRing.length];
    const dx = b[0] - a[0];
    const dz = b[1] - a[1];
    const len = Math.hypot(dx, dz);
    const nx = dz / len;
    const nz = -dx / len;
    // Terracotta eaves band
    orientedSolid(
      terracotta,
      (a[0] + b[0]) * 0.5 + nx * 0.05,
      (a[1] + b[1]) * 0.5 + nz * 0.05,
      dx / len,
      dz / len,
      len + 0.16,
      0.16,
      yTop - 0.14,
      yTop - 0.03,
    );
    // Flat parapet coping rim
    copingCap(plasterClean, a, b, 0.3, yTop, yTop, 0.1);
  }

  // Two arched dark-glazed windows with green iron grilles (data/picasso_entrance_details.json)
  for (const win of entranceDetails.windows) {
    const a = ring[win.face[0]];
    const b = ring[win.face[1]];
    const dx = b[0] - a[0];
    const dz = b[1] - a[1];
    const len = Math.hypot(dx, dz);
    const tx = dx / len;
    const tz = dz / len;
    // Outward normal pointing away from centroid
    let nx = dz / len;
    let nz = -dx / len;
    const mx = lerp(a[0], b[0], win.along);
    const mz = lerp(a[1], b[1], win.along);
    if ((mx - gcx) * nx + (mz - gcz) * nz < 0) {
      nx = -nx;
      nz = -nz;
    }
    addArchedGrilledWindow(mats, batch, mx, mz, tx, tz, nx, nz, gBase + win.sill, win.width, win.height);
  }

  // Blank framed plaque right of the north-east window (keep strictly blank)
  {
    const pl = entranceDetails.plaque;
    const a = ring[pl.face[0]];
    const b = ring[pl.face[1]];
    const dx = b[0] - a[0];
    const dz = b[1] - a[1];
    const len = Math.hypot(dx, dz);
    const tx = dx / len;
    const tz = dz / len;
    let nx = dz / len;
    let nz = -dx / len;
    const mx = lerp(a[0], b[0], pl.along);
    const mz = lerp(a[1], b[1], pl.along);
    if ((mx - gcx) * nx + (mz - gcz) * nz < 0) {
      nx = -nx;
      nz = -nz;
    }
    addBlankPlaque(
      mats.base.ceramicWhite,
      mats.base.ceramicBlue,
      batch,
      mx,
      mz,
      tx,
      tz,
      nx,
      nz,
      gBase + pl.y,
      pl.width,
      pl.height,
    );
  }

  // Low sloping wing walls tapering 1.6 m -> 0.7 m
  for (const w of entranceDetails.wings) {
    const a = w.from as P2;
    const b = w.to as P2;
    const ga = x3Y(a[0], a[1]);
    const gb = x3Y(b[0], b[1]);
    wallBlock(
      plasterClean,
      a,
      b,
      w.thickness,
      ga - 0.3,
      ga + w.heights[0],
      gb - 0.3,
      gb + w.heights[1],
      Math.min(ga, gb),
    );
    copingCap(plasterClean, a, b, w.thickness + 0.06, ga + w.heights[0], gb + w.heights[1], 0.07);
    addWallShadowCore(plaster, a, b, w.thickness, ga - 0.3, ga + w.heights[0], gb - 0.3, gb + w.heights[1]);
  }

  // Whitewashed CALLE DE PICASSO street-name plinth at (-116.38, -59.44): 1.35 x 0.95 x 0.35 m (IMG_3131)
  {
    const [px, pz] = entranceDetails.plinth.at as P2;
    const [fnx, fnz] = entranceDetails.plinth.face as P2;
    const fl = Math.hypot(fnx, fnz) || 1;
    const nx = fnx / fl;
    const nz = fnz / fl;
    const tx = -nz;
    const tz = nx;
    const g = x3Y(px, pz);
    const w = entranceDetails.plinth.width; // 1.35 m
    const h = entranceDetails.plinth.height; // 0.95 m
    const d = entranceDetails.plinth.depth; // 0.35 m
    orientedSolid(plasterClean, px, pz, tx, tz, w, d, g - 0.3, g + h, g);
    // Inset shadow core inside plinth
    orientedSolid(plaster, px, pz, tx, tz, w - 0.16, d - 0.16, g - 0.3, g + h - 0.06, g);
    // Chamfered plaster cap
    orientedSolid(plasterClean, px, pz, tx, tz, w + 0.08, d + 0.08, g + h, g + h + 0.06, g);
    // Public municipal street sign CALLE DE PICASSO (+0.02 m proud of front plaster face, clean 0..1 UVs)
    addSignBoard(
      mats,
      batch,
      "picasso",
      px + nx * (d * 0.5),
      pz + nz * (d * 0.5),
      nx,
      nz,
      g + h - 0.21,
      1.14,
      0.24,
      0.02,
      mats.base.ceramicWhite,
      0.012,
    );
  }

  // Whitewashed notice pillar set back along the narrow entry planter (-111.8, -64.1), slimmed to 0.38 x 0.38 x 1.55 m
  {
    const pil = entranceDetails.pillar;
    const [px, pz]: P2 = [-111.8, -64.1];
    const [fnx, fnz] = pil.face as P2;
    const fl = Math.hypot(fnx, fnz) || 1;
    const nx = fnx / fl;
    const nz = fnz / fl;
    const tx = -nz;
    const tz = nx;
    const gBase = x3Y(px, pz) + 0.22; // seated on narrow entry planter soil
    const size = 0.38;
    const h = 1.55;
    orientedSolid(plaster, px, pz, tx, tz, size, size, gBase - 0.5, gBase + h, gBase);
    // Overhanging white plaster cap
    orientedSolid(plaster, px, pz, tx, tz, size + 0.07, size + 0.07, gBase + h, gBase + h + 0.055, gBase);
    // Strictly BLANK upper white notice sheet + lower blank blue plate facing the entry lane
    const faceX = px + nx * (size * 0.5);
    const faceZ = pz + nz * (size * 0.5);
    addBlankPlaque(
      mats.base.ironBlack,
      mats.base.ceramicWhite,
      batch,
      faceX,
      faceZ,
      tx,
      tz,
      nx,
      nz,
      gBase + h * 0.68,
      size * 0.72,
      0.22,
      0.018,
    );
    addBlankPlaque(
      mats.base.ceramicWhite,
      mats.disabledBlue,
      batch,
      faceX,
      faceZ,
      tx,
      tz,
      nx,
      nz,
      gBase + h * 0.48,
      size * 0.66,
      0.13,
      0.018,
    );
  }

  // Continuous curved Juan Gris / Calle Loira perimeter wall (IMG_3131, data/loira_boundary.json) + CALLE DE JUAN GRIS ceramic sign + wall planter + CCTV pole
  {
    const jgPts: P2[] = [
      [-153.0, -43.0],
      [-138.0, -52.0],
      [-129.0, -57.1],
      [-121.6, -61.2],
      [-119.9, -62.28],
      [-118.4, -63.2],
      [-117.1, -64.15],
      [-115.8, -65.25],
      [-113.6, -66.3],
    ];
    for (let i = 0; i + 1 < jgPts.length; i++) {
      const a = jgPts[i];
      const b = jgPts[i + 1];
      const ga = x3Y(a[0], a[1]);
      const gb = x3Y(b[0], b[1]);
      const topA = ga + 2.05;
      const topB = gb + 2.05;
      wallBlock(plasterClean, a, b, 0.26, ga - 0.35, topA, gb - 0.35, topB, Math.min(ga, gb));
      copingCap(plasterClean, a, b, 0.32, topA, topB, 0.07);
      addWallShadowCore(plaster, a, b, 0.26, ga - 0.35, topA, gb - 0.35, topB);
    }
    const jg = entranceDetails.juanGrisMouth;
    const [nx, nz] = jg.plaque.face as P2;
    const tx = -nz;
    const tz = nx;
    const [pqx, pqz] = jg.plaque.at as P2;
    const gPq = x3Y(pqx, pqz);
    // Clean solid flat ceramic street plaque CALLE DE JUAN GRIS (+0.025 m proud of wall face at +0.13 m, facing X3C)
    addSignBoard(
      mats,
      batch,
      "juangris",
      pqx + nx * 0.13,
      pqz + nz * 0.13,
      nx,
      nz,
      gPq + jg.plaque.y + 0.14,
      jg.plaque.width,
      jg.plaque.height,
      0.025,
      mats.base.ceramicWhite,
      0.012,
    );
    // Wall-mounted white planter beneath the street plaque
    const [plx, plz] = jg.planter.at as P2;
    const gPl = x3Y(plx, plz);
    orientedSolid(
      plasterClean,
      plx,
      plz,
      tx,
      tz,
      jg.planter.width,
      jg.planter.depth,
      gPl - 0.25,
      gPl + jg.planter.height,
      gPl,
    );
    orientedSolid(
      batch(mats.base.soil),
      plx,
      plz,
      tx,
      tz,
      jg.planter.width - 0.14,
      jg.planter.depth - 0.14,
      gPl + jg.planter.height - 0.04,
      gPl + jg.planter.height + 0.02,
    );
    // Galvanised CCTV pole beside the plaque
    const [cx, cz] = jg.cctv.at as P2;
    const gC = x3Y(cx, cz);
    const steel = batch(mats.base.steel);
    rod(steel, v3(cx, gC - 0.2, cz), v3(cx, gC + jg.cctv.poleHeight + 0.6, cz), 0.025, 0.022, 8);
    orientedSolid(
      batch(mats.base.painted),
      cx + nx * 0.1,
      cz + nz * 0.1,
      tx,
      tz,
      0.14,
      0.16,
      gC + jg.cctv.poleHeight + 0.48,
      gC + jg.cctv.poleHeight + 0.6,
    );
  }

  // Bright white 2-storey Mediterranean villa closing the north end of Calle Pintor Picasso across Calle Bolivia (IMG_3125, IMG_3129)
  {
    const ironBlack = batch(mats.base.ironBlack);
    const glass = batch(mats.base.glass);
    // Parallel to Calle Bolivia (-108.34, -73.47) -> (-87.74, -82.37): unit ENE tangent (0.918, -0.397)
    const bolA: P2 = [-108.34, -73.47];
    const tx = 0.918;
    const tz = -0.397;
    const nnx = -0.397; // NNW into north block behind Calle Bolivia
    const nnz = -0.918;
    const snx = -nnx; // SSE facing directly down Calle Pintor Picasso toward X3G/X3H
    const snz = -nnz;
    const bolPt = (s: number, nNnw: number): P2 => [bolA[0] + tx * s + nnx * nNnw, bolA[1] + tz * s + nnz * nNnw];

    // Low white boundary garden wall along the north kerb of Calle Bolivia (4.4 m NNW of centreline)
    const gwA = bolPt(4.0, 4.4);
    const gwB = bolPt(30.5, 4.4);
    const gwa = x3Y(gwA[0], gwA[1]);
    const gwb = x3Y(gwB[0], gwB[1]);
    wallBlock(plasterClean, gwA, gwB, 0.26, gwa - 0.7, gwa + 1.25, gwb - 0.7, gwb + 1.25, Math.min(gwa, gwb));
    copingCap(plasterClean, gwA, gwB, 0.32, gwa + 1.25, gwb + 1.25, 0.06);
    addWallShadowCore(plaster, gwA, gwB, 0.26, gwa - 0.7, gwa + 1.25, gwb - 0.7, gwb + 1.25);

    // Main bright white plaster 2-storey block behind the garden wall (front face at nNnw = 6.8 m, depth = 8.5 m)
    // Lowered foundation to bGround - 1.0 (Reviewer B polish note) for zero ground gap across Calle Bolivia slope
    const bCenter = bolPt(17.5, 11.05);
    const bGround = x3Y(bCenter[0], bCenter[1]);
    const bW = 24.0;
    const bD = 8.5;
    const bH = 7.4;
    orientedSolid(plasterClean, bCenter[0], bCenter[1], tx, tz, bW, bD, bGround - 1.0, bGround + bH, bGround);
    orientedSolid(plaster, bCenter[0], bCenter[1], tx, tz, bW - 0.32, bD - 0.32, bGround - 1.0, bGround + bH - 0.1, bGround);
    // Flat parapet + coping cap along SSE front & return faces
    const pFL = bolPt(17.5 - bW * 0.5, 6.8);
    const pFR = bolPt(17.5 + bW * 0.5, 6.8);
    const pBL = bolPt(17.5 - bW * 0.5, 15.3);
    const pBR = bolPt(17.5 + bW * 0.5, 15.3);
    const parTop = bGround + bH + 0.42;
    for (const [a, b] of [
      [pFL, pFR],
      [pFR, pBR],
      [pBR, pBL],
      [pBL, pFL],
    ] as [P2, P2][]) {
      wallBlock(plasterClean, a, b, 0.3, bGround + bH - 0.05, parTop);
      copingCap(plasterClean, a, b, 0.38, parTop, parTop, 0.07);
    }

    // Stepped slightly higher east wing turret matching IMG_3129 right silhouette
    const tCenter = bolPt(25.2, 11.4);
    const tH = bH + 1.35;
    orientedSolid(plasterClean, tCenter[0], tCenter[1], tx, tz, 7.2, 7.6, bGround + bH - 0.2, bGround + tH, bGround);
    orientedSolid(plasterClean, tCenter[0], tCenter[1], tx, tz, 7.46, 7.86, bGround + tH, bGround + tH + 0.08, bGround);

    // Recessed dark garage/entry archway + upper French balcony with dark iron railing on SSE front (IMG_3129)
    const archCenter = bolPt(22.6, 6.8);
    const ag = x3Y(archCenter[0], archCenter[1]);
    orientedSolid(ironBlack, archCenter[0] + snx * 0.03, archCenter[1] + snz * 0.03, tx, tz, 2.35, 0.08, ag - 0.05, ag + 2.55);
    orientedSolid(plasterClean, archCenter[0] + snx * 0.08, archCenter[1] + snz * 0.08, tx, tz, 2.65, 0.14, ag + 2.55, ag + 2.75);
    // Upper recessed French balcony door + projecting white slab & black iron balustrade
    orientedSolid(ironBlack, archCenter[0] + snx * 0.03, archCenter[1] + snz * 0.03, tx, tz, 1.85, 0.08, ag + 3.45, ag + 5.75);
    orientedSolid(glass, archCenter[0] + snx * 0.05, archCenter[1] + snz * 0.05, tx, tz, 1.68, 0.04, ag + 3.5, ag + 5.68);
    orientedSolid(plasterClean, archCenter[0] + snx * 0.34, archCenter[1] + snz * 0.34, tx, tz, 2.25, 0.68, ag + 3.28, ag + 3.45);
    const rL: P2 = [archCenter[0] - tx * 1.05 + snx * 0.62, archCenter[1] - tz * 1.05 + snz * 0.62];
    const rR: P2 = [archCenter[0] + tx * 1.05 + snx * 0.62, archCenter[1] + tz * 1.05 + snz * 0.62];
    rod(ironBlack, v3(rL[0], ag + 4.42, rL[1]), v3(rR[0], ag + 4.42, rR[1]), 0.022, 0.022, 6);
    for (let k = 0; k <= 6; k++) {
      const f = k / 6;
      const bx = lerp(rL[0], rR[0], f);
      const bz = lerp(rL[1], rR[1], f);
      rod(ironBlack, v3(bx, ag + 3.45, bz), v3(bx, ag + 4.42, bz), 0.012, 0.012, 5);
    }
    // Crisp recessed upper windows along the bright white wall
    for (const sWin of [10.5, 16.5]) {
      const wp = bolPt(sWin, 6.8);
      addRecessedArchedWindow(mats, batch, wp[0], wp[1], tx, tz, snx, snz, bGround + 4.15, 1.25, 1.35, 0.16);
    }
  }
}

// ---------------------------------------------------------------------------
// 3. Bin Store (DEPOSITO BASURA, IMG_3099, 3101, 3103, 3124)
// ---------------------------------------------------------------------------
function buildBinStore(
  mats: X3Mats,
  batch: (m: Material) => MeshBuilder,
  plasterClean: MeshBuilder,
): void {
  const plaster = batch(mats.plaster);
  const dado = batch(mats.binDado);
  const concrete = batch(mats.concrete);
  const timberGreen = batch(mats.base.timberGreen);
  const ironGreen = batch(mats.base.ironGreen);
  const ironBlack = batch(mats.base.ironBlack);
  const steel = batch(mats.base.steel);
  const lifeRing = batch(mats.base.lifeRing);
  const glass = batch(mats.base.glass);
  const painted = batch(mats.base.painted);

  const yard = serviceFrontage.binYard;
  const frontA = yard.front[0] as P2; // (-36.86, 27.53) south-west corner
  const frontB = yard.front[1] as P2; // (-44.13, 15.56) north-west corner
  const northEndB = yard.northEnd[1] as P2; // (-41.78, 14.14) against long wall
  const southEndB = yard.southEnd[1] as P2; // (-34.30, 25.97) street SE corner
  const roadA = yard.roadFace[0] as P2; // (-35.59, 23.84) meets long wall south end
  const roadB = yard.roadFace[1] as P2; // (-34.30, 25.97)

  const floorY = x3Y((frontA[0] + frontB[0]) * 0.5, (frontA[1] + frontB[1]) * 0.5);
  const topY = floorY + 2.65;
  const thick = yard.thickness;

  // Interior terrazzo floor slab + slot drain
  const floorPoly: P2[] = [frontA, frontB, northEndB, roadA, roadB];
  extrudePoly(concrete, concrete, floorPoly, floorY - 0.3, floorY + 0.02, [], floorY);
  {
    const [da0x, da0z] = servicePt(-11.0, -1.6);
    const [da1x, da1z] = servicePt(-3.0, -1.6);
    wallBlock(ironBlack, [da0x, da0z], [da1x, da1z], 0.12, floorY - 0.02, floorY + 0.03);
  }

  // Helper to get point at distance `t` along `a -> b`
  const along = (a: P2, b: P2, t: number): P2 => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [a[0] + ((b[0] - a[0]) * t) / l, a[1] + ((b[1] - a[1]) * t) / l];
  };

  // Front wall (car-park face: frontA -> frontB).
  // Looking frontA -> frontB (NW), RIGHT (+across) is NE = INSIDE yard (dado), LEFT (-across) is SW = car park (plasterClean).
  {
    const len = Math.hypot(frontB[0] - frontA[0], frontB[1] - frontA[1]);
    const ux = (frontB[0] - frontA[0]) / len;
    const uz = (frontB[1] - frontA[1]) / len;
    const outNx = uz; // SW toward car park
    const outNz = -ux;
    const d0 = yard.doorway.at - yard.doorway.width * 0.5;
    const d1 = yard.doorway.at + yard.doorway.width * 0.5;
    const doorTop = floorY + yard.doorway.height;

    const pD0 = along(frontA, frontB, d0);
    const pD1 = along(frontA, frontB, d1);
    wallBlock(plasterClean, frontA, pD0, thick, floorY - 0.3, topY, floorY - 0.3, topY, floorY, plasterClean, dado);
    wallBlock(plasterClean, pD1, frontB, thick, floorY - 0.3, topY, floorY - 0.3, topY, floorY, plasterClean, dado);
    // Lintel over car-park doorway
    wallBlock(plasterClean, pD0, pD1, thick, doorTop, topY, doorTop, topY, floorY, plasterClean, dado);
    copingCap(plasterClean, frontA, frontB, thick + 0.06, topY, topY, 0.07);
    // Inset shadow-caster cores inside front wall piers & lintel
    addWallShadowCore(plaster, frontA, pD0, thick, floorY - 0.3, topY);
    addWallShadowCore(plaster, pD1, frontB, thick, floorY - 0.3, topY);
    addWallShadowCore(plaster, pD0, pD1, thick, doorTop, topY);

    // Closed double dark-green metal doors recessed inside the car-park doorway
    const dm = along(frontA, frontB, yard.doorway.at);
    orientedSolid(ironBlack, dm[0], dm[1], ux, uz, yard.doorway.width, 0.08, floorY - 0.05, doorTop);
    for (const side of [-1, 1]) {
      const leafOff = side * (yard.doorway.width * 0.25);
      orientedSolid(
        timberGreen,
        dm[0] + ux * leafOff + outNx * 0.03,
        dm[1] + uz * leafOff + outNz * 0.03,
        ux,
        uz,
        yard.doorway.width * 0.48,
        0.05,
        floorY + 0.02,
        doorTop - 0.02,
      );
      // Door handle
      orientedSolid(
        steel,
        dm[0] + ux * (side * 0.08) + outNx * 0.065,
        dm[1] + uz * (side * 0.08) + outNz * 0.065,
        ux,
        uz,
        0.025,
        0.035,
        floorY + 0.95,
        floorY + 1.15,
      );
    }

    // Car-park front public landmark signs, fire-hose cabinet, bottom drainage vents & planter (IMG_3099)
    const placeOnFront = (t: number, yRel: number): [number, number, number] => {
      const [px, pz] = along(frontA, frontB, t);
      return [px + outNx * (thick * 0.5), pz + outNz * (thick * 0.5), floorY + yRel];
    };
    // RUBBISH COLLECTION / DEPOSITO BASURA white framed notice board left of the green double doors (t=5.5, y=1.93)
    {
      const [sx, sz, sy] = placeOnFront(5.5, 1.93);
      addSignBoard(
        mats,
        batch,
        "rubbish",
        sx,
        sz,
        outNx,
        outNz,
        sy,
        0.72,
        0.92,
        0.026,
        mats.base.steel,
        0.018,
      );
    }
    // Solid municipal blue square P + motorcycle parking sign (t=7.6, y=1.69)
    {
      const [sx, sz, sy] = placeOnFront(7.6, 1.69);
      addSignBoard(
        mats,
        batch,
        "moto-p",
        sx,
        sz,
        outNx,
        outNz,
        sy,
        0.54,
        0.54,
        0.022,
        mats.base.ceramicWhite,
        0.008,
      );
    }
    // Red wall-mounted fire hose cabinet (t=8.9, y=1.28, 0.37 x 0.76 x 0.18 m) + red EXTINTOR sign above
    {
      const [fx, fz, fy] = placeOnFront(8.9, 1.28);
      orientedSolid(lifeRing, fx + outNx * 0.09, fz + outNz * 0.09, ux, uz, 0.37, 0.18, fy - 0.38, fy + 0.38);
      orientedSolid(glass, fx + outNx * 0.185, fz + outNz * 0.185, ux, uz, 0.16, 0.02, fy + 0.04, fy + 0.24);
      const [ex, ez, ey] = placeOnFront(8.95, 2.06);
      addSignBoard(
        mats,
        batch,
        "extintor",
        ex,
        ez,
        outNx,
        outNz,
        ey,
        0.26,
        0.34,
        0.022,
        mats.base.ceramicWhite,
        0.008,
      );
    }
    // 3 dark rectangular drainage slots/vents recessed along the bottom foot of the bin-store wall (IMG_3099 bottom-left)
    for (const vt of [6.3, 7.35, 8.4]) {
      const [vx, vz] = along(frontA, frontB, vt);
      const vg = x3Y(vx, vz);
      const slotW = 0.76;
      const slotH = 0.16;
      const faceX = vx + outNx * (thick * 0.5);
      const faceZ = vz + outNz * (thick * 0.5);
      // Dark recessed drainage cavity
      orientedSolid(
        ironBlack,
        faceX + outNx * 0.009,
        faceZ + outNz * 0.009,
        ux,
        uz,
        slotW,
        0.02,
        vg + 0.005,
        vg + slotH,
      );
      // Crisp white flanking cheek piers & head lintel framing the recessed bottom slot
      orientedSolid(
        plasterClean,
        faceX + outNx * 0.02,
        faceZ + outNz * 0.02,
        ux,
        uz,
        slotW + 0.16,
        0.032,
        vg + slotH,
        vg + slotH + 0.04,
      );
      for (const side of [-1, 1]) {
        orientedSolid(
          plasterClean,
          faceX + ux * (side * (slotW * 0.5 + 0.045)) + outNx * 0.02,
          faceZ + uz * (side * (slotW * 0.5 + 0.045)) + outNz * 0.02,
          ux,
          uz,
          0.09,
          0.032,
          vg - 0.02,
          vg + slotH + 0.04,
        );
      }
    }
    // Glazed red-interior cabinet south of doorway (t=3.24, y=1.97)
    {
      const [gx, gz, gy] = placeOnFront(3.24, 1.97);
      orientedSolid(painted, gx + outNx * 0.06, gz + outNz * 0.06, ux, uz, 0.3, 0.12, gy - 0.23, gy + 0.23);
      orientedSolid(lifeRing, gx + outNx * 0.115, gz + outNz * 0.115, ux, uz, 0.2, 0.02, gy - 0.15, gy + 0.15);
    }
    // Low white planter box under fire-hose cabinet (t=9.1)
    {
      const [px, pz] = along(frontA, frontB, 9.1);
      orientedSolid(
        plasterClean,
        px + outNx * (thick * 0.5 + 0.25),
        pz + outNz * (thick * 0.5 + 0.25),
        ux,
        uz,
        1.0,
        0.5,
        floorY - 0.25,
        floorY + 0.45,
        floorY,
      );
      orientedSolid(
        batch(mats.base.soil),
        px + outNx * (thick * 0.5 + 0.25),
        pz + outNz * (thick * 0.5 + 0.25),
        ux,
        uz,
        0.86,
        0.36,
        floorY + 0.41,
        floorY + 0.46,
      );
    }
  }

  // North end wall (frontB -> northEndB): looking NE, RIGHT (+across) is SE = INSIDE yard (dado), LEFT is car park
  {
    const gMin = Math.min(x3Y(frontB[0], frontB[1]), x3Y(northEndB[0], northEndB[1]));
    wallBlock(plasterClean, frontB, northEndB, thick, gMin - 0.3, topY, gMin - 0.3, topY, floorY, plasterClean, dado);
    copingCap(plasterClean, frontB, northEndB, thick + 0.06, topY, topY, 0.07);
    addWallShadowCore(plaster, frontB, northEndB, thick, gMin - 0.3, topY);
  }

  // South end wall (frontA -> southEndB): looking NE, LEFT (-across) is NW = INSIDE yard (dado), RIGHT is outside
  {
    const gA = x3Y(frontA[0], frontA[1]);
    const gB = x3Y(southEndB[0], southEndB[1]);
    wallBlock(plasterClean, frontA, southEndB, thick, gA - 0.3, topY, gB - 0.3, topY, floorY, dado, plasterClean);
    copingCap(plasterClean, frontA, southEndB, thick + 0.06, topY, topY, 0.07);
    addWallShadowCore(plaster, frontA, southEndB, thick, gA - 0.3, topY, gB - 0.3, topY);
  }

  // Inner bin-yard grey dado lining against the long wall (northEndB -> roadA)
  {
    const dx = roadA[0] - northEndB[0];
    const dz = roadA[1] - northEndB[1];
    const len = Math.hypot(dx, dz);
    const ux = dx / len;
    const uz = dz / len;
    // Offset slightly inward (-e = +across = SW) from long wall so zero z-fighting
    const inNx = -uz;
    const inNz = ux;
    const a: P2 = [northEndB[0] + inNx * 0.16, northEndB[1] + inNz * 0.16];
    const b: P2 = [roadA[0] + inNx * 0.16, roadA[1] + inNz * 0.16];
    wallBlock(dado, a, b, 0.06, floorY - 0.05, Math.min(topY, toB0(carPark.wall.top)), floorY - 0.05, Math.min(topY, toB0(carPark.wall.top)), floorY, dado, dado);
    // Inside framed blank signboard on the long wall (s = -0.75, y = 1.45)
    const [bx, bz] = servicePt(-0.75, -0.2);
    addBlankPlaque(
      mats.base.ironBlack,
      mats.base.ceramicWhite,
      batch,
      bx,
      bz,
      ux,
      uz,
      inNx,
      inNz,
      floorY + 1.45,
      0.7,
      0.68,
    );
  }

  // Street-side road face (roadA -> roadB): looking SE, LEFT (-across) is NE = road (plasterClean), RIGHT (+across) is SW = INSIDE (dado)
  {
    const len = Math.hypot(roadB[0] - roadA[0], roadB[1] - roadA[1]);
    const ux = (roadB[0] - roadA[0]) / len;
    const uz = (roadB[1] - roadA[1]) / len;
    const roadNx = uz; // NE toward road
    const roadNz = -ux;
    const roadY = Math.min(x3Y(roadA[0], roadA[1]), x3Y(roadB[0], roadB[1]));
    const sd = yard.streetDoor;
    const s0 = Math.max(0.02, sd.at - sd.width * 0.5);
    const s1 = Math.min(len - 0.02, sd.at + sd.width * 0.5);
    const pS0 = along(roadA, roadB, s0);
    const pS1 = along(roadA, roadB, s1);
    const doorTop = roadY + sd.height;

    if (s0 > 0.05) {
      wallBlock(plasterClean, roadA, pS0, thick, roadY - 0.3, topY, roadY - 0.3, topY, floorY, plasterClean, dado);
      addWallShadowCore(plaster, roadA, pS0, thick, roadY - 0.3, topY);
    }
    if (len - s1 > 0.05) {
      wallBlock(plasterClean, pS1, roadB, thick, roadY - 0.3, topY, roadY - 0.3, topY, floorY, plasterClean, dado);
      addWallShadowCore(plaster, pS1, roadB, thick, roadY - 0.3, topY);
    }
    wallBlock(plasterClean, pS0, pS1, thick, doorTop, topY, doorTop, topY, floorY, plasterClean, dado);
    copingCap(plasterClean, roadA, roadB, thick + 0.06, topY, topY, 0.07);
    addWallShadowCore(plaster, pS0, pS1, thick, doorTop, topY);

    // Closed street-side sliding dark-green metal door (1.5 x 2.3 m) + vertical panel battens
    const sm = along(roadA, roadB, sd.at);
    orientedSolid(ironBlack, sm[0], sm[1], ux, uz, sd.width, 0.08, roadY - 0.05, doorTop);
    orientedSolid(
      timberGreen,
      sm[0] + roadNx * (thick * 0.5 + 0.04),
      sm[1] + roadNz * (thick * 0.5 + 0.04),
      ux,
      uz,
      sd.width + 0.1,
      0.06,
      roadY + 0.02,
      doorTop + 0.02,
    );
    for (let k = -3; k <= 3; k++) {
      const off = k * (sd.width / 7);
      orientedSolid(
        ironGreen,
        sm[0] + ux * off + roadNx * (thick * 0.5 + 0.075),
        sm[1] + uz * off + roadNz * (thick * 0.5 + 0.075),
        ux,
        uz,
        0.03,
        0.018,
        roadY + 0.04,
        doorTop,
      );
    }

    // Overhead black steel sliding rail & hood running NW onto the long car-park wall (IMG_3124)
    const railA: P2 = [
      roadA[0] - ux * 1.65 + roadNx * (thick * 0.5 + 0.09),
      roadA[1] - uz * 1.65 + roadNz * (thick * 0.5 + 0.09),
    ];
    const railB: P2 = [
      roadB[0] - ux * 0.35 + roadNx * (thick * 0.5 + 0.09),
      roadB[1] - uz * 0.35 + roadNz * (thick * 0.5 + 0.09),
    ];
    wallBlock(ironBlack, railA, railB, 0.14, doorTop + 0.02, doorTop + 0.14);
    for (const hOff of [-0.52, 0.52]) {
      orientedSolid(
        steel,
        sm[0] + ux * hOff + roadNx * (thick * 0.5 + 0.08),
        sm[1] + uz * hOff + roadNz * (thick * 0.5 + 0.08),
        ux,
        uz,
        0.09,
        0.08,
        doorTop - 0.04,
        doorTop + 0.09,
      );
    }

    // Street-corner fittings: switch box & lamp housing (IMG_3124; conduits sit in inner recess corner recPts[0], ramp owned by ground.ts)
    const pSwitch = along(roadA, roadB, 1.9);
    orientedSolid(
      painted,
      pSwitch[0] + roadNx * (thick * 0.5 + 0.04),
      pSwitch[1] + roadNz * (thick * 0.5 + 0.04),
      ux,
      uz,
      0.14,
      0.08,
      roadY + 1.15,
      roadY + 1.38,
    );
    orientedSolid(
      ironBlack,
      pSwitch[0] + roadNx * (thick * 0.5 + 0.07),
      pSwitch[1] + roadNz * (thick * 0.5 + 0.07),
      ux,
      uz,
      0.16,
      0.14,
      roadY + 2.38,
      roadY + 2.52,
    );
  }

  // White extension wall SW toward formal garden with mounted terracotta wall flowerpots (IMG_3099)
  {
    const extA = frontA; // (-36.86, 27.53)
    const extB: P2 = [-41.6, 30.35];
    const gA = x3Y(extA[0], extA[1]);
    const gB = x3Y(extB[0], extB[1]);
    const hA = 2.05;
    const hB = 1.55;
    wallBlock(plasterClean, extA, extB, 0.24, gA - 0.3, gA + hA, gB - 0.3, gB + hB, Math.min(gA, gB));
    copingCap(plasterClean, extA, extB, 0.3, gA + hA, gB + hB, 0.07);
    addWallShadowCore(plaster, extA, extB, 0.24, gA - 0.3, gA + hA, gB - 0.3, gB + hB);

    // 5 mounted terracotta wall flowerpots along the NW (car-park-facing) side of the extension wall
    const dx = extB[0] - extA[0];
    const dz = extB[1] - extA[1];
    const len = Math.hypot(dx, dz);
    const ux = dx / len;
    const uz = dz / len;
    // NW outward normal (right when looking SW from extA to extB): (-uz, ux)
    const nx = -uz;
    const nz = ux;
    const potMesh = batch(mats.base.pot);
    const soilMesh = batch(mats.base.soil);
    const leafMesh = batch(mats.leaf);
    leafMesh.seed = 0.65;
    for (let i = 0; i < 5; i++) {
      const f = 0.14 + i * 0.18;
      const px = lerp(extA[0], extB[0], f) + nx * 0.2;
      const pz = lerp(extA[1], extB[1], f) + nz * 0.2;
      const g = x3Y(px, pz);
      const py = g + 1.05 + (i % 2) * 0.26;
      // Tapered terracotta wall pot
      orientedSolid(potMesh, px, pz, ux, uz, 0.2, 0.16, py - 0.16, py - 0.04);
      orientedSolid(potMesh, px, pz, ux, uz, 0.26, 0.2, py - 0.04, py + 0.06);
      orientedSolid(soilMesh, px, pz, ux, uz, 0.21, 0.15, py + 0.04, py + 0.08);
      // Small leafy sprig
      orientedSolid(leafMesh, px + nx * 0.02, pz + nz * 0.02, ux, uz, 0.24, 0.18, py + 0.07, py + 0.24);
    }
  }
}

// ---------------------------------------------------------------------------
// 4. Service-Road West Utility Row (IMG_3123, 3124, 3105, 3106, 2345)
// ---------------------------------------------------------------------------
function buildUtilityRow(
  mats: X3Mats,
  batch: (m: Material) => MeshBuilder,
  plasterClean: MeshBuilder,
): void {
  const plaster = batch(mats.plaster);
  const roof = batch(mats.base.roof);
  const maroon = batch(mats.maroonMetal);
  const ironBlack = batch(mats.base.ironBlack);
  const ironGreen = batch(mats.base.ironGreen);
  const greyBin = batch(mats.greyBin);
  const steel = batch(mats.base.steel);
  const timberDark = batch(mats.base.timberDark);
  const timberBench = batch(mats.base.timberBench);
  const painted = batch(mats.base.painted);

  // Set-back recess wall (s = 2..10, top = toB0(2.20)) routed through plasterClean (zero grazing self-shadow stripes)
  const recPts = serviceFrontage.recess.points as P2[];
  const recTop = toB0(serviceFrontage.recess.top);
  for (let i = 0; i + 1 < recPts.length; i++) {
    const a = recPts[i];
    const b = recPts[i + 1];
    const gA = x3Y(a[0], a[1]);
    const gB = x3Y(b[0], b[1]);
    wallBlock(plasterClean, a, b, serviceFrontage.recess.thickness, gA - 0.3, recTop, gB - 0.3, recTop, Math.min(gA, gB));
    copingCap(plasterClean, a, b, serviceFrontage.recess.thickness + 0.06, recTop, recTop, 0.07);
  }

  // Low white utility trough/box with rounded lip along the west pavement foot (IMG_3124)
  {
    const a = recPts[0];
    const b = recPts[1];
    const dx = b[0] - a[0];
    const dz = b[1] - a[1];
    const len = Math.hypot(dx, dz);
    const ux = dx / len;
    const uz = dz / len;
    const nx = uz; // NE toward road
    const nz = -ux;
    const ta: P2 = [a[0] + ux * 0.65 + nx * 0.34, a[1] + uz * 0.65 + nz * 0.34];
    const tb: P2 = [b[0] - ux * 0.75 + nx * 0.34, b[1] - uz * 0.75 + nz * 0.34];
    const gA = x3Y(ta[0], ta[1]) + 0.12;
    const gB = x3Y(tb[0], tb[1]) + 0.12;
    const hTrough = 0.44;
    wallBlock(plasterClean, ta, tb, 0.42, gA - 0.3, gA + hTrough, gB - 0.3, gB + hTrough, Math.min(gA, gB));
    // Rounded/beveled projecting lip coping along top edge
    copingCap(plasterClean, ta, tb, 0.5, gA + hTrough, gB + hTrough, 0.07);
    addWallShadowCore(plaster, ta, tb, 0.42, gA - 0.3, gA + hTrough, gB - 0.3, gB + hTrough);
    // Two parallel vertical white conduit pipes tucked into inner recess corner recPts[0] ([-36.62, 27.39], IMG_3124)
    for (const nOff of [0.16, 0.22]) {
      const cx = a[0] + ux * 0.155 + nx * nOff;
      const cz = a[1] + uz * 0.155 + nz * nOff;
      rod(painted, v3(cx, gA - 0.1, cz), v3(cx, recTop - 0.04, cz), 0.02, 0.02, 8);
    }
  }

  // Ormazabal electrical substation (top = toB0(1.95)) with brown-tiled cap, maroon louvered doors & arched wire trellis
  {
    const sub = serviceFrontage.buildings[0];
    const ring = sub.ring as P2[];
    const topY = toB0(sub.top);
    const gMin = minGroundOf(ring);
    const [scx, scz] = polyCentroid(ring);
    const gRef = x3Y(scx, scz) + 0.12;

    extrudePoly(plaster, plaster, ring, gMin - 0.3, topY, [], gRef);

    // Weathered brown-tiled hipped cap overhanging +0.16 m
    const cw = orientRing(cleanRing(ring), true);
    const grown: P2[] = cw.map(([x, z]) => {
      const dx = x - scx;
      const dz = z - scz;
      const d = Math.hypot(dx, dz) || 1;
      return [x + (dx / d) * 0.18, z + (dz / d) * 0.18];
    });
    const inner: P2[] = cw.map(([x, z]) => [lerp(x, scx, 0.32), lerp(z, scz, 0.32)]);
    extrudePoly(roof, roof, grown, topY - 0.06, topY + 0.05);
    for (let i = 0; i < grown.length; i++) {
      const j = (i + 1) % grown.length;
      roof.quad(
        p3(grown[j][0], topY + 0.05, grown[j][1]),
        p3(grown[i][0], topY + 0.05, grown[i][1]),
        p3(inner[i][0], topY + 0.24, inner[i][1]),
        p3(inner[j][0], topY + 0.24, inner[j][1]),
      );
    }
    roof.horizontal(inner, topY + 0.24, true);

    // NE road-facing elevation: ring[3] (-30.41, 31.45) -> ring[2] (-28.10, 35.26)
    const fa = ring[3];
    const fb = ring[2];
    const dx = fb[0] - fa[0];
    const dz = fb[1] - fa[1];
    const len = Math.hypot(dx, dz);
    const ux = dx / len;
    const uz = dz / len;
    const nx = uz; // NE road outward normal
    const nz = -ux;
    const fBase = Math.min(x3Y(fa[0], fa[1]), x3Y(fb[0], fb[1])) + 0.12;

    // Recessed maroon louvered double metal doors (1.80 x 2.02 m) + single vent door (0.92 x 1.85 m)
    const addMaroonDoor = (tCenter: number, w: number, h: number, doubleLeaf: boolean) => {
      const cx = fa[0] + ux * tCenter;
      const cz = fa[1] + uz * tCenter;
      const y1 = Math.min(fBase + h, topY - 0.16);
      // Dark recess frame
      orientedSolid(ironBlack, cx + nx * 0.02, cz + nz * 0.02, ux, uz, w + 0.08, 0.05, fBase, y1 + 0.04, fBase);
      // Maroon louvered metal door panels (groundRef = fBase so horizontal louvers align!)
      orientedSolid(maroon, cx + nx * 0.036, cz + nz * 0.036, ux, uz, w, 0.04, fBase + 0.02, y1, fBase);
      if (doubleLeaf) {
        orientedSolid(ironBlack, cx + nx * 0.058, cz + nz * 0.058, ux, uz, 0.03, 0.02, fBase + 0.02, y1);
      }
      // Blank small warning plate
      addBlankPlaque(
        mats.base.ironBlack,
        mats.yellowBin,
        batch,
        cx + ux * (w * 0.26) + nx * 0.055,
        cz + uz * (w * 0.26) + nz * 0.055,
        ux,
        uz,
        nx,
        nz,
        (fBase + y1) * 0.56,
        0.18,
        0.22,
        0.018,
      );
    };
    addMaroonDoor(1.42, 1.78, 2.04, true);
    addMaroonDoor(3.38, 0.94, 1.88, false);

    // Arched wire trellis above the substation (IMG_3123)
    const backA = ring[0];
    const backB = ring[1];
    const trellisH = 1.15;
    const archSteps = 8;
    const archFracs = [0.06, 0.35, 0.65, 0.94];
    const archPoints: Vec[][] = [];
    for (const fr of archFracs) {
      const pFront: P2 = [lerp(fa[0], fb[0], fr), lerp(fa[1], fb[1], fr)];
      const pBack: P2 = [lerp(backA[0], backB[0], fr), lerp(backA[1], backB[1], fr)];
      const pts: Vec[] = [];
      for (let k = 0; k <= archSteps; k++) {
        const u = k / archSteps;
        const y = topY + 0.1 + Math.sin(u * Math.PI) * trellisH;
        pts.push(v3(lerp(pFront[0], pBack[0], u), y, lerp(pFront[1], pBack[1], u)));
      }
      archPoints.push(pts);
      for (let k = 0; k < archSteps; k++) {
        rod(ironGreen, pts[k], pts[k + 1], 0.018, 0.018, 6);
      }
    }
    // Longitudinal wire rods connecting the arch ribs
    for (let k = 1; k < archSteps; k++) {
      for (let r = 0; r + 1 < archPoints.length; r++) {
        rod(ironGreen, archPoints[r][k], archPoints[r + 1][k], 0.01, 0.01, 5);
      }
    }
  }

  // Recessed grey double metal gate between substation and meter box (h = 2.0 m)
  {
    const [ga, gb] = serviceFrontage.serviceGate.points as [P2, P2];
    const gBase = Math.min(x3Y(ga[0], ga[1]), x3Y(gb[0], gb[1])) + 0.12;
    const gTop = gBase + serviceFrontage.serviceGate.height;
    const dx = gb[0] - ga[0];
    const dz = gb[1] - ga[1];
    const len = Math.hypot(dx, dz);
    const ux = dx / len;
    const uz = dz / len;
    const nx = uz;
    const nz = -ux;
    const mx = (ga[0] + gb[0]) * 0.5;
    const mz = (ga[1] + gb[1]) * 0.5;
    // Closed grey double metal gate leaves + dark frame & centre stile
    orientedSolid(greyBin, mx, mz, ux, uz, len, 0.08, gBase - 0.2, gTop);
    orientedSolid(ironBlack, mx + nx * 0.045, mz + nz * 0.045, ux, uz, 0.035, 0.025, gBase, gTop);
    orientedSolid(steel, mx + nx * 0.045, mz + nz * 0.045, ux, uz, len + 0.06, 0.03, gTop - 0.05, gTop + 0.02);
  }

  // White meter box (top = toB0(1.60))
  {
    const mb = serviceFrontage.buildings[1];
    const ring = mb.ring as P2[];
    const topY = toB0(mb.top);
    const gMin = minGroundOf(ring);
    const [mcx, mcz] = polyCentroid(ring);
    const gRef = x3Y(mcx, mcz) + 0.12;
    extrudePoly(plaster, plaster, ring, gMin - 0.3, topY, [], gRef);
    const cw = orientRing(cleanRing(ring), true);
    for (let i = 0; i < cw.length; i++) {
      copingCap(plaster, cw[i], cw[(i + 1) % cw.length], 0.24, topY, topY, 0.06);
    }
    // Recessed grey cabinet door on NE road face ring[3] -> ring[2]
    const fa = ring[3];
    const fb = ring[2];
    const dx = fb[0] - fa[0];
    const dz = fb[1] - fa[1];
    const len = Math.hypot(dx, dz);
    const ux = dx / len;
    const uz = dz / len;
    const nx = uz;
    const nz = -ux;
    const mx = (fa[0] + fb[0]) * 0.5;
    const mz = (fa[1] + fb[1]) * 0.5;
    orientedSolid(ironBlack, mx + nx * 0.02, mz + nz * 0.02, ux, uz, 0.86, 0.04, gRef + 0.4, topY - 0.25);
    orientedSolid(greyBin, mx + nx * 0.036, mz + nz * 0.036, ux, uz, 0.78, 0.03, gRef + 0.44, topY - 0.29);
  }

  // Dark slatted timber service gate (-27.18, 39.08) -> (-24.59, 45.47), h = 2.3 m (IMG_2345)
  {
    const [sa, sb] = serviceFrontage.slattedGate.points as [P2, P2];
    const gA = x3Y(sa[0], sa[1]);
    const gB = x3Y(sb[0], sb[1]);
    const h = serviceFrontage.slattedGate.height;
    const dx = sb[0] - sa[0];
    const dz = sb[1] - sa[1];
    const len = Math.hypot(dx, dz);
    const ux = dx / len;
    const uz = dz / len;
    const nx = uz; // road side
    const nz = -ux;

    // Solid dark timber backing
    wallBlock(timberDark, sa, sb, 0.08, gA - 0.3, gA + h, gB - 0.3, gB + h);
    // Steel vertical posts every ~1.7 m
    const posts = 4;
    for (let i = 0; i <= posts; i++) {
      const f = i / posts;
      const px = lerp(sa[0], sb[0], f);
      const pz = lerp(sa[1], sb[1], f);
      const g = lerp(gA, gB, f);
      orientedSolid(ironBlack, px, pz, ux, uz, 0.09, 0.14, g - 0.3, g + h + 0.04);
    }
    // Horizontal dark slatted timber battens on the road face
    const slatCount = 15;
    for (let k = 0; k < slatCount; k++) {
      const yOff = 0.12 + (k / slatCount) * (h - 0.2);
      const p0: P2 = [sa[0] + nx * 0.055, sa[1] + nz * 0.055];
      const p1: P2 = [sb[0] + nx * 0.055, sb[1] + nz * 0.055];
      wallBlock(timberBench, p0, p1, 0.03, gA + yOff, gA + yOff + 0.09, gB + yOff, gB + yOff + 0.09);
    }
  }
}

// ---------------------------------------------------------------------------
// 5. Hotel Lower Wing, Low Block & 4-Storey Balcony Hotel Block
// ---------------------------------------------------------------------------
function buildHotelComplex(
  mats: X3Mats,
  batch: (m: Material) => MeshBuilder,
  plasterClean: MeshBuilder,
): void {
  const plaster = batch(mats.plaster);
  const roof = batch(mats.base.roof);
  const terracotta = batch(mats.base.terracotta);
  const sandstone = batch(mats.sandstone);
  const concrete = batch(mats.concrete);
  const ironBlack = batch(mats.base.ironBlack);
  const ironGreen = batch(mats.base.ironGreen);
  const steel = batch(mats.base.steel);
  const glass = batch(mats.base.glass);
  const timberDark = batch(mats.base.timberDark);
  const breeze = batch(mats.breezeBlock);

  const skelBuildings = skeleton.buildings as unknown as SkelBuilding[];
  const byId = (id: string) => skelBuildings.find((b) => b.id === id);

  // 5A. Hotel lower wing (6465301UF1366N_part3, top = toB0(3.78))
  const wingRing = serviceFrontage.hotelWing.ring as P2[];
  const wingTop = toB0(serviceFrontage.hotelWing.top);
  const wingMin = minGroundOf(wingRing);
  extrudePoly(plasterClean, roof, wingRing, wingMin - 0.35, wingTop, [], wingMin);
  addPolyShadowCore(plaster, wingRing, wingMin - 0.35, wingTop, 0.14);

  // SW road-facing elevation of lower wing: ring[2] (-34.24, 9.81) -> ring[1] (-5.33, 43.75)
  {
    const wa = wingRing[2];
    const wb = wingRing[1];
    const dx = wb[0] - wa[0];
    const dz = wb[1] - wa[1];
    const len = Math.hypot(dx, dz);
    const ux = dx / len;
    const uz = dz / len;
    // Outward normal facing SW toward Calle Pintor Picasso: (-uz, ux)
    const nx = -uz;
    const nz = ux;

    // Terracotta coping / eaves trim along SW face
    orientedSolid(
      terracotta,
      (wa[0] + wb[0]) * 0.5 + nx * 0.08,
      (wa[1] + wb[1]) * 0.5 + nz * 0.08,
      ux,
      uz,
      len + 0.2,
      0.24,
      wingTop - 0.14,
      wingTop + 0.08,
    );

    // Stone-faced plinth wall along the visible road apron (t = 6..27 m)
    {
      const p0: P2 = [wa[0] + ux * 6.0 + nx * 0.14, wa[1] + uz * 6.0 + nz * 0.14];
      const p1: P2 = [wa[0] + ux * 27.0 + nx * 0.14, wa[1] + uz * 27.0 + nz * 0.14];
      const g0 = x3Y(p0[0], p0[1]);
      const g1 = x3Y(p1[0], p1[1]);
      wallBlock(sandstone, p0, p1, 0.26, g0 - 0.3, g0 + 0.72, g1 - 0.3, g1 + 0.72, Math.min(g0, g1));
      copingCap(concrete, p0, p1, 0.32, g0 + 0.72, g1 + 0.72, 0.05);
    }

    // Photographed stone plinth & service ramp along road apron (data/picasso_service_road.json)
    const plinthFeat = serviceRoad.features.find((f) => f.id === "picasso-stone-plinth");
    if (plinthFeat) {
      const [pa, pb] = plinthFeat.points as [P2, P2];
      const gA = x3Y(pa[0], pa[1]);
      const gB = x3Y(pb[0], pb[1]);
      wallBlock(sandstone, pa, pb, 0.24, gA - 0.3, gA + plinthFeat.height, gB - 0.3, gB + plinthFeat.height, Math.min(gA, gB));
      copingCap(concrete, pa, pb, 0.3, gA + plinthFeat.height, gB + plinthFeat.height, 0.05);
    }

    // Exterior white concrete steps & ramp with black iron handrail (IMG_3104, 3105)
    {
      const rampRing = serviceRoad.ramp.ring as P2[];
      const rBase = minGroundOf(rampRing);
      const rTop = rBase + serviceRoad.ramp.rise;
      const rA = rampRing[0];
      const rB = rampRing[1];
      const rD = rampRing[3];
      const steps = 4;
      for (let i = 0; i < steps; i++) {
        const f0 = i / steps;
        const f1 = (i + 1) / steps;
        const yS = lerp(rBase + 0.16, rTop, f1);
        const c0: P2 = [lerp(rA[0], rB[0], f0), lerp(rA[1], rB[1], f0)];
        const c1: P2 = [lerp(rA[0], rB[0], f1), lerp(rA[1], rB[1], f1)];
        const c2: P2 = [lerp(rD[0], rampRing[2][0], f1), lerp(rD[1], rampRing[2][1], f1)];
        const c3: P2 = [lerp(rD[0], rampRing[2][0], f0), lerp(rD[1], rampRing[2][1], f0)];
        slab(
          concrete,
          [p3(c0[0], yS, c0[1]), p3(c3[0], yS, c3[1]), p3(c2[0], yS, c2[1]), p3(c1[0], yS, c1[1])],
          0,
          rBase - 0.25,
        );
      }
      // Black iron handrail along outer edge of steps/ramp
      const hrStart = v3(rA[0], rBase + 0.96, rA[1]);
      const hrEnd = v3(rB[0], rTop + 0.96, rB[1]);
      rod(ironBlack, hrStart, hrEnd, 0.02, 0.02, 8);
      rod(ironBlack, v3(rA[0], rBase + 0.52, rA[1]), v3(rB[0], rTop + 0.52, rB[1]), 0.014, 0.014, 6);
      for (let i = 0; i <= 3; i++) {
        const f = i / 3;
        const sx = lerp(rA[0], rB[0], f);
        const sz = lerp(rA[1], rB[1], f);
        const sy = lerp(rBase, rTop, f);
        rod(ironBlack, v3(sx, sy - 0.1, sz), v3(sx, sy + 0.96, sz), 0.018, 0.018, 6);
      }
    }

    // Horizontal row of perforated white Mediterranean breeze-block ventilation grilles (mats.breezeBlock, IMG_3105 upper-left)
    const rx = nz;
    const rz = -nx;
    for (const t of [10.0, 13.8, 17.6, 21.4, 25.2, 29.0, 32.8, 36.6]) {
      const px = wa[0] + ux * t;
      const pz = wa[1] + uz * t;
      const yMid = wingTop - 1.06;
      const pw = 1.65;
      const ph = 1.1;
      const hw = pw * 0.5;
      const hh = ph * 0.5;
      // Crisp recessed plaster reveal frame surrounding the perforated grille
      orientedSolid(plasterClean, px + nx * 0.032, pz + nz * 0.032, ux, uz, pw + 0.14, 0.06, yMid + hh, yMid + hh + 0.055);
      orientedSolid(plasterClean, px + nx * 0.032, pz + nz * 0.032, ux, uz, pw + 0.14, 0.06, yMid - hh - 0.055, yMid - hh);
      for (const side of [-1, 1]) {
        orientedSolid(
          plasterClean,
          px + ux * (side * (hw + 0.035)) + nx * 0.032,
          pz + uz * (side * (hw + 0.035)) + nz * 0.032,
          ux,
          uz,
          0.07,
          0.06,
          yMid - hh,
          yMid + hh,
        );
      }
      // Outward-facing perforated breeze-block panel with metric UVs (0..pw, 0..ph) for crisp square perforations
      const qx = px + nx * 0.024;
      const qz = pz + nz * 0.024;
      breeze.quadUV(
        p3(qx - rx * hw, yMid - hh, qz - rz * hw),
        p3(qx + rx * hw, yMid - hh, qz + rz * hw),
        p3(qx + rx * hw, yMid + hh, qz + rz * hw),
        p3(qx - rx * hw, yMid + hh, qz - rz * hw),
        [0, 0],
        [pw, 0],
        [pw, ph],
        [0, ph],
      );
    }

    // Slim green/grey street lamp post on the left side of Calle Pintor Picasso (IMG_3105 mid-left)
    {
      const lx = -18.6;
      const lz = 36.2;
      const lg = x3Y(lx, lz);
      const poleH = 5.25;
      orientedSolid(concrete, lx, lz, ux, uz, 0.34, 0.34, lg - 0.2, lg + 0.18);
      rod(ironGreen, v3(lx, lg + 0.14, lz), v3(lx, lg + 1.4, lz), 0.07, 0.056, 8);
      rod(steel, v3(lx, lg + 1.38, lz), v3(lx, lg + poleH, lz), 0.054, 0.038, 8);
      // Slim outreach bracket arm & rectangular luminaire housing pointing SW over the service road
      const armTip = v3(lx + nx * 0.85, lg + poleH + 0.24, lz + nz * 0.85);
      rod(steel, v3(lx, lg + poleH - 0.06, lz), armTip, 0.024, 0.018, 6);
      orientedSolid(ironBlack, armTip.x + nx * 0.14, armTip.z + nz * 0.14, ux, uz, 0.22, 0.36, armTip.y - 0.04, armTip.y + 0.06);
      orientedSolid(batch(mats.base.ceramicWhite), armTip.x + nx * 0.14, armTip.z + nz * 0.14, ux, uz, 0.16, 0.26, armTip.y - 0.06, armTip.y - 0.035);
    }
  }

  // 5B. Hotel low block / white service shed (6465301UF1366N_part2) facing X3I & forecourt (IMG_3105, IMG_3119)
  const lowBlock = byId("6465301UF1366N_part2");
  if (lowBlock) {
    const ring = lowBlock.ring;
    const gMin = minGroundOf(ring);
    const lbTop = toB0(3.15);
    extrudePoly(plasterClean, plasterClean, ring, gMin - 0.35, lbTop, [], gMin);
    addPolyShadowCore(plaster, ring, gMin - 0.35, lbTop, 0.14);
    const cw = orientRing(cleanRing(ring), true);
    const [lcx, lcz] = polyCentroid(cw);
    // Flat overhanging white slab roof (+0.32 m overhang, IMG_3119, IMG_3105)
    const grown: P2[] = cw.map(([x, z]) => {
      const dx = x - lcx;
      const dz = z - lcz;
      const d = Math.hypot(dx, dz) || 1;
      return [x + (dx / d) * 0.34, z + (dz / d) * 0.34];
    });
    extrudePoly(plasterClean, concrete, grown, lbTop - 0.18, lbTop + 0.06);
    // Steel roof edge rail facing forecourt (SE edge ring[7] -> ring[0])
    const ra = ring[7];
    const rb = ring[0];
    rod(steel, v3(ra[0], lbTop + 0.95, ra[1]), v3(rb[0], lbTop + 0.95, rb[1]), 0.02, 0.02, 6);
    for (let i = 0; i <= 5; i++) {
      const f = i / 5;
      const rx = lerp(ra[0], rb[0], f);
      const rz = lerp(ra[1], rb[1], f);
      rod(steel, v3(rx, lbTop, rz), v3(rx, lbTop + 0.95, rz), 0.016, 0.016, 6);
    }

    // NW road-facing service shed elevation (cw[2] [-15.28, 42.17] -> cw[3] [-12.58, 39.97], facing X3I directly, IMG_3105 mid-left):
    // corrugated light-grey steel double service door + adjacent wall ventilation louvre
    if (cw.length >= 4) {
      const sa = cw[2];
      const sb = cw[3];
      const sdx = sb[0] - sa[0];
      const sdz = sb[1] - sa[1];
      const sLen = Math.hypot(sdx, sdz) || 1;
      const sux = sdx / sLen;
      const suz = sdz / sLen;
      const snx = sdz / sLen; // NW outward normal facing X3I
      const snz = -sdx / sLen;

      // 1. Corrugated light-grey steel double service door (t = 0.35, width = 1.56 m, height = 2.08 m)
      {
        const dxp = lerp(sa[0], sb[0], 0.35);
        const dzp = lerp(sa[1], sb[1], 0.35);
        const dg = x3Y(dxp, dzp);
        const dw = 1.56;
        const dh = 2.08;
        // Recessed dark perimeter frame
        orientedSolid(ironBlack, dxp + snx * 0.018, dzp + snz * 0.018, sux, suz, dw + 0.08, 0.036, dg - 0.05, dg + dh + 0.04);
        // Light-grey steel door backing leaves
        orientedSolid(steel, dxp + snx * 0.032, dzp + snz * 0.032, sux, suz, dw, 0.032, dg + 0.01, dg + dh - 0.01);
        // Crisp vertical corrugation ribs across both leaves
        const ribs = 11;
        for (let r = 0; r < ribs; r++) {
          const uOff = lerp(-dw * 0.46, dw * 0.46, r / (ribs - 1));
          orientedSolid(
            r % 2 === 0 ? batch(mats.base.painted) : steel,
            dxp + sux * uOff + snx * 0.052,
            dzp + suz * uOff + snz * 0.052,
            sux,
            suz,
            0.045,
            0.016,
            dg + 0.03,
            dg + dh - 0.03,
          );
        }
        // Centre meeting seam & dark latch handle
        orientedSolid(ironBlack, dxp + snx * 0.058, dzp + snz * 0.058, sux, suz, 0.024, 0.016, dg + 0.02, dg + dh - 0.02);
        orientedSolid(ironBlack, dxp + sux * 0.08 + snx * 0.068, dzp + suz * 0.08 + snz * 0.068, sux, suz, 0.035, 0.03, dg + 0.96, dg + 1.12);
      }

      // 2. Wall ventilation louvre beside the service door (t = 0.78, width = 0.72 m, height = 0.86 m)
      {
        const lxp = lerp(sa[0], sb[0], 0.78);
        const lzp = lerp(sa[1], sb[1], 0.78);
        const lg = x3Y(lxp, lzp);
        const lw = 0.72;
        const lh = 0.86;
        const y0 = lg + 0.52;
        orientedSolid(ironBlack, lxp + snx * 0.018, lzp + snz * 0.018, sux, suz, lw + 0.05, 0.034, y0 - 0.025, y0 + lh + 0.025);
        for (let k = 0; k < 9; k++) {
          const sy = lerp(y0 + 0.05, y0 + lh - 0.05, k / 8);
          orientedSolid(steel, lxp + snx * 0.038, lzp + snz * 0.038, sux, suz, lw - 0.02, 0.022, sy - 0.018, sy + 0.018);
        }
      }
    }

    // 2 grey wheeled dumpsters parked beside the white service shed (IMG_3105 mid-distance)
    {
      const rux = WALL_FRAME.ax;
      const ruz = WALL_FRAME.az;
      addWheeledDumpster(mats, batch, -10.1, 49.2, rux, ruz, 1.38, 1.04, 1.34);
      addWheeledDumpster(mats, batch, -9.1, 50.6, rux, ruz, 1.38, 1.04, 1.34);
    }
  }

  // 5C. 4-Storey balcony hotel block (6465301UF1366N_part4, top = toB0(12.8), IMG_3099, 3105, 3118)
  const mainHotel = byId("6465301UF1366N_part4");
  if (mainHotel) {
    const ring = mainHotel.ring;
    const gMin = minGroundOf(ring);
    const hTop = toB0(12.8); // +12.26 m
    extrudePoly(plasterClean, concrete, ring, gMin - 0.4, hTop, [], gMin);
    addPolyShadowCore(plaster, ring, gMin - 0.4, hTop, 0.16);

    // Roof parapet + terracotta eaves trim around top
    const cw = orientRing(cleanRing(ring), true);
    for (let i = 0; i < cw.length; i++) {
      const a = cw[i];
      const b = cw[(i + 1) % cw.length];
      wallBlock(plasterClean, a, b, 0.32, hTop - 0.05, hTop + 0.55);
      copingCap(terracotta, a, b, 0.4, hTop + 0.55, hTop + 0.55, 0.08);
    }

    // Helper for deep recessed hotel balcony loggias with full-height white party walls, horizontal slabs & crisp slim steel balustrades
    const buildBalconyFacade = (
      fa: P2,
      fb: P2,
      nx: number,
      nz: number,
      bayCount: number,
      proj: number,
    ) => {
      const dx = fb[0] - fa[0];
      const dz = fb[1] - fa[1];
      const len = Math.hypot(dx, dz);
      const ux = dx / len;
      const uz = dz / len;
      const tiers = [toB0(4.1), toB0(6.95), toB0(9.8)];
      const bayW = (len - 1.6) / bayCount;

      for (const floorY of tiers) {
        // Deep projecting white horizontal balcony slab + darker concrete ceiling soffit underneath
        const slabCenterX = (fa[0] + fb[0]) * 0.5 + nx * (proj * 0.5);
        const slabCenterZ = (fa[1] + fb[1]) * 0.5 + nz * (proj * 0.5);
        orientedSolid(plasterClean, slabCenterX, slabCenterZ, ux, uz, len - 0.25, proj, floorY - 0.24, floorY);
        orientedSolid(concrete, slabCenterX, slabCenterZ, ux, uz, len - 0.4, proj - 0.08, floorY - 0.27, floorY - 0.235);

        // Crisp slim metallic steel balcony balustrade along outer edge (IMG_3099)
        const railY0 = floorY + 0.09;
        const railY1 = floorY + 1.04;
        const rStartX = fa[0] + ux * 0.3 + nx * (proj - 0.06);
        const rStartZ = fa[1] + uz * 0.3 + nz * (proj - 0.06);
        const rEndX = fb[0] - ux * 0.3 + nx * (proj - 0.06);
        const rEndZ = fb[1] - uz * 0.3 + nz * (proj - 0.06);
        rod(steel, v3(rStartX, railY1, rStartZ), v3(rEndX, railY1, rEndZ), 0.024, 0.024, 6);
        rod(steel, v3(rStartX, railY0, rStartZ), v3(rEndX, railY0, rEndZ), 0.016, 0.016, 6);

        const balCount = Math.floor((len - 0.6) / 0.28);
        for (let k = 0; k <= balCount; k++) {
          const f = k / balCount;
          const bx = lerp(rStartX, rEndX, f);
          const bz = lerp(rStartZ, rEndZ, f);
          const r = k % 12 === 0 ? 0.02 : 0.01;
          rod(steel, v3(bx, floorY, bz), v3(bx, railY1, bz), r, r, 4);
        }

        // Full-height white vertical party walls & deeply recessed dark glazed loggia doors
        for (let b = 0; b <= bayCount; b++) {
          const t = 0.8 + b * bayW;
          const px = fa[0] + ux * t + nx * (proj * 0.48);
          const pz = fa[1] + uz * t + nz * (proj * 0.48);
          orientedSolid(plasterClean, px, pz, ux, uz, 0.2, proj * 0.94, floorY, floorY + 2.68);
          // Inset shadow caster inside each party wall so loggia floors get real angled sun shadows
          orientedSolid(plaster, px, pz, ux, uz, 0.05, proj * 0.75, floorY + 0.06, floorY + 2.55);

          if (b < bayCount) {
            const bt = 0.8 + (b + 0.5) * bayW;
            const gx = fa[0] + ux * bt;
            const gz = fa[1] + uz * bt;
            const dw = bayW * 0.74;
            // Shaded concrete loggia back-wall & deep dark recessed interior glazing cavity
            orientedSolid(concrete, gx + nx * 0.018, gz + nz * 0.018, ux, uz, bayW - 0.22, 0.035, floorY, floorY + 2.64);
            orientedSolid(ironBlack, gx + nx * 0.032, gz + nz * 0.032, ux, uz, dw + 0.04, 0.04, floorY + 0.01, floorY + 2.24);
            orientedSolid(glass, gx + nx * 0.056, gz + nz * 0.056, ux, uz, dw - 0.04, 0.025, floorY + 0.04, floorY + 2.19);
            // Warm timber sliding-door head, threshold & 3-pane vertical mullions
            orientedSolid(timberDark, gx + nx * 0.072, gz + nz * 0.072, ux, uz, dw + 0.06, 0.055, floorY + 2.18, floorY + 2.25);
            orientedSolid(timberDark, gx + nx * 0.072, gz + nz * 0.072, ux, uz, dw + 0.06, 0.055, floorY, floorY + 0.05);
            for (const s of [-0.5, -0.16, 0.16, 0.5]) {
              orientedSolid(
                timberDark,
                gx + ux * (s * dw) + nx * 0.074,
                gz + uz * (s * dw) + nz * 0.074,
                ux,
                uz,
                0.052,
                0.055,
                floorY + 0.04,
                floorY + 2.2,
              );
            }
          }
        }
      }
      // Top overhanging canopy roof slab above 3rd balcony tier
      const topCx = (fa[0] + fb[0]) * 0.5 + nx * (proj * 0.52);
      const topCz = (fa[1] + fb[1]) * 0.5 + nz * (proj * 0.52);
      orientedSolid(plasterClean, topCx, topCz, ux, uz, len - 0.15, proj + 0.12, hTop - 0.26, hTop);
      orientedSolid(concrete, topCx, topCz, ux, uz, len - 0.3, proj, hTop - 0.29, hTop - 0.255);
    };

    // Hero SW balcony facade: (-20.86, 10.89) -> (11.55, 48.76) (~49.8 m long, 11 bays)
    const fa: P2 = [-20.86, 10.89];
    const fb: P2 = [11.55, 48.76];
    const fLen = Math.hypot(fb[0] - fa[0], fb[1] - fa[1]);
    buildBalconyFacade(fa, fb, -(fb[1] - fa[1]) / fLen, (fb[0] - fa[0]) / fLen, 11, 1.65);

    // NW end balcony facade visible from X3A/X3F: (-20.0, 10.16) -> (-9.34, 1.2) (~13.9 m, 3 bays)
    const nwa: P2 = [-20.0, 10.16];
    const nwb: P2 = [-9.34, 1.2];
    const nwLen = Math.hypot(nwb[0] - nwa[0], nwb[1] - nwa[1]);
    buildBalconyFacade(nwa, nwb, (nwb[1] - nwa[1]) / nwLen, -(nwb[0] - nwa[0]) / nwLen, 3, 1.35);
  }
}

// ---------------------------------------------------------------------------
// 6. Forecourt Landmarks (Tower, 90 MILES Block, Garden Wall)
// ---------------------------------------------------------------------------
function buildForecourtLandmarks(
  mats: X3Mats,
  batch: (m: Material) => MeshBuilder,
  plasterClean: MeshBuilder,
): void {
  const plaster = batch(mats.plaster);
  const terracotta = batch(mats.base.terracotta);
  const ironBlack = batch(mats.base.ironBlack);
  const steel = batch(mats.base.steel);
  const painted = batch(mats.base.painted);
  const timberDark = batch(mats.base.timberDark);
  const awning = batch(mats.base.awning);

  // 6A. Iconic white tapered square tower at (-16.4, 54.7), turn = 46 deg, top = toB0(9.60) = +9.06 m
  {
    const [cx, cz] = beachLane.tower.centre as P2;
    const rad = (beachLane.tower.turn * Math.PI) / 180;
    const ca = Math.cos(rad);
    const sa = Math.sin(rad);
    const topY = toB0(beachLane.tower.top); // +9.06 m
    const gRef = x3Y(cx, cz);
    const botY = gRef - 0.55;
    const hBot = 2.7 * 0.5;
    const hTop = 2.15 * 0.5;

    const corner = (lx: number, lz: number, y: number): V3 => [
      cx + lx * ca - lz * sa,
      y,
      cz + lx * sa + lz * ca,
    ];
    // Clockwise from above: (-,-), (+,-), (+,+), (-,+)
    const signs: P2[] = [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ];
    const bPts = signs.map(([sx, sz]) => corner(sx * hBot, sz * hBot, botY));
    const tPts = signs.map(([sx, sz]) => corner(sx * hTop, sz * hTop, topY));

    // Four tapered plaster faces (q -> p for CW ring gives outward normal, unshared flat face normals)
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      plasterClean.quadUV(
        bPts[j],
        bPts[i],
        tPts[i],
        tPts[j],
        [0, botY - gRef],
        [2.7, botY - gRef],
        [2.42, topY - gRef],
        [0.28, topY - gRef],
      );
    }
    // Roof cap & base
    plasterClean.quad(tPts[0], tPts[3], tPts[2], tPts[1]);
    plasterClean.quad(bPts[0], bPts[1], bPts[2], bPts[3]);
    // Inset tower shadow-caster core
    orientedSolid(plaster, cx, cz, ca, sa, 1.85, 1.85, botY, topY - 0.12, gRef);

    // Overhanging cornice parapet collar at roof top
    orientedSolid(plasterClean, cx, cz, ca, sa, 2.3, 2.3, topY - 0.16, topY + 0.06);

    // 3 narrow crisp deeply-recessed dark vertical slits near the top on ALL FOUR faces (IMG_3105, 3118)
    const slitY0 = topY - 1.56;
    const slitY1 = topY - 0.34;
    const slitMidFrac = ((slitY0 + slitY1) * 0.5 - botY) / (topY - botY);
    const halfAtSlit = lerp(hBot, hTop, slitMidFrac);

    const faceAxes: { nx: number; nz: number; tx: number; tz: number }[] = [
      { nx: sa, nz: -ca, tx: ca, tz: sa }, // -lz face
      { nx: ca, nz: sa, tx: -sa, tz: ca }, // +lx face
      { nx: -sa, nz: ca, tx: -ca, tz: -sa }, // +lz face
      { nx: -ca, nz: -sa, tx: sa, tz: -ca }, // -lx face
    ];
    for (const f of faceAxes) {
      for (const sOff of [-0.36, 0, 0.36]) {
        const sx = cx + f.nx * (halfAtSlit + 0.012) + f.tx * sOff;
        const sz = cz + f.nz * (halfAtSlit + 0.012) + f.tz * sOff;
        orientedSolid(ironBlack, sx + f.nx * 0.008, sz + f.nz * 0.008, f.tx, f.tz, 0.13, 0.036, slitY0, slitY1);
        for (const side of [-1, 1]) {
          orientedSolid(
            plasterClean,
            sx + f.tx * (side * 0.088) + f.nx * 0.032,
            sz + f.tz * (side * 0.088) + f.nz * 0.032,
            f.tx,
            f.tz,
            0.048,
            0.075,
            slitY0 - 0.04,
            slitY1 + 0.04,
          );
        }
        orientedSolid(plasterClean, sx + f.nx * 0.034, sz + f.nz * 0.034, f.tx, f.tz, 0.224, 0.078, slitY1, slitY1 + 0.05);
        orientedSolid(plasterClean, sx + f.nx * 0.034, sz + f.nz * 0.034, f.tx, f.tz, 0.224, 0.078, slitY0 - 0.05, slitY0);
      }
    }

    // Steel TV aerial mast with Yagi crossbars on tower roof (IMG_3105, 3118)
    const mastTop = topY + 2.85;
    orientedSolid(steel, cx, cz, ca, sa, 0.24, 0.24, topY + 0.04, topY + 0.12);
    rod(steel, v3(cx, topY + 0.06, cz), v3(cx, mastTop, cz), 0.032, 0.018, 8);
    const addYagi = (y: number, dirX: number, dirZ: number, boomLen: number, bars: number) => {
      const px = -dirZ;
      const pz = dirX;
      rod(
        steel,
        v3(cx - dirX * boomLen * 0.4, y, cz - dirZ * boomLen * 0.4),
        v3(cx + dirX * boomLen * 0.6, y, cz + dirZ * boomLen * 0.6),
        0.014,
        0.012,
        6,
      );
      for (let i = 0; i < bars; i++) {
        const f = i / (bars - 1);
        const bx = cx + dirX * lerp(-boomLen * 0.38, boomLen * 0.56, f);
        const bz = cz + dirZ * lerp(-boomLen * 0.38, boomLen * 0.56, f);
        const halfBar = lerp(0.44, 0.19, f);
        rod(steel, v3(bx - px * halfBar, y, bz - pz * halfBar), v3(bx + px * halfBar, y, bz + pz * halfBar), 0.009, 0.009, 5);
      }
    };
    addYagi(topY + 1.88, ca, sa, 1.35, 6);
    addYagi(topY + 2.58, -sa, ca, 1.05, 5);
  }

  // 6B. 90 MILES 2-storey white block (6364501UF1366S_part5 SE edge, top = toB0(5.60), IMG_3118)
  {
    const nm = forecourt.ninetyMiles;
    const ring = nm.ring as P2[];
    const topY = toB0(nm.top); // +5.06 m
    const gMin = minGroundOf(ring);
    // Extended foundation (-0.55 m) so X3J has zero under-wall gap
    extrudePoly(plasterClean, plasterClean, ring, gMin - 0.55, topY, [], gMin);
    addPolyShadowCore(plaster, ring, gMin - 0.55, topY, 0.14);
    const cw = orientRing(cleanRing(ring), true);
    for (let i = 0; i < cw.length; i++) {
      const a = cw[i];
      const b = cw[(i + 1) % cw.length];
      copingCap(plasterClean, a, b, 0.28, topY, topY, 0.08);
    }

    // Commercial `90 miles` black fascia signboard high on the SE forecourt corner facing X3J (IMG_3118)
    const sa = ring[0]; // (-7.33, 64.06)
    const sb = ring[1]; // (-13.83, 68.06)
    const dx = sb[0] - sa[0];
    const dz = sb[1] - sa[1];
    const len = Math.hypot(dx, dz);
    const ux = dx / len;
    const uz = dz / len;
    // Outward SE normal toward forecourt
    const [ncx, ncz] = polyCentroid(ring);
    let nx = dz / len;
    let nz = -dx / len;
    if (((sa[0] + sb[0]) * 0.5 - ncx) * nx + ((sa[1] + sb[1]) * 0.5 - ncz) * nz < 0) {
      nx = -nx;
      nz = -nz;
    }
    const sg = forecourt.sign;
    const sx = sa[0] + ux * sg.along;
    const sz = sa[1] + uz * sg.along;
    addSignBoard(
      mats,
      batch,
      "90miles",
      sx,
      sz,
      nx,
      nz,
      topY - sg.below - sg.height * 0.5,
      sg.width,
      sg.height,
      0.032,
      mats.base.ironBlack,
      0.02,
    );

    // Lower stepped white perimeter wall with refined doorway & blue-white striped awning along forecourt west side (IMG_3118)
    const stepPts: P2[] = [
      [-7.33, 64.06],
      [-4.2, 68.4],
      [-0.2, 72.1],
      [5.41, 78.23],
    ];
    const stepHeights = [2.45, 2.2, 2.0];
    for (let i = 0; i + 1 < stepPts.length; i++) {
      const a = stepPts[i];
      const b = stepPts[i + 1];
      const ga = x3Y(a[0], a[1]);
      const gb = x3Y(b[0], b[1]);
      const h = stepHeights[i];
      // Extended foundation down -0.55 m (beyond -0.45 m) for zero under-wall gap in X3J
      wallBlock(plasterClean, a, b, 0.26, ga - 0.55, ga + h, gb - 0.55, gb + h, Math.min(ga, gb));
      copingCap(plasterClean, a, b, 0.32, ga + h, gb + h, 0.07);
      addWallShadowCore(plaster, a, b, 0.26, ga - 0.55, ga + h, gb - 0.55, gb + h);
      // Closed white/dark service doors & awning along forecourt wall
      const segDx = b[0] - a[0];
      const segDz = b[1] - a[1];
      const segLen = Math.hypot(segDx, segDz);
      const sux = segDx / segLen;
      const suz = segDz / segLen;
      const snx = suz; // NE toward forecourt
      const snz = -sux;
      const mx = (a[0] + b[0]) * 0.5;
      const mz = (a[1] + b[1]) * 0.5;
      const mg = (ga + gb) * 0.5;
      if (i === 0) {
        // Refined recessed white doorway with dark frame jambs, head lintel & twin white paneled leaves
        orientedSolid(ironBlack, mx + snx * 0.132, mz + snz * 0.132, sux, suz, 1.42, 0.045, mg - 0.08, mg + 2.1);
        for (const side of [-1, 1]) {
          orientedSolid(
            painted,
            mx + sux * (side * 0.33) + snx * 0.15,
            mz + suz * (side * 0.33) + snz * 0.15,
            sux,
            suz,
            0.62,
            0.036,
            mg - 0.02,
            mg + 2.04,
          );
        }
        orientedSolid(plasterClean, mx + snx * 0.165, mz + snz * 0.165, sux, suz, 1.56, 0.075, mg + 2.1, mg + 2.2);
        // Refined blue-and-white striped sloped awning with dark iron side arms & crisp front valance
        const awHalf = 1.45;
        const awProj = 0.98;
        const awA: P2 = [mx - sux * awHalf + snx * 0.14, mz - suz * awHalf + snz * 0.14];
        const awB: P2 = [mx + sux * awHalf + snx * 0.14, mz + suz * awHalf + snz * 0.14];
        const awC: P2 = [awB[0] + snx * awProj, awB[1] + snz * awProj];
        const awD: P2 = [awA[0] + snx * awProj, awA[1] + snz * awProj];
        slab(
          awning,
          [p3(awA[0], mg + 2.38, awA[1]), p3(awB[0], mg + 2.38, awB[1]), p3(awC[0], mg + 2.04, awC[1]), p3(awD[0], mg + 2.04, awD[1])],
          0.055,
        );
        // Front awning valance skirt & steel front roller bar + dark iron support arms
        wallBlock(awning, awD, awC, 0.035, mg + 1.88, mg + 2.04);
        rod(ironBlack, v3(awD[0], mg + 2.0, awD[1]), v3(awC[0], mg + 2.0, awC[1]), 0.018, 0.018, 6);
        for (const [wPt, fPt] of [
          [awA, awD],
          [awB, awC],
        ] as [P2, P2][]) {
          rod(ironBlack, v3(wPt[0], mg + 2.06, wPt[1]), v3(fPt[0], mg + 2.0, fPt[1]), 0.014, 0.014, 6);
          rod(ironBlack, v3(wPt[0], mg + 1.72, wPt[1]), v3(fPt[0], mg + 2.0, fPt[1]), 0.012, 0.012, 6);
        }
      } else if (i === 1) {
        orientedSolid(ironBlack, mx + snx * 0.132, mz + snz * 0.132, sux, suz, 1.08, 0.05, mg - 0.08, mg + 1.92);
        orientedSolid(timberDark, mx + snx * 0.15, mz + snz * 0.15, sux, suz, 0.98, 0.04, mg - 0.02, mg + 1.88);
      }
    }
  }

  // 6C. Low plane-tree garden wall on forecourt east side (IMG_3118, 3119)
  {
    const gw = forecourt.gardenWall;
    const pts = gw.points as P2[];
    for (let i = 0; i + 1 < pts.length; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const ga = x3Y(a[0], a[1]);
      const gb = x3Y(b[0], b[1]);
      wallBlock(plasterClean, a, b, gw.thickness, ga - 0.45, ga + gw.height, gb - 0.45, gb + gw.height, Math.min(ga, gb));
      copingCap(plasterClean, a, b, gw.thickness + 0.06, ga + gw.height, gb + gw.height, 0.07);
      addWallShadowCore(plaster, a, b, gw.thickness, ga - 0.45, ga + gw.height, gb - 0.45, gb + gw.height);
    }
    // Crisp end piers
    for (const pt of [pts[0], pts[pts.length - 1]]) {
      const g = x3Y(pt[0], pt[1]);
      orientedSolid(plasterClean, pt[0], pt[1], 1, 0, 0.34, 0.34, g - 0.45, g + gw.height + 0.12, g);
      orientedSolid(terracotta, pt[0], pt[1], 1, 0, 0.4, 0.4, g + gw.height + 0.12, g + gw.height + 0.18);
    }
  }
}

// ---------------------------------------------------------------------------
// 7. Beach Lane Walls & East Cantilevered Terrace (IMG_2613, 3066, 3067)
// ---------------------------------------------------------------------------
function buildBeachLaneArchitecture(
  mats: X3Mats,
  batch: (m: Material) => MeshBuilder,
  plasterClean: MeshBuilder,
): void {
  const plaster = batch(mats.plaster);
  const terracotta = batch(mats.base.terracotta);
  const concrete = batch(mats.concrete);
  const sandstone = batch(mats.sandstone);
  const ironGreen = batch(mats.base.ironGreen);
  const ironBlack = batch(mats.base.ironBlack);
  const painted = batch(mats.base.painted);

  // 7A. East raised terrace, white building behind & deep cantilevered eaves + beams (IMG_2613)
  {
    const et = beachLane.eastTerrace;
    const ring = et.ring as P2[];
    // Lane-side wall line: (12.29, 74.48) -> (14.69, 77.22) -> (29.57, 94.54)
    const wallPts: P2[] = [ring[2], ring[1], ring[0]];
    for (let i = 0; i + 1 < wallPts.length; i++) {
      const a = wallPts[i];
      const b = wallPts[i + 1];
      const segLen = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const subs = Math.max(1, Math.round(segLen / 5));
      for (let s = 0; s < subs; s++) {
        const p0: P2 = [lerp(a[0], b[0], s / subs), lerp(a[1], b[1], s / subs)];
        const p1: P2 = [lerp(a[0], b[0], (s + 1) / subs), lerp(a[1], b[1], (s + 1) / subs)];
        const g0 = x3Y(p0[0], p0[1]);
        const g1 = x3Y(p1[0], p1[1]);
        wallBlock(plasterClean, p0, p1, et.wallThickness, g0 - 0.35, g0 + et.wallHeight, g1 - 0.35, g1 + et.wallHeight, Math.min(g0, g1));
        copingCap(terracotta, p0, p1, et.wallThickness + 0.08, g0 + et.wallHeight, g1 + et.wallHeight, 0.07);
        addWallShadowCore(plaster, p0, p1, et.wallThickness, g0 - 0.35, g0 + et.wallHeight, g1 - 0.35, g1 + et.wallHeight);
      }
    }

    // Terrace deck slab
    const tGround = minGroundOf(ring);
    extrudePoly(concrete, concrete, ring, tGround - 0.3, tGround + 0.14);

    // Long white building behind the terrace (registry 6465801UF1366N_part3, h = 3.6 m):
    // flat white slab roof continuous with cantilevered eaves and clean blank white wall (IMG_2613)
    const host = (skeleton.buildings as unknown as SkelBuilding[]).find((b) => b.id === "6465801UF1366N_part3");
    const backA = ring[3]; // (13.18, 73.74)
    const backB = ring[4]; // (30.52, 93.74)
    const hostGround = (x3Y(backA[0], backA[1]) + x3Y(backB[0], backB[1])) * 0.5;
    const hostRoofY = hostGround + 3.6;

    if (host) {
      const hMin = minGroundOf(host.ring);
      extrudePoly(plasterClean, plasterClean, host.ring, hMin - 0.35, hostRoofY, [], hMin);
      addPolyShadowCore(plaster, host.ring, hMin - 0.35, hostRoofY, 0.14);
    }

    const bdx = backB[0] - backA[0];
    const bdz = backB[1] - backA[1];
    const bLen = Math.hypot(bdx, bdz);
    const bux = bdx / bLen;
    const buz = bdz / bLen;
    // Outward SW normal toward beach lane: (-buz, bux)
    const bnx = -buz;
    const bnz = bux;

    // Deep cantilevered white roof eaves (projection 1.8 m) + rhythmic chunky cantilevered concrete beams every 2.6 m (IMG_2613)
    const eavesProj = 1.8;
    const eavesThick = 0.2;
    const e0: P2 = [backA[0] - bux * 0.2, backA[1] - buz * 0.2];
    const e1: P2 = [backB[0] + bux * 0.2, backB[1] + buz * 0.2];
    const e2: P2 = [e1[0] + bnx * eavesProj, e1[1] + bnz * eavesProj];
    const e3: P2 = [e0[0] + bnx * eavesProj, e0[1] + bnz * eavesProj];
    slab(
      plaster,
      [p3(e0[0], hostRoofY, e0[1]), p3(e3[0], hostRoofY, e3[1]), p3(e2[0], hostRoofY, e2[1]), p3(e1[0], hostRoofY, e1[1])],
      eavesThick,
    );

    // Rhythmic chunky white cantilevered concrete beams every 2.6 m under the eaves soffit
    const soffitY = hostRoofY - eavesThick;
    for (let t = 0.9; t <= bLen - 0.5; t += 2.6) {
      const root: P2 = [backA[0] + bux * t - bnx * 0.08, backA[1] + buz * t - bnz * 0.08];
      const tip: P2 = [backA[0] + bux * t + bnx * (eavesProj - 0.14), backA[1] + buz * t + bnz * (eavesProj - 0.14)];
      wallBlock(plaster, root, tip, 0.22, soffitY - 0.34, soffitY + 0.02, soffitY - 0.22, soffitY + 0.02);
    }
  }

  // 7B. Continuous stepped white plastered villa boundary wall along west footway (IMG_2613, 3067)
  // Runs cleanly to the Paseo mouth corner (s = 34.65) with buttress piers & recessed white paneled double garage/garden doors
  const mouthCorner = beachPt(34.65, -2.78);
  {
    const basePts = lawnWall.points as P2[];
    const lwPts: P2[] = [basePts[0], basePts[1], mouthCorner];
    const thick = lawnWall.thickness;

    const addRecessedWhiteDoubleDoor = (
      dm: P2,
      ux: number,
      uz: number,
      nx: number,
      nz: number,
      dw: number,
      dh: number,
    ) => {
      const gD = x3Y(dm[0], dm[1]) + 0.12;
      const faceX = dm[0] + nx * (thick * 0.5);
      const faceZ = dm[1] + nz * (thick * 0.5);
      // Dark shadow recess border & crisp proud white plaster head/jamb surround
      orientedSolid(ironBlack, faceX + nx * 0.012, faceZ + nz * 0.012, ux, uz, dw + 0.08, 0.03, gD - 0.04, gD + dh + 0.04);
      orientedSolid(plasterClean, faceX + nx * 0.04, faceZ + nz * 0.04, ux, uz, dw + 0.22, 0.075, gD + dh + 0.03, gD + dh + 0.13);
      for (const side of [-1, 1]) {
        orientedSolid(
          plasterClean,
          faceX + ux * (side * (dw * 0.5 + 0.065)) + nx * 0.038,
          faceZ + uz * (side * (dw * 0.5 + 0.065)) + nz * 0.038,
          ux,
          uz,
          0.09,
          0.07,
          gD - 0.04,
          gD + dh + 0.06,
        );
        // White paneled timber door leaf + upper/lower recessed panel trim
        const lx = faceX + ux * (side * dw * 0.25) + nx * 0.025;
        const lz = faceZ + uz * (side * dw * 0.25) + nz * 0.025;
        orientedSolid(painted, lx, lz, ux, uz, dw * 0.47, 0.035, gD, gD + dh);
        for (const [py0, py1] of [
          [0.14, dh * 0.44],
          [dh * 0.52, dh - 0.14],
        ] as [number, number][]) {
          orientedSolid(ironBlack, lx + nx * 0.018, lz + nz * 0.018, ux, uz, dw * 0.34, 0.012, gD + py0, gD + py1);
          orientedSolid(painted, lx + nx * 0.022, lz + nz * 0.022, ux, uz, dw * 0.3, 0.014, gD + py0 + 0.025, gD + py1 - 0.025);
        }
      }
      // Subtle centre meeting seam
      orientedSolid(ironBlack, faceX + nx * 0.044, faceZ + nz * 0.044, ux, uz, 0.018, 0.012, gD, gD + dh);
    };

    for (let seg = 0; seg + 1 < lwPts.length; seg++) {
      const a = lwPts[seg];
      const b = lwPts[seg + 1];
      const dx = b[0] - a[0];
      const dz = b[1] - a[1];
      const len = Math.hypot(dx, dz);
      const ux = dx / len;
      const uz = dz / len;
      // Lane-facing NE outward normal: (uz, -ux)
      const nx = uz;
      const nz = -ux;
      const bays = Math.max(2, Math.round(len / 4.2));

      for (let i = 0; i < bays; i++) {
        const p0: P2 = [lerp(a[0], b[0], i / bays), lerp(a[1], b[1], i / bays)];
        const p1: P2 = [lerp(a[0], b[0], (i + 1) / bays), lerp(a[1], b[1], (i + 1) / bays)];
        const gMid = x3Y((p0[0] + p1[0]) * 0.5, (p0[1] + p1[1]) * 0.5);
        // Step height cleanly up toward the Paseo mouth (2.10 m -> 2.38 m matching IMG_2613)
        const bayH = seg === 1 && i === bays - 1 ? 2.38 : seg === 1 ? 2.22 : 2.12;
        const topY = gMid + bayH;
        const gMin = Math.min(x3Y(p0[0], p0[1]), x3Y(p1[0], p1[1]));
        wallBlock(plasterClean, p0, p1, thick, gMin - 0.45, topY, gMin - 0.45, topY, gMin);
        copingCap(plasterClean, p0, p1, thick + 0.08, topY, topY, 0.08);
        addWallShadowCore(plaster, p0, p1, thick, gMin - 0.45, topY);

        // Buttress pier at each stepped bay boundary
        const gPier = x3Y(p0[0], p0[1]);
        orientedSolid(
          plasterClean,
          p0[0] + nx * 0.09,
          p0[1] + nz * 0.09,
          ux,
          uz,
          0.38,
          thick + 0.2,
          gPier - 0.45,
          topY + 0.1,
          gPier,
        );
        orientedSolid(
          plasterClean,
          p0[0] + nx * 0.09,
          p0[1] + nz * 0.09,
          ux,
          uz,
          0.44,
          thick + 0.26,
          topY + 0.1,
          topY + 0.16,
        );
      }

      // Tall terminal corner buttress pier at the Paseo mouth (IMG_2613 left edge)
      if (seg === lwPts.length - 2) {
        const gEnd = x3Y(b[0], b[1]);
        const endH = 2.46;
        orientedSolid(
          plasterClean,
          b[0] + nx * 0.08,
          b[1] + nz * 0.08,
          ux,
          uz,
          0.46,
          thick + 0.24,
          gEnd - 0.45,
          gEnd + endH,
          gEnd,
        );
        orientedSolid(
          plasterClean,
          b[0] + nx * 0.08,
          b[1] + nz * 0.08,
          ux,
          uz,
          0.52,
          thick + 0.3,
          gEnd + endH,
          gEnd + endH + 0.08,
          gEnd,
        );
        // Short return leg turning SW behind the sandstone mouth corner so no brown hill peeks out in X3K
        const retEnd: P2 = [b[0] - nx * 4.2, b[1] - nz * 4.2];
        const gRet = x3Y(retEnd[0], retEnd[1]);
        wallBlock(plasterClean, b, retEnd, 0.28, gEnd - 0.45, gEnd + 2.25, gRet - 0.45, gRet + 2.25, Math.min(gEnd, gRet));
        copingCap(plasterClean, b, retEnd, 0.34, gEnd + 2.25, gRet + 2.25, 0.07);
        addWallShadowCore(plaster, b, retEnd, 0.28, gEnd - 0.45, gEnd + 2.25, gRet - 0.45, gRet + 2.25);
      }

      // Recessed white paneled double garage/garden doors along segment 1 (IMG_2613 foreground-left & mid-left)
      if (seg === 1) {
        addRecessedWhiteDoubleDoor([lerp(a[0], b[0], 0.72), lerp(a[1], b[1], 0.72)], ux, uz, nx, nz, 1.62, 1.98);
        addRecessedWhiteDoubleDoor([lerp(a[0], b[0], 0.28), lerp(a[1], b[1], 0.28)], ux, uz, nx, nz, 1.5, 1.88);
      }
    }
  }

  // 7C. Small ochre rubble sandstone base corner right at bottom-left Paseo mouth (s = 34.65..35.75) + Paseo seafront fence turning SW (IMG_2613, 3066, 3067)
  {
    const mouthTip = beachPt(35.65, -2.92);
    const paseoFencePts: P2[] = [
      mouthCorner,
      mouthTip,
      [23.2, 98.8],
      [18.5, 99.6],
      [11.5, 102.0],
    ];
    const baseH = 0.78;
    const fenceH = 1.38;
    for (let i = 0; i + 1 < paseoFencePts.length; i++) {
      const a = paseoFencePts[i];
      const b = paseoFencePts[i + 1];
      const gA = x3Y(a[0], a[1]);
      const gB = x3Y(b[0], b[1]);
      const gMin = Math.min(gA, gB);
      // Ochre rubble sandstone base plinth
      wallBlock(sandstone, a, b, 0.34, gA - 0.4, gA + baseH, gB - 0.4, gB + baseH, gMin);
      copingCap(concrete, a, b, 0.4, gA + baseH, gB + baseH, 0.06);

      // Dark-green vertical-bar Paseo fence above the sandstone plinth
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const yTopA = gA + baseH + 0.06 + fenceH;
      const yTopB = gB + baseH + 0.06 + fenceH;
      const yBotA = gA + baseH + 0.14;
      const yBotB = gB + baseH + 0.14;
      rod(ironGreen, v3(a[0], yTopA, a[1]), v3(b[0], yTopB, b[1]), 0.022, 0.022, 6);
      rod(ironGreen, v3(a[0], yBotA, a[1]), v3(b[0], yBotB, b[1]), 0.018, 0.018, 6);

      const posts = Math.max(1, Math.round(len / 2.2));
      for (let p = 0; p <= posts; p++) {
        const f = p / posts;
        const px = lerp(a[0], b[0], f);
        const pz = lerp(a[1], b[1], f);
        const y0 = lerp(gA + baseH + 0.04, gB + baseH + 0.04, f);
        const y1 = lerp(yTopA + 0.04, yTopB + 0.04, f);
        orientedSolid(ironGreen, px, pz, 1, 0, 0.055, 0.055, y0, y1);
      }

      const bars = Math.max(2, Math.floor(len / 0.15));
      for (let k = 1; k < bars; k++) {
        const f = k / bars;
        const bx = lerp(a[0], b[0], f);
        const bz = lerp(a[1], b[1], f);
        const y0 = lerp(yBotA, yBotB, f);
        const y1 = lerp(yTopA, yTopB, f);
        rod(ironGreen, v3(bx, y0, bz), v3(bx, y1, bz), 0.01, 0.01, 4);
      }
    }
  }
}

// ---------------------------------------------------------------------------
// 8. Facing Villacana Residences, Community Office & Front Patios
// ---------------------------------------------------------------------------
function buildResidencesOfficeAndPatios(
  mats: X3Mats,
  batch: (m: Material) => MeshBuilder,
  plasterClean: MeshBuilder,
): void {
  const plaster = batch(mats.plaster);
  const roof = batch(mats.base.roof);
  const terracotta = batch(mats.base.terracotta);
  const concrete = batch(mats.concrete);
  const greyBin = batch(mats.greyBin);
  const glass = batch(mats.base.glass);
  const timberDark = batch(mats.base.timberDark);
  const timber = batch(mats.base.timber);
  const azulejo = batch(mats.azulejo);
  const ironBlack = batch(mats.base.ironBlack);
  const ironGreen = batch(mats.base.ironGreen);
  const steel = batch(mats.base.steel);
  const grass = batch(mats.base.lawn);

  // 8A. Extrude registry buildings from public/map/skeleton.json in X3 zone (including NW X3C villas, skipping REGISTRY)
  const skelBuildings = skeleton.buildings as unknown as SkelBuilding[];
  for (const b of skelBuildings) {
    if (!b.floors || b.floors <= 0 || !b.ring || b.ring.length < 3) continue;
    if (REGISTRY_IDS.has(b.id) || CUSTOM_BUILDING_IDS.has(b.id)) continue;

    const ring = cleanRing(b.ring);
    if (ring.length < 3 || Math.abs(signedArea(ring)) < 1.0) continue;

    const [x0, z0, x1, z1] = bbox(ring);
    const [cx, cz] = polyCentroid(ring);
    // Skip B0 zone so zero double-building occurs, while including NW corner villas visible from X3C (IMG_3131)
    const inMainX3 = cx >= -118 && x1 >= -118;
    const inNorthCornerX3C = cx >= -136 && cz <= -25;
    if ((!inMainX3 && !inNorthCornerX3C) || x0 > 44 || z1 < -85 || z0 > 106) continue;

    const gMin = minGroundOf(ring);
    const gCenter = x3Y(cx, cz);
    const isHighRise = b.floors >= 5;
    const isCommunityOffice = b.id === "6364501UF1366S_part5";
    const isCervantesSouthGable = b.id === "6365201UF1366N_part2";
    const isNorthCornerVilla = b.id === "6265501UF1366N_part4";
    const isNorthCornerUpper = b.id === "6265501UF1366N_part5";
    const h = isHighRise
      ? clamp(b.floors, 5, 11) * 3.05
      : isNorthCornerVilla
        ? 3.45
        : b.floors === 1
          ? 3.25
          : 6.15;
    const topY = gCenter + h;
    const flatWhiteRoof = isCommunityOffice || isNorthCornerVilla || isNorthCornerUpper;
    const useCleanShell =
      isNorthCornerVilla || isNorthCornerUpper || isCommunityOffice || isCervantesSouthGable || isHighRise;
    const wallBucket = useCleanShell ? plasterClean : plaster;

    extrudePoly(
      wallBucket,
      isHighRise ? concrete : flatWhiteRoof ? wallBucket : roof,
      ring,
      gMin - 0.45,
      topY,
      b.holes ?? [],
      gMin,
    );
    if (useCleanShell) {
      addPolyShadowCore(plaster, ring, gMin - 0.45, topY, 0.14);
    }

    if (isHighRise) {
      // Multi-storey balcony apartment/hotel block (6366901UF1366N_part1, IMG_2444 top-left & IMG_3129):
      // deep recessed balcony loggias, full-height white party walls, horizontal balcony slabs & slim metal balustrades
      const cw = orientRing(ring, true);
      for (let i = 0; i < cw.length; i++) {
        const a = cw[i];
        const c = cw[(i + 1) % cw.length];
        wallBlock(plasterClean, a, c, 0.34, topY - 0.05, topY + 0.7);
        copingCap(plasterClean, a, c, 0.4, topY + 0.7, topY + 0.7, 0.07);
        const dx = c[0] - a[0];
        const dz = c[1] - a[1];
        const len = Math.hypot(dx, dz);
        if (len < 4.5) continue;
        const ux = dx / len;
        const uz = dz / len;
        const nx = dz / len;
        const nz = -dx / len;
        const floorsShown = Math.min(b.floors, 10);
        const proj = 1.25;
        const bayCount = Math.max(2, Math.floor((len - 1.2) / 3.8));
        const bayW = (len - 1.2) / bayCount;

        for (let fl = 1; fl < floorsShown; fl++) {
          const fy = gCenter + fl * 3.05;
          // Projecting horizontal white balcony slab + darker concrete underside soffit
          orientedSolid(
            plasterClean,
            (a[0] + c[0]) * 0.5 + nx * (proj * 0.5),
            (a[1] + c[1]) * 0.5 + nz * (proj * 0.5),
            ux,
            uz,
            len - 0.5,
            proj,
            fy - 0.2,
            fy + 0.04,
          );
          orientedSolid(
            concrete,
            (a[0] + c[0]) * 0.5 + nx * (proj * 0.5),
            (a[1] + c[1]) * 0.5 + nz * (proj * 0.5),
            ux,
            uz,
            len - 0.65,
            proj - 0.08,
            fy - 0.23,
            fy - 0.195,
          );
          // Crisp slim metallic steel balcony handrail & rhythmic vertical balusters
          const rStartX = a[0] + ux * 0.45 + nx * (proj - 0.06);
          const rStartZ = a[1] + uz * 0.45 + nz * (proj - 0.06);
          const rEndX = c[0] - ux * 0.45 + nx * (proj - 0.06);
          const rEndZ = c[1] - uz * 0.45 + nz * (proj - 0.06);
          rod(steel, v3(rStartX, fy + 1.04, rStartZ), v3(rEndX, fy + 1.04, rEndZ), 0.022, 0.022, 5);
          rod(steel, v3(rStartX, fy + 0.12, rStartZ), v3(rEndX, fy + 0.12, rEndZ), 0.015, 0.015, 5);
          const bals = Math.max(4, Math.floor((len - 0.9) / 0.55));
          for (let k = 0; k <= bals; k++) {
            const f = k / bals;
            const bx = lerp(rStartX, rEndX, f);
            const bz = lerp(rStartZ, rEndZ, f);
            rod(steel, v3(bx, fy + 0.04, bz), v3(bx, fy + 1.04, bz), 0.011, 0.011, 4);
          }

          // Full-height white vertical party walls & recessed dark glazed loggia doors
          for (let bay = 0; bay <= bayCount; bay++) {
            const pt = 0.6 + bay * bayW;
            orientedSolid(
              plasterClean,
              a[0] + ux * pt + nx * (proj * 0.48),
              a[1] + uz * pt + nz * (proj * 0.48),
              ux,
              uz,
              0.18,
              proj * 0.92,
              fy + 0.04,
              fy + 2.86,
            );
            if (bay < bayCount) {
              const bt = 0.6 + (bay + 0.5) * bayW;
              const gx = a[0] + ux * bt;
              const gz = a[1] + uz * bt;
              const dw = bayW * 0.72;
              orientedSolid(concrete, gx + nx * 0.016, gz + nz * 0.016, ux, uz, bayW - 0.2, 0.032, fy + 0.04, fy + 2.8);
              orientedSolid(ironBlack, gx + nx * 0.03, gz + nz * 0.03, ux, uz, dw, 0.036, fy + 0.06, fy + 2.26);
              orientedSolid(glass, gx + nx * 0.052, gz + nz * 0.052, ux, uz, dw - 0.08, 0.024, fy + 0.1, fy + 2.22);
              orientedSolid(timberDark, gx + nx * 0.066, gz + nz * 0.066, ux, uz, dw + 0.04, 0.045, fy + 2.2, fy + 2.27);
              for (const s of [-0.5, 0, 0.5]) {
                orientedSolid(
                  timberDark,
                  gx + ux * (s * dw) + nx * 0.066,
                  gz + uz * (s * dw) + nz * 0.066,
                  ux,
                  uz,
                  0.05,
                  0.045,
                  fy + 0.08,
                  fy + 2.22,
                );
              }
            }
          }
        }
      }
    } else {
      const cw = orientRing(ring, true);
      if (flatWhiteRoof) {
        // Clean flat white parapet roof matching IMG_3098 (Community Office) & IMG_3131 (NW corner villas)
        for (let i = 0; i < cw.length; i++) {
          const a = cw[i];
          const c = cw[(i + 1) % cw.length];
          wallBlock(plasterClean, a, c, 0.28, topY - 0.05, topY + 0.34);
          copingCap(plasterClean, a, c, 0.34, topY + 0.34, topY + 0.34, 0.07);
        }
      } else {
        addTerracottaRoof(roof, terracotta, ring, topY, b.holes ?? []);
      }

      // Add shuttered windows & occasional blank plaques on prominent street-facing facades
      for (let i = 0; i < cw.length; i++) {
        // Suppress generic shuttered windows on Community Office NNW face (4->5, 8->9, IMG_3098) and 90 MILES SE face (19->20, IMG_3118)
        if (isCommunityOffice && (i === 4 || i === 8 || i === 19)) continue;
        // Suppress generic brown shutters & stray blank frame on Cervantes south gable visible in X3B / IMG_3202
        if (isCervantesSouthGable && (i === 0 || i === 6)) continue;
        // Suppress generic brown shutters on NW corner villas (6265501UF1366N_part4 & part5) — custom IMG_3131 arched openings built below
        if (isNorthCornerVilla || isNorthCornerUpper) continue;

        const a = cw[i];
        const c = cw[(i + 1) % cw.length];
        const dx = c[0] - a[0];
        const dz = c[1] - a[1];
        const len = Math.hypot(dx, dz);
        if (len < 3.6) continue;
        const mx = (a[0] + c[0]) * 0.5;
        const mz = (a[1] + c[1]) * 0.5;
        // Focus window detail on facades facing the Picasso corridor, car park, formal garden & Calle Bolivia
        if (mx < -122 || mx > 34 || mz < -75 || mz > 92) continue;
        const ux = dx / len;
        const uz = dz / len;
        const nx = dz / len;
        const nz = -dx / len;
        const fg = x3Y(mx, mz);

        const count = Math.min(3, Math.max(1, Math.floor((len - 1.2) / 3.4)));
        for (let k = 0; k < count; k++) {
          const frac = (k + 0.5) / count;
          const wx = lerp(a[0], c[0], frac);
          const wz = lerp(a[1], c[1], frac);
          const wg = x3Y(wx, wz);
          addShutteredWindow(mats, batch, wx, wz, ux, uz, nx, nz, wg + 1.05, 1.05, 1.2, true);
          if (b.floors >= 2) {
            addShutteredWindow(mats, batch, wx, wz, ux, uz, nx, nz, wg + 3.95, 1.05, 1.2, true);
          }
        }
        // Subtle strictly BLANK ceramic resident plaque near corner on low residential facades
        if (len > 5.0 && i === 0) {
          addBlankPlaque(
            mats.base.timberDark,
            mats.base.ceramicWhite,
            batch,
            a[0] + ux * 0.75,
            a[1] + uz * 0.75,
            ux,
            uz,
            nx,
            nz,
            fg + 1.55,
            0.24,
            0.18,
            0.025,
          );
        }
      }

      // Photographed NW corner villa behind CALLE DE PICASSO plinth (6265501UF1366N_part4, IMG_3131, IMG_3134):
      // bright white plasterClean, closed warm timber doorway on south side, wide recessed arched picture window & stepped upper parapet
      if (isNorthCornerVilla) {
        // East facade facing Calle de Picasso / X3C: cw[0] (-123.96, -57.81) -> cw[1] (-120.39, -51.94)
        const ea = cw[0];
        const eb = cw[1];
        const edx = eb[0] - ea[0];
        const edz = eb[1] - ea[1];
        const eLen = Math.hypot(edx, edz) || 1;
        const eux = edx / eLen;
        const euz = edz / eLen;
        const enx = edz / eLen; // ENE outward normal facing X3C
        const enz = -edx / eLen;

        // 1. Closed warm timber front door at south end aligned with picasso-patio-n0a open entry (IMG_3131 left)
        {
          const dxp = lerp(ea[0], eb[0], 0.84);
          const dzp = lerp(ea[1], eb[1], 0.84);
          const dg = x3Y(dxp, dzp);
          const dw = 1.02;
          const dh = 2.08;
          orientedSolid(ironBlack, dxp + enx * 0.02, dzp + enz * 0.02, eux, euz, dw + 0.08, 0.04, dg - 0.05, dg + dh + 0.04);
          orientedSolid(timber, dxp + enx * 0.036, dzp + enz * 0.036, eux, euz, dw, 0.04, dg, dg + dh);
          for (const side of [-0.46, 0, 0.46]) {
            orientedSolid(
              timberDark,
              dxp + eux * (side * dw) + enx * 0.056,
              dzp + euz * (side * dw) + enz * 0.056,
              eux,
              euz,
              0.045,
              0.018,
              dg + 0.02,
              dg + dh - 0.02,
            );
          }
          orientedSolid(
            steel,
            dxp - eux * 0.36 + enx * 0.068,
            dzp - euz * 0.36 + enz * 0.068,
            eux,
            euz,
            0.03,
            0.035,
            dg + 0.98,
            dg + 1.12,
          );
          // Strictly BLANK resident door plaque & black wall carriage lantern beside doorway (IMG_3131)
          addBlankPlaque(
            mats.base.ironBlack,
            mats.base.ceramicWhite,
            batch,
            dxp - eux * 0.72,
            dzp - euz * 0.72,
            eux,
            euz,
            enx,
            enz,
            dg + 1.56,
            0.22,
            0.16,
            0.02,
          );
          orientedSolid(
            ironBlack,
            dxp - eux * 0.72 + enx * 0.08,
            dzp - euz * 0.72 + enz * 0.08,
            eux,
            euz,
            0.14,
            0.14,
            dg + 1.78,
            dg + 2.04,
          );
        }

        // 2. Wide recessed arched picture window + secondary recessed arched window along east facade (IMG_3131)
        {
          const wx1 = lerp(ea[0], eb[0], 0.48);
          const wz1 = lerp(ea[1], eb[1], 0.48);
          addRecessedArchedWindow(mats, batch, wx1, wz1, eux, euz, enx, enz, x3Y(wx1, wz1) + 1.02, 1.56, 1.16, 0.16);

          const wx2 = lerp(ea[0], eb[0], 0.16);
          const wz2 = lerp(ea[1], eb[1], 0.16);
          addRecessedArchedWindow(mats, batch, wx2, wz2, eux, euz, enx, enz, x3Y(wx2, wz2) + 1.04, 0.9, 1.08, 0.24);
        }

        // 3. Stepped Andalusian white upper terrace/gable screen rising over the south-west half (IMG_3131 top-left)
        {
          const ux0 = lerp(ea[0], eb[0], 0.52) - enx * 1.4;
          const uz0 = lerp(ea[1], eb[1], 0.52) - enz * 1.4;
          const upperH = 2.45;
          orientedSolid(plasterClean, ux0, uz0, eux, euz, 3.6, 3.2, topY - 0.1, topY + upperH, gCenter);
          orientedSolid(plaster, ux0, uz0, eux, euz, 3.3, 2.9, topY - 0.1, topY + upperH - 0.08, gCenter);
          orientedSolid(plasterClean, ux0, uz0, eux, euz, 3.74, 3.34, topY + upperH, topY + upperH + 0.07, gCenter);
          // Small upper recessed arched stairwell window facing X3C
          addRecessedArchedWindow(
            mats,
            batch,
            ux0 + enx * 1.6,
            uz0 + enz * 1.6,
            eux,
            euz,
            enx,
            enz,
            topY + 0.72,
            0.78,
            1.02,
            0.32,
          );
        }

        // 4. North facade facing Calle de Juan Gris (cw[7] -> cw[0], IMG_3134): recessed arched window
        if (cw.length >= 8) {
          const na = cw[7];
          const nb = cw[0];
          const ndx = nb[0] - na[0];
          const ndz = nb[1] - na[1];
          const nLen = Math.hypot(ndx, ndz) || 1;
          const nux = ndx / nLen;
          const nuz = ndz / nLen;
          const nnx = ndz / nLen;
          const nnz = -ndx / nLen;
          const nwx = (na[0] + nb[0]) * 0.5;
          const nwz = (na[1] + nb[1]) * 0.5;
          addRecessedArchedWindow(mats, batch, nwx, nwz, nux, nuz, nnx, nnz, x3Y(nwx, nwz) + 1.05, 1.15, 1.12, 0.22);
        }
      }

      // Adjacent 2-storey corner villa (6265501UF1366N_part5) visible behind part4 in X3C: crisp recessed arched upper windows
      if (isNorthCornerUpper) {
        for (let i = 0; i < cw.length; i++) {
          const a = cw[i];
          const c = cw[(i + 1) % cw.length];
          const dx = c[0] - a[0];
          const dz = c[1] - a[1];
          const len = Math.hypot(dx, dz);
          if (len < 3.0) continue;
          const ux = dx / len;
          const uz = dz / len;
          const nx = dz / len;
          const nz = -dx / len;
          // Only add upper recessed arched windows on east/north-east faces facing Calle de Picasso / X3C
          if (nx < 0.25 && nz > -0.25) continue;
          const mx = (a[0] + c[0]) * 0.5;
          const mz = (a[1] + c[1]) * 0.5;
          const mg = x3Y(mx, mz);
          addRecessedArchedWindow(mats, batch, mx, mz, ux, uz, nx, nz, mg + 3.85, 1.05, 1.18, 0.24);
        }
      }

      // Photographed Cervantes east south gable wall on 6365201UF1366N_part2 (IMG_3202, IMG_2444, data/cervantes_east_details.json):
      // recessed dark arched window with black iron grille bars, flush white meter cupboard, vertical downpipe,
      // dark grey cement damp-course plinth band, clay barrel roof tiles along parapet, chimney stack with triangular terracotta flue cap,
      // and low white foreground planter wall supporting the X3B green iron lamp post
      if (isCervantesSouthGable) {
        const sg = cervantesEastDetails.southGableWall;
        const [ax, az] = sg.wallStart as P2;
        const [bx, bz] = sg.wallEnd as P2;
        const dx = bx - ax;
        const dz = bz - az;
        const len = Math.hypot(dx, dz) || 1;
        const tx = dx / len;
        const tz = dz / len;
        // Outward NNW normal pointing into Calle Miguel de Cervantes
        const nx = dz / len;
        const nz = -dx / len;
        const inX = -nx; // SSE inward into house roof
        const inZ = -nz;
        const painted = batch(mats.base.painted);

        // 1. Recessed dark arched window with white arched drip surround, sill & projecting black iron grille
        const win = sg.window;
        const wx = lerp(ax, bx, win.t);
        const wz = lerp(az, bz, win.t);
        const wG = x3Y(wx, wz);
        const hw = win.width * 0.5;
        const ySill = wG + win.sillHeight;
        const ySpring = wG + win.springHeight;
        const archRise = win.archTopHeight - win.springHeight;
        const strips = 10;
        for (let s = 0; s < strips; s++) {
          const t0 = -hw + (win.width * s) / strips;
          const t1 = -hw + (win.width * (s + 1)) / strips;
          const tm = (t0 + t1) * 0.5;
          const sw = t1 - t0 + 0.004;
          const u = tm / hw;
          const archY = ySpring + archRise * Math.sqrt(Math.max(0, 1 - u * u));
          orientedSolid(
            glass,
            wx + tx * tm + nx * 0.015,
            wz + tz * tm + nz * 0.015,
            tx,
            tz,
            sw,
            0.03,
            ySill + 0.01,
            archY,
          );
          const outerHw = hw + 0.07;
          const outerU = tm / outerHw;
          const outerArchY = ySpring + (archRise + 0.08) * Math.sqrt(Math.max(0, 1 - outerU * outerU));
          orientedSolid(
            plasterClean,
            wx + tx * tm + nx * 0.025,
            wz + tz * tm + nz * 0.025,
            tx,
            tz,
            sw + 0.012,
            0.05,
            archY,
            outerArchY,
          );
        }
        // White plaster sill ledge
        orientedSolid(plasterClean, wx + nx * 0.045, wz + nz * 0.045, tx, tz, win.width + 0.14, 0.09, ySill - 0.05, ySill + 0.01);
        // Projecting black iron bar grille (vertical + horizontal bars + wall mounting lugs)
        const barOut = win.grilleDepth;
        const grilleTop = ySpring + 0.04;
        for (let v = 0; v < win.verticalBars; v++) {
          const uOff = lerp(-hw, hw, v / (win.verticalBars - 1));
          const vx = wx + tx * uOff + nx * barOut;
          const vz = wz + tz * uOff + nz * barOut;
          rod(ironBlack, v3(vx, ySill + 0.01, vz), v3(vx, grilleTop, vz), 0.01, 0.01, 6);
        }
        for (let hb = 0; hb < win.horizontalBars; hb++) {
          const hy = lerp(ySill + 0.06, grilleTop - 0.06, hb / (win.horizontalBars - 1));
          rod(
            ironBlack,
            v3(wx - tx * (hw + 0.015) + nx * barOut, hy, wz - tz * (hw + 0.015) + nz * barOut),
            v3(wx + tx * (hw + 0.015) + nx * barOut, hy, wz + tz * (hw + 0.015) + nz * barOut),
            0.011,
            0.011,
            6,
          );
        }
        for (const side of [-1, 1]) {
          for (const ly of [ySill + 0.12, grilleTop - 0.1]) {
            const lx0 = wx + tx * (side * hw);
            const lz0 = wz + tz * (side * hw);
            rod(ironBlack, v3(lx0, ly, lz0), v3(lx0 + nx * barOut, ly, lz0 + nz * barOut), 0.009, 0.009, 5);
          }
        }

        // 2. Flush white meter cupboard near the NE corner (IMG_3202 left foreground)
        {
          const mx = lerp(ax, bx, 0.91);
          const mz = lerp(az, bz, 0.91);
          const mG = x3Y(mx, mz);
          const y0 = mG + 0.44;
          const y1 = mG + 1.04;
          orientedSolid(painted, mx + nx * 0.011, mz + nz * 0.011, tx, tz, 0.44, 0.022, y0 - 0.01, y1 + 0.01);
          orientedSolid(ironBlack, mx + nx * 0.014, mz + nz * 0.014, tx, tz, 0.38, 0.024, y0 + 0.025, y1 - 0.025);
          orientedSolid(painted, mx + nx * 0.018, mz + nz * 0.018, tx, tz, 0.35, 0.028, y0 + 0.038, y1 - 0.038);
          orientedSolid(
            steel,
            mx - tx * 0.12 + nx * 0.033,
            mz - tz * 0.12 + nz * 0.033,
            tx,
            tz,
            0.03,
            0.01,
            (y0 + y1) * 0.5 - 0.028,
            (y0 + y1) * 0.5 + 0.028,
          );
        }

        // 3. Vertical white rainwater downpipe (IMG_2444 right foreground)
        {
          const dp = sg.downpipe;
          const dpx = lerp(ax, bx, dp.t) + nx * dp.offsetFromWall;
          const dpz = lerp(az, bz, dp.t) + nz * dp.offsetFromWall;
          const dpG = x3Y(dpx, dpz);
          rod(painted, v3(dpx, dpG + dp.bottomHeight, dpz), v3(dpx, dpG + dp.topHeight, dpz), dp.radius, dp.radius, 10);
          rod(
            painted,
            v3(dpx, dpG + dp.topHeight - 0.1, dpz),
            v3(dpx, dpG + dp.topHeight + 0.02, dpz),
            dp.radius * 1.15,
            dp.radius * 1.55,
            10,
          );
          for (const frac of [0.14, 0.52, 0.88]) {
            const cy = dpG + lerp(dp.bottomHeight, dp.topHeight, frac);
            rod(painted, v3(dpx, cy - 0.015, dpz), v3(dpx, cy + 0.015, dpz), dp.radius * 1.18, dp.radius * 1.18, 10);
          }
        }

        // 4. Dark grey cement damp-course plinth band (0.14 m tall, 0.03 m proud) along the base of part2 (IMG_2444 & IMG_3202)
        {
          const plinthSegs = 6;
          for (let i = 0; i < plinthSegs; i++) {
            const p0: P2 = [
              lerp(ax, bx, i / plinthSegs) + nx * 0.015,
              lerp(az, bz, i / plinthSegs) + nz * 0.015,
            ];
            const p1: P2 = [
              lerp(ax, bx, (i + 1) / plinthSegs) + nx * 0.015,
              lerp(az, bz, (i + 1) / plinthSegs) + nz * 0.015,
            ];
            const g0 = x3Y(p0[0], p0[1]);
            const g1 = x3Y(p1[0], p1[1]);
            wallBlock(greyBin, p0, p1, 0.03, g0 - 0.06, g0 + 0.14, g1 - 0.06, g1 + 0.14, Math.min(g0, g1));
          }
        }

        // 5. Rounded whitewashed parapet coping + rhythmic clay barrel roof tiles along the gable parapet (IMG_2444 top-right)
        {
          const pA: P2 = [ax + inX * 0.14, az + inZ * 0.14];
          const pB: P2 = [bx + inX * 0.14, bz + inZ * 0.14];
          copingCap(plasterClean, pA, pB, 0.34, topY + 0.06, topY + 0.06, 0.14);
          const tileCount = Math.floor((len - 0.6) / 0.22);
          for (let k = 0; k <= tileCount; k++) {
            const f = 0.04 + 0.92 * (k / Math.max(1, tileCount));
            const rx = lerp(ax, bx, f);
            const rz = lerp(az, bz, f);
            rod(
              terracotta,
              v3(rx + inX * 0.24, topY + 0.14, rz + inZ * 0.24),
              v3(rx + inX * 0.95, topY + 0.34, rz + inZ * 0.95),
              0.085,
              0.08,
              6,
            );
          }
        }

        // 6. Prominent whitewashed chimney stack with triangular terracotta flue cap (IMG_2444 upper-right skyline)
        {
          const chX = lerp(ax, bx, 0.56) + inX * 1.15;
          const chZ = lerp(az, bz, 0.56) + inZ * 1.15;
          const chBot = topY - 0.05;
          const chTop = topY + 1.08;
          // Chunky whitewashed chimney body + rounded plaster collar
          orientedSolid(plasterClean, chX, chZ, tx, tz, 1.18, 0.64, chBot, chTop, gCenter);
          orientedSolid(plaster, chX, chZ, tx, tz, 0.9, 0.36, chBot, chTop - 0.08, gCenter);
          orientedSolid(plasterClean, chX, chZ, tx, tz, 1.24, 0.7, chTop - 0.08, chTop + 0.04, gCenter);
          // Triangular terracotta flue cap (pitched two-slope gable rooflet + dark triangular flue recess)
          const capY0 = chTop + 0.04;
          const capY1 = capY0 + 0.36;
          const capW = 0.44;
          const capD = 0.52;
          // Dark recessed flue opening beneath the triangular cap
          orientedSolid(ironBlack, chX, chZ, tx, tz, capW * 0.62, capD * 0.78, capY0, capY0 + 0.22);
          // Left & right pitched terracotta roof cheeks forming the triangular cap silhouette
          const steps = 6;
          for (let s = 0; s < steps; s++) {
            const f0 = s / steps;
            const f1 = (s + 1) / steps;
            const fm = (f0 + f1) * 0.5;
            const span = capW * (1 - fm * 0.85);
            const y0 = lerp(capY0, capY1, f0);
            const y1 = lerp(capY0, capY1, f1) + 0.015;
            for (const side of [-1, 1]) {
              const off = side * (span * 0.5);
              orientedSolid(
                terracotta,
                chX + tx * off,
                chZ + tz * off,
                tx,
                tz,
                0.075,
                capD,
                y0,
                y1,
              );
            }
          }
          // Terracotta ridge cap tile across the triangular peak
          rod(
            terracotta,
            v3(chX - inX * (capD * 0.52), capY1 + 0.02, chZ - inZ * (capD * 0.52)),
            v3(chX + inX * (capD * 0.52), capY1 + 0.02, chZ + inZ * (capD * 0.52)),
            0.055,
            0.055,
            6,
          );
        }

        // 7. Low white plastered foreground planter wall on right side of X3B (IMG_3202 bottom-right, cervantes s=136.1..139.6, o=-1.90..-4.0)
        // Encloses the raised lawn corner and supports the green iron junction lantern post at (-78.3, 10.3)
        {
          const cSW = cervantesPt(136.15, -1.9);
          const cSE = cervantesPt(139.55, -1.9);
          const cNW = cervantesPt(136.15, -4.1);
          const cNE = cervantesPt(139.55, -4.1);
          const wallH = 0.44;
          const gSW = x3Y(cSW[0], cSW[1]);
          const gSE = x3Y(cSE[0], cSE[1]);
          const gNW = x3Y(cNW[0], cNW[1]);
          // Front L-shaped white plastered retaining wall facing Cervantes opening & Calle de Picasso
          wallBlock(plasterClean, cSW, cSE, 0.28, gSW - 0.35, gSW + wallH, gSE - 0.35, gSE + wallH, Math.min(gSW, gSE));
          copingCap(plasterClean, cSW, cSE, 0.34, gSW + wallH, gSE + wallH, 0.055);
          addWallShadowCore(plaster, cSW, cSE, 0.28, gSW - 0.35, gSW + wallH, gSE - 0.35, gSE + wallH);

          wallBlock(plasterClean, cSW, cNW, 0.28, gSW - 0.35, gSW + wallH, gNW - 0.35, gNW + wallH, Math.min(gSW, gNW));
          copingCap(plasterClean, cSW, cNW, 0.34, gSW + wallH, gNW + wallH, 0.055);
          addWallShadowCore(plaster, cSW, cNW, 0.28, gSW - 0.35, gSW + wallH, gNW - 0.35, gNW + wallH);

          // Raised grass infill inside the planter corner
          const bedY = Math.min(gSW, gSE, gNW) + wallH - 0.04;
          extrudePoly(grass, grass, [cSW, cSE, cNE, cNW], bedY - 0.35, bedY);

          // Square white lantern mounting plinth + dark-green bolted steel baseplate flush on top of corner wall at junctionLantern (-78.3, 10.3)
          const [lx, lz] = cervantesEastDetails.junctionLantern.at as P2;
          const lg = x3Y(lx, lz);
          orientedSolid(plasterClean, lx, lz, tx, tz, 0.54, 0.54, lg - 0.3, lg + wallH + 0.02, lg);
          orientedSolid(ironGreen, lx, lz, tx, tz, 0.28, 0.28, lg + wallH + 0.01, lg + wallH + 0.06);
          for (const su of [-0.1, 0.1]) {
            for (const sv of [-0.1, 0.1]) {
              const bxBolt = lx + tx * su - tz * sv;
              const bzBolt = lz + tz * su + tx * sv;
              rod(steel, v3(bxBolt, lg + wallH + 0.05, bzBolt), v3(bxBolt, lg + wallH + 0.085, bzBolt), 0.013, 0.013, 6);
            }
          }
        }
      }
    }
  }

  // 8B. Community Office facade (IMG_3098): Comunidad Villacana Oficinas parapet header, arched entrance,
  // white framed directory board, recessed office windows & plaza park bench on 6364501UF1366S_part5 NNW faces.
  {
    // Main NNW wall of 6364501UF1366S_part5 facing the formal garden & X3E: (-62.95, 53.61) -> (-49.77, 45.71)
    const oa: P2 = [-62.95, 53.61];
    const ob: P2 = [-49.77, 45.71];
    const dx = ob[0] - oa[0];
    const dz = ob[1] - oa[1];
    const len = Math.hypot(dx, dz);
    const ux = dx / len;
    const uz = dz / len;
    // Outward NNW normal toward formal garden / south plaza: (uz, -ux) -> (-0.514, -0.858)
    const nx = uz;
    const nz = -ux;

    // Right-center recessed office entrance porch & arched doorway (t = 0.72 -> ~(-53.46, 47.92))
    const px = lerp(oa[0], ob[0], 0.72);
    const pz = lerp(oa[1], ob[1], 0.72);
    const g = x3Y(px, pz);
    const porchW = 2.6;
    const porchD = 0.55;
    const archSpring = g + 2.05;
    const archR = 0.98;

    // Two projecting clean plaster porch piers (backed by shadow core)
    for (const side of [-1, 1]) {
      const lx = px + ux * (side * (archR + 0.24)) + nx * (porchD * 0.5);
      const lz = pz + uz * (side * (archR + 0.24)) + nz * (porchD * 0.5);
      orientedSolid(plasterClean, lx, lz, ux, uz, 0.48, porchD, g - 0.3, g + 3.2, g);
    }
    // Arched spandrel lintel across the top of the porch
    const archSegs = 10;
    for (let i = 0; i < archSegs; i++) {
      const t0 = lerp(-archR, archR, i / archSegs);
      const t1 = lerp(-archR, archR, (i + 1) / archSegs);
      const tm = (t0 + t1) * 0.5;
      const archY = archSpring + Math.sqrt(Math.max(0, archR * archR - tm * tm));
      orientedSolid(
        plasterClean,
        px + ux * tm + nx * (porchD * 0.5),
        pz + uz * tm + nz * (porchD * 0.5),
        ux,
        uz,
        t1 - t0 + 0.02,
        porchD,
        archY,
        g + 3.2,
        g,
      );
    }
    // Clean white parapet coping trim above the porch
    orientedSolid(
      plasterClean,
      px + nx * (porchD * 0.52),
      pz + nz * (porchD * 0.52),
      ux,
      uz,
      porchW + 0.14,
      porchD + 0.1,
      g + 3.18,
      g + 3.3,
      g,
    );
    // Recessed closed glazed double doors inside the office porch
    orientedSolid(glass, px + nx * 0.06, pz + nz * 0.06, ux, uz, 1.72, 0.05, g + 0.04, g + 2.38);
    orientedSolid(timberDark, px + nx * 0.09, pz + nz * 0.09, ux, uz, 0.07, 0.06, g + 0.04, g + 2.38);
    orientedSolid(timberDark, px + nx * 0.09, pz + nz * 0.09, ux, uz, 1.8, 0.06, g + 2.36, g + 2.44);
    for (const side of [-1, 1]) {
      orientedSolid(
        timberDark,
        px + ux * (side * 0.88) + nx * 0.09,
        pz + uz * (side * 0.88) + nz * 0.09,
        ux,
        uz,
        0.07,
        0.06,
        g + 0.04,
        g + 2.38,
      );
    }
    // Public Comunidad Villacana Oficinas parapet header (IMG_3098)
    addSignBoard(
      mats,
      batch,
      "comunidad",
      px + nx * porchD,
      pz + nz * porchD,
      nx,
      nz,
      g + 2.94,
      2.3,
      0.56,
      0.026,
      mats.base.timberDark,
      0.02,
    );

    // Framed white community office directory board mounted to the west of the porch (IMG_3098)
    const dirX = lerp(oa[0], ob[0], 0.48);
    const dirZ = lerp(oa[1], ob[1], 0.48);
    const gDir = x3Y(dirX, dirZ);
    addSignBoard(
      mats,
      batch,
      "oficinas-board",
      dirX,
      dirZ,
      nx,
      nz,
      gDir + 2.15,
      1.35,
      0.92,
      0.032,
      mats.base.timberDark,
      0.035,
    );

    // Recessed dark-framed office entrance doorway & glazed side windows (IMG_3098 right-of-center)
    for (const [tf, winW, y0, y1] of [
      [0.34, 1.35, 0.05, 2.22],
      [0.18, 1.15, 0.95, 2.15],
    ] as [number, number, number, number][]) {
      const wx = lerp(oa[0], ob[0], tf);
      const wz = lerp(oa[1], ob[1], tf);
      const gw = x3Y(wx, wz);
      orientedSolid(glass, wx + nx * 0.03, wz + nz * 0.03, ux, uz, winW - 0.14, 0.04, gw + y0 + 0.06, gw + y1 - 0.06);
      orientedSolid(timberDark, wx + nx * 0.05, wz + nz * 0.05, ux, uz, winW, 0.06, gw + y1 - 0.08, gw + y1);
      orientedSolid(timberDark, wx + nx * 0.05, wz + nz * 0.05, ux, uz, winW, 0.06, gw + y0, gw + y0 + 0.08);
      for (const sSide of [-1, 1]) {
        orientedSolid(
          timberDark,
          wx + ux * (sSide * (winW * 0.5 - 0.04)) + nx * 0.05,
          wz + uz * (sSide * (winW * 0.5 - 0.04)) + nz * 0.05,
          ux,
          uz,
          0.08,
          0.06,
          gw + y0,
          gw + y1,
        );
      }
      // Subtle plaster hood eyebrow over the doorway/window
      orientedSolid(
        plasterClean,
        wx + nx * 0.16,
        wz + nz * 0.16,
        ux,
        uz,
        winW + 0.36,
        0.26,
        gw + y1 + 0.04,
        gw + y1 + 0.16,
        gw,
      );
    }

    // East Community Office wing face (edge 8: (-49.37, 46.04) -> (-45.29, 43.53), facing X3E left-of-centre)
    const ea: P2 = [-49.37, 46.04];
    const eb: P2 = [-45.29, 43.53];
    const edx = eb[0] - ea[0];
    const edz = eb[1] - ea[1];
    const elen = Math.hypot(edx, edz);
    const eux = edx / elen;
    const euz = edz / elen;
    const enx = euz;
    const enz = -eux;
    const ex = lerp(ea[0], eb[0], 0.5);
    const ez = lerp(ea[1], eb[1], 0.5);
    const ge = x3Y(ex, ez);
    // Second doorway, estimated. IMG_3098 shows one Comunidad sign, on the other entrance.
    orientedSolid(glass, ex + enx * 0.04, ez + enz * 0.04, eux, euz, 1.45, 0.05, ge + 0.05, ge + 2.25);
    orientedSolid(timberDark, ex + enx * 0.06, ez + enz * 0.06, eux, euz, 1.55, 0.06, ge + 2.22, ge + 2.3);
    orientedSolid(timberDark, ex + enx * 0.06, ez + enz * 0.06, eux, euz, 0.07, 0.06, ge + 0.05, ge + 2.25);

    // Dark timber & cast-iron Mediterranean park bench on the left formal-plaza walkway (IMG_3098)
    const benchX = -47.6;
    const benchZ = 35.8;
    addMediterraneanParkBench(mats, batch, benchX, benchZ, -0.45, -0.89, x3Y(benchX, benchZ) + 0.04);
  }

  // 8C. Low white front-patio boundary walls (h = 0.62 m), piers (h = 1.05 m) & closed timber picket gates (data/picasso_front_patios.json, IMG_3196)
  {
    const fOrigin = frontPatios.frame.origin as P2;
    const fToward = frontPatios.frame.toward as P2;
    const pFrame: Frame = frameFrom(fOrigin, [fToward[0] - fOrigin[0], fToward[1] - fOrigin[1]]);
    // Verified sign: +o is east toward car park = -across in frameFrom
    const patioPt = (s: number, o: number): P2 => toWorld(pFrame, s, -o);
    const ux = pFrame.ax;
    const uz = pFrame.az;
    const wallH = 0.62;
    const pierH = 1.05;
    const thick = frontPatios.wall.thickness; // 0.24 m
    const pierW = frontPatios.wall.pierWidth; // 0.34 m

    const addPier = (s: number, o: number) => {
      const [px, pz] = patioPt(s, o);
      const g = x3Y(px, pz);
      orientedSolid(plaster, px, pz, ux, uz, pierW, pierW, g - 0.28, g + pierH, g);
      orientedSolid(plaster, px, pz, ux, uz, pierW + 0.06, pierW + 0.06, g + pierH, g + pierH + 0.05);
    };

    const addWallRun = (sA: number, oA: number, sB: number, oB: number, h: number, t: number) => {
      const a = patioPt(sA, oA);
      const b = patioPt(sB, oB);
      if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 0.15) return;
      const gA = x3Y(a[0], a[1]);
      const gB = x3Y(b[0], b[1]);
      wallBlock(plaster, a, b, t, gA - 0.28, gA + h, gB - 0.28, gB + h, Math.min(gA, gB));
      copingCap(plaster, a, b, t + 0.05, gA + h, gB + h, 0.05);
    };

    for (const patio of frontPatios.patios) {
      const isVerge = patio.kind === "verge";
      const h = isVerge ? frontPatios.wall.vergeHeight : wallH;
      const t = isVerge ? frontPatios.wall.vergeThickness : thick;
      const gate = "gate" in patio && Array.isArray(patio.gate) ? (patio.gate as [number, number]) : null;

      if (gate) {
        const [g0, g1] = gate;
        if (g0 - patio.s0 > 0.35) {
          addWallRun(patio.s0, patio.oFront, g0 - pierW * 0.4, patio.oFront, h, t);
        }
        if (patio.s1 - g1 > 0.35) {
          addWallRun(g1 + pierW * 0.4, patio.oFront, patio.s1, patio.oFront, h, t);
        }
        // Piers flanking the gate
        addPier(g0, patio.oFront);
        addPier(g1, patio.oFront);

        // Closed dark timber picket gate between g0 and g1 (IMG_3196)
        const ga = patioPt(g0 + pierW * 0.45, patio.oFront);
        const gb = patioPt(g1 - pierW * 0.45, patio.oFront);
        const gBase = Math.min(x3Y(ga[0], ga[1]), x3Y(gb[0], gb[1]));
        const gateLen = Math.hypot(gb[0] - ga[0], gb[1] - ga[1]);
        if (gateLen > 0.3) {
          // Two horizontal dark rails
          wallBlock(timberDark, ga, gb, 0.045, gBase + 0.22, gBase + 0.29);
          wallBlock(timberDark, ga, gb, 0.045, gBase + 0.78, gBase + 0.85);
          // 7 vertical timber pickets
          const pickets = 7;
          for (let k = 0; k < pickets; k++) {
            const f = (k + 0.5) / pickets;
            const px = lerp(ga[0], gb[0], f);
            const pz = lerp(ga[1], gb[1], f);
            orientedSolid(timber, px, pz, ux, uz, 0.065, 0.032, gBase + 0.06, gBase + 0.96);
          }
        }
      } else {
        addWallRun(patio.s0, patio.oFront, patio.s1, patio.oFront, h, t);
      }

      // Corner piers on non-verge patios
      if (!isVerge) {
        addPier(patio.s0, patio.oFront);
        addPier(patio.s1, patio.oFront);
      }

      // Party return walls
      if (patio.northWall) {
        addWallRun(patio.s0, patio.oFront, patio.s0, patio.oBack, wallH + 0.25, thick);
      }
      if (patio.southWall) {
        addWallRun(patio.s1, patio.oFront, patio.s1, patio.oBack, wallH + 0.25, thick);
      }

      // Optional white curved-crest bench pier with azulejo tile trim inside patio (IMG_3196)
      if (patio.bench && gate) {
        const bs = gate[0] > (patio.s0 + patio.s1) * 0.5 ? patio.s0 + 1.35 : patio.s1 - 1.35;
        const [bx, bz] = patioPt(bs, patio.oFront - 0.55);
        const bg = x3Y(bx, bz);
        orientedSolid(plaster, bx, bz, ux, uz, 1.15, 0.42, bg - 0.22, bg + 0.46, bg);
        orientedSolid(azulejo, bx, bz, ux, uz, 1.18, 0.44, bg + 0.46, bg + 0.5);
      }
    }
  }
}

export function buildX3Architecture(mats: X3Mats, batch: (mat: Material) => MeshBuilder): void {
  const plasterClean = batch(makePlasterCleanMat());
  buildLongCarParkWall(mats, batch, plasterClean);
  buildThujaPlanter(mats, batch);
  buildNorthEntrance(mats, batch, plasterClean);
  buildBinStore(mats, batch, plasterClean);
  buildUtilityRow(mats, batch, plasterClean);
  buildHotelComplex(mats, batch, plasterClean);
  buildForecourtLandmarks(mats, batch, plasterClean);
  buildBeachLaneArchitecture(mats, batch, plasterClean);
  buildResidencesOfficeAndPatios(mats, batch, plasterClean);
}
