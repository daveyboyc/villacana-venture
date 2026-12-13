import * as THREE from "three";
import polygonClipping, { type MultiPolygon, type Polygon } from "polygon-clipping";
import { REGISTRY } from "../data/registry";
import { MeshBuilder } from "../util/mesh";
import { mulberry32, hashString, type Rng } from "../util/rng";
import { pointInPoly, signedArea, toWorld, type Frame, type P2 } from "../util/geom";
import {
  DECK, LANES, MIGUEL, MIGUEL_CEIL, MIGUEL_HW, MIGUEL_LEN, RECTS, WALK, WALK_CEIL, WALK_COURT, WALK_FLOOR, WALK_HW, WALK_LEN,
  inRect, laneProject, laneRings, rectRing, type Lane,
} from "./site";
import type { Mats } from "./materials";

export interface EdgeInfo {
  p: P2;
  q: P2;
  d: P2;
  n: P2;
  len: number;
  H: number;
  kind: "lane" | "pool" | "back";
  lane?: Lane;
}

export interface LanternSpot {
  x: number;
  y: number;
  z: number;
  hanging: boolean;
}

export interface ClimberSpot {
  /** wall base start / end, outward normal, wall top height */
  p: P2;
  q: P2;
  n: P2;
  top: number;
}

export interface BedSpot {
  x: number;
  z: number;
  /** unit normal pointing from the lane toward the frontage */
  nx: number;
  nz: number;
  width: number;
  lane: string;
  s: number;
}

export interface Architecture {
  group: THREE.Group;
  masses: MultiPolygon;
  lanterns: LanternSpot[];
  climbers: ClimberSpot[];
  beds: BedSpot[];
  signs: { x: number; y: number; z: number; nx: number; nz: number; text: string; w: number }[];
}

/** Is the point on any walkable paving (lanes within their walk range, rects, the pool deck)? */
export function onPaving(x: number, z: number, margin = 0): boolean {
  for (const l of LANES) {
    const pr = laneProject(l, x, z);
    if (pr.d <= l.hw + margin) return true;
  }
  for (const r of RECTS) if (inRect(r, x, z, margin)) return true;
  if (x > DECK.x0 - margin && x < DECK.x1 + margin && z > DECK.z0 - margin && z < DECK.z1 + margin) return true;
  return false;
}

/** Clearance buffers carved out of the registry footprints: lanes plus their beds, passages, courts and the deck. */
function clipBuffers(): Polygon[] {
  const polys: Polygon[] = [];
  for (const l of LANES) for (const r of laneRings(l, l.front)) polys.push([close(r)]);
  polys.push([close(rectRing(WALK, -2.6, WALK_LEN + 0.01, -WALK_HW - 0.3, WALK_HW + 0.3))]);
  polys.push([close(rectRing(WALK, WALK_COURT.a0, WALK_COURT.a1, -WALK_COURT.hw, WALK_COURT.hw))]);
  polys.push([close(rectRing(MIGUEL, -1.0, MIGUEL_LEN + 0.01, -MIGUEL_HW - 0.3, MIGUEL_HW + 0.3))]);
  polys.push([close([[DECK.x0, DECK.z0], [DECK.x1, DECK.z0], [DECK.x1, DECK.z1], [DECK.x0, DECK.z1]])]);
  // junction plaza
  const j: P2[] = [];
  for (let k = 0; k < 20; k++) j.push([-145.08 + Math.cos((k / 20) * Math.PI * 2) * 3.2, 52.69 + Math.sin((k / 20) * Math.PI * 2) * 3.2]);
  polys.push([close(j)]);
  return polys;
}

function close(r: P2[]): P2[] {
  const out = r.map((p) => [p[0], p[1]] as P2);
  const a = out[0];
  const b = out[out.length - 1];
  if (a[0] !== b[0] || a[1] !== b[1]) out.push([a[0], a[1]]);
  return out;
}

export function insideMasses(m: MultiPolygon, x: number, z: number): boolean {
  for (const poly of m) {
    if (!pointInPoly(x, z, poly[0] as P2[])) continue;
    let inHole = false;
    for (let i = 1; i < poly.length; i++) if (pointInPoly(x, z, poly[i] as P2[])) inHole = true;
    if (!inHole) return true;
  }
  return false;
}

type Box6 = (mb: MeshBuilder, u0: number, u1: number, o0: number, o1: number, y0: number, y1: number) => void;

function edgeBox(e: { p: P2; d: P2; n: P2 }): Box6 {
  return (mb, u0, u1, o0, o1, y0, y1) => {
    const uc = (u0 + u1) / 2;
    const oc = (o0 + o1) / 2;
    const cx = e.p[0] + e.d[0] * uc + e.n[0] * oc;
    const cz = e.p[1] + e.d[1] * uc + e.n[1] * oc;
    mb.obox(cx, cz, e.d[0], e.d[1], Math.abs(u1 - u0), Math.abs(o1 - o0), y0, y1);
  };
}

interface Builders {
  stucco: MeshBuilder;
  painted: MeshBuilder;
  glass: MeshBuilder;
  timber: MeshBuilder;
  timberDark: MeshBuilder;
  ironG: MeshBuilder;
  ironB: MeshBuilder;
  terra: MeshBuilder;
  roof: MeshBuilder;
  lantern: MeshBuilder;
  ceramic: MeshBuilder;
  rubber: MeshBuilder;
  soffit: MeshBuilder;
}

