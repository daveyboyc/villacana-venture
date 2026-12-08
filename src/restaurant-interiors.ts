import * as THREE from "three";
import clipping from "polygon-clipping";
import spec from "../data/restaurant_interiors.json";
import skeleton from "../public/map/skeleton.json";
import { pointInRing, yawFromDirection } from "./geom";
import { poolAccess, poolGroundY, poolTerraceRing } from "./pool-levels";
import { siteY } from "./terrain";
import type { Vec2 } from "./types";

/**
 * Greybox for Bistro Enrique's and 90 Miles, cut into the existing main-pool
 * restaurant shell (registry 6364501UF1366S). The owner marked both rooms to
 * fill the pool-front block and meet on one shared wall. Exact metres are still
 * inferred from that ring. One metre is one world unit. Local +Z faces the bar;
 * local +X is to the right of someone facing the bar.
 */

type Host = { id: string; ring: Vec2[]; holes?: Vec2[][] };
type EdgeHit = { i: number; t: number; d: number; point: Vec2 };
type Frame = { origin: Vec2; x: Vec2; z: Vec2 };
type Anchor = {
  id: string;
  venue: "90miles" | "enriques";
  kind: string;
  world: { x: number; y: number; z: number };
  local: { x: number; y: number; z: number };
  yaw: number;
  size: { x: number; y: number; z: number };
  confidence: "inferred" | "placeholder";
  notes: string;
};
type Venue = {
  id: "90miles" | "enriques";
  name: string;
  frame: Frame;
  room: Vec2[];
  floor: Vec2[];
  doorEdge: Vec2[];
  nearDoor: Vec2[] | null;
  bar: { at: Vec2; yaw: number; size: [number, number, number]; local: Vec2 };
  backbar: { at: Vec2; yaw: number; size: [number, number, number]; local: Vec2 };
  stage: { at: Vec2; yaw: number; size: [number, number, number]; ring: Vec2[] } | null;
  column: Vec2 | null;
  columnDiameter: number;
  tables: { at: Vec2; local: Vec2 }[];
  stools: { at: Vec2 }[];
  pendants: { at: Vec2 }[];
  piano: { at: Vec2; yaw: number } | null;
  balcony: Vec2[];
  frontGlazing: { a: Vec2; b: Vec2 }[];
  notes: string[];
  publicRing: Vec2[];
  publicBox: { x0: number; z0: number; w: number; d: number; s: number };
  service: Vec2[][];
  fitted: { width: number; depth: number; bar: number; dining?: number; extentWidth: number; extentDepth: number };
  hall: Hall | null;
};
type Hall = {
  floor: Vec2[];
  door: [Vec2, Vec2];
  arch: [Vec2, Vec2];
  walls: Vec2[][];
  toilets: { id: string; at: Vec2; yaw: number; size: [number, number, number] }[];
};
type Shell = { id: string; parts: { ring: Vec2[]; holes: Vec2[][] }[] };
type Layout = {
  version: string;
  hostBase: Vec2;
  mass: Shell;
  wing: Shell | null;
  venues: Venue[];
  anchors: Anchor[];
  rails: Vec2[][];
  openings: Vec2[][];
  floors: { id: string; ring: Vec2[] }[];
  facade: Vec2[];
  windows: { venue: "90miles" | "enriques"; a: Vec2; b: Vec2 }[];
  canopy: Vec2[][];
  canopyDepth: number;
  notes: string[];
};

const HOSTS = spec.hosts;
const WALL = spec.shell.wall;
const CEILING = spec.shell.ceiling;
const DOOR = spec.shell.doorClear;
const buildings = (skeleton as unknown as { buildings: Host[] }).buildings;
const byId = new Map(buildings.map((b) => [b.id, b]));

const sub = (a: Vec2, b: Vec2): Vec2 => [a[0] - b[0], a[1] - b[1]];
const add = (a: Vec2, b: Vec2, k = 1): Vec2 => [a[0] + b[0] * k, a[1] + b[1] * k];
const mul = (a: Vec2, k: number): Vec2 => [a[0] * k, a[1] * k];
const dot = (a: Vec2, b: Vec2) => a[0] * b[0] + a[1] * b[1];
const len = (a: Vec2) => Math.hypot(a[0], a[1]);
const unit = (a: Vec2): Vec2 => { const n = len(a) || 1; return [a[0] / n, a[1] / n]; };
const lerp = (a: Vec2, b: Vec2, t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const dist = (a: Vec2, b: Vec2) => Math.hypot(a[0] - b[0], a[1] - b[1]);

function dedupe(ring: Vec2[]): Vec2[] {
  const out: Vec2[] = [];
  for (const p of ring) if (!out.length || dist(out[out.length - 1], p) > 0.01) out.push(p);
  if (out.length > 1 && dist(out[0], out[out.length - 1]) < 0.01) out.pop();
  return out;
}

function closestEdge(ring: Vec2[], p: Vec2): EdgeHit {
  let best: EdgeHit = { i: 0, t: 0, d: Infinity, point: ring[0] };
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length];
    const dx = b[0] - a[0], dz = b[1] - a[1], l2 = dx * dx + dz * dz || 1;
    const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / l2));
    const point: Vec2 = [a[0] + dx * t, a[1] + dz * t];
    const d = dist(p, point);
    if (d < best.d) best = { i, t, d, point };
  }
  return best;
}

/** Doorway that starts inside the room and runs past the shell face, so a boolean cut opens the wall. */
function doorTongue(room: Vec2[], a: Vec2, b: Vec2): Vec2[] {
  const n = outwardOf(room, a, b);
  return [add(a, n, -0.7), add(b, n, -0.7), add(b, n, 1.3), add(a, n, 1.3)];
}

function outwardOf(room: Vec2[], a: Vec2, b: Vec2): Vec2 {
  const e = unit(sub(b, a));
  let n: Vec2 = [-e[1], e[0]];
  const m = lerp(a, b, 0.5);
  if (pointInRing(m[0] + n[0] * 0.2, m[1] + n[1] * 0.2, room)) n = mul(n, -1);
  return n;
}

function cutSolid(ring: Vec2[], holes: Vec2[][], cuts: Vec2[][]): { ring: Vec2[]; holes: Vec2[][] }[] {
  if (!cuts.length) return [{ ring, holes }];
  const polys = clipping.difference([ring, ...holes], ...cuts.map((c) => [c]));
  const parts = polys.map((poly) => ({ ring: dedupe(poly[0] as Vec2[]), holes: (poly.slice(1) as Vec2[][]).map((h) => dedupe(h as Vec2[])) }));
  if (!parts.length || parts.some((p) => p.ring.length < 3)) throw new Error("restaurant shell cut produced an empty wall");
  return parts;
}

function world(frame: Frame, x: number, z: number): Vec2 {
  return [frame.origin[0] + frame.x[0] * x + frame.z[0] * z, frame.origin[1] + frame.x[1] * x + frame.z[1] * z];
}
function localOf(frame: Frame, p: Vec2): Vec2 {
  const d = sub(p, frame.origin);
  return [dot(d, frame.x), dot(d, frame.z)];
}
function rect(frame: Frame, x0: number, x1: number, z0: number, z1: number): Vec2[] {
  return [world(frame, x0, z0), world(frame, x1, z0), world(frame, x1, z1), world(frame, x0, z1)];
}
function yawOf(forward: Vec2): number {
  return Math.atan2(forward[0], forward[1]);
}

/** Mesh yaw whose local +X (the socket width) runs along `dir`. */
function yawWidthAlong(dir: Vec2): number {
  const u = unit(dir);
  return Math.atan2(-u[1], u[0]);
}

function insideHost(p: Vec2, host: Host): boolean {
  return pointInRing(p[0], p[1], host.ring) && !(host.holes ?? []).some((h) => pointInRing(p[0], p[1], h));
}

function inwardNormal(ring: Vec2[], i: number): Vec2 {
  const a = ring[i], b = ring[(i + 1) % ring.length];
  const edge = unit(sub(b, a));
  let n: Vec2 = [-edge[1], edge[0]];
  const m = lerp(a, b, 0.5);
  if (!pointInRing(m[0] + n[0] * 0.35, m[1] + n[1] * 0.35, ring)) n = [-n[0], -n[1]];
  return n;
}

function doorOn(room: Vec2[], edge: number, from: number, to: number): [Vec2, Vec2] {
  const a = room[edge], b = room[(edge + 1) % room.length];
  return [lerp(a, b, from), lerp(a, b, to)];
}

function expectEdge(host: Host, index: number, sample: Vec2, what: string): void {
  const a = host.ring[index], b = host.ring[(index + 1) % host.ring.length];
  const hit = closestEdge([a, b], sample);
  if (hit.d > 0.4) throw new Error(`${what} is no longer registry edge ${index} (off by ${hit.d.toFixed(2)} m). The shell moved; do not keep the old room.`);
}

function ringArea(ring: Vec2[]): number {
  let a = 0;
  for (let i = 0; i < ring.length; i++) {
    const p = ring[i], q = ring[(i + 1) % ring.length];
    a += p[0] * q[1] - q[0] * p[1];
  }
  return a / 2;
}

function largestRing(multi: Vec2[][][]): Vec2[] {
  let best: Vec2[] = [];
  let bestA = 0;
  for (const poly of multi) {
    const ring = dedupe(poly[0] as Vec2[]);
    const area = Math.abs(ringArea(ring));
    if (area > bestA) { best = ring; bestA = area; }
  }
  if (best.length < 3) throw new Error("restaurant extent cut produced an empty room");
  return best;
}

function multiArea(multi: Vec2[][][]): number {
  let best = 0;
  for (const poly of multi) best = Math.max(best, Math.abs(ringArea(poly[0] as Vec2[])));
  return best;
}

/**
 * Move edges that lie on the shell in by the wall thickness. The cut is a strip
 * along that edge only, so a concave corner cannot slice away the shared wall.
 */
