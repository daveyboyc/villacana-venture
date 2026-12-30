import * as THREE from "three";
import street from "../data/dali_street.json";
import layout from "../data/dali_cervantes.json";
import sills from "../data/door_sills.json";
import skeleton from "../public/map/skeleton.json";
import { pointInRing } from "./geom";
import { surfaceTexture } from "./materials";
import { siteY } from "./terrain";
import { lanternPost } from "./lantern-post";
import { daliStripSurface, inDaliStrip } from "./dali-strip-levels";
import { inDoorSillReview } from "./door-sills";
import { inEvaLane } from "./eva-lane";
import type { Vec2 } from "./types";

const fence = layout.barriers.find((b) => b.id === street.fence.barrierId);
if (!fence) throw new Error("Dalí fence missing from data/dali_cervantes.json");

/** Mapped fence, without the last segment the coastal gate already dresses. */
export function daliDressedFence(): Vec2[] {
  return fence!.points.slice(0, fence!.points.length - street.fence.stopBeforeLastSegments) as Vec2[];
}

export function daliOutward(a: Vec2, b: Vec2): Vec2 {
  const road = layout.roads.find((r) => r.id === "dali")!;
  const mid: Vec2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  let best = Infinity, qx = mid[0], qz = mid[1];
  for (let i = 0; i < road.points.length - 1; i++) {
    const p = road.points[i], q = road.points[i + 1];
    const dx = q[0] - p[0], dz = q[1] - p[1], l2 = dx * dx + dz * dz || 1;
    const t = Math.max(0, Math.min(1, ((mid[0] - p[0]) * dx + (mid[1] - p[1]) * dz) / l2));
    const x = p[0] + dx * t, z = p[1] + dz * t, d = Math.hypot(mid[0] - x, mid[1] - z);
    if (d < best) { best = d; qx = x; qz = z; }
  }
  const vx = mid[0] - qx, vz = mid[1] - qz, n = Math.hypot(vx, vz) || 1;
  return [vx / n, vz / n];
}

function box(w: number, h: number, d: number, material: THREE.Material, name: string, x: number, y: number, z: number, angle: number): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  mesh.name = name;
  mesh.position.set(x, y, z);
  mesh.rotation.y = angle;
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}

const road = layout.roads.find((r) => r.id === "dali")!;

function roadHit(p: Vec2): { d: number; x: number; z: number } {
  let best = Infinity, x = p[0], z = p[1];
  for (let i = 0; i < road.points.length - 1; i++) {
    const a = road.points[i], b = road.points[i + 1];
    const dx = b[0] - a[0], dz = b[1] - a[1], l2 = dx * dx + dz * dz || 1;
    const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / l2));
    const qx = a[0] + dx * t, qz = a[1] + dz * t, d = Math.hypot(p[0] - qx, p[1] - qz);
    if (d < best) { best = d; x = qx; z = qz; }
  }
  return { d: best, x, z };
}

/** House side of a bay: the edge farthest from the asphalt. */
function houseEdge(ring: Vec2[]): [Vec2, Vec2] | null {
  const order = ring.map((p, i) => ({ i, d: roadHit(p).d })).sort((a, b) => b.d - a.d);
  const i = order[0].i, j = order[1].i, n = ring.length;
  if (Math.min(Math.abs(i - j), n - Math.abs(i - j)) !== 1) return null;
  return [ring[i], ring[j]];
}

function onBuiltFootpath(p: Vec2): boolean {
  const k = sills.footpathKerb;
  const dx = p[0] - k.origin[0], dz = p[1] - k.origin[1];
  const along = dx * k.along[0] + dz * k.along[1];
  const across = dx * k.toward[0] + dz * k.toward[1];
  return along > -2 && along < k.length + 2 && across > -1 && across < k.width + 1;
}

function insideHouse(p: Vec2): boolean {
  return skeleton.buildings.some((b) => pointInRing(p[0], p[1], b.ring as Vec2[]));
}

/** Asphalt datum shared with the Dalí road meshes and door-sills (`daliSurface`). */
const ASPHALT = 0.272;
/** levels_survey dali-footpath-kerb: the path stands 0.10–0.15 m above that asphalt. */
const KERB = 0.12;