/** Louvred shutter panel (slats as thin boxes) between u0..u1, y0..y1, standing o0..o0+0.04 off the wall. */
function shutter(B: Builders, box: Box6, u0: number, u1: number, y0: number, y1: number, o0: number): void {
  const t = 0.035;
  box(B.timber, u0, u0 + 0.05, o0, o0 + t, y0, y1);
  box(B.timber, u1 - 0.05, u1, o0, o0 + t, y0, y1);
  box(B.timber, u0, u1, o0, o0 + t, y0, y0 + 0.06);
  box(B.timber, u0, u1, o0, o0 + t, y1 - 0.06, y1);
  for (let y = y0 + 0.08; y < y1 - 0.08; y += 0.055) box(B.timber, u0 + 0.04, u1 - 0.04, o0 + 0.005, o0 + t - 0.004, y, y + 0.035);
}

/** Projecting window grille (reja) with a cornice and a tile ledge (IMG_2461, IMG_2686). */
function reja(B: Builders, box: Box6, uc: number, w: number, y0: number, y1: number, depth: number): void {
  const hw = w / 2 + 0.06;
  const bar = 0.016;
  for (let u = uc - hw + 0.05; u <= uc + hw - 0.04; u += 0.105) box(B.ironG, u - bar / 2, u + bar / 2, depth - bar, depth, y0 - 0.02, y1 + 0.02);
  for (const y of [y0 + 0.05, (y0 + y1) / 2, y1 - 0.05]) {
    box(B.ironG, uc - hw, uc + hw, depth - bar * 1.4, depth + 0.004, y - 0.012, y + 0.012);
    box(B.ironG, uc - hw - 0.01, uc - hw + 0.01, 0.01, depth, y - 0.01, y + 0.01);
    box(B.ironG, uc + hw - 0.01, uc + hw + 0.01, 0.01, depth, y - 0.01, y + 0.01);
  }
  for (let y = y0 + 0.2; y < y1 - 0.1; y += 0.3) {
    box(B.ironG, uc - hw - 0.008, uc - hw + 0.008, 0.02, depth, y - 0.008, y + 0.008);
    box(B.ironG, uc + hw - 0.008, uc + hw + 0.008, 0.02, depth, y - 0.008, y + 0.008);
  }
  box(B.painted, uc - hw - 0.08, uc + hw + 0.08, 0, depth + 0.07, y1 + 0.03, y1 + 0.1);
  box(B.painted, uc - hw - 0.04, uc + hw + 0.04, 0, depth + 0.04, y1 + 0.1, y1 + 0.15);
  box(B.terra, uc - hw - 0.05, uc + hw + 0.05, 0, depth + 0.05, y0 - 0.1, y0 - 0.03);
}

function windowUnit(B: Builders, box: Box6, uc: number, w: number, y0: number, y1: number): void {
  const hw = w / 2;
  box(B.glass, uc - hw, uc + hw, -0.02, 0.006, y0, y1);
  // painted surround standing proud of the wall
  box(B.painted, uc - hw - 0.1, uc - hw, 0, 0.05, y0 - 0.02, y1 + 0.1);
  box(B.painted, uc + hw, uc + hw + 0.1, 0, 0.05, y0 - 0.02, y1 + 0.1);
  box(B.painted, uc - hw - 0.1, uc + hw + 0.1, 0, 0.05, y1, y1 + 0.1);
  // timber casement cross
  box(B.timberDark, uc - 0.02, uc + 0.02, 0.0, 0.02, y0, y1);
  box(B.timberDark, uc - hw, uc + hw, 0.0, 0.02, y0 + (y1 - y0) * 0.62, y0 + (y1 - y0) * 0.62 + 0.04);
  box(B.terra, uc - hw - 0.12, uc + hw + 0.12, 0, 0.09, y0 - 0.06, y0);
}

function door(B: Builders, box: Box6, uc: number, w: number, rng: Rng): void {
  const hw = w / 2;
  const h = 2.12;
  const wood = rng() < 0.7 ? B.timber : B.timberDark;
  box(wood, uc - hw, uc + hw, -0.04, 0.0, 0.0, h);
  const leaves = w > 1.15 ? 2 : 1;
  const lw = w / leaves;
  for (let k = 0; k < leaves; k++) {
    const l0 = uc - hw + k * lw;
    for (let r = 0; r < 3; r++) {
      const py0 = 0.18 + r * 0.64;
      box(wood, l0 + 0.09, l0 + lw - 0.09, 0.0, 0.022, py0, py0 + 0.52);
    }
    box(B.ironB, l0 + lw * (k === 0 ? 0.85 : 0.15) - 0.015, l0 + lw * (k === 0 ? 0.85 : 0.15) + 0.015, 0.0, 0.06, 1.0, 1.06);
  }
  box(B.painted, uc - hw - 0.12, uc - hw, 0, 0.06, 0.0, h + 0.12);
  box(B.painted, uc + hw, uc + hw + 0.12, 0, 0.06, 0.0, h + 0.12);
  box(B.painted, uc - hw - 0.12, uc + hw + 0.12, 0, 0.06, h, h + 0.12);
  box(B.terra, uc - hw - 0.05, uc + hw + 0.05, 0, 0.34, 0.0, 0.11);
  // blank ceramic house-number tile (no names)
  box(B.ceramic, uc + hw + 0.2, uc + hw + 0.44, 0, 0.015, 1.55, 1.73);
}

