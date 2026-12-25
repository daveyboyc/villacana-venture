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
import skeleton from "../../../../public/map/skeleton.json";
import { REGISTRY } from "../../data/registry";
import {
  bbox,
  clamp,
  frameFrom,
  lerp,
  polyCentroid,
  signedArea,
  toWorld,
  type Frame,
  type P2,
} from "../../util/geom";
import type { MeshBuilder, V3 } from "../../util/mesh";
import { moulding, slab } from "../../util/solid";
import { rod } from "../W1/forms";
import type { X3Mats } from "./materials";
import { servicePt, toB0, WALL_FRAME, WALL_LENGTH, x3Y } from "./plan";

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
function buildLongCarParkWall(mats: X3Mats, batch: (m: Material) => MeshBuilder): void {
  const plaster = batch(mats.plaster);
  const ironBlack = batch(mats.base.ironBlack);
  const steel = batch(mats.base.steel);
  const [wallN, wallS] = carPark.wall.points as [P2, P2];
  const topY = toB0(carPark.wall.top); // +2.03 m
  const thick = 0.26;
  const segCount = Math.max(1, Math.round(WALL_LENGTH / 12));

  for (let i = 0; i < segCount; i++) {
    const t0 = i / segCount;
    const t1 = (i + 1) / segCount;
    const a: P2 = [lerp(wallN[0], wallS[0], t0), lerp(wallN[1], wallS[1], t0)];
    const b: P2 = [lerp(wallN[0], wallS[0], t1), lerp(wallN[1], wallS[1], t1)];
    const gA = x3Y(a[0], a[1]);
    const gB = x3Y(b[0], b[1]);
    const gMin = Math.min(gA, gB);
    wallBlock(plaster, a, b, thick, gA - 0.3, topY, gB - 0.3, topY, gMin);
    // Subtle dark shadow-line drip reveal directly beneath coping cap
    wallBlock(ironBlack, a, b, thick + 0.025, topY - 0.028, topY + 0.004);
    copingCap(plaster, a, b, thick + 0.08, topY, topY, 0.09);
  }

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
    orientedSolid(plaster, wx + nx * 0.01, wz + nz * 0.01, tx, tz, size + 0.07, 0.03, y0 - 0.035, y0 + size + 0.035);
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
function buildNorthEntrance(mats: X3Mats, batch: (m: Material) => MeshBuilder): void {
  const plaster = batch(mats.plaster);
  const terracotta = batch(mats.base.terracotta);
  const ring = carPark.gatehouse.ring as P2[];
  const [gcx, gcz] = polyCentroid(ring);
  const gBase = x3Y(gcx, gcz);
  const gMin = minGroundOf(ring);
  const yTop = gBase + carPark.gatehouse.height; // +2.9 m

  // Gatehouse main whitewashed body + parapet + terracotta eaves trim
  extrudePoly(plaster, plaster, ring, gMin - 0.3, yTop, [], gBase);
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
    copingCap(plaster, a, b, 0.3, yTop, yTop, 0.1);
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
      plaster,
      a,
      b,
      w.thickness,
      ga - 0.3,
      ga + w.heights[0],
      gb - 0.3,
      gb + w.heights[1],
      Math.min(ga, gb),
    );
    copingCap(plaster, a, b, w.thickness + 0.06, ga + w.heights[0], gb + w.heights[1], 0.07);
  }

  // Whitewashed street-name plinth at (-116.38, -59.44): 1.35 x 0.95 x 0.35 m (data/picasso_entrance_details.json), BLANK plaque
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
    orientedSolid(plaster, px, pz, tx, tz, w, d, g - 0.3, g + h, g);
    // Chamfered plaster cap
    orientedSolid(plaster, px, pz, tx, tz, w + 0.08, d + 0.08, g + h, g + h + 0.06, g);
    // Strictly BLANK white ceramic tile panel inside thin dark frame on the front face
    addBlankPlaque(
      mats.base.ironBlack,
      mats.base.ceramicWhite,
      batch,
      px + nx * (d * 0.5),
      pz + nz * (d * 0.5),
      tx,
      tz,
      nx,
      nz,
      g + h - 0.22,
      1.1,
      0.22,
      0.025,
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

  // Continuous curved Juan Gris / Calle Loira perimeter wall (IMG_3131, data/loira_boundary.json) + blank plaque frame + wall planter + CCTV pole
  {
    const ironBlack = batch(mats.base.ironBlack);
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
      wallBlock(plaster, a, b, 0.26, ga - 0.35, topA, gb - 0.35, topB, Math.min(ga, gb));
      wallBlock(ironBlack, a, b, 0.28, topA - 0.025, topA + 0.004, topB - 0.025, topB + 0.004);
      copingCap(plaster, a, b, 0.32, topA, topB, 0.07);
    }
    const jg = entranceDetails.juanGrisMouth;
    const [nx, nz] = jg.plaque.face as P2;
    const tx = -nz;
    const tz = nx;
    const [pqx, pqz] = jg.plaque.at as P2;
    const gPq = x3Y(pqx, pqz);
    // Strictly BLANK plaque frame
    addBlankPlaque(
      mats.base.ironBlack,
      mats.base.ceramicWhite,
      batch,
      pqx + nx * 0.13,
      pqz + nz * 0.13,
      tx,
      tz,
      nx,
      nz,
      gPq + jg.plaque.y,
      jg.plaque.width,
      jg.plaque.height,
      0.025,
    );
    // Wall-mounted white planter beneath the blank plaque
    const [plx, plz] = jg.planter.at as P2;
    const gPl = x3Y(plx, plz);
    orientedSolid(
      plaster,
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
    wallBlock(plaster, gwA, gwB, 0.26, gwa - 0.4, gwa + 1.25, gwb - 0.4, gwb + 1.25, Math.min(gwa, gwb));
    wallBlock(ironBlack, gwA, gwB, 0.28, gwa + 1.22, gwa + 1.255, gwb + 1.22, gwb + 1.255);
    copingCap(plaster, gwA, gwB, 0.32, gwa + 1.25, gwb + 1.25, 0.06);

    // Main bright white plaster 2-storey block behind the garden wall (front face at nNnw = 6.8 m, depth = 8.5 m)
    const bCenter = bolPt(17.5, 11.05);
    const bGround = x3Y(bCenter[0], bCenter[1]);
    const bW = 24.0;
    const bD = 8.5;
    const bH = 7.4;
    orientedSolid(plaster, bCenter[0], bCenter[1], tx, tz, bW, bD, bGround - 0.5, bGround + bH, bGround);
    // Flat parapet + dark shadow-line drip reveal + coping cap along SSE front & return faces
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
      wallBlock(plaster, a, b, 0.3, bGround + bH - 0.05, parTop);
      wallBlock(ironBlack, a, b, 0.32, parTop - 0.03, parTop + 0.004);
      copingCap(plaster, a, b, 0.38, parTop, parTop, 0.07);
    }

    // Stepped slightly higher east wing turret matching IMG_3129 right silhouette
    const tCenter = bolPt(25.2, 11.4);
    const tH = bH + 1.35;
    orientedSolid(plaster, tCenter[0], tCenter[1], tx, tz, 7.2, 7.6, bGround + bH - 0.2, bGround + tH, bGround);
    orientedSolid(ironBlack, tCenter[0], tCenter[1], tx, tz, 7.32, 7.72, bGround + tH - 0.04, bGround + tH);
    orientedSolid(plaster, tCenter[0], tCenter[1], tx, tz, 7.46, 7.86, bGround + tH, bGround + tH + 0.08, bGround);

    // Recessed dark garage/entry archway + upper French balcony with dark iron railing on SSE front (IMG_3129)
    const archCenter = bolPt(22.6, 6.8);
    const ag = x3Y(archCenter[0], archCenter[1]);
    orientedSolid(ironBlack, archCenter[0] + snx * 0.03, archCenter[1] + snz * 0.03, tx, tz, 2.35, 0.08, ag - 0.05, ag + 2.55);
    orientedSolid(plaster, archCenter[0] + snx * 0.08, archCenter[1] + snz * 0.08, tx, tz, 2.65, 0.14, ag + 2.55, ag + 2.75);
    // Upper recessed French balcony door + projecting white slab & black iron balustrade
    orientedSolid(ironBlack, archCenter[0] + snx * 0.03, archCenter[1] + snz * 0.03, tx, tz, 1.85, 0.08, ag + 3.45, ag + 5.75);
    orientedSolid(glass, archCenter[0] + snx * 0.05, archCenter[1] + snz * 0.05, tx, tz, 1.68, 0.04, ag + 3.5, ag + 5.68);
    orientedSolid(plaster, archCenter[0] + snx * 0.34, archCenter[1] + snz * 0.34, tx, tz, 2.25, 0.68, ag + 3.28, ag + 3.45);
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
function buildBinStore(mats: X3Mats, batch: (m: Material) => MeshBuilder): void {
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
  // Looking frontA -> frontB (NW), RIGHT (+across) is NE = INSIDE yard (dado), LEFT (-across) is SW = car park (plaster).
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
    wallBlock(plaster, frontA, pD0, thick, floorY - 0.3, topY, floorY - 0.3, topY, floorY, plaster, dado);
    wallBlock(plaster, pD1, frontB, thick, floorY - 0.3, topY, floorY - 0.3, topY, floorY, plaster, dado);
    // Lintel over car-park doorway
    wallBlock(plaster, pD0, pD1, thick, doorTop, topY, doorTop, topY, floorY, plaster, dado);
    copingCap(plaster, frontA, frontB, thick + 0.06, topY, topY, 0.07);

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

    // Car-park front fittings: blank framed signboards, red fire-hose cabinet, glazed cabinet, planter
    const placeOnFront = (t: number, yRel: number): [number, number, number] => {
      const [px, pz] = along(frontA, frontB, t);
      return [px + outNx * (thick * 0.5), pz + outNz * (thick * 0.5), floorY + yRel];
    };
    // Blank framed white signboard above/north of doorway (t=5.5, y=1.93, 0.71 x 0.95 m)
    {
      const [sx, sz, sy] = placeOnFront(5.5, 1.93);
      addBlankPlaque(mats.base.ironBlack, mats.base.ceramicWhite, batch, sx, sz, ux, uz, outNx, outNz, sy, 0.71, 0.95);
    }
    // Blank square blue-bordered plate (t=7.6, y=1.69, 0.53 x 0.53 m)
    {
      const [sx, sz, sy] = placeOnFront(7.6, 1.69);
      addBlankPlaque(mats.disabledBlue, mats.base.ceramicWhite, batch, sx, sz, ux, uz, outNx, outNz, sy, 0.48, 0.48);
    }
    // Red wall-mounted fire hose cabinet (t=8.9, y=1.28, 0.37 x 0.76 x 0.18 m) + blank red plate above
    {
      const [fx, fz, fy] = placeOnFront(8.9, 1.28);
      orientedSolid(lifeRing, fx + outNx * 0.09, fz + outNz * 0.09, ux, uz, 0.37, 0.18, fy - 0.38, fy + 0.38);
      orientedSolid(glass, fx + outNx * 0.185, fz + outNz * 0.185, ux, uz, 0.16, 0.02, fy + 0.04, fy + 0.24);
      const [ex, ez, ey] = placeOnFront(8.95, 2.06);
      addBlankPlaque(mats.base.ceramicWhite, mats.base.lifeRing, batch, ex, ez, ux, uz, outNx, outNz, ey, 0.24, 0.32);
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
        plaster,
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
    wallBlock(plaster, frontB, northEndB, thick, gMin - 0.3, topY, gMin - 0.3, topY, floorY, plaster, dado);
    copingCap(plaster, frontB, northEndB, thick + 0.06, topY, topY, 0.07);
  }

  // South end wall (frontA -> southEndB): looking NE, LEFT (-across) is NW = INSIDE yard (dado), RIGHT is outside
  {
    const gA = x3Y(frontA[0], frontA[1]);
    const gB = x3Y(southEndB[0], southEndB[1]);
    wallBlock(plaster, frontA, southEndB, thick, gA - 0.3, topY, gB - 0.3, topY, floorY, dado, plaster);
    copingCap(plaster, frontA, southEndB, thick + 0.06, topY, topY, 0.07);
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

  // Street-side road face (roadA -> roadB): looking SE, LEFT (-across) is NE = road (plaster), RIGHT (+across) is SW = INSIDE (dado)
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
      wallBlock(plaster, roadA, pS0, thick, roadY - 0.3, topY, roadY - 0.3, topY, floorY, plaster, dado);
    }
    if (len - s1 > 0.05) {
      wallBlock(plaster, pS1, roadB, thick, roadY - 0.3, topY, roadY - 0.3, topY, floorY, plaster, dado);
    }
    wallBlock(plaster, pS0, pS1, thick, doorTop, topY, doorTop, topY, floorY, plaster, dado);
    copingCap(plaster, roadA, roadB, thick + 0.06, topY, topY, 0.07);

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
    wallBlock(plaster, extA, extB, 0.24, gA - 0.3, gA + hA, gB - 0.3, gB + hB, Math.min(gA, gB));
    copingCap(plaster, extA, extB, 0.3, gA + hA, gB + hB, 0.07);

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
function buildUtilityRow(mats: X3Mats, batch: (m: Material) => MeshBuilder): void {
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

  // Set-back recess wall (s = 2..10, top = toB0(2.20))
  const recPts = serviceFrontage.recess.points as P2[];
  const recTop = toB0(serviceFrontage.recess.top);
  for (let i = 0; i + 1 < recPts.length; i++) {
    const a = recPts[i];
    const b = recPts[i + 1];
    const gA = x3Y(a[0], a[1]);
    const gB = x3Y(b[0], b[1]);
    wallBlock(plaster, a, b, serviceFrontage.recess.thickness, gA - 0.3, recTop, gB - 0.3, recTop, Math.min(gA, gB));
    copingCap(plaster, a, b, serviceFrontage.recess.thickness + 0.06, recTop, recTop, 0.07);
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
    wallBlock(plaster, ta, tb, 0.42, gA - 0.3, gA + hTrough, gB - 0.3, gB + hTrough, Math.min(gA, gB));
    // Rounded/beveled projecting lip coping along top edge
    copingCap(plaster, ta, tb, 0.5, gA + hTrough, gB + hTrough, 0.07);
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
function buildHotelComplex(mats: X3Mats, batch: (m: Material) => MeshBuilder): void {
  const plaster = batch(mats.plaster);
  const roof = batch(mats.base.roof);
  const terracotta = batch(mats.base.terracotta);
  const sandstone = batch(mats.sandstone);
  const concrete = batch(mats.concrete);
  const ironBlack = batch(mats.base.ironBlack);
  const steel = batch(mats.base.steel);
  const glass = batch(mats.base.glass);
  const timberDark = batch(mats.base.timberDark);

  const skelBuildings = skeleton.buildings as unknown as SkelBuilding[];
  const byId = (id: string) => skelBuildings.find((b) => b.id === id);

  // 5A. Hotel lower wing (6465301UF1366N_part3, top = toB0(3.78))
  const wingRing = serviceFrontage.hotelWing.ring as P2[];
  const wingTop = toB0(serviceFrontage.hotelWing.top);
  const wingMin = minGroundOf(wingRing);
  extrudePoly(plaster, roof, wingRing, wingMin - 0.35, wingTop, [], wingMin);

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

    // Terracotta coping / eaves trim along SW face + subtle dark shadow-line drip reveal underneath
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
    orientedSolid(
      ironBlack,
      (wa[0] + wb[0]) * 0.5 + nx * 0.05,
      (wa[1] + wb[1]) * 0.5 + nz * 0.05,
      ux,
      uz,
      len + 0.12,
      0.08,
      wingTop - 0.18,
      wingTop - 0.14,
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
      // Stepped white concrete treads along the ramp footprint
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

    // Gridded white pierced-block ventilation panels along SW lower-wing facade (IMG_3104, 3105)
    for (const t of [9.5, 13.5, 17.5, 21.5, 25.5]) {
      const px = wa[0] + ux * t;
      const pz = wa[1] + uz * t;
      const yMid = wingTop - 1.18;
      const pw = 1.24;
      const ph = 1.18;
      // Dark shadow box backing
      orientedSolid(ironBlack, px + nx * 0.025, pz + nz * 0.025, ux, uz, pw, 0.05, yMid - ph * 0.5, yMid + ph * 0.5);
      // White pierced-block 4x4 grid bars
      for (let g = 0; g <= 4; g++) {
        const uOff = lerp(-pw * 0.5, pw * 0.5, g / 4);
        orientedSolid(
          plaster,
          px + ux * uOff + nx * 0.055,
          pz + uz * uOff + nz * 0.055,
          ux,
          uz,
          0.075,
          0.07,
          yMid - ph * 0.5 - 0.04,
          yMid + ph * 0.5 + 0.04,
        );
        const vOff = lerp(-ph * 0.5, ph * 0.5, g / 4);
        orientedSolid(
          plaster,
          px + nx * 0.055,
          pz + nz * 0.055,
          ux,
          uz,
          pw + 0.08,
          0.07,
          yMid + vOff - 0.038,
          yMid + vOff + 0.038,
        );
      }
    }
  }

  // 5B. Hotel low block (6465301UF1366N_part2) facing forecourt with flat overhanging slab roof (IMG_3119)
  const lowBlock = byId("6465301UF1366N_part2");
  if (lowBlock) {
    const ring = lowBlock.ring;
    const gMin = minGroundOf(ring);
    const lbTop = toB0(3.15);
    extrudePoly(plaster, plaster, ring, gMin - 0.35, lbTop, [], gMin);
    const cw = orientRing(cleanRing(ring), true);
    const [lcx, lcz] = polyCentroid(cw);
    // Flat overhanging white slab roof (+0.32 m overhang, IMG_3119)
    const grown: P2[] = cw.map(([x, z]) => {
      const dx = x - lcx;
      const dz = z - lcz;
      const d = Math.hypot(dx, dz) || 1;
      return [x + (dx / d) * 0.34, z + (dz / d) * 0.34];
    });
    extrudePoly(plaster, concrete, grown, lbTop - 0.18, lbTop + 0.06);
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
  }

  // 5C. 4-Storey balcony hotel block (6465301UF1366N_part4, top = toB0(12.8))
  const mainHotel = byId("6465301UF1366N_part4");
  if (mainHotel) {
    const ring = mainHotel.ring;
    const gMin = minGroundOf(ring);
    const hTop = toB0(12.8); // +12.26 m
    extrudePoly(plaster, concrete, ring, gMin - 0.4, hTop, [], gMin);

    // Roof parapet + dark shadow-line drip trim + terracotta eaves trim around top
    const cw = orientRing(cleanRing(ring), true);
    for (let i = 0; i < cw.length; i++) {
      const a = cw[i];
      const b = cw[(i + 1) % cw.length];
      wallBlock(plaster, a, b, 0.32, hTop - 0.05, hTop + 0.55);
      wallBlock(ironBlack, a, b, 0.35, hTop + 0.51, hTop + 0.555);
      copingCap(terracotta, a, b, 0.4, hTop + 0.55, hTop + 0.55, 0.08);
    }

    // Hero SW balcony facade: (-20.86, 10.89) -> (11.55, 48.76) (~49.8 m long)
    const fa: P2 = [-20.86, 10.89];
    const fb: P2 = [11.55, 48.76];
    const dx = fb[0] - fa[0];
    const dz = fb[1] - fa[1];
    const len = Math.hypot(dx, dz);
    const ux = dx / len;
    const uz = dz / len;
    const nx = -uz; // SW outward normal toward car park / road / forecourt
    const nz = ux;

    const tiers = [toB0(4.1), toB0(6.95), toB0(9.8)];
    const proj = 1.45;
    const bayCount = 11;
    const bayW = (len - 2.0) / bayCount;

    for (const floorY of tiers) {
      // Projecting concrete balcony floor slab + subtle dark shadow-line soffit trim along outer lip
      const slabCenterX = (fa[0] + fb[0]) * 0.5 + nx * (proj * 0.5);
      const slabCenterZ = (fa[1] + fb[1]) * 0.5 + nz * (proj * 0.5);
      orientedSolid(plaster, slabCenterX, slabCenterZ, ux, uz, len - 0.4, proj, floorY - 0.22, floorY);
      orientedSolid(
        ironBlack,
        (fa[0] + fb[0]) * 0.5 + nx * (proj - 0.06),
        (fa[1] + fb[1]) * 0.5 + nz * (proj - 0.06),
        ux,
        uz,
        len - 0.45,
        0.09,
        floorY - 0.255,
        floorY - 0.22,
      );

      // Continuous vertical steel balcony railing along outer edge (IMG_3099, 3105, 3118)
      const railY0 = floorY + 0.08;
      const railY1 = floorY + 1.02;
      const rStartX = fa[0] + ux * 0.35 + nx * (proj - 0.06);
      const rStartZ = fa[1] + uz * 0.35 + nz * (proj - 0.06);
      const rEndX = fb[0] - ux * 0.35 + nx * (proj - 0.06);
      const rEndZ = fb[1] - uz * 0.35 + nz * (proj - 0.06);
      rod(ironBlack, v3(rStartX, railY1, rStartZ), v3(rEndX, railY1, rEndZ), 0.024, 0.024, 6);
      rod(ironBlack, v3(rStartX, railY0, rStartZ), v3(rEndX, railY0, rEndZ), 0.018, 0.018, 6);

      // Balusters every 0.36 m for clean continuous vertical rhythm without excessive tris
      const balCount = Math.floor((len - 0.7) / 0.36);
      for (let k = 0; k <= balCount; k++) {
        const f = k / balCount;
        const bx = lerp(rStartX, rEndX, f);
        const bz = lerp(rStartZ, rEndZ, f);
        const r = k % 11 === 0 ? 0.022 : 0.011;
        rod(ironBlack, v3(bx, floorY, bz), v3(bx, railY1, bz), r, r, 4);
      }

      // Per-bay room partitions & deeply recessed dark glazed sliding doors with plaster reveals and timber frames
      for (let b = 0; b <= bayCount; b++) {
        const t = 1.0 + b * bayW;
        // Partition wing wall
        const px = fa[0] + ux * t + nx * (proj * 0.48);
        const pz = fa[1] + uz * t + nz * (proj * 0.48);
        orientedSolid(plaster, px, pz, ux, uz, 0.18, proj * 0.92, floorY, floorY + 2.65);

        if (b < bayCount) {
          const bt = 1.0 + (b + 0.5) * bayW;
          const gx = fa[0] + ux * bt;
          const gz = fa[1] + uz * bt;
          const dw = bayW * 0.68;
          // Deep matte dark interior shadow box behind glazing for strong balcony depth
          orientedSolid(ironBlack, gx + nx * 0.025, gz + nz * 0.025, ux, uz, dw + 0.06, 0.05, floorY + 0.01, floorY + 2.26);
          // Recessed dark glazed sliding door
          orientedSolid(glass, gx + nx * 0.052, gz + nz * 0.052, ux, uz, dw - 0.02, 0.035, floorY + 0.04, floorY + 2.21);
          // Proud plaster head & flanking jamb reveals framing the dark recess
          orientedSolid(plaster, gx + nx * 0.09, gz + nz * 0.09, ux, uz, dw + 0.24, 0.14, floorY + 2.26, floorY + 2.38);
          for (const side of [-1, 1]) {
            orientedSolid(
              plaster,
              gx + ux * (side * (dw * 0.5 + 0.065)) + nx * 0.085,
              gz + uz * (side * (dw * 0.5 + 0.065)) + nz * 0.085,
              ux,
              uz,
              0.11,
              0.13,
              floorY,
              floorY + 2.28,
            );
          }
          // Warm timber head, threshold & sliding mullions
          orientedSolid(timberDark, gx + nx * 0.072, gz + nz * 0.072, ux, uz, dw + 0.06, 0.055, floorY + 2.2, floorY + 2.26);
          orientedSolid(timberDark, gx + nx * 0.072, gz + nz * 0.072, ux, uz, dw + 0.06, 0.055, floorY, floorY + 0.05);
          for (const s of [-0.5, 0, 0.5]) {
            orientedSolid(
              timberDark,
              gx + ux * (s * dw) + nx * 0.074,
              gz + uz * (s * dw) + nz * 0.074,
              ux,
              uz,
              0.058,
              0.055,
              floorY + 0.04,
              floorY + 2.22,
            );
          }
        }
      }
    }
    // Top overhanging canopy slab above 3rd balcony tier + dark shadow-line soffit trim
    orientedSolid(
      plaster,
      (fa[0] + fb[0]) * 0.5 + nx * (proj * 0.52),
      (fa[1] + fb[1]) * 0.5 + nz * (proj * 0.52),
      ux,
      uz,
      len - 0.2,
      proj + 0.1,
      hTop - 0.24,
      hTop,
    );
    orientedSolid(
      ironBlack,
      (fa[0] + fb[0]) * 0.5 + nx * (proj + 0.01),
      (fa[1] + fb[1]) * 0.5 + nz * (proj + 0.01),
      ux,
      uz,
      len - 0.24,
      0.09,
      hTop - 0.275,
      hTop - 0.24,
    );
  }
}

// ---------------------------------------------------------------------------
// 6. Forecourt Landmarks (Tower, 90 MILES Block, Garden Wall)
// ---------------------------------------------------------------------------
function buildForecourtLandmarks(mats: X3Mats, batch: (m: Material) => MeshBuilder): void {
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
    const botY = gRef - 0.35;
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

    // Four tapered plaster faces (q -> p for CW ring gives outward normal)
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      plaster.quadUV(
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
    plaster.quad(tPts[0], tPts[3], tPts[2], tPts[1]);
    plaster.quad(bPts[0], bPts[1], bPts[2], bPts[3]);

    // Subtle dark shadow-line drip trim beneath the overhanging cornice parapet collar at roof top
    orientedSolid(ironBlack, cx, cz, ca, sa, 2.22, 2.22, topY - 0.195, topY - 0.16);
    orientedSolid(plaster, cx, cz, ca, sa, 2.3, 2.3, topY - 0.16, topY + 0.06);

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
        // Deep matte dark cavity seated inside crisp projecting plaster reveal frame
        orientedSolid(ironBlack, sx + f.nx * 0.008, sz + f.nz * 0.008, f.tx, f.tz, 0.13, 0.036, slitY0, slitY1);
        // Proud left & right plaster reveal cheeks creating real 3D recessed shadow depth
        for (const side of [-1, 1]) {
          orientedSolid(
            plaster,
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
        // Proud head lintel & sill lip enclosing the dark slit cavity
        orientedSolid(plaster, sx + f.nx * 0.034, sz + f.nz * 0.034, f.tx, f.tz, 0.224, 0.078, slitY1, slitY1 + 0.05);
        orientedSolid(plaster, sx + f.nx * 0.034, sz + f.nz * 0.034, f.tx, f.tz, 0.224, 0.078, slitY0 - 0.05, slitY0);
      }
    }

    // Steel TV aerial mast with Yagi crossbars on tower roof (IMG_3105, 3118)
    const mastTop = topY + 2.85;
    orientedSolid(steel, cx, cz, ca, sa, 0.24, 0.24, topY + 0.04, topY + 0.12);
    rod(steel, v3(cx, topY + 0.06, cz), v3(cx, mastTop, cz), 0.032, 0.018, 8);
    // Two directional Yagi arrays at topY + 1.85 and topY + 2.58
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

  // 6B. 90 MILES 2-storey white block (6364501UF1366S_part5 SE edge, top = toB0(5.60))
  {
    const nm = forecourt.ninetyMiles;
    const ring = nm.ring as P2[];
    const topY = toB0(nm.top); // +5.06 m
    const gMin = minGroundOf(ring);
    extrudePoly(plaster, plaster, ring, gMin - 0.35, topY, [], gMin);
    const cw = orientRing(cleanRing(ring), true);
    for (let i = 0; i < cw.length; i++) {
      const a = cw[i];
      const b = cw[(i + 1) % cw.length];
      copingCap(plaster, a, b, 0.28, topY, topY, 0.08);
    }

    // Framed dark BLANK signboard high on the SE forecourt corner (IMG_3118)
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
    addBlankPlaque(
      mats.base.painted,
      mats.base.ironBlack,
      batch,
      sx,
      sz,
      ux,
      uz,
      nx,
      nz,
      topY - sg.below - sg.height * 0.5,
      sg.width,
      sg.height,
      0.04,
    );

    // Lower stepped white perimeter wall with closed doors & awning along forecourt west side (IMG_3118)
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
      wallBlock(plaster, a, b, 0.26, ga - 0.3, ga + h, gb - 0.3, gb + h, Math.min(ga, gb));
      copingCap(plaster, a, b, 0.32, ga + h, gb + h, 0.07);
      // Closed white/dark service doors along forecourt wall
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
        orientedSolid(ironBlack, mx + snx * 0.13, mz + snz * 0.13, sux, suz, 1.35, 0.05, mg, mg + 2.05);
        orientedSolid(painted, mx + snx * 0.15, mz + snz * 0.15, sux, suz, 1.25, 0.04, mg + 0.02, mg + 2.0);
        // Sloped canvas awning hood over lower white front
        const awA: P2 = [mx - sux * 1.4 + snx * 0.14, mz - suz * 1.4 + snz * 0.14];
        const awB: P2 = [mx + sux * 1.4 + snx * 0.14, mz + suz * 1.4 + snz * 0.14];
        const awC: P2 = [awB[0] + snx * 0.95, awB[1] + snz * 0.95];
        const awD: P2 = [awA[0] + snx * 0.95, awA[1] + snz * 0.95];
        slab(
          awning,
          [p3(awA[0], mg + 2.35, awA[1]), p3(awB[0], mg + 2.35, awB[1]), p3(awC[0], mg + 2.0, awC[1]), p3(awD[0], mg + 2.0, awD[1])],
          0.06,
        );
      } else if (i === 1) {
        orientedSolid(ironBlack, mx + snx * 0.13, mz + snz * 0.13, sux, suz, 1.05, 0.05, mg, mg + 1.9);
        orientedSolid(timberDark, mx + snx * 0.15, mz + snz * 0.15, sux, suz, 0.96, 0.04, mg + 0.02, mg + 1.86);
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
      wallBlock(plaster, a, b, gw.thickness, ga - 0.3, ga + gw.height, gb - 0.3, gb + gw.height, Math.min(ga, gb));
      copingCap(plaster, a, b, gw.thickness + 0.06, ga + gw.height, gb + gw.height, 0.07);
    }
    // Crisp end piers
    for (const pt of [pts[0], pts[pts.length - 1]]) {
      const g = x3Y(pt[0], pt[1]);
      orientedSolid(plaster, pt[0], pt[1], 1, 0, 0.34, 0.34, g - 0.3, g + gw.height + 0.12, g);
      orientedSolid(terracotta, pt[0], pt[1], 1, 0, 0.4, 0.4, g + gw.height + 0.12, g + gw.height + 0.18);
    }
  }
}

// ---------------------------------------------------------------------------
// 7. Beach Lane Walls & East Cantilevered Terrace (IMG_2613, 3066, 3067)
// ---------------------------------------------------------------------------
function buildBeachLaneArchitecture(mats: X3Mats, batch: (m: Material) => MeshBuilder): void {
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
        wallBlock(plaster, p0, p1, et.wallThickness, g0 - 0.3, g0 + et.wallHeight, g1 - 0.3, g1 + et.wallHeight, Math.min(g0, g1));
        copingCap(terracotta, p0, p1, et.wallThickness + 0.08, g0 + et.wallHeight, g1 + et.wallHeight, 0.07);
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
      extrudePoly(plaster, plaster, host.ring, hMin - 0.35, hostRoofY, [], hMin);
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
      // Tapering beam underside (0.34 m deep at wall -> 0.22 m at tip), width 0.22 m
      wallBlock(plaster, root, tip, 0.22, soffitY - 0.34, soffitY + 0.02, soffitY - 0.22, soffitY + 0.02);
    }
  }

  // 7B. West stepped/buttressed white wall (IMG_2613, 3067) with recessed double white timber doors
  {
    const lwPts = lawnWall.points as P2[]; // (5.41, 78.23) -> (14.99, 86.22) -> (24.5, 96.17)
    const wallH = 1.95;
    const thick = lawnWall.thickness;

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
      const bays = Math.max(2, Math.round(len / 4.4));

      for (let i = 0; i < bays; i++) {
        const p0: P2 = [lerp(a[0], b[0], i / bays), lerp(a[1], b[1], i / bays)];
        const p1: P2 = [lerp(a[0], b[0], (i + 1) / bays), lerp(a[1], b[1], (i + 1) / bays)];
        const gMid = x3Y((p0[0] + p1[0]) * 0.5, (p0[1] + p1[1]) * 0.5);
        const topY = gMid + wallH;
        const gMin = Math.min(x3Y(p0[0], p0[1]), x3Y(p1[0], p1[1]));
        wallBlock(plaster, p0, p1, thick, gMin - 0.3, topY, gMin - 0.3, topY, gMin);
        copingCap(plaster, p0, p1, thick + 0.06, topY, topY, 0.07);

        // Buttress pier at each stepped bay boundary
        const gPier = x3Y(p0[0], p0[1]);
        orientedSolid(
          plaster,
          p0[0] + nx * 0.1,
          p0[1] + nz * 0.1,
          ux,
          uz,
          0.38,
          thick + 0.22,
          gPier - 0.3,
          topY + 0.08,
          gPier,
        );
        orientedSolid(
          plaster,
          p0[0] + nx * 0.1,
          p0[1] + nz * 0.1,
          ux,
          uz,
          0.44,
          thick + 0.28,
          topY + 0.08,
          topY + 0.14,
        );
      }

      // End buttress pier on final segment
      if (seg === lwPts.length - 2) {
        const gEnd = x3Y(b[0], b[1]);
        orientedSolid(
          plaster,
          b[0] + nx * 0.08,
          b[1] + nz * 0.08,
          ux,
          uz,
          0.4,
          thick + 0.2,
          gEnd - 0.3,
          gEnd + wallH + 0.1,
          gEnd,
        );
      }

      // Recessed closed double white timber doors on segment 1 (IMG_2613, 3067)
      if (seg === 1) {
        const dm: P2 = [lerp(a[0], b[0], 0.42), lerp(a[1], b[1], 0.42)];
        const gD = x3Y(dm[0], dm[1]) + 0.12;
        const dw = 1.48;
        const dh = 1.76;
        orientedSolid(ironBlack, dm[0] + nx * (thick * 0.5 + 0.01), dm[1] + nz * (thick * 0.5 + 0.01), ux, uz, dw + 0.08, 0.04, gD - 0.04, gD + dh + 0.04);
        for (const side of [-1, 1]) {
          orientedSolid(
            painted,
            dm[0] + ux * (side * dw * 0.25) + nx * (thick * 0.5 + 0.025),
            dm[1] + uz * (side * dw * 0.25) + nz * (thick * 0.5 + 0.025),
            ux,
            uz,
            dw * 0.47,
            0.04,
            gD,
            gD + dh,
          );
          // Iron strap hinge accents
          for (const hy of [0.35, 1.4]) {
            orientedSolid(
              ironBlack,
              dm[0] + ux * (side * dw * 0.4) + nx * (thick * 0.5 + 0.05),
              dm[1] + uz * (side * dw * 0.4) + nz * (thick * 0.5 + 0.05),
              ux,
              uz,
              0.22,
              0.016,
              gD + hy,
              gD + hy + 0.035,
            );
          }
        }
      }
    }
  }

  // 7C. Rubble sandstone base wall (h = 0.9 m) topped with dark-green vertical-bar Paseo fence (IMG_3066, 3067)
  {
    const paseoFencePts: P2[] = [
      [25.6, 97.35],
      [24.5, 96.17],
      [18.5, 99.6],
      [11.5, 102.0],
    ];
    const baseH = 0.9;
    const fenceH = 1.42;
    for (let i = 0; i + 1 < paseoFencePts.length; i++) {
      const a = paseoFencePts[i];
      const b = paseoFencePts[i + 1];
      const gA = x3Y(a[0], a[1]);
      const gB = x3Y(b[0], b[1]);
      const gMin = Math.min(gA, gB);
      // Sandstone rubble base wall
      wallBlock(sandstone, a, b, 0.32, gA - 0.35, gA + baseH, gB - 0.35, gB + baseH, gMin);
      copingCap(concrete, a, b, 0.38, gA + baseH, gB + baseH, 0.06);

      // Dark-green vertical-bar Paseo fence above coping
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
function buildResidencesOfficeAndPatios(mats: X3Mats, batch: (m: Material) => MeshBuilder): void {
  const plaster = batch(mats.plaster);
  const roof = batch(mats.base.roof);
  const terracotta = batch(mats.base.terracotta);
  const concrete = batch(mats.concrete);
  const glass = batch(mats.base.glass);
  const timberDark = batch(mats.base.timberDark);
  const timber = batch(mats.base.timber);
  const azulejo = batch(mats.azulejo);
  const ironBlack = batch(mats.base.ironBlack);
  const steel = batch(mats.base.steel);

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

    extrudePoly(
      plaster,
      isHighRise ? concrete : flatWhiteRoof ? plaster : roof,
      ring,
      gMin - 0.45,
      topY,
      b.holes ?? [],
      gMin,
    );

    if (isHighRise) {
      // Multi-storey apartment block north of Calle Bolivia (6366901UF1366N_part1, IMG_3129): parapet + recessed window bands
      const cw = orientRing(ring, true);
      for (let i = 0; i < cw.length; i++) {
        const a = cw[i];
        const c = cw[(i + 1) % cw.length];
        wallBlock(plaster, a, c, 0.34, topY - 0.05, topY + 0.7);
        wallBlock(ironBlack, a, c, 0.36, topY + 0.66, topY + 0.705);
        copingCap(plaster, a, c, 0.4, topY + 0.7, topY + 0.7, 0.07);
        const dx = c[0] - a[0];
        const dz = c[1] - a[1];
        const len = Math.hypot(dx, dz);
        if (len < 4.0) continue;
        const ux = dx / len;
        const uz = dz / len;
        const nx = dz / len;
        const nz = -dx / len;
        const floorsShown = Math.min(b.floors, 10);
        for (let fl = 1; fl < floorsShown; fl++) {
          const fy = gCenter + fl * 3.05;
          // Projecting balcony band + subtle shadow-line soffit trim
          orientedSolid(
            plaster,
            (a[0] + c[0]) * 0.5 + nx * 0.25,
            (a[1] + c[1]) * 0.5 + nz * 0.25,
            ux,
            uz,
            len - 0.8,
            0.5,
            fy - 0.14,
            fy + 0.08,
          );
          orientedSolid(
            ironBlack,
            (a[0] + c[0]) * 0.5 + nx * 0.44,
            (a[1] + c[1]) * 0.5 + nz * 0.44,
            ux,
            uz,
            len - 0.85,
            0.08,
            fy - 0.175,
            fy - 0.14,
          );
          for (let t = 2.0; t < len - 1.8; t += 3.8) {
            orientedSolid(
              ironBlack,
              a[0] + ux * t + nx * 0.02,
              a[1] + uz * t + nz * 0.02,
              ux,
              uz,
              2.2,
              0.04,
              fy + 0.12,
              fy + 2.18,
            );
            orientedSolid(
              glass,
              a[0] + ux * t + nx * 0.04,
              a[1] + uz * t + nz * 0.04,
              ux,
              uz,
              2.06,
              0.03,
              fy + 0.16,
              fy + 2.14,
            );
          }
        }
      }
    } else {
      const cw = orientRing(ring, true);
      if (flatWhiteRoof) {
        // Flat white parapet roof matching IMG_3098 (Community Office) & IMG_3131 (NW corner villas)
        for (let i = 0; i < cw.length; i++) {
          const a = cw[i];
          const c = cw[(i + 1) % cw.length];
          wallBlock(plaster, a, c, 0.28, topY - 0.05, topY + 0.34);
          wallBlock(ironBlack, a, c, 0.3, topY + 0.31, topY + 0.345);
          copingCap(plaster, a, c, 0.34, topY + 0.34, topY + 0.34, 0.07);
        }
      } else {
        addTerracottaRoof(roof, terracotta, ring, topY, b.holes ?? []);
      }

      // Add shuttered windows & occasional blank plaques on prominent street-facing facades
      for (let i = 0; i < cw.length; i++) {
        // Suppress generic shuttered windows on Community Office porch edge (4->5), adjacent blank left wall (8->9, IMG_3098), and blank 90 MILES SE face (19->20, IMG_3118)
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
        // Subtle blank ceramic plaque near corner on low residential facades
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
      // bright white plaster, closed warm timber doorway on south side, wide recessed arched picture window & stepped upper parapet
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
          // Subtle timber door stiles & brass/steel handle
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
          // Small blank ceramic plaque & black wall carriage lantern beside doorway (IMG_3131)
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
          orientedSolid(plaster, ux0, uz0, eux, euz, 3.6, 3.2, topY - 0.1, topY + upperH, gCenter);
          orientedSolid(ironBlack, ux0, uz0, eux, euz, 3.66, 3.26, topY + upperH - 0.035, topY + upperH);
          orientedSolid(plaster, ux0, uz0, eux, euz, 3.74, 3.34, topY + upperH, topY + upperH + 0.07, gCenter);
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
      // recessed dark arched window with black iron grille bars, flush white meter cupboard & vertical white downpipe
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
        const ironBlack = batch(mats.base.ironBlack);
        const painted = batch(mats.base.painted);
        const steel = batch(mats.base.steel);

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
            plaster,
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
        orientedSolid(plaster, wx + nx * 0.045, wz + nz * 0.045, tx, tz, win.width + 0.14, 0.09, ySill - 0.05, ySill + 0.01);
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
          // Outer flush white surround frame
          orientedSolid(painted, mx + nx * 0.011, mz + nz * 0.011, tx, tz, 0.44, 0.022, y0 - 0.01, y1 + 0.01);
          // Fine recessed shadow groove around door leaf
          orientedSolid(ironBlack, mx + nx * 0.014, mz + nz * 0.014, tx, tz, 0.38, 0.024, y0 + 0.025, y1 - 0.025);
          // Flush white inner cupboard door leaf
          orientedSolid(painted, mx + nx * 0.018, mz + nz * 0.018, tx, tz, 0.35, 0.028, y0 + 0.038, y1 - 0.038);
          // Small steel latch / keyhole plate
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
          // Eaves hopper collar at top
          rod(
            painted,
            v3(dpx, dpG + dp.topHeight - 0.1, dpz),
            v3(dpx, dpG + dp.topHeight + 0.02, dpz),
            dp.radius * 1.15,
            dp.radius * 1.55,
            10,
          );
          // Pipe-clip rings
          for (const frac of [0.14, 0.52, 0.88]) {
            const cy = dpG + lerp(dp.bottomHeight, dp.topHeight, frac);
            rod(painted, v3(dpx, cy - 0.015, dpz), v3(dpx, cy + 0.015, dpz), dp.radius * 1.18, dp.radius * 1.18, 10);
          }
        }
      }
    }
  }

  // 8B. Community Office facade (IMG_3098): recessed arched porch, closed glazed double doors & blank lintel on 6364501UF1366S_part5 NW face
  {
    // NW edge of 6364501UF1366S_part5 facing the south plaza & formal garden: (-62.95, 53.61) -> (-49.77, 45.71)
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

    const px = lerp(oa[0], ob[0], 0.74); // ~(-53.2, 47.8), centered on X3E sightline
    const pz = lerp(oa[1], ob[1], 0.74);
    const g = x3Y(px, pz);
    const porchW = 2.6;
    const porchD = 0.65;
    const archSpring = g + 2.05;
    const archR = 1.0;

    // Two deep projecting plaster porch piers
    for (const side of [-1, 1]) {
      const lx = px + ux * (side * (archR + 0.24)) + nx * (porchD * 0.5);
      const lz = pz + uz * (side * (archR + 0.24)) + nz * (porchD * 0.5);
      orientedSolid(plaster, lx, lz, ux, uz, 0.48, porchD, g - 0.3, g + 3.15, g);
    }
    // Arched spandrel lintel across the top of the porch
    const archSegs = 10;
    for (let i = 0; i < archSegs; i++) {
      const t0 = lerp(-archR, archR, i / archSegs);
      const t1 = lerp(-archR, archR, (i + 1) / archSegs);
      const tm = (t0 + t1) * 0.5;
      const archY = archSpring + Math.sqrt(Math.max(0, archR * archR - tm * tm));
      orientedSolid(
        plaster,
        px + ux * tm + nx * (porchD * 0.5),
        pz + uz * tm + nz * (porchD * 0.5),
        ux,
        uz,
        t1 - t0 + 0.02,
        porchD,
        archY,
        g + 3.15,
        g,
      );
    }
    // Terracotta pent canopy over the arched office porch
    {
      const cA: P2 = [px - ux * (porchW * 0.58) - nx * 0.05, pz - uz * (porchW * 0.58) - nz * 0.05];
      const cB: P2 = [px + ux * (porchW * 0.58) - nx * 0.05, pz + uz * (porchW * 0.58) - nz * 0.05];
      const cC: P2 = [cB[0] + nx * (porchD + 0.28), cB[1] + nz * (porchD + 0.28)];
      const cD: P2 = [cA[0] + nx * (porchD + 0.28), cA[1] + nz * (porchD + 0.28)];
      slab(
        roof,
        [p3(cA[0], g + 3.38, cA[1]), p3(cB[0], g + 3.38, cB[1]), p3(cC[0], g + 3.06, cC[1]), p3(cD[0], g + 3.06, cD[1])],
        0.1,
      );
    }
    // Recessed closed glazed double doors inside the porch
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
    // Strictly BLANK lintel signboard centered above the porch arch
    addBlankPlaque(
      mats.base.timberDark,
      mats.base.ceramicWhite,
      batch,
      px + nx * porchD,
      pz + nz * porchD,
      ux,
      uz,
      nx,
      nz,
      g + 2.95,
      1.95,
      0.32,
      0.035,
    );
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
  buildLongCarParkWall(mats, batch);
  buildNorthEntrance(mats, batch);
  buildBinStore(mats, batch);
  buildUtilityRow(mats, batch);
  buildHotelComplex(mats, batch);
  buildForecourtLandmarks(mats, batch);
  buildBeachLaneArchitecture(mats, batch);
  buildResidencesOfficeAndPatios(mats, batch);
}