function shift(p: Vec2, ox: number, oz: number, d: number): Vec2 {
  return [p[0] + ox * d, p[1] + oz * d];
}
function atHeight(p: Vec2, aboveAsphalt: number): number[] {
  return [p[0], siteY(p[0], p[1]) + ASPHALT + aboveAsphalt, p[1]];
}
function quad(out: number[], a: number[], b: number[], c: number[], d: number[]) {
  out.push(...a, ...b, ...c, ...a, ...c, ...d);
}
function top(out: number[], a: Vec2, b: Vec2, c: Vec2, d: Vec2, h: number) {
  quad(out, atHeight(a, h), atHeight(b, h), atHeight(c, h), atHeight(d, h));
}
/** Vertical face, from the asphalt up to `h`, so the step is a kerb and not a colour change. */
function riser(out: number[], a: Vec2, b: Vec2, h: number) {
  quad(out, atHeight(a, 0), atHeight(a, h), atHeight(b, h), atHeight(b, 0));
}
const TURN_RAD = (skeleton.viewRotation * Math.PI) / 180;
const TURN_COS = Math.cos(TURN_RAD);
const TURN_SIN = Math.sin(TURN_RAD);

function solid(positions: number[], material: THREE.Material, name: string): THREE.Mesh {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  const uv: number[] = [];
  for (let i = 0; i < positions.length; i += 3) {
    const x = positions[i], z = positions[i + 2];
    uv.push(x * TURN_COS - z * TURN_SIN, x * TURN_SIN + z * TURN_COS);
  }
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  geometry.computeVertexNormals();
  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = name;
  mesh.userData.noDrape = true;
  mesh.userData.structural = true;
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}

/** Terrain-following box ribbon along a segment [a, b], subdivided every ~1.5 m so it tracks siteY cleanly. */
function addRibbon(
  out: number[],
  a: Vec2,
  b: Vec2,
  ox: number,
  oz: number,
  offset: number,
  width: number,
  bottomY: number,
  topY: number,
): void {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const n = Math.max(1, Math.ceil(len / 1.5));
  const half = width / 2;
  const pt = (t: number, d: number): Vec2 => [
    a[0] + (b[0] - a[0]) * t + ox * (offset + d),
    a[1] + (b[1] - a[1]) * t + oz * (offset + d),
  ];
  const v = (p: Vec2, yOff: number): number[] => [p[0], siteY(p[0], p[1]) + yOff, p[1]];
  for (let k = 0; k < n; k++) {
    const t0 = k / n, t1 = (k + 1) / n;
    const l0 = pt(t0, -half), r0 = pt(t0, half);
    const l1 = pt(t1, -half), r1 = pt(t1, half);
    // Top face
    quad(out, v(l0, topY), v(l1, topY), v(r1, topY), v(r0, topY));
    // Left (road-side) face
    quad(out, v(l0, bottomY), v(l0, topY), v(l1, topY), v(l1, bottomY));
    // Right (outer) face
    quad(out, v(r1, bottomY), v(r1, topY), v(r0, topY), v(r0, bottomY));
    if (k === 0) quad(out, v(r0, bottomY), v(r0, topY), v(l0, topY), v(l0, bottomY));
    if (k === n - 1) quad(out, v(l1, bottomY), v(l1, topY), v(r1, topY), v(r1, bottomY));
  }
}

/**
 * The house-side walk is a step up from the asphalt. IMG_2291, IMG_2292 and
 * IMG_2293 show a white kerb, grass and terracotta tiles 0.10–0.15 m above the
 * parking. The measured stretch between Eva and Patricia is already in
 * door-sills; this continues that kerb along the other bay runs. Widths there
 * are estimated from those photos.
 */