function balcony(B: Builders, box: Box6, uc: number, y: number): void {
  windowUnit(B, box, uc, 0.85, y + 0.1, y + 2.15);
  box(B.painted, uc - 0.85, uc + 0.85, 0, 0.55, y - 0.1, y);
  box(B.ironB, uc - 0.85, uc + 0.85, 0.5, 0.54, y + 0.92, y + 0.96);
  for (let u = uc - 0.82; u <= uc + 0.83; u += 0.11) box(B.ironB, u - 0.007, u + 0.007, 0.515, 0.53, y, y + 0.93);
  box(B.ironB, uc - 0.86, uc - 0.84, 0.0, 0.54, y + 0.92, y + 0.96);
  box(B.ironB, uc + 0.84, uc + 0.86, 0.0, 0.54, y + 0.92, y + 0.96);
}

function carriageLantern(B: Builders, box: Box6, uc: number, y: number, out: LanternSpot[], e: EdgeInfo): void {
  box(B.ironB, uc - 0.015, uc + 0.015, 0, 0.26, y + 0.33, y + 0.36);
  box(B.ironB, uc - 0.04, uc + 0.04, 0, 0.02, y + 0.2, y + 0.42);
  box(B.lantern, uc - 0.07, uc + 0.07, 0.17, 0.31, y, y + 0.28);
  box(B.ironB, uc - 0.095, uc + 0.095, 0.145, 0.335, y + 0.28, y + 0.33);
  box(B.ironB, uc - 0.05, uc + 0.05, 0.19, 0.29, y + 0.33, y + 0.38);
  box(B.ironB, uc - 0.08, uc + 0.08, 0.16, 0.32, y - 0.04, y);
  const cx = e.p[0] + e.d[0] * uc + e.n[0] * 0.24;
  const cz = e.p[1] + e.d[1] * uc + e.n[1] * 0.24;
  out.push({ x: cx, y: y + 0.14, z: cz, hanging: false });
}

/** Detail one lane-facing facade edge: ground-floor grilles and doors, upper shutters and balconies, lanterns. */
function detailFacade(B: Builders, e: EdgeInfo, rng: Rng, lanterns: LanternSpot[]): void {
  const box = edgeBox(e);
  const L = e.len;
  if (L < 1.4) return;
  const bays = Math.max(1, Math.floor((L - 0.6) / 2.5));
  const step = L / bays;
  const twoStorey = e.H > 4.5;
  for (let b = 0; b < bays; b++) {
    const uc = step * (b + 0.5);
    const r = rng();
    if (r < 0.42) {
      windowUnit(B, box, uc, 0.95, 0.85, 1.95);
      if (rng() < 0.6) {
        shutter(B, box, uc - 0.46, uc - 0.01, 0.86, 1.94, 0.008);
        shutter(B, box, uc + 0.01, uc + 0.46, 0.86, 1.94, 0.008);
      }
      reja(B, box, uc, 0.95, 0.85, 1.95, 0.2);
    } else if (r < 0.62) {
      door(B, box, uc, rng() < 0.5 ? 1.0 : 1.4, rng);
    } else if (r < 0.78) {
      windowUnit(B, box, uc, 0.6, 1.25, 1.85);
      reja(B, box, uc, 0.6, 1.25, 1.85, 0.12);
    }
    if (twoStorey) {
      const r2 = rng();
      if (r2 < 0.55) {
        windowUnit(B, box, uc, 0.9, 3.55, 4.85);
        shutter(B, box, uc - 0.98, uc - 0.52, 3.55, 4.85, 0.01);
        shutter(B, box, uc + 0.52, uc + 0.98, 3.55, 4.85, 0.01);
      } else if (r2 < 0.75) {
        balcony(B, box, uc, 3.3);
      } else if (r2 < 0.85) {
        windowUnit(B, box, uc, 0.9, 3.55, 4.85);
        shutter(B, box, uc - 0.46, uc - 0.01, 3.56, 4.84, 0.06);
        shutter(B, box, uc + 0.01, uc + 0.46, 3.56, 4.84, 0.06);
      }
    }
    if (b % 3 === 1 && rng() < 0.7) carriageLantern(B, box, Math.min(L - 0.3, uc + step * 0.5), 2.25, lanterns, e);
  }
  // white downpipe at one end
  if (rng() < 0.4) box(B.painted, 0.12, 0.2, 0.02, 0.1, 0, e.H - 0.1);
}

/** Barrel-tile eave rising from the facade top back over the roof (seen from the lane as a pitched roof). */
function eave(B: Builders, e: EdgeInfo): void {
  const over = 0.42;
  const back = 1.7;
  const rise = 0.75;
  const y0 = e.H - 0.06;
  const P = (u: number, o: number): [number, number] => [e.p[0] + e.d[0] * u + e.n[0] * o, e.p[1] + e.d[1] * u + e.n[1] * o];
  const a = P(-0.05, over);
  const b = P(e.len + 0.05, over);
  const c = P(e.len + 0.05, -back);
  const d = P(-0.05, -back);
  const slope = Math.hypot(over + back, rise);
  B.roof.quadUV([a[0], y0, a[1]], [b[0], y0, b[1]], [c[0], y0 + rise, c[1]], [d[0], y0 + rise, d[1]], [0, 0], [e.len + 0.1, 0], [e.len + 0.1, slope], [0, slope]);
  // underside (painted soffit) so the eave is solid from below
  B.soffit.quad([b[0], y0 - 0.04, b[1]], [a[0], y0 - 0.04, a[1]], [d[0], y0 + rise - 0.04, d[1]], [c[0], y0 + rise - 0.04, c[1]]);
  // fascia row of tile ends
  const box = edgeBox(e);
  box(B.terra, -0.05, e.len + 0.05, over - 0.06, over, y0 - 0.12, y0);
}

