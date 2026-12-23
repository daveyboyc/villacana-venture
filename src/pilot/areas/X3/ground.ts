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
  frameFrom,
  lerp,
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
  PICASSO_ROAD_PTS,
  SOUTH_PLAZA_RING,
  WALL_FRAME,
  WEST_LAWN_FRAME,
  X3_BOUNDS,
  beachPt,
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
    const plasterMesh = batch(mats.plaster);

    const cervHalfW = (s: number): number =>
      s <= 134 ? 0.95 : lerp(0.95, 1.95, smooth(134, 140.5, s));

    const cervV = (s: number, o: number, dy = 0): V3 => {
      const [x, z] = cervantesPt(s, o);
      return [x, x3Y(x, z) + dy, z];
    };

    // Subdivided octagon-and-dot terracotta paving matching E1 (-0.95..+0.95) and widening at T-junction.
    const sStart = 123.0;
    const sEnd = 140.5;
    const nSeg = 35;
    for (let i = 0; i < nSeg; i++) {
      const s0 = lerp(sStart, sEnd, i / nSeg);
      const s1 = lerp(sStart, sEnd, (i + 1) / nSeg);
      const w0 = cervHalfW(s0);
      const w1 = cervHalfW(s1);
      // Left half (-w..0) and right half (0..+w) so centreline follows x3Y cleanly.
      upQuad(tileMesh, cervV(s0, -w0), cervV(s0, 0), cervV(s1, 0), cervV(s1, -w1));
      upQuad(tileMesh, cervV(s0, 0), cervV(s0, w0), cervV(s1, w1), cervV(s1, 0));
      // Closed side skirts under the paving edges.
      const l0 = cervV(s0, -w0);
      const l1 = cervV(s1, -w1);
      const r0 = cervV(s0, w0);
      const r1 = cervV(s1, w1);
      tileMesh.quad([l1[0], l1[1] - 0.16, l1[2]], [l0[0], l0[1] - 0.16, l0[2]], l0, l1);
      tileMesh.quad([r0[0], r0[1] - 0.16, r0[2]], [r1[0], r1[1] - 0.16, r1[2]], r1, r0);
    }

    // Transverse cobbled/aggregate pebble bands at s = 132.5 and s = 135.5 (IMG_3202).
    for (const bs of [132.5, 135.5]) {
      const hw = cervHalfW(bs);
      upSlab(
        stoneMesh,
        [
          cervV(bs - 0.12, -hw, 0.006),
          cervV(bs - 0.12, hw, 0.006),
          cervV(bs + 0.12, hw, 0.006),
          cervV(bs + 0.12, -hw, 0.006),
        ],
        0.04,
      );
    }

    // Three flush rectangular inspection hatches (iron frame + concrete lid, IMG_3202).
    const hatches: { s: number; o: number; ls: number; lo: number }[] = [
      { s: 126.8, o: 0.32, ls: 0.44, lo: 0.36 },
      { s: 130.6, o: -0.28, ls: 0.48, lo: 0.38 },
      { s: 133.6, o: 0.22, ls: 0.44, lo: 0.36 },
    ];
    for (const h of hatches) {
      const hs = h.ls * 0.5;
      const ho = h.lo * 0.5;
      upSlab(
        ironMesh,
        [
          cervV(h.s - hs, h.o - ho, 0.008),
          cervV(h.s - hs, h.o + ho, 0.008),
          cervV(h.s + hs, h.o + ho, 0.008),
          cervV(h.s + hs, h.o - ho, 0.008),
        ],
        0.03,
      );
      const is = hs - 0.035;
      const io = ho - 0.035;
      upSlab(
        concMesh,
        [
          cervV(h.s - is, h.o - io, 0.011),
          cervV(h.s - is, h.o + io, 0.011),
          cervV(h.s + is, h.o + io, 0.011),
          cervV(h.s + is, h.o - io, 0.011),
        ],
        0.025,
      );
    }

    // Raised north & south lawn verges with whitewashed low kerbs framing the Cervantes mouth (IMG_3202, IMG_2444).
    const vergeS0 = 123.0;
    const vergeS1 = 134.2;
    const vSteps = 14;
    for (const side of [-1, 1] as const) {
      for (let i = 0; i < vSteps; i++) {
        const s0 = lerp(vergeS0, vergeS1, i / vSteps);
        const s1 = lerp(vergeS0, vergeS1, (i + 1) / vSteps);
        const inner = side * 1.09;
        const outer = side * 3.6;
        upQuad(lawnMesh, cervV(s0, inner, 0.07), cervV(s0, outer, 0.07), cervV(s1, outer, 0.07), cervV(s1, inner, 0.07));
      }
      // Whitewashed low kerb along the lane edge and returning along the Calle de Picasso face.
      const kerbPts: P2[] = [];
      for (let i = 0; i <= vSteps; i++) {
        kerbPts.push(cervantesPt(lerp(vergeS0, vergeS1, i / vSteps), side * 1.02));
      }
      kerbPts.push(cervantesPt(vergeS1, side * 3.55));
      buildKerb(plasterMesh, kerbPts, 0.14, 0.11, 0.14, x3Y, false, 0.8);

      // Flanking kerb cheeks east of Calle de Picasso framing the car-park opening.
      const cheekPts: P2[] = [];
      for (let i = 0; i <= 4; i++) {
        const s = lerp(136.8, 139.9, i / 4);
        cheekPts.push(cervantesPt(s, side * (cervHalfW(s) + 0.07)));
      }
      buildKerb(plasterMesh, cheekPts, 0.16, 0.14, 0.15, x3Y, false, 0.8);
    }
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
      0.15,
      plasterMesh,
    );

    // Two inferred white-riser step + tiled ramp flights from data/picasso_path_steps.json.
    for (const flight of pathSteps.flights) {
      const foot = flight.foot as P2;
      const toward = flight.toward as P2;
      const frame = frameFrom(foot, [toward[0] - foot[0], toward[1] - foot[1]]);
      const [topX, topZ] = toWorld(frame, flight.end, 0);
      const yFoot = x3Y(foot[0], foot[1]);
      const yTop = x3Y(topX, topZ);
      const totalRise = Math.max(0.24, yTop - yFoot);
      const baseY = Math.min(yFoot, yTop) - 0.18;
      const [c0, c1] = flight.across as [number, number];

      const fV = (along: number, across: number, y: number): V3 => {
        const [x, z] = toWorld(frame, along, across);
        return [x, y, z];
      };

      // Step half: white risers, aggregate nosings, tiled treads.
      flight.risers.forEach((rStart, i) => {
        const rEnd = i + 1 < flight.risers.length ? flight.risers[i + 1] : flight.end;
        const treadTop = yFoot + (totalRise * (i + 1)) / flight.risers.length + 0.018;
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

      // Parallel tiled ramp on the other half of the footpath.
      const rampC0 = c1;
      const rampC1 = 0.95;
      const rampSteps = 6;
      const rampY = (along: number) => yFoot + totalRise * clamp(along / flight.end, 0, 1) + 0.016;
      for (let k = 0; k < rampSteps; k++) {
        const a0 = lerp(-0.15, flight.end + 0.15, k / rampSteps);
        const a1 = lerp(-0.15, flight.end + 0.15, (k + 1) / rampSteps);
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
    buildKerb(plasterMesh, northLawnRing, 0.12, 0.06, 0.12, x3Y, true, 1.0);

    const northBrickPath = groundPlanOutline("picasso-west-brick-path");
    drapedPolygon(batch(mats.base.terracotta), northBrickPath, 1.5, (x, z) => x3Y(x, z) + 0.012);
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

    // Subdivided terrain-draped asphalt covering MAIN_PARKING_RING and NORTH_ENTRANCE_RING (~2.5 m grid).
    drapedPolygon(asphaltMesh, MAIN_PARKING_RING, 2.5, (x, z) => x3Y(x, z));
    drapedPolygon(asphaltMesh, NORTH_ENTRANCE_RING, 2.5, (x, z) => x3Y(x, z) - 0.002);

    const stripeY = (x: number, z: number) => x3Y(x, z) + 0.008;
    const stripeW = 0.11;

    // West rows bay dividers: s = 2..74 and 79..97.5, 2.5 m pitch, 4.8 m depth (west = 2.95 down to -1.85).
    for (const [s0, s1] of [
      [2.0, 74.0],
      [79.0, 97.5],
    ] as const) {
      // Back baseline along west = 2.95.
      drapedStrip(stripeMesh, WEST_LAWN_FRAME, s0, s1, 2.95 - stripeW * 0.5, 2.95 + stripeW * 0.5, 1.5, 0.2, stripeY);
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

    // 2 wide blue-and-white disabled bays (Bays 0 & 1): blue centre square + white border + wheelchair emblem.
    for (const [b0, b1] of [
      [0.0, 3.2],
      [3.2, 6.4],
    ] as const) {
      const sc = (b0 + b1) * 0.5;
      const cc = -0.25;
      const halfSq = 0.68;
      drapedStrip(blueMesh, southFrame, sc - halfSq, sc + halfSq, cc - halfSq, cc + halfSq, 0.7, 0.7, stripeY);
      const borderY = (x: number, z: number) => x3Y(x, z) + 0.011;
      const bw = 0.09;
      // Crisp white square border around the blue pad.
      drapedStrip(stripeMesh, southFrame, sc - halfSq - bw, sc + halfSq + bw, cc - halfSq - bw, cc - halfSq, 0.8, 0.1, borderY);
      drapedStrip(stripeMesh, southFrame, sc - halfSq - bw, sc + halfSq + bw, cc + halfSq, cc + halfSq + bw, 0.8, 0.1, borderY);
      drapedStrip(stripeMesh, southFrame, sc - halfSq - bw, sc - halfSq, cc - halfSq, cc + halfSq, 0.1, 0.8, borderY);
      drapedStrip(stripeMesh, southFrame, sc + halfSq, sc + halfSq + bw, cc - halfSq, cc + halfSq, 0.1, 0.8, borderY);
      // Stylized white wheelchair pictogram (backrest, seat, footrest, wheel ring).
      drapedStrip(stripeMesh, southFrame, sc - 0.14, sc - 0.06, cc - 0.34, cc + 0.12, 0.1, 0.3, borderY);
      drapedStrip(stripeMesh, southFrame, sc - 0.14, sc + 0.26, cc + 0.04, cc + 0.12, 0.3, 0.1, borderY);
      drapedStrip(stripeMesh, southFrame, sc + 0.18, sc + 0.26, cc + 0.04, cc + 0.32, 0.1, 0.2, borderY);
      drapedStrip(stripeMesh, southFrame, sc - 0.30, sc + 0.04, cc + 0.22, cc + 0.30, 0.2, 0.1, borderY);
      drapedStrip(stripeMesh, southFrame, sc - 0.30, sc - 0.22, cc - 0.02, cc + 0.30, 0.1, 0.2, borderY);
    }

    // Concrete kerb ramp between the two accessible bays climbing up toward the office plaza (IMG_3097, 3098, 3189).
    {
      const rampPts = (s: number, c: number, dy: number): V3 => {
        const [x, z] = toWorld(southFrame, s, c);
        return [x, x3Y(x, z) + dy, z];
      };
      const rS0 = 2.45;
      const rS1 = 3.95;
      const rC0 = 1.95;
      const rC1 = 3.25;
      const rSegs = 4;
      for (let k = 0; k < rSegs; k++) {
        const ca = lerp(rC0, rC1, k / rSegs);
        const cb = lerp(rC0, rC1, (k + 1) / rSegs);
        const dya = lerp(0.008, 0.18, k / rSegs);
        const dyb = lerp(0.008, 0.18, (k + 1) / rSegs);
        upSlab(
          concMesh,
          [rampPts(rS0, ca, dya), rampPts(rS0, cb, dyb), rampPts(rS1, cb, dyb), rampPts(rS1, ca, dya)],
          0.14,
        );
      }
    }

    // Motorbike bay white lines in front of the bin store (IMG_3099, data/picasso_service_frontage.json).
    {
      const [bf0, bf1] = serviceFrontage.binYard.front as [P2, P2];
      const bfFrame = frameFrom(bf0, [bf1[0] - bf0[0], bf1[1] - bf0[1]]);
      // In bfFrame: along = from south corner toward north corner; across = (-az, ax) = SW (into car park!).
      drapedStrip(stripeMesh, bfFrame, 5.2, 7.3, 2.25, 2.35, 1.0, 0.1, stripeY);
      drapedStrip(stripeMesh, bfFrame, 7.25, 7.35, 1.9, 2.75, 0.1, 0.5, stripeY);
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

    // Two curved/stepped risers with blue-and-white azulejo ceramic tile bands & terracotta treads.
    const [sr0, sr1] = carPark.southRow.points as [P2, P2];
    const southFrame = frameFrom(sr0, [sr1[0] - sr0[0], sr1[1] - sr0[1]]);
    const stepNormal: V3 = [-southFrame.cx, 0, -southFrame.cz]; // NNW facing the car park

    const stepS0 = -1.2;
    const stepS1 = 13.4;
    const stepSegs = 28;
    const curveAt = (s: number): number => {
      // Gentle outward curve across the central entrance span (s = 1.5..8.5).
      const u = clamp((s - 1.5) / 7.0, 0, 1);
      return -0.32 * Math.sin(u * Math.PI);
    };

    for (let i = 0; i < stepSegs; i++) {
      const sa = lerp(stepS0, stepS1, i / stepSegs);
      const sb = lerp(stepS0, stepS1, (i + 1) / stepSegs);
      const ca1 = 2.38 + curveAt(sa);
      const cb1 = 2.38 + curveAt(sb);
      const ca2 = ca1 + 0.44;
      const cb2 = cb1 + 0.44;
      const ca3 = ca2 + 0.48;
      const cb3 = cb2 + 0.48;

      const [x1a, z1a] = toWorld(southFrame, sa, ca1);
      const [x1b, z1b] = toWorld(southFrame, sb, cb1);
      const [x2a, z2a] = toWorld(southFrame, sa, ca2);
      const [x2b, z2b] = toWorld(southFrame, sb, cb2);
      const [x3a, z3a] = toWorld(southFrame, sa, ca3);
      const [x3b, z3b] = toWorld(southFrame, sb, cb3);

      const y0a = x3Y(x1a, z1a);
      const y0b = x3Y(x1b, z1b);
      const y2a = Math.max(y0a + 0.28, x3Y(x3a, z3a) + 0.16);
      const y2b = Math.max(y0b + 0.28, x3Y(x3b, z3b) + 0.16);
      const y1a = (y0a + y2a) * 0.5;
      const y1b = (y0b + y2b) * 0.5;

      // Riser 1 azulejo tile band (uv.y = 0..0.154 -> 1 full row of cobalt-white triangles!).
      facedQuadUV(
        azulejoMesh,
        [x1a, y0a - 0.02, z1a],
        [x1b, y0b - 0.02, z1b],
        [x1b, y1b - 0.025, z1b],
        [x1a, y1a - 0.025, z1a],
        [sa, 0],
        [sb, 0],
        [sb, 0.154],
        [sa, 0.154],
        stepNormal,
      );
      // Tread 1 terracotta slab with 2 cm nosing overhang.
      const [n1a, nz1a] = toWorld(southFrame, sa, ca1 - 0.02);
      const [n1b, nz1b] = toWorld(southFrame, sb, cb1 - 0.02);
      upSlab(
        terraMesh,
        [
          [n1a, y1a, nz1a],
          [x2a, y1a, z2a],
          [x2b, y1b, z2b],
          [n1b, y1b, nz1b],
        ],
        0.032,
      );

      // Riser 2 azulejo tile band.
      facedQuadUV(
        azulejoMesh,
        [x2a, y1a, z2a],
        [x2b, y1b, z2b],
        [x2b, y2b - 0.025, z2b],
        [x2a, y2a - 0.025, z2a],
        [sa, 0],
        [sb, 0],
        [sb, 0.154],
        [sa, 0.154],
        stepNormal,
      );
      // Tread 2 terracotta slab landing cleanly on the office plaza.
      const [n2a, nz2a] = toWorld(southFrame, sa, ca2 - 0.02);
      const [n2b, nz2b] = toWorld(southFrame, sb, cb2 - 0.02);
      upSlab(
        terraMesh,
        [
          [n2a, y2a, nz2a],
          [x3a, y2a, z3a],
          [x3b, y2b, z3b],
          [n2b, y2b, nz2b],
        ],
        0.035,
      );
    }

    // Terracotta office plaza and formal garden courtyard (trimmed behind Step 2 so south bays & azulejo steps stay crisp).
    const parterreCorners = formalGarden.parterre.corners as P2[];
    const courtyardRing = groundPlanOutline("picasso-formal-garden-courtyard");
    const [p0s] = toLocal(southFrame, SOUTH_PLAZA_RING[0][0], SOUTH_PLAZA_RING[0][1]);
    const [p1s] = toLocal(southFrame, SOUTH_PLAZA_RING[1][0], SOUTH_PLAZA_RING[1][1]);
    const plazaRing: P2[] = [
      toWorld(southFrame, p0s, 3.25),
      toWorld(southFrame, p1s, 3.25),
      ...SOUTH_PLAZA_RING.slice(2),
    ];
    const plazaY = (x: number, z: number): number => {
      const [ps, pc] = toLocal(southFrame, x, z);
      const lift =
        ps >= stepS0 - 0.5 && ps <= stepS1 + 0.5
          ? lerp(0.16, 0.02, smooth(3.25, 7.0, pc))
          : 0.02;
      return x3Y(x, z) + lift;
    };
    drapedPolygon(terraMesh, plazaRing, 1.8, plazaY);
    drapedPolygon(terraMesh, courtyardRing, 1.8, (x, z) => x3Y(x, z) + 0.018, [parterreCorners]);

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
    const terraMesh = batch(mats.base.terracotta);

    // Subdivided 6.4 m wide asphalt carriageway along BOLIVIA_PTS + PICASSO_ROAD_PTS to (3.5, 70.0).
    const roadPts: P2[] = [BOLIVIA_PTS[0], ...PICASSO_ROAD_PTS];
    drapedRibbon(asphaltMesh, roadPts, 3.2, 3.2, 1.5, 2, x3Y, 0.15);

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
    drapedPolygon(asphaltMesh, groundPlanOutline("picasso-hotel-apron"), 2.0, (x, z) => x3Y(x, z) - 0.004);
    drapedPolygon(asphaltMesh, groundPlanOutline("picasso-beach-road-forecourt"), 2.0, (x, z) => x3Y(x, z) - 0.004);

    // Raised west concrete footway (+0.12 m above road with closed stone kerb face) from bin store (s = 0) to s = 27.
    const servicePav = groundPlanOutline("picasso-service-pavement");
    drapedPolygon(concMesh, servicePav, 1.2, (x, z) => x3Y(x, z) + 0.12);
    // Stone kerb along the road-facing edge (points 12 -> 13 -> 14 -> 0 in ground_plan_picasso.json).
    const serviceKerbPts: P2[] = [servicePav[0], servicePav[14], servicePav[13], servicePav[12]];
    buildKerb(stoneMesh, serviceKerbPts, 0.14, 0.125, 0.10, x3Y, false, 0.8);
    // Taper extension from s = 24.2 to s = 27.0 so footway meets the forecourt smoothly.
    {
      const footPts = (s: number, e: number, dy: number): V3 => {
        const [x, z] = servicePt(s, e);
        return [x, x3Y(x, z) + dy, z];
      };
      upSlab(
        concMesh,
        [footPts(24.2, -1.5, 0.12), footPts(24.2, 3.6, 0.12), footPts(27.0, 3.8, 0.02), footPts(27.0, -1.2, 0.02)],
        0.14,
      );
      buildKerb(stoneMesh, [servicePt(24.2, 3.6), servicePt(27.0, 3.8)], 0.14, 0.08, 0.10, x3Y, false, 0.8);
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

    // Beach lane underlay (fills wider north lane apron under the 3.4 m carriageway).
    drapedPolygon(concMesh, groundPlanOutline("picasso-beach-lane-concrete"), 1.6, (x, z) => x3Y(x, z) - 0.004);

    // Beach lane 3.4 m carriageway (mats.laneConcrete) with UVs [s, east] so central utility trench runs dead-centre!
    // Remember in BEACH_LANE_FRAME: across = -east, so east = -c.
    drapedStrip(
      laneConcMesh,
      BEACH_LANE_FRAME,
      -0.5,
      BEACH_LANE_LENGTH,
      -1.7,
      1.7,
      1.0,
      0.85,
      x3Y,
      (s, c) => [s, -c],
    );

    // 1.3 m raised kerbed west concrete footway along beach lane (east = -2.95..-1.65, +0.12 m kerb, IMG_2613, 3067).
    {
      const fwEnd = BEACH_LANE_LENGTH - 0.8;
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
          0.18,
        );
      }
      // Stone kerb face along the road-facing east edge of the beach-lane footway.
      buildKerb(stoneMesh, [beachPt(0, -1.65), beachPt(fwEnd, -1.65)], 0.14, 0.125, 0.10, x3Y, false, 1.0);
    }

    // Two transverse cast-iron drain grates (slatted ribs): mid-lane (s = 16 m) & Paseo mouth ((27.15, 95.75)).
    const buildDrainGrate = (sCenter: number, eCenter: number, lengthAcross: number, widthAlong: number, ribs: number) => {
      const halfL = lengthAcross * 0.5;
      const halfW = widthAlong * 0.5;
      const e0 = eCenter - halfL;
      const e1 = eCenter + halfL;
      const s0 = sCenter - halfW;
      const s1 = sCenter + halfW;
      const gV = (s: number, e: number, dy: number): V3 => {
        const [x, z] = beachPt(s, e);
        return [x, x3Y(x, z) + dy, z];
      };
      // Perimeter cast-iron frame rails.
      const fw = 0.04;
      upSlab(ironMesh, [gV(s0, e1, 0.012), gV(s0, e0, 0.012), gV(s0 + fw, e0, 0.012), gV(s0 + fw, e1, 0.012)], 0.04);
      upSlab(ironMesh, [gV(s1 - fw, e1, 0.012), gV(s1 - fw, e0, 0.012), gV(s1, e0, 0.012), gV(s1, e1, 0.012)], 0.04);
      upSlab(ironMesh, [gV(s0, e0 + fw, 0.012), gV(s0, e0, 0.012), gV(s1, e0, 0.012), gV(s1, e0 + fw, 0.012)], 0.04);
      upSlab(ironMesh, [gV(s0, e1, 0.012), gV(s0, e1 - fw, 0.012), gV(s1, e1 - fw, 0.012), gV(s1, e1, 0.012)], 0.04);
      // Slatted cast-iron ribs across the grate opening.
      const barHalf = 0.018;
      for (let i = 0; i < ribs; i++) {
        const ec = lerp(e0 + fw + 0.04, e1 - fw - 0.04, (i + 0.5) / ribs);
        upSlab(
          ironMesh,
          [
            gV(s0 + fw, ec + barHalf, 0.016),
            gV(s0 + fw, ec - barHalf, 0.016),
            gV(s1 - fw, ec - barHalf, 0.016),
            gV(s1 - fw, ec + barHalf, 0.016),
          ],
          0.035,
        );
      }
    };

    // Mid-lane grate at s = 16 m.
    buildDrainGrate(16.0, 0.0, 3.3, 0.38, 16);

    // Paseo mouth grate at (27.15, 95.75), 4.0 x 0.45 m (IMG_2613, 3067).
    {
      const [gx, gz] = beachLane.mouth.grate.centre as P2;
      const [gs, gc] = toLocal(BEACH_LANE_FRAME, gx, gz);
      buildDrainGrate(gs, -gc, beachLane.mouth.grate.length, beachLane.mouth.grate.width, 20);
    }

    // Pinkish-red terracotta Paseo join apron (s = 34.5..40 m, stepped slightly below lane concrete under the grate).
    drapedStrip(
      terraMesh,
      BEACH_LANE_FRAME,
      34.5,
      35.15,
      -5.5,
      6.5,
      0.65,
      1.5,
      (x, z) => x3Y(x, z) - 0.002,
      (_s, _c, x, z) => [x, z],
    );
    drapedStrip(
      terraMesh,
      BEACH_LANE_FRAME,
      35.15,
      40.0,
      -5.5,
      6.5,
      1.0,
      1.5,
      (x, z) => x3Y(x, z) + 0.004,
      (_s, _c, x, z) => [x, z],
    );
  }

  // =========================================================================
  // 6. Outer terrain skirt (X3_BOUNDS, -0.08 m below x3Y)
  // =========================================================================
  {
    const base = batch(terrain);
    const step = 3.0;
    const nx = Math.max(1, Math.ceil((X3_BOUNDS.x1 - X3_BOUNDS.x0) / step));
    const nz = Math.max(1, Math.ceil((X3_BOUNDS.z1 - X3_BOUNDS.z0) / step));
    const xs = Array.from({ length: nx + 1 }, (_, i) => lerp(X3_BOUNDS.x0, X3_BOUNDS.x1, i / nx));
    const zs = Array.from({ length: nz + 1 }, (_, j) => lerp(X3_BOUNDS.z0, X3_BOUNDS.z1, j / nz));
    const ys: number[][] = zs.map((z) => xs.map((x) => x3Y(x, z) - 0.08));

    for (let j = 0; j < nz; j++) {
      const z0 = zs[j];
      const z1 = zs[j + 1];
      for (let i = 0; i < nx; i++) {
        const x0 = xs[i];
        const x1 = xs[i + 1];
        upQuadUV(
          base,
          [x0, ys[j + 1][i], z1],
          [x1, ys[j + 1][i + 1], z1],
          [x1, ys[j][i + 1], z0],
          [x0, ys[j][i], z0],
          [x0, z1],
          [x1, z1],
          [x1, z0],
          [x0, z0],
        );
      }
    }
  }
}
