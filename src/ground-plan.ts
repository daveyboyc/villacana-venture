import * as THREE from "three";
import clipping from "polygon-clipping";
import skeleton from "../public/map/skeleton.json";
import mainPool from "../data/ground_plan_main_pool.json";
import middlePool from "../data/ground_plan_middle_pool.json";
import northLanes from "../data/ground_plan_north_lanes.json";
import northPool from "../data/ground_plan_north_pool.json";
import picasso from "../data/ground_plan_picasso.json";
import { clippedHedge, looseShrub } from "./clipped-plants";
import { closestOnSegment, pointInRing } from "./geom";
import { photoTexture, plasterMaterial, surfaceTexture } from "./materials";
import { crazyPavingTexture } from "./north-pool-gardens";
import { offsetLine, outlineRing, roundCorners, roundPolyline, smoothLine, smoothUnion, surfaceGeometry } from "./smooth-path";
import { laneDrop } from "./lane-level";
import type { Vec2 } from "./types";

/**
 * The ground plan (docs/SMOOTH_PATHS.md): per area, paths, patios, aprons and green spaces as smooth
 * vector shapes, each with a finish and what bounds it. One data file per area,
 * data/ground_plan_<area>.json, imported below so the placement tooling ties features to it; checked
 * by scripts/check_ground_plan.py.
 *
 * - A path is one or more centrelines with a width. Paths of one surface are unioned into a single
 *   shape with rounded fillets where they meet (`joins`, metres), and each end is square or round.
 * - A patio, apron or green space is an outline; its corners are rounded by `corners` metres, or kept
 *   hard where `hard` lists their indices (a patio against a house); `cut` takes holes out of it
 *   ("deck:<pool>" or "pool:<pool>", from the skeleton).
 * - Edges bound a surface: none, kerb, brick border, planter wall, wall, hedge or fence. On a path an
 *   edge runs along one side or both (over `span`, metres along the path, and on one `line` of several, if given); on an outline it runs over vertices `from`..`to` (all of it if
 *   omitted). `openings` leave gaps ({at: metres along the edge, width}). Edges follow the same smooth
 *   line as the surface, so the floor, its edge and the ground beside it agree.
 */
export const GROUND_PLANS = [mainPool, middlePool, northPool, northLanes, picasso] as unknown as GroundPlan[];

type Edge = { kind: EdgeKind; side?: "left" | "right" | "both"; line?: number; span?: number[]; from?: number; to?: number; height?: number; width?: number; base?: number; planting?: string; flowers?: { colour: string; perMetre: number }; openings?: { at: number; width: number }[] };
type Surface = {
  id: string; name: string; kind: "path" | "patio" | "apron" | "green"; finish: Finish;
  laneTiles?: boolean;
  width?: number; lines?: number[][][]; ends?: ("square" | "round")[][]; joins?: number;
  outline?: number[][]; corners?: number; hard?: number[]; cut?: string[]; raise?: number; above?: string[]; clearGenerated?: boolean; edges?: Edge[];
};
type GroundPlan = { area: string; surfaces: Surface[] };

/** Surface finishes: colour, how high the surface sits over the ground, and whether it is drawn as a mesh (lawn is the ground texture). */
export const FINISHES = {
  "pink-resin": { colour: "#c47468", lift: 0.05, paved: true },
  "terracotta-squares": { colour: "#d48a6a", lift: 0.055, paved: true },
  "flagstone": { colour: "#c9a898", lift: 0.06, paved: true },
  "octagon-tiles": { colour: "#c6765a", lift: 0.05, paved: true },
  "concrete": { colour: "#cfc8ba", lift: 0.05, paved: true },
  "gravel": { colour: "#c9bea8", lift: 0.04, paved: true },
  // Road asphalt, at the height the street and car-park ribbons are drawn (src/boundaries.ts, 0.27 m over the terrain).
  "asphalt": { colour: "#7f8384", lift: 0.27, paved: true },
  "crazy-paving": { colour: "#d8cfb9", lift: 0.073, paved: true },
  // The photographed stone the middle pool's lanes are drawn in (src/stone-paths.ts), just over them so a path runs onto a lane unbroken.
  "pool-stone": { colour: "#c9bfa9", lift: 0.073, paved: true },
  // The same tiles, untinted, as the middle pool's lanes are paved in.
  "pool-terracotta": { colour: "#d8a083", lift: 0.055, paved: true },
  "lawn": { colour: "#6b8a4e", lift: 0, paved: false },
  "planted-bed": { colour: "#4b3a2c", lift: 0.03, paved: false },
  // Texture only: the pool deck's stone, painted with the ground's deck class so its edge is clean.
  "pool-deck": { colour: "#e8dcc2", lift: 0, paved: false },
} as const;
type Finish = keyof typeof FINISHES;

