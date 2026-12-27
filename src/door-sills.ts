import * as THREE from "three";
import data from "../data/door_sills.json";
import skeleton from "../public/map/skeleton.json";
import { closestOnSegment, pointInRing } from "./geom";
import { photoTexture, plasterMaterial, surfaceTexture } from "./materials";
import { cornerFootpathGroundOffset } from "./eva-west-frontages";
import { siteY } from "./terrain";
import type { Vec2 } from "./types";

/** Issue #57: sills, the kerbed Dalí footpath and the south Dalí arch approach (data/door_sills.json).
 * All three are ground-height offsets the player steps over; house floors are untouched. */
export const doorSills = data;
type Sill = (typeof data.sills)[number];
const kerb = data.footpathKerb, ap = data.approach;
const dot = (p: Vec2, o: Vec2, u: Vec2) => (p[0] - o[0]) * u[0] + (p[1] - o[1]) * u[1];
const at = (o: Vec2, u: Vec2, a: number, v: Vec2, b: number): Vec2 => [o[0] + u[0] * a + v[0] * b, o[1] + u[1] * a + v[1] * b];

// ---- Sills: a block from the door face out towards the lawn or lane.
const sillAcross = (s: Sill): Vec2 => [-s.outward[1], s.outward[0]];
export const sillRing = (s: Sill): Vec2[] => {
  const d = s.door as Vec2, o = s.outward as Vec2, w = sillAcross(s), h = s.width / 2;
  return [at(d, w, -h, o, 0), at(d, w, h, o, 0), at(d, w, h, o, s.depth), at(d, w, -h, o, s.depth)];
};
/** A sill is level: one riser above the ground at the middle of its front edge, whatever the lie of the land. */
export const sillTop = (s: Sill): number => siteY(...at(s.door as Vec2, s.outward as Vec2, s.depth, sillAcross(s), 0)) + s.rise;
function sillRise(x: number, z: number): number | undefined {
  for (const s of data.sills) {
    const p: Vec2 = [x, z], a = dot(p, s.door as Vec2, sillAcross(s)), b = dot(p, s.door as Vec2, s.outward as Vec2);
    if (Math.abs(a) <= s.width / 2 && b >= 0 && b <= s.depth) return Math.max(0, sillTop(s) - siteY(x, z));
  }
  return undefined;
}