function insetShellEdges(ring: Vec2[], host: Host, amount: number): Vec2[] {
  let acc: Vec2[][][] = [[ring]];
  for (let pass = 0; pass < 24; pass++) {
    const current = largestRing(acc);
    let cut = false;
    for (let i = 0; i < current.length; i++) {
      const a = current[i], b = current[(i + 1) % current.length];
      const edgeLen = dist(a, b);
      if (edgeLen < 0.2) continue;
      const onShell = [0.25, 0.5, 0.75].every((t) => closestEdge(host.ring, lerp(a, b, t)).d < 0.05);
      if (!onShell) continue;
      const along = unit(sub(b, a));
      const left: Vec2 = [-along[1], along[0]];
      const prev = multiArea(acc);
      let best: Vec2[][][] | null = null;
      let bestLoss = -1;
      for (const inn of [left, mul(left, -1)]) {
        const a0 = add(a, along, -amount);
        const b0 = add(b, along, amount);
        const strip = [a0, b0, add(b0, inn, amount + 0.02), add(a0, inn, amount + 0.02)];
        const next = clipping.difference(acc, [[strip]]) as Vec2[][][];
        const loss = prev - (next.length ? multiArea(next) : 0);
        if (loss > 0.02 && loss < edgeLen * amount * 3 + 1 && loss > bestLoss) { best = next; bestLoss = loss; }
      }
      if (!best) continue;
      acc = best;
      cut = true;
      break;
    }
    if (!cut) break;
  }
  return largestRing(acc);
}

function inwardReach(host: Host, origin: Vec2, dir: Vec2, cap: number): number {
  let got = 0;
  for (let d = 0.4; d <= cap + 0.01; d += 0.2) {
    if (!insideHost(add(origin, dir, d), host)) break;
    got = d;
  }
  return got;
}

/**
 * Both public rooms fill the pool front of the shell and meet on a shared wall.
 * 90 Miles keeps the end at edge 19. Enrique's keeps the end at edge 27.
 */
function buildFrontage(host: Host, wing: Host | null): [Venue, Venue] {
  const extent = spec.extent;
  const edges = extent.frontEdges;
  for (let k = 0; k < edges.length - 1; k++) {
    if (edges[k + 1] !== edges[k] + 1) throw new Error("restaurant front edges must be one continuous run");
  }
  expectEdge(host, spec.venues["90miles"].frontEdge, [-10.53, 66.1], "90 Miles front");
  expectEdge(host, spec.venues.enriques.frontEdges[0], [-34.9, 78.36], "Enrique front");
  const chain: Vec2[] = edges.map((i) => host.ring[i]);
  chain.push(host.ring[(edges[edges.length - 1] + 1) % host.ring.length]);
  const cum = [0];
  for (let i = 1; i < chain.length; i++) cum.push(cum[i - 1] + dist(chain[i - 1], chain[i]));
  const total = cum[cum.length - 1];
  const slabs: Vec2[][] = [];
  for (let i = 0; i < edges.length; i++) {
    const a = chain[i], b = chain[i + 1];
    const n = inwardNormal(host.ring, edges[i]);
    const along = unit(sub(b, a));
    const far = Math.min(extent.depthCap, Math.max(inwardReach(host, lerp(a, b, 0.5), n, extent.depthCap), inwardReach(host, a, n, extent.depthCap), inwardReach(host, b, n, extent.depthCap)));
    if (far < WALL + 1.2) continue;
    const a0 = add(a, along, -1.5), b0 = add(b, along, 1.5);
    slabs.push([add(a0, n, WALL), add(b0, n, WALL), add(b0, n, far), add(a0, n, far)]);
  }
  if (!slabs.length) throw new Error("restaurant frontage has no usable depth");
  let acc = [[slabs[0]]] as Vec2[][][];
  for (const slab of slabs.slice(1)) acc = clipping.union(acc, [[slab]]) as Vec2[][][];
  const band = clipping.intersection(acc, [[host.ring]]) as Vec2[][][];
  const splitAt = Math.max(0.05, Math.min(0.95, extent.splitAlong)) * total;
  let seg = 0;
  while (seg < cum.length - 2 && cum[seg + 1] < splitAt) seg++;
  const span = cum[seg + 1] - cum[seg] || 1;
  const split = lerp(chain[seg], chain[seg + 1], (splitAt - cum[seg]) / span);
  const tangent = unit(sub(chain[seg + 1], chain[seg]));
  const half = (sign: number): Vec2[] => {
    const ortho: Vec2 = [-tangent[1], tangent[0]];
    const shift = add(split, tangent, sign * (WALL / 2));
    const back = mul(tangent, sign);
    const big = 200;
    return [add(shift, ortho, -big), add(add(shift, ortho, big), back, 0), add(add(shift, ortho, big), back, big), add(add(shift, ortho, -big), back, big)];
  };
  // sign -1 keeps the 90 Miles end (against the front tangent). +1 keeps Enrique's end.
  // Inset after the split so the shared wall, which is not on the shell, keeps its thickness.
  const milesRing = insetShellEdges(largestRing(clipping.intersection(band, [[half(-1)]]) as Vec2[][][]), host, WALL);
  const enriqueRing = insetShellEdges(largestRing(clipping.intersection(band, [[half(1)]]) as Vec2[][][]), host, WALL);
  return [
    furnish("90miles", milesRing, chain),
    furnish("enriques", enriqueRing, chain, wing),
  ];
}

/** Open polyline of the pool front, edges 19–27. Not closed back on itself. */
function facadeOf(host: Host): Vec2[] {
  const edges = spec.extent.frontEdges;
  const chain: Vec2[] = edges.map((i) => host.ring[i]);
  chain.push(host.ring[(edges[edges.length - 1] + 1) % host.ring.length]);
  return chain;
}

function alongFacade(chain: Vec2[], p: Vec2): number {
  let best = Infinity;
  for (let i = 0; i < chain.length - 1; i++) best = Math.min(best, closestEdge([chain[i], chain[i + 1]], p).d);
  return best;
}

const KINK = 40 * Math.PI / 180;

function headingOf(a: Vec2, b: Vec2): number {
  return Math.atan2(b[0] - a[0], -(b[1] - a[1]));
}

function turnAbs(a: number, b: number): number {
  let d = Math.abs(a - b) % (Math.PI * 2);
  if (d > Math.PI) d = Math.PI * 2 - d;
  return d;
}

/** Wall edges of the front that continue the run. The short returns, which head about 70° off it, are not part of the line. */
function balconyEdges(chain: Vec2[]): [Vec2, Vec2][] {
  const edges = [] as { a: Vec2; b: Vec2; h: number }[];
  for (let i = 0; i < chain.length - 1; i++) edges.push({ a: chain[i], b: chain[i + 1], h: headingOf(chain[i], chain[i + 1]) });
  return edges.filter((edge, i) => {
    const prev = edges[i - 1], next = edges[i + 1];
    const offPrev = !!prev && turnAbs(prev.h, edge.h) > KINK;
    const offNext = !!next && turnAbs(edge.h, next.h) > KINK;
    if (prev && next) return !(offPrev && offNext);
    return !(offPrev || offNext);
  }).map((edge) => [edge.a, edge.b]);
}

/** Drop a doorway out of a wall span so the window run stays one line with a gap at each door. */
function subtractDoor(a: Vec2, b: Vec2, doors: Vec2[][]): [Vec2, Vec2][] {
  const edgeLen = dist(a, b);
  const dir = unit(sub(b, a));
  const at = (t: number): Vec2 => add(a, dir, t);
  const gaps: [number, number][] = [];
  for (const door of doors) {
    const h0 = closestEdge([a, b], door[0]);
    const h1 = closestEdge([a, b], door[1]);
    if (h0.d > 0.8 || h1.d > 0.8) continue;
    gaps.push([Math.min(h0.t, h1.t) * edgeLen - 0.05, Math.max(h0.t, h1.t) * edgeLen + 0.05]);
  }
  gaps.sort((p, q) => p[0] - q[0]);
  const spans: [Vec2, Vec2][] = [];
  let cursor = 0.12;
  for (const [g0, g1] of gaps) {
    if (g0 > cursor + 0.35) spans.push([at(cursor), at(g0)]);
    cursor = Math.max(cursor, g1);
  }
  if (edgeLen - 0.08 > cursor + 0.35) spans.push([at(cursor), at(edgeLen - 0.08)]);
  return spans;
}

function windowSpans(venues: Venue[], facade: Vec2[]): Layout["windows"] {
  const doors = venues.flatMap((v) => [v.doorEdge, ...(v.hall ? [v.hall.door] : [])]);
  const out: Layout["windows"] = [];
  const nearest = (p: Vec2): Venue => venues.reduce((best, venue) => {
    const d = pointInRing(p[0], p[1], venue.room) ? 0 : closestEdge(venue.room, p).d;
    return d < best.d ? { venue, d } : best;
  }, { venue: venues[0], d: Infinity }).venue;
  for (const [a, b] of balconyEdges(facade)) {
    const steps = Math.max(2, Math.ceil(dist(a, b) / 0.5));
    let run: { venue: Venue; t0: number } | null = null;
    const cuts: [Venue, number, number][] = [];
    for (let k = 0; k <= steps; k++) {
      const t = k / steps;
      const venue = nearest(lerp(a, b, t));
      if (!run) run = { venue, t0: 0 };
      else if (venue.id !== run.venue.id) {
        cuts.push([run.venue, run.t0, t]);
        run = { venue, t0: t };
      }
    }
    if (run) cuts.push([run.venue, run.t0, 1]);
    for (const [venue, t0, t1] of cuts) {
      for (const span of subtractDoor(lerp(a, b, t0), lerp(a, b, t1), doors)) out.push({ venue: venue.id, a: span[0], b: span[1] });
    }
  }
  if (!venues.every((v) => out.some((w) => w.venue === v.id))) throw new Error("balcony window line does not reach both restaurants");
  return out;
}

/** Outward from the shell, even when the edge is a chord across a dropped notch. */
function awayFrom(host: Host, a: Vec2, b: Vec2): Vec2 {
  const e = unit(sub(b, a));
  let n: Vec2 = [-e[1], e[0]];
  const mid = lerp(a, b, 0.5);
  const c = host.ring.reduce((s, p) => [s[0] + p[0], s[1] + p[1]] as Vec2, [0, 0] as Vec2).map((v) => v / host.ring.length) as Vec2;
  if (dot(n, sub(mid, c)) < 0) n = mul(n, -1);
  return n;
}

/** One covering outside each balcony edge. A short overlap joins a gentle corner and is too short to spike at a return. */
function canopyBand(host: Host): Vec2[][] {
  let acc: Vec2[][][] | null = null;
  for (const [a, b] of balconyEdges(facadeOf(host))) {
    const n = awayFrom(host, a, b);
    const along = unit(sub(b, a));
    const a0 = add(a, along, -0.05);
    const b0 = add(b, along, 0.05);
    const quad = [add(a0, n, 0.06), add(b0, n, 0.06), add(b0, n, spec.canopy.depth), add(a0, n, spec.canopy.depth)];
    acc = acc ? clipping.union(acc, [[quad]]) as Vec2[][][] : [[quad]];
  }
  const rings = (acc ?? []).map((poly) => dedupe(poly[0] as Vec2[])).filter((ring) => ring.length >= 4);
  if (!rings.length) throw new Error("balcony canopy has no front");
  return rings;
}

