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
/** Visual datums are shared by meshes and the finite player-ground correction. */
export const ELENA_SURFACE = data.datums.elenaSurface, DALI_SURFACE = data.datums.daliSurface;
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
const EVA_PATH_EDGE = 1.59; // eva_west_frontages cornerFootpath.grassStrip.eastAcross at s = 2.5
const BLEND_END = kerb.taper + 2.0; // s = 4.5: smooth blend from eva-dali-corner-footpath to level Dalí footpath
const blendWeight = (s: number): number => {
  const u = Math.max(0, Math.min(1, (s - kerb.taper) / (BLEND_END - kerb.taper)));
  return u * u * (3 - 2 * u);
};
/** Inner west edge of the footpath kerb: 1.59 at s = 2.5 (matching eva-dali-corner-grass) tapering to kerb.pathEdge (1.85) by s = 4.5. */
const pathEdgeAt = (s: number): number => EVA_PATH_EDGE + (kerb.pathEdge - EVA_PATH_EDGE) * blendWeight(s);
/** True house-side footpath elevation on the lower plateau (level across c for s >= 4.5). */
const pathAbsY = (s: number): number => siteY(...kerbPoint(s, 3.0)) + DALI_SURFACE + 0.015;
/** Smoothly blended footpath elevation: exact 0.000 m match to eva-dali-corner-footpath (siteY + 0.287) at s = 2.5, level pathAbsY(s) for s >= 4.5. */
const pathY = (s: number, c: number): number => {
  const w = blendWeight(s);
  if (w >= 1) return pathAbsY(s);
  const evaY = siteY(...kerbPoint(s, c)) + DALI_SURFACE + 0.015;
  return evaY + (pathAbsY(s) - evaY) * w;
};
/** Raised parking-bay elevation: flush with live PNOA-LiDAR Dalí road asphalt at c = 0 (naturally +0.14..+0.42 m above the house-side footpath). */
const parkingAbsY = (s: number): number => siteY(...kerbPoint(s, 0)) + DALI_SURFACE;
/** Banked northern grass verge elevation: exact 0.000 m match to eva-dali-corner-grass (siteY + 0.275) at s = 2.5, banking down to footpath kerb for s >= 4.5. */
const lawnY = (s: number, c: number): number => {
  const edge = pathEdgeAt(s);
  const f = Math.max(0, Math.min(1, (c - kerb.kerbWidth) / Math.max(0.1, edge - kerb.kerbWidth)));
  const banked = (parkingAbsY(s) + 0.04) + ((pathAbsY(s) + 0.065) - (parkingAbsY(s) + 0.04)) * f;
  const w = blendWeight(s);
  if (w >= 1) return banked;
  const evaGrass = siteY(...kerbPoint(s, c)) + DALI_SURFACE + 0.003;
  return evaGrass + (banked - evaGrass) * w;
};
const retainEnd = kerb.patriciaRamp ? kerb.patriciaRamp.sFrom - kerb.patriciaRamp.hatchWidth : kerb.length;
const rampEnd = kerb.patriciaRamp ? kerb.patriciaRamp.sTo : kerb.length;
/** Inner edge of the raised band: the asphalt kerb, or the path's own edge where cars nose up to it. */
const bandStart = (s: number) => (s < kerb.pathKerbFrom ? 0 : pathEdgeAt(s));
/** Landing height south of s = 25.95: level at pathAbsY(s) at s = 25.95 (0 mm seam) & across the drain (c <= 2.45), smoothly blending longitudinally over s = 25.95..28.20 and laterally over c = 2.45..4.85 onto draped road patricia. */
const patriciaLandingY = (s: number, c: number): number => {
  const pY = pathAbsY(s);
  if (c <= 2.45) return pY;
  const uC = Math.max(0, Math.min(1, (c - 2.45) / (4.85 - 2.45)));
  const smC = uC * uC * (3 - 2 * uC);
  const sRamp = kerb.patriciaRamp ? kerb.patriciaRamp.sFrom : kerb.length + 2.25;
  const uS = Math.max(0, Math.min(1, (s - kerb.length) / Math.max(0.1, sRamp - kerb.length)));
  const wS = uS * uS * (3 - 2 * uS);
  const roadY = siteY(...kerbPoint(s, c)) + DALI_SURFACE;
  return pY + (roadY - pY) * smC * wS;
};
function kerbRise(x: number, z: number): number | undefined {
  const s = dot([x, z], kOrigin, kAlong), c = dot([x, z], kOrigin, kToward);
  if (s < kerb.taper || s > rampEnd || c > kerb.width || c < -0.25) return undefined;
  const base = siteY(x, z) + DALI_SURFACE;
  const pY = s > kerb.length ? patriciaLandingY(s, c) : pathY(s, c);
  const aY = parkingAbsY(s);
  if (kerb.patriciaRamp && s >= kerb.patriciaRamp.sFrom && s <= kerb.patriciaRamp.sTo) {
    const r = kerb.patriciaRamp;
    if (c >= r.cFrom && c <= r.cTo) {
      const f = (c - r.cFrom) / (r.cTo - r.cFrom);
      return (aY + 0.006) + (pathAbsY(s) - (aY + 0.006)) * f - base;
    }
    if (c > r.cTo) return pY - base;
    return undefined;
  }
  if (kerb.patriciaRamp && s >= retainEnd && s < kerb.patriciaRamp.sFrom) {
    const r = kerb.patriciaRamp;
    const hc1 = kerb.pathEdge + kerb.kerbWidth;
    if (c >= 1.15 && c <= hc1) {
      const f = Math.max(0, Math.min(1, (c - r.cFrom) / (r.cTo - r.cFrom)));
      return (aY + 0.006) + (pathAbsY(s) - (aY + 0.006)) * f + 0.032 - base;
    }
    if (c > hc1) return pY - base;
    return undefined;
  }
  if (s > retainEnd || c < bandStart(s)) return undefined;
  const kw = kerb.kerbWidth, edge = pathEdgeAt(s);
  if (s <= kerb.pathKerbFrom && c <= edge) return lawnY(s, c) - base;
  if (c <= edge + kw) return pY + 0.085 - base;
  return pY - base;
}
export const footpathBandRing: Vec2[] = [
  kerbPoint(0, 0),
  kerbPoint(kerb.pathKerbFrom, 0),
  kerbPoint(kerb.pathKerbFrom, kerb.pathEdge),
  kerbPoint(retainEnd, kerb.pathEdge),
  ...(kerb.patriciaRamp
    ? [
        kerbPoint(retainEnd, 1.15),
        kerbPoint(kerb.patriciaRamp.sFrom, kerb.patriciaRamp.cFrom),
        kerbPoint(kerb.patriciaRamp.sTo, kerb.patriciaRamp.cFrom),
        kerbPoint(kerb.patriciaRamp.sTo, kerb.width),
      ]
    : [kerbPoint(kerb.length, kerb.width)]),
  kerbPoint(0, kerb.width),
];
export const footpathLawnRing: Vec2[] = [
  kerbPoint(kerb.lawn.from, kerb.lawn.across[0]), kerbPoint(kerb.lawn.to, kerb.lawn.across[0]),
  kerbPoint(kerb.lawn.to, kerb.lawn.across[1]), kerbPoint(kerb.lawn.from, EVA_PATH_EDGE),
];
/** Finite asphalt contact: the unchanged ribbon edge, then the inward-turned path kerb and Patricia ramp head. */
export const footpathParkingApronRing: Vec2[] = [
  kerbPoint(kerb.taper, -kerb.parkingApron.overlap),
  kerbPoint(rampEnd, -kerb.parkingApron.overlap),
  ...(kerb.patriciaRamp
    ? [
        kerbPoint(kerb.patriciaRamp.sTo, kerb.patriciaRamp.cFrom),
        kerbPoint(kerb.patriciaRamp.sFrom, kerb.patriciaRamp.cFrom),
        kerbPoint(kerb.patriciaRamp.sFrom, 1.15),
        kerbPoint(retainEnd, 1.15),
      ]
    : []),
  kerbPoint(retainEnd, kerb.pathEdge),
  kerbPoint(kerb.pathKerbFrom, kerb.pathEdge),
  kerbPoint(kerb.pathKerbFrom, 0),
  kerbPoint(kerb.taper, 0),
];
/** The photographed white kerb: along the asphalt, turned in at the lawn's end, then along the path edge to the hatch. */
export const footpathKerbLine: Vec2[] = [
  kerbPoint(kerb.taper, 0), kerbPoint(kerb.pathKerbFrom, 0), kerbPoint(kerb.pathKerbFrom, kerb.pathEdge), kerbPoint(retainEnd, kerb.pathEdge),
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
const approachStations = [
  0,
  0.38,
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
/** The rise is measured from the asphalt at the foot: the terrain rule's guessed west rise falls away under the arch. */
export const approachBase = (): number => siteY(...approachPoint(ap.foot, 0));
function approachRise(x: number, z: number): number | undefined {
  const t = dot([x, z], aArch, aOut), q = dot([x, z], aArch, aRight);
  if (t < 0 || t > ap.foot) return undefined;
  const side = q >= 0 ? "right" : "left", inner = approachInner(t, side), base = approachBase() - siteY(x, z);
  if (Math.abs(q) <= inner) return Math.max(0, base + approachSurface(t));
  if (Math.abs(q) <= inner + ap.kerbWidth) return Math.max(0, base + approachSurface(t) + ap.kerbHeight);
  return undefined;
}
export const approachRing: Vec2[] = [
  ...approachStations.map((t) => approachPoint(t, approachInner(t, "right") + ap.kerbWidth)),
  ...[...approachStations].reverse().map((t) => approachPoint(t, -(approachInner(t, "left") + ap.kerbWidth))),
];
export const approachKerbLines: Vec2[][] = (["left", "right"] as const).map((side) =>
  approachStations.map((t) => approachPoint(t, (side === "right" ? 1 : -1) * (approachInner(t, side) + ap.kerbWidth / 2))));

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
  const gap=(ring:Vec2[])=>pointInRing(x,z,ring)?0:Math.min(...ring.map((a,i)=>closestOnSegment(x,z,...a,...ring[(i+1)%ring.length]).d));
  const sillDistance=Math.min(...data.sills.map(s=>gap(sillRing(s))));
  const roadDistance=Math.min(...[footpathBandRing,footpathParkingApronRing,approachRing].map(gap));
  const distance=Math.min(sillDistance,roadDistance);
  if(distance>=reach||forbiddenGround.some(r=>pointInRing(x,z,r)))return 0;
  const weight=Math.max(0,Math.min(1,1-(distance-data.datums.fullApron)/data.datums.blendApron));
  const datum=(sillDistance<roadDistance?ELENA_SURFACE:DALI_SURFACE)-data.datums.legacyPlayerSurface;
  return datum*weight + (sillRise(x,z) ?? approachRise(x,z) ?? kerbRise(x,z) ?? 0);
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
  const white = plasterMaterial("#fffdf3", THREE.DoubleSide), red = new THREE.MeshStandardMaterial({ color: "#a75d43", map: surfaceTexture("paving"), roughness: 1, side: THREE.DoubleSide });
  for (const s of data.sills) {
    // Drawn over the paving it steps up from, which lies s.ground above the bare ground.
    const ring = sillRing(s), y = sillTop(s), top = (a: Vec2) => lift(a, s.ground, y - siteY(...a)), treads: number[] = [], sides: number[] = [];
    quad(treads, top(ring[0]), top(ring[3]), top(ring[2]), top(ring[1]));
    for (let i = 0; i < 4; i++) {const a = ring[i], b = ring[(i + 1) % 4];sides.push(...face(a, b, s.ground, y - siteY(...a), y - siteY(...b)));}
    scene.add(mesh(treads, s.tread === "red" ? red : white, s.id + "-tread"), mesh(sides, white, s.id + "-riser"));
  }
  // Dalí Eva-to-Patricia frontage (IMG_2556, IMG_2558, IMG_2701, IMG_2703, IMG_2704, IMG_2291-2293):
  // Smooth s=2.5..4.5 transition from eva-dali-corner-footpath (0 mm seam & kerb alignment),
  // flush raised parking bays above house-side footpath, banked northern grass verge (s=2.5..16.7),
  // vertical white retaining kerb wall + sunken narrow border (s=16.7..27.58), sloped dark-green
  // diamond-plate utility hatch (s=27.58..28.20), exposed-aggregate footpath margins, and the
  // 5-tile terracotta mouth ramp down into Calle Patricia (s=28.20..30.70, centred on road patricia).
  const asphalt = new THREE.MeshStandardMaterial({ color: "#7f8384", roughness: 1, side: THREE.DoubleSide });
  const tiles = new THREE.MeshStandardMaterial({ color: "#ffffff", map: surfaceTexture("paving"), roughness: 1, side: THREE.DoubleSide });
  const turf = new THREE.MeshStandardMaterial({ color: "#718658", map: surfaceTexture("turf"), roughness: 1, side: THREE.DoubleSide });
  const aggregate = new THREE.MeshStandardMaterial({ color: "#8a847a", roughness: 0.98, side: THREE.DoubleSide });
  const soil = new THREE.MeshStandardMaterial({ color: "#5a4634", roughness: 1, side: THREE.DoubleSide });
  const grate = new THREE.MeshStandardMaterial({ color: "#3b4243", roughness: 0.8, side: THREE.DoubleSide });
  const hatchMat = new THREE.MeshStandardMaterial({ color: "#2d4438", roughness: 0.62, metalness: 0.35, side: THREE.DoubleSide });

  const absSheet = (ss: number[], cs: number[], yFn: (s: number, c: number) => number): number[] => {
    const out: number[] = [], us = dense(ss), vs = dense(cs);
    for (let i = 1; i < us.length; i++) for (let j = 1; j < vs.length; j++) {
      const v = (s: number, c: number) => {
        const p = kerbPoint(s, c);
        return [p[0], yFn(s, c), p[1]];
      };
      quad(out, v(us[i - 1], vs[j - 1]), v(us[i - 1], vs[j]), v(us[i], vs[j]), v(us[i], vs[j - 1]));
    }
    return out;
  };
  /** Sheet with s-dependent across bounds c0(s)..c1(s), used for the smooth s=2.5..4.5 kerb taper. */
  const varSheet = (ss: number[], c0Fn: (s: number) => number, c1Fn: (s: number) => number, nC: number, yFn: (s: number, c: number) => number): number[] => {
    const out: number[] = [], us = dense(ss);
    for (let i = 1; i < us.length; i++) {
      const s0 = us[i - 1], s1 = us[i];
      for (let j = 0; j < nC; j++) {
        const f0 = j / nC, f1 = (j + 1) / nC;
        const v = (s: number, f: number) => {
          const c = c0Fn(s) + (c1Fn(s) - c0Fn(s)) * f;
          const p = kerbPoint(s, c);
          return [p[0], yFn(s, c), p[1]];
        };
        quad(out, v(s0, f0), v(s0, f1), v(s1, f1), v(s1, f0));
      }
    }
    return out;
  };
  const absFace = (s0: number, c0: number, s1: number, c1: number, yBot: (t: number) => number, yTop: (t: number) => number): number[] => {
    const out: number[] = [];
    const p0 = kerbPoint(s0, c0), p1 = kerbPoint(s1, c1);
    const n = Math.max(1, Math.ceil(Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) / 0.5));
    for (let k = 0; k < n; k++) {
      const t0 = k / n, t1 = (k + 1) / n;
      const a = kerbPoint(s0 + (s1 - s0) * t0, c0 + (c1 - c0) * t0);
      const b = kerbPoint(s0 + (s1 - s0) * t1, c0 + (c1 - c0) * t1);
      quad(out, [a[0], yBot(t0), a[1]], [a[0], yTop(t0), a[1]], [b[0], yTop(t1), b[1]], [b[0], yBot(t1), b[1]]);
    }
    return out;
  };
  const varFace = (ss: number[], cFn: (s: number) => number, yBot: (s: number, c: number) => number, yTop: (s: number, c: number) => number): number[] => {
    const out: number[] = [], us = dense(ss);
    for (let i = 1; i < us.length; i++) {
      const s0 = us[i - 1], s1 = us[i], c0 = cFn(s0), c1 = cFn(s1);
      const a = kerbPoint(s0, c0), b = kerbPoint(s1, c1);
      quad(out, [a[0], yBot(s0, c0), a[1]], [a[0], yTop(s0, c0), a[1]], [b[0], yTop(s1, c1), b[1]], [b[0], yBot(s1, c1), b[1]]);
    }
    return out;
  };

  const L = kerb.lawn, kw = kerb.kerbWidth;
  const retainC0 = 1.48, retainC1 = 1.62;
  const hc0 = 1.15, hc1 = kerb.pathEdge + kw; // 1.99: zero horizontal gap to footpath margin
  const roadKerbTopY = (s: number) => {
    const w = blendWeight(s);
    const evaTop = siteY(...kerbPoint(s, 0.07)) + DALI_SURFACE + 0.12;
    const steady = parkingAbsY(s) + 0.075; // matches the s = 16.7 return kerb & retaining wall top cleanly
    return evaTop + (steady - evaTop) * w;
  };
  const pathKerbTopY = (s: number) => {
    const w = blendWeight(s);
    const evaTop = siteY(...kerbPoint(s, EVA_PATH_EDGE + kw / 2)) + DALI_SURFACE + 0.12;
    const steady = pathAbsY(s) + 0.085;
    return evaTop + (steady - evaTop) * w;
  };
  const apronPos: number[] = [], path: number[] = [], margins: number[] = [], lawn: number[] = [], bedPos: number[] = [], stone: number[] = [], drain: number[] = [], hatchPos: number[] = [];

  // 1. Flush raised asphalt parking bays (north kerb edge, full bay depth to retainEnd=27.58, hatch apron, and Patricia ramp head).
  apronPos.push(
    ...absSheet([kerb.taper, kerb.pathKerbFrom], [-kerb.parkingApron.overlap, 0], (s) => parkingAbsY(s)),
    ...absSheet([kerb.pathKerbFrom, retainEnd], [-kerb.parkingApron.overlap, retainC0], (s) => parkingAbsY(s)),
  );
  if (kerb.patriciaRamp) {
    const r = kerb.patriciaRamp;
    apronPos.push(
      ...absSheet([retainEnd, r.sFrom], [-kerb.parkingApron.overlap, hc0], (s) => parkingAbsY(s)),
      ...absSheet([r.sFrom, r.sTo], [-kerb.parkingApron.overlap, r.cFrom], (s) => parkingAbsY(s)),
    );
  }

  // 2. Northern banked grass verge (s = 2.5..16.7), matching eva-dali-corner-grass at s = 2.5 and tapering cleanly to pathEdge by s = 4.5.
  lawn.push(
    ...varSheet([L.from, BLEND_END, L.to], () => kw, (s) => pathEdgeAt(s), 4, (s, c) => lawnY(s, c)),
  );

  // 3. Southern sunken narrow flower bed along the foot of the vertical white retaining wall (s = 16.7..27.58, stopping cleanly before the hatch).
  bedPos.push(...absSheet([kerb.pathKerbFrom, retainEnd], [retainC1, kerb.pathEdge], (s) => pathAbsY(s) + 0.035));

  // 4. Lower house-side terracotta footpath with grey exposed-aggregate borders (s = 2.5..r.sFrom, seamlessly passing east of the hatch).
  const mW = 0.12;
  const pathMainEnd = kerb.patriciaRamp ? kerb.patriciaRamp.sFrom : kerb.length;
  margins.push(
    ...varSheet([kerb.taper, BLEND_END, pathMainEnd], (s) => pathEdgeAt(s) + kw, (s) => pathEdgeAt(s) + kw + mW, 1, (s, c) => pathY(s, c) - 0.003),
    ...absSheet([kerb.taper, BLEND_END, kerb.length], [3.38, 3.50], (s, c) => pathY(s, c) - 0.003),
  );
  path.push(
    ...varSheet([kerb.taper, BLEND_END, kerb.length], (s) => pathEdgeAt(s) + kw + mW, () => 3.38, 3, (s, c) => pathY(s, c)),
    ...absSheet([kerb.taper, BLEND_END, kerb.length], [3.50, kerb.width], (s, c) => pathY(s, c) - 0.002),
    ...absSheet([kerb.length, pathMainEnd], [kerb.pathEdge + kw + mW, 4.85], (s, c) => patriciaLandingY(s, c)),
  );

  // 5. White kerbs & retaining wall:
  // (a) Parking-side asphalt kerb along north grass verge (s = 2.5..16.7, c = 0..kw)
  stone.push(
    ...absSheet([kerb.taper, BLEND_END, kerb.pathKerbFrom], [0, kw], (s) => roadKerbTopY(s)),
    ...varFace([kerb.taper, BLEND_END, kerb.pathKerbFrom], () => 0, (s) => parkingAbsY(s) - 0.04, (s) => roadKerbTopY(s)),
    // (b) 90-deg inward return kerb at south end of grass verge (s = 16.7, c = 0..retainC1)
    ...absSheet([kerb.pathKerbFrom - kw, kerb.pathKerbFrom], [0, retainC1], () => parkingAbsY(kerb.pathKerbFrom) + 0.075),
    ...absFace(kerb.pathKerbFrom, 0, kerb.pathKerbFrom, retainC1, () => pathAbsY(kerb.pathKerbFrom) - 0.04, () => parkingAbsY(kerb.pathKerbFrom) + 0.075),
    // (c) Vertical white retaining kerb wall holding up the raised parking bays (s = 16.7..27.58, ending cleanly before the hatch)
    ...absSheet([kerb.pathKerbFrom, retainEnd], [retainC0, retainC1], (s) => parkingAbsY(s) + 0.075),
    ...absFace(kerb.pathKerbFrom, retainC0, retainEnd, retainC0, (t) => parkingAbsY(kerb.pathKerbFrom + (retainEnd - kerb.pathKerbFrom) * t) - 0.04, (t) => parkingAbsY(kerb.pathKerbFrom + (retainEnd - kerb.pathKerbFrom) * t) + 0.075),
    ...absFace(kerb.pathKerbFrom, retainC1, retainEnd, retainC1, (t) => pathAbsY(kerb.pathKerbFrom + (retainEnd - kerb.pathKerbFrom) * t) - 0.04, (t) => parkingAbsY(kerb.pathKerbFrom + (retainEnd - kerb.pathKerbFrom) * t) + 0.075),
    ...absFace(retainEnd, retainC0, retainEnd, retainC1, () => pathAbsY(retainEnd) - 0.04, () => parkingAbsY(retainEnd) + 0.075),
    // (d) Low continuous white footpath kerb along the east side of the verge/bed (s = 2.5..27.58, tapering smoothly from c=1.59 at s=2.5 to c=1.85 at s=4.5, stopping cleanly before the hatch)
    ...varSheet([kerb.taper, BLEND_END, retainEnd], (s) => pathEdgeAt(s), (s) => pathEdgeAt(s) + kw, 1, (s) => pathKerbTopY(s)),
    ...varFace([kerb.taper, BLEND_END, retainEnd], (s) => pathEdgeAt(s), (s, c) => pathY(s, c) - 0.04, (s) => pathKerbTopY(s)),
    ...varFace([kerb.taper, BLEND_END, retainEnd], (s) => pathEdgeAt(s) + kw, (s, c) => pathY(s, c) - 0.04, (s) => pathKerbTopY(s)),
    ...absFace(retainEnd, kerb.pathEdge, retainEnd, kerb.pathEdge + kw, () => pathAbsY(retainEnd) - 0.04, () => pathKerbTopY(retainEnd)),
  );

  // 6. CALLE MARTA 1-19 arch porch threshold drain (IMG_2291, IMG_2292).
  drain.push(...absSheet(kerb.drain.along, kerb.drain.across, (s, c) => pathY(s, c) + 0.008));

  // 7. Calle Patricia 5-tile terracotta mouth ramp (s = 28.2..30.7, centred on road patricia at s = 29.75), white flank kerbs,
  //    angled green diamond-plate utility hatch (s = 27.58..28.20, tucked parallel along north ramp kerb) & transverse slot drain (IMG_2701, IMG_2293).
  if (kerb.patriciaRamp) {
    const r = kerb.patriciaRamp;
    const rampY = (s: number, c: number) => {
      const yHi = parkingAbsY(s) + 0.006;
      const yLo = pathAbsY(s);
      const f = Math.max(0, Math.min(1, (c - r.cFrom) / (r.cTo - r.cFrom)));
      return yHi + (yLo - yHi) * f;
    };
    path.push(
      ...absSheet([r.sFrom + r.kerbWidth, r.sTo - r.kerbWidth], [r.cFrom, r.cTo], (s, c) => rampY(s, c)),
      ...absSheet([r.sFrom, r.sTo], [r.cTo, 4.85], (s, c) => patriciaLandingY(s, c)),
    );
    // North & south ramp flank white kerbs
    for (const [ks0, ks1] of [[r.sFrom, r.sFrom + r.kerbWidth], [r.sTo - r.kerbWidth, r.sTo]] as const) {
      stone.push(
        ...absSheet([ks0, ks1], [r.cFrom, r.cTo], (s, c) => rampY(s, c) + 0.055),
        ...absFace(ks0, r.cFrom, ks0, r.cTo, () => pathAbsY(ks0) - 0.05, (t) => rampY(ks0, r.cFrom + (r.cTo - r.cFrom) * t) + 0.055),
        ...absFace(ks1, r.cFrom, ks1, r.cTo, () => pathAbsY(ks1) - 0.05, (t) => rampY(ks1, r.cFrom + (r.cTo - r.cFrom) * t) + 0.055),
        ...absFace(ks0, r.cTo, ks1, r.cTo, () => Math.min(pathAbsY(ks0), pathAbsY(ks1)) - 0.05, (t) => rampY(ks0 + (ks1 - ks0) * t, r.cTo) + 0.055),
      );
    }
    // Sloped dark-green diamond-plate utility hatch alongside the north kerb (s = 27.58..28.20, parallel & tucked 23 mm under kerb top; IMG_2701, IMG_2293)
    const hs0 = retainEnd, hs1 = r.sFrom;
    const hatchY = (s: number, c: number) => rampY(s, c) + 0.032;
    hatchPos.push(
      ...absSheet([hs0, hs1], [hc0, hc1], (s, c) => hatchY(s, c)),
      ...absFace(hs0, hc0, hs0, hc1, () => pathAbsY(hs0) - 0.04, (t) => hatchY(hs0, hc0 + (hc1 - hc0) * t)),
      ...absFace(hs1, hc0, hs1, hc1, () => pathAbsY(hs1) - 0.04, (t) => hatchY(hs1, hc0 + (hc1 - hc0) * t)),
      ...absFace(hs0, hc1, hs1, hc1, () => Math.min(pathAbsY(hs0), pathAbsY(hs1)) - 0.04, (t) => hatchY(hs0 + (hs1 - hs0) * t, hc1)),
    );
    // Transverse slot drain at the foot of the Calle Patricia ramp (IMG_2701, IMG_2293)
    drain.push(...absSheet([r.sFrom + r.kerbWidth, r.sTo - r.kerbWidth], r.drainAcross, (s) => pathAbsY(s) + 0.009));
  }

  scene.add(
    mesh(apronPos, asphalt, kerb.id + "-parking-apron"),
    mesh(path, tiles, kerb.id + "-path"),
    mesh(margins, aggregate, kerb.id + "-margins"),
    mesh(lawn, turf, kerb.id + "-lawn"),
    mesh(bedPos, soil, kerb.id + "-sunken-bed"),
    mesh(stone, white, kerb.id + "-kerb"),
    mesh(drain, grate, kerb.drain.id),
    ...(hatchPos.length ? [mesh(hatchPos, hatchMat, "dali-patricia-ramp-hatch")] : []),
  );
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
  const along = approachStations.filter((t) => t >= 0.38 && t <= ap.slope), stones: number[] = [], strip: number[] = [], grooves: number[] = [], kerbs: number[] = [];
  const across = (t: number, f: number) => -approachInner(t, "left") + f * (approachInner(t, "left") + approachInner(t, "right"));
  const span = (u: number, v: number) => approachPoint(u, across(u, v)), base = approachBase();
  // Keep flagstones proud of live PNOA-LiDAR terrain & asphalt (+0.012 m at foot to flush with passageFloorY at arch) instead of burying under the +0.14 m terrain rise.
  const surfaceOffset = (p: Vec2, t: number) => Math.max(0.012, base + approachSurface(t) - siteY(...p));
  const level = (point: (u: number, v: number) => Vec2, extra = 0) => (u: number, v: number) => surfaceOffset(point(u, v), u) + extra;
  stones.push(...sheet(span, along, [0, 1], level(span, 0), DALI_SURFACE));
  // Smooth concrete sill band at arch mouth meeting arcade terracotta tiles (IMG_2984).
  strip.push(...sheet(span, [0, 0.38], [0, 1], level(span, 0.004), DALI_SURFACE));
  // Grooved concrete threshold strip at the asphalt foot with 3 transverse drainage grooves (IMG_2283, IMG_2985, IMG_2986).
  strip.push(...sheet(span, [ap.slope, ap.foot], [0, 1], level(span, 0.004), DALI_SURFACE));
  for (const frac of [0.28, 0.5, 0.72]) {
    const gt = ap.slope + (ap.foot - ap.slope) * frac;
    grooves.push(...sheet(span, [gt - 0.018, gt + 0.018], [0.16, 0.84], level(span, 0.008), DALI_SURFACE));
  }
  // Bullnose rounded white kerbs (5-profile arch across width for smooth rounded top, IMG_2283, IMG_2984, IMG_2985).
  const kerbProfile: [number, number][] = [[0, 0], [0.15, 0.045], [0.5, 0.068], [0.85, 0.045], [1, 0]];
  for (const sign of [-1, 1]) {
    const side = sign > 0 ? "right" : "left";
    const edge = (t: number, k: number) => approachPoint(t, sign * (approachInner(t, side) + k * ap.kerbWidth));
    const kerbH = (t: number) => ap.kerbHeight * (0.78 + 0.22 * (t / ap.foot));
    for (let p = 1; p < kerbProfile.length; p++) {
      const [k0, h0] = kerbProfile[p - 1], [k1, h1] = kerbProfile[p];
      const stripPt = (t: number, v: number) => edge(t, k0 + (k1 - k0) * v);
      const stripH = (t: number, v: number) => surfaceOffset(stripPt(t, v), t) + kerbH(t) + h0 + (h1 - h0) * v;
      kerbs.push(...sheet(stripPt, approachStations, [0, 1], stripH, DALI_SURFACE));
    }
    const sideTop = (t: number, k: number) => surfaceOffset(edge(t, k), t) + kerbH(t);
    for (let i = 1; i < approachStations.length; i++) {
      const a = approachStations[i - 1], b = approachStations[i];
      for (const k of [0, 1]) kerbs.push(...face(edge(a, k), edge(b, k), DALI_SURFACE, sideTop(a, k), sideTop(b, k)));
    }
    // Rounded foot end-cap facing the asphalt (IMG_2985, IMG_2986).
    for (let p = 1; p < kerbProfile.length; p++) {
      const [k0, h0] = kerbProfile[p - 1], [k1, h1] = kerbProfile[p];
      kerbs.push(...face(
        edge(ap.foot, k0),
        edge(ap.foot, k1),
        DALI_SURFACE,
        sideTop(ap.foot, k0) + h0,
        sideTop(ap.foot, k1) + h1,
      ));
    }
  }
  scene.add(
    mesh(stones, flag, ap.id + "-flagstones"),
    mesh(strip, concrete, ap.id + "-grooved-strip"),
    mesh(grooves, grooveMat, ap.id + "-grooves"),
    mesh(kerbs, white, ap.id + "-kerbs"),
  );
}
