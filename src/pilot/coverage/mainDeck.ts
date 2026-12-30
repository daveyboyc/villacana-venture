import { bbox } from "../util/geom";
import clipping from "polygon-clipping";
import { groundSurface } from "../../ground-plan";
import * as THREE from "three";
import lawnData from "../../../data/main_pool_lawn.json";
import { asset } from "../../asset";
import { surfaceTexture } from "../../materials";
import { nearestWall } from "../../water";
import { surfaceGeometry } from "../../smooth-path";
import { deckSlabCanvas } from "../../slice-ground";
import { refine, siteYLowered } from "../../terrain";
import { lowerPoolRing, lowerPoolHoles, LOWER_POOL_Y, POOL_TERRACE_ID, poolTerraceRing } from "../../pool-levels";
import { sections } from "../areas/P2/flight";
import { skyFill } from "./picasso";
import type { Skeleton, Vec2 } from "../../types";

type Cover = Skeleton["cover"];
type Raster = Pick<ImageData, "width" | "height" | "data">;

// Filter only the raster edge, before applying ground-plan curves and water
// cuts. Use the same half-metre smoothing scale as Base's class paint and
// share the resulting boundary between slabs and neighbouring turf.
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
function deckRegion(cover: Cover, raster: Raster, waterSeed: Vec2) {
  const { width, height, data } = raster;
  const dx = (cover.maxX - cover.minX) / width;
  const dz = (cover.maxZ - cover.minZ) / height;
  const colour = parseInt(cover.classes.deck.slice(1), 16);
  const column = Math.floor((waterSeed[0] - cover.minX) / dx);
  const row = Math.floor((waterSeed[1] - cover.minZ) / dz);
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
  return clipping.difference(region, lawn.polys, strip.polys);
}

// The Base sheet is draped on the lowered side of the survey, even at a step.
function ground(polygons: Vec2[][][], metres: number, degrees = 0) {
  const flat = surfaceGeometry(polygons, () => LOWER_POOL_Y + 0.06, 0, 0);
  const geometry = refine(flat, siteYLowered, new THREE.Matrix4());
  if (geometry !== flat) flat.dispose();
  const angle = degrees * Math.PI / 180, c = Math.cos(angle), s = Math.sin(angle);
  const pos = geometry.getAttribute("position"), uv = geometry.getAttribute("uv");
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = -pos.getZ(i);
    uv.setXY(i, (c*x - s*z)/metres, (s*x + c*z)/metres);
  }
  return geometry;
}

// IMG_2777. Keep #694’s estimated eight metre apron and 35 cm runner.
// Extend the paved side through the raster fringe to the actual coping.
// The flight, post and basin are fixed inputs. No change to access rights.
function landing(map: Skeleton, main: Vec2[]) {
  const post = map.props.find(p => p.id === "main-pool-12")!;
  const foot = sections.at(-1)!;
  const { q, d } = nearestWall(post.x, post.z, [main])!;
  const dx = (q[0] - post.x) / d, dz = (q[1] - post.z) / d;
  const at = (along: number, toward: number): Vec2 =>
    [post.x - dz*along + dx*toward, post.z + dx*along + dz*toward];
  const half = lawnData.deck.band / 2;
  // Carry the tiles past the entire skewed bottom riser, including
  // the planter side. Projecting only the centre leaves a turf wedge.
  const end = Math.min(...[foot.l, foot.r].map(([x,z]) => (x-post.x)*dx + (z-post.z)*dz)) - 1;
  const rect = (a: number, b: number, from: number) =>
    [at(a,from), at(b,from), at(b,d+half), at(a,d+half)];
  return {
    apron: rect(-4, 4, Math.min(-half, end)),
    mat: rect(half-0.175, half+0.175, -half),
  };
}

export async function mainDeck(map: Skeleton, water: Vec2[][], shared: Set<object>) {
  const image = await new THREE.ImageLoader().loadAsync(asset(map.cover.image));
  const canvas = document.createElement("canvas");
  canvas.width = image.width;
  canvas.height = image.height;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(image, 0, 0);
  const region = deckRegion(map.cover, ctx.getImageData(0, 0, image.width, image.height), water[0][0]);
  const buildings = map.buildings.filter(b => b.floors && b.ring.length)
    .map(b => b.id === POOL_TERRACE_ID ? poolTerraceRing : b.ring);
  const lower = [lowerPoolRing, ...lowerPoolHoles];
  const { apron, mat } = landing(map, water[0]);
  const [x0,z0,x1,z1] = bbox([...region.flat(2), ...apron]);
  // Continue turf under the eastern strelitzia and the outer life ring.
  const east = Math.max(x1, map.props.find(p => p.id === "main-pool-8")!.x) + 1;
  const extent: Vec2[] = [[x0-1,z0-1],[east,z0-1],[east,z1+1],[x0-1,z1+1]];
  // IMG_2765 and IMG_2777. Carry the strip of turf seen straight
  // down the steps along Guillermo, keeping the lawn paths clear.
  const strip = clipping.difference(groundSurface("lawn-strip-guillermo")!.polys,
    groundSurface("lawn-pink-paths")!.polys, groundSurface("lawn-inner-path")!.polys,
    groundSurface("lawn-flagstone-apron")!.polys);
  const dry = clipping.difference(clipping.intersection(lower, clipping.union([extent], strip)),
    ...[...water, ...buildings].map(r => [r]));
  const tiles = clipping.intersection(dry, [apron]);
  const slabs = clipping.difference(clipping.intersection(dry, region), tiles);
  const turf = clipping.difference(dry, tiles, slabs);
  const group = new THREE.Group();
  group.userData.evidence = "estimated";
  function lay(name: string, polygons: Vec2[][][], color: number, texture: THREE.Texture | null, scale: number) {
    // Clipper repeats the first point. surfaceGeometry expects open rings.
    const geometry = ground(polygons.map(poly => poly.map(r => r.slice(0,-1))), scale, map.viewRotation);
    const material = new THREE.MeshStandardMaterial({color, map: texture, roughness: 0.92});
    material.onBeforeCompile = skyFill;
    const mesh = new THREE.Mesh(geometry, material);
    mesh.name = name;
    mesh.receiveShadow = true;
    group.add(mesh);
  }
  const stone = new THREE.CanvasTexture(deckSlabCanvas());
  stone.colorSpace = THREE.SRGBColorSpace;
  stone.wrapS = stone.wrapT = THREE.RepeatWrapping;
  stone.anisotropy = 8;
  const grass = surfaceTexture("turf"), paving = surfaceTexture("paving");
  shared.add(grass);
  shared.add(paving);
  lay("main-toddler-deck", slabs, 0xffffff, stone, 4.8);
  lay("main-deck-surround", turf, 0x87945b, grass, 1.6);
  lay(lawnData.deck.id, clipping.difference(tiles, [mat]), 0xffffff, paving, 1);
  lay("main-pool-edge-mat", clipping.intersection(tiles, [mat]), 0x3f8f62, null, 1);
  return { finish: group, outer: region[0][0].slice(0,-1) };
}