function addSidewalk(group: THREE.Group): void {
  const tiles = new THREE.MeshStandardMaterial({ color: "#ffffff", map: surfaceTexture("paving"), roughness: 0.92, side: THREE.DoubleSide });
  const grass = new THREE.MeshStandardMaterial({ color: "#6d8a48", map: surfaceTexture("turf"), roughness: 1, side: THREE.DoubleSide });
  const kerbMat = new THREE.MeshStandardMaterial({ color: "#f7f4ee", roughness: 0.7, side: THREE.DoubleSide });
  // Smooth asphalt infill closing the junction between shortened bayRing 1's south end and door_sills.footpathKerb at s = 2.5.
  const evaApron: number[] = [];
  const pA: Vec2 = [-171.97, 120.04], pB: Vec2 = [-169.2, 118.69], pC: Vec2 = [-167.33, 132.32], pD: Vec2 = [-171.0, 131.5];
  const gridN = 8;
  const bi = (u: number, v: number): Vec2 => [
    (1 - u) * (1 - v) * pA[0] + u * (1 - v) * pB[0] + u * v * pC[0] + (1 - u) * v * pD[0],
    (1 - u) * (1 - v) * pA[1] + u * (1 - v) * pB[1] + u * v * pC[1] + (1 - u) * v * pD[1],
  ];
  for (let i = 0; i < gridN; i++) for (let j = 0; j < gridN; j++) {
    top(evaApron, bi(i / gridN, j / gridN), bi((i + 1) / gridN, j / gridN), bi((i + 1) / gridN, (j + 1) / gridN), bi(i / gridN, (j + 1) / gridN), 0.002);
  }
  group.add(solid(evaApron, new THREE.MeshStandardMaterial({ color: "#7f8384", roughness: 1, side: THREE.DoubleSide }), "dali-eva-asphalt-apron"));
  const kerbW = 0.16, lawnW = 0.9, pathW = 1.5;
  const path: number[] = [], lawn: number[] = [], stone: number[] = [];
  // North edge of dali-lawn-strip-1 (s = 75.66 m) where bayRing[0] meets the arched-gateway crossing apron.
  const northStripEdge: Vec2 = [-196.84, 62.47];
  const clearSpan = (a: Vec2, b: Vec2, ox: number, oz: number, target: number): number => {
    const m: Vec2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    if (!insideHouse(shift(a, ox, oz, target)) && !insideHouse(shift(b, ox, oz, target)) && !insideHouse(shift(m, ox, oz, target))) {
      return target;
    }
    for (let d = target - 0.06; d >= kerbW + 0.85; d -= 0.06) {
      if (!insideHouse(shift(a, ox, oz, d)) && !insideHouse(shift(b, ox, oz, d)) && !insideHouse(shift(m, ox, oz, d))) {
        return Math.max(kerbW + 0.85, d - 0.04);
      }
    }
    return kerbW + 0.85;
  };
  for (const ring of layout.parking.bayRings as Vec2[][]) {
    const edge = houseEdge(ring);
    if (!edge) continue;
    const [ea, eb] = edge;
    const mid: Vec2 = [(ea[0] + eb[0]) / 2, (ea[1] + eb[1]) / 2];
    if (onBuiltFootpath(mid)) continue;
    // Seaward turning stub beside the coastal wall (IMG_2284, IMG_2989) and Patricia-to-Jorge stepped planters (IMG_2700, IMG_2699) have no generic sidewalk.
    if (mid[1] > 152) continue;
    const hit = roadHit(mid);
    const n = Math.hypot(mid[0] - hit.x, mid[1] - hit.z) || 1;
    const ox = (mid[0] - hit.x) / n, oz = (mid[1] - hit.z) / n;
    const walkMid = shift(mid, ox, oz, kerbW + lawnW + pathW / 2);
    if (insideHouse(walkMid)) continue;
    const isNorthRun = mid[1] < 78;
    const edgeLen = Math.hypot(eb[0] - ea[0], eb[1] - ea[1]) || 1;
    // Unit direction pointing north along bayRing[0] from northStripEdge
    const northUx = (eb[0] - ea[0]) / edgeLen, northUz = (eb[1] - ea[1]) / edgeLen;
    const northOfStrip = (p: Vec2) => (p[0] - northStripEdge[0]) * northUx + (p[1] - northStripEdge[1]) * northUz;
    const rampHeight = (p: Vec2): number => {
      if (!isNorthRun) return KERB;
      const d = northOfStrip(p);
      // Smoothly ramp from KERB (0.12 m) at 6.36 m north down to 0.04 m at 2.36 m north (s = 73.30 m).
      const t = Math.max(0, Math.min(1, (d - 2.36) / 4.0));
      return 0.04 + (KERB - 0.04) * t;
    };
    // Generated filler: in 1 m pieces, left out where the photographed strip (src/dali-strip-levels.ts,
    // IMG_3082-3089), door-sills (footpath kerb / south arch approach) or Calle Eva (src/eva-lane.ts,
    // IMG_2551-2555) already defines the surface.
    const pieces = Math.max(1, Math.ceil(edgeLen));
    for (let i = 0; i < pieces; i++) {
      const a: Vec2 = [ea[0] + (eb[0] - ea[0]) * i / pieces, ea[1] + (eb[1] - ea[1]) * i / pieces];
      const b: Vec2 = [ea[0] + (eb[0] - ea[0]) * (i + 1) / pieces, ea[1] + (eb[1] - ea[1]) * (i + 1) / pieces];
      const pm: Vec2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      const samples = [0, 0.3, kerbW + lawnW / 2, kerbW + lawnW + pathW / 2].map((d) => shift(pm, ox, oz, d));
      if (samples.some((p) => inDaliStrip(p[0], p[1]) || inDoorSillReview(p[0], p[1]) || inEvaLane(p[0], p[1]))) continue;
      // Leave room for the arched-gateway wing wall + crossing apron starting cleanly at s = 73.30 m (2.36 m north of strip).
      if (isNorthRun && northOfStrip(pm) < 2.36) continue;
      // Trim width cleanly against any encroaching building face (fixes clips at 6265201UF1366N_part3 and 6264601UF1366S_part1).
      const span = clearSpan(a, b, ox, oz, kerbW + lawnW + pathW);
      const localPathW = Math.max(0.75, Math.min(pathW, span - kerbW - 0.28));
      const localLawnW = Math.max(0.10, Math.min(lawnW, span - kerbW - localPathW));
      const hA = rampHeight(a), hB = rampHeight(b);
      const k0 = a, k1 = b;
      const l0 = shift(a, ox, oz, kerbW), l1 = shift(b, ox, oz, kerbW);
      const g0 = shift(a, ox, oz, kerbW + localLawnW), g1 = shift(b, ox, oz, kerbW + localLawnW);
      const p0 = shift(a, ox, oz, kerbW + localLawnW + localPathW), p1 = shift(b, ox, oz, kerbW + localLawnW + localPathW);
      top(stone, k0, k1, l1, l0, KERB + 0.012);
      riser(stone, k0, k1, KERB + 0.012);
      if (isNorthRun && localLawnW > 0.42) {
        // Photographed single-row terracotta tile strip behind the white bay kerb (IMG_2267, IMG_2477, IMG_3089).
        const t0 = shift(a, ox, oz, kerbW + 0.30), t1 = shift(b, ox, oz, kerbW + 0.30);
        top(path, l0, l1, t1, t0, KERB);
        top(lawn, t0, t1, g1, g0, KERB - 0.01);
      } else {
        top(lawn, l0, l1, g1, g0, KERB - 0.01);
      }
      // Continuous sloped footpath surface + closed white retaining riser up to lawn height so zero gap opens on the ramp.
      quad(path, atHeight(g0, hA), atHeight(g1, hB), atHeight(p1, hB), atHeight(p0, hA));
      riser(stone, g0, g1, KERB);
    }
  }
  if (stone.length) group.add(solid(stone, kerbMat, "dali-sidewalk-kerb"), solid(lawn, grass, "dali-sidewalk-lawn"), solid(path, tiles, "dali-sidewalk"));
}