/** Wall with a round-arched opening, extruded thick along the frame axis starting at along = a. */
export function archWall(f: Frame, a: number, halfW: number, y0: number, y1: number, open: number, spring: number, thick: number): THREE.BufferGeometry {
  const s = new THREE.Shape();
  s.moveTo(-halfW, y0);
  s.lineTo(-open, y0);
  s.lineTo(-open, spring);
  s.absarc(0, spring, open, Math.PI, 0, true);
  s.lineTo(open, y0);
  s.lineTo(halfW, y0);
  s.lineTo(halfW, y1);
  s.lineTo(-halfW, y1);
  s.lineTo(-halfW, y0);
  const g = new THREE.ExtrudeGeometry(s, { depth: thick, bevelEnabled: false, curveSegments: 28 });
  const [ox, oz] = toWorld(f, a, 0);
  const m = new THREE.Matrix4().makeBasis(new THREE.Vector3(f.az, 0, -f.ax), new THREE.Vector3(0, 1, 0), new THREE.Vector3(f.ax, 0, f.az));
  m.setPosition(ox, 0, oz);
  g.applyMatrix4(m);
  return g;
}

/** Oriented box in a frame (a along, c across). */
function fbox(mb: MeshBuilder, f: Frame, a0: number, a1: number, c0: number, c1: number, y0: number, y1: number): void {
  const [cx, cz] = toWorld(f, (a0 + a1) / 2, (c0 + c1) / 2);
  mb.obox(cx, cz, f.ax, f.az, a1 - a0, c1 - c0, y0, y1);
}

