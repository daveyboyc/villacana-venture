import * as THREE from "three";
import levels from "../data/dali_strip_levels.json";
import threshold from "../data/dali_cervantes_threshold.json";
import { closestOnSegment, pointInRing } from "./geom";
import { plasterMaterial, surfaceTexture } from "./materials";
import { refine, siteY } from "./terrain";
import type { Vec2 } from "./types";

/**
 * The Pintor Dalí house-side strip at its photographed and surveyed levels (data/dali_strip_levels.json).
 *
 * North of the Cervantes apron the lawn is a raised bed behind a white kerb wall, about 0.35 m above the
 * tiled path (IMG_3089, IMG_3086). South of the apron a low kerb edges the path and the lawn rises behind
 * it to the parking (IMG_3082-3084).
 *
 * The lawn's parking edge stays at the visible Dalí parking surface. The path sits `drop` below it,
 * where `drop` comes from the 2020-21 laser survey. The traced rings (data/dali_cervantes_threshold.json)
 * keep their outlines; only their heights change, so src/dali-threshold.ts no longer lays them flat.
 */
const DALI_SURFACE = 0.272;
/** Clear of the old parking-apron sheet (data/dali_cervantes_threshold.json parkingApronRing, drawn 4 mm up), which overlaps the strip. */
const CLEAR = 0.012;
type Zone = { id: string; kind: string; ring: Vec2[] };
const traced = threshold.zones.map((z) => ({ id: z.id, kind: z.kind, ring: z.ring as Vec2[] }));
const zones: Zone[] = [...traced, ...levels.extension.map((z) => ({ id: z.id, kind: z.kind, ring: z.ring as Vec2[] }))];
const zone = (id: string): Zone => zones.find((z) => z.id === id)!;
type Bed = { zones: string[]; paths: string[]; form: string; kerbAbove?: number; kerbHeight?: number; kerbWidth: number; lawnAtKerb?: number };
const beds = levels.beds as Bed[];

/** Zones drawn here instead of as flat sheets (including the sloped Cervantes crossing apron, IMG_2471). */
export const DALI_STRIP_ZONES = new Set([...beds.flatMap((b) => [...b.zones, ...b.paths]), "cervantes-parking-crossing"]);

const [ox, oz] = levels.station.origin as Vec2, [fx, fz] = levels.station.along as Vec2;
const station = (x: number, z: number) => (x - ox) * fx + (z - oz) * fz;
function drop(x: number, z: number): number {
  const a = station(x, z), table = levels.drop as Vec2[];
  if (a <= table[0][0]) return table[0][1];
  for (let i = 1; i < table.length; i++) if (a <= table[i][0]) {
    const [a0, d0] = table[i - 1], [a1, d1] = table[i];
    return d0 + (d1 - d0) * (a - a0) / (a1 - a0);
  }
  return table[table.length - 1][1];
}
const edges = levels.parkingEdges.map((e) => ({ id: e.id, a: e.from as Vec2, b: e.to as Vec2 }));
/** The nearest point on the lawn's parking edge, and how far in from it. */
function parkingEdge(x: number, z: number, which?: string) {
  let best = { x, z, d: Infinity };
  for (const e of edges) if (!which || e.id === which) {
    const hit = closestOnSegment(x, z, ...e.a, ...e.b);
    if (hit.d < best.d) best = hit;
  }
  return best;
}
/** The visible surface the flat sheets used to lie on here: the terrain plus the Dalí surface datum. Every
 * level below is built from this at the point itself, so it stays on the same side of the terrain's
 * lowered-area edge as the ground around it. */
const base = (x: number, z: number) => siteY(x, z) + DALI_SURFACE;
const edgeOf = (b: Bed) => (b.form === "raised" ? "north" : "south");

