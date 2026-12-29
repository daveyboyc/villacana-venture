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
 * restaurant shell (registry 6364501UF1366S). The concept boards are not plans:
 * every fitted length is whatever the registry footprint can hold, and is marked
 * inferred. One metre is one world unit. Local +Z faces the bar; local +X is to
 * the right of someone facing the bar.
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
  notes: string[];
  fitted: { width: number; depth: number; bar: number; dining?: number };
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

function fits(host: Host, frame: Frame, x0: number, x1: number, z0: number, z1: number): boolean {
  for (let i = 0; i <= 4; i++) for (let j = 0; j <= 4; j++) {
    if (!insideHost(world(frame, x0 + (x1 - x0) * i / 4, z0 + (z1 - z0) * j / 4), host)) return false;
  }
  return x1 - x0 > 2 && z1 - z0 > 2;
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

function buildNinety(host: Host): Venue {
  const edge = spec.venues["90miles"].frontEdge;
  expectEdge(host, edge, [-10.53, 66.1], "90 Miles front");
  const a = host.ring[edge], b = host.ring[(edge + 1) % host.ring.length];
  let forward = unit(sub(b, a));
  let right: Vec2 = [-forward[1], forward[0]];
  const mid = lerp(a, b, 0.5);
  if (pointInRing(mid[0] + right[0] * 0.45, mid[1] + right[1] * 0.45, host.ring)) {
    forward = mul(forward, -1);
    right = [-forward[1], forward[0]];
  }
  const origin = dist(add(a, forward, 0.2), b) < dist(add(b, forward, 0.2), a) ? a : b;
  const frame: Frame = { origin, x: right, z: forward };
  const span = Math.abs(localOf(frame, a)[1] - localOf(frame, b)[1]);
  const z0 = WALL;
  // The frontage is deep for only part of its length. Keep the bar wall (local x) and shorten along the glass until that width fits.
  let width = spec.venues["90miles"].clearWidthTarget;
  let depth = Math.min(span - WALL * 2, 8);
  const x1 = -WALL;
  while (depth > 4 && !fits(host, frame, x1 - width, x1, z0, z0 + depth)) depth -= 0.25;
  while (width > 4 && !fits(host, frame, x1 - width, x1, z0, z0 + depth)) width -= 0.25;
  if (!fits(host, frame, x1 - width, x1, z0, z0 + depth)) throw new Error("90 Miles room does not fit the shell");
  const room = rect(frame, x1 - width, x1, z0, z0 + depth);
  const v = spec.venues["90miles"];
  const barLen = Math.min(v.barLengthTarget, width - 1.2);
  const aisle = v.serviceAisle, back = v.backbarDepth, barD = v.barDepth;
  const barZ = z0 + depth - WALL - back - aisle - barD / 2;
  const barX = x1 - width / 2;
  const notes = [
    `Illustrative room was 12 m wide by 8 m deep. Registry edge ${edge} is ${span.toFixed(2)} m, and the shell stays deep for only part of that front, so the greybox is ${width.toFixed(2)} m on the bar wall by ${depth.toFixed(2)} m along the glass.`,
    "Right-hand wall is the pool front, opening onto the existing terrace. That matches the recalled arrangement (bar ahead, balcony to the right) only as a blockout.",
  ];
  // The counter occupies the far end. Stop the stage short of its near face so the two footprints do not meet.
  const stageZ0 = z0 + 0.5;
  const stageW = Math.min(v.stage[0], depth - 1.6, barZ - barD / 2 - 0.35 - stageZ0);
  const stageD = Math.min(v.stage[1], (width - 1.2) * 0.34);
  const stage = stageW >= 1.6 && stageD >= 1.6 ? {
    at: world(frame, x1 - width + WALL + stageD / 2, stageZ0 + stageW / 2),
    yaw: yawOf(frame.z),
    size: [stageD, v.stage[2], stageW] as [number, number, number],
    ring: rect(frame, x1 - width + WALL, x1 - width + WALL + stageD, stageZ0, stageZ0 + stageW),
  } : null;
  if (!stage) notes.push("The 3 × 2.5 m stage does not fit this shell; no stage platform was forced in.");
  else if (stageW < v.stage[0] - 0.05 || stageD < v.stage[1] - 0.05) notes.push(`Stage is ${stageD.toFixed(2)} m deep by ${stageW.toFixed(2)} m along the glass, and stops before the counter. The recalled 3 m by 2.5 m platform does not fit this frontage.`);
  const column = world(frame, x1 - width + WALL + stageD + 0.7, z0 + depth * 0.55);
  const doorEdge = doorOn(room, 1, 0.35, 0.35 + DOOR / depth);
  const nearOutside = world(frame, x1 - width / 2, z0 - 0.5);
  const nearDoor = !pointInRing(nearOutside[0], nearOutside[1], host.ring) ? doorOn(room, 0, 0.25, 0.25 + DOOR / width) : null;
  notes.push(nearDoor
    ? "A second opening is cut on the near wall only because that wall is already the outside of the shell. It is not a confirmed door."
    : "The near wall is still inside the building, so the provisional street entrance is not opened. Entry for review is the terrace door.");
  const seatX0 = x1 - width + (stage ? stageD + 0.8 : 0.6);
  const seatZ1 = barZ - barD / 2 - 0.9;
  const doorPoint = world(frame, x1 - 0.3, z0 + depth * 0.45);
  const barFront = world(frame, barX, barZ - barD);
  const tables = seat(frame, seatX0, x1 - 0.7, z0 + 0.8, seatZ1, doorPoint, barFront, v.tables);
  fillTables(frame, room, tables, v.tables, seatX0, x1 - 0.7, z0 + 0.8, seatZ1, doorPoint, barFront);
  return {
    id: "90miles", name: v.name, frame, room, floor: room, doorEdge, nearDoor, column, columnDiameter: v.columnDiameter,
    bar: { at: world(frame, barX, barZ), yaw: yawOf(mul(frame.z, -1)), size: [barLen, v.barHeight, barD], local: [barX, barZ] },
    backbar: { at: world(frame, barX, z0 + depth - WALL - back / 2), yaw: yawOf(mul(frame.z, -1)), size: [barLen, 1.6, back], local: [barX, z0 + depth - WALL - back / 2] },
    stage, tables, stools: [], pendants: [],
    piano: stage ? { at: stage.at, yaw: stage.yaw } : null,
    balcony: bandOutside(room, doorEdge, v.balconyDepthTarget),
    notes, fitted: { width, depth, bar: barLen },
  };
}

function buildEnrique(host: Host): Venue {
  const [e0, e1] = spec.venues.enriques.frontEdges;
  expectEdge(host, e0, [-34.9, 78.36], "Enrique front");
  const inward = unit(add(inwardNormal(host.ring, e0), inwardNormal(host.ring, e1)));
  const origin = host.ring[e0];
  const frame: Frame = { origin, x: [-inward[1], inward[0]], z: inward };
  const front = [host.ring[e0], host.ring[e1], host.ring[(e1 + 1) % host.ring.length]];
  const xs = front.map((p) => localOf(frame, p)[0]);
  const zs = front.map((p) => localOf(frame, p)[1]);
  const xHi = Math.max(...xs) - WALL;
  const v = spec.venues.enriques;
  // The glazed front kinks, and the west end of it is shallow. The room starts behind that kink and keeps to the deeper east end.
  let dining = v.diningAlongTarget;
  let barAlong = v.barRoomAlongTarget;
  let depth = v.clearDepthTarget;
  const z0 = Math.max(...zs) + WALL;
  const place = () => xHi - (barAlong + dining);
  const fit = () => place() > Math.min(...xs) + WALL && fits(host, frame, place(), xHi, z0, z0 + depth);
  while ((dining > 2.5 || barAlong > 6.5) && !fit()) {
    if (dining > 2.5) dining -= 0.25;
    else barAlong -= 0.25;
  }
  while (depth > 5 && !fit()) depth -= 0.25;
  while ((dining > 2 || barAlong > 4) && !fit()) {
    if (dining > 2) dining -= 0.25;
    else barAlong -= 0.25;
  }
  if (!fit()) throw new Error("Enrique's room does not fit the shell");
  const xLo = place();
  const room = rect(frame, xLo, xHi, z0, z0 + depth);
  const barLen = Math.min(v.barLengthTarget, barAlong - 1.1);
  const barX = xLo + barAlong / 2;
  const barZ = z0 + depth - WALL - v.backbarDepth - v.serviceAisle - v.barDepth / 2;
  const notes = [
    `Illustrative plan was a 12 × 8 m bar room plus a 5 × 8 m dining room. The deeper part of this front holds a ${barAlong.toFixed(2)} m bar room and a ${dining.toFixed(2)} m dining room, ${depth.toFixed(2)} m deep. The shallower west tip is left as the existing shell.`,
    "Dining sits to the right when facing the bar. That side is a blockout; the photos do not fix it.",
    "The glazed front faces the pool terrace. Part6, the existing glazed wing, is opened only at the door so the wing is not a second shell.",
    "Bar length, stool count and pendant count are from the concept board, then shortened to the shell. They are not a measured fit-out.",
  ];
  const doorFrom = (barAlong * 0.5 - DOOR / 2) / (barAlong + dining);
  const doorTo = doorFrom + DOOR / (barAlong + dining);
  const column = world(frame, xLo + barAlong * 0.48, z0 + depth * 0.46);
  const barDoor = world(frame, barX, z0 + 0.9);
  const barFace = world(frame, barX, barZ - 1);
  const tables = seat(frame, xLo + 0.7, xLo + barAlong - 0.7, z0 + 1.1, barZ - 1.1, barDoor, barFace, Math.min(v.tables, 3));
  const dineDoor = world(frame, xLo + barAlong + dining / 2, z0 + depth / 2);
  const dineFace = world(frame, xLo + barAlong + dining / 2, z0 + 0.4);
  tables.push(...seat(frame, xLo + barAlong + 0.6, xLo + barAlong + dining - 0.5, z0 + 0.8, z0 + depth - 0.8, dineDoor, dineFace, 2));
  fillTables(frame, room, tables, v.tables, xLo + 0.7, xLo + barAlong + dining - 0.5, z0 + 0.8, barZ - 1.1, barDoor, barFace);
  const stools = Array.from({ length: v.stools }, (_, i) => {
    const t = (i + 0.5) / v.stools;
    return { at: world(frame, barX - barLen / 2 + barLen * t, barZ - v.barDepth / 2 - 0.45) };
  }).filter((s) => Math.abs(localOf(frame, s.at)[0] - barX) < barLen / 2);
  const pendants = Array.from({ length: v.pendants }, (_, i) => ({
    at: world(frame, barX - barLen / 2 + barLen * (i + 0.5) / v.pendants, barZ),
  }));
  return {
    id: "enriques", name: v.name, frame, room, floor: room,
    doorEdge: doorOn(room, 0, doorFrom, doorTo), nearDoor: null, column, columnDiameter: v.columnDiameter,
    bar: { at: world(frame, barX, barZ), yaw: yawOf(mul(frame.z, -1)), size: [barLen, v.barHeight, v.barDepth], local: [barX, barZ] },
    backbar: { at: world(frame, barX, z0 + depth - WALL - v.backbarDepth / 2), yaw: yawOf(mul(frame.z, -1)), size: [barLen, 1.5, v.backbarDepth], local: [barX, z0 + depth - WALL - v.backbarDepth / 2] },
    stage: null, piano: null, tables, stools, pendants,
    balcony: bandOutside(room, doorOn(room, 0, doorFrom, doorTo), v.terraceDepthTarget),
    notes, fitted: { width: barAlong + dining, depth, bar: barLen, dining },
  };
}

const TABLE_SPAN = 0.9;

function footprintsClear(a: Vec2, b: Vec2, span = TABLE_SPAN): boolean {
  return Math.abs(a[0] - b[0]) >= span || Math.abs(a[1] - b[1]) >= span;
}

function seat(frame: Frame, x0: number, x1: number, z0: number, z1: number, door: Vec2, barFront: Vec2, count: number): { at: Vec2; local: Vec2 }[] {
  const out: { at: Vec2; local: Vec2 }[] = [];
  const spanX = x1 - x0, spanZ = z1 - z0;
  if (spanX < 0.8 || spanZ < 0.8) return out;
  const cols = Math.max(1, Math.floor(spanX / TABLE_SPAN));
  const rows = Math.max(1, Math.floor(spanZ / TABLE_SPAN));
  for (let i = 0; i < count; i++) {
    const col = i % cols, row = Math.floor(i / cols);
    if (row >= rows) break;
    const local: Vec2 = [x0 + (col + 0.5) * (spanX / cols), z0 + (row + 0.5) * (spanZ / rows)];
    if (!placeTable(frame, local, door, barFront, out)) continue;
    out.push({ at: world(frame, local[0], local[1]), local });
  }
  return out;
}

function fillTables(frame: Frame, room: Vec2[], tables: { at: Vec2; local: Vec2 }[], limit: number, x0: number, x1: number, z0: number, z1: number, door: Vec2, barFront: Vec2): void {
  for (let z = z0 + 0.45; z <= z1 - 0.45 && tables.length < limit; z += TABLE_SPAN) {
    for (let x = x0 + 0.45; x <= x1 - 0.45 && tables.length < limit; x += TABLE_SPAN) {
      const local: Vec2 = [x, z];
      const at = world(frame, x, z);
      if (!pointInRing(at[0], at[1], room) || !placeTable(frame, local, door, barFront, tables)) continue;
      tables.push({ at, local });
    }
  }
}

function placeTable(frame: Frame, local: Vec2, door: Vec2, barFront: Vec2, existing: { local: Vec2 }[]): boolean {
  const at = world(frame, local[0], local[1]);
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

function fallRails(venue: Venue): Vec2[][] {
  const door = lerp(venue.doorEdge[0], venue.doorEdge[1], 0.5);
  const rings: Vec2[][] = [];
  const ring = poolTerraceRing;
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length];
    const edge = sub(b, a), L = len(edge);
    if (L < 1.2) continue;
    const mid = lerp(a, b, 0.5);
    if (dist(mid, door) > 16) continue;
    let n = unit([-edge[1], edge[0]]);
    if (pointInRing(mid[0] + n[0] * 0.4, mid[1] + n[1] * 0.4, ring)) n = mul(n, -1);
    if (dot(n, unit(sub(mid, door))) < 0.35) continue;
    const t = unit(edge);
    rings.push([add(a, t, 0.15), add(b, t, -0.15), add(add(b, t, -0.15), n, 0.12), add(add(a, t, 0.15), n, 0.12)]);
  }
  return rings;
}