// ---- Dalí frontage: stations along the kerb (s) and across towards the houses (c).
const kOrigin = kerb.origin as Vec2, kAlong = kerb.along as Vec2, kToward = kerb.toward as Vec2;
export const kerbPoint = (s: number, c: number): Vec2 => at(kOrigin, kAlong, s, kToward, c);
/** Inner edge of the raised band: the asphalt kerb, or the path's own edge where cars nose up to it. */
const bandStart = (s: number) => (s < kerb.pathKerbFrom ? 0 : kerb.pathEdge);
const bandHeight = (s: number) => kerb.rise * Math.min(1, Math.max(0, s / kerb.taper));
function kerbRise(x: number, z: number): number | undefined {
  const s = dot([x, z], kOrigin, kAlong), c = dot([x, z], kOrigin, kToward);
  if (s < 0 || s > kerb.length || c > kerb.width || c < bandStart(s)) return undefined;
  const kw = kerb.kerbWidth;
  const white = (s >= kerb.taper && s <= kerb.pathKerbFrom && c <= kw) ||
    (s >= kerb.pathKerbFrom - kw && s <= kerb.pathKerbFrom && c >= kw && c <= kerb.pathEdge + kw) ||
    (s >= kerb.pathKerbFrom && c <= kerb.pathEdge + kw);
  if (white) return bandHeight(s) + 0.012;
  if (s >= kerb.lawn.from && s <= kerb.lawn.to && c >= kerb.lawn.across[0] && c <= kerb.lawn.across[1]) return bandHeight(s) - 0.01;
  if (s >= kerb.drain.along[0] && s <= kerb.drain.along[1] && c >= kerb.drain.across[0] && c <= kerb.drain.across[1]) return bandHeight(s) + 0.006;
  return bandHeight(s);
}
export const footpathBandRing: Vec2[] = [
  kerbPoint(0, 0), kerbPoint(kerb.pathKerbFrom, 0), kerbPoint(kerb.pathKerbFrom, kerb.pathEdge), kerbPoint(kerb.length, kerb.pathEdge),
  kerbPoint(kerb.length, kerb.width), kerbPoint(0, kerb.width),
];
export const footpathLawnRing: Vec2[] = [
  kerbPoint(kerb.lawn.from, kerb.lawn.across[0]), kerbPoint(kerb.lawn.to, kerb.lawn.across[0]),
  kerbPoint(kerb.lawn.to, kerb.lawn.across[1]), kerbPoint(kerb.lawn.from, kerb.lawn.across[1]),
];
/** Finite asphalt contact: the unchanged ribbon edge, then the inward-turned path kerb. */
export const footpathParkingApronRing: Vec2[] = [
  kerbPoint(kerb.taper, -kerb.parkingApron.overlap), kerbPoint(kerb.length, -kerb.parkingApron.overlap),
  kerbPoint(kerb.length, kerb.pathEdge), kerbPoint(kerb.pathKerbFrom, kerb.pathEdge),
  kerbPoint(kerb.pathKerbFrom, 0), kerbPoint(kerb.taper, 0),
];
/** The photographed white kerb: along the asphalt, turned in at the lawn's end, then along the path edge. */
export const footpathKerbLine: Vec2[] = [
  kerbPoint(kerb.taper, 0), kerbPoint(kerb.pathKerbFrom, 0), kerbPoint(kerb.pathKerbFrom, kerb.pathEdge), kerbPoint(kerb.length, kerb.pathEdge), kerbPoint(kerb.length, kerb.width),
];
export const footpathDrainRing: Vec2[] = [
  kerbPoint(kerb.drain.along[0], kerb.drain.across[0]), kerbPoint(kerb.drain.along[1], kerb.drain.across[0]),
  kerbPoint(kerb.drain.along[1], kerb.drain.across[1]), kerbPoint(kerb.drain.along[0], kerb.drain.across[1]),
];

// ---- South Dalí approach: t outward from the arch, q to the right walking in.
const aArch = ap.arch as Vec2, aOut = ap.outward as Vec2, aRight: Vec2 = [aOut[1], -aOut[0]]; // right-hand side walking in
export const approachPoint = (t: number, q: number): Vec2 => at(aArch, aOut, t, aRight, q);
export function approachSurface(t: number): number {
  if (t <= ap.level) return ap.rise;
  if (t <= ap.slope) return ap.rise + (ap.footRise - ap.rise) * (t - ap.level) / (ap.slope - ap.level);
  return ap.footRise * Math.max(0, ap.foot - t) / (ap.foot - ap.slope);
}
/** Inner half-width (flagstone edge) on one side; narrows smoothly into the parking chute (IMG_2283, IMG_2984). */
export function approachInner(t: number, side: "left" | "right"): number {
  if (ap.flare.side !== "both" && side !== ap.flare.side) return ap.halfWidth;
  const u = Math.min(1, Math.max(0, (t - ap.flare.from) / (ap.flare.to - ap.flare.from)));
  const smooth = 0.5 - 0.5 * Math.cos(Math.PI * u);
  return ap.halfWidth + ap.flare.extra * smooth;
}
const archSillEnd = 0.38;
const approachStations = [
  0,
  archSillEnd,
  ap.level,
  ap.flare.from,
  ap.flare.from + (ap.flare.to - ap.flare.from) * 0.2,
  ap.flare.from + (ap.flare.to - ap.flare.from) * 0.4,
  ap.flare.from + (ap.flare.to - ap.flare.from) * 0.6,
  ap.flare.from + (ap.flare.to - ap.flare.from) * 0.8,
  ap.flare.to,
  ap.slope,
  ap.foot,
];
/** The 2 m grid includes the ground on either side of this narrow path. Use the
 * surveyed profile from the asphalt toe for both paving and contact, even where
 * the interpolated grid is higher (levels_survey.json: dali-south-approach). */