function gap(x: number, z: number, ring: Vec2[]): number {
  if (pointInRing(x, z, ring)) return 0;
  return Math.min(...ring.map((a, i) => closestOnSegment(x, z, ...a, ...ring[(i + 1) % ring.length]).d));
}
/** The nearest point of the bed's path, and how far away it is. */
function nearestPath(bed: Bed, x: number, z: number): { x: number; z: number; d: number } {
  let best = { x, z, d: Infinity };
  for (const id of bed.paths) {
    const ring = zone(id).ring;
    if (pointInRing(x, z, ring)) return { x, z, d: 0 };
    ring.forEach((a, i) => { const hit = closestOnSegment(x, z, ...a, ...ring[(i + 1) % ring.length]); if (hit.d < best.d) best = hit; });
  }
  return best;
}
/** The path's level: the old visible surface, which the laser survey already puts below the lawn and parking. */
const pathLevel = (x: number, z: number) => base(x, z) + CLEAR;
/** Lawn surface: `drop` above the path beside it, flat in the raised bed. In the sloped strip it runs from
 * just above the kerb up to `drop` at the parking edge. It is never below the old surface. */
function lawnSurface(bed: Bed, x: number, z: number): number {
  const p = nearestPath(bed, x, z), ref = pathLevel(p.x, p.z), d = drop(x, z);
  if (bed.form === "raised") return Math.max(base(x, z) + CLEAR, ref + d);
  // The rise starts behind the kerb, so the lawn never comes up through the kerb's flat top.
  const toParking = parkingEdge(x, z, edgeOf(bed)).d, rise = Math.max(0, p.d - bed.kerbWidth), w = toParking + rise > 0 ? rise / (toParking + rise) : 1;
  const kerbSide = ref + (bed.lawnAtKerb ?? 0.12);
  return Math.max(base(x, z) + CLEAR + 0.004, kerbSide, kerbSide + (ref + d - kerbSide) * w);
}

const CROSS_WEST: Vec2 = [-194.62, 82.22];
const CROSS_EAST: Vec2 = [-185.38, 76.71];
const CROSS_LEN = Math.hypot(CROSS_EAST[0] - CROSS_WEST[0], CROSS_EAST[1] - CROSS_WEST[1]) || 1;
const CROSS_UX = (CROSS_EAST[0] - CROSS_WEST[0]) / CROSS_LEN;
const CROSS_UZ = (CROSS_EAST[1] - CROSS_WEST[1]) / CROSS_LEN;
const CROSS_RX = -CROSS_UZ;
const CROSS_RZ = CROSS_UX;
const CROSS_D0 = 6.5;
const CROSS_D1 = 10.0;
const crossAlong = (x: number, z: number) => (x - CROSS_WEST[0]) * CROSS_UX + (z - CROSS_WEST[1]) * CROSS_UZ;
const crossAcross = (x: number, z: number) => (x - CROSS_WEST[0]) * CROSS_RX + (z - CROSS_WEST[1]) * CROSS_RZ;
function crossingSurface(x: number, z: number): number {
  const d = crossAlong(x, z);
  if (d <= CROSS_D0) return base(x, z) + 0.014;
  if (d >= CROSS_D1) return pathLevel(x, z);
  const a = crossAcross(x, z);
  const yStart = base(CROSS_WEST[0] + CROSS_UX * CROSS_D0 + CROSS_RX * a, CROSS_WEST[1] + CROSS_UZ * CROSS_D0 + CROSS_RZ * a) + 0.014;
  const yEnd = pathLevel(CROSS_WEST[0] + CROSS_UX * CROSS_D1 + CROSS_RX * a, CROSS_WEST[1] + CROSS_UZ * CROSS_D1 + CROSS_RZ * a);
  const t = (d - CROSS_D0) / (CROSS_D1 - CROSS_D0);
  const lin = yStart + (yEnd - yStart) * t;
  // Stay strictly proud of daliParkingApron (siteY + 0.276 = base + 0.004) over the convex shoulder, tapering to exact yEnd at d = CROSS_D1.
  const apronGuard = base(x, z) + 0.016;
  const wGuard = d <= 8.85 ? 1 : Math.max(0, 1 - (d - 8.85) / (CROSS_D1 - 8.85));
  return Math.max(lin, apronGuard * wGuard + yEnd * (1 - wGuard));
}