function frameOf(room: Vec2[], chain: Vec2[]): Frame {
  const c = room.reduce((s, p) => [s[0] + p[0], s[1] + p[1]] as Vec2, [0, 0] as Vec2).map((n) => n / room.length) as Vec2;
  const hit = closestEdge(chain, c);
  let z = unit(sub(c, hit.point));
  if (len(sub(c, hit.point)) < 0.3) z = [0, 1];
  return { origin: hit.point, x: [-z[1], z[0]], z };
}

function frontEdgesOf(room: Vec2[], chain: Vec2[]): number[] {
  const out: number[] = [];
  for (let i = 0; i < room.length; i++) {
    const a = room[i], b = room[(i + 1) % room.length];
    if (dist(a, b) < 1.5) continue;
    if (closestEdge(chain, lerp(a, b, 0.5)).d > 1.4) continue;
    out.push(i);
  }
  return out;
}

function edgeSamples(ring: Vec2[], step = 0.5): Vec2[] {
  const out: Vec2[] = [];
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length];
    const n = Math.max(1, Math.ceil(dist(a, b) / step));
    for (let k = 0; k < n; k++) out.push(lerp(a, b, k / n));
  }
  return out;
}

function ringInside(ring: Vec2[], room: Vec2[]): boolean {
  if (!edgeSamples(ring).every((p) => pointInRing(p[0], p[1], room))) return false;
  const outside = clipping.difference([[ring]], [[room]]) as Vec2[][][];
  const leaked = outside.reduce((sum, poly) => sum + Math.abs(ringArea(poly[0] as Vec2[])), 0);
  return leaked < 0.05;
}

const doorBlockedBuildings = () => buildings.filter((b) => b.id.startsWith("6364501UF1366S_") && b.id !== HOSTS.mass && b.id !== HOSTS.enriqueWing && b.id !== HOSTS.terrace);

/** True when a doorway at t on this edge opens onto the terrace rather than another solid part. */
function edgeOpensClear(room: Vec2[], a: Vec2, b: Vec2, t: number): boolean {
  const mid = lerp(a, b, t);
  const n = outwardOf(room, a, b);
  const side = unit(sub(b, a));
  const blocked = doorBlockedBuildings();
  for (const along of [-DOOR / 2, 0, DOOR / 2]) {
    for (const out of [0.45, 0.9, 1.3]) {
      const p = add(add(mid, side, along), n, out);
      if (blocked.some((block) => pointInRing(p[0], p[1], block.ring))) return false;
    }
  }
  return true;
}

/** Local z of the longest pool-front edge overlapping [x0, x1]. The near wall sits just inside it. */
function frontZInSpan(frame: Frame, room: Vec2[], fronts: number[], x0: number, x1: number): number | null {
  let bestLen = 0;
  let bestZ: number | null = null;
  for (const i of fronts) {
    const la = localOf(frame, room[i]);
    const lb = localOf(frame, room[(i + 1) % room.length]);
    const xA = Math.min(la[0], lb[0]);
    const xB = Math.max(la[0], lb[0]);
    const lo = Math.max(xA, x0);
    const hi = Math.min(xB, x1);
    const overlap = hi - lo;
    if (overlap < 1.4 || Math.abs(lb[0] - la[0]) < 0.4) continue;
    const tx = (((lo + hi) / 2) - la[0]) / (lb[0] - la[0]);
    const z = la[1] + (lb[1] - la[1]) * Math.max(0, Math.min(1, tx));
    if (overlap > bestLen) { bestLen = overlap; bestZ = z; }
  }
  return bestZ;
}

/**
 * Largest uniform scale of a width×depth plan inside the marked extent.
 * The near edge stays on the pool front, so the entrance is the near wall
 * and the bar stays on the far wall. Lowest near-edge, then the left, wins.
 */
function fitPublic(frame: Frame, room: Vec2[], fronts: number[], canonW: number, canonD: number, step = 0.5): { x0: number; z0: number; s: number } | null {
  const locals = room.map((p) => localOf(frame, p));
  const xMin = Math.min(...locals.map((p) => p[0]));
  const xMax = Math.max(...locals.map((p) => p[0]));
  const zMin = Math.min(...locals.map((p) => p[1]));
  const zMax = Math.max(...locals.map((p) => p[1]));
  const sHi = Math.min((xMax - xMin) / canonW, (zMax - zMin) / canonD);
  for (let s = Math.floor(sHi * 20) / 20; s >= 0.7; s = Math.round((s - 0.05) * 1000) / 1000) {
    const w = canonW * s, d = canonD * s;
    if (w > xMax - xMin + 0.01 || d > zMax - zMin + 0.01) continue;
    for (let x0 = xMin; x0 <= xMax - w + 0.02; x0 += step) {
      const frontZ = frontZInSpan(frame, room, fronts, x0, x0 + w);
      if (frontZ == null) continue;
      for (const z0 of [frontZ + 0.05, frontZ + 0.35, frontZ + 0.7]) {
        if (z0 < zMin - 0.05 || z0 + d > zMax + 0.05) continue;
        if (ringInside(rect(frame, x0, x0 + w, z0, z0 + d), room)) return { x0, z0, s };
      }
    }
  }
  return null;
}

/** Turn the plan a little, keeping the bar inland and the entrance on the pool front. */
function orientPublic(room: Vec2[], chain: Vec2[], canonW: number, canonD: number): { frame: Frame; x0: number; z0: number; s: number } {
  const base = frameOf(room, chain);
  const fronts = frontEdgesOf(room, chain);
  let best: { frame: Frame; x0: number; z0: number; s: number } | null = null;
  for (let deg = -50; deg <= 50; deg += 5) {
    const a = deg * Math.PI / 180;
    const z: Vec2 = [base.z[0] * Math.cos(a) - base.z[1] * Math.sin(a), base.z[0] * Math.sin(a) + base.z[1] * Math.cos(a)];
    const frame: Frame = { origin: base.origin, z, x: [-z[1], z[0]] };
    const fit = fitPublic(frame, room, fronts, canonW, canonD, 0.4);
    if (fit && (!best || fit.s > best.s + 0.001)) best = { frame, ...fit };
  }
  if (!best) throw new Error("proportional public room does not fit the marked extent");
  const refined = fitPublic(best.frame, room, fronts, canonW, canonD, 0.25);
  return refined && refined.s >= best.s - 0.001 ? { frame: best.frame, ...refined } : best;
}