export function buildArchitecture(M: Mats): Architecture {
  const group = new THREE.Group();
  group.name = "architecture";
  const B: Builders = {
    stucco: new MeshBuilder(), painted: new MeshBuilder(), glass: new MeshBuilder(), timber: new MeshBuilder(), timberDark: new MeshBuilder(),
    ironG: new MeshBuilder(), ironB: new MeshBuilder(), terra: new MeshBuilder(), roof: new MeshBuilder(), lantern: new MeshBuilder(),
    ceramic: new MeshBuilder(), rubber: new MeshBuilder(), soffit: new MeshBuilder(),
  };
  const lanterns: LanternSpot[] = [];
  const climbers: ClimberSpot[] = [];
  const beds: BedSpot[] = [];
  const signs: Architecture["signs"] = [];

  // 1. Registry masses minus the clearance buffers.
  const buffers = clipBuffers();
  const regPolys: Polygon[] = REGISTRY.filter((b) => !b.passage || b.passage === "Calle Elena covered walkway").map((b) => [close(b.ring), ...b.holes.map(close)]);
  let masses: MultiPolygon = [];
  try {
    masses = polygonClipping.difference(polygonClipping.union(regPolys[0], ...regPolys.slice(1)), ...buffers);
  } catch (err) {
    console.warn("pilot: clipping failed", err);
    masses = regPolys.map((p) => p);
  }
  // keep heights from the registry part each mass mostly overlaps
  const heightAt = (x: number, z: number): number => {
    for (const b of REGISTRY) {
      if (pointInPoly(x, z, b.ring)) {
        const h = hashString(b.id) / 4294967296;
        return b.floors >= 2 ? 5.75 + h * 0.5 : b.floors === 1 ? 3.15 + h * 0.3 : 2.6;
      }
    }
    return 5.9;
  };

  for (const poly of masses) {
    const outer = poly[0] as P2[];
    if (Math.abs(signedArea(outer)) < 1.5) continue;
    let cx = 0;
    let cz = 0;
    for (const p of outer) {
      cx += p[0];
      cz += p[1];
    }
    cx /= outer.length;
    cz /= outer.length;
    // sample a point that is actually inside for the height lookup
    let H = heightAt(cx, cz);
    if (!pointInPoly(cx, cz, outer)) {
      const p0 = outer[0];
      const p1 = outer[1];
      H = heightAt((p0[0] + p1[0]) / 2 + 0.01, (p0[1] + p1[1]) / 2 + 0.01);
    }
    B.stucco.seed = (hashString(String(cx.toFixed(1))) % 997) / 997;
    const rings = poly.map((r, i) => {
      const ring = (r as P2[]).slice(0, -1);
      const area = signedArea(ring);
      const want = i === 0 ? area > 0 : area < 0;
      return want ? ring : ring.slice().reverse();
    });
    for (const ring of rings) {
      for (let i = 0; i < ring.length; i++) {
        const p = ring[i];
        const q = ring[(i + 1) % ring.length];
        const dx = q[0] - p[0];
        const dz = q[1] - p[1];
        const len = Math.hypot(dx, dz);
        if (len < 0.05) continue;
        const d: P2 = [dx / len, dz / len];
        const n: P2 = [d[1], -d[0]];
        // wall faces outward along n
        B.stucco.quad([q[0], -0.02, q[1]], [p[0], -0.02, p[1]], [p[0], H, p[1]], [q[0], H, q[1]], 0, -0.02);
        // classify by what lies just outside
        const mx = (p[0] + q[0]) / 2 + n[0] * 0.5;
        const mz = (p[1] + q[1]) / 2 + n[1] * 0.5;
        let kind: EdgeInfo["kind"] = "back";
        let lane: Lane | undefined;
        for (const l of LANES) {
          const pr = laneProject(l, mx, mz);
          if (pr.d < l.front + 0.6) {
            kind = "lane";
            lane = l;
          }
        }
        if (mx > DECK.x0 && mx < DECK.x1 && mz > DECK.z0 && mz < DECK.z1) kind = "pool";
        if (inRect(RECTS[0], mx, mz, 0.6) || inRect(RECTS[1], mx, mz, 0.8) || inRect(RECTS[3], mx, mz, 0.8)) kind = "back";
        const e: EdgeInfo = { p, q, d, n, len, H, kind, lane };
        if (kind === "lane" || kind === "pool") {
          const rng = mulberry32(hashString(p[0].toFixed(2) + "," + p[1].toFixed(2)));
          detailFacade(B, e, rng, lanterns);
          if (len > 0.8) eave(B, e);
          if (rng() < 0.35 && len > 2) climbers.push({ p, q, n, top: Math.min(H, 3.2) });
        }
      }
    }
    // roof cap
    try {
      B.painted.horizontal(rings[0], H, true, undefined, rings.slice(1));
    } catch {
      /* degenerate */
    }
  }

  // 2. Covered walkway (Calle Elena): side walls, ceiling, roof, portal and west arch, steps and ramp, platform.
  const W = WALK;
  const top = 6.15;
  const wl = WALK_LEN;
  fbox(B.stucco, W, 0, wl, -WALK_HW - 0.3, -WALK_HW, 0, top);
  fbox(B.stucco, W, 0, wl, WALK_HW, WALK_HW + 0.3, 0, top);
  fbox(B.painted, W, 0, wl, -WALK_HW, WALK_HW, WALK_CEIL, WALK_CEIL + 0.25);
  fbox(B.stucco, W, 0, wl, -WALK_HW - 0.3, WALK_HW + 0.3, top - 0.2, top);
  // cornice and beams under the ceiling
  for (const c of [-WALK_HW, WALK_HW - 0.07]) fbox(B.painted, W, 0, wl, c, c + 0.07, WALK_CEIL - 0.08, WALK_CEIL);
  for (let a = 1.5; a < wl; a += 2.2) fbox(B.timberDark, W, a, a + 0.14, -WALK_HW, WALK_HW, WALK_CEIL - 0.16, WALK_CEIL);
  // platform under the walkway floor (top face is drawn by the ground mesh)
  fbox(B.terra, W, 1.0, WALK_COURT.a1, -WALK_HW, 0.12, 0, WALK_FLOOR - 0.001);
  fbox(B.terra, W, 1.65, WALK_COURT.a1, 0.12, WALK_HW, 0, WALK_FLOOR - 0.001);
  fbox(B.terra, W, WALK_COURT.a0, WALK_COURT.a1, -WALK_COURT.hw, WALK_COURT.hw, 0, WALK_FLOOR - 0.001);
  // steps: terracotta treads, white nosings and risers
  const rise = WALK_FLOOR / 3;
  for (let k = 0; k < 2; k++) {
    const a0 = k * 0.5;
    fbox(B.painted, W, a0, a0 + 0.5, -WALK_HW, 0.12, 0, (k + 1) * rise - 0.03);
    fbox(B.terra, W, a0 + 0.04, a0 + 0.5, -WALK_HW, 0.12, (k + 1) * rise - 0.03, (k + 1) * rise);
    fbox(B.painted, W, a0, a0 + 0.04, -WALK_HW, 0.12, (k + 1) * rise - 0.03, (k + 1) * rise + 0.004);
  }
  fbox(B.painted, W, 1.0, 1.04, -WALK_HW, 0.12, WALK_FLOOR - 0.03, WALK_FLOOR + 0.004);
  // red studded ramp on the north share
  {
    const c0 = 0.12;
    const c1 = WALK_HW;
    const p00 = toWorld(W, 0, c0);
    const p01 = toWorld(W, 0, c1);
    const p10 = toWorld(W, 1.65, c0);
    const p11 = toWorld(W, 1.65, c1);
    B.rubber.quad([p00[0], 0.005, p00[1]], [p01[0], 0.005, p01[1]], [p11[0], WALK_FLOOR, p11[1]], [p10[0], WALK_FLOOR, p10[1]]);
    B.painted.quad([p00[0], 0, p00[1]], [p10[0], 0, p10[1]], [p10[0], WALK_FLOOR, p10[1]], [p00[0], 0.005, p00[1]]);
  }
  // east portal arch and the facade over it, west arch to the court
  const archGeoms: THREE.BufferGeometry[] = [];
  archGeoms.push(archWall(W, -0.3, WALK_HW + 0.3, 0, top, WALK_HW - 0.05, 2.25, 0.3));
  archGeoms.push(archWall(W, wl - 0.3, WALK_HW + 0.3, WALK_FLOOR - 0.01, top, 1.15, WALK_FLOOR + 1.95, 0.32));
  // court walls and the gates 36 / 34
  const ct = WALK_COURT;
  fbox(B.stucco, W, ct.a0, ct.a1 + 0.3, -ct.hw - 0.3, -ct.hw, 0, 3.4);
  fbox(B.stucco, W, ct.a0, ct.a1 + 0.3, ct.hw, ct.hw + 0.3, 0, 3.4);
  archGeoms.push(archWall(W, ct.a1, ct.hw + 0.3, 0, 3.4, 0.0001, 0.0, 0.3));
  for (const [c, label] of [[-1.05, "36"], [1.05, "34"]] as const) {
    fbox(B.timberDark, W, ct.a1 - 0.03, ct.a1, c - 0.55, c + 0.55, WALK_FLOOR, WALK_FLOOR + 1.95);
    for (let k = -0.5; k <= 0.51; k += 0.1) fbox(B.ironB, W, ct.a1 - 0.07, ct.a1 - 0.05, c + k - 0.008, c + k + 0.008, WALK_FLOOR, WALK_FLOOR + 1.95);
    fbox(B.ironB, W, ct.a1 - 0.08, ct.a1 - 0.04, c - 0.55, c + 0.55, WALK_FLOOR + 1.9, WALK_FLOOR + 1.96);
    fbox(B.ironB, W, ct.a1 - 0.08, ct.a1 - 0.04, c - 0.55, c + 0.55, WALK_FLOOR + 0.95, WALK_FLOOR + 0.99);
    const sp = toWorld(W, ct.a1 - 0.02, c);
    signs.push({ x: sp[0], y: WALK_FLOOR + 2.15, z: sp[1], nx: -W.ax, nz: -W.az, text: label, w: 0.26 });
  }
  climbers.push({ p: toWorld(W, ct.a0 + 0.2, ct.hw), q: toWorld(W, ct.a1 - 0.2, ct.hw), n: [-W.cx, -W.cz], top: 3.4 });
  climbers.push({ p: toWorld(W, ct.a1 - 0.2, -ct.hw), q: toWorld(W, ct.a0 + 0.2, -ct.hw), n: [W.cx, W.cz], top: 3.4 });
  // walkway side walls: panelled doors and louvred windows facing the passage
  for (const side of [-1, 1]) {
    const c = side * WALK_HW;
    const pA = toWorld(W, 0, c);
    const pB = toWorld(W, wl, c);
    const fwd = side > 0;
    const dd: P2 = fwd ? [W.ax, W.az] : [-W.ax, -W.az];
    const e: EdgeInfo = { p: fwd ? pA : pB, q: fwd ? pB : pA, d: dd, n: [dd[1], -dd[0]], len: wl, H: top, kind: "back" };
    const box = edgeBox(e);
    const yf = WALK_FLOOR;
    const rng = mulberry32(side > 0 ? 11 : 23);
    const spots = side > 0 ? [2.4, 5.0, 7.6] : [1.8, 4.6, 7.2];
    spots.forEach((u, i) => {
      const uu = u;
      if ((i + (side > 0 ? 0 : 1)) % 2 === 0) {
        const bx: Box6 = (mb, u0, u1, o0, o1, y0, y1) => box(mb, u0, u1, o0, o1, y0 + yf, y1 + yf);
        door(B, bx, uu, 1.3, rng);
      } else {
        windowUnit(B, ((mb, u0, u1, o0, o1, y0, y1) => box(mb, u0, u1, o0, o1, y0, y1)) as Box6, uu, 0.8, yf + 1.0, yf + 2.1);
        shutter(B, box, uu - 0.4, uu - 0.01, yf + 1.0, yf + 2.1, 0.01);
        shutter(B, box, uu + 0.01, uu + 0.4, yf + 1.0, yf + 2.1, 0.01);
      }
    });
  }
  // hanging lanterns down the walkway
  for (const a of [3.0, 7.0]) {
    const [x, z] = toWorld(W, a, 0);
    B.ironB.obox(x, z, W.ax, W.az, 0.012, 0.012, WALK_CEIL - 0.55, WALK_CEIL);
    B.lantern.obox(x, z, W.ax, W.az, 0.2, 0.2, WALK_CEIL - 0.88, WALK_CEIL - 0.6);
    B.ironB.obox(x, z, W.ax, W.az, 0.26, 0.26, WALK_CEIL - 0.6, WALK_CEIL - 0.55);
    B.ironB.obox(x, z, W.ax, W.az, 0.24, 0.24, WALK_CEIL - 0.92, WALK_CEIL - 0.88);
    lanterns.push({ x, y: WALK_CEIL - 0.75, z, hanging: true });
  }
  // walkway roof eave toward the lane, and the street sign by the portal
  {
    const p = toWorld(W, -0.3, WALK_HW + 0.3);
    const q = toWorld(W, -0.3, -WALK_HW - 0.3);
    const dx = q[0] - p[0];
    const dz = q[1] - p[1];
    const len = Math.hypot(dx, dz);
    const d: P2 = [dx / len, dz / len];
    eave(B, { p, q, d, n: [d[1], -d[0]], len, H: top, kind: "lane" });
    const sp = toWorld(W, -0.32, -WALK_HW + 0.1);
    signs.push({ x: sp[0], y: 2.55, z: sp[1], nx: -W.ax, nz: -W.az, text: "CALLE ELENA", w: 0.9 });
  }

  // 3. Calle Miguel covered passage.
  const Mg = MIGUEL;
  const mt = 6.05;
  fbox(B.stucco, Mg, 0, MIGUEL_LEN, -MIGUEL_HW - 0.3, -MIGUEL_HW, 0, mt);
  fbox(B.stucco, Mg, 0, MIGUEL_LEN, MIGUEL_HW, MIGUEL_HW + 0.3, 0, mt);
  fbox(B.painted, Mg, 0, MIGUEL_LEN, -MIGUEL_HW, MIGUEL_HW, MIGUEL_CEIL, MIGUEL_CEIL + 0.25);
  fbox(B.stucco, Mg, 0, MIGUEL_LEN, -MIGUEL_HW - 0.3, MIGUEL_HW + 0.3, mt - 0.2, mt);
  for (let a = 1.2; a < MIGUEL_LEN; a += 1.9) fbox(B.timberDark, Mg, a, a + 0.14, -MIGUEL_HW, MIGUEL_HW, MIGUEL_CEIL - 0.16, MIGUEL_CEIL);
  archGeoms.push(archWall(Mg, -0.3, MIGUEL_HW + 0.3, 0, mt, MIGUEL_HW - 0.1, 2.05, 0.3));
  archGeoms.push(archWall(Mg, MIGUEL_LEN - 0.3, MIGUEL_HW + 0.3, 0, mt, 1.1, 1.85, 0.3));
  {
    const [x, z] = toWorld(Mg, 3.4, 0);
    B.ironB.obox(x, z, Mg.ax, Mg.az, 0.012, 0.012, MIGUEL_CEIL - 0.5, MIGUEL_CEIL);
    B.lantern.obox(x, z, Mg.ax, Mg.az, 0.2, 0.2, MIGUEL_CEIL - 0.83, MIGUEL_CEIL - 0.55);
    B.ironB.obox(x, z, Mg.ax, Mg.az, 0.26, 0.26, MIGUEL_CEIL - 0.55, MIGUEL_CEIL - 0.5);
    B.ironB.obox(x, z, Mg.ax, Mg.az, 0.24, 0.24, MIGUEL_CEIL - 0.87, MIGUEL_CEIL - 0.83);
    lanterns.push({ x, y: MIGUEL_CEIL - 0.7, z, hanging: true });
    const p = toWorld(Mg, -0.3, -MIGUEL_HW - 0.3);
    const q = toWorld(Mg, -0.3, MIGUEL_HW + 0.3);
    const dx = q[0] - p[0];
    const dz = q[1] - p[1];
    const len = Math.hypot(dx, dz);
    const d: P2 = [dx / len, dz / len];
    eave(B, { p, q, d, n: [d[1], -d[0]], len, H: mt, kind: "lane" });
    const sp = toWorld(Mg, 1.6, MIGUEL_HW - 0.01);
    signs.push({ x: sp[0], y: 1.95, z: sp[1], nx: -Mg.cx, nz: -Mg.cz, text: "CALLE MIGUEL", w: 0.8 });
    // passage side doors
    for (const [a, c] of [[2.4, -MIGUEL_HW], [5.6, MIGUEL_HW]] as const) {
      const side = Math.sign(c);
      const pA = toWorld(Mg, 0, c);
      const pB = toWorld(Mg, MIGUEL_LEN, c);
      const fwd = side > 0;
      const dd: P2 = fwd ? [Mg.ax, Mg.az] : [-Mg.ax, -Mg.az];
      const e: EdgeInfo = { p: fwd ? pA : pB, q: fwd ? pB : pA, d: dd, n: [dd[1], -dd[0]], len: MIGUEL_LEN, H: mt, kind: "back" };
      door(B, edgeBox(e), fwd ? a : MIGUEL_LEN - a, 1.0, mulberry32(Math.round(a * 10)));
    }
  }
  // arch and tile canopy at the far end of the inner walk
  {
    const l = LANES.find((x) => x.id === "miguel-inner")!;
    const a = l.pts[l.pts.length - 2];
    const b = l.pts[l.pts.length - 1];
    const f: Frame = { ox: a[0], oz: a[1], ax: (b[0] - a[0]) / Math.hypot(b[0] - a[0], b[1] - a[1]), az: (b[1] - a[1]) / Math.hypot(b[0] - a[0], b[1] - a[1]), cx: 0, cz: 0 };
    f.cx = -f.az;
    f.cz = f.ax;
    const segLen = Math.hypot(b[0] - a[0], b[1] - a[1]);
    archGeoms.push(archWall(f, segLen - 0.6, 2.6, 0, 3.6, 0.85, 2.0, 0.35));
    // dark recess behind the arch opening
    fbox(B.timberDark, f, segLen + 0.4, segLen + 0.45, -1.0, 1.0, 0, 3.0);
    fbox(B.stucco, f, segLen - 0.25, segLen + 0.45, -1.0, -0.85, 0, 3.0);
    fbox(B.stucco, f, segLen - 0.25, segLen + 0.45, 0.85, 1.0, 0, 3.0);
    const p = toWorld(f, segLen - 0.6, 2.6);
    const q = toWorld(f, segLen - 0.6, -2.6);
    const dx = q[0] - p[0];
    const dz = q[1] - p[1];
    const len = Math.hypot(dx, dz);
    const d: P2 = [dx / len, dz / len];
    eave(B, { p, q, d, n: [d[1], -d[0]], len, H: 3.6, kind: "lane" });
  }

  // 4. Kerbs, garden walls and beds along every lane.
  const inMass = (x: number, z: number) => insideMasses(masses, x, z);
  const inPassage = (x: number, z: number) =>
    inRect(RECTS[1], x, z, 0.35) || inRect(RECTS[2], x, z, 0.35) || inRect(RECTS[3], x, z, 0.35) || inRect(RECTS[0], x, z, 0.1);
  for (const l of LANES) {
    let acc = 0;
    for (let i = 0; i + 1 < l.pts.length; i++) {
      const a = l.pts[i];
      const b = l.pts[i + 1];
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const d: P2 = [(b[0] - a[0]) / len, (b[1] - a[1]) / len];
      for (const side of [-1, 1]) {
        const n: P2 = [-d[1] * side, d[0] * side];
        const stepL = 0.3;
        let runK: number | null = null;
        let runW: number | null = null;
        const flushK = (end: number) => {
          if (runK === null) return;
          const s0 = runK;
          const s1 = end;
          const c0 = a[0] + d[0] * ((s0 + s1) / 2) + n[0] * (l.hw + 0.06);
          const c1 = a[1] + d[1] * ((s0 + s1) / 2) + n[1] * (l.hw + 0.06);
          B.painted.obox(c0, c1, d[0], d[1], s1 - s0, 0.12, 0, 0.2);
          runK = null;
        };
        const flushW = (end: number) => {
          if (runW === null) return;
          const s0 = runW;
          const s1 = end;
          if (s1 - s0 > 0.5) {
            const o = l.front + 0.13;
            const c0 = a[0] + d[0] * ((s0 + s1) / 2) + n[0] * o;
            const c1 = a[1] + d[1] * ((s0 + s1) / 2) + n[1] * o;
            const h = 1.85;
            B.stucco.obox(c0, c1, d[0], d[1], s1 - s0, 0.26, -0.02, h);
            B.painted.obox(c0, c1, d[0], d[1], s1 - s0 + 0.02, 0.32, h, h + 0.06);
            B.painted.obox(c0, c1, d[0], d[1], s1 - s0, 0.2, h + 0.06, h + 0.12);
            const pA: P2 = [a[0] + d[0] * s0 + n[0] * l.front, a[1] + d[1] * s0 + n[1] * l.front];
            const pB: P2 = [a[0] + d[0] * s1 + n[0] * l.front, a[1] + d[1] * s1 + n[1] * l.front];
            climbers.push({ p: pA, q: pB, n: [-n[0], -n[1]], top: h + 0.1 });
          }
          runW = null;
        };
        for (let s = 0; s < len; s += stepL) {
          const sm = s + stepL / 2;
          const kx = a[0] + d[0] * sm + n[0] * (l.hw + 0.06);
          const kz = a[1] + d[1] * sm + n[1] * (l.hw + 0.06);
          let kerbOk = !inMass(kx, kz) && !inPassage(kx, kz);
          for (const o of LANES) if (o !== l && laneProject(o, kx, kz).d < o.hw + 0.1) kerbOk = false;
          for (const r of RECTS) if (inRect(r, kx, kz, 0.05)) kerbOk = false;
          if (kx > DECK.x0 && kx < DECK.x1 && kz > DECK.z0 && kz < DECK.z1) kerbOk = false;
          if (kerbOk && runK === null) runK = s;
          if (!kerbOk) flushK(s);
          const wx = a[0] + d[0] * sm + n[0] * (l.front + 0.15);
          const wz = a[1] + d[1] * sm + n[1] * (l.front + 0.15);
          let wallOk = !inMass(wx, wz) && !inPassage(wx, wz) && !onPaving(wx, wz, 0.3);
          for (const o of LANES) if (o !== l && laneProject(o, wx, wz).d < o.front + 0.05) wallOk = false;
          if (Math.hypot(wx + 145.08, wz - 52.69) < 3.3) wallOk = false;
          if (wallOk && runW === null) runW = s;
          if (!wallOk) flushW(s);
          // beds between kerb and frontage
          const bo = (l.hw + 0.15 + l.front) / 2;
          const bx = a[0] + d[0] * sm + n[0] * bo;
          const bz = a[1] + d[1] * sm + n[1] * bo;
          if (kerbOk && !inMass(bx, bz) && !onPaving(bx, bz, 0.1) && Math.round(sm / stepL) % 2 === 0) {
            beds.push({ x: bx, z: bz, nx: n[0], nz: n[1], width: l.front - l.hw - 0.2, lane: l.id, s: acc + sm });
          }
        }
        flushK(len);
        flushW(len);
      }
      acc += len;
    }
  }
  // deck perimeter: low white wall with hedge on the south and east
  B.painted.obox((DECK.x0 + DECK.x1) / 2, DECK.z1 + 0.1, 1, 0, DECK.x1 - DECK.x0, 0.2, 0, 0.5);

  // 5. Meshes.
  const add = (mb: MeshBuilder, mat: THREE.Material, cast = true, name = "") => {
    if (!mb.vertexCount) return;
    const m = new THREE.Mesh(mb.build(), mat);
    m.castShadow = cast;
    m.receiveShadow = true;
    m.name = name;
    group.add(m);
  };
  add(B.stucco, M.stucco, true, "stucco");
  add(B.painted, M.painted, true, "painted");
  add(B.glass, M.glass, false, "glass");
  add(B.timber, M.timber, true, "timber");
  add(B.timberDark, M.timberDark, true, "timberDark");
  add(B.ironG, M.ironGreen, true, "ironG");
  add(B.ironB, M.ironBlack, true, "ironB");
  add(B.terra, M.terracotta, true, "terra");
  add(B.roof, M.roof, true, "roof");
  add(B.soffit, M.painted, false, "soffit");
  add(B.lantern, M.lantern, false, "lantern");
  add(B.ceramic, M.ceramicBlue, false, "ceramic");
  add(B.rubber, M.rubber, false, "rubber");
  for (const g of archGeoms) {
    const m = new THREE.Mesh(g, M.stucco);
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
  }
  void WALK_FLOOR;
  return { group, masses, lanterns, climbers, beds, signs };
}