export const approachBase = (): number => siteY(...approachPoint(ap.foot, 0));
const approachY = (t: number) => approachBase() + approachSurface(t);
const surfaceOffset = (p: Vec2, t: number) => approachY(t) - siteY(...p);
const kerbProfile: [number, number][] = [[0, 0], [0.15, 0.045], [0.5, 0.068], [0.85, 0.045], [1, 0]];
function approachKerbHeight(t: number, k: number): number {
  const base = ap.kerbHeight * (0.78 + 0.22 * (t / ap.foot));
  for (let i = 1; i < kerbProfile.length; i++) {
    const [k0, h0] = kerbProfile[i - 1], [k1, h1] = kerbProfile[i];
    if (k <= k1) return base + h0 + (h1 - h0) * (k - k0) / (k1 - k0);
  }
  return base;
}
function approachRise(x: number, z: number): number | undefined {
  // The recorded direction is rounded. Invert the same basis used by approachPoint.
  const norm = aOut[0] ** 2 + aOut[1] ** 2;
  const t = dot([x, z], aArch, aOut) / norm, q = dot([x, z], aArch, aRight) / norm;
  if (t < 0 || t > ap.foot) return undefined;
  // The curved flare is tessellated at the same stations as the paving.
  const side = q >= 0 ? "right" : "left";
  let inner = approachInner(t, side);
  if (t > ap.flare.from && t < ap.flare.to) {
    const i = approachStations.findIndex(station => station >= t);
    const a = approachStations[i - 1], b = approachStations[i];
    inner = THREE.MathUtils.lerp(approachInner(a, side), approachInner(b, side), (t - a) / (b - a));
  }
  const edge = Math.abs(q) - inner;
  if (edge > ap.kerbWidth) return undefined;
  return surfaceOffset([x, z], t) + (edge > 0 ? approachKerbHeight(t, edge / ap.kerbWidth) : 0);
}
export const approachRing: Vec2[] = [
  ...approachStations.map((t) => approachPoint(t, approachInner(t, "right") + ap.kerbWidth)),
  ...[...approachStations].reverse().map((t) => approachPoint(t, -(approachInner(t, "left") + ap.kerbWidth))),
];
export const approachKerbLines: Vec2[][] = (["left", "right"] as const).map((side) =>
  approachStations.map((t) => approachPoint(t, (side === "right" ? 1 : -1) * (approachInner(t, side) + ap.kerbWidth / 2))));

/** Visual datums are shared by meshes and the finite player-ground correction. */
export const ELENA_SURFACE = data.datums.elenaSurface, DALI_SURFACE = data.datums.daliSurface;
const localRings = [...data.sills.map(sillRing), footpathBandRing, footpathParkingApronRing, approachRing];
const reach = data.datums.fullApron + data.datums.blendApron;
const points = localRings.flat();
const bounds = {minX:Math.min(...points.map(p=>p[0]))-reach,maxX:Math.max(...points.map(p=>p[0]))+reach,minZ:Math.min(...points.map(p=>p[1]))-reach,maxZ:Math.max(...points.map(p=>p[1]))+reach};
const forbiddenGround = [...skeleton.buildings.filter(b=>b.floors>0&&!b.passage).map(b=>b.ring as Vec2[]),...skeleton.pools.map(p=>p.ring as Vec2[])];
/** Suppress generated illustrative objects only on the reviewed physical surfaces. */
export const inDoorSillReview = (x:number,z:number):boolean => localRings.some(r=>pointInRing(x,z,r));
/** Extra ground over the inherited player datum. The apron blend is a movement
 * approximation; the photographed feature itself stands at its visible mesh datum. */