function furnish(id: "90miles" | "enriques", room: Vec2[], chain: Vec2[], wing: Host | null = null): Venue {
  const miles = id === "90miles";
  const v = miles ? spec.venues["90miles"] : spec.venues.enriques;
  const plan = v.plan;
  const oriented = orientPublic(room, chain, plan.width, plan.depth);
  const frame = oriented.frame;
  const locals = room.map((p) => localOf(frame, p));
  const extentWidth = Math.max(...locals.map((p) => p[0])) - Math.min(...locals.map((p) => p[0]));
  const extentDepth = Math.max(...locals.map((p) => p[1])) - Math.min(...locals.map((p) => p[1]));
  const fittedBox = oriented;
  const s = fittedBox.s;
  const x0 = fittedBox.x0;
  const z0 = fittedBox.z0;
  const width = plan.width * s;
  const depth = plan.depth * s;
  const publicRing = rect(frame, x0, x0 + width, z0, z0 + depth);
  const dining = miles ? 0 : spec.venues.enriques.plan.dining * s;
  const barRoomW = miles ? width : spec.venues.enriques.plan.barRoom * s;
  const back = v.backbarDepth * s, aisle = v.serviceAisle * s, barD = v.barDepth * s;
  const margin = 0.35 * s;
  const barLen = (miles ? spec.venues["90miles"].plan.barLength : spec.venues.enriques.plan.barLength) * s;
  const barX = x0 + barRoomW / 2;
  const barZ = z0 + depth - margin - back - aisle - barD / 2;
  const fronts = frontEdgesOf(room, chain);
  if (!fronts.length) throw new Error(`${id} lost its pool front`);
  const wingAt = wing ? wing.ring.reduce((s, p) => [s[0] + p[0], s[1] + p[1]] as Vec2, [0, 0] as Vec2).map((n) => n / wing.ring.length) as Vec2 : null;
  const opensClear = (a: Vec2, b: Vec2, t: number) => edgeOpensClear(room, a, b, t);
  let doorI = -1;
  let doorT = 0.5;
  let doorFrac = 0.2;
  let doorScore = Infinity;
  const entranceX = miles ? x0 + width / 2 : barX;
  const want = world(frame, entranceX, z0);
  const xLo = x0, xHi = x0 + barRoomW;
  for (const relaxed of [false, true]) {
    doorScore = Infinity;
    doorI = -1;
    for (const i of fronts) {
      const a = room[i], b = room[(i + 1) % room.length];
      const edgeLen = dist(a, b);
      const frac = Math.min(0.45, (DOOR / edgeLen) / 2);
      const samples = edgeLen > DOOR + 1
        ? Array.from({ length: 18 }, (_, k) => frac + 0.02 + (k / 17) * (1 - 2 * frac - 0.04))
        : [0.5];
      for (const t of samples) {
        if (!opensClear(a, b, t)) continue;
        const mid = lerp(a, b, t);
        const local = localOf(frame, mid);
        if (!relaxed && (local[0] < xLo + DOOR / 2 || local[0] > xHi - DOOR / 2)) continue;
        if (!relaxed && (local[1] > z0 + 1.1 || local[1] < z0 - 3.2)) continue;
        const prefer = dist(mid, want) + (wingAt ? dist(mid, wingAt) * 0.15 : 0);
        if (prefer < doorScore) { doorScore = prefer; doorI = i; doorT = t; doorFrac = frac; }
      }
    }
    if (doorI >= 0) break;
  }
  if (doorI < 0) throw new Error(`${id} terrace door is blocked by another part of the shell`);
  const doorEdge = doorOn(room, doorI, doorT - doorFrac, doorT + doorFrac);
  const publicFloor = entranceThreshold(frame, room, publicRing, doorEdge, x0, z0, width);
  // The aerial puts the car park on Calle Pintor Picasso, beside 90 Miles. Enrique's half of this shell
  // has no exterior face onto that side: the only clear back edge opens west, toward the next roof.
  const nearDoor: [Vec2, Vec2] | null = null;
  const notes = [
    miles
      ? `Public room is the 12 × 8 m plan scaled by ${s.toFixed(2)} to ${width.toFixed(2)} × ${depth.toFixed(2)} m. The marked extent is ${extentWidth.toFixed(2)} × ${extentDepth.toFixed(2)} m. Leftover floor is back-of-house, not extra seating.`
      : `Public room is the 17 × 8 m plan (12 m bar room and 5 m dining room) scaled by ${s.toFixed(2)} to ${width.toFixed(2)} × ${depth.toFixed(2)} m. The marked extent is ${extentWidth.toFixed(2)} × ${extentDepth.toFixed(2)} m. Leftover floor is back-of-house.`,
    miles
      ? "Facing the far wall: the bar runs along that wall at two thirds of its width, the stage and piano are on the left, the column is central, the tables are in the middle, and the entrance is on the near side. The balcony windows are the one run along the curved front."
      : "The long bar and back bar are on the back wall of the bar room. Dining is the adjoining room on the right when facing the bar. The terrace entrance is on the near side. The balcony windows are the one run along the curved front.",
    `The shared wall is ${spec.extent.splitAlong} of the way along the pool front, and the rooms stop ${spec.extent.depthCap} m inland. 90 Miles stays at the edge-19 end. Exact metres are still inferred from the registry ring.`,
  ];
  if (!miles) notes.push("No car-park entrance. The marked floor's only clear exterior back edge faces west, into the next roof, and the car park is on the Picasso side, at 90 Miles. The terrace door stays on the pool front.");
  let stage: Venue["stage"] = null;
  if (miles) {
    const stageW = spec.venues["90miles"].plan.stageWidth * s;
    const stageD = spec.venues["90miles"].plan.stageDepth * s;
    const sx0 = x0 + margin;
    const sz0 = z0 + margin;
    const ring = rect(frame, sx0, sx0 + stageW, sz0, sz0 + stageD);
    stage = {
      at: world(frame, sx0 + stageW / 2, sz0 + stageD / 2),
      yaw: yawOf(frame.z),
      size: [stageW, spec.venues["90miles"].stage[2], stageD],
      ring,
    };
  }
  const column = world(frame, (miles ? x0 + width / 2 : barX) - Math.max(0.9, s), z0 + depth * (miles ? 0.5 : 0.46));
  const columnOk = pointInRing(column[0], column[1], publicRing) ? column : null;
  const doorPoint = lerp(doorEdge[0], doorEdge[1], 0.5);
  const barFront = world(frame, barX, barZ - barD / 2);
  const seatX0 = miles ? x0 + margin + (stage ? stage.size[0] : 0) + 0.6 : x0 + 0.6;
  const seatX1 = x0 + barRoomW - 0.6;
  const seatZ0 = z0 + (miles ? 1.2 * s : 1.1 * s);
  const seatZ1 = barZ - barD / 2 - 0.8;
  const tables = seat(frame, publicRing, seatX0, seatX1, seatZ0, seatZ1, doorPoint, barFront, miles ? v.tables : Math.min(v.tables, 2));
  fillTables(frame, publicRing, tables, miles ? v.tables : Math.min(v.tables, 2), seatX0, seatX1, seatZ0, seatZ1, doorPoint, barFront);
  if (!miles) {
    const dineX0 = x0 + barRoomW + 0.6;
    const dineX1 = x0 + width - 0.5;
    const dineDoor = world(frame, x0 + barRoomW + dining / 2, z0 + depth / 2);
    const dineFace = world(frame, x0 + barRoomW + dining / 2, z0 + 0.8);
    tables.push(...seat(frame, publicRing, dineX0, dineX1, z0 + 0.8, z0 + depth - 0.8, dineDoor, dineFace, 2));
    fillTables(frame, publicRing, tables, v.tables, dineX0, dineX1, z0 + 0.8, z0 + depth - 0.8, dineDoor, dineFace);
  }
  const stools = miles ? [] : Array.from({ length: spec.venues.enriques.stools }, (_, i) => {
    const t = (i + 0.5) / spec.venues.enriques.stools;
    return { at: world(frame, barX - barLen / 2 + barLen * t, barZ - barD / 2 - 0.45) };
  }).filter((s) => {
    const local = localOf(frame, s.at);
    return [-0.2, 0.2].every((dx) => [-0.2, 0.2].every((dz) => {
      const p = world(frame, local[0] + dx, local[1] + dz);
      return pointInRing(p[0], p[1], room);
    }));
  });
  const pendants = miles ? [] : Array.from({ length: spec.venues.enriques.pendants }, (_, i) => ({
    at: world(frame, barX - barLen / 2 + barLen * (i + 0.5) / spec.venues.enriques.pendants, barZ),
  }));
  const publicBox = { x0, z0, w: width, d: depth, s };
  const balcony = miles
    ? balconyOnRight(frame, room, x0, z0, width, depth, spec.venues["90miles"].balconyDepthTarget * s)
    : bandOutside(room, doorEdge, spec.venues.enriques.terraceDepthTarget);
  const service = (clipping.difference([[room]], [[publicFloor]]) as Vec2[][][])
    .map((poly) => poly[0] as Vec2[])
    .filter((ring) => Math.abs(ringArea(ring)) > 1);
  const fitted = { width, depth, bar: barLen, extentWidth, extentDepth, ...(miles ? {} : { dining }) };
  return {
    id, name: v.name, frame, room, floor: room, doorEdge, nearDoor, frontGlazing: [],
    column: columnOk, columnDiameter: v.columnDiameter * s,
    bar: { at: world(frame, barX, barZ), yaw: yawOf(mul(frame.z, -1)), size: [barLen, v.barHeight, barD], local: [barX, barZ] },
    backbar: { at: world(frame, barX, barZ + barD / 2 + aisle + back / 2), yaw: yawOf(mul(frame.z, -1)), size: [barLen, miles ? 1.6 : 1.5, back], local: [barX, barZ + barD / 2 + aisle + back / 2] },
    stage, tables, stools, pendants,
    piano: stage ? { at: stage.at, yaw: stage.yaw } : null,
    balcony, notes, publicRing: publicFloor, publicBox, service, fitted, hall: null,
  };
}

/**
 * The shell door is on the pool front. When that front kinks, the proportional
 * room starts a short way in and this tongue joins the door to the near wall.
 */
function entranceThreshold(frame: Frame, room: Vec2[], publicRing: Vec2[], doorEdge: Vec2[], x0: number, z0: number, width: number): Vec2[] {
  const mid = lerp(doorEdge[0], doorEdge[1], 0.5);
  const [lx, lz] = localOf(frame, mid);
  if (lx < x0 - 0.3 || lx > x0 + width + 0.3) return publicRing;
  if (lz > z0 - 0.25 || z0 - lz > 3.2) return publicRing;
  const half = Math.max(DOOR / 2, 0.85);
  const tongue = rect(frame, Math.max(x0, lx - half), Math.min(x0 + width, lx + half), lz - 0.08, z0 + 0.2);
  const inside = clipping.intersection([[tongue]], [[room]]) as Vec2[][][];
  if (!inside.length) return publicRing;
  const merged = clipping.union([[publicRing]], inside) as Vec2[][][];
  if (merged.length !== 1) return publicRing;
  return merged[0][0] as Vec2[];
}

/** Windows and balcony on the right when facing the bar. Stay inside this venue if the right side is not open. */
function balconyOnRight(frame: Frame, room: Vec2[], x0: number, z0: number, w: number, d: number, depth: number): Vec2[] {
  const outside = rect(frame, x0 + w, x0 + w + depth, z0, z0 + d);
  const hit = clipping.intersection([[outside]], [[room]]) as Vec2[][][];
  const area = hit.reduce((sum, poly) => sum + Math.abs(ringArea(poly[0] as Vec2[])), 0);
  if (area > 1) return hit[0][0] as Vec2[];
  return rect(frame, x0 + w - 0.45, x0 + w - 0.08, z0 + 0.4, z0 + d - 0.4);
}

const TABLE_SPAN = 0.9;

function footprintsClear(a: Vec2, b: Vec2, span = TABLE_SPAN): boolean {
  return Math.abs(a[0] - b[0]) >= span || Math.abs(a[1] - b[1]) >= span;
}

function tableInside(frame: Frame, room: Vec2[], local: Vec2): boolean {
  const h = 0.4;
  for (const dx of [-h, h]) for (const dz of [-h, h]) {
    const p = world(frame, local[0] + dx, local[1] + dz);
    if (!pointInRing(p[0], p[1], room)) return false;
  }
  return true;
}

function seat(frame: Frame, room: Vec2[], x0: number, x1: number, z0: number, z1: number, door: Vec2, barFront: Vec2, count: number): { at: Vec2; local: Vec2 }[] {
  const out: { at: Vec2; local: Vec2 }[] = [];
  const spanX = x1 - x0, spanZ = z1 - z0;
  if (spanX < 0.8 || spanZ < 0.8) return out;
  const cols = Math.max(1, Math.floor(spanX / TABLE_SPAN));
  const rows = Math.max(1, Math.floor(spanZ / TABLE_SPAN));
  for (let i = 0; i < count; i++) {
    const col = i % cols, row = Math.floor(i / cols);
    if (row >= rows) break;
    const local: Vec2 = [x0 + (col + 0.5) * (spanX / cols), z0 + (row + 0.5) * (spanZ / rows)];
    if (!placeTable(frame, room, local, door, barFront, out)) continue;
    out.push({ at: world(frame, local[0], local[1]), local });
  }
  return out;
}

function fillTables(frame: Frame, room: Vec2[], tables: { at: Vec2; local: Vec2 }[], limit: number, x0: number, x1: number, z0: number, z1: number, door: Vec2, barFront: Vec2): void {
  for (let z = z0 + 0.45; z <= z1 - 0.45 && tables.length < limit; z += TABLE_SPAN) {
    for (let x = x0 + 0.45; x <= x1 - 0.45 && tables.length < limit; x += TABLE_SPAN) {
      const local: Vec2 = [x, z];
      if (!placeTable(frame, room, local, door, barFront, tables)) continue;
      tables.push({ at: world(frame, local[0], local[1]), local });
    }
  }
}

function placeTable(frame: Frame, room: Vec2[], local: Vec2, door: Vec2, barFront: Vec2, existing: { local: Vec2 }[]): boolean {
  const at = world(frame, local[0], local[1]);
  if (!tableInside(frame, room, local)) return false;
  if (dist(at, door) < 1.3) return false;
  if (closestEdge([door, barFront], at).d < spec.shell.routeClear / 2 + 0.35) return false;
  return existing.every((t) => footprintsClear(t.local, local));
}