/**
 * Complete the northern Calle Pintor Dalí house-side path around the Juan Gris / Loira NW corner
 * (s = 7.8..38.3 m), turning east around the north head of bayRing[0] into addSidewalk, plus the
 * photographed terracotta entrance crossing apron and sloped white wing wall at the north end of
 * dali-lawn-strip-1 (IMG_2267, IMG_2477, IMG_2478, IMG_3089).
 */
function addNorthDaliCornerPath(group: THREE.Group): void {
  const tiles = new THREE.MeshStandardMaterial({ color: "#ffffff", map: surfaceTexture("paving"), roughness: 0.92, side: THREE.DoubleSide });
  const grass = new THREE.MeshStandardMaterial({ color: "#6d8a48", map: surfaceTexture("turf"), roughness: 1, side: THREE.DoubleSide });
  const kerbMat = new THREE.MeshStandardMaterial({ color: "#f7f4ee", roughness: 0.7, side: THREE.DoubleSide });
  const rpts = road.points as Vec2[];

  // Precompute segment lengths and unit east normals so bend vertex rpts[1] (s = 10.564 m) uses a smooth bisected normal.
  const segStarts: number[] = [0];
  const segNormals: Vec2[] = [];
  for (let i = 0; i < rpts.length - 1; i++) {
    const a = rpts[i], b = rpts[i + 1];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    segStarts.push(segStarts[i] + len);
    segNormals.push([(b[1] - a[1]) / len, -(b[0] - a[0]) / len]);
  }
  const atStation = (s: number, east: number): Vec2 => {
    let idx = rpts.length - 2;
    for (let i = 0; i < rpts.length - 1; i++) {
      if (s <= segStarts[i + 1] || i === rpts.length - 2) { idx = i; break; }
    }
    const a = rpts[idx], b = rpts[idx + 1];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const t = Math.max(0, Math.min(len, s - segStarts[idx]));
    const cx = a[0] + ((b[0] - a[0]) / len) * t;
    const cz = a[1] + ((b[1] - a[1]) / len) * t;
    let [ex, ez] = segNormals[idx];
    // Smoothly bisect normal within ±0.8 m of the rpts[1] bend so Section 1 has zero kerb/edge pinch.
    const bendS = segStarts[1];
    if (Math.abs(s - bendS) < 0.8 && segNormals.length > 1) {
      const w = (s - (bendS - 0.8)) / 1.6;
      const nx = segNormals[0][0] * (1 - w) + segNormals[1][0] * w;
      const nz = segNormals[0][1] * (1 - w) + segNormals[1][1] * w;
      const nl = Math.hypot(nx, nz) || 1;
      ex = nx / nl; ez = nz / nl;
    }
    return [cx + ex * east, cz + ez * east];
  };

  const stone: number[] = [], path: number[] = [], lawn: number[] = [], wallPos: number[] = [];
  const kerbW = 0.16;
  const roadEdge = 2.0; // exact east edge of 4.0 m Dalí asphalt
  const pathOuter = 3.55; // stays clear of 6165501UF1366N_part3 (min east = 3.61 m) and part4 (3.89 m)

  // 1. Continuous NW corner footpath from the west end of loira-resort-wall (s = 7.60 m) south to bayRing[0] head (s = 38.3 m).
  // Outer edge hugs dali-nw-corner-wall (east 4.60 -> 3.85 m over s = 8.66..14.20 m) so there is zero unpaved
  // seam under the corner lantern, then narrows to 3.55 m past 6165501UF1366N_part4/part3/part5.
  const stations: number[] = [7.6, 8.66, 9.5, segStarts[1], 11.4, 12.2, 13.2, 14.2];
  for (let s = 15.0; s <= 38.0; s += 1.0) stations.push(s);
  stations.push(38.3);
  const outerAt = (s: number): number => {
    if (s <= 8.66) return 4.60;
    if (s <= 14.20) return 4.60 + (3.85 - 4.60) * ((s - 8.66) / (14.20 - 8.66));
    return pathOuter;
  };
  const heightAt = (s: number): number => {
    // Match Juan Gris paving level (+0.27 m => ASPHALT + 0.002) across the mouth (s <= 8.66 m), ramping smoothly to KERB by s = 10.6 m.
    if (s <= 8.66) return 0.002;
    if (s >= 10.6) return KERB;
    return 0.002 + (KERB - 0.002) * (s - 8.66) / (10.6 - 8.66);
  };
  // Flush triangular fillet tucked south of loira-resort-wall[0] meeting juan-gris-paving's NW corner [-228.07, 1.49].
  {
    const fA = atStation(7.6, 2.71), fB = atStation(7.6, 4.60), fC: Vec2 = [-228.07, 1.49];
    path.push(...atHeight(fA, 0.002), ...atHeight(fB, 0.002), ...atHeight(fC, 0.002));
  }
  for (let i = 0; i < stations.length - 1; i++) {
    const s0 = stations[i], s1 = stations[i + 1];
    const h0 = heightAt(s0), h1 = heightAt(s1);
    const k0 = atStation(s0, roadEdge), k1 = atStation(s1, roadEdge);
    const l0 = atStation(s0, roadEdge + kerbW), l1 = atStation(s1, roadEdge + kerbW);
    const p0 = atStation(s0, outerAt(s0)), p1 = atStation(s1, outerAt(s1));
    const kh0 = h0 + 0.012, kh1 = h1 + 0.012;
    quad(stone, atHeight(k0, kh0), atHeight(k1, kh1), atHeight(l1, kh1), atHeight(l0, kh0));
    quad(stone, atHeight(k0, 0), atHeight(k0, kh0), atHeight(k1, kh1), atHeight(k1, 0));
    quad(path, atHeight(l0, h0), atHeight(l1, h1), atHeight(p1, h1), atHeight(p0, h0));
    // Narrow grass infill between footpath (east = 3.55) and stepped-back 6165501UF1366N_part5 (s = 27.0..36.5 m)
    if (s0 >= 27.0 && s1 <= 36.5) {
      const g0 = atStation(s0, 4.45), g1 = atStation(s1, 4.45);
      if (!insideHouse(g0) && !insideHouse(g1)) {
        quad(lawn, atHeight(p0, h0 - 0.01), atHeight(p1, h1 - 0.01), atHeight(g1, h1 - 0.01), atHeight(g0, h0 - 0.01));
      }
    }
  }

  // 2. Smooth east turn around the north head of bayRing[0] (s = 36.7..38.3 m, east = 3.55..9.06 m)
  // with explicit column stop at east = 6.65 m so the returning kerb mitres 0.00 m flush into addSidewalk's kerb.
  const turnStops = [pathOuter, 4.5, 5.5, 6.65, 7.85, 9.06];
  for (let i = 0; i < turnStops.length - 1; i++) {
    const e0 = turnStops[i], e1 = turnStops[i + 1];
    const n0 = atStation(36.7, e0), n1 = atStation(36.7, e1);
    const b0 = atStation(38.14, e0), b1 = atStation(38.14, e1);
    const k0 = atStation(38.3, e0), k1 = atStation(38.3, e1);
    top(path, n0, b0, b1, n1, KERB);
    if (e1 <= 6.66) {
      // Returning white kerb bordering the north edge of the first parking bay in bayRing[0].
      top(stone, b0, k0, k1, b1, KERB + 0.012);
      riser(stone, k0, k1, KERB + 0.012);
    } else {
      top(path, b0, k0, k1, b1, KERB);
    }
  }

  // 3. Arched-gateway sloped white wing wall (east = 6.55..7.55 m closing the north edge of the upper crossing
  // apron while matching addSidewalk piece 19's west edge 7.55 m cleanly!) + stepped terracotta crossing apron
  // (s = 73.48..75.64 m, strictly north of dali-lawn-strip-1 at s = 75.656; IMG_2267, IMG_2477, IMG_2478, IMG_3089).
  const stepE = 7.55;
  const hUpper = 0.172, hLower = 0.012;
  const wingSegs = 3;
  for (let i = 0; i < wingSegs; i++) {
    const t0 = i / wingSegs, t1 = (i + 1) / wingSegs;
    const e0 = 6.55 + (stepE - 6.55) * t0;
    const e1 = 6.55 + (stepE - 6.55) * t1;
    const h0 = 0.42 + (0.85 - 0.42) * t0;
    const h1 = 0.42 + (0.85 - 0.42) * t1;
    const n0 = atStation(73.30, e0), n1 = atStation(73.30, e1);
    const s0 = atStation(73.48, e0), s1 = atStation(73.48, e1);
    quad(wallPos, atHeight(n0, h0), atHeight(s0, h0), atHeight(s1, h1), atHeight(n1, h1));
    quad(wallPos, atHeight(n0, 0), atHeight(n0, h0), atHeight(n1, h1), atHeight(n1, 0));
    quad(wallPos, atHeight(s1, 0), atHeight(s1, h1), atHeight(s0, h0), atHeight(s0, 0));
    if (i === 0) quad(wallPos, atHeight(s0, 0), atHeight(s0, h0), atHeight(n0, h0), atHeight(n0, 0));
    if (i === wingSegs - 1) quad(wallPos, atHeight(n1, 0), atHeight(n1, h1), atHeight(s1, h1), atHeight(s1, 0));
  }
  // Footpath continuation alongside the wing wall (s = 73.30..73.48 m), matching addSidewalk's exact
  // east = 7.55..9.05 m & h = 0.04 at s = 73.30 and widening smoothly to east = 7.55..9.24 m & hLower at s = 73.48.
  {
    const a0 = atStation(73.30, stepE), a1 = atStation(73.30, 9.05);
    const b0 = atStation(73.48, stepE), b1 = atStation(73.48, 9.24);
    quad(path, atHeight(a0, 0.04), atHeight(b0, hLower), atHeight(b1, hLower), atHeight(a1, 0.04));
  }
  // Terracotta crossing apron south of the wing wall (s = 73.48..75.64 m, strictly north of dali-lawn-strip-1; IMG_2477, IMG_2478):
  // West half (east = 6.50..7.55) stays at the upper crossing level (+0.172 m), then steps cleanly down 1 riser
  // (0.16 m with dark-terracotta brick nosing) onto the lower house-side footpath landing (+0.012 m, east = 7.55..9.45).
  const apRows: [number, number][] = [
    [73.48, 9.24],
    [74.77, 9.42],
    [75.64, 9.45],
  ];
  const nosingPos: number[] = [], drainPos: number[] = [], coverPos: number[] = [];
  for (let r = 0; r < apRows.length - 1; r++) {
    const [sa, eaMax] = apRows[r], [sb, ebMax] = apRows[r + 1];
    // Upper parking-level terracotta crossing tread (east = 6.50..stepE - 0.18)
    const u0 = atStation(sa, 6.50), u1 = atStation(sa, stepE - 0.18);
    const v0 = atStation(sb, 6.50), v1 = atStation(sb, stepE - 0.18);
    quad(path, atHeight(u0, hUpper), atHeight(v0, hUpper), atHeight(v1, hUpper), atHeight(u1, hUpper));
    riser(stone, u0, v0, hUpper);
    // Darker brick/terracotta step nosing course + 0.16 m vertical riser down to lower footpath (IMG_2478)
    const n0 = atStation(sa, stepE - 0.18), n1 = atStation(sa, stepE);
    const m0 = atStation(sb, stepE - 0.18), m1 = atStation(sb, stepE);
    quad(nosingPos, atHeight(n0, hUpper + 0.004), atHeight(m0, hUpper + 0.004), atHeight(m1, hUpper + 0.004), atHeight(n1, hUpper + 0.004));
    quad(nosingPos, atHeight(n1, hLower), atHeight(n1, hUpper + 0.004), atHeight(m1, hUpper + 0.004), atHeight(m1, hLower));
    // Lower footpath landing flush with the archway threshold (east = stepE..eMax)
    const l0 = atStation(sa, stepE), l1 = atStation(sa, eaMax);
    const k0 = atStation(sb, stepE), k1 = atStation(sb, ebMax);
    quad(path, atHeight(l0, hLower), atHeight(k0, hLower), atHeight(k1, hLower), atHeight(l1, hLower));
  }
  // Recessed dark-steel archway sill slot drain strictly across 6265201UF1366N_part2's open threshold (s = 74.77..75.56, clear of part3 & dali-lawn-strip-1) + red square cover (IMG_2478).
  {
    const da = atStation(74.77, 9.24), db = atStation(75.56, 9.24), dc = atStation(75.56, 9.44), dd = atStation(74.77, 9.44);
    quad(drainPos, atHeight(da, hLower + 0.008), atHeight(db, hLower + 0.008), atHeight(dc, hLower + 0.008), atHeight(dd, hLower + 0.008));
    const ca = atStation(74.90, 8.15), cb = atStation(75.22, 8.15), cc = atStation(75.22, 8.47), cd = atStation(74.90, 8.47);
    quad(coverPos, atHeight(ca, hLower + 0.008), atHeight(cb, hLower + 0.008), atHeight(cc, hLower + 0.008), atHeight(cd, hLower + 0.008));
  }
  // Sloping white right-hand cheek wall capping the north end of dali-lawn-strip-1 (s = 75.47..75.65, east = 6.55..8.25,
  // proud of the +0.35 m raised turf with solid watertight end-caps; IMG_2478).
  for (let i = 0; i < 3; i++) {
    const t0 = i / 3, t1 = (i + 1) / 3;
    const e0 = 6.55 + (8.25 - 6.55) * t0, e1 = 6.55 + (8.25 - 6.55) * t1;
    const h0 = 0.56 + (0.44 - 0.56) * t0, h1 = 0.56 + (0.44 - 0.56) * t1;
    const a0 = atStation(75.47, e0), a1 = atStation(75.47, e1);
    const b0 = atStation(75.65, e0), b1 = atStation(75.65, e1);
    quad(wallPos, atHeight(a0, h0), atHeight(b0, h0), atHeight(b1, h1), atHeight(a1, h1));
    quad(wallPos, atHeight(a0, 0), atHeight(a0, h0), atHeight(a1, h1), atHeight(a1, 0));
    quad(wallPos, atHeight(b1, 0), atHeight(b1, h1), atHeight(b0, h0), atHeight(b0, 0));
    if (i === 0) quad(wallPos, atHeight(b0, 0), atHeight(b0, h0), atHeight(a0, h0), atHeight(a0, 0));
    if (i === 2) quad(wallPos, atHeight(a1, 0), atHeight(a1, h1), atHeight(b1, h1), atHeight(b1, 0));
  }

  if (stone.length) group.add(solid(stone, kerbMat, "dali-nw-corner-kerb"));
  if (path.length) group.add(solid(path, tiles, "dali-nw-corner-footpath"));
  if (nosingPos.length) group.add(solid(nosingPos, new THREE.MeshStandardMaterial({ color: "#8e4d37", roughness: 0.9, side: THREE.DoubleSide }), "dali-north-arch-step-nosing"));
  if (drainPos.length) group.add(solid(drainPos, new THREE.MeshStandardMaterial({ color: "#32383a", roughness: 0.72, metalness: 0.35, side: THREE.DoubleSide }), "dali-north-arch-slot-drain"));
  if (coverPos.length) group.add(solid(coverPos, new THREE.MeshStandardMaterial({ color: "#a54a39", roughness: 0.78, side: THREE.DoubleSide }), "dali-north-arch-red-cover"));
  if (lawn.length) group.add(solid(lawn, grass, "dali-nw-corner-verge"));
  if (wallPos.length) group.add(solid(wallPos, kerbMat, "dali-north-gateway-wing-wall"));
}