export function doorSillsGroundOffset(x: number, z: number): number {
  if(x<bounds.minX||x>bounds.maxX||z<bounds.minZ||z>bounds.maxZ)return 0;
  // #342 handed footpathKerb s 0-2.5 to the Eva–Dalí corner footpath, which sets its own ground (src/boundaries.ts).
  if(cornerFootpathGroundOffset(x,z))return 0;
  // The passage cut opens the registry facade at the arch. Its footprint must
  // not erase the last centimetres of the approach before the tiled arcade.
  const approach = approachRise(x, z);
  if (approach !== undefined) return DALI_SURFACE - data.datums.legacyPlayerSurface + approach;
  const gap=(ring:Vec2[])=>pointInRing(x,z,ring)?0:Math.min(...ring.map((a,i)=>closestOnSegment(x,z,...a,...ring[(i+1)%ring.length]).d));
  const sillDistance=Math.min(...data.sills.map(s=>gap(sillRing(s))));
  const roadDistance=Math.min(...[footpathBandRing,footpathParkingApronRing,approachRing].map(gap));
  const distance=Math.min(sillDistance,roadDistance);
  if(distance>=reach||forbiddenGround.some(r=>pointInRing(x,z,r)))return 0;
  const weight=Math.max(0,Math.min(1,1-(distance-data.datums.fullApron)/data.datums.blendApron));
  const datum=(sillDistance<roadDistance?ELENA_SURFACE:DALI_SURFACE)-data.datums.legacyPlayerSurface;
  return datum*weight + (sillRise(x,z) ?? kerbRise(x,z) ?? 0);
}

// ---- Meshes. Built on the visual surface of each place, lifted by siteY per vertex (not draped).
const quad = (positions: number[], a: number[], b: number[], c: number[], d: number[]) => positions.push(...a, ...b, ...c, ...a, ...c, ...d);
const lift = (p: Vec2, datum: number, h: number) => [p[0], siteY(...p) + datum + h, p[1]];
function mesh(positions: number[], material: THREE.Material, name: string): THREE.Mesh {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  const uv: number[] = [];
  const c = Math.cos((26 * Math.PI) / 180), s = Math.sin((26 * Math.PI) / 180);
  for (let i = 0; i < positions.length; i += 3) {
    const x = positions[i], z = positions[i + 2];
    uv.push(x * c - z * s, x * s + z * c);
  }
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  geometry.computeVertexNormals();
  const m = new THREE.Mesh(geometry, material);
  m.name = name; m.userData.noDrape = true; m.castShadow = m.receiveShadow = true;
  return m;
}
/** The stations split no more than half a unit apart, so a surface lifted per vertex follows the ground. */
const dense = (stations: number[]): number[] => stations.flatMap((b, i) => {
  if (!i) return [b];
  const a = stations[i - 1], n = Math.max(1, Math.ceil(Math.abs(b - a) / 0.5));
  return Array.from({ length: n }, (_, k) => a + (b - a) * (k + 1) / n);
});
/** Top surface over a (u,v) grid, plus optional vertical faces down to the datum along its edges. */
function sheet(point: (u: number, v: number) => Vec2, stationsU: number[], stationsV: number[], height: (u: number, v: number) => number, datum: number): number[] {
  const out: number[] = [], us = dense(stationsU), vs = dense(stationsV);
  for (let i = 1; i < us.length; i++) for (let j = 1; j < vs.length; j++) {
    const v = (a: number, b: number) => lift(point(a, b), datum, height(a, b));
    quad(out, v(us[i - 1], vs[j - 1]), v(us[i - 1], vs[j]), v(us[i], vs[j]), v(us[i], vs[j - 1]));
  }
  return out;
}
function face(a: Vec2, b: Vec2, datum: number, ha: number, hb: number): number[] {
  const out: number[] = [], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.5));
  const at = (t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], h = (t: number) => ha + (hb - ha) * t;
  for (let k = 0; k < n; k++) {
    const t0 = k / n, t1 = (k + 1) / n;
    quad(out, lift(at(t0), datum, -0.01), lift(at(t0), datum, h(t0)), lift(at(t1), datum, h(t1)), lift(at(t1), datum, -0.01));
  }
  return out;
}

