import { ShapeUtils, Vector2, type Material } from "three";
import beachLane from "../../../../data/picasso_beach_lane.json";
import carPark from "../../../../data/picasso_car_park.json";
import carParkDetails from "../../../../data/picasso_car_park_details.json";
import formalGarden from "../../../../data/picasso_formal_garden.json";
import groundPlan from "../../../../data/ground_plan_picasso.json";
import pathSteps from "../../../../data/picasso_path_steps.json";
import serviceFrontage from "../../../../data/picasso_service_frontage.json";
import westLawn from "../../../../data/picasso_west_lawn.json";
import {
  bbox,
  clamp,
  distToPolyline,
  distToSeg,
  frameFrom,
  lerp,
  pointInPoly,
  signedArea,
  smooth,
  toLocal,
  toWorld,
  type Frame,
  type P2,
} from "../../util/geom";
import { normal, type MeshBuilder, type V3 } from "../../util/mesh";
import { slab, wallRun } from "../../util/solid";
import { paving } from "../E1/paving";
import { point as cervantesPt } from "../W1/plan";
import type { X3Mats } from "./materials";
import {
  BEACH_LANE_FRAME,
  BEACH_LANE_LENGTH,
  BOLIVIA_PTS,
  CENTRE_PALM_PITS,
  ISLAND_CENTRE,
  ISLAND_RADIUS,
  MAIN_PARKING_RING,
  NORTH_ENTRANCE_RING,
  PICASSO_ACCESS_PTS,
  PICASSO_BEACH_PTS,
  PICASSO_ROAD_PTS,
  SOUTH_PLAZA_RING,
  WALL_FRAME,
  WEST_LAWN_FRAME,
  X3_BOUNDS,
  beachPt,
  serviceLocal,
  servicePt,
  westLawnPt,
  x3Y,
} from "./plan";

type Section = [V3, V3, V3, V3];

/** Emit a horizontal/sloped quad oriented so its normal points upward (+y). */
function upQuad(mesh: MeshBuilder, a: V3, b: V3, c: V3, d: V3): void {
  const ny = (b[2] - a[2]) * (d[0] - a[0]) - (b[0] - a[0]) * (d[2] - a[2]);
  if (ny >= 0) mesh.quad(a, b, c, d);
  else mesh.quad(a, d, c, b);
}

/** Emit an upward-facing quad with explicit corner UVs. */
function upQuadUV(
  mesh: MeshBuilder,
  a: V3,
  b: V3,
  c: V3,
  d: V3,
  ua: P2,
  ub: P2,
  uc: P2,
  ud: P2,
): void {
  const ny = (b[2] - a[2]) * (d[0] - a[0]) - (b[0] - a[0]) * (d[2] - a[2]);
  if (ny >= 0) mesh.quadUV(a, b, c, d, ua, ub, uc, ud);
  else mesh.quadUV(a, d, c, b, ua, ud, uc, ub);
}

/** Emit a quad with explicit UVs oriented to face along `desiredNormal`. */
function facedQuadUV(
  mesh: MeshBuilder,
  a: V3,
  b: V3,
  c: V3,
  d: V3,
  ua: P2,
  ub: P2,
  uc: P2,
  ud: P2,
  desiredNormal: V3,
): void {
  const n = normal(a, b, d);
  const dot = n[0] * desiredNormal[0] + n[1] * desiredNormal[1] + n[2] * desiredNormal[2];
  if (dot >= 0) mesh.quadUV(a, b, c, d, ua, ub, uc, ud);
  else mesh.quadUV(a, d, c, b, ua, ud, uc, ub);
}

/** Emit a solid closed slab with guaranteed upward top winding and strictly positive thickness. */
function upSlab(mesh: MeshBuilder, top: Section, depth: number, base?: number): void {
  const [a, b, c, d] = top;
  const ny = (b[2] - a[2]) * (d[0] - a[0]) - (b[0] - a[0]) * (d[2] - a[2]);
  const ordered: Section = ny >= 0 ? [a, b, c, d] : [a, d, c, b];
  const minY = Math.min(ordered[0][1], ordered[1][1], ordered[2][1], ordered[3][1]);
  const safeBase = base !== undefined ? Math.min(base, minY - 0.02) : undefined;
  slab(mesh, ordered, Math.max(0.02, depth), safeBase);
}

/** Emit a single upward-facing triangle into `mesh`. */
function upTriUV(mesh: MeshBuilder, a: V3, b: V3, c: V3, ua: P2, ub: P2, uc: P2): void {
  const ny = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]);
  if (Math.abs(ny) < 1e-8) return;
  const [p0, p1, p2, t0, t1, t2] = ny > 0 ? [a, b, c, ua, ub, uc] : [a, c, b, ua, uc, ub];
  const n = normal(p0, p1, p2);
  const i0 = mesh.vertex(p0, n, t0[0], t0[1]);
  const i1 = mesh.vertex(p1, n, t1[0], t1[1]);
  const i2 = mesh.vertex(p2, n, t2[0], t2[1]);
  mesh.tri(i0, i1, i2);
}

/** Clip a 2D convex polygon against one axis-aligned half-plane. */
function clipHalfPlane(poly: P2[], axis: 0 | 1, limit: number, keepGreater: boolean): P2[] {
  if (poly.length < 3) return [];
  const out: P2[] = [];
  const inside = (p: P2) => (keepGreater ? p[axis] >= limit - 1e-9 : p[axis] <= limit + 1e-9);
  for (let i = 0; i < poly.length; i++) {
    const cur = poly[i];
    const prev = poly[(i + poly.length - 1) % poly.length];
    const curIn = inside(cur);
    const prevIn = inside(prev);
    if (curIn !== prevIn) {
      const denom = cur[axis] - prev[axis];
      const t = Math.abs(denom) > 1e-12 ? (limit - prev[axis]) / denom : 0;
      const other: 0 | 1 = axis === 0 ? 1 : 0;
      const cross: P2 = [0, 0];
      cross[axis] = limit;
      cross[other] = prev[other] + t * (cur[other] - prev[other]);
      out.push(cross);
    }
    if (curIn) out.push(cur);
  }
  return out;
}

/**
 * Triangulate an arbitrary (possibly concave, with holes) polygon and clip every triangle
 * against a uniform world-space grid of size `step` so the surface drapes smoothly over
 * `yFn(x, z)` with zero T-junctions and exact boundary edges.
 */
function drapedPolygon(
  mesh: MeshBuilder,
  outer: P2[],
  step: number,
  yFn: (x: number, z: number) => number,
  holes: P2[][] = [],
  uvFn: (x: number, z: number) => P2 = (x, z) => [x, z],
): void {
  const cleanRing = (r: P2[]): P2[] => {
    const pts =
      r.length > 1 && r[0][0] === r[r.length - 1][0] && r[0][1] === r[r.length - 1][1]
        ? r.slice(0, -1)
        : [...r];
    return pts;
  };
  const outRing = cleanRing(outer);
  if (outRing.length < 3) return;
  const holeRings = holes.map(cleanRing).filter((h) => h.length >= 3);
  const allPts: P2[] = [...outRing, ...holeRings.flat()];
  const tris = ShapeUtils.triangulateShape(
    outRing.map(([x, z]) => new Vector2(x, z)),
    holeRings.map((h) => h.map(([x, z]) => new Vector2(x, z))),
  );
  const [bx0, bz0] = bbox(outRing);
  const gx0 = Math.floor(bx0 / step) * step;
  const gz0 = Math.floor(bz0 / step) * step;

  for (const [ia, ib, ic] of tris) {
    const tri: P2[] = [allPts[ia], allPts[ib], allPts[ic]];
    const minX = Math.min(tri[0][0], tri[1][0], tri[2][0]);
    const maxX = Math.max(tri[0][0], tri[1][0], tri[2][0]);
    const minZ = Math.min(tri[0][1], tri[1][1], tri[2][1]);
    const maxZ = Math.max(tri[0][1], tri[1][1], tri[2][1]);
    const ix0 = Math.floor((minX - gx0) / step);
    const ix1 = Math.floor((maxX - gx0) / step);
    const iz0 = Math.floor((minZ - gz0) / step);
    const iz1 = Math.floor((maxZ - gz0) / step);

    for (let ix = ix0; ix <= ix1; ix++) {
      const cx0 = gx0 + ix * step;
      const cx1 = cx0 + step;
      let strip = clipHalfPlane(tri, 0, cx0, true);
      strip = clipHalfPlane(strip, 0, cx1, false);
      if (strip.length < 3) continue;
      for (let iz = iz0; iz <= iz1; iz++) {
        const cz0 = gz0 + iz * step;
        const cz1 = cz0 + step;
        let cell = clipHalfPlane(strip, 1, cz0, true);
        cell = clipHalfPlane(cell, 1, cz1, false);
        if (cell.length < 3) continue;
        const v0: V3 = [cell[0][0], yFn(cell[0][0], cell[0][1]), cell[0][1]];
        const uv0 = uvFn(cell[0][0], cell[0][1]);
        for (let k = 1; k + 1 < cell.length; k++) {
          const p1 = cell[k];
          const p2 = cell[k + 1];
          const v1: V3 = [p1[0], yFn(p1[0], p1[1]), p1[1]];
          const v2: V3 = [p2[0], yFn(p2[0], p2[1]), p2[1]];
          upTriUV(mesh, v0, v1, v2, uv0, uvFn(p1[0], p1[1]), uvFn(p2[0], p2[1]));
        }
      }
    }
  }
}

/** Subdivided frame-aligned strip draping over `yFn(x, z)`. */
function drapedStrip(
  mesh: MeshBuilder,
  frame: Frame,
  s0: number,
  s1: number,
  c0: number,
  c1: number,
  ds: number,
  dc: number,
  yFn: (x: number, z: number) => number,
  uvFn?: (s: number, c: number, x: number, z: number) => P2,
): void {
  const ns = Math.max(1, Math.ceil(Math.abs(s1 - s0) / ds));
  const nc = Math.max(1, Math.ceil(Math.abs(c1 - c0) / dc));
  for (let i = 0; i < ns; i++) {
    const sa = lerp(s0, s1, i / ns);
    const sb = lerp(s0, s1, (i + 1) / ns);
    for (let j = 0; j < nc; j++) {
      const ca = lerp(c0, c1, j / nc);
      const cb = lerp(c0, c1, (j + 1) / nc);
      const [x00, z00] = toWorld(frame, sa, ca);
      const [x01, z01] = toWorld(frame, sa, cb);
      const [x11, z11] = toWorld(frame, sb, cb);
      const [x10, z10] = toWorld(frame, sb, ca);
      const p00: V3 = [x00, yFn(x00, z00), z00];
      const p01: V3 = [x01, yFn(x01, z01), z01];
      const p11: V3 = [x11, yFn(x11, z11), z11];
      const p10: V3 = [x10, yFn(x10, z10), z10];
      const u00 = uvFn ? uvFn(sa, ca, x00, z00) : ([sa, ca] as P2);
      const u01 = uvFn ? uvFn(sa, cb, x01, z01) : ([sa, cb] as P2);
      const u11 = uvFn ? uvFn(sb, cb, x11, z11) : ([sb, cb] as P2);
      const u10 = uvFn ? uvFn(sb, ca, x10, z10) : ([sb, ca] as P2);
      upQuadUV(mesh, p00, p01, p11, p10, u00, u01, u11, u10);
    }
  }
}

/** Resample a polyline with max segment length `maxStep`, returning points and arc lengths. */
function samplePolyline(pts: P2[], maxStep: number, closed = false): { p: P2; s: number }[] {
  const out: { p: P2; s: number }[] = [];
  const segCount = closed ? pts.length : pts.length - 1;
  let dist = 0;
  for (let i = 0; i < segCount; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (len < 1e-5) continue;
    const steps = Math.max(1, Math.ceil(len / maxStep));
    for (let k = 0; k < steps; k++) {
      const t = k / steps;
      out.push({ p: [lerp(a[0], b[0], t), lerp(a[1], b[1], t)], s: dist + len * t });
    }
    dist += len;
  }
  if (!closed && pts.length > 0) {
    out.push({ p: pts[pts.length - 1], s: dist });
  }
  return out;
}