/** Illustrative terrace band outside a door. Not a floor and not a surveyed depth. */
function bandOutside(room: Vec2[], door: Vec2[], depth: number): Vec2[] {
  const n = outwardOf(room, door[0], door[1]);
  const s = unit(sub(door[1], door[0]));
  const m = lerp(door[0], door[1], 0.5);
  const half = Math.max(dist(door[0], door[1]) / 2, 1.5);
  const p = (along: number, across: number): Vec2 => add(add(m, n, along), s, across);
  return [p(0.35, -half), p(0.35, half), p(depth, half), p(depth, -half)];
}


function partitionRings(venue: Venue): Vec2[][] {
  if (venue.id !== "enriques") return [];
  const dining = venue.fitted.dining ?? 0;
  if (dining < 2.2) return [];
  const box = venue.publicBox;
  const xSplit = box.x0 + box.w - dining;
  const z0 = box.z0 + 0.15, z1 = box.z0 + box.d - 0.15;
  const gap0 = z0 + (z1 - z0) * 0.38, gap1 = gap0 + DOOR;
  const seg = (za: number, zb: number) => za < zb - 0.2 ? rect(venue.frame, xSplit - 0.08, xSplit + 0.08, za, zb) : null;
  return [seg(z0, gap0), seg(gap1, z1)].filter((r): r is Vec2[] => !!r);
}

function anchor(v: Venue, id: string, kind: string, at: Vec2, yaw: number, size: [number, number, number], local: Vec2, notes: string, confidence: Anchor["confidence"] = "inferred", floorY = 0): Anchor {
  return {
    id, venue: v.id, kind, confidence, notes,
    // Stored yaw is the project convention (0 looks north). The mesh yaw passed in aims local +Z.
    yaw: yawFromDirection(Math.sin(yaw), Math.cos(yaw)),
    world: { x: round(at[0]), y: round(floorY), z: round(at[1]) },
    // The venue frame is horizontal, so local y is the same floor-contact height as world y.
    local: { x: round(local[0]), y: round(floorY), z: round(local[1]) },
    size: { x: round(size[0]), y: round(size[1]), z: round(size[2]) },
  };
}
const round = (n: number) => Math.round(n * 1000) / 1000;

function anchorsOf(v: Venue): Anchor[] {
  const list: Anchor[] = [
    anchor(v, `${v.id}.bar`, "bar-front", v.bar.at, v.bar.yaw, v.bar.size, v.bar.local, "Far-wall counter. Length is the plan length scaled with the room, not a measured fit-out."),
    anchor(v, `${v.id}.backbar`, "back-bar", v.backbar.at, v.backbar.yaw, v.backbar.size, v.backbar.local, "Service side against the far wall. Aisle between it and the counter is not a required player route."),
  ];
  if (v.stage) list.push(anchor(v, `${v.id}.stage`, "stage", v.stage.at, v.stage.yaw, v.stage.size, localOf(v.frame, v.stage.at), "Left of the room when facing the bar. Height 0.2 m is a placeholder."));
  if (v.piano) list.push(anchor(v, `${v.id}.piano`, "piano", v.piano.at, v.piano.yaw, [1.5, 1.05, 0.6], localOf(v.frame, v.piano.at), "White piano is recalled, not measured. Floor contact is the stage top. The exact instrument is unknown.", "placeholder", v.stage?.size[1] ?? 0));
  if (v.column) list.push(anchor(v, `${v.id}.column`, "column", v.column, 0, [v.columnDiameter, CEILING, v.columnDiameter], localOf(v.frame, v.column), "A column is recalled. This position is a placeholder off the main route."));
  const openingYaw = yawWidthAlong(sub(v.doorEdge[1], v.doorEdge[0]));
  const glass = v.frontGlazing;
  if (!glass.length) throw new Error(`${v.id} has no window on the balcony front`);
  const longest = glass.reduce((a, b) => dist(a.a, a.b) >= dist(b.a, b.b) ? a : b);
  const glassAt = lerp(longest.a, longest.b, 0.5);
  const glassLen = glass.reduce((sum, w) => sum + dist(w.a, w.b), 0);
  list.push(anchor(v, `${v.id}.glazing`, "glazing", glassAt, yawWidthAlong(sub(longest.b, longest.a)), [glassLen, 2.2, 0.08], localOf(v.frame, glassAt), "One window run along the curved pool front, shared from Enrique's to 90 Miles. No step between the two rooms."));
  list.push(anchor(v, `${v.id}.entrance`, "entrance", lerp(v.doorEdge[0], v.doorEdge[1], 0.5), openingYaw, [DOOR, 2.2, WALL], localOf(v.frame, lerp(v.doorEdge[0], v.doorEdge[1], 0.5)), v.nearDoor ? "Terrace door on the pool front. A second entrance is on the back wall, toward the car park." : "Glass onto the pool terrace. The garden door is the separate arched entrance into the hall. Width follows the door edge."));
  if (v.hall) {
    const hall = v.hall;
    const doorAt = lerp(hall.door[0], hall.door[1], 0.5);
    const archAt = lerp(hall.arch[0], hall.arch[1], 0.5);
    const hallC = hall.floor.reduce((s, p) => [s[0] + p[0], s[1] + p[1]] as Vec2, [0, 0] as Vec2).map((n) => n / hall.floor.length) as Vec2;
    list.push(anchor(v, "90miles.garden-door", "garden-door", doorAt, yawWidthAlong(sub(hall.door[1], hall.door[0])), [DOOR, 2.2, WALL], localOf(v.frame, doorAt), "Arched garden entrance into the hall, on shell edge 19 under the parapet sign. The hallway sphere shows one glass door. The 1.4 m width and this station are inferred."));
    list.push(anchor(v, "90miles.hall", "hallway", hallC, yawWidthAlong(sub(hall.arch[1], hall.arch[0])), [spec.hallway.width, CEILING, dist(doorAt, archAt)], localOf(v.frame, hallC), "Slate-floored hall between the garden door and the dining room. Length and width are inferred from the leftover floor, not measured."));
    list.push(anchor(v, "90miles.dining-arch", "arch", archAt, yawWidthAlong(sub(hall.arch[1], hall.arch[0])), [spec.hallway.arch, 2.2, WALL], localOf(v.frame, archAt), "Open arch from the hall into the dining room. The sphere shows the opening. The 1.6 m width is inferred."));
    for (const toilet of hall.toilets) {
      list.push(anchor(v, toilet.id, "toilet", toilet.at, toilet.yaw, toilet.size, localOf(v.frame, toilet.at), "One of the two saloon half-doors on the hall wall. The sphere shows the pair. Which is Ladies and which is Gents is not fixed."));
    }
  }
  if (v.nearDoor) {
    const at = lerp(v.nearDoor[0], v.nearDoor[1], 0.5);
    list.push(anchor(v, `${v.id}.carpark`, "entrance", at, yawWidthAlong(sub(v.nearDoor[1], v.nearDoor[0])), [DOOR, 2.2, WALL], localOf(v.frame, at), "Car-park entrance on the building's back wall. Inferred from the owner's aerial and the plan. Width is the standard 1.4 m door."));
  }
  const band = v.balcony.reduce((s, p) => [s[0] + p[0], s[1] + p[1]] as Vec2, [0, 0] as Vec2).map((n) => n / v.balcony.length) as Vec2;
  if (v.id === "90miles") list.push(anchor(v, "90miles.balcony", "balcony", band, yawWidthAlong(v.frame.z), [v.fitted.depth, 1.05, spec.venues["90miles"].balconyDepthTarget * v.publicBox.s], localOf(v.frame, band), "Concept-board balcony sill on the right when facing the bar. The window run is the shared curved front, and the canopy is the covering over that walkway."));
  if (v.id === "enriques") list.push(anchor(v, "enriques.terrace", "terrace", band, openingYaw, [v.fitted.width, 1.05, spec.venues.enriques.terraceDepthTarget], localOf(v.frame, band), "Raised terrace: the existing part4 roof overlooking the pool. Not a patio. 2.5 m is illustrative."));
  if (v.id === "enriques") {
    const diningW = v.fitted.dining ?? Math.max(2, v.fitted.width - v.fitted.bar - 1);
    const box = v.publicBox;
    const cx = box.x0 + box.w - diningW / 2;
    const cz = box.z0 + box.d / 2;
    list.push(anchor(v, "enriques.dining", "dining-room", world(v.frame, cx, cz), v.bar.yaw, [diningW, CEILING, box.d], [cx, cz], "Adjoining room on the right when facing the bar. It keeps a 5:12 share of the plan width."));
  }
  v.tables.forEach((t, i) => list.push(anchor(v, `${v.id}.table.${i + 1}`, "table", t.at, v.bar.yaw, [0.8, 0.75, 0.8], t.local, "Loose table in the seating zone, clear of the 1.1 m route. Count is not a known capacity.", "placeholder")));
  v.stools.forEach((s, i) => list.push(anchor(v, `enriques.stool.${i + 1}`, "stool", s.at, v.bar.yaw, [0.4, 0.75, 0.4], localOf(v.frame, s.at), "Stool spacing along the fitted counter. The board's count of 8 is illustrative.", "placeholder")));
  v.pendants.forEach((p, i) => list.push(anchor(v, `enriques.pendant.${i + 1}`, "pendant", p.at, 0, [0.35, 0.7, 0.35], localOf(v.frame, p.at), "Socket only. No light is added in the greybox. Height is the fixture, not a verified hanging length.", "placeholder")));
  return list;
}

/** A thin wall strip. The long axis runs from `a` to `b`. */
function strip(a: Vec2, b: Vec2, thickness: number): Vec2[] {
  const d = unit(sub(b, a));
  const n: Vec2 = [-d[1], d[0]];
  const h = thickness / 2;
  return [add(a, n, -h), add(b, n, -h), add(b, n, h), add(a, n, h)];
}

/**
 * 90 Miles entrance hall, from the hallway photo sphere.
 * The sphere is not a solved camera. The door sits on shell edge 19 under the
 * parapet sign, clear of that edge's midpoint so the exterior wall sample stays.
 * The hall crosses the leftover floor and opens through an arch into the public room.
 * Toilets are the pair of half-doors on the inland wall.
 */