function partitionRings(venue: Venue): Vec2[][] {
  if (venue.id !== "enriques") return [];
  const xs = venue.room.map((p) => localOf(venue.frame, p)[0]);
  const zs = venue.room.map((p) => localOf(venue.frame, p)[1]);
  const x1 = Math.max(...xs);
  const dining = venue.fitted.dining ?? Math.max(2, venue.fitted.width - venue.fitted.bar - 1);
  if (dining < 2.2) return [];
  const xSplit = x1 - dining;
  const z0 = Math.min(...zs) + 0.15, z1 = Math.max(...zs) - 0.15;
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
    anchor(v, `${v.id}.bar`, "bar-front", v.bar.at, v.bar.yaw, v.bar.size, v.bar.local, "Front counter. Length is the fitted shell length, not the concept board."),
    anchor(v, `${v.id}.backbar`, "back-bar", v.backbar.at, v.backbar.yaw, v.backbar.size, v.backbar.local, "Service side against the far wall. Aisle between it and the counter is not a required player route."),
  ];
  if (v.stage) list.push(anchor(v, `${v.id}.stage`, "stage", v.stage.at, v.stage.yaw, v.stage.size, localOf(v.frame, v.stage.at), "Left of the room when facing the bar. Height 0.2 m is a placeholder."));
  if (v.piano) list.push(anchor(v, `${v.id}.piano`, "piano", v.piano.at, v.piano.yaw, [1.5, 1.05, 0.6], localOf(v.frame, v.piano.at), "White piano is recalled, not measured. Floor contact is the stage top. The exact instrument is unknown.", "placeholder", v.stage?.size[1] ?? 0));
  if (v.column) list.push(anchor(v, `${v.id}.column`, "column", v.column, 0, [v.columnDiameter, CEILING, v.columnDiameter], localOf(v.frame, v.column), "A column is recalled. This position is a placeholder off the main route."));
  const openingYaw = yawWidthAlong(sub(v.doorEdge[1], v.doorEdge[0]));
  list.push(anchor(v, `${v.id}.glazing`, "glazing", lerp(v.doorEdge[0], v.doorEdge[1], 0.5), openingYaw, [dist(v.doorEdge[0], v.doorEdge[1]) + 2, 2.2, 0.08], localOf(v.frame, lerp(v.doorEdge[0], v.doorEdge[1], 0.5)), "Opening in the existing shell wall. Width follows the door edge. Bay rhythm is not taken from the concept board."));
  list.push(anchor(v, `${v.id}.entrance`, "entrance", lerp(v.doorEdge[0], v.doorEdge[1], 0.5), openingYaw, [DOOR, 2.2, WALL], localOf(v.frame, lerp(v.doorEdge[0], v.doorEdge[1], 0.5)), v.nearDoor ? "Terrace door. A second opening is on the near wall where the shell already ends." : "Connected entrance onto the existing terrace. The street door is not confirmed. Width follows the door edge."));
  const band = v.balcony.reduce((s, p) => [s[0] + p[0], s[1] + p[1]] as Vec2, [0, 0] as Vec2).map((n) => n / v.balcony.length) as Vec2;
  if (v.id === "90miles") list.push(anchor(v, "90miles.balcony", "balcony", band, openingYaw, [v.fitted.depth, 1.05, spec.venues["90miles"].balconyDepthTarget], localOf(v.frame, band), "The balcony is the existing terrace roof outside this front. 2 m is the illustrative depth, not a survey."));
  if (v.id === "enriques") list.push(anchor(v, "enriques.terrace", "terrace", band, openingYaw, [v.fitted.width, 1.05, spec.venues.enriques.terraceDepthTarget], localOf(v.frame, band), "Raised terrace: the existing part4 roof overlooking the pool. Not a patio. 2.5 m is illustrative."));
  if (v.id === "enriques") {
    const xs = v.room.map((p) => localOf(v.frame, p)[0]);
    const zs = v.room.map((p) => localOf(v.frame, p)[1]);
    const diningW = v.fitted.dining ?? Math.max(2, v.fitted.width - v.fitted.bar - 1);
    const cx = Math.max(...xs) - diningW / 2;
    const cz = (Math.min(...zs) + Math.max(...zs)) / 2;
    list.push(anchor(v, "enriques.dining", "dining-room", world(v.frame, cx, cz), v.bar.yaw, [diningW, CEILING, Math.max(...zs) - Math.min(...zs)], [cx, cz], "Adjoining zone to the right when facing the bar. Side is a blockout."));
  }
  v.tables.forEach((t, i) => list.push(anchor(v, `${v.id}.table.${i + 1}`, "table", t.at, v.bar.yaw, [0.8, 0.75, 0.8], t.local, "Loose table in the seating zone, clear of the 1.1 m route. Count is not a known capacity.", "placeholder")));
  v.stools.forEach((s, i) => list.push(anchor(v, `enriques.stool.${i + 1}`, "stool", s.at, v.bar.yaw, [0.4, 0.75, 0.4], localOf(v.frame, s.at), "Stool spacing along the fitted counter. The board's count of 8 is illustrative.", "placeholder")));
  v.pendants.forEach((p, i) => list.push(anchor(v, `enriques.pendant.${i + 1}`, "pendant", p.at, 0, [0.35, 0.7, 0.35], localOf(v.frame, p.at), "Socket only. No light is added in the greybox. Height is the fixture, not a verified hanging length.", "placeholder")));
  return list;
}