/** Compute unit right-hand miter vectors along a sampled polyline (`+right` = `(-tz, +tx)`). */
function polylineRightNormals(pts: P2[], closed: boolean): { nx: number; nz: number; scale: number }[] {
  const n = pts.length;
  const out: { nx: number; nz: number; scale: number }[] = [];
  for (let i = 0; i < n; i++) {
    const prev = pts[closed ? (i - 1 + n) % n : Math.max(0, i - 1)];
    const curr = pts[i];
    const next = pts[closed ? (i + 1) % n : Math.min(n - 1, i + 1)];
    let d1x = curr[0] - prev[0];
    let d1z = curr[1] - prev[1];
    const l1 = Math.hypot(d1x, d1z);
    if (l1 > 1e-6) {
      d1x /= l1;
      d1z /= l1;
    }
    let d2x = next[0] - curr[0];
    let d2z = next[1] - curr[1];
    const l2 = Math.hypot(d2x, d2z);
    if (l2 > 1e-6) {
      d2x /= l2;
      d2z /= l2;
    }
    let tx = l1 > 1e-6 && l2 > 1e-6 ? d1x + d2x : l2 > 1e-6 ? d2x : d1x;
    let tz = l1 > 1e-6 && l2 > 1e-6 ? d1z + d2z : l2 > 1e-6 ? d2z : d1z;
    const tl = Math.hypot(tx, tz) || 1;
    tx /= tl;
    tz /= tl;
    const rx = -tz;
    const rz = tx;
    let scale = 1;
    if (l1 > 1e-6 && l2 > 1e-6) {
      const r1x = -d1z;
      const r1z = d1x;
      const dot = rx * r1x + rz * r1z;
      scale = dot > 0.35 ? clamp(1 / dot, 1, 1.4) : 1.4;
    }
    out.push({ nx: rx, nz: rz, scale });
  }
  return out;
}

/** Subdivided terrain-draped ribbon along a polyline with optional closed edge skirts. */
function drapedRibbon(
  mesh: MeshBuilder,
  pts: P2[],
  halfLeft: number,
  halfRight: number,
  segStep: number,
  nAcross: number,
  yFn: (x: number, z: number) => number,
  skirtDrop = 0,
  skirtMesh?: MeshBuilder,
): void {
  const sampled = samplePolyline(pts, segStep, false);
  if (sampled.length < 2) return;
  const normals = polylineRightNormals(
    sampled.map((q) => q.p),
    false,
  );
  const acrossOffsets: number[] = [];
  for (let j = 0; j <= nAcross; j++) {
    acrossOffsets.push(lerp(-halfLeft, halfRight, j / nAcross));
  }
  const rows: V3[][] = sampled.map((q, i) => {
    const nr = normals[i];
    return acrossOffsets.map((off) => {
      const x = q.p[0] + nr.nx * off * nr.scale;
      const z = q.p[1] + nr.nz * off * nr.scale;
      return [x, yFn(x, z), z] as V3;
    });
  });

  for (let i = 0; i + 1 < rows.length; i++) {
    const s0 = sampled[i].s;
    const s1 = sampled[i + 1].s;
    for (let j = 0; j < nAcross; j++) {
      const a0 = acrossOffsets[j];
      const a1 = acrossOffsets[j + 1];
      upQuadUV(
        mesh,
        rows[i][j],
        rows[i][j + 1],
        rows[i + 1][j + 1],
        rows[i + 1][j],
        [s0, a0],
        [s0, a1],
        [s1, a1],
        [s1, a0],
      );
    }
    if (skirtDrop > 0) {
      const sm = skirtMesh ?? mesh;
      // Left edge skirt (outward normal points left = -right)
      const l0 = rows[i][0];
      const l1 = rows[i + 1][0];
      const nr0 = normals[i];
      const leftN: V3 = [-nr0.nx, 0, -nr0.nz];
      facedQuadUV(
        sm,
        [l0[0], l0[1] - skirtDrop, l0[2]],
        [l1[0], l1[1] - skirtDrop, l1[2]],
        l1,
        l0,
        [s0, 0],
        [s1, 0],
        [s1, skirtDrop],
        [s0, skirtDrop],
        leftN,
      );
      // Right edge skirt (outward normal points right)
      const r0 = rows[i][nAcross];
      const r1 = rows[i + 1][nAcross];
      const rightN: V3 = [nr0.nx, 0, nr0.nz];
      facedQuadUV(
        sm,
        [r0[0], r0[1] - skirtDrop, r0[2]],
        [r1[0], r1[1] - skirtDrop, r1[2]],
        r1,
        r0,
        [s0, 0],
        [s1, 0],
        [s1, skirtDrop],
        [s0, skirtDrop],
        rightN,
      );
    }
  }
}

/** Closed-loop sweep (no internal end caps) using the same section layout as `wallRun`. */
function closedWallRun(
  mesh: MeshBuilder,
  sections: { left: P2; right: P2; base: number; top: number }[],
): void {
  const n = sections.length;
  if (n < 3) return;
  const rings: Section[] = sections.map(({ left, right, base, top }) => {
    const safeTop = Math.max(top, base + 0.04);
    return [
      [left[0], base, left[1]],
      [left[0], safeTop, left[1]],
      [right[0], safeTop, right[1]],
      [right[0], base, right[1]],
    ];
  });
  for (let j = 0; j < n; j++) {
    const a = rings[j];
    const b = rings[(j + 1) % n];
    for (let i = 0; i < 4; i++) {
      const k = (i + 1) % 4;
      mesh.quad(a[i], a[k], b[k], b[i]);
    }
  }
}

/** Terrain-draped kerb run (closed loop or open run) with guaranteed outward normals. */
function buildKerb(
  mesh: MeshBuilder,
  pts: P2[],
  width: number,
  height: number,
  footDrop: number,
  yFn: (x: number, z: number) => number,
  closed: boolean,
  segStep = 0.85,
): void {
  const sampled = samplePolyline(pts, segStep, closed);
  if (sampled.length < (closed ? 3 : 2)) return;
  const ring = sampled.map((q) => q.p);
  const normals = polylineRightNormals(ring, closed);
  const half = width * 0.5;
  const sections = ring.map((p, i) => {
    const nr = normals[i];
    const dx = nr.nx * half * nr.scale;
    const dz = nr.nz * half * nr.scale;
    const left: P2 = [p[0] - dx, p[1] - dz];
    const right: P2 = [p[0] + dx, p[1] + dz];
    const yL = yFn(left[0], left[1]);
    const yR = yFn(right[0], right[1]);
    const base = Math.min(yL, yR) - footDrop;
    const top = Math.max(Math.max(yL, yR) + height, base + 0.04);
    return { left, right, base, top };
  });
  if (closed) closedWallRun(mesh, sections);
  else wallRun(mesh, sections);
}

/** Revolve a 2D (radius, height) profile around `(cx, cy, cz)` with outward normals. */
function revolveProfile(
  mesh: MeshBuilder,
  cx: number,
  cy: number,
  cz: number,
  profile: P2[],
  segments: number,
): void {
  for (let i = 0; i < segments; i++) {
    const a0 = (i / segments) * Math.PI * 2;
    const a1 = ((i + 1) / segments) * Math.PI * 2;
    const c0 = Math.cos(a0);
    const s0 = Math.sin(a0);
    const c1 = Math.cos(a1);
    const s1 = Math.sin(a1);
    for (let j = 0; j + 1 < profile.length; j++) {
      const [r0, y0] = profile[j];
      const [r1, y1] = profile[j + 1];
      if (Math.hypot(r1 - r0, y1 - y0) < 1e-5) continue;
      const p00: V3 = [cx + r0 * c0, cy + y0, cz + r0 * s0];
      const p01: V3 = [cx + r1 * c0, cy + y1, cz + r1 * s0];
      const p11: V3 = [cx + r1 * c1, cy + y1, cz + r1 * s1];
      const p10: V3 = [cx + r0 * c1, cy + y0, cz + r0 * s1];
      if (r0 < 1e-5 && r1 > 1e-5) {
        const n = normal(p00, p11, p01);
        const i0 = mesh.vertex(p00, n, 0, y0);
        const i1 = mesh.vertex(p11, n, a1 * r1, y1);
        const i2 = mesh.vertex(p01, n, a0 * r1, y1);
        mesh.tri(i0, i1, i2);
      } else if (r1 < 1e-5 && r0 > 1e-5) {
        const n = normal(p00, p01, p10);
        const i0 = mesh.vertex(p00, n, a0 * r0, y0);
        const i1 = mesh.vertex(p01, n, 0, y1);
        const i2 = mesh.vertex(p10, n, a1 * r0, y0);
        mesh.tri(i0, i1, i2);
      } else {
        mesh.quadUV(
          p00,
          p01,
          p11,
          p10,
          [a0 * r0, y0],
          [a0 * r1, y1],
          [a1 * r1, y1],
          [a1 * r0, y0],
        );
      }
    }
  }
}

/** Emit an upward-facing circular disc centred at `(cx, y, cz)`. */
function flatDisc(mesh: MeshBuilder, cx: number, y: number, cz: number, radius: number, segments: number): void {
  const n: V3 = [0, 1, 0];
  const centerIdx = mesh.vertex([cx, y, cz], n, cx, cz);
  const ringStart = mesh.vertexCount;
  for (let i = 0; i < segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    const x = cx + Math.cos(a) * radius;
    const z = cz + Math.sin(a) * radius;
    mesh.vertex([x, y, z], n, x, z);
  }
  for (let i = 0; i < segments; i++) {
    const next = (i + 1) % segments;
    // Increasing angle in (x, z) is CW from +y, so (center, next, i) is CCW (+y normal).
    mesh.tri(centerIdx, ringStart + next, ringStart + i);
  }
}

/** Find a surface outline in `data/ground_plan_picasso.json` by id. */
function groundPlanOutline(id: string): P2[] {
  const found = groundPlan.surfaces.find((s) => s.id === id);
  if (!found) throw new Error("Missing surface in ground_plan_picasso.json: " + id);
  return found.outline as P2[];
}

/** Offset a polygon inward/outward by `delta` metres (> 0 = inward). */
function insetPolygon(ring: P2[], delta: number): P2[] {
  const ccw = signedArea(ring) < 0; // signedArea in (x, z): < 0 means CCW from +y
  const normals = polylineRightNormals(ring, true);
  // For CW ring (signedArea > 0), right is inward; for CCW ring, left (-right) is inward.
  const sign = ccw ? -1 : 1;
  return ring.map((p, i) => [
    p[0] + normals[i].nx * delta * sign * normals[i].scale,
    p[1] + normals[i].nz * delta * sign * normals[i].scale,
  ]);
}

/** Emit a closed vertical outer skirt dropping `drop` metres below `topYFn` around a polygon perimeter. */
function polygonEdgeSkirt(
  mesh: MeshBuilder,
  ring: P2[],
  segStep: number,
  topYFn: (x: number, z: number) => number,
  drop: number,
): void {
  const clean =
    ring.length > 1 && ring[0][0] === ring[ring.length - 1][0] && ring[0][1] === ring[ring.length - 1][1]
      ? ring.slice(0, -1)
      : ring;
  if (clean.length < 3) return;
  const ccw = signedArea(clean) < 0; // < 0 means CCW from +y in (x, z)
  const sampled = samplePolyline(clean, segStep, true);
  const n = sampled.length;
  for (let i = 0; i < n; i++) {
    const a = sampled[i].p;
    const b = sampled[(i + 1) % n].p;
    const dx = b[0] - a[0];
    const dz = b[1] - a[1];
    const len = Math.hypot(dx, dz);
    if (len < 1e-5) continue;
    // Right normal is (-dz, +dx). For CCW rings, outward is right (+1); for CW rings, outward is left (-1).
    const sign = ccw ? 1 : -1;
    const outN: V3 = [(-dz / len) * sign, 0, (dx / len) * sign];
    const ya = topYFn(a[0], a[1]);
    const yb = topYFn(b[0], b[1]);
    const sa = sampled[i].s;
    const sb = i + 1 < n ? sampled[i + 1].s : sa + len;
    facedQuadUV(
      mesh,
      [a[0], ya - drop, a[1]],
      [b[0], yb - drop, b[1]],
      [b[0], yb, b[1]],
      [a[0], ya, a[1]],
      [sa, 0],
      [sb, 0],
      [sb, drop],
      [sa, drop],
      outN,
    );
  }
}

/** Distance from `(x, z)` to the interior or boundary of polygon `ring` (0 when inside). */
function distToPolyBorder(x: number, z: number, ring: P2[]): number {
  if (pointInPoly(x, z, ring)) return 0;
  let d = Infinity;
  const n = ring.length;
  for (let i = 0; i < n; i++) {
    const a = ring[i];
    const b = ring[(i + 1) % n];
    d = Math.min(d, distToSeg(x, z, a[0], a[1], b[0], b[1]));
  }
  return d;
}

/** Compute how far west of the west-lawn car line `PICASSO_ACCESS_PTS` lies at station `s`. */
function picassoPathWestAt(s: number): number {
  const [px, pz] = westLawnPt(s, 0);
  const wx = WEST_LAWN_FRAME.cx;
  const wz = WEST_LAWN_FRAME.cz;
  for (let i = 0; i + 1 < PICASSO_ACCESS_PTS.length; i++) {
    const [ax, az] = PICASSO_ACCESS_PTS[i];
    const [bx, bz] = PICASSO_ACCESS_PTS[i + 1];
    const dx = bx - ax;
    const dz = bz - az;
    const den = wx * dz - wz * dx;
    if (Math.abs(den) < 1e-9) continue;
    const t = ((ax - px) * dz - (az - pz) * dx) / den;
    const k = ((ax - px) * wz - (az - pz) * wx) / den;
    if (k >= -1e-4 && k <= 1 + 1e-4) return t;
  }
  return 8.0;
}