function milesHall(venue: Venue, host: Host): Hall | null {
  if (venue.id !== "90miles") return null;
  const specHall = spec.hallway;
  const edge = spec.venues["90miles"].frontEdge;
  const shellA = host.ring[edge], shellB = host.ring[(edge + 1) % host.ring.length];
  const along = unit(sub(shellB, shellA));
  const inward = inwardNormal(host.ring, edge);
  const center = add(add(shellA, along, specHall.doorAlong), inward, WALL + 0.12);
  const door: [Vec2, Vec2] = [add(center, along, -DOOR / 2), add(center, along, DOOR / 2)];
  const pub = venue.publicRing;
  const pubC = pub.reduce((s, p) => [s[0] + p[0], s[1] + p[1]] as Vec2, [0, 0] as Vec2).map((n) => n / pub.length) as Vec2;
  const origin = add(add(shellA, along, specHall.doorAlong), inward, 1.15);
  const forward = unit(sub(pubC, origin));
  const half = specHall.width / 2;
  let length = 1;
  for (let d = 1.2; d < 14; d += 0.1) {
    const p = add(origin, forward, d);
    const sides = [-half, half].map((s) => add(p, [-forward[1], forward[0]], s));
    if (!pointInRing(p[0], p[1], venue.room) || sides.some((q) => !pointInRing(q[0], q[1], venue.room))) break;
    if (pointInRing(p[0], p[1], pub) || sides.some((q) => pointInRing(q[0], q[1], pub))) break;
    length = d;
  }
  if (length < 3) throw new Error("90 Miles hall does not reach from the garden door toward the dining room");
  length -= 0.12;
  const side: Vec2 = [-forward[1], forward[0]];
  const stallOk = (sign: number) => [0.35, 0.5, 0.65].every((t) => [0.35, 0.9].every((extra) => {
    const p = add(add(origin, forward, length * t), side, sign * (half + extra));
    return pointInRing(p[0], p[1], venue.room) && !pointInRing(p[0], p[1], pub);
  }));
  const stallSign = stallOk(1) ? 1 : stallOk(-1) ? -1 : 0;
  if (!stallSign) throw new Error("90 Miles toilets have no wall clear of the dining room");
  const corner = (alongM: number, sideM: number): Vec2 => add(add(origin, forward, alongM), side, sideM);
  const rect = [corner(0, -half), corner(0, half), corner(length, half), corner(length, -half)];
  const approach = [add(door[0], inward, -0.05), add(door[1], inward, -0.05), corner(0.15, half * 0.45), corner(0.15, -half * 0.45)];
  let floorMulti = clipping.union([[rect]], [[approach]]) as Vec2[][][];
  floorMulti = clipping.intersection(floorMulti, [[venue.room]]) as Vec2[][][];
  floorMulti = clipping.difference(floorMulti, [[pub]]) as Vec2[][][];
  const floor = largestRing(floorMulti);
  const archHalf = specHall.arch / 2;
  const arch: [Vec2, Vec2] = [corner(length, -archHalf), corner(length, archHalf)];
  const doorW = specHall.toiletDoor;
  const pair = length * 0.45;
  const gap0 = pair - doorW - 0.14;
  const gap1 = pair + doorW + 0.14;
  const walls: Vec2[][] = [
    strip(corner(0, -stallSign * half), corner(length, -stallSign * half), 0.12),
    strip(corner(0.15, stallSign * half), corner(Math.max(0.4, gap0), stallSign * half), 0.12),
    strip(corner(gap1, stallSign * half), corner(length - 0.08, stallSign * half), 0.12),
    strip(corner(length, -half), corner(length, -archHalf), 0.12),
    strip(corner(length, archHalf), corner(length, half), 0.12),
  ];
  const yaw = yawWidthAlong(forward);
  const toilets = [-0.5, 0.5].map((slot, i) => {
    const at = corner(pair + slot * (doorW + 0.08), stallSign * half);
    return { id: `90miles.toilet.${i + 1}`, at, yaw, size: [doorW, specHall.toiletDoorHeight, 0.06] as [number, number, number] };
  });
  const stallA = corner(pair - doorW - 0.1, stallSign * half);
  const stallB = corner(pair + doorW + 0.1, stallSign * (half + specHall.stall));
  const stall = [stallA, corner(pair + doorW + 0.1, stallSign * half), stallB, corner(pair - doorW - 0.1, stallSign * (half + specHall.stall))];
  const stallIn = stall.every((p) => pointInRing(p[0], p[1], venue.room) && !pointInRing(p[0], p[1], pub));
  if (stallIn) {
    const bay = clipping.intersection([[stall]], [[venue.room]]) as Vec2[][][];
    const bayOnly = clipping.difference(bay, [[pub]]) as Vec2[][][];
    if (bayOnly.length) {
      const grown = clipping.union([[floor]], bayOnly) as Vec2[][][];
      const next = largestRing(grown);
      floor.length = 0;
      floor.push(...next);
    }
    walls.push(strip(corner(pair - doorW - 0.06, stallSign * half), corner(pair - doorW - 0.06, stallSign * (half + specHall.stall)), 0.1));
    walls.push(strip(corner(pair + doorW + 0.06, stallSign * half), corner(pair + doorW + 0.06, stallSign * (half + specHall.stall)), 0.1));
    walls.push(strip(corner(pair, stallSign * half), corner(pair, stallSign * (half + specHall.stall)), 0.08));
    walls.push(strip(corner(pair - doorW - 0.06, stallSign * (half + specHall.stall)), corner(pair + doorW + 0.06, stallSign * (half + specHall.stall)), 0.1));
  }
  venue.notes.push("Garden door, hall, two toilet half-doors on the inland wall, then an arch into the dining room. The hallway sphere shows this sequence. The metres, the edge-19 door, and which wall is inland are inferred.");
  return { floor, door, arch, walls, toilets };
}

function compute(): Layout {
  const mass = byId.get(HOSTS.mass);
  const wing = byId.get(HOSTS.enriqueWing);
  if (!mass) throw new Error(`missing restaurant shell ${HOSTS.mass}`);
  const [miles, enrique] = buildFrontage(mass, wing ?? null);
  miles.hall = milesHall(miles, mass);
  const venues = [miles, enrique];
  const facade = facadeOf(mass);
  const windows = windowSpans(venues, facade);
  for (const venue of venues) venue.frontGlazing = windows.filter((w) => w.venue === venue.id);
  const canopy = canopyBand(mass);
  const cuts = venues.flatMap((venue) => {
    const doors = [venue.doorEdge, ...(venue.nearDoor ? [venue.nearDoor] : []), ...(venue.hall ? [venue.hall.door] : [])];
    return [venue.room, ...doors.map((door) => doorTongue(venue.room, door[0], door[1]))];
  });
  const openings: Vec2[][] = venues.flatMap((venue) => [venue.doorEdge, ...(venue.nearDoor ? [venue.nearDoor] : []), ...(venue.hall ? [venue.hall.door, venue.hall.arch] : [])]);
  let wingParts: { ring: Vec2[]; holes: Vec2[][] }[] | null = null;
  if (wing) {
    const passage = corridorCut(wing.ring, enrique.room, enrique.doorEdge[0], enrique.doorEdge[1]);
    if (passage) {
      wingParts = cutSolid(wing.ring, wing.holes ?? [], [passage.cut]);
      openings.push(passage.mouth);
    } else enrique.notes.push("The glazed wing in front of Enrique's could not be given a door-sized passage. Entry is cut in the main shell only.");
  }
  const base = mass.ring.reduce((s, p) => [s[0] + p[0], s[1] + p[1]] as Vec2, [0, 0] as Vec2).map((n) => n / mass.ring.length) as Vec2;
  return {
    version: spec.version,
    hostBase: base,
    mass: { id: mass.id, parts: cutSolid(mass.ring, mass.holes ?? [], cuts) },
    wing: wing && wingParts ? { id: wing.id, parts: wingParts } : null,
    // No extra walls on the terrace. The edges facing the doors are the covered walkway, and boxes there stood in it as disconnected walls. The pool drop already has its own edge.
    venues, anchors: venues.flatMap(anchorsOf), rails: [], openings,
    floors: venues.map((v) => ({ id: v.id, ring: v.floor })),
    facade, windows, canopy, canopyDepth: spec.canopy.depth,
    notes: [
      "Placement reuses registry 6364501UF1366S. The concept-board map inset was not used.",
      "Interior partitions, door positions, bar lengths and the dining room's side are inferred. They stay in data/restaurant_interiors.json and this module so they can move without rebuilding props.",
      "The terrace walking surface is the existing part4 roof. No second floor is laid on it.",
      "The balcony windows follow the pool front in one run. The two registry returns that head about 70° off that run are not glazed, and the canopy skips them too. The grey band is one covering, 2.8 m deep, on the same edges as the glass. It is not a floor. The walkway under it is open. The terrace beyond it stays the part4 roof.",
      "Enrique's has no car-park door. The car park is on Calle Pintor Picasso, beside 90 Miles. The only clear exterior edge on Enrique's back faces west, toward the next roof.",
      "Inside a carved room the walk height uses the host floor datum, so the player stands on the flat floor. The survey slope under the shell is not a second surface. The stage adds its own 0.2 m.",
      "Room floors replace the street ground sheet inside the carved rooms (one surface, the sheet is cut to the same ring).",
      ...miles.notes, ...enrique.notes,
    ],
  };
}

/** A passage through the glazed wing, overrun past both faces the way the Jorge arcade is cut. */
function corridorCut(wing: Vec2[], room: Vec2[], a: Vec2, b: Vec2): { cut: Vec2[]; mouth: Vec2[] } | null {
  const n = outwardOf(room, a, b);
  const mid = lerp(a, b, 0.5);
  const side = unit(sub(b, a));
  const half = dist(a, b) / 2;
  let enter = Infinity;
  for (let d = -0.3; d < 5; d += 0.05) if (pointInRing(mid[0] + n[0] * d, mid[1] + n[1] * d, wing)) { enter = d; break; }
  if (!Number.isFinite(enter)) return null;
  let exit = enter;
  for (let d = enter; d < enter + 8; d += 0.05) {
    if (!pointInRing(mid[0] + n[0] * d, mid[1] + n[1] * d, wing)) { exit = d; break; }
  }
  if (exit - enter < 0.35) return null;
  const at = (along: number, across: number): Vec2 => [mid[0] + n[0] * along + side[0] * across, mid[1] + n[1] * along + side[1] * across];
  return { cut: [at(enter - 0.5, -half), at(enter - 0.5, half), at(exit + 0.5, half), at(exit + 0.5, -half)], mouth: [at(exit - 0.02, -half), at(exit - 0.02, half)] };
}

let cached: Layout | null = null;
export function restaurantLayout(): Layout {
  if (!cached) cached = compute();
  return cached;
}

export const restaurantWallHeight = CEILING;

export function restaurantShell(id: string): Shell | null {
  const layout = restaurantLayout();
  if (layout.mass.id === id) return layout.mass;
  if (layout.wing?.id === id) return layout.wing;
  return null;
}