/** The mapped plinth and white curb, with no paving or lanterns. */
export function addDaliPlinth(group: THREE.Group, dressed: Vec2[]): void {
  const concrete = new THREE.MeshStandardMaterial({ color: "#e4e0d4", roughness: 0.92, side: THREE.DoubleSide });
  const white = new THREE.MeshStandardMaterial({ color: "#f4f1e8", roughness: 0.8, side: THREE.DoubleSide });
  const { plinthHeight, plinthThickness, curbHeight, curbWidth, curbOffset, curbBase } = street.fence;
  const plinthPos: number[] = [];
  const curbPos: number[] = [];
  for (let i = 0; i < dressed.length - 1; i++) {
    const a = dressed[i], b = dressed[i + 1];
    const [ox, oz] = daliOutward(a, b);
    addRibbon(plinthPos, a, b, ox, oz, 0, plinthThickness, -0.10, plinthHeight);
    addRibbon(curbPos, a, b, ox, oz, -curbOffset, curbWidth, curbBase - 0.04, curbBase + curbHeight);
  }
  if (plinthPos.length) group.add(solid(plinthPos, concrete, street.fence.id));
  if (curbPos.length) group.add(solid(curbPos, white, street.fence.id + "-curb"));
}

/** Plinth, curb and the house-side sidewalk. Hedge and lanterns are Details. */
export function addDaliStreet(scene: THREE.Scene): void {
  const group = new THREE.Group();
  group.name = "dali-street-scene";
  // Every child is built at live siteY(x, z): prevent drapeScene from lifting the whole 230 m group rigidly.
  group.userData.noDrape = true;
  const dressed = daliDressedFence();
  addDaliPlinth(group, dressed);
  addSidewalk(group);
  addNorthDaliCornerPath(group);
  scene.add(group);
  if (scene.userData.layoutOnly) return;
  const clear = scene.userData.decorationClearance as ((x: number, z: number, radius: number) => boolean) | undefined;
  if (!clear) return;
  addDaliHedge(group, dressed, clear);

  // The house-side lanterns are the resort's lantern post (src/lantern-post.ts), turned square to the road.
  const lamps = new THREE.Group();
  lamps.name = street.lanterns.id;
  for (const [x, z] of street.lanterns.points) {
    if (!clear(x, z, street.lanterns.radius)) continue;
    const lamp = lanternPost({ height: street.lanterns.height, name: street.lanterns.id });
    const hit = roadHit([x, z]);
    const y = daliStripSurface(x, z) ?? (siteY(x, z) + ASPHALT + KERB);
    lamp.position.set(x, y, z);
    lamp.rotation.y = Math.atan2(hit.x - x, hit.z - z);
    lamps.add(lamp);
  }
  if (lamps.children.length) group.add(lamps);
}