/**
 * Build all X3 ground, road, paving, step, kerb, formal-garden and terrain-skirt geometry
 * into the shared batched `MeshBuilder` map.
 */
export function buildX3Ground(
  mats: X3Mats,
  batch: (mat: Material) => MeshBuilder,
  terrain: Material,
): void {
  const tile = paving();

  // Resolve centre-row palm pits safely (use plan.ts export when finite, fallback to data file).
  const palmPits: P2[] = CENTRE_PALM_PITS.every(([x, z]) => Number.isFinite(x) && Number.isFinite(z))
    ? CENTRE_PALM_PITS
    : carParkDetails.centreRowPalms.items.map((it) => it.at as P2);

  // =========================================================================
  // 1. Cervantes east continuation (s = 123..140.5)
  // =========================================================================
  {
    const tileMesh = batch(tile);
    const stoneMesh = batch(mats.base.junctionStone);
    const ironMesh = batch(mats.base.ironBlack);
    const concMesh = batch(mats.concrete);
    const lawnMesh = batch(mats.base.lawn);

    // Wall-to-wall junction apron widening smoothly across s = 134..140.5 so terracotta tucks cleanly
    // beneath both west-lawn end-return walls (o = -2.11 north, o = +1.93 south) with zero brown corner gaps in X3B.
    const cervLeftO = (s: number): number => {
      if (s <= 134.58) return -0.95;
      if (s <= 135.8) return lerp(-0.95, -2.18, smooth(134.58, 135.8, s));
      if (s <= 140.1) return -2.18;
      return lerp(-2.18, -2.02, smooth(140.1, 140.5, s));
    };
    const cervRightO = (s: number): number => {
      if (s <= 134.0) return 0.95;
      if (s <= 135.8) return lerp(0.95, 2.02, smooth(134.0, 135.8, s));
      if (s <= 140.1) return 2.02;
      return lerp(2.02, 1.9, smooth(140.1, 140.5, s));
    };

    // Lift Cervantes octagon paving +0.006 m above MAIN_PARKING_RING asphalt (s = 135..140.5) & Picasso path (+0.003),
    // ramping smoothly from 0 at the E1 s = 123 seam so E1 meets X3 flush.
    const paveLift = (s: number): number => lerp(0.0, 0.006, smooth(123.0, 124.2, s));

    const cervV = (s: number, o: number, dy = 0): V3 => {
      const [x, z] = cervantesPt(s, o);
      return [x, x3Y(x, z) + dy, z];
    };

    // Subdivided octagon-and-dot terracotta paving matching E1 (-0.95..+0.95) and widening cleanly across T-junction.
    const sStops: number[] = [];
    const pushSpan = (a: number, b: number, maxStep: number) => {
      const n = Math.max(1, Math.ceil((b - a) / maxStep));
      for (let i = 0; i < n; i++) sStops.push(lerp(a, b, i / n));
    };
    pushSpan(123.0, 134.0, 0.5);
    pushSpan(134.0, 134.58, 0.3);
    pushSpan(134.58, 135.8, 0.3);
    pushSpan(135.8, 140.1, 0.45);
    pushSpan(140.1, 140.5, 0.25);
    sStops.push(140.5);

    for (let i = 0; i + 1 < sStops.length; i++) {
      const s0 = sStops[i];
      const s1 = sStops[i + 1];
      const oL0 = cervLeftO(s0);
      const oR0 = cervRightO(s0);
      const oL1 = cervLeftO(s1);
      const oR1 = cervRightO(s1);
      const ly0 = paveLift(s0);
      const ly1 = paveLift(s1);
      // 4 transverse strips across (oL..0..oR) so the widened junction apron hugs x3Y cleanly.
      const frac0 = [oL0, oL0 * 0.5, 0, oR0 * 0.5, oR0];
      const frac1 = [oL1, oL1 * 0.5, 0, oR1 * 0.5, oR1];
      for (let j = 0; j < 4; j++) {
        upQuad(
          tileMesh,
          cervV(s0, frac0[j], ly0),
          cervV(s0, frac0[j + 1], ly0),
          cervV(s1, frac1[j + 1], ly1),
          cervV(s1, frac1[j], ly1),
        );
      }
      // Closed side skirts extending -0.45 m below the paving edges (sealing below the -0.35 m terrain skirt).
      const l0 = cervV(s0, oL0, ly0);
      const l1 = cervV(s1, oL1, ly1);
      const r0 = cervV(s0, oR0, ly0);
      const r1 = cervV(s1, oR1, ly1);
      tileMesh.quad([l1[0], l1[1] - 0.45, l1[2]], [l0[0], l0[1] - 0.45, l0[2]], l0, l1);
      tileMesh.quad([r0[0], r0[1] - 0.45, r0[2]], [r1[0], r1[1] - 0.45, r1[2]], r1, r0);
    }
    // Closed east threshold cap at s = 140.5 down into the car-park asphalt.
    {
      const sEnd = 140.5;
      const lyEnd = paveLift(sEnd);
      const eL = cervV(sEnd, cervLeftO(sEnd), lyEnd);
      const eR = cervV(sEnd, cervRightO(sEnd), lyEnd);
      tileMesh.quad([eR[0], eR[1] - 0.45, eR[2]], [eL[0], eL[1] - 0.45, eL[2]], eL, eR);
    }

    // Three flush dark cobbled pebble bands (IMG_3202, data/cervantes_east_details.json):
    // lane mouth (s = 134.15), junction crossing (s = 135.85), and north-lawn / Calle de Picasso edge (cervantes-east-pebble-band-picasso-edge).
    const pebbleBands: { s0: number; s1: number; o0: number; o1: number; segs: number }[] = [
      { s0: 134.02, s1: 134.28, o0: -0.95, o1: 0.95, segs: 2 },
      { s0: 135.7, s1: 136.0, o0: -2.0, o1: 1.8, segs: 4 },
      { s0: 134.32, s1: 134.58, o0: -11.45, o1: -0.75, segs: 12 },
    ];
    for (const band of pebbleBands) {
      for (let k = 0; k < band.segs; k++) {
        const oa = lerp(band.o0, band.o1, k / band.segs);
        const ob = lerp(band.o0, band.o1, (k + 1) / band.segs);
        upSlab(
          stoneMesh,
          [
            cervV(band.s0, oa, 0.011),
            cervV(band.s0, ob, 0.011),
            cervV(band.s1, ob, 0.011),
            cervV(band.s1, oa, 0.011),
          ],
          0.04,
        );
      }
    }

    // Paired rectangular cast-iron & concrete inspection covers at s = 135.25 + lane iron cover at s = 132.4 (IMG_3202, data/cervantes_east_details.json).
    const hatches: { s: number; o: number; ls: number; lo: number; kind: "iron" | "concrete" }[] = [
      { s: 135.25, o: 0.28, ls: 0.65, lo: 0.42, kind: "iron" },
      { s: 135.25, o: -0.35, ls: 0.56, lo: 0.34, kind: "concrete" },
      { s: 132.4, o: -0.15, ls: 0.38, lo: 0.38, kind: "iron" },
    ];
    for (const h of hatches) {
      const hs = h.ls * 0.5;
      const ho = h.lo * 0.5;
      upSlab(
        ironMesh,
        [
          cervV(h.s - hs, h.o - ho, 0.012),
          cervV(h.s - hs, h.o + ho, 0.012),
          cervV(h.s + hs, h.o + ho, 0.012),
          cervV(h.s + hs, h.o - ho, 0.012),
        ],
        0.03,
      );
      const is = hs - 0.035;
      const io = ho - 0.035;
      const lidMesh = h.kind === "concrete" ? concMesh : ironMesh;
      const lidLift = h.kind === "concrete" ? 0.015 : 0.014;
      upSlab(
        lidMesh,
        [
          cervV(h.s - is, h.o - io, lidLift),
          cervV(h.s - is, h.o + io, lidLift),
          cervV(h.s + is, h.o + io, lidLift),
          cervV(h.s + is, h.o - io, lidLift),
        ],
        0.025,
      );
    }

    // Flush north junction lawn extending north to o = -11.45 and meeting Calle de Picasso (s = 134.58) flush (IMG_3202, data/cervantes_east_structure.json).
    // Bordered along Calle de Picasso by the flush pebble band above (no raised white kerb, no foreground kerb stubs).
    const emitFlushLawnRect = (sA: number, sB: number, oA: number, oB: number, ns: number, no: number) => {
      for (let i = 0; i < ns; i++) {
        const s0 = lerp(sA, sB, i / ns);
        const s1 = lerp(sA, sB, (i + 1) / ns);
        for (let j = 0; j < no; j++) {
          const o0 = lerp(oA, oB, j / no);
          const o1 = lerp(oA, oB, (j + 1) / no);
          upQuad(
            lawnMesh,
            cervV(s0, o0, 0.004),
            cervV(s0, o1, 0.004),
            cervV(s1, o1, 0.004),
            cervV(s1, o0, 0.004),
          );
        }
      }
    };
    // West pocket south of 6266801UF1366N_part7 (o = -4.85..-0.95) and main junction lawn to o = -11.45 under trees & bird-of-paradise.
    emitFlushLawnRect(123.0, 125.95, -4.85, -0.95, 4, 4);
    emitFlushLawnRect(125.95, 134.58, -11.45, -0.95, 10, 10);
  }

  // =========================================================================
  // 2. Calle de Picasso (PICASSO_ACCESS_PTS) & West Lawn Strip
  // =========================================================================
  {
    const tileMesh = batch(tile);
    const paintedMesh = batch(mats.base.painted);
    const stoneMesh = batch(mats.base.junctionStone);
    const lawnMesh = batch(mats.base.lawn);
    const plasterMesh = batch(mats.plaster);

    // Continuous 1.9 m wide octagon/terracotta footpath from north plinth to E2 join.
    drapedRibbon(
      tileMesh,
      PICASSO_ACCESS_PTS,
      0.95,
      0.95,
      1.0,
      2,
      (x, z) => x3Y(x, z) + 0.003,
      0.45,
      plasterMesh,
    );

    // Upper inferred white-riser step + tiled ramp flight from data/picasso_path_steps.json.
    // Skip picasso-path-cervantes-steps: IMG_3202 proves the Cervantes/Picasso junction and north path edge
    // are continuous flush terracotta octagon paving bordered by the flush pebble band and lawn (no stepped wedges
    // and no stray proud white kerb bars sticking out across the junction paving).
    for (const flight of pathSteps.flights) {
      if (flight.id === "picasso-path-cervantes-steps") continue;
      const foot = flight.foot as P2;
      const toward = flight.toward as P2;
      const frame = frameFrom(foot, [toward[0] - foot[0], toward[1] - foot[1]]);
      const alongStart = 0.0;
      const risers = flight.risers;
      const [lowX, lowZ] = toWorld(frame, alongStart, 0);
      const [topX, topZ] = toWorld(frame, flight.end, 0);
      const yLow = x3Y(lowX, lowZ);
      const yHigh = x3Y(topX, topZ);
      const totalRise = Math.max(0.05, yHigh - yLow);
      const baseY = Math.min(yLow, yHigh) - 0.25;
      const c0 = -0.95;
      const c1 = flight.across[1];

      const fV = (along: number, across: number, y: number): V3 => {
        const [x, z] = toWorld(frame, along, across);
        return [x, y, z];
      };

      // Flush bottom threshold apron connecting alongStart to the first riser cleanly.
      if (risers[0] > alongStart + 0.02) {
        const apronTop = yLow + 0.006;
        upSlab(
          tileMesh,
          [fV(alongStart, c0, apronTop), fV(alongStart, c1, apronTop), fV(risers[0], c1, apronTop), fV(risers[0], c0, apronTop)],
          0.032,
          apronTop - 0.032,
        );
        upSlab(
          paintedMesh,
          [
            fV(alongStart, c0, apronTop - 0.032),
            fV(alongStart, c1, apronTop - 0.032),
            fV(risers[0], c1, apronTop - 0.032),
            fV(risers[0], c0, apronTop - 0.032),
          ],
          0.1,
          baseY,
        );
      }

      // Step half: white risers grounded to baseY, aggregate nosings, tiled treads landing flush at yHigh.
      risers.forEach((rStart, i) => {
        const rEnd = i + 1 < risers.length ? risers[i + 1] : flight.end;
        const [ex, ez] = toWorld(frame, rEnd, (c0 + c1) * 0.5);
        const linearTop = yLow + (totalRise * (i + 1)) / risers.length + 0.008;
        const treadTop = i + 1 === risers.length ? yHigh + 0.008 : Math.max(linearTop, x3Y(ex, ez) + 0.008);
        const riserTop = treadTop - 0.032;
        upSlab(
          paintedMesh,
          [fV(rStart, c0, riserTop), fV(rStart, c1, riserTop), fV(rEnd, c1, riserTop), fV(rEnd, c0, riserTop)],
          0.1,
          baseY,
        );
        const noseEnd = Math.min(rStart + 0.085, rEnd);
        upSlab(
          stoneMesh,
          [fV(rStart, c0, treadTop), fV(rStart, c1, treadTop), fV(noseEnd, c1, treadTop), fV(noseEnd, c0, treadTop)],
          0.032,
          riserTop,
        );
        if (rEnd > noseEnd + 0.005) {
          upSlab(
            tileMesh,
            [fV(noseEnd, c0, treadTop), fV(noseEnd, c1, treadTop), fV(rEnd, c1, treadTop), fV(rEnd, c0, treadTop)],
            0.032,
            riserTop,
          );
        }
      });

      // Parallel tiled ramp on the east half of the footpath meeting both ends flush without floating drops.
      const rampC0 = c1;
      const rampC1 = 0.95;
      const rampSteps = 8;
      const spanLen = Math.max(0.1, flight.end - alongStart);
      const rampY = (along: number) => {
        const u = clamp((along - alongStart) / spanLen, 0, 1);
        const [rx, rz] = toWorld(frame, along, (rampC0 + rampC1) * 0.5);
        const lin = lerp(yLow, yHigh, u);
        if (u <= 0.001 || u >= 0.999) return lin + 0.006;
        return Math.max(lin, x3Y(rx, rz)) + 0.008;
      };
      for (let k = 0; k < rampSteps; k++) {
        const a0 = lerp(alongStart, flight.end, k / rampSteps);
        const a1 = lerp(alongStart, flight.end, (k + 1) / rampSteps);
        const y0 = rampY(a0);
        const y1 = rampY(a1);
        upSlab(
          tileMesh,
          [fV(a0, rampC0, y0), fV(a0, rampC1, y0), fV(a1, rampC1, y1), fV(a1, rampC0, y1)],
          0.038,
        );
        upSlab(
          paintedMesh,
          [
            fV(a0, rampC0, y0 - 0.038),
            fV(a0, rampC1, y0 - 0.038),
            fV(a1, rampC1, y1 - 0.038),
            fV(a1, rampC0, y1 - 0.038),
          ],
          0.1,
          baseY,
        );
      }
    }

    // Raised grass strip & whitewashed retaining wall along spans [0.5, 74.5] and [78.5, 105.5].
    const { offset, thickness, coping, below } = westLawn.wall;
    const lawnDrop = westLawn.lawnBelowPath;
    for (const [s0, s1] of westLawn.spans as [number, number][]) {
      const steps = Math.max(2, Math.ceil((s1 - s0) / 1.0));
      const rows = Array.from({ length: steps + 1 }, (_, i) => {
        const s = lerp(s0, s1, i / steps);
        const west = picassoPathWestAt(s);
        const pathC = westLawnPt(s, west);
        const outer = westLawnPt(s, offset);
        const inner = westLawnPt(s, offset + thickness);
        const edge = westLawnPt(s, Math.max(offset + thickness + 0.3, west - 0.95));
        const lawnY = x3Y(pathC[0], pathC[1]) - lawnDrop;
        const outerY = x3Y(outer[0], outer[1]);
        const footY = Math.min(outerY, lawnY) - below;
        const wallTopY = Math.max(lawnY, outerY + 0.08) + coping;
        return { outer, inner, edge, lawnY, footY, wallTopY };
      });

      // Whitewashed retaining wall (left = outer/east, right = inner/west -> outward normals).
      wallRun(
        plasterMesh,
        rows.map((r) => ({ left: r.outer, right: r.inner, base: r.footY, top: r.wallTopY })),
      );

      // Raised grass strip subdivided into 2 cross-strips from inner wall face to footpath east edge.
      for (let i = 0; i + 1 < rows.length; i++) {
        const p = rows[i];
        const q = rows[i + 1];
        const pm: P2 = [(p.inner[0] + p.edge[0]) * 0.5, (p.inner[1] + p.edge[1]) * 0.5];
        const qm: P2 = [(q.inner[0] + q.edge[0]) * 0.5, (q.inner[1] + q.edge[1]) * 0.5];
        upQuad(
          lawnMesh,
          [p.inner[0], p.lawnY, p.inner[1]],
          [pm[0], p.lawnY, pm[1]],
          [qm[0], q.lawnY, qm[1]],
          [q.inner[0], q.lawnY, q.inner[1]],
        );
        upQuad(
          lawnMesh,
          [pm[0], p.lawnY, pm[1]],
          [p.edge[0], p.lawnY, p.edge[1]],
          [q.edge[0], q.lawnY, q.edge[1]],
          [qm[0], q.lawnY, qm[1]],
        );
      }

      // Closed whitewashed end-return walls sealing the north/south ends and the 4 m Cervantes opening.
      for (const endRow of [rows[0], rows[rows.length - 1]]) {
        const ePts = samplePolyline([endRow.inner, endRow.edge], 1.0, false).map((q) => q.p);
        const eNorm = polylineRightNormals(ePts, false);
        wallRun(
          plasterMesh,
          ePts.map((pt, idx) => {
            const dx = eNorm[idx].nx * 0.09;
            const dz = eNorm[idx].nz * 0.09;
            const gY = Math.min(x3Y(pt[0], pt[1]), endRow.lawnY) - below;
            return {
              left: [pt[0] - dx, pt[1] - dz],
              right: [pt[0] + dx, pt[1] + dz],
              base: gY,
              top: Math.max(endRow.lawnY + coping, gY + 0.08),
            };
          }),
        );
      }
    }

    // Northern entry lawn strip & brick-edged terracotta walkway beside the CALLE DE PICASSO plinth (IMG_3131).
    const northLawnRing = groundPlanOutline("picasso-west-lawn-strip");
    drapedPolygon(lawnMesh, northLawnRing, 1.5, (x, z) => x3Y(x, z) + 0.04);
    buildKerb(plasterMesh, northLawnRing, 0.12, 0.06, 0.45, x3Y, true, 1.0);

    const northBrickPath = groundPlanOutline("picasso-west-brick-path");
    const northBrickMesh = batch(mats.base.terracotta);
    drapedPolygon(northBrickMesh, northBrickPath, 1.5, (x, z) => x3Y(x, z) + 0.012);
    polygonEdgeSkirt(northBrickMesh, northBrickPath, 1.5, (x, z) => x3Y(x, z) + 0.012, 0.45);

    // Warm red-brick soldier-course curb edging along the asphalt edge in front of the CALLE DE PICASSO plinth (IMG_3131):
    // 0.18 m wide, +0.03 m proud of asphalt, grounded cleanly on a continuous mortar haunch.
    {
      const brickCurbPts: P2[] = [northBrickPath[1], northBrickPath[2], northBrickPath[3]];
      const mortarMesh = batch(mats.concrete);
      const soldierMesh = batch(mats.base.pot);
      buildKerb(mortarMesh, brickCurbPts, 0.18, 0.018, 0.22, x3Y, false, 0.8);
      const halfW = 0.09;
      const pitch = 0.11;
      const brickLen = 0.094;
      for (let seg = 0; seg + 1 < brickCurbPts.length; seg++) {
        const a = brickCurbPts[seg];
        const b = brickCurbPts[seg + 1];
        const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
        if (len < 0.05) continue;
        const segFrame = frameFrom(a, [b[0] - a[0], b[1] - a[1]]);
        const count = Math.max(1, Math.floor(len / pitch));
        for (let k = 0; k < count; k++) {
          const s0 = (k + 0.5) * (len / count) - brickLen * 0.5;
          const s1 = s0 + brickLen;
          const bV = (s: number, c: number): V3 => {
            const [x, z] = toWorld(segFrame, s, c);
            return [x, x3Y(x, z) + 0.03, z];
          };
          upSlab(soldierMesh, [bV(s0, -halfW), bV(s0, halfW), bV(s1, halfW), bV(s1, -halfW)], 0.06);
        }
      }
    }
  }

  // =========================================================================
  // 3. Main Car Park Asphalt, Bays & Island
  // =========================================================================
  {
    const asphaltMesh = batch(mats.asphalt);
    const stripeMesh = batch(mats.asphaltStripe);
    const blueMesh = batch(mats.disabledBlue);
    const concMesh = batch(mats.concrete);
    const plasterMesh = batch(mats.plaster);
    const soilMesh = batch(mats.base.soil);
    const lawnMesh = batch(mats.base.lawn);
    const terraMesh = batch(mats.base.terracotta);

    // Subdivided terrain-draped asphalt covering MAIN_PARKING_RING and NORTH_ENTRANCE_RING on the 2.0 m DEM grid,
    // with closed -0.45 m outer skirts sealing cleanly below the -0.35 m terrain skirt.
    drapedPolygon(asphaltMesh, MAIN_PARKING_RING, 2.0, (x, z) => x3Y(x, z));
    polygonEdgeSkirt(asphaltMesh, MAIN_PARKING_RING, 2.0, (x, z) => x3Y(x, z), 0.45);
    drapedPolygon(asphaltMesh, NORTH_ENTRANCE_RING, 2.0, (x, z) => x3Y(x, z) - 0.002);
    polygonEdgeSkirt(asphaltMesh, NORTH_ENTRANCE_RING, 2.0, (x, z) => x3Y(x, z) - 0.002, 0.45);

    const stripeY = (x: number, z: number) => x3Y(x, z) + 0.016;
    const stripeW = 0.11;

    // West rows bay dividers: s = 2..74 and 79..97.5, 2.5 m pitch, 4.8 m depth (west = 2.95 down to -1.85).
    for (const [s0, s1] of [
      [2.0, 74.0],
      [79.0, 97.5],
    ] as const) {
      // Back baseline along west = 2.95.
      drapedStrip(stripeMesh, WEST_LAWN_FRAME, s0, s1, 2.95 - stripeW * 0.5, 2.95 + stripeW * 0.5, 1.2, 0.2, stripeY);
      const bayCount = Math.round((s1 - s0) / 2.5);
      for (let i = 0; i <= bayCount; i++) {
        const s = i === bayCount ? s1 : s0 + i * 2.5;
        drapedStrip(
          stripeMesh,
          WEST_LAWN_FRAME,
          s - stripeW * 0.5,
          s + stripeW * 0.5,
          2.95 - 4.8,
          2.95,
          0.2,
          1.2,
          stripeY,
        );
      }
    }

    // Centre row nose-to-nose bays (east & west sides, 2.5 m pitch, skipping the 6 palm pits).
    const [c0, c1] = carPark.centreRow.points as [P2, P2];
    const cLen = Math.hypot(c1[0] - c0[0], c1[1] - c0[1]);
    const centreFrame = frameFrom(c0, [c1[0] - c0[0], c1[1] - c0[1]]);
    const pitLocalS = palmPits.map(([px, pz]) => toLocal(centreFrame, px, pz)[0]);
    const nearPit = (s: number, pad: number) => pitLocalS.some((ps) => Math.abs(s - ps) < pad);

    // Centreline spine broken around the 6 palm pits.
    const spineSegs = Math.ceil(cLen / 1.0);
    for (let i = 0; i < spineSegs; i++) {
      const sa = lerp(0, cLen, i / spineSegs);
      const sb = lerp(0, cLen, (i + 1) / spineSegs);
      if (nearPit((sa + sb) * 0.5, 0.65)) continue;
      drapedStrip(stripeMesh, centreFrame, sa, sb, -0.06, 0.06, 1.0, 0.2, stripeY);
    }

    const centreBays = Math.floor(cLen / 2.5);
    for (let i = 0; i <= centreBays; i++) {
      const s = Math.min(cLen, i * 2.5);
      if (nearPit(s, 0.85)) continue;
      // East bay divider (-4.8..0) and west bay divider (0..+4.8).
      drapedStrip(stripeMesh, centreFrame, s - stripeW * 0.5, s + stripeW * 0.5, -4.8, 0, 0.2, 1.2, stripeY);
      drapedStrip(stripeMesh, centreFrame, s - stripeW * 0.5, s + stripeW * 0.5, 0, 4.8, 0.2, 1.2, stripeY);
    }

    // South row: 5 bays from (-55.2, 29.8) to (-42.7, 23.2), including 2 wide blue-and-white disabled bays.
    const [sr0, sr1] = carPark.southRow.points as [P2, P2];
    const southFrame = frameFrom(sr0, [sr1[0] - sr0[0], sr1[1] - sr0[1]]);
    const southDividers = [0.0, 3.2, 6.4, 8.9, 11.4, 14.0];
    // Back baseline at across = +2.2.
    drapedStrip(stripeMesh, southFrame, 0.0, 14.0, 2.2 - stripeW * 0.5, 2.2 + stripeW * 0.5, 1.0, 0.2, stripeY);
    for (const ds of southDividers) {
      drapedStrip(stripeMesh, southFrame, ds - stripeW * 0.5, ds + stripeW * 0.5, -2.5, 2.2, 0.2, 1.2, stripeY);
    }

    // 2 wide blue-and-white disabled bays (Bays 0 & 1): 2x2 subdivided blue centre square at +0.016 m + crisp white border & wheelchair emblem at +0.020 m.
    for (const [b0, b1] of [
      [0.0, 3.2],
      [3.2, 6.4],
    ] as const) {
      const sc = (b0 + b1) * 0.5;
      const cc = -0.25;
      const halfSq = 0.68;
      drapedStrip(blueMesh, southFrame, sc - halfSq, sc + halfSq, cc - halfSq, cc + halfSq, halfSq, halfSq, stripeY);
      const borderY = (x: number, z: number) => x3Y(x, z) + 0.020;
      const bw = 0.09;
      // Crisp white square border around the blue pad.
      drapedStrip(stripeMesh, southFrame, sc - halfSq - bw, sc + halfSq + bw, cc - halfSq - bw, cc - halfSq, halfSq, 0.1, borderY);
      drapedStrip(stripeMesh, southFrame, sc - halfSq - bw, sc + halfSq + bw, cc + halfSq, cc + halfSq + bw, halfSq, 0.1, borderY);
      drapedStrip(stripeMesh, southFrame, sc - halfSq - bw, sc - halfSq, cc - halfSq, cc + halfSq, 0.1, halfSq, borderY);
      drapedStrip(stripeMesh, southFrame, sc + halfSq, sc + halfSq + bw, cc - halfSq, cc + halfSq, 0.1, halfSq, borderY);
      // Upright right-facing white wheelchair pictogram matching IMG_3098 as seen from X3E (yaw 168°):
      // In southFrame viewed from X3E, +rx (right) = -along and +ry (up toward steps) = +across.
      const wPt = (rx: number, ry: number): V3 => {
        const [x, z] = toWorld(southFrame, sc - rx, cc + ry);
        return [x, borderY(x, z), z];
      };
      const wRect = (rx0: number, rx1: number, ry0: number, ry1: number) => {
        upQuad(stripeMesh, wPt(rx0, ry0), wPt(rx1, ry0), wPt(rx1, ry1), wPt(rx0, ry1));
      };
      // Head disc at top-left of torso.
      {
        const hx = -0.10;
        const hy = 0.34;
        const hr = 0.075;
        const hSegs = 8;
        const hc = wPt(hx, hy);
        for (let k = 0; k < hSegs; k++) {
          const a0 = (k / hSegs) * Math.PI * 2;
          const a1 = ((k + 1) / hSegs) * Math.PI * 2;
          const p0 = wPt(hx + Math.cos(a0) * hr, hy + Math.sin(a0) * hr);
          const p1 = wPt(hx + Math.cos(a1) * hr, hy + Math.sin(a1) * hr);
          upTriUV(stripeMesh, hc, p0, p1, [hc[0], hc[2]], [p0[0], p0[2]], [p1[0], p1[2]]);
        }
      }
      // Torso / backrest, armrest, seat, sloped lower leg, and foot.
      wRect(-0.14, -0.055, -0.04, 0.23);
      wRect(-0.08, 0.16, 0.07, 0.145);
      wRect(-0.14, 0.21, -0.06, 0.02);
      upQuad(stripeMesh, wPt(0.14, -0.02), wPt(0.22, -0.02), wPt(0.34, -0.34), wPt(0.26, -0.34));
      wRect(0.26, 0.40, -0.34, -0.265);
      // Circular wheel arc around lower-left (115° -> 348° in upright pictogram space).
      {
        const wx = -0.10;
        const wy = -0.17;
        const rIn = 0.14;
        const rOut = 0.22;
        const aStart = (115 * Math.PI) / 180;
        const aEnd = (348 * Math.PI) / 180;
        const wSegs = 12;
        for (let k = 0; k < wSegs; k++) {
          const a0 = lerp(aStart, aEnd, k / wSegs);
          const a1 = lerp(aStart, aEnd, (k + 1) / wSegs);
          const c0 = Math.cos(a0);
          const s0 = Math.sin(a0);
          const c1 = Math.cos(a1);
          const s1 = Math.sin(a1);
          upQuad(
            stripeMesh,
            wPt(wx + c0 * rIn, wy + s0 * rIn),
            wPt(wx + c0 * rOut, wy + s0 * rOut),
            wPt(wx + c1 * rOut, wy + s1 * rOut),
            wPt(wx + c1 * rIn, wy + s1 * rIn),
          );
        }
      }
    }

    // Concrete kerb ramp between the two accessible bays climbing up cleanly to Step 2 (+0.28 m) at the office plaza (IMG_3097, 3098, 3189).
    {
      const rS0 = 2.452;
      const rS1 = 3.948;
      const rC0 = 1.95;
      const rC1 = 3.25;
      const curveAt = (s: number): number => -0.32 * Math.sin(clamp((s - 1.5) / 7.0, 0, 1) * Math.PI);
      const rampEndpoints = (s: number) => {
        const [fx, fz] = toWorld(southFrame, s, rC0);
        const yFoot = x3Y(fx, fz) + 0.008;
        const c1 = 2.38 + curveAt(s);
        const c3 = Math.max(c1 + 0.92, 3.28);
        const [x1, z1] = toWorld(southFrame, s, c1);
        const [x3, z3] = toWorld(southFrame, s, c3);
        const yTop = Math.max(x3Y(x1, z1) + 0.28, x3Y(x3, z3) + 0.16);
        return { yFoot, yTop };
      };
      const end0 = rampEndpoints(rS0);
      const end1 = rampEndpoints(rS1);
      const rampBase = Math.min(end0.yFoot, end1.yFoot) - 0.14;
      const rampV = (s: number, c: number, t: number, end: { yFoot: number; yTop: number }): V3 => {
        const [x, z] = toWorld(southFrame, s, c);
        return [x, lerp(end.yFoot, end.yTop, t), z];
      };
      const rSegs = 4;
      for (let k = 0; k < rSegs; k++) {
        const ta = k / rSegs;
        const tb = (k + 1) / rSegs;
        const ca = lerp(rC0, rC1, ta);
        const cb = lerp(rC0, rC1, tb);
        upSlab(
          concMesh,
          [
            rampV(rS0, ca, ta, end0),
            rampV(rS0, cb, tb, end0),
            rampV(rS1, cb, tb, end1),
            rampV(rS1, ca, ta, end1),
          ],
          0.14,
          rampBase,
        );
      }
    }

    // Motorbike bay white lines in front of the bin store (IMG_3099, data/picasso_service_frontage.json).
    {
      const [bf0, bf1] = serviceFrontage.binYard.front as [P2, P2];
      const bfFrame = frameFrom(bf0, [bf1[0] - bf0[0], bf1[1] - bf0[1]]);
      // In bfFrame: along = from south corner toward north corner (NW); +across = (-az, ax) = NE (into bin yard),
      // so -across points SW out into the car park in front of the bin-store motorbike sign (IMG_3099).
      drapedStrip(stripeMesh, bfFrame, 5.2, 7.3, -2.35, -2.25, 1.0, 0.1, stripeY);
      drapedStrip(stripeMesh, bfFrame, 7.25, 7.35, -2.75, -1.9, 0.1, 0.5, stripeY);
    }

    // Circular palm island whitewashed kerb ring (r = 5.3 m, h = 0.18 m, w = 0.24 m, 36 segs) + inner soil bed (IMG_3100).
    {
      const segs = 36;
      const outerR = ISLAND_RADIUS;
      const kerbW = 0.24;
      const innerR = outerR - kerbW;
      const [icx, icz] = ISLAND_CENTRE;
      const kerbSections = Array.from({ length: segs }, (_, i) => {
        // Increasing angle goes CW in (x, z); so left = outer, right = inner -> outward normals!
        const a = (i / segs) * Math.PI * 2;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        const outer: P2 = [icx + ca * outerR, icz + sa * outerR];
        const inner: P2 = [icx + ca * innerR, icz + sa * innerR];
        const yO = x3Y(outer[0], outer[1]);
        const yI = x3Y(inner[0], inner[1]);
        return {
          left: outer,
          right: inner,
          base: Math.min(yO, yI) - 0.12,
          top: Math.max(yO, yI) + 0.18,
        };
      });
      closedWallRun(plasterMesh, kerbSections);

      // Subdivided radial soil bed sitting cleanly inside the island kerb (+0.14 m above x3Y).
      const rings = 3;
      const soilPt = (r: number, i: number): V3 => {
        const a = (i / segs) * Math.PI * 2;
        const x = icx + Math.cos(a) * r;
        const z = icz + Math.sin(a) * r;
        return [x, x3Y(x, z) + 0.14, z];
      };
      const centerV: V3 = [icx, x3Y(icx, icz) + 0.14, icz];
      for (let i = 0; i < segs; i++) {
        const iNext = (i + 1) % segs;
        const r1 = (innerR + 0.02) / rings;
        const p1 = soilPt(r1, i);
        const p2 = soilPt(r1, iNext);
        upTriUV(soilMesh, centerV, p2, p1, [icx, icz], [p2[0], p2[2]], [p1[0], p1[2]]);
        for (let rr = 1; rr < rings; rr++) {
          const ra = ((innerR + 0.02) * rr) / rings;
          const rb = ((innerR + 0.02) * (rr + 1)) / rings;
          upQuad(soilMesh, soilPt(ra, i), soilPt(rb, i), soilPt(rb, iNext), soilPt(ra, iNext));
        }
      }
    }

    // 6 square whitewashed 1.0 x 1.0 m kerb pits + soil pads at CENTRE_PALM_PITS.
    for (const [px, pz] of palmPits) {
      const pitFrame: Frame = {
        ox: px,
        oz: pz,
        ax: centreFrame.ax,
        az: centreFrame.az,
        cx: centreFrame.cx,
        cz: centreFrame.cz,
      };
      const half = 0.44; // kerb centerline so outer dimension = 0.44*2 + 0.12 = 1.00 m
      const corners: P2[] = [
        toWorld(pitFrame, -half, -half),
        toWorld(pitFrame, half, -half),
        toWorld(pitFrame, half, half),
        toWorld(pitFrame, -half, half),
      ];
      buildKerb(plasterMesh, corners, 0.12, 0.16, 0.10, x3Y, true, 0.5);
      const sh = 0.40;
      const py = x3Y(px, pz) + 0.13;
      const pV = (a: number, c: number): V3 => {
        const [x, z] = toWorld(pitFrame, a, c);
        return [x, py, z];
      };
      upSlab(soilMesh, [pV(-sh, -sh), pV(-sh, sh), pV(sh, sh), pV(sh, -sh)], 0.14);
    }

    // Gatehouse island kerb + terracotta apron + round grass bed ((-100.4, -66.2)) & narrow entry planter kerb (IMG_3131).
    {
      const ghIsland = groundPlanOutline("picasso-gatehouse-island");
      const ghLawn = groundPlanOutline("picasso-gatehouse-lawn");
      drapedPolygon(terraMesh, ghIsland, 1.5, (x, z) => x3Y(x, z) + 0.15);
      buildKerb(plasterMesh, ghIsland, 0.18, 0.165, 0.12, x3Y, true, 0.8);

      drapedPolygon(lawnMesh, ghLawn, 1.2, (x, z) => x3Y(x, z) + 0.195);
      buildKerb(plasterMesh, ghLawn, 0.14, 0.215, 0.08, x3Y, true, 0.8);

      const entryPlanter = groundPlanOutline("picasso-entry-planter");
      drapedPolygon(soilMesh, entryPlanter, 1.0, (x, z) => x3Y(x, z) + 0.22);
      buildKerb(plasterMesh, entryPlanter, 0.18, 0.25, 0.12, x3Y, true, 0.7);
    }
  }

  // =========================================================================
  // 4. South Formal Garden & Community Office Plaza (IMG_3097, 3098, 3184, 3189)
  // =========================================================================
  {
    const azulejoMesh = batch(mats.azulejo);
    const terraMesh = batch(mats.base.terracotta);
    const plasterMesh = batch(mats.plaster);
    const soilMesh = batch(mats.base.soil);
    const gravelMesh = batch(mats.gravel);
    const stoneMesh = batch(mats.base.coping);
    const waterMesh = batch(mats.base.poolTile);

    // Two curved/stepped risers with blue-and-white azulejo ceramic tile bands & terracotta treads,
    // split cleanly around the concrete kerb ramp (s = 2.45..3.95) with closed side return cheeks.
    const [sr0, sr1] = carPark.southRow.points as [P2, P2];
    const southFrame = frameFrom(sr0, [sr1[0] - sr0[0], sr1[1] - sr0[1]]);
    const stepNormal: V3 = [-southFrame.cx, 0, -southFrame.cz]; // NNW facing the car park

    const stepS0 = -1.2;
    const rampS0 = 2.45;
    const rampS1 = 3.95;
    const stepS1 = 13.4;
    const curveAt = (s: number): number => {
      // Gentle outward curve across the central entrance span (s = 1.5..8.5).
      const u = clamp((s - 1.5) / 7.0, 0, 1);
      return -0.32 * Math.sin(u * Math.PI);
    };
    const stepGeomAt = (s: number) => {
      const c1 = 2.38 + curveAt(s);
      const c2 = c1 + 0.44;
      const c3 = Math.max(c2 + 0.48, 3.28);
      const [x1, z1] = toWorld(southFrame, s, c1);
      const [x2, z2] = toWorld(southFrame, s, c2);
      const [x3, z3] = toWorld(southFrame, s, c3);
      const y0 = x3Y(x1, z1);
      const y2 = Math.max(y0 + 0.28, x3Y(x3, z3) + 0.16);
      const y1 = (y0 + y2) * 0.5;
      return { c1, c2, c3, x1, z1, x2, z2, x3, z3, y0, y1, y2 };
    };

    const stepSpans: [number, number, number][] = [
      [stepS0, rampS0, 8],
      [rampS1, stepS1, 20],
    ];
    for (const [spanA, spanB, segs] of stepSpans) {
      for (let i = 0; i < segs; i++) {
        const sa = lerp(spanA, spanB, i / segs);
        const sb = lerp(spanA, spanB, (i + 1) / segs);
        const a = stepGeomAt(sa);
        const b = stepGeomAt(sb);

        // Riser 1 azulejo tile band (uv.y = 0..0.154 -> 1 full row of cobalt-white triangles!).
        facedQuadUV(
          azulejoMesh,
          [a.x1, a.y0 - 0.02, a.z1],
          [b.x1, b.y0 - 0.02, b.z1],
          [b.x1, b.y1 - 0.025, b.z1],
          [a.x1, a.y1 - 0.025, a.z1],
          [sa, 0],
          [sb, 0],
          [sb, 0.154],
          [sa, 0.154],
          stepNormal,
        );
        // Tread 1 terracotta slab with 2 cm nosing overhang.
        const [n1a, nz1a] = toWorld(southFrame, sa, a.c1 - 0.02);
        const [n1b, nz1b] = toWorld(southFrame, sb, b.c1 - 0.02);
        upSlab(
          terraMesh,
          [
            [n1a, a.y1, nz1a],
            [a.x2, a.y1, a.z2],
            [b.x2, b.y1, b.z2],
            [n1b, b.y1, nz1b],
          ],
          0.032,
        );

        // Riser 2 azulejo tile band.
        facedQuadUV(
          azulejoMesh,
          [a.x2, a.y1, a.z2],
          [b.x2, b.y1, b.z2],
          [b.x2, b.y2 - 0.025, b.z2],
          [a.x2, a.y2 - 0.025, a.z2],
          [sa, 0],
          [sb, 0],
          [sb, 0.154],
          [sa, 0.154],
          stepNormal,
        );
        // Tread 2 terracotta slab landing cleanly on the office plaza.
        const [n2a, nz2a] = toWorld(southFrame, sa, a.c2 - 0.02);
        const [n2b, nz2b] = toWorld(southFrame, sb, b.c2 - 0.02);
        upSlab(
          terraMesh,
          [
            [n2a, a.y2, nz2a],
            [a.x3, a.y2, a.z3],
            [b.x3, b.y2, b.z3],
            [n2b, b.y2, nz2b],
          ],
          0.035,
        );
      }

      // Closed whitewashed side return cheeks sealing both ends of each step span (s = -1.2, 2.45, 3.95, 13.4).
      for (const [cSa, cSb] of [
        [spanA, spanA + 0.06],
        [spanB - 0.06, spanB],
      ] as const) {
        const gA = stepGeomAt(cSa);
        const gB = stepGeomAt(cSb);
        const cheekBase = Math.min(gA.y0, gB.y0) - 0.14;
        const pt = (s: number, c: number, y: number): V3 => {
          const [x, z] = toWorld(southFrame, s, c);
          return [x, y, z];
        };
        // Step 1 cheek return (recessed 4 mm behind azulejo riser face to prevent Z-fighting).
        upSlab(
          plasterMesh,
          [
            pt(cSa, gA.c1 + 0.004, gA.y1 - 0.025),
            pt(cSa, gA.c2 + 0.004, gA.y1 - 0.025),
            pt(cSb, gB.c2 + 0.004, gB.y1 - 0.025),
            pt(cSb, gB.c1 + 0.004, gB.y1 - 0.025),
          ],
          0.12,
          cheekBase,
        );
        // Step 2 cheek return.
        upSlab(
          plasterMesh,
          [
            pt(cSa, gA.c2 + 0.004, gA.y2 - 0.025),
            pt(cSa, gA.c3, gA.y2 - 0.025),
            pt(cSb, gB.c3, gB.y2 - 0.025),
            pt(cSb, gB.c2 + 0.004, gB.y2 - 0.025),
          ],
          0.14,
          cheekBase,
        );
      }
    }

    // Terracotta office plaza and formal garden courtyard: trimmed edge-to-edge along courtyardRing's NW boundary
    // so plazaRing and courtyardRing have zero overlap / zero Z-fighting and share the exact +0.02 m datum seam.
    const parterreCorners = formalGarden.parterre.corners as P2[];
    const courtyardRing = groundPlanOutline("picasso-formal-garden-courtyard");
    const [p0s] = toLocal(southFrame, SOUTH_PLAZA_RING[0][0], SOUTH_PLAZA_RING[0][1]);
    const [p1s] = toLocal(southFrame, SOUTH_PLAZA_RING[1][0], SOUTH_PLAZA_RING[1][1]);
    const plazaRing: P2[] = [
      toWorld(southFrame, p0s, 3.25),
      toWorld(southFrame, p1s, 3.25),
      courtyardRing[1],
      courtyardRing[0],
      courtyardRing[10],
      courtyardRing[9],
      SOUTH_PLAZA_RING[3],
      SOUTH_PLAZA_RING[4],
    ];
    const plazaY = (x: number, z: number): number => {
      const [ps, pc] = toLocal(southFrame, x, z);
      const baseY = x3Y(x, z);
      if (ps >= stepS0 - 0.5 && ps <= stepS1 + 0.5 && pc < 5.65) {
        const g = stepGeomAt(clamp(ps, stepS0, stepS1));
        const edgeLift = Math.max(0.02, g.y2 - x3Y(g.x3, g.z3));
        return baseY + lerp(edgeLift, 0.02, smooth(3.25, 5.65, pc));
      }
      return baseY + 0.02;
    };
    drapedPolygon(terraMesh, plazaRing, 1.8, plazaY);
    polygonEdgeSkirt(terraMesh, plazaRing, 1.8, plazaY, 0.45);
    drapedPolygon(terraMesh, courtyardRing, 1.8, (x, z) => x3Y(x, z) + 0.02, [parterreCorners]);
    polygonEdgeSkirt(terraMesh, courtyardRing, 1.8, (x, z) => x3Y(x, z) + 0.02, 0.45);

    // Low whitewashed kerbs enclosing the two curved fan-palm beds at the south car-park edge.
    const westBedPts: P2[] = [
      [-59.2, 32.0],
      [-57.5, 31.3],
      [-55.3, 32.8],
      [-53.6, 35.0],
      [-54.4, 36.6],
      [-56.8, 35.5],
      [-58.8, 33.8],
    ];
    buildKerb(plasterMesh, westBedPts, 0.20, 0.24, 0.12, x3Y, true, 0.7);
    drapedPolygon(soilMesh, insetPolygon(westBedPts, 0.08), 1.0, (x, z) => x3Y(x, z) + 0.18);

    const eastBedPts: P2[] = [
      [-51.4, 34.4],
      [-49.5, 32.2],
      [-46.8, 30.6],
      [-45.0, 31.5],
      [-46.2, 33.4],
      [-48.6, 34.8],
      [-50.8, 35.6],
    ];
    buildKerb(plasterMesh, eastBedPts, 0.20, 0.24, 0.12, x3Y, true, 0.7);
    drapedPolygon(soilMesh, insetPolygon(eastBedPts, 0.08), 1.0, (x, z) => x3Y(x, z) + 0.18);

    // Formal rectangular parterre: low whitewashed kerb + warm gravel floor.
    buildKerb(
      plasterMesh,
      parterreCorners,
      formalGarden.parterre.kerb.width,
      formalGarden.parterre.kerb.height,
      0.14,
      x3Y,
      true,
      0.9,
    );
    drapedPolygon(
      gravelMesh,
      insetPolygon(parterreCorners, formalGarden.parterre.kerb.width * 0.45),
      1.5,
      (x, z) => x3Y(x, z) + 0.04,
    );

    // Tiered circular stone fountain at (-36.8, 37.5), outer rim r = 1.55 m, h = 0.45 m, upper basin h = 1.35 m.
    {
      const { centre, outerRadius, rimHeight, tierHeight } = formalGarden.parterre.fountain;
      const [fx, fz] = centre as P2;
      const fy = x3Y(fx, fz) + 0.04;
      const innerR = outerRadius - 0.20;

      // Outer basin rim profile (bottom -> outer wall -> coping lip -> inner wall -> submerged floor).
      const basinProfile: P2[] = [
        [outerRadius + 0.04, -0.10],
        [outerRadius, rimHeight - 0.06],
        [outerRadius + 0.05, rimHeight - 0.05],
        [outerRadius + 0.05, rimHeight],
        [innerR - 0.02, rimHeight],
        [innerR - 0.02, rimHeight - 0.06],
        [innerR, rimHeight - 0.06],
        [innerR, 0.08],
      ];
      revolveProfile(stoneMesh, fx, fy, fz, basinProfile, 32);

      // Basin water surface disc.
      flatDisc(waterMesh, fx, fy + rimHeight - 0.08, fz, innerR - 0.01, 32);

      // Central stone pedestal & upper tiered bowls up to tierHeight = 1.35 m.
      const pedProfile: P2[] = [
        [0.34, 0.08],
        [0.32, 0.24],
        [0.22, 0.34],
        [0.18, 0.72],
        [0.28, 0.80],
        [0.62, 0.88],
        [0.66, 0.94],
        [0.58, 0.95],
        [0.16, 0.88],
        [0.13, 1.16],
        [0.32, 1.24],
        [0.34, 1.28],
        [0.12, 1.25],
        [0.06, tierHeight],
        [0.0, tierHeight],
      ];
      revolveProfile(stoneMesh, fx, fy, fz, pedProfile, 24);
      flatDisc(waterMesh, fx, fy + 0.92, fz, 0.56, 24);
    }
  }

  // =========================================================================
  // 5. Calle Pintor Picasso Service Road, Forecourt & Beach Lane
  // =========================================================================
  {
    const asphaltMesh = batch(mats.asphalt);
    const concMesh = batch(mats.concrete);
    const laneConcMesh = batch(mats.laneConcrete);
    const stoneMesh = batch(mats.base.junctionStone);
    const ironMesh = batch(mats.base.ironBlack);
    const grateMesh = batch(mats.castIronGrate);
    const terraMesh = batch(mats.base.terracotta);

    // Subdivided 6.4 m wide asphalt carriageway along BOLIVIA_PTS + PICASSO_ROAD_PTS to (3.5, 70.0).
    const roadPts: P2[] = [BOLIVIA_PTS[0], ...PICASSO_ROAD_PTS];
    drapedRibbon(asphaltMesh, roadPts, 3.2, 3.2, 1.5, 4, x3Y, 0.45);

    // Hotel side asphalt apron (e = 3..12 m along s = 0..24) + surveyed hotel apron & forecourt polygons.
    drapedStrip(
      asphaltMesh,
      WALL_FRAME,
      0,
      24,
      -12,
      -3,
      2.0,
      2.25,
      (x, z) => x3Y(x, z) - 0.005,
      (_s, _c, x, z) => [x, z],
    );
    const hotelApron = groundPlanOutline("picasso-hotel-apron");
    drapedPolygon(asphaltMesh, hotelApron, 2.0, (x, z) => x3Y(x, z) - 0.004);
    polygonEdgeSkirt(asphaltMesh, hotelApron, 2.0, (x, z) => x3Y(x, z) - 0.004, 0.45);

    const forecourt = groundPlanOutline("picasso-beach-road-forecourt");
    drapedPolygon(asphaltMesh, forecourt, 2.0, (x, z) => x3Y(x, z) - 0.004);
    polygonEdgeSkirt(asphaltMesh, forecourt, 2.0, (x, z) => x3Y(x, z) - 0.004, 0.45);

    // Widened west forecourt asphalt apron tucked cleanly up to the tower and 90 MILES stepped wall foot (IMG_3118),
    // capping elevation against the adjacent road datum so DEM spikes behind the wall never poke through in X3J.
    {
      const westForecourtApron: P2[] = [
        [-18.0, 47.0],
        [-13.8, 57.5],
        [-8.0, 64.4],
        [-4.7, 68.8],
        [-0.7, 72.5],
        [2.0, 73.2],
        [3.6, 70.6],
        [-2.5, 66.8],
        [-8.0, 60.5],
        [-14.5, 47.8],
      ];
      const forecourtApronY = (x: number, z: number): number => {
        const [ss] = serviceLocal(x, z);
        const [rx, rz] = servicePt(clamp(ss, 24, 68), 7.2);
        return Math.min(x3Y(x, z), x3Y(rx, rz) + 0.08) - 0.007;
      };
      drapedPolygon(asphaltMesh, westForecourtApron, 1.5, forecourtApronY);
      polygonEdgeSkirt(asphaltMesh, westForecourtApron, 1.5, forecourtApronY, 0.55);
    }

    // Raised west concrete footway (+0.12 m above road with closed stone kerb face) from bin store (s = 0)
    // extended smoothly past the utility row and 3-slit tower (s = 24.2..49.05) to the 90 MILES wall foot (IMG_3105, 3118).
    const servicePav = groundPlanOutline("picasso-service-pavement");
    drapedPolygon(concMesh, servicePav, 1.2, (x, z) => x3Y(x, z) + 0.12);
    polygonEdgeSkirt(concMesh, servicePav, 1.2, (x, z) => x3Y(x, z) + 0.12, 0.48);
    // Stone kerb along the road-facing edge (points 12 -> 13 -> 14 -> 0 in ground_plan_picasso.json).
    const serviceKerbPts: P2[] = [servicePav[0], servicePav[14], servicePav[13], servicePav[12]];
    buildKerb(stoneMesh, serviceKerbPts, 0.14, 0.125, 0.45, x3Y, false, 0.8);
    {
      // Smooth kerbed concrete footway continuation from s = 24.2 past the 3-slit tower (s = 36.3) to 90 MILES corner (s = 49.05).
      // Transverse elevation is taken from the smooth road-side kerb line so DEM mounds under the tower never bulge through.
      const fwKnots: [number, number, number, number][] = [
        [24.2, 3.60, -1.70, 0.12],
        [27.5, 3.85, -1.80, 0.085],
        [33.0, 3.95, -1.20, 0.08],
        [36.3, 4.00, -0.50, 0.08],
        [42.5, 3.85, 0.80, 0.08],
        [46.1, 3.80, 1.60, 0.08],
        [49.05, 4.30, 2.50, 0.07],
      ];
      const extKerbPts: P2[] = [];
      for (let i = 0; i + 1 < fwKnots.length; i++) {
        const [sA, eKA, eBA, lA] = fwKnots[i];
        const [sB, eKB, eBB, lB] = fwKnots[i + 1];
        const segs = Math.max(2, Math.ceil((sB - sA) / 1.4));
        for (let k = 0; k < segs; k++) {
          const t0 = k / segs;
          const t1 = (k + 1) / segs;
          const s0 = lerp(sA, sB, t0);
          const s1 = lerp(sA, sB, t1);
          const ek0 = lerp(eKA, eKB, t0);
          const ek1 = lerp(eKA, eKB, t1);
          const eb0 = lerp(eBA, eBB, t0);
          const eb1 = lerp(eBA, eBB, t1);
          const y0 = x3Y(...servicePt(s0, ek0)) + lerp(lA, lB, t0);
          const y1 = x3Y(...servicePt(s1, ek1)) + lerp(lA, lB, t1);
          const [kx0, kz0] = servicePt(s0, ek0);
          const [kx1, kz1] = servicePt(s1, ek1);
          const [bx0, bz0] = servicePt(s0, eb0);
          const [bx1, bz1] = servicePt(s1, eb1);
          if (i === 0 && k === 0) extKerbPts.push([kx0, kz0]);
          extKerbPts.push([kx1, kz1]);
          upSlab(
            concMesh,
            [
              [bx0, y0, bz0],
              [kx0, y0, kz0],
              [kx1, y1, kz1],
              [bx1, y1, bz1],
            ],
            0.52,
          );
        }
      }
      buildKerb(stoneMesh, extKerbPts, 0.14, 0.09, 0.48, x3Y, false, 0.8);

      // Narrow kerbed concrete apron along the 90 MILES stepped perimeter wall connecting to the beach-lane west footway (IMG_3118).
      const wallFootPts: P2[] = [
        [-7.33, 64.06],
        [-4.2, 68.4],
        [-0.2, 72.1],
        [1.36, 72.03],
      ];
      const wallKerbPts: P2[] = [];
      for (let i = 0; i + 1 < wallFootPts.length; i++) {
        const a = wallFootPts[i];
        const b = wallFootPts[i + 1];
        const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
        if (len < 0.05) continue;
        const wf = frameFrom(a, [b[0] - a[0], b[1] - a[1]]);
        // In wf (SE along wall), -across points NE out into the forecourt; +across tucks SW under the wall.
        const segs = Math.max(2, Math.ceil(len / 1.4));
        for (let k = 0; k < segs; k++) {
          const s0 = lerp(0, len, k / segs);
          const s1 = lerp(0, len, (k + 1) / segs);
          const [kx0, kz0] = toWorld(wf, s0, -0.78);
          const [kx1, kz1] = toWorld(wf, s1, -0.78);
          const [bx0, bz0] = toWorld(wf, s0, 0.30);
          const [bx1, bz1] = toWorld(wf, s1, 0.30);
          const y0 = x3Y(kx0, kz0) + 0.06;
          const y1 = x3Y(kx1, kz1) + 0.06;
          if (k === 0) wallKerbPts.push([kx0, kz0]);
          wallKerbPts.push([kx1, kz1]);
          upSlab(
            concMesh,
            [
              [bx0, y0, bz0],
              [kx0, y0, kz0],
              [kx1, y1, kz1],
              [bx1, y1, bz1],
            ],
            0.52,
          );
        }
      }
      buildKerb(stoneMesh, wallKerbPts, 0.14, 0.07, 0.48, x3Y, false, 0.8);
    }

    // Sloped concrete ramp down from the bin store green sliding door (IMG_3124).
    {
      const ramp = serviceFrontage.binStoreDetails.street.ramp;
      const e0 = 0.13;
      const e1 = e0 + ramp.width;
      const rampSegs = 4;
      const sPt = (s: number, e: number, dy: number): V3 => {
        const [x, z] = servicePt(s, e);
        return [x, x3Y(x, z) + dy, z];
      };
      // Sloped approach s = -2.2 .. 0.0 rising from road level (+0.01) to sill (+0.22).
      for (let k = 0; k < rampSegs; k++) {
        const sa = lerp(ramp.to, ramp.from, k / rampSegs);
        const sb = lerp(ramp.to, ramp.from, (k + 1) / rampSegs);
        const dya = lerp(0.01, ramp.rise, k / rampSegs);
        const dyb = lerp(0.01, ramp.rise, (k + 1) / rampSegs);
        upSlab(
          concMesh,
          [sPt(sa, e1, dya), sPt(sa, e0, dya), sPt(sb, e0, dyb), sPt(sb, e1, dyb)],
          0.14,
        );
      }
      // Sill landing across the 1.5 m green sliding door (s = 0.0 .. 1.55).
      upSlab(
        concMesh,
        [sPt(0.0, e1, ramp.rise), sPt(0.0, e0, ramp.rise), sPt(1.55, e0, ramp.rise), sPt(1.55, e1, ramp.rise)],
        0.14,
      );
    }

    // Beach lane underlay (fills wider north lane margins under the 3.4 m carriageway, below forecourt -0.004 m).
    const beachLaneConc = groundPlanOutline("picasso-beach-lane-concrete");
    drapedPolygon(concMesh, beachLaneConc, 1.6, (x, z) => x3Y(x, z) - 0.008);
    polygonEdgeSkirt(concMesh, beachLaneConc, 1.6, (x, z) => x3Y(x, z) - 0.008, 0.45);

    // Beach lane 3.4 m carriageway (mats.laneConcrete) starting cleanly at s = 0.0 lifted +0.004 m over forecourt asphalt,
    // with UVs [s, east] so central utility trench runs dead-centre (in BEACH_LANE_FRAME: across = -east, so east = -c).
    drapedStrip(
      laneConcMesh,
      BEACH_LANE_FRAME,
      0.0,
      BEACH_LANE_LENGTH,
      -1.7,
      1.7,
      1.0,
      0.85,
      (x, z) => x3Y(x, z) + 0.004,
      (s, c) => [s, -c],
    );

    // 1.3 m raised kerbed west concrete footway along beach lane (east = -2.95..-1.65, +0.12 m kerb, IMG_2613, 3067).
    {
      const fwEnd = BEACH_LANE_LENGTH - 0.55;
      const fwSteps = Math.ceil(fwEnd / 1.0);
      const bV = (s: number, east: number, dy: number): V3 => {
        const [x, z] = beachPt(s, east);
        return [x, x3Y(x, z) + dy, z];
      };
      for (let i = 0; i < fwSteps; i++) {
        const s0 = lerp(0, fwEnd, i / fwSteps);
        const s1 = lerp(0, fwEnd, (i + 1) / fwSteps);
        upSlab(
          concMesh,
          [bV(s0, -1.65, 0.12), bV(s0, -2.95, 0.12), bV(s1, -2.95, 0.12), bV(s1, -1.65, 0.12)],
          0.48,
        );
      }
      // Stone kerb face along the road-facing east edge of the beach-lane footway.
      buildKerb(stoneMesh, [beachPt(0, -1.65), beachPt(fwEnd, -1.65)], 0.14, 0.125, 0.45, x3Y, false, 1.0);
    }

    // Two transverse slotted cast-iron drainage channels (mats.castIronGrate): mid-lane (s = 16 m) & Paseo mouth (IMG_2613).
    const buildDrainGrate = (sCenter: number, eCenter: number, lengthAcross: number, widthAlong: number) => {
      const halfL = lengthAcross * 0.5;
      const halfW = widthAlong * 0.5;
      const e0 = eCenter - halfL;
      const e1 = eCenter + halfL;
      const s0 = sCenter - halfW;
      const s1 = sCenter + halfW;
      // Every part lies on the plane through the grate's corners. Following the road's dips instead sinks the
      // slotted panels under the flat iron tray.
      const yAt = (s: number, e: number) => x3Y(...(beachPt(s, e) as P2));
      const [y00, y01, y10, y11] = [yAt(s0, e0), yAt(s0, e1), yAt(s1, e0), yAt(s1, e1)];
      const gV = (s: number, e: number, dy: number): V3 => {
        const [x, z] = beachPt(s, e);
        const u = (e - e0) / (e1 - e0);
        return [x, lerp(lerp(y00, y01, u), lerp(y10, y11, u), (s - s0) / (s1 - s0)) + dy, z];
      };
      const fw = 0.035;
      const panels = Math.max(4, Math.round(lengthAcross / 0.5));
      // Perimeter cast-iron frame rails & recessed dark channel trough sealing beneath the slotted panels.
      upSlab(ironMesh, [gV(s0, e1, 0.008), gV(s0, e0, 0.008), gV(s1, e0, 0.008), gV(s1, e1, 0.008)], 0.045);
      upSlab(ironMesh, [gV(s0, e1, 0.015), gV(s0, e0, 0.015), gV(s0 + fw, e0, 0.015), gV(s0 + fw, e1, 0.015)], 0.04);
      upSlab(ironMesh, [gV(s1 - fw, e1, 0.015), gV(s1 - fw, e0, 0.015), gV(s1, e0, 0.015), gV(s1, e1, 0.015)], 0.04);
      upSlab(ironMesh, [gV(s0, e0 + fw, 0.015), gV(s0, e0, 0.015), gV(s1, e0, 0.015), gV(s1, e0 + fw, 0.015)], 0.04);
      upSlab(ironMesh, [gV(s0, e1, 0.015), gV(s0, e1 - fw, 0.015), gV(s1, e1 - fw, 0.015), gV(s1, e1, 0.015)], 0.04);
      // Slotted cast-iron drainage panels (0.5 m square panels via mats.castIronGrate uv * vec2(2.0, 2.0)).
      const ge0 = e0 + fw;
      const ge1 = e1 - fw;
      const gs0 = s0 + fw;
      const gs1 = s1 - fw;
      for (let i = 0; i < panels; i++) {
        const ea = lerp(ge0, ge1, i / panels);
        const eb = lerp(ge0, ge1, (i + 1) / panels);
        const ua = (i / panels) * lengthAcross;
        const ub = ((i + 1) / panels) * lengthAcross;
        upQuadUV(
          grateMesh,
          gV(gs0, ea, 0.016),
          gV(gs0, eb, 0.016),
          gV(gs1, eb, 0.016),
          gV(gs1, ea, 0.016),
          [ua, 0.0],
          [ub, 0.0],
          [ub, 0.5],
          [ua, 0.5],
        );
      }
    };

    // Mid-lane grate at s = 16 m.
    buildDrainGrate(16.0, 0.0, 3.3, 0.38);

    // Paseo mouth grate at (27.15, 95.75), 4.0 x 0.45 m (IMG_2613, 3067).
    {
      const [gx, gz] = beachLane.mouth.grate.centre as P2;
      const [gs, gc] = toLocal(BEACH_LANE_FRAME, gx, gz);
      buildDrainGrate(gs, -gc, beachLane.mouth.grate.length, beachLane.mouth.grate.width);
    }

    // Pinkish-red terracotta Paseo join apron: trimmed cleanly south of the mouth grate with a -0.020 m recessed
    // under-lip (strictly below lane concrete & beachLaneConc) so zero orange sliver pokes through in X3K (IMG_2613).
    drapedStrip(
      terraMesh,
      BEACH_LANE_FRAME,
      34.95,
      BEACH_LANE_LENGTH,
      -5.5,
      6.5,
      0.55,
      0.85,
      (x, z) => x3Y(x, z) - 0.020,
      (_s, _c, x, z) => [x, z],
    );
    drapedStrip(
      terraMesh,
      BEACH_LANE_FRAME,
      BEACH_LANE_LENGTH,
      40.0,
      -5.5,
      6.5,
      0.85,
      0.85,
      (x, z) => x3Y(x, z) + 0.003,
      (_s, _c, x, z) => [x, z],
    );
    polygonEdgeSkirt(
      terraMesh,
      [beachPt(34.95, 5.5), beachPt(34.95, -6.5), beachPt(40.0, -6.5), beachPt(40.0, 5.5)],
      1.5,
      (x, z) => x3Y(x, z) - 0.020,
      0.45,
    );
  }

  // =========================================================================
  // 6. Clipped terrain skirt (DEM-aligned 2.0 m grid, -0.35 m under paved zones,
  //    exact E1/ground.ts z0 = -35 alignment + NW X3C backdrop + south B0 rim)
  // =========================================================================
  {
    const base = batch(terrain);
    const roadPts: P2[] = [BOLIVIA_PTS[0], ...PICASSO_ROAD_PTS];
    const cervLine: P2[] = [cervantesPt(123, 0), cervantesPt(140.5, 0)];
    const servicePav = groundPlanOutline("picasso-service-pavement");
    const pavedPolys: P2[][] = [
      MAIN_PARKING_RING,
      NORTH_ENTRANCE_RING,
      SOUTH_PLAZA_RING,
      groundPlanOutline("picasso-formal-garden-courtyard"),
      servicePav,
      groundPlanOutline("picasso-hotel-apron"),
      groundPlanOutline("picasso-beach-road-forecourt"),
      groundPlanOutline("picasso-beach-lane-concrete"),
      groundPlanOutline("picasso-west-lawn-strip"),
      groundPlanOutline("picasso-west-brick-path"),
    ];

    // Drop skirt to x3Y - 0.35 everywhere inside or within 4 m of ANY road, car park, forecourt, beach lane,
    // footway or plaza; strictly -0.45 m (and capped to road datum) across the X3I west service frontage and
    // X3J west forecourt so DEM spikes behind the tower / 90 MILES wall never poke through; blend smoothly
    // over 4..8 m to -0.12 on the NW X3C backdrop and -0.10 on outer unpaved verges.
    const skirtY = (x: number, z: number): number => {
      let dPaved = Math.min(
        Math.max(0, distToPolyline(x, z, roadPts) - 3.2),
        Math.max(0, distToPolyline(x, z, PICASSO_ACCESS_PTS) - 1.0),
        Math.max(0, distToPolyline(x, z, PICASSO_BEACH_PTS) - 3.0),
        Math.max(0, distToPolyline(x, z, cervLine) - 2.2),
      );
      if (dPaved > 0) {
        for (const poly of pavedPolys) {
          dPaved = Math.min(dPaved, distToPolyBorder(x, z, poly));
          if (dPaved === 0) break;
        }
      }
      const nwBlend = smooth(-112, -118, x) * smooth(-32, -38, z);
      const outerDrop = lerp(0.10, 0.12, nwBlend);
      let drop = dPaved <= 4.0 ? 0.35 : lerp(0.35, outerDrop, smooth(4.0, 8.0, dPaved));
      let baseY = x3Y(x, z);

      // Strictly -0.45 m drop across X3J west forecourt (x in [-15..12], z in [45..78])
      // and X3I west/right service frontage under the 3-slit tower (serviceLocal s in [20..78], e in [-4..8]).
      const [ss, se] = serviceLocal(x, z);
      const inX3JWest = x >= -15 && x <= 12 && z >= 45 && z <= 78;
      const inX3IWest = ss >= 20 && ss <= 78 && se >= -4 && se <= 8;
      if (inX3JWest || inX3IWest) {
        drop = Math.max(drop, 0.45);
        if (inX3IWest || se <= 9.5) {
          const [rx, rz] = servicePt(clamp(ss, 20, 74), 7.5);
          baseY = Math.min(baseY, x3Y(rx, rz));
        }
      }

      let y = baseY - drop;
      // Keep south Paseo edge strictly below -2.0 m (and below -2.65 m at the beach-lane mouth) so the sea vista stays clear.
      if (z >= 100 && x >= 10) {
        y = Math.min(y, -2.65);
      } else if (z >= 102.5 && x >= -60) {
        y = Math.min(y, -2.05);
      }
      return y;
    };

    const p123N = cervantesPt(123, -6);
    const p123S = cervantesPt(123, 3);
    // Exact B0 groundBounds.x1 along z = X3_BOUNDS.z1 (matches sections.ts extent(E1, 6 + 12) = -70.9643).
    const b0SouthX1 = Math.max(-75, cervantesPt(123, 0)[0] + 18);

    // Clipped polygon matching E1/ground.ts's exact notched Shape contour ([-118, -35], p123N, p123S, [-84, 34], [-84, 103]),
    // extended around the NW north-entrance (x = -145..-115, z = -95..-35) so X3C has no pale-blue void behind the plinth.
    // Cut `servicePav` as a hole so no skirt triangle can ever bridge the 1.35 m utility-row retaining step into X3H's footway.
    const skirtRing: P2[] = [
      p123N,
      [-118, -35],
      [-145, -35],
      [-145, -95],
      [-115, -95],
      [-115, X3_BOUNDS.z0],
      [X3_BOUNDS.x1, X3_BOUNDS.z0],
      [X3_BOUNDS.x1, X3_BOUNDS.z1],
      [-84, X3_BOUNDS.z1],
      [-84, 34],
      p123S,
    ];
    drapedPolygon(base, skirtRing, 2.0, skirtY, [servicePav]);

    // Helper: vertical closing curtain along a boundary polyline connecting `skirtY` to adjacent surface `adjY`.
    // Outward normal `(-dz, +dx)` points from X3 toward B0/E1; splits cleanly at any height crossing so
    // the visible cliff always faces the viewer and never pokes above either surface.
    const emitClosingRim = (
      pts: P2[],
      step: number,
      adjY: (x: number, z: number) => number,
    ): void => {
      const sampled = samplePolyline(pts, step, false);
      const emitPiece = (
        a: P2,
        b: P2,
        sa: number,
        sb: number,
        ya: number,
        yb: number,
        ta: number,
        tb: number,
        outN: V3,
      ) => {
        const hiA = Math.max(ya, ta);
        const hiB = Math.max(yb, tb);
        const loA = Math.min(ya, ta) - 0.04;
        const loB = Math.min(yb, tb) - 0.04;
        const skirtHigher = ya + yb >= ta + tb;
        const desiredN: V3 = skirtHigher ? outN : [-outN[0], 0, -outN[2]];
        facedQuadUV(
          base,
          [a[0], loA, a[1]],
          [b[0], loB, b[1]],
          [b[0], hiB, b[1]],
          [a[0], hiA, a[1]],
          [sa, loA],
          [sb, loB],
          [sb, hiB],
          [sa, hiA],
          desiredN,
        );
      };
      for (let i = 0; i + 1 < sampled.length; i++) {
        const a = sampled[i].p;
        const b = sampled[i + 1].p;
        const sa = sampled[i].s;
        const sb = sampled[i + 1].s;
        const dx = b[0] - a[0];
        const dz = b[1] - a[1];
        const len = Math.hypot(dx, dz);
        if (len < 1e-5) continue;
        const outN: V3 = [-dz / len, 0, dx / len];
        const ya = skirtY(a[0], a[1]);
        const yb = skirtY(b[0], b[1]);
        const ta = adjY(a[0], a[1]);
        const tb = adjY(b[0], b[1]);
        const da = ya - ta;
        const db = yb - tb;
        if (da * db < -1e-6) {
          const u = -da / (db - da);
          const mid: P2 = [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
          const sm = lerp(sa, sb, u);
          const ym = lerp(ya, yb, u);
          emitPiece(a, mid, sa, sm, ya, ym, ta, ym, outN);
          emitPiece(mid, b, sm, sb, ym, yb, ym, tb, outN);
        } else {
          emitPiece(a, b, sa, sb, ya, yb, ta, tb, outN);
        }
      }
    };

    // Vertical closing rim skirts where X3 meets B0's y = 0 ground plane (NW z0 = -35 edge, west notch, and south z1 = 103 strip).
    emitClosingRim([[-145, -35], [-118, -35], p123N], 1.0, () => 0);
    emitClosingRim([p123S, [-84, 34], [-84, X3_BOUNDS.z1], [b0SouthX1, X3_BOUNDS.z1]], 1.0, () => 0);

    // Flush vertical seam edge at Cervantes s = 123 (o = -6..3) matching E1's terrain base profile.
    const e1LowerBase = -0.27 - 0.014;
    const e1SeamOffsets = [-6, -5, -4, -3, -2, -1, 0, 1, 2, 3];
    const e1SeamPts: P2[] = e1SeamOffsets.map((o) => cervantesPt(123, o));
    const e1BaseY = (o: number): number => {
      if (o <= -5) return lerp(0, e1LowerBase, clamp(o + 6, 0, 1));
      if (o >= 2) return lerp(e1LowerBase, 0, clamp(o - 2, 0, 1));
      return e1LowerBase;
    };
    for (let i = 0; i + 1 < e1SeamOffsets.length; i++) {
      const o0 = e1SeamOffsets[i];
      const o1 = e1SeamOffsets[i + 1];
      const a = e1SeamPts[i];
      const b = e1SeamPts[i + 1];
      const dx = b[0] - a[0];
      const dz = b[1] - a[1];
      const len = Math.hypot(dx, dz);
      if (len < 1e-5) continue;
      const outN: V3 = [-dz / len, 0, dx / len]; // points -along (west toward E1)
      const ya = skirtY(a[0], a[1]);
      const yb = skirtY(b[0], b[1]);
      const ta = e1BaseY(o0);
      const tb = e1BaseY(o1);
      const da = ya - ta;
      const db = yb - tb;
      const pushSeam = (p0: P2, p1: P2, u0: number, u1: number, y0: number, y1: number, t0: number, t1: number) => {
        const hi0 = Math.max(y0, t0);
        const hi1 = Math.max(y1, t1);
        const lo0 = Math.min(y0, t0) - 0.04;
        const lo1 = Math.min(y1, t1) - 0.04;
        const desiredN: V3 = y0 + y1 >= t0 + t1 ? outN : [-outN[0], 0, -outN[2]];
        facedQuadUV(
          base,
          [p0[0], lo0, p0[1]],
          [p1[0], lo1, p1[1]],
          [p1[0], hi1, p1[1]],
          [p0[0], hi0, p0[1]],
          [u0, lo0],
          [u1, lo1],
          [u1, hi1],
          [u0, hi0],
          desiredN,
        );
      };
      if (da * db < -1e-6) {
        const u = -da / (db - da);
        const mid: P2 = [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
        const om = lerp(o0, o1, u);
        const ym = lerp(ya, yb, u);
        pushSeam(a, mid, o0, om, ya, ym, ta, ym);
        pushSeam(mid, b, om, o1, ym, yb, ym, tb);
      } else {
        pushSeam(a, b, o0, o1, ya, yb, ta, tb);
      }
    }
  }

  // =========================================================================
  // 7. Sparkling Mediterranean Sea Horizon Backdrop (IMG_3105, X3I)
  // =========================================================================
  {
    const seaMesh = batch(mats.sea);
    const x0 = -120;
    const x1 = 220;
    const z0 = 106;
    const z1 = 330;
    const y0 = -2.6;
    const y1 = 1.2;
    const nx = 12;
    const nz = 8;
    for (let ix = 0; ix < nx; ix++) {
      const xa = lerp(x0, x1, ix / nx);
      const xb = lerp(x0, x1, (ix + 1) / nx);
      for (let iz = 0; iz < nz; iz++) {
        const za = lerp(z0, z1, iz / nz);
        const zb = lerp(z0, z1, (iz + 1) / nz);
        const ya = lerp(y0, y1, iz / nz);
        const yb = lerp(y0, y1, (iz + 1) / nz);
        upQuadUV(
          seaMesh,
          [xa, ya, za],
          [xb, ya, za],
          [xb, yb, zb],
          [xa, yb, zb],
          [xa, za],
          [xb, za],
          [xb, zb],
          [xa, zb],
        );
      }
    }
  }
}