export function addDoorSills(scene: THREE.Scene): void {
  const white = plasterMaterial("#fffdf3"), red = new THREE.MeshStandardMaterial({ color: "#a75d43", map: surfaceTexture("paving"), roughness: 1 });
  red.side = white.side = THREE.DoubleSide;
  for (const s of data.sills) {
    const ring = sillRing(s), y = sillTop(s), top = (a: Vec2) => lift(a, ELENA_SURFACE, y - siteY(...a)), treads: number[] = [], sides: number[] = [];
    quad(treads, top(ring[0]), top(ring[3]), top(ring[2]), top(ring[1]));
    for (let i = 0; i < 4; i++) {const a = ring[i], b = ring[(i + 1) % 4];sides.push(...face(a, b, ELENA_SURFACE, y - siteY(...a), y - siteY(...b)));}
    scene.add(mesh(treads, s.tread === "red" ? red : white, s.id + "-tread"), mesh(sides, white, s.id + "-riser"));
  }
  // The kerbed footpath: tiles, the lawn strip, the white kerb and its faces, and the porch drain.
  const asphalt = new THREE.MeshStandardMaterial({color:"#7f8384",roughness:1,side:THREE.DoubleSide});
  scene.add(mesh([...sheet(kerbPoint,[kerb.taper,kerb.pathKerbFrom],[-kerb.parkingApron.overlap,0],()=>0,DALI_SURFACE),...sheet(kerbPoint,[kerb.pathKerbFrom,kerb.length],[-kerb.parkingApron.overlap,kerb.pathEdge],()=>0,DALI_SURFACE)],asphalt,kerb.id+"-parking-apron"));
  const tiles = new THREE.MeshStandardMaterial({ color: "#ffffff", map: surfaceTexture("paving"), roughness: 1, side: THREE.DoubleSide });
  const turf = new THREE.MeshStandardMaterial({ color: "#718658", map: surfaceTexture("turf"), roughness: 1, side: THREE.DoubleSide });
  const band = (s: number) => bandHeight(s);
  const L = kerb.lawn, kw = kerb.kerbWidth, path: number[] = [], lawn: number[] = [], stone: number[] = [];
  path.push(...sheet(kerbPoint, [L.from, L.to], [L.across[1], kerb.width], band, DALI_SURFACE));
  path.push(...sheet(kerbPoint, [kerb.pathKerbFrom, kerb.length], [kerb.pathEdge + kw, kerb.width], band, DALI_SURFACE));
  lawn.push(...sheet(kerbPoint, [L.from, L.to], L.across, (s) => band(s) - 0.01, DALI_SURFACE));
  const kerbTop = (s: number) => band(s) + 0.012;
  stone.push(...sheet(kerbPoint, [kerb.taper, kerb.pathKerbFrom], [0, kw], kerbTop, DALI_SURFACE));
  stone.push(...sheet(kerbPoint, [kerb.pathKerbFrom - kw, kerb.pathKerbFrom], [kw, kerb.pathEdge + kw], kerbTop, DALI_SURFACE));
  stone.push(...sheet(kerbPoint, [kerb.pathKerbFrom, kerb.length], [kerb.pathEdge, kerb.pathEdge + kw], kerbTop, DALI_SURFACE));
  stone.push(...face(kerbPoint(kerb.taper, 0), kerbPoint(kerb.pathKerbFrom, 0), DALI_SURFACE, kerbTop(kerb.taper), kerbTop(kerb.pathKerbFrom)));
  stone.push(...face(kerbPoint(kerb.pathKerbFrom, 0), kerbPoint(kerb.pathKerbFrom, kerb.pathEdge), DALI_SURFACE, kerb.rise, kerb.rise));
  stone.push(...face(kerbPoint(kerb.pathKerbFrom, kerb.pathEdge), kerbPoint(kerb.length, kerb.pathEdge), DALI_SURFACE, kerb.rise, kerb.rise));
  stone.push(...face(kerbPoint(kerb.length, kerb.pathEdge), kerbPoint(kerb.length, kerb.width), DALI_SURFACE, kerb.rise, kerb.rise));
  const grate = new THREE.MeshStandardMaterial({ color: "#3b4243", roughness: 0.8 }), drain: number[] = [];
  drain.push(...sheet(kerbPoint, kerb.drain.along, kerb.drain.across, (s) => band(s) + 0.006, DALI_SURFACE));
  scene.add(mesh(path, tiles, kerb.id + "-path"), mesh(lawn, turf, kerb.id + "-lawn"), mesh(stone, white, kerb.id + "-kerb"), mesh(drain, grate, kerb.drain.id));
  // The flagstone approach: warm sandstone crazy-paving between bullnose white kerbs, smooth arch sill, and 3-groove concrete foot strip (IMG_2283, IMG_2294, IMG_2984-2986).
  const flag = new THREE.MeshStandardMaterial({
    color: "#e6dcc8",
    map: photoTexture("crazy-paving"),
    normalMap: photoTexture("crazy-paving", true),
    normalScale: new THREE.Vector2(0.75, 0.75),
    roughness: 0.94,
    side: THREE.DoubleSide,
  });
  const concrete = new THREE.MeshStandardMaterial({ color: "#cbc4b5", roughness: 0.95, side: THREE.DoubleSide });
  const grooveMat = new THREE.MeshStandardMaterial({ color: "#767066", roughness: 0.98, side: THREE.DoubleSide });
  const along = approachStations.filter((t) => t >= archSillEnd && t <= ap.slope), stones: number[] = [], strip: number[] = [], grooves: number[] = [], kerbs: number[] = [];
  const across = (t: number, f: number) => -approachInner(t, "left") + f * (approachInner(t, "left") + approachInner(t, "right"));
  const span = (u: number, v: number) => approachPoint(u, across(u, v));
  const level = (u: number, v: number) => surfaceOffset(span(u, v), u);
  stones.push(...sheet(span, along, [0, 1], level, DALI_SURFACE));
  // Both concrete strips meet the stones flush, with only the groove markings lifted.
  strip.push(...sheet(span, [0, archSillEnd], [0, 1], level, DALI_SURFACE));
  strip.push(...sheet(span, [ap.slope, ap.foot], [0, 1], level, DALI_SURFACE));
  // A ray at the rounded road outline can pass through a 4–10 mm
  // joint. Return the concrete 16 mm under the asphalt to close it.
  // Leave the contact break and both recorded outlines at the toe.
  strip.push(...sheet(span, [ap.foot, ap.foot + .016], [0, 1],
    (u, v) => level(u, v) - .25 * (u - ap.foot), DALI_SURFACE));
  for (const frac of [0.28, 0.5, 0.72]) {
    const gt = ap.slope + (ap.foot - ap.slope) * frac;
    grooves.push(...sheet(span, [gt - 0.018, gt + 0.018], [0.16, 0.84], (u, v) => level(u, v) + 0.004, DALI_SURFACE));
  }
  // Bullnose rounded white kerbs (5-profile arch across width for smooth rounded top, IMG_2283, IMG_2984, IMG_2985).
  for (const sign of [-1, 1]) {
    const side = sign > 0 ? "right" : "left";
    const edge = (t: number, k: number) => approachPoint(t, sign * (approachInner(t, side) + k * ap.kerbWidth));
    // Tie the side faces to the paving, too. A bottom taken from the higher
    // terrain grid would leave a gap under the kerb along the flare.
    const vertex = (t: number, k: number, top: boolean) => {
      const [x, z] = edge(t, k);
      return [x, DALI_SURFACE + approachY(t) + (top ? approachKerbHeight(t, k) : -0.01), z];
    };
    const wall = (a: number, ka: number, b: number, kb: number) =>
      quad(kerbs, vertex(a, ka, false), vertex(a, ka, true), vertex(b, kb, true), vertex(b, kb, false));
    for (let p = 1; p < kerbProfile.length; p++) {
      const [k0] = kerbProfile[p - 1], [k1] = kerbProfile[p];
      for (let i = 1; i < approachStations.length; i++) {
        const a = approachStations[i - 1], b = approachStations[i];
        quad(kerbs, vertex(a, k0, true), vertex(a, k1, true), vertex(b, k1, true), vertex(b, k0, true));
      }
      wall(ap.foot, k0, ap.foot, k1);
    }
    for (let i = 1; i < approachStations.length; i++) {
      const a = approachStations[i - 1], b = approachStations[i];
      for (const k of [0, 1]) wall(a, k, b, k);
    }
  }
  scene.add(
    mesh(stones, flag, ap.id + "-flagstones"),
    mesh(strip, concrete, ap.id + "-grooved-strip"),
    mesh(grooves, grooveMat, ap.id + "-grooves"),
    mesh(kerbs, white, ap.id + "-kerbs"),
  );
}