/** Ground-storey walls with the public rooms and doorways removed. Other buildings pass through. */
export function restaurantGroundParts<T extends { ring: Vec2[]; holes: Vec2[][] }>(b: { id: string }, parts: T[]): { ring: Vec2[]; holes: Vec2[][] }[] {
  return restaurantShell(b.id)?.parts ?? parts;
}

export function restaurantFloorRings(): Vec2[][] {
  return restaurantLayout().floors.map((f) => f.ring);
}

/** The interiors belong to this view only when the host mass is drawn. */
export function restaurantInView(buildings: { id: string }[]): boolean {
  return buildings.some((b) => b.id === HOSTS.mass);
}

/**
 * Floor rings to cut from this view's ground sheet. `active` is restaurantInView:
 * a corner that merely clips the sheet is not enough, because the replacement
 * floor is skipped with the host.
 */
export function restaurantFloorHoles(centre: { x: number; z: number }, span: number, active: boolean): Vec2[][] {
  if (!active) return [];
  return restaurantFloorRings().filter((ring) => ring.some(([x, z]) => Math.abs(x - centre.x) < span + 2 && Math.abs(z - centre.z) < span + 2));
}

export function restaurantFixtureRings(): Vec2[][] {
  const layout = restaurantLayout();
  const rings: Vec2[][] = [...layout.rails, ...layout.venues.flatMap(partitionRings), ...layout.venues.flatMap((v) => v.hall?.walls ?? [])];
  for (const v of layout.venues) {
    rings.push(foot(v.frame, v.bar.local[0], v.bar.local[1], v.bar.size[0], v.bar.size[2]));
    rings.push(foot(v.frame, v.backbar.local[0], v.backbar.local[1], v.backbar.size[0], v.backbar.size[2]));
    if (v.column) rings.push(ngon(v.column, v.columnDiameter / 2, 8));
  }
  return rings;
}

function foot(frame: Frame, x: number, z: number, width: number, depth: number): Vec2[] {
  // width is along local X of the venue (the counter's long side), depth along local Z.
  return rect(frame, x - width / 2, x + width / 2, z - depth / 2, z + depth / 2);
}

function ngon(c: Vec2, r: number, n: number): Vec2[] {
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return [c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r] as Vec2;
  });
}

/** True when a point sits on the curved pool front, including the two return jogs. */
export function restaurantOnFacade(p: Vec2): boolean {
  return alongFacade(restaurantLayout().facade, p) < 0.5;
}

/** True when an exterior edge is part of the one balcony line, not a return jog off it. */
export function restaurantBalconyEdge(a: Vec2, b: Vec2): boolean {
  const mid = lerp(a, b, 0.5);
  const heading = headingOf(a, b);
  for (const [p, q] of balconyEdges(restaurantLayout().facade)) {
    const dx = q[0] - p[0], dz = q[1] - p[1], l2 = dx * dx + dz * dz || 1;
    const t = Math.max(0, Math.min(1, ((mid[0] - p[0]) * dx + (mid[1] - p[1]) * dz) / l2));
    const d = Math.hypot(mid[0] - (p[0] + dx * t), mid[1] - (p[1] + dz * t));
    if (d < 0.55 && turnAbs(heading, headingOf(p, q)) < 25 * Math.PI / 180) return true;
  }
  return false;
}

/** Metres along an exterior face where glazing should stop for a door. */
export function restaurantGlazingGaps(buildingId: string, a: Vec2, b: Vec2): [number, number][] {
  const layout = restaurantLayout();
  const shell = buildingId === layout.mass.id || buildingId === layout.wing?.id;
  if (!shell) return [];
  const gaps: [number, number][] = [];
  const L = dist(a, b) || 1;
  for (const door of layout.openings) {
    const hits = door.map((p) => closestEdge([a, b], p));
    if (hits.some((h) => h.d > 0.85)) continue;
    const ts = hits.map((h) => h.t * L).sort((p, q) => p - q);
    gaps.push([Math.max(0, ts[0] - 0.15), Math.min(L, ts[1] + 0.15)]);
  }
  return gaps;
}

export function restaurantWalkOffset(x: number, z: number): number {
  for (const access of poolAccess) {
    let nearest = Infinity;
    for (let i = 0; i < access.points.length - 1; i++) {
      const a = access.points[i], b = access.points[i + 1];
      const dx = b[0] - a[0], dz = b[1] - a[1], l2 = dx * dx + dz * dz || 1;
      const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / l2));
      nearest = Math.min(nearest, Math.hypot(x - (a[0] + dx * t), z - (a[1] + dz * t)));
    }
    if (nearest <= access.width / 2) return 0;
  }
  const layout = restaurantLayout();
  const datum = siteY(layout.hostBase[0], layout.hostBase[1]);
  for (const floor of layout.floors) {
    if (!pointInRing(x, z, floor.ring)) continue;
    const venue = layout.venues.find((v) => v.id === floor.id);
    const stage = venue?.stage && pointInRing(x, z, venue.stage.ring) ? venue.stage.size[1] : 0;
    return datum - siteY(x, z) + stage;
  }
  if (pointInRing(x, z, poolTerraceRing)) {
    const deck = poolGroundY(x, z);
    if (deck < -0.05) return -deck;
  }
  return 0;
}

export function restaurantAnchorContract(): Record<string, unknown> {
  const layout = restaurantLayout();
  return {
    version: layout.version,
    units: "metres",
    status: "owner-extents",
    world: spec.world,
    local: spec.local,
    yaw: "Radians, project convention: 0 looks north (−z). A prop's local +Z faces this way. Three.js rotation.y is π − yaw.",
    y: "Floor-contact height above the street-level shell floor, before the survey drape (siteY) applied to the host centroid. Props must not apply that drape themselves.",
    hosts: HOSTS,
    shell: { wall: WALL, ceiling: CEILING, storey: spec.shell.storey, doorClear: DOOR, routeClear: spec.shell.routeClear },
    venues: layout.venues.map((v) => ({
      id: v.id, name: v.name,
      fittedMetres: v.fitted,
      confidence: "inferred",
      frame: { origin: v.frame.origin, x: v.frame.x, z: v.frame.z },
      room: v.room,
    })),
    anchors: layout.anchors,
    materials: [
      { id: "terracotta_tile", kind: "material", venue: "both", confidence: "inferred", notes: "Procedural tile. Venue flooring is not confirmed to be the same. Not a photograph." },
      { id: "wall_plaster", kind: "material", venue: "both", confidence: "inferred", notes: "Warm grey-white plaster for shared walls. 90 Miles ceiling is a separate dark material." },
      { id: "ceiling_dark", kind: "material", venue: "90miles", confidence: "placeholder", notes: "Dark ceiling recalled for 90 Miles. Not measured." },
      { id: "ceiling_cream", kind: "material", venue: "enriques", confidence: "placeholder", notes: "Lighter ceiling for Enrique's daytime room. Not measured." },
    ],
    features: layout.venues.flatMap((v) => ([
      { id: `restaurant_interiors.json:${v.id}-room`, name: `${v.name} public room (greybox)`, ring: v.room.map((p) => [round(p[0]), round(p[1])]), evidence: [] as string[] },
    ])),
    notes: layout.notes,
  };
}