/** Edge kinds: default height and width in metres, colour, and whether it is solid (collision and map wall). */
export const EDGES = {
  "none": { height: 0, width: 0, colour: "", solid: false },
  "kerb": { height: 0.1, width: 0.12, colour: "#d9d3c5", solid: false },
  "brick-border": { height: 0.04, width: 0.12, colour: "#a4553a", solid: false },
  "planter-wall": { height: 0.45, width: 0.18, colour: "#fbf8f0", solid: true },
  "wall": { height: 1.5, width: 0.22, colour: "#fbf8f0", solid: true },
  "hedge": { height: 0.8, width: 0.6, colour: "#3d5c32", solid: true },
  "fence": { height: 1.2, width: 0.06, colour: "#2f4a3a", solid: true },
} as const;
type EdgeKind = keyof typeof EDGES;

type Built = { plan: GroundPlan; surface: Surface; polys: Vec2[][][]; centrelines: Vec2[][] };

/** Every surface's smooth shape: polygons (outer ring, then holes) and, for paths, the smoothed centrelines. */
export const groundSurfaces: Built[] = GROUND_PLANS.flatMap((plan) => plan.surfaces.map((surface) => {
  if (surface.kind === "path") {
    const half = (surface.width ?? 1) / 2, lines = (surface.lines ?? []).map((l) => smoothLine(l as Vec2[]));
    const rings = lines.map((l, i) => outlineRing(l, half, [surface.ends?.[i]?.[0] === "round", surface.ends?.[i]?.[1] === "round"]));
    const polys = surface.laneTiles && lines.length === 1 ? [[rings[0]]]
      : smoothUnion(rings, surface.joins ?? 1.0, 0.2);
    return { plan, surface, polys, centrelines: lines };
  }
  const ring = hardRound(surface.outline as Vec2[], surface.corners ?? 0.3, surface.hard ?? []);
  if (!surface.cut?.length) return { plan, surface, polys: [[ring]], centrelines: [] };
  // Holes: "deck:<pool>" (the measured deck's outer edge) or "pool:<pool>" (the water), from the skeleton, or
  // "surface:<id>" (another outline surface, such as an island standing in an apron, drawn raised over the hole).
  const holes = surface.cut.map(cutRing).map((r) => [[...r, r[0]]] as clipping.Polygon);
  const rest = clipping.difference([[...ring, ring[0]]] as clipping.Polygon, ...holes) as unknown as Vec2[][][];
  return { plan, surface, polys: rest.map((poly) => poly.map((r) => r.slice(0, -1))), centrelines: [] };
}));

/** The surfaces in drawing order: file order, but one listing others as `above` comes after them, so it wins where they meet. */
export function groundPaintOrder(): Built[] {
  const order: Built[] = [], seen = new Set<string>(), byId = new Map(groundSurfaces.map((b) => [b.surface.id, b]));
  const visit = (b: Built): void => {
    if (seen.has(b.surface.id)) return;
    seen.add(b.surface.id);
    for (const id of b.surface.above ?? []) { const under = byId.get(id); if (under) visit(under); }
    order.push(b);
  };
  groundSurfaces.forEach(visit);
  return order;
}