/** Visible surface height over the strip, or undefined off it. */
export function daliStripSurface(x: number, z: number): number | undefined {
  for (const bed of beds) {
    for (const id of bed.zones) if (pointInRing(x, z, zone(id).ring)) return lawnSurface(bed, x, z);
    for (const id of bed.paths) if (pointInRing(x, z, zone(id).ring)) return pathLevel(x, z);
  }
  const crossZone = zones.find((z0) => z0.id === "cervantes-parking-crossing");
  if (crossZone && pointInRing(x, z, crossZone.ring)) return crossingSurface(x, z);
  return undefined;
}
/** Inside the photographed strip (its lawn, path or sloped Cervantes crossing), where generated sidewalk filler must not be drawn. */
export const inDaliStrip = (x: number, z: number): boolean =>
  beds.some((b) => [...b.zones, ...b.paths].some((id) => pointInRing(x, z, zone(id).ring))) ||
  pointInRing(x, z, threshold.crossingRing as Vec2[]);
/** How far a plant standing here must rise above the terrain to stand on the strip's visible surface. */
export const daliStripPropLift = (x: number, z: number): number => { const y = daliStripSurface(x, z); return y === undefined ? 0 : y - siteY(x, z); };

const DALI_TURN = (26 * Math.PI) / 180;
const DALI_COS = Math.cos(DALI_TURN);
const DALI_SIN = Math.sin(DALI_TURN);

// ---- Meshes, built at absolute heights (not draped).
function sheet(ring: Vec2[], height: (x: number, z: number) => number, material: THREE.Material, name: string): THREE.Mesh {
  // Densify the outline so the surface follows the levels between the traced vertices.
  const dense: Vec2[] = [];
  ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.6));
    for (let k = 0; k < n; k++) dense.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]);
  });
  const geometry = new THREE.ShapeGeometry(new THREE.Shape(dense.map(([x, z]) => new THREE.Vector2(x, -z)))).rotateX(-Math.PI / 2);
  const p = geometry.getAttribute("position"), uv = geometry.getAttribute("uv");
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i);
    uv.setXY(i, x * DALI_COS - z * DALI_SIN, x * DALI_SIN + z * DALI_COS);
  }
  // Split along the ground's own facets, as the asphalt under it is: a triangle spanning a rounded slope cuts through.
  const bent = refine(geometry, siteY, new THREE.Matrix4()), q = bent.getAttribute("position");
  for (let i = 0; i < q.count; i++) q.setY(i, height(q.getX(i), q.getZ(i)));
  bent.computeVertexNormals();
  const mesh = new THREE.Mesh(bent, material);
  mesh.name = name; mesh.receiveShadow = true; mesh.userData.noDrape = true; mesh.userData.referenceSurface = name;
  return mesh;
}
/** The stretches of a lawn ring's outline that run along another ring (within `near` metres). */
function sharedEdges(ring: Vec2[], other: Vec2[], near: number): [Vec2, Vec2][] {
  const out: [Vec2, Vec2][] = [];
  ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length];
    if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 0.05) return;
    if (gap(...a, other) <= near && gap(...b, other) <= near && gap((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, other) <= near) out.push([a, b]);
  });
  return out;
}
/** A white rendered kerb wall along a line: path-side face from `base` up to `top`, a flat top `width` deep towards `inward`. */
function wall(out: number[], a: Vec2, b: Vec2, base: (p: Vec2) => number, top: (p: Vec2) => number, width: number, inward: Vec2, r = 0.03): void {
  const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.5));
  const at = (t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const back = (p: Vec2): Vec2 => [p[0] + inward[0] * width, p[1] + inward[1] * width];
  const quad = (p: number[], q: number[], r: number[], s: number[]) => out.push(...p, ...q, ...r, ...p, ...r, ...s);
  for (let k = 0; k < n; k++) {
    const p0 = at(k / n), p1 = at((k + 1) / n), q0 = back(p0), q1 = back(p1); // `r`: the round-over on the front edge
    quad([p0[0], base(p0) - 0.02, p0[1]], [p0[0], top(p0) - r, p0[1]], [p1[0], top(p1) - r, p1[1]], [p1[0], base(p1) - 0.02, p1[1]]);
    const m0: Vec2 = [p0[0] + inward[0] * r, p0[1] + inward[1] * r], m1: Vec2 = [p1[0] + inward[0] * r, p1[1] + inward[1] * r];
    quad([p0[0], top(p0) - r, p0[1]], [m0[0], top(p0), m0[1]], [m1[0], top(p1), m1[1]], [p1[0], top(p1) - r, p1[1]]);
    quad([m0[0], top(p0), m0[1]], [q0[0], top(p0), q0[1]], [q1[0], top(p1), q1[1]], [m1[0], top(p1), m1[1]]);
  }
}
function solid(positions: number[], material: THREE.Material, name: string): THREE.Mesh {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  const uv: number[] = [];
  for (let i = 0; i < positions.length; i += 3) {
    const x = positions[i], z = positions[i + 2];
    uv.push(x * DALI_COS - z * DALI_SIN, x * DALI_SIN + z * DALI_COS);
  }
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, material);
  m.name = name; m.castShadow = m.receiveShadow = true; m.userData.noDrape = true;
  return m;
}
/** Unit vector from a segment's middle into a ring (towards the lawn). */
function inwardOf(a: Vec2, b: Vec2, ring: Vec2[]): Vec2 {
  const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz), n: Vec2 = [-dz / l, dx / l], mid: Vec2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  return pointInRing(mid[0] + n[0] * 0.2, mid[1] + n[1] * 0.2, ring) ? n : [-n[0], -n[1]];
}

