import clipping from "polygon-clipping";
import { pointInRing } from "../../geom";
import type { Skeleton, Vec2 } from "../../types";

type Cover = Skeleton["cover"];
type Raster = Pick<ImageData, "width" | "height" | "data">;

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
  const region = clipping.union(strips[0], ...strips.slice(1));
  const dry = clipping.difference(region, ...[...water, ...buildings].map(ring => [ring]));
  // Open rings match surfaceGeometry's triangulation vertex indexing.
  const polygons = dry.map(poly => poly.map(ring => ring.slice(0,-1)));
  const contains = (x: number, z: number) => polygons.some(([outer, ...holes]) =>
    pointInRing(x,z,outer) && !holes.some(ring => pointInRing(x,z,ring)));
  return { polygons, contains };
}