/** Generated garden walls and gates give way to a surface the photos show open (`clearGenerated`, with its reason in `clearWhy`). */
export function suppressInGroundPlan<T extends { gardenWalls: Vec2[]; gardenGates: Vec2[] }>(skeleton: T): void {
  const open = groundSurfaces.filter((b) => b.surface.clearGenerated).map((b) => b.surface.outline as Vec2[]);
  const clear = ([x, z]: Vec2): boolean => !open.some((ring) => pointInRing(x, z, ring));
  skeleton.gardenWalls = skeleton.gardenWalls.filter(clear);
  skeleton.gardenGates = skeleton.gardenGates.filter(clear);
}

function cutRing(ref: string): Vec2[] {
  if (ref.startsWith("surface:")) {
    const other = GROUND_PLANS.flatMap((p) => p.surfaces).find((s) => s.id === ref.slice(8) && s.outline);
    if (!other) throw new Error(`ground plan: unknown cut ${ref}`);
    return hardRound(other.outline as Vec2[], other.corners ?? 0.3, other.hard ?? []);
  }
  const [kind, id] = ref.split(":"), pool = (skeleton.pools as { id: string; ring: number[][]; deck?: number[][] }[]).find((p) => p.id === id);
  const ring = kind === "deck" ? pool?.deck : kind === "pool" ? pool?.ring : undefined;
  if (!ring) throw new Error(`ground plan: unknown cut ${ref}`);
  return ring as Vec2[];
}

/** Round an outline's corners except the ones listed as hard. */
function hardRound(ring: Vec2[], r: number, hard: number[]): Vec2[] {
  if (!hard.length) return roundCorners(ring, true, r, r);
  // Round each run between hard corners as an open line, keeping the hard corners exact.
  const n = ring.length, start = hard[0], out: Vec2[] = [];
  const order = Array.from({ length: n + 1 }, (_, k) => ring[(start + k) % n]);
  let run: Vec2[] = [order[0]];
  for (let k = 1; k <= n; k++) {
    run.push(order[k]);
    if (hard.includes((start + k) % n)) { out.push(...roundPolyline(run, r).slice(0, -1)); run = [order[k]]; }
  }
  return out;
}

/** A surface by id ("<area file>:<id>" or the bare id). */
export function groundSurface(id: string): Built | undefined {
  return groundSurfaces.find((b) => b.surface.id === id || `${fileOf(b.plan)}:${b.surface.id}` === id);
}
const fileOf = (plan: GroundPlan) => `ground_plan_${plan.area.replace(/-/g, "_")}.json`;

/** The smoothed centreline of a path surface's first line (for tests and routes along it). */
export function groundPathLine(id: string): Vec2[] {
  return groundSurface(id)?.centrelines[0] ?? [];
}

/** Each edge as the smooth lines it is drawn along, with its kind and size, gaps left for openings. */
export function groundEdges(): { surface: string; kind: EdgeKind; height: number; width: number; base: number; planting?: string; flowers?: { colour: string; perMetre: number }; runs: Vec2[][] }[] {
  const out: ReturnType<typeof groundEdges> = [];
  for (const b of groundSurfaces) for (const e of b.surface.edges ?? []) {
    if (e.kind === "none") continue;
    const spec = EDGES[e.kind], width = e.width ?? spec.width, height = e.height ?? spec.height;
    let lines: Vec2[][] = [];
    if (b.surface.kind === "path") {
      const off = (b.surface.width ?? 1) / 2 + width / 2;
      for (const full of e.line === undefined ? b.centrelines : [b.centrelines[e.line]]) {
        const c = e.span ? trim(full, e.span[0], e.span[1]) : full;
        if (c.length < 2) continue;
        if (e.side !== "right") lines.push(offsetLine(c, off));
        if (e.side === "right" || e.side === "both") lines.push(offsetLine(c, -off));
      }
    } else {
      const ring = b.surface.outline as Vec2[], n = ring.length, from = e.from ?? 0, to = e.to ?? n;
      const pts: Vec2[] = [];
      for (let k = from; k <= (to < from ? to + n : to); k++) pts.push(ring[k % n]);
      // An outline's edge stands just outside it, so it bounds the surface instead of covering its rim.
      const line = roundPolyline(pts, b.surface.corners ?? 0.3), mid = line[Math.floor(line.length / 2)], probe = offsetLine(line, 0.05)[Math.floor(line.length / 2)];
      const inward = pointInRing(probe[0], probe[1], ring) ? 1 : -1;
      lines = [mid ? offsetLine(line, -inward * width / 2) : line];
    }
    out.push({ surface: b.surface.id, kind: e.kind, height, width, base: e.base ?? 0, planting: e.planting, flowers: e.flowers, runs: lines.flatMap((l) => cutOpenings(resample(l, 0.4), e.openings ?? [])) });
  }
  return out;
}