export function addDaliStripLevels(scene: THREE.Scene): void {
  const group = new THREE.Group();
  group.name = levels.id; group.userData.noDrape = true;
  const tiles = new THREE.MeshStandardMaterial({ color: "#ffffff", map: surfaceTexture("paving"), roughness: 1, side: THREE.DoubleSide });
  const turf = new THREE.MeshStandardMaterial({ color: "#718658", map: surfaceTexture("turf"), roughness: 1, side: THREE.DoubleSide });
  const white = plasterMaterial("#fffdf3");
  white.side = THREE.DoubleSide;
  const crossing = threshold.crossingRing as Vec2[];
  for (const bed of beds) {
    const which = edgeOf(bed), kerb: number[] = [];
    for (const id of bed.paths) group.add(sheet(zone(id).ring, (x, z) => pathLevel(x, z), tiles, id));
    for (const id of bed.zones) {
      const ring = zone(id).ring;
      group.add(sheet(ring, (x, z) => lawnSurface(bed, x, z), turf, id));
      // The kerb along the path: a wall up to just above the bed, or a low kerb in front of the sloped lawn.
      const top = (p: Vec2) => bed.form === "raised" ? pathLevel(...p) + drop(...p) + (bed.kerbAbove ?? 0.03) : pathLevel(...p) + (bed.kerbHeight ?? 0.14);
      for (const pathId of bed.paths) for (const [a, b] of sharedEdges(ring, zone(pathId).ring, 0.2)) {
        const n = inwardOf(a, b, ring);
        // Never lower than the lawn behind it, where the ground rises towards the apron.
        const clear = (p: Vec2) => bed.form === "raised" ? top(p) : Math.max(top(p), lawnSurface(bed, p[0] + n[0] * bed.kerbWidth, p[1] + n[1] * bed.kerbWidth) + 0.02);
        wall(kerb, a, b, (p) => pathLevel(...p), clear, bed.kerbWidth, n, bed.form === "raised" ? 0.03 : 0.012); // A deeper round-over dips under the lawn.
      }
      // The raised bed's end wall facing the apron, down to the crossing tiles.
      if (bed.form === "raised") for (const [a, b] of sharedEdges(ring, crossing, 0.35))
        wall(kerb, a, b, (p) => base(...p), (p) => lawnSurface(bed, ...p) + (bed.kerbAbove ?? 0.03), bed.kerbWidth, inwardOf(a, b, ring));
      // Parking-side white kerb + single-row terracotta tile border along dali-lawn-strip-1 (IMG_2267, IMG_2477, IMG_3089),
      // stopping 0.78 m short of pe.b at the north face of dali-apron-bed-pier so it never passes through the pier.
      if (bed.form === "raised") {
        const pe = edges.find((e) => e.id === "north");
        if (pe) {
          const fullDx = pe.b[0] - pe.a[0], fullDz = pe.b[1] - pe.a[1], fullL = Math.hypot(fullDx, fullDz) || 1;
          const trimL = Math.max(0.5, fullL - 0.78);
          const dx = (fullDx / fullL) * trimL, dz = (fullDz / fullL) * trimL;
          const endPt: Vec2 = [pe.a[0] + dx, pe.a[1] + dz];
          const inw: Vec2 = [fullDz / fullL, -fullDx / fullL]; // east into the lawn strip
          wall(kerb, pe.a, endPt, (p) => base(...p), (p) => lawnSurface(bed, ...p) + 0.02, 0.14, inw);
          const tileStrip: number[] = [];
          const n = Math.max(1, Math.ceil(trimL / 0.8));
          const quad = (p: number[], q: number[], r: number[], s: number[]) => tileStrip.push(...p, ...q, ...r, ...p, ...r, ...s);
          for (let k = 0; k < n; k++) {
            const t0 = k / n, t1 = (k + 1) / n;
            const p0: Vec2 = [pe.a[0] + dx * t0 + inw[0] * 0.14, pe.a[1] + dz * t0 + inw[1] * 0.14];
            const p1: Vec2 = [pe.a[0] + dx * t1 + inw[0] * 0.14, pe.a[1] + dz * t1 + inw[1] * 0.14];
            const q0: Vec2 = [p0[0] + inw[0] * 0.30, p0[1] + inw[1] * 0.30];
            const q1: Vec2 = [p1[0] + inw[0] * 0.30, p1[1] + inw[1] * 0.30];
            const y0 = lawnSurface(bed, ...p0) + 0.015, y1 = lawnSurface(bed, ...p1) + 0.015;
            quad([p0[0], y0, p0[1]], [p1[0], y1, p1[1]], [q1[0], y1, q1[1]], [q0[0], y0, q0[1]]);
          }
          group.add(solid(tileStrip, tiles, `${levels.id}-north-tile-edge`));
        }
      }
    }
    group.add(solid(kerb, white, `${levels.id}-${which}-kerb`));
  }
  // Cervantes crossing apron (IMG_2471): flush with Dalí parking on the west (d <= 6.50), ramping smoothly down
  // between the north raised bed and south lawn strip (d = 6.50..10.00) to meet dali-house-footpath-1/2 at the slot drain.
  {
    const crossZone = zones.find((z0) => z0.id === "cervantes-parking-crossing");
    if (crossZone) {
      const rampMesh = sheet(crossZone.ring, crossingSurface, tiles, "cervantes-parking-crossing");
      rampMesh.userData.structural = true;
      group.add(rampMesh);
    }
    // Tapering south white kerb along the south edge of the Cervantes ramp (d = 6.50..10.00, IMG_2471 left).
    const southA: Vec2 = [CROSS_WEST[0] + CROSS_UX * CROSS_D0 + CROSS_RX * 1.05, CROSS_WEST[1] + CROSS_UZ * CROSS_D0 + CROSS_RZ * 1.05];
    const southB: Vec2 = [CROSS_WEST[0] + CROSS_UX * CROSS_D1 + CROSS_RX * 1.05, CROSS_WEST[1] + CROSS_UZ * CROSS_D1 + CROSS_RZ * 1.05];
    const rampKerb: number[] = [];
    wall(
      rampKerb,
      southA,
      southB,
      (p) => crossingSurface(p[0], p[1]) - 0.02,
      (p) => {
        const f = Math.max(0, Math.min(1, (crossAlong(p[0], p[1]) - CROSS_D0) / (CROSS_D1 - CROSS_D0)));
        return crossingSurface(p[0], p[1]) + 0.03 + 0.11 * f;
      },
      0.13,
      [CROSS_RX, CROSS_RZ],
    );
    group.add(solid(rampKerb, white, "dali-cervantes-ramp-south-kerb"));

    // Horizontal dark-steel slot drain flush with both lawn ends (d = 10.00) + red square cover mid-ramp + red side grille on footpath,
    // each built as a surface-conforming sloped sheet so zero edge floats or clips on the ramp pitch or cross-slope (IMG_2471).
    const drainSteel = new THREE.MeshStandardMaterial({ color: "#343a3c", roughness: 0.72, metalness: 0.35, side: THREE.DoubleSide });
    const redCoverMat = new THREE.MeshStandardMaterial({ color: "#a54a39", roughness: 0.78, side: THREE.DoubleSide });
    const addSlopedRect = (
      out: number[],
      d0: number,
      d1: number,
      a0: number,
      a1: number,
      nA: number,
      yFn: (x: number, z: number) => number,
      lift: number,
    ) => {
      const pt = (d: number, a: number): number[] => {
        const px = CROSS_WEST[0] + CROSS_UX * d + CROSS_RX * a;
        const pz = CROSS_WEST[1] + CROSS_UZ * d + CROSS_RZ * a;
        return [px, yFn(px, pz) + lift, pz];
      };
      // Two rows along the ramp, so a cover over the ramp's foot bends where the ramp does.
      const dm = (d0 + d1) / 2;
      for (const [e0, e1] of [[d0, dm], [dm, d1]]) for (let i = 0; i < nA; i++) {
        const fa0 = a0 + (a1 - a0) * (i / nA), fa1 = a0 + (a1 - a0) * ((i + 1) / nA);
        const p0 = pt(e0, fa0), p1 = pt(e1, fa0), p2 = pt(e1, fa1), p3 = pt(e0, fa1);
        out.push(...p0, ...p1, ...p2, ...p0, ...p2, ...p3);
      }
    };
    const slotPos: number[] = [], redMidPos: number[] = [], redSidePos: number[] = [];
    addSlopedRect(slotPos, CROSS_D1 - 0.09, CROSS_D1 + 0.09, -0.99, +0.99, 6, crossingSurface, 0.022);
    addSlopedRect(redMidPos, 8.25 - 0.16, 8.25 + 0.16, -0.12 - 0.16, -0.12 + 0.16, 2, crossingSurface, 0.014);
    addSlopedRect(redSidePos, 10.14 - 0.11, 10.14 + 0.11, -1.12 - 0.14, -1.12 + 0.14, 2, pathLevel, 0.009);
    group.add(
      solid(slotPos, drainSteel, "dali-cervantes-apron-slot-drain"),
      solid(redMidPos, redCoverMat, "dali-cervantes-apron-red-cover"),
      solid(redSidePos, redCoverMat, "dali-cervantes-apron-red-grille"),
    );
  }

  // The rounded pier with the mailbox at the bed's corner by the apron (IMG_3086, IMG_3087).
  const pier = levels.pier, [px, pz] = pier.at as Vec2, foot = base(px, pz);
  const body = new THREE.Mesh(new THREE.BoxGeometry(pier.size[0], pier.height - pier.size[0] / 2, pier.size[1]), white);
  body.position.set(px, foot + (pier.height - pier.size[0] / 2) / 2, pz);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(pier.size[0] / 2, pier.size[0] / 2, pier.size[1], 16, 1, false, 0, Math.PI).rotateZ(Math.PI / 2).rotateY(Math.PI / 2), white);
  cap.position.set(px, foot + pier.height - pier.size[0] / 2, pz);
  const box = new THREE.Mesh(new THREE.BoxGeometry(...(pier.mailbox.size as [number, number, number])), new THREE.MeshStandardMaterial({ color: "#f4f2ec", roughness: 0.5 }));
  box.position.set(px, foot + 0.85, pz + pier.size[1] / 2 + pier.mailbox.size[2] / 2);
  for (const m of [body, cap, box]) { m.castShadow = m.receiveShadow = true; group.add(m); }
  scene.add(group);
}