export function restaurantFloorplanSvg(): string {
  const layout = restaurantLayout();
  const shellRings = [...layout.mass.parts.map((p) => p.ring), ...(layout.wing?.parts.map((p) => p.ring) ?? [])];
  const rings = [...shellRings, poolTerraceRing, ...layout.venues.map((v) => v.room)];
  const pts = rings.flat();
  const minX = Math.min(...pts.map((p) => p[0])) - 4, maxX = Math.max(...pts.map((p) => p[0])) + 4;
  const minZ = Math.min(...pts.map((p) => p[1])) - 4, maxZ = Math.max(...pts.map((p) => p[1])) + 4;
  const w = 960, h = 720, pad = 36;
  const sx = (x: number) => pad + (x - minX) / (maxX - minX) * (w - pad * 2);
  const sy = (z: number) => pad + (z - minZ) / (maxZ - minZ) * (h - pad * 2);
  const path = (ring: Vec2[]) => ring.map((p, i) => `${i ? "L" : "M"}${sx(p[0]).toFixed(1)},${sy(p[1]).toFixed(1)}`).join(" ") + " Z";
  const text = (p: Vec2, label: string) => `<text x="${sx(p[0]).toFixed(1)}" y="${sy(p[1]).toFixed(1)}" font-size="13" font-family="sans-serif" fill="#1c1915">${label}</text>`;
  const north: Vec2 = [(minX + maxX) / 2, minZ + 1];
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<title>Restaurant greybox, top down. World +x east, +z south. Inferred.</title>
<rect width="100%" height="100%" fill="#f6f3ec"/>
<path d="${path(poolTerraceRing)}" fill="#e4d3b8" stroke="#8a7048" stroke-width="1"/>
${layout.canopy.map((ring) => `<path d="${path(ring)}" fill="#d5d8da" stroke="#6e757a" stroke-width="1"/>`).join("\n")}
${layout.venues.map((v) => `<path d="${path(v.room)}" fill="${v.id === "90miles" ? "#d9cfc6" : "#efe6d6"}" stroke="#3d3832" stroke-width="1.4"/>`).join("\n")}
${layout.venues.filter((v) => v.hall).map((v) => `<path d="${path(v.hall!.floor)}" fill="#5c6b78" stroke="#243038" stroke-width="1.2"/>`).join("\n")}
${layout.windows.map((w) => `<path d="M${sx(w.a[0]).toFixed(1)},${sy(w.a[1]).toFixed(1)} L${sx(w.b[0]).toFixed(1)},${sy(w.b[1]).toFixed(1)}" fill="none" stroke="#2f6f86" stroke-width="2"/>`).join("\n")}
${shellRings.map((ring) => `<path d="${path(ring)}" fill="none" stroke="#24211d" stroke-width="1.2"/>`).join("\n")}
${layout.venues.map((v) => text(v.room.reduce((s, p) => [s[0] + p[0], s[1] + p[1]] as Vec2, [0, 0] as Vec2).map((n) => n / v.room.length) as Vec2, `${v.name} ${v.fitted.width.toFixed(1)}×${v.fitted.depth.toFixed(1)} m inferred`)).join("\n")}
${text(north, "N (−z)")}
<text x="${pad}" y="${h - 14}" font-size="12" font-family="sans-serif" fill="#5c564c">Public rooms keep the concept-board proportions. Grey leftover is back-of-house. The pool-front band is the balcony canopy. Metres are inferred, not surveyed.</text>
</svg>`;
}

const grey = (color: string, roughness = 0.85) => new THREE.MeshStandardMaterial({ color, roughness });

function addBox(parent: THREE.Object3D, name: string, center: Vec2, y: number, size: [number, number, number], yaw: number, material: THREE.Material, structural = false): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(size[0], size[1], size[2]), material);
  mesh.name = name;
  mesh.position.set(center[0], y, center[1]);
  mesh.rotation.y = yaw;
  mesh.castShadow = mesh.receiveShadow = true;
  if (structural) mesh.userData.structural = true;
  parent.add(mesh);
  return mesh;
}

/** Structural greybox. Table, stool and piano proxies wait for Show details. */
export function addRestaurantInteriors(scene: THREE.Scene, buildingsPresent: { id: string }[], details: boolean): void {
  if (!buildingsPresent.some((b) => b.id === HOSTS.mass)) return;
  const layout = restaurantLayout();
  const root = new THREE.Group();
  root.name = "restaurant-complex";
  root.userData.base = layout.hostBase;
  root.userData.structural = true;
  scene.add(root);
  const floorMat: Record<string, THREE.Material> = { "90miles": grey("#b07858"), enriques: grey("#c48962") };
  const serviceMat = grey("#c8c2b6");
  const barMat: Record<string, THREE.Material> = { "90miles": grey("#7a3032", 0.55), enriques: grey("#e4dfd6", 0.7) };
  const topMat: Record<string, THREE.Material> = { "90miles": grey("#4a1e22", 0.4), enriques: grey("#1c1c1c", 0.35) };
  const layFloor = (ring: Vec2[], material: THREE.Material, name: string, y: number) => {
    const shape = new THREE.Shape(ring.map(([x, z]) => new THREE.Vector2(x, -z)));
    const mesh = new THREE.Mesh(new THREE.ShapeGeometry(shape), material);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.y = y;
    mesh.name = name;
    mesh.receiveShadow = true;
    mesh.userData.referenceSurface = true;
    root.add(mesh);
    return shape;
  };
  for (const venue of layout.venues) {
    layFloor(venue.room, serviceMat, `restaurant-service:${venue.id}`, 0.008);
    const shape = layFloor(venue.publicRing, floorMat[venue.id], `restaurant-floor:${venue.id}`, 0.02);
    const ceilingMat = venue.id === "90miles" ? grey("#2c2926") : grey("#f3efe4");
    ceilingMat.side = THREE.BackSide;
    const ceiling = new THREE.Mesh(new THREE.ShapeGeometry(shape), ceilingMat);
    ceiling.rotation.x = -Math.PI / 2;
    ceiling.position.y = CEILING;
    ceiling.name = `restaurant-ceiling:${venue.id}`;
    root.add(ceiling);
  }
  for (const venue of layout.venues) {
    const group = new THREE.Group();
    group.name = `venue-${venue.id}`;
    root.add(group);
    const marker = (id: string, at: Vec2) => {
      const o = new THREE.Object3D();
      o.name = `anchor-${id}`;
      o.position.set(at[0], 0, at[1]);
      group.add(o);
    };
    addBox(group, `proxy-${venue.id}.bar`, venue.bar.at, venue.bar.size[1] / 2, venue.bar.size, venue.bar.yaw, barMat[venue.id], true);
    const top = addBox(group, `proxy-${venue.id}.bar-top`, venue.bar.at, venue.bar.size[1] + 0.02, [venue.bar.size[0], 0.04, venue.bar.size[2]], venue.bar.yaw, topMat[venue.id], true);
    top.position.y = venue.bar.size[1];
    addBox(group, `proxy-${venue.id}.backbar`, venue.backbar.at, venue.backbar.size[1] / 2, venue.backbar.size, venue.backbar.yaw, grey("#6d675f"), true);
    if (venue.column) addBox(group, `proxy-${venue.id}.column`, venue.column, CEILING / 2, [venue.columnDiameter, CEILING, venue.columnDiameter], 0, grey("#ddd8d0"), true);
    if (venue.stage) addBox(group, `proxy-${venue.id}.stage`, venue.stage.at, venue.stage.size[1] / 2, venue.stage.size, venue.stage.yaw, grey("#5c4634"), true);
    if (venue.hall) {
      layFloor(venue.hall.floor, grey("#3e4854"), `restaurant-hall:${venue.id}`, 0.032);
      for (const ring of venue.hall.walls) {
        if (dist(ring[0], ring[1]) < 0.2) continue;
        const c = ring.reduce((s, p) => [s[0] + p[0], s[1] + p[1]] as Vec2, [0, 0] as Vec2).map((n) => n / ring.length) as Vec2;
        const edge = sub(ring[1], ring[0]);
        addBox(group, `proxy-${venue.id}.hall-wall`, c, CEILING / 2, [0.12, CEILING, dist(ring[0], ring[1])], Math.atan2(edge[0], edge[1]), grey("#d9d4cc"), true);
      }
      for (const toilet of venue.hall.toilets) addBox(group, `proxy-${toilet.id}`, toilet.at, toilet.size[1] / 2, toilet.size, toilet.yaw, grey("#8d7352"), true);
      const archMid = lerp(venue.hall.arch[0], venue.hall.arch[1], 0.5);
      addBox(group, `proxy-${venue.id}.dining-arch`, archMid, 2.35, [dist(venue.hall.arch[0], venue.hall.arch[1]), 0.32, 0.12], yawWidthAlong(sub(venue.hall.arch[1], venue.hall.arch[0])), grey("#d9d4cc"), true);
    }
    for (const ring of partitionRings(venue)) {
      const c = ring.reduce((s, p) => [s[0] + p[0], s[1] + p[1]] as Vec2, [0, 0] as Vec2).map((n) => n / ring.length) as Vec2;
      const edge = sub(ring[2], ring[1]);
      addBox(group, `proxy-${venue.id}.partition`, c, CEILING / 2, [0.16, CEILING, dist(ring[1], ring[2])], Math.atan2(edge[0], edge[1]), grey("#c8c2b8"), true);
    }
    if (details) {
      if (venue.piano && venue.stage) addBox(group, "proxy-90miles.piano", venue.piano.at, venue.stage.size[1] + 1.05 / 2, [1.5, 1.05, 0.6], venue.piano.yaw, grey("#f4f4f2"));
      for (const table of venue.tables) addBox(group, `proxy-${venue.id}.table`, table.at, 0.375, [0.8, 0.75, 0.8], venue.bar.yaw, grey("#8a6244"));
      for (const stool of venue.stools) addBox(group, "proxy-enriques.stool", stool.at, 0.4, [0.38, 0.8, 0.38], venue.bar.yaw, grey("#4d4a46"));
    }
    for (const item of layout.anchors.filter((a) => a.venue === venue.id)) marker(item.id, [item.world.x, item.world.z]);
  }
  for (const span of layout.windows) {
    const mid = lerp(span.a, span.b, 0.5);
    addBox(root, `proxy-${span.venue}.windows`, mid, 1.15, [0.08, 2.1, dist(span.a, span.b)], yawOf(sub(span.b, span.a)), grey("#d5e4ea", 0.15), true);
  }
  for (const ring of layout.canopy) {
    const shape = new THREE.Shape(ring.map(([x, z]) => new THREE.Vector2(x, -z)));
    const slab = new THREE.ExtrudeGeometry(shape, { depth: spec.canopy.thickness, bevelEnabled: false });
    const canopyMat = grey("#b7bcc0", 0.62);
    canopyMat.side = THREE.DoubleSide;
    const canopy = new THREE.Mesh(slab, canopyMat);
    canopy.rotation.x = -Math.PI / 2;
    canopy.position.y = spec.canopy.height;
    canopy.name = "restaurant-canopy";
    canopy.castShadow = canopy.receiveShadow = true;
    root.add(canopy);
  }
  for (const ring of layout.rails) {
    const c = ring.reduce((s, p) => [s[0] + p[0], s[1] + p[1]] as Vec2, [0, 0] as Vec2).map((n) => n / ring.length) as Vec2;
    const edge = sub(ring[1], ring[0]);
    addBox(root, "restaurant-rail", c, 0.52, [0.08, 1.05, dist(ring[0], ring[1])], Math.atan2(edge[0], edge[1]), grey("#9aa3a8", 0.45), true);
  }
  const lines = new THREE.Group();
  lines.name = "restaurant-plan";
  lines.visible = false;
  const draw = (ring: Vec2[], color: string) => {
    const geo = new THREE.BufferGeometry().setFromPoints([...ring, ring[0]].map(([x, z]) => new THREE.Vector3(x, 0.35, z)));
    lines.add(new THREE.Line(geo, new THREE.LineBasicMaterial({ color })));
  };
  for (const venue of layout.venues) {
    draw(venue.room, venue.id === "90miles" ? "#7a3032" : "#1d4e86");
    draw(venue.publicRing, venue.id === "90miles" ? "#3d1818" : "#0e2a4e");
    if (venue.hall) draw(venue.hall.floor, "#243038");
  }
  for (const ring of layout.canopy) draw(ring, "#6e757a");
  for (const span of layout.windows) draw([span.a, span.b], "#2f6f86");
  draw(poolTerraceRing, "#8a7048");
  root.add(lines);
  if (typeof document !== "undefined" && !document.getElementById("restaurant-plan-legend")) {
    const legend = document.createElement("aside");
    legend.id = "restaurant-plan-legend";
    legend.hidden = true;
    legend.textContent = "Terracotta is the public room, grey is back-of-house, slate is the 90 Miles hall. The grey band is the canopy. Red is 90 Miles, blue is Enrique’s.";
    Object.assign(legend.style, { position: "fixed", left: "8px", top: "58px", zIndex: "6", maxWidth: "168px", padding: "6px 8px", background: "#fffdf8f2", border: "1px solid #c9bfae", borderRadius: "8px", color: "#263b32", font: "12px system-ui, sans-serif" });
    document.body.append(legend);
  }
}

/** Lift the roofs over both rooms so the greybox floors read from above. The upper sign block sits on that roof. */
export function revealRestaurantPlan(scene: THREE.Scene, on: boolean): void {
  for (const id of [HOSTS.mass, HOSTS.enriqueWing, "6364501UF1366S_part7"]) {
    const roof = scene.getObjectByName(`building-roof:${id}`);
    if (roof) roof.visible = !on;
  }
  const upper = scene.getObjectByName("picasso-90-miles-upper");
  if (upper) upper.visible = !on;
  const lines = scene.getObjectByName("restaurant-plan");
  if (lines) lines.visible = on;
  const legend = typeof document !== "undefined" ? document.getElementById("restaurant-plan-legend") : null;
  if (legend) legend.hidden = !on;
}