export function addDaliHedge(group: THREE.Group, dressed: Vec2[], clear: (x: number, z: number, radius: number) => boolean): void {
  const hedgeMat = new THREE.MeshStandardMaterial({ color: "#3d6834", map: surfaceTexture("turf"), roughness: 1 });
  const hedge = street.hedge;
  const hedgeGroup = new THREE.Group();
  hedgeGroup.name = hedge.id;
  for (let i = 0; i < dressed.length - 1; i++) {
    const a = dressed[i], b = dressed[i + 1];
    const dx = b[0] - a[0], dz = b[1] - a[1], length = Math.hypot(dx, dz) || 1;
    const [ox, oz] = daliOutward(a, b);
    const step = hedge.step;
    for (let at = 0; at < length; at += step) {
      const piece = Math.min(step, length - at);
      const x = a[0] + dx / length * (at + piece / 2) + ox * hedge.outward;
      const z = a[1] + dz / length * (at + piece / 2) + oz * hedge.outward;
      if (!clear(x, z, Math.hypot(piece / 2, hedge.depth / 2))) continue;
      const base = siteY(x, z) + hedge.base;
      hedgeGroup.add(box(piece, hedge.height, hedge.depth, hedgeMat, hedge.id, x, base + hedge.height / 2, z, -Math.atan2(dz, dx)));
    }
  }
  if (hedgeGroup.children.length) group.add(hedgeGroup);
}