/** The line with a point every `step` metres or less along it, corners kept. */
function resample(line: Vec2[], step: number): Vec2[] {
  const out: Vec2[] = [line[0]];
  for (let i = 1; i < line.length; i++) {
    const a = line[i - 1], b = line[i], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / step));
    for (let k = 1; k <= n; k++) out.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]);
  }
  return out;
}

/** The part of a line between `from` and `to` metres along it. */
function trim(line: Vec2[], from: number, to: number): Vec2[] {
  const out: Vec2[] = [];
  let s = 0;
  line.forEach((p, i) => { if (i) s += Math.hypot(p[0] - line[i - 1][0], p[1] - line[i - 1][1]); if (s >= from && s <= to) out.push(p); });
  return out;
}

/** Split a line where openings leave gaps. */
function cutOpenings(line: Vec2[], openings: { at: number; width: number }[]): Vec2[][] {
  if (!openings.length) return [line];
  // Cut exactly at each opening's two edges (at ± width / 2), interpolating the end points, so a wall
  // stops at the gate's jambs rather than at the nearest resampled point.
  const gaps = openings.map((o) => [o.at - o.width / 2, o.at + o.width / 2]).sort((a, b) => a[0] - b[0]);
  const inGap = (d: number) => gaps.some(([a, b]) => d > a && d < b);
  const runs: Vec2[][] = [];
  let run: Vec2[] = [], s = 0;
  const lerp = (a: Vec2, b: Vec2, t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  line.forEach((p, i) => {
    if (i === 0) { if (!inGap(0)) run.push(p); return; }
    const a = line[i - 1], len = Math.hypot(p[0] - a[0], p[1] - a[1]), s0 = s, s1 = s + len;
    // Gap edges crossed inside this segment, in order.
    const cuts = gaps.flat().filter((d) => d > s0 && d < s1).sort((x, y) => x - y);
    for (const d of cuts) {
      const q = lerp(a, p, (d - s0) / (len || 1));
      if (inGap(d + 1e-6)) { run.push(q); if (run.length > 1) runs.push(run); run = []; }
      else run = [q];
    }
    if (!inGap(s1)) run.push(p);
    s = s1;
  });
  if (run.length > 1) runs.push(run);
  return runs;
}

/** Footprints of the solid edges (planter walls, walls, hedges, fences), for collision and the map. */
export function groundPlanSolidRings(): Vec2[][] {
  const rings: Vec2[][] = [];
  for (const e of groundEdges()) if (EDGES[e.kind].solid) for (const run of e.runs) for (let i = 1; i < run.length; i++) {
    const a = run[i - 1], b = run[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (l < 1e-3) continue;
    const nx = (b[1] - a[1]) / l * e.width / 2, nz = -(b[0] - a[0]) / l * e.width / 2;
    rings.push([[a[0] + nx, a[1] + nz], [b[0] + nx, b[1] + nz], [b[0] - nx, b[1] - nz], [a[0] - nx, a[1] - nz]]);
  }
  return rings;
}

/** Whether a point is on a paved ground-plan surface (for keeping decorations off it). */
export function onGroundPlanPaving(x: number, z: number): boolean {
  return groundSurfaces.some((b) => FINISHES[b.surface.finish].paved && b.polys.some((poly) => pointInRing(x, z, poly[0]) && !poly.slice(1).some((h) => pointInRing(x, z, h))));
}

/**
 * Paint the traced green spaces and planted beds into the ground texture, so the raster ground classes
 * give way to the clean vector edge there. Paved surfaces are not painted: their mesh covers the ground,
 * and a painted edge under it leaves an anti-aliased fringe just outside the mesh.
 */
export function paintGroundPlan(ctx: CanvasRenderingContext2D, toPixel: (x: number, z: number) => [number, number], classes: { lawn: string; deck: string; [name: string]: string }): void {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  // A surface listing others as `above` is painted after them, so it wins where they meet.
  for (const b of groundPaintOrder()) {
    const finish = b.surface.finish;
    if (FINISHES[finish].paved) continue;
    ctx.fillStyle = finish === "lawn" ? classes.lawn : finish === "pool-deck" ? classes.deck : FINISHES[finish].colour;
    for (const poly of b.polys) {
      ctx.beginPath();
      for (const ring of poly) ring.forEach((p, i) => {
        const [x, y] = toPixel(...p);
        x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y);
        if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y);
      });
      ctx.fill("evenodd");
    }
  }
  // The texture passes after this key on the ground classes' exact colours (the turf, the tiles), and
  // anti-aliased edge pixels in between would show as a pale fringe: snap them to the nearest class.
  const left = Math.max(0, Math.floor(x0) - 2), top = Math.max(0, Math.floor(y0) - 2);
  const w = Math.min(ctx.canvas.width, Math.ceil(x1) + 2) - left, h = Math.min(ctx.canvas.height, Math.ceil(y1) + 2) - top;
  if (w <= 0 || h <= 0) return;
  const palette = Object.values(classes).map((hex) => [1, 3, 5].map((k) => parseInt(hex.slice(k, k + 2), 16)));
  const image = ctx.getImageData(left, top, w, h), px = image.data;
  for (let k = 0; k < px.length; k += 4) {
    let best = palette[0], dist = Infinity;
    for (const c of palette) { const d = Math.abs(px[k] - c[0]) + Math.abs(px[k + 1] - c[1]) + Math.abs(px[k + 2] - c[2]); if (d < dist) { dist = d; best = c; } }
    if (dist) { px[k] = best[0]; px[k + 1] = best[1]; px[k + 2] = best[2]; }
  }
  ctx.putImageData(image, left, top);
}

function flagstoneTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas"); c.width = c.height = 256;
  const g = c.getContext("2d")!;
  g.fillStyle = "#c9a898"; g.fillRect(0, 0, 256, 256);
  g.strokeStyle = "#a88878"; g.lineWidth = 3;
  for (let i = 0; i < 18; i++) {
    g.beginPath();
    const x = (i * 47) % 240 + 8, y = (i * 83) % 240 + 8;
    g.moveTo(x, y); g.lineTo(x + 40, y + 8); g.lineTo(x + 28, y + 46); g.lineTo(x - 6, y + 30); g.closePath(); g.stroke();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

function finishMaterial(finish: Finish): THREE.Material {
  const base = { roughness: 0.88, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 } as const;
  if (finish === "terracotta-squares" || finish === "octagon-tiles") {
    // The terracotta photo texture holds eight 0.4 m tiles a repeat; UVs are world metres.
    const map = surfaceTexture("paving").clone(); map.repeat.set(1 / 3.2, 1 / 3.2); map.needsUpdate = true;
    return new THREE.MeshStandardMaterial({ ...base, color: FINISHES[finish].colour, map });
  }
  if (finish === "crazy-paving") return new THREE.MeshStandardMaterial({ ...base, map: crazyPavingTexture(), color: FINISHES[finish].colour, roughness: 1 });
  if (finish === "pool-terracotta") return new THREE.MeshStandardMaterial({ ...base, map: photoTexture("terracotta"), roughness: 1 });
  if (finish === "pool-stone") return new THREE.MeshStandardMaterial({ ...base, map: photoTexture("crazy-paving"), roughness: 1 });
  if (finish === "flagstone") {
    const map = flagstoneTexture(); map.repeat.set(1.4, 1.4);
    return new THREE.MeshStandardMaterial({ ...base, map, roughness: 0.95 });
  }
  return new THREE.MeshStandardMaterial({ ...base, color: FINISHES[finish].colour });
}

function laneTileMaterial(): THREE.Material {
  // Use the shared CC0 terracotta photo texture (0.356 m square tiles, repeat = 1 / 3.2) so lane-aligned
  // paths like Calle de Juan Gris match Calle Pintor Dalí and adjoining patios with zero colour/scale seam.
  return new THREE.MeshStandardMaterial({
    map: surfaceTexture("paving"),
    color: "#ffffff",
    roughness: 0.92,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
}

/** Map each sampled cross-section in real metres, keeping square tile joints aligned through bends. */
function laneTileGeometry(line: Vec2[], width: number, ground: (x: number, z: number) => number, lift: number): THREE.BufferGeometry {
  const positions: number[] = [], uv: number[] = [], faces: number[] = [];
  const left = offsetLine(line, width / 2), right = offsetLine(line, -width / 2);
  let distance = 0;
  for (const [i, point] of line.entries()) {
    if (i) distance += Math.hypot(point[0] - line[i - 1][0], point[1] - line[i - 1][1]);
    for (const [column, [x, z]] of [left[i], point, right[i]].entries()) {
      positions.push(x, ground(x, z) + lift, z);
      uv.push((column - 1) * (width / 2), distance);
    }
    if (i) {
      const start = (i - 1) * 3;
      for (const a of [start, start + 1]) faces.push(a, a + 1, a + 3, a + 1, a + 4, a + 3);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  geometry.setIndex(faces);
  geometry.computeVertexNormals();
  return geometry;
}

/** A vertical strip of `width` along a line, from below the ground to `height` above it, with a flat top. */
function edgeGeometry(line: Vec2[], width: number, height: number, ground: (x: number, z: number) => number): THREE.BufferGeometry {
  const l = offsetLine(line, width / 2), r = offsetLine(line, -width / 2), pos: number[] = [];
  const quad = (a: number[], b: number[], c: number[], d: number[]) => pos.push(...a, ...b, ...c, ...a, ...c, ...d);
  for (let i = 1; i < line.length; i++) {
    const g0 = ground(...line[i - 1]), g1 = ground(...line[i]);
    const L0 = [l[i - 1][0], g0, l[i - 1][1]], L1 = [l[i][0], g1, l[i][1]], R0 = [r[i - 1][0], g0, r[i - 1][1]], R1 = [r[i][0], g1, r[i][1]];
    const up = (p: number[]) => [p[0], p[1] + height, p[2]], down = (p: number[]) => [p[0], p[1] - 0.1, p[2]];
    quad(down(L0), down(L1), up(L1), up(L0));
    quad(down(R1), down(R0), up(R0), up(R1));
    quad(up(L0), up(L1), up(R1), up(R0));
  }
  for (const [i, j] of [[0, 0], [line.length - 1, line.length - 1]]) {
    const g = ground(...line[i]), a = [l[i][0], g - 0.1, l[i][1]], b = [r[j][0], g - 0.1, r[j][1]];
    quad(a, b, [b[0], g + height, b[2]], [a[0], g + height, a[2]]);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geometry.computeVertexNormals();
  return geometry;
}

/**
 * Draw the ground plan: each surface as one smooth mesh on the ground, and each edge along it. Kerbs,
 * borders, walls and plain hedge masses are structure and show in Layout; clipped hedge leaves and the
 * planting in planter walls show with Show details. `near` keeps to the loaded part of the resort.
 */
export function addGroundPlan(scene: THREE.Scene, ground: (x: number, z: number) => number, details: boolean, near: (x: number, z: number) => boolean): void {
  const group = new THREE.Group();
  group.name = "ground-plan"; group.userData.noDrape = true;
  const materials = new Map<string, THREE.Material>();
  const material = (key: string, make: () => THREE.Material) => { if (!materials.has(key)) materials.set(key, make()); return materials.get(key)!; };
  const inScene = (b: Built) => b.polys.some((poly) => poly[0].some(([x, z]) => near(x, z)));
  for (const b of groundSurfaces) {
    // Lawn and pool deck are painted into the ground texture (paintGroundPlan); paved finishes, planted beds and a
    // raised lawn (a bed standing above its kerb) are meshes.
    if (!inScene(b) || (b.surface.finish === "lawn" && !b.surface.raise) || b.surface.finish === "pool-deck") continue;
    const lift = FINISHES[b.surface.finish].lift + (b.surface.raise ?? 0);
    const laneTiles = b.surface.laneTiles && b.centrelines.length === 1 && b.surface.width;
    const geometry = laneTiles ? laneTileGeometry(b.centrelines[0], laneTiles, ground, lift)
      // A raised surface lies on a lane, so it follows the lane where data/lane_levels.json lowers it.
      : surfaceGeometry(b.polys, b.surface.raise ? (x, z) => ground(x, z) - laneDrop(x, z) : ground, lift, 2);
    const mesh = new THREE.Mesh(geometry, laneTiles ? material("lane-tiles", laneTileMaterial)
      : material(b.surface.finish, () => finishMaterial(b.surface.finish)));
    mesh.name = b.surface.id; mesh.receiveShadow = true; mesh.userData.groundPlan = b.plan.area; group.add(mesh);
  }
  let seed = 400;
  for (const e of groundEdges()) {
    const runs = e.runs.filter((r) => r.some(([x, z]) => near(x, z)));
    if (!runs.length) continue;
    const spec = EDGES[e.kind];
    for (const run of runs) {
      if (e.kind === "hedge" && details) {
        // Clipped hedge pieces about 1.2 m long along the resampled line (points every 0.4 m), overlapping
        // a little so the hedge reads as one row round its bends.
        for (let i = 0; i < run.length - 1; i += 3) {
          const a = run[i], b = run[Math.min(run.length - 1, i + 3)], len = Math.hypot(b[0] - a[0], b[1] - a[1]);
          if (len < 0.2) continue;
          const h = clippedHedge({ length: len + 0.25, depth: e.width, height: e.height, seed: seed++, clip: 4.2, greens: ["#2f4a28", "#3d5c32", "#4c6b3c"], ...(e.flowers ? { flowers: { count: Math.round(len * e.flowers.perMetre), colour: e.flowers.colour, size: [0.1, 0.1] as [number, number] } } : {}) });
          const mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2;
          h.position.set(mx, ground(mx, mz), mz); h.rotation.y = Math.atan2(b[0] - a[0], b[1] - a[1]); h.name = `${e.surface}-hedge`; group.add(h);
        }
        continue;
      }
      const mat = material(`edge:${e.kind}`, () => e.kind === "planter-wall" || e.kind === "wall" ? plasterMaterial(spec.colour) : new THREE.MeshStandardMaterial({ color: spec.colour, roughness: 0.8, side: THREE.DoubleSide }));
      // `base` stands the edge on raised paving (a kerb on the road asphalt) instead of the terrain.
      const mesh = new THREE.Mesh(edgeGeometry(run, e.width, e.height, e.base ? (x, z) => ground(x, z) + e.base : ground), mat);
      mesh.name = `${e.surface}-${e.kind}`; mesh.castShadow = mesh.receiveShadow = true; group.add(mesh);
      if (e.planting && details) {
        // Planting in a planter: low shrubs along the top every metre or so.
        for (let i = 0; i < run.length; i += 3) {
          const [x, z] = run[i], lavender = e.planting === "lavender";
          const shrub = looseShrub({ width: 0.8, depth: 0.5, height: 0.45, seed: seed++, leaf: "small", leafSize: [0.05, 0.02], greens: lavender ? ["#8f9f86", "#a3b09a", "#7f9076"] : ["#4f7038", "#5d8242", "#3f5c2e"], stems: 4, ...(lavender ? { flowers: { count: 30, colour: "#9a8cc4" } } : {}) });
          shrub.position.set(x, ground(x, z) + e.height - 0.05, z); shrub.name = `${e.surface}-planting`; group.add(shrub);
        }
      }
    }
  }
  scene.add(group);
}

/** Whether a point lies within `d` of a line, for the checks in the browser test. */
export function nearLine(p: Vec2, line: Vec2[], d: number): boolean {
  return line.some((a, i) => i > 0 && closestOnSegment(p[0], p[1], line[i - 1][0], line[i - 1][1], a[0], a[1]).d < d);
}
