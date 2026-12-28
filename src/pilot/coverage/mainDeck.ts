import { bbox } from "../util/geom";
import clipping from "polygon-clipping";
import { groundSurface } from "../../ground-plan";
import { lowerPoolRing, lowerPoolHoles } from "../../pool-levels";
import { pointInRing } from "../../geom";
import type { Skeleton, Vec2 } from "../../types";

type Cover = Skeleton["cover"];
type Raster = Pick<ImageData, "width" | "height" | "data">;

// Filter only the raster edge, before applying ground-plan curves and water
// cuts. Use the same half-metre smoothing scale as Base's class paint and
// share the resulting boundary between the slabs, neighbouring turf and walk.
function smoothCover(closed: Vec2[], cell: number) {
  const samples: Vec2[] = [];
  for (let i = 1; i < closed.length; i++) {
    const [x,z] = closed[i-1], [a,b] = closed[i];
    const n = Math.max(1, Math.round(Math.hypot(a-x,b-z)/cell));
    for (let j = 0; j < n; j++) samples.push([x+(a-x)*j/n,z+(b-z)*j/n]);
  }
  const reach = Math.round(0.5/cell);
  if (samples.length <= 2*reach+1) return closed;
  return samples.map((_,i): Vec2 => {
    let x = 0, z = 0, sum = 0;
    for (let j = -reach; j <= reach; j++) {
      const w = reach+1-Math.abs(j), p = samples[(i+j+samples.length)%samples.length];
      x += w*p[0]; z += w*p[1]; sum += w;
    }
    return [x/sum,z/sum];
  });
}

/** Read only the contiguous deck under these two basins. Unlike the small pools,
 * the outer edge is a classified 25 cm raster, not a surveyed vector boundary. */
export function mainDeck(cover: Cover, raster: Raster, water: Vec2[][], buildings: Vec2[][]) {
  const { width, height, data } = raster;
  const dx = (cover.maxX - cover.minX) / width;
  const dz = (cover.maxZ - cover.minZ) / height;
  const colour = parseInt(cover.classes.deck.slice(1), 16);
  const seed = water[0][0];
  const column = Math.floor((seed[0] - cover.minX) / dx);
  const row = Math.floor((seed[1] - cover.minZ) / dz);
  const queue = [row * width + column];
  const cells = new Set<number>();
  while (queue.length) {
    const k = queue.pop()!;
    if (cells.has(k) || k < 0 || k >= width * height) continue;
    const i = k * 4;
    if (((data[i] << 16) | (data[i+1] << 8) | data[i+2]) !== colour) continue;
    cells.add(k);
    if (k % width) queue.push(k - 1);
    if (k % width < width - 1) queue.push(k + 1);
    queue.push(k - width, k + width);
  }
  if (!cells.size) throw Error("Base cover has no Main Pool deck at its water edge");
  const strips: Vec2[][][] = [];
  for (const k of cells) {
    if (k % width && cells.has(k - 1)) continue;
    let end = k + 1;
    while (end % width && cells.has(end)) end++;
    const x = cover.minX + k % width * dx, z = cover.minZ + Math.floor(k / width) * dz;
    const x1 = x + (end - k) * dx, z1 = cover.minZ + (Math.floor(k / width) + 1) * dz;
    strips.push([[[x,z],[x1,z],[x1,z1],[x,z1]]]);
  }
  // Match Base paintGroundPlan order. The band is an estimated finish, not
  // proof of a public approach. Cut lawn and buildings back out of the deck.
  const band = groundSurface("main-pool-deck-band")!;
  const lawn = groundSurface("main-lawn")!;
  const strip = groundSurface("lawn-strip-guillermo")!;
  const rasterDeck = clipping.union(strips[0], ...strips.slice(1));
  const region = clipping.union(rasterDeck.map(poly => poly.map(r => smoothCover(r,dx))), band.polys);
  const lower = [lowerPoolRing, ...lowerPoolHoles];
  const dry = clipping.difference(clipping.intersection(region, lower),
    lawn.polys, strip.polys, ...[...water, ...buildings].map(ring => [ring]));
  // Open rings match surfaceGeometry's triangulation vertex indexing.
  const polygons = dry.map(poly => poly.map(ring => ring.slice(0,-1)));
  const contains = (x: number, z: number) => polygons.some(([outer, ...holes]) =>
    pointInRing(x,z,outer) && !holes.some(ring => pointInRing(x,z,ring)));
  // Keep a local support strip for the fittings and the terracotta edge.
  // The rest of the lawn and the gate backdrop remain with P2.
  const [x0,z0,x1,z1] = bbox(polygons.flat(2));
  const extent: Vec2[] = [[x0-1,z0-1],[x1+1,z0-1],[x1+1,z1+1],[x0-1,z1+1]];
  const surround = clipping.difference(clipping.intersection(lower, [extent]), dry, ...water.map(r => [r]));
  return { polygons, contains, surround: surround.map(poly => poly.map(r => r.slice(0,-1))) };
}