function compute(): Layout {
  const mass = byId.get(HOSTS.mass);
  const wing = byId.get(HOSTS.enriqueWing);
  if (!mass) throw new Error(`missing restaurant shell ${HOSTS.mass}`);
  const miles = buildNinety(mass);
  const enrique = buildEnrique(mass);
  const venues = [miles, enrique];
  const cuts = venues.flatMap((venue) => {
    const doors = [venue.doorEdge, ...(venue.nearDoor ? [venue.nearDoor] : [])];
    return [venue.room, ...doors.map((door) => doorTongue(venue.room, door[0], door[1]))];
  });
  const openings: Vec2[][] = venues.flatMap((venue) => [venue.doorEdge, ...(venue.nearDoor ? [venue.nearDoor] : [])]);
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
    venues, anchors: venues.flatMap(anchorsOf), rails: venues.flatMap(fallRails), openings,
    floors: venues.map((v) => ({ id: v.id, ring: v.floor })),
    notes: [
      "Placement reuses registry 6364501UF1366S. The concept-board map inset was not used.",
      "Interior partitions, door positions, bar lengths and the dining room's side are inferred. They stay in data/restaurant_interiors.json and this module so they can move without rebuilding props.",
      "The terrace walking surface is the existing part4 roof. No second floor is laid on it.",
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

export function restaurantFixtureRings(rails = restaurantLayout().rails): Vec2[][] {
  const layout = restaurantLayout();
  const rings: Vec2[][] = [...rails, ...layout.venues.flatMap(partitionRings)];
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
    status: "layout-review",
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
${layout.venues.map((v) => `<path d="${path(v.room)}" fill="${v.id === "90miles" ? "#d9cfc6" : "#efe6d6"}" stroke="#3d3832" stroke-width="1.4"/>`).join("\n")}
${shellRings.map((ring) => `<path d="${path(ring)}" fill="none" stroke="#24211d" stroke-width="1.2"/>`).join("\n")}
${layout.venues.map((v) => text(v.room.reduce((s, p) => [s[0] + p[0], s[1] + p[1]] as Vec2, [0, 0] as Vec2).map((n) => n / v.room.length) as Vec2, `${v.name} ${v.fitted.width.toFixed(1)}×${v.fitted.depth.toFixed(1)} m inferred`)).join("\n")}
${text(north, "N (−z)")}
<text x="${pad}" y="${h - 14}" font-size="12" font-family="sans-serif" fill="#5c564c">Existing terrace roof and registry shell. Dimensions are fitted, not surveyed. Concept boards were not used as a plan.</text>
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
  const barMat: Record<string, THREE.Material> = { "90miles": grey("#7a3032", 0.55), enriques: grey("#e4dfd6", 0.7) };
  const topMat: Record<string, THREE.Material> = { "90miles": grey("#4a1e22", 0.4), enriques: grey("#1c1c1c", 0.35) };
  for (const floor of layout.floors) {
    const shape = new THREE.Shape(floor.ring.map(([x, z]) => new THREE.Vector2(x, -z)));
    const mesh = new THREE.Mesh(new THREE.ShapeGeometry(shape), floorMat[floor.id]);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.y = 0.01;
    mesh.name = `restaurant-floor:${floor.id}`;
    mesh.receiveShadow = true;
    mesh.userData.referenceSurface = true;
    root.add(mesh);
    const venue = layout.venues.find((v) => v.id === floor.id)!;
    const ceilingMat = venue.id === "90miles" ? grey("#2c2926") : grey("#f3efe4");
    ceilingMat.side = THREE.BackSide;
    const ceiling = new THREE.Mesh(new THREE.ShapeGeometry(shape), ceilingMat);
    ceiling.rotation.x = -Math.PI / 2;
    ceiling.position.y = CEILING;
    ceiling.name = `restaurant-ceiling:${floor.id}`;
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
  for (const ring of layout.rails) {
    const c = ring.reduce((s, p) => [s[0] + p[0], s[1] + p[1]] as Vec2, [0, 0] as Vec2).map((n) => n / ring.length) as Vec2;
    const edge = sub(ring[1], ring[0]);
    addBox(root, "restaurant-rail", c, 0.52, [0.08, 1.05, dist(ring[0], ring[1])], Math.atan2(edge[0], edge[1]), grey("#9aa3a8", 0.45), true);
  }
  if (typeof location !== "undefined" && new URLSearchParams(location.search).has("restaurantPlan")) {
    if (typeof document !== "undefined" && !document.getElementById("restaurant-plan-legend")) {
      const legend = document.createElement("aside");
      legend.id = "restaurant-plan-legend";
      legend.textContent = "Greybox plan, inferred: red is 90 Miles, blue is Enrique’s, tan is the existing terrace roof. Not a survey.";
      Object.assign(legend.style, { position: "fixed", left: "12px", bottom: "78px", zIndex: "6", maxWidth: "280px", padding: "8px 10px", background: "#fffdf8f2", border: "1px solid #c9bfae", borderRadius: "8px", color: "#263b32", font: "13px system-ui, sans-serif" });
      document.body.append(legend);
    }
    for (const id of [HOSTS.mass, HOSTS.enriqueWing]) {
      const roof = scene.getObjectByName(`building-roof:${id}`);
      if (roof) roof.visible = false;
    }
    const lines = new THREE.Group();
    lines.name = "restaurant-plan";
    const draw = (ring: Vec2[], color: string) => {
      const geo = new THREE.BufferGeometry().setFromPoints([...ring, ring[0]].map(([x, z]) => new THREE.Vector3(x, 0.35, z)));
      lines.add(new THREE.Line(geo, new THREE.LineBasicMaterial({ color })));
    };
    for (const venue of layout.venues) draw(venue.room, venue.id === "90miles" ? "#7a3032" : "#1d4e86");
    draw(poolTerraceRing, "#8a7048");
    root.add(lines);
  }
}
