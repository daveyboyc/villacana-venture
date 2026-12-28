import { nearStonePath } from "./stone-paths";
import * as THREE from "three";
import { asset } from "./asset";
import { inResortBlock } from "./backdrop";
import { smoothClassEdges } from "./class-edges";
import { paintElenaPaving } from "./elena-lane-paving";
import { inElenaNorthReview } from "./elena-north";
import { inEvaLane } from "./eva-lane";
import { inEvaLawn } from "./eva-walled-lawn";
import { pointInRing } from "./geom";
import { groundSurface, paintGroundPlan } from "./ground-plan";
import { groundMaterial, pavingCanvas, standardMaterial } from "./materials";
import { hash2d as hash, shapeOf } from "./mesh-kit";
import { inMiddlePoolReview } from "./middle-pool";
import { inPicassoFormalGarden } from "./picasso-formal-garden";
import { onPoolDeck, paintPoolDecks } from "./pool-deck";
import { gardenFallSurface, lowerPoolHoles, lowerPoolRing, lowerPoolSurface, poolGroundY, sheetCutRing } from "./pool-levels";
import { restaurantFloorHoles } from "./restaurant-interiors";
import type { Seaside } from "./seaside";
import { paintSeawardPaving } from "./seaward-paving";
import { silviaSlabFloor } from "./silvia-map";
import type { DetailBuild } from "./slice-areas";
import { addSprites, type SpritePlacement } from "./sprites";
import { groundSheet, siteY } from "./terrain";
import type { Skeleton, Vec2 } from "./types";

/**
 * A 4.8 m square of pale travertine-like slabs, 0.6 by 0.4 m in staggered rows,
 * each a slightly different cream with a little mottling and a grey joint.
 */
export function deckSlabCanvas(): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = c.height = 384;
  const g = c.getContext("2d")!, perMetre = 80;
  g.fillStyle = "#b9ad97";
  g.fillRect(0, 0, 384, 384);
  const tones = ["#ece2cc", "#e6dac0", "#f0e8d6", "#e2d4b8", "#eadfc6"];
  for (let row = 0; row < 12; row++) {
    const y = row * 0.4 * perMetre, offset = row % 2 ? 0.3 * perMetre : 0;
    for (let col = -1; col < 9; col++) {
      const x = col * 0.6 * perMetre + offset;
      g.fillStyle = tones[(row * 7 + col * 3 + 12) % tones.length];
      g.fillRect(x + 1.5, y + 1.5, 0.6 * perMetre - 1.5, 0.4 * perMetre - 1.5);
    }
  }
  for (let i = 0; i < 3600; i++) {
    g.fillStyle = i % 2 ? "rgba(150,130,100,0.10)" : "rgba(255,255,255,0.12)";
    g.fillRect(hash(i, 4.1) * 384, hash(i, 8.3) * 384, 1 + hash(i, 2.7) * 5, 1 + hash(i, 6.2) * 3);
  }
  return c;
}

export type GroundBuildOptions = {
  scene: THREE.Scene;
  skeleton: Skeleton;
  centre: { x: number; z: number };
  pools: Vec2[][];
  hasSilvia: boolean;
  restaurants: boolean;
  radius: number;
  courts: { x: number; z: number }[];
  courtyard: number;
  layoutOnly: boolean;
  seaside?: Seaside;
  silviaDatum: { x: number; z: number };
  liveGroundY: (x: number, z: number) => number;
};

export async function addGround(opts: GroundBuildOptions): Promise<DetailBuild | undefined> {
  const { scene, skeleton, centre, pools, hasSilvia, restaurants, radius, courts, courtyard, layoutOnly, seaside, silviaDatum, liveGroundY } = opts;
  const cover = skeleton.cover;
  const image = await new THREE.ImageLoader().loadAsync(asset(cover.image));
  const w = cover.maxX - cover.minX;
  const h = cover.maxZ - cover.minZ;

  // Redraw the part of the cover around this area larger and softened, so the
  // edges between grass, path and deck are soft lines instead of squares.
  const span = radius + 25;
  const size = 2048;
  const paint = document.createElement("canvas");
  paint.width = paint.height = size;
  const pctx = paint.getContext("2d")!;
  pctx.fillStyle = skeleton.cover.classes.paving;
  pctx.fillRect(0, 0, size, size);
  // Draw the classes crisp, then round their edges class by class below.
  pctx.imageSmoothingEnabled = false;
  const perMetre = image.width / w;
  pctx.drawImage(
    image,
    (centre.x - span - cover.minX) * perMetre,
    (centre.z - span - cover.minZ) * perMetre,
    span * 2 * perMetre,
    span * 2 * perMetre,
    0,
    0,
    size,
    size,
  );
  pctx.imageSmoothingEnabled = true;
  // The cover's 25 cm cells leave stair-stepped edges, and softening them by blurring
  // leaves in-between colours that read as a pale halo between deck and lawn. Blur
  // each class on its own and keep the strongest: smooth curves, no mixed colours.
  smoothClassEdges(pctx, size, Object.values(skeleton.cover.classes), Math.max(3, (size / (span * 2)) * 0.5));
  // The measured pool decks keep their clean curved edge (src/pool-deck.ts).
  paintPoolDecks(pctx, size, [centre.x - span, centre.z - span], span * 2, skeleton.pools, skeleton.cover.classes.deck, skeleton.cover.classes.lawn);
  // Where the ground plan is traced its clean edges replace the raster classes' wobbly ones.
  paintGroundPlan(pctx, (x, z) => [(x - (centre.x - span)) / (span * 2) * size, (z - (centre.z - span)) / (span * 2) * size], { ...skeleton.cover.classes, lawn: skeleton.cover.classes.lawn, deck: skeleton.cover.classes.deck });
  // Paint short blades all over the lawn so it reads as grass right to its edges.
  const painted = pctx.getImageData(0, 0, size, size).data;
  // Beside a stone stretch of a lane the mapped ground is stone too, not the lane's terracotta (data/stone_paths.json).
  const classRgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)), tileRgb = classRgb(skeleton.cover.classes.paving), stoneRgb = classRgb(skeleton.cover.classes.path);
  const byStone = nearStonePath(skeleton.boundaryReference?.roads ?? [], 1.3);
  for (let k = 0; k < painted.length; k += 4) {
    if (painted[k] !== tileRgb[0] || painted[k + 1] !== tileRgb[1] || painted[k + 2] !== tileRgb[2]) continue;
    const at = k / 4, x = centre.x - span + ((at % size) + 0.5) / size * span * 2, z = centre.z - span + (Math.floor(at / size) + 0.5) / size * span * 2;
    if (byStone(x, z)) { painted[k] = stoneRgb[0]; painted[k + 1] = stoneRgb[1]; painted[k + 2] = stoneRgb[2]; }
  }
  // Keep classification pixels intact, but make the rendered turf less saturated.
  const turf = new ImageData(new Uint8ClampedArray(painted), size, size);
  const lawnColour = skeleton.cover.classes.lawn, lr = parseInt(lawnColour.slice(1, 3), 16), lg = parseInt(lawnColour.slice(3, 5), 16), lb = parseInt(lawnColour.slice(5, 7), 16);
  for (let k = 0; k < painted.length; k += 4) if (Math.abs(painted[k] - lr) + Math.abs(painted[k + 1] - lg) + Math.abs(painted[k + 2] - lb) < 30) {
    const v = (hash(k, 2.1) - 0.5) * 14; turf.data[k] = 105 + v; turf.data[k + 1] = 124 + v; turf.data[k + 2] = 78 + v;
  }
  pctx.putImageData(turf, 0, 0);
  // Lanes and patios are paved in square terracotta tiles, laid square to the houses.
  const rgbOf = (hex: string) => [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16)];
  const paving = rgbOf(skeleton.cover.classes.paving);
  const tiled = document.createElement("canvas");
  tiled.width = tiled.height = size;
  const tctx = tiled.getContext("2d")!;
  const mask = tctx.createImageData(size, size);
  for (let k = 0; k < painted.length; k += 4) {
    if (Math.abs(painted[k] - paving[0]) + Math.abs(painted[k + 1] - paving[1]) + Math.abs(painted[k + 2] - paving[2]) < 36) mask.data[k + 3] = 255;
  }
  tctx.putImageData(mask, 0, 0);
  const tilePx = Math.max(4, Math.round((size / (span * 2)) * 0.4));
  const swatch = document.createElement("canvas"); swatch.width = swatch.height = tilePx * 4;
  swatch.getContext("2d")!.drawImage(pavingCanvas(), 0, 0, swatch.width, swatch.height);
  const pattern = tctx.createPattern(swatch, "repeat")!;
  pattern.setTransform(new DOMMatrix().rotate(-skeleton.viewRotation));
  tctx.globalCompositeOperation = "source-in";
  tctx.fillStyle = pattern;
  tctx.fillRect(0, 0, size, size);
  // Local materials are clipped by the existing paving mask, preserving lawn and footprints.
  tctx.globalCompositeOperation = "source-atop";
  paintSeawardPaving(tctx, skeleton, centre, span, size);
  paintElenaPaving(tctx, skeleton.boundaryReference?.roads ?? [], centre, span, size);
  pctx.drawImage(tiled, 0, 0);

  const lawn = skeleton.cover.classes.lawn;
  const lawnRgb = [parseInt(lawn.slice(1, 3), 16), parseInt(lawn.slice(3, 5), 16), parseInt(lawn.slice(5, 7), 16)];
  pctx.lineCap = "round";
  pctx.lineWidth = 0.6;
  for (let i = 0; i < 90000; i++) {
    const x = Math.floor(hash(i, 1.7) * size);
    const y = Math.floor(hash(i, 9.1) * size);
    const k = (y * size + x) * 4;
    if (Math.abs(painted[k] - lawnRgb[0]) + Math.abs(painted[k + 1] - lawnRgb[1]) + Math.abs(painted[k + 2] - lawnRgb[2]) > 30) continue;
    pctx.strokeStyle = ["#62744c", "#7c895f", "#526644", "#9d9b75"][i % 4];
    pctx.beginPath();
    pctx.moveTo(x, y);
    pctx.lineTo(x + (hash(i, 3.3) - 0.5) * 2, y - 1 - hash(i, 5.9) * 2);
    pctx.stroke();
  }
  if (seaside) {
    // Cut the flat sheet away seaward of the paseo; the sand there has its own heights.
    const turn = (skeleton.viewRotation * Math.PI) / 180, out: Vec2 = [Math.sin(turn) * 3000, Math.cos(turn) * 3000];
    // Carry the edge on past both ends of the mapped paseo.
    const far = (a: Vec2, b: Vec2): Vec2 => [b[0] + (b[0] - a[0]) * 50, b[1] + (b[1] - a[1]) * 50];
    const edge = [far(seaside.edge[1], seaside.edge[0]), ...seaside.edge, far(seaside.edge[seaside.edge.length - 2], seaside.edge[seaside.edge.length - 1])], first = edge[0], last = edge[edge.length - 1];
    const px = ([x, z]: Vec2): [number, number] => [(x - (centre.x - span)) / (span * 2) * size, (z - (centre.z - span)) / (span * 2) * size];
    pctx.globalCompositeOperation = "destination-out";
    pctx.beginPath();
    [...edge, [last[0] + out[0], last[1] + out[1]] as Vec2, [first[0] + out[0], first[1] + out[1]] as Vec2].forEach((p, i) => i ? pctx.lineTo(...px(p)) : pctx.moveTo(...px(p)));
    pctx.fill();
    pctx.globalCompositeOperation = "source-over";
  }
  // Classification stays separate from colour, so repeating detail never spills
  // onto paving, pool cutouts or the sea. It uses the existing lawn pixels.
  const lawnMask = document.createElement("canvas"); lawnMask.width = lawnMask.height = size;
  const maskContext = lawnMask.getContext("2d")!, lawnPixels = maskContext.createImageData(size, size);
  for (let k = 0; k < painted.length; k += 4) {
    const isLawn = Math.abs(painted[k] - lr) + Math.abs(painted[k + 1] - lg) + Math.abs(painted[k + 2] - lb) < 30;
    lawnPixels.data[k] = isLawn ? 255 : 0; lawnPixels.data[k + 3] = 255;
  }
  maskContext.putImageData(lawnPixels, 0, 0);
  // Pool deck (red), terracotta paving (green) and crazy-paving paths (blue) get their
  // surfaces from the material at full resolution. Local paving designs keep their own.
  const localPaving = document.createElement("canvas"); localPaving.width = localPaving.height = size;
  const localContext = localPaving.getContext("2d")!;
  paintSeawardPaving(localContext, skeleton, centre, span, size);
  paintElenaPaving(localContext, skeleton.boundaryReference?.roads ?? [], centre, span, size);
  const local = localContext.getImageData(0, 0, size, size).data;
  const deckRgb = rgbOf(skeleton.cover.classes.deck), pathRgb = rgbOf(skeleton.cover.classes.path);
  const detailMask = document.createElement("canvas"); detailMask.width = detailMask.height = size;
  const detailContext = detailMask.getContext("2d")!, detailPixels = detailContext.createImageData(size, size);
  const is = (k: number, c: number[]) => painted[k] === c[0] && painted[k + 1] === c[1] && painted[k + 2] === c[2];
  for (let k = 0; k < painted.length; k += 4) {
    detailPixels.data[k] = is(k, deckRgb) ? 255 : 0;
    detailPixels.data[k + 1] = is(k, paving) && !local[k + 3] ? 255 : 0;
    detailPixels.data[k + 2] = is(k, pathRgb) ? 255 : 0;
    detailPixels.data[k + 3] = 255;
  }
  detailContext.putImageData(detailPixels, 0, 0);
  const texture = new THREE.CanvasTexture(paint);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  const material = groundMaterial(texture, lawnMask, span * 2, { mask: detailMask, slabs: deckSlabCanvas(), turn: skeleton.viewRotation });
  // The ground is one sheet with the pools cut out of it.
  const showLowerDeck = pools.some((r) => pointInRing(...r[0], lowerPoolRing));
  const groundHoles = showLowerDeck ? [...pools.filter((r) => !pointInRing(...r[0], lowerPoolRing)), sheetCutRing] : [...pools];
  const cutSilvia = hasSilvia && silviaSlabFloor.every(([x, z]) => Math.abs(x - centre.x) < span && Math.abs(z - centre.z) < span);
  if (cutSilvia) groundHoles.push(silviaSlabFloor);
  const restaurantFloors = restaurantFloorHoles(centre, span, restaurants);
  if (restaurantFloors.length) groundHoles.push(...restaurantFloors);
  const geometry = groundSheet([centre.x - span, centre.z - span], [centre.x + span, centre.z + span], groundHoles);
  if (showLowerDeck) for (const ring of lowerPoolHoles) { const island = new THREE.Mesh(new THREE.ShapeGeometry(shapeOf(ring)).rotateX(-Math.PI / 2), standardMaterial({ color: "#c78667", roughness: 0.95 })); island.userData.referenceSurface = true; scene.add(island); }
  const at = geometry.getAttribute("position");
  const uv = geometry.getAttribute("uv");
  for (let i = 0; i < at.count; i++) {
    uv.setXY(i, (at.getX(i) - (centre.x - span)) / (span * 2), 1 - (at.getZ(i) - (centre.z - span)) / (span * 2));
  }
  if (showLowerDeck) {
    const lowerGeometry = lowerPoolSurface(pools.filter((r) => pointInRing(...r[0], lowerPoolRing)));
    const lowerUv: number[] = []; const lowerAt = lowerGeometry.getAttribute("position");
    for (let i = 0; i < lowerAt.count; i++) lowerUv.push((lowerAt.getX(i) - (centre.x - span)) / (span * 2), 1 - (lowerAt.getZ(i) - (centre.z - span)) / (span * 2));
    lowerGeometry.setAttribute("uv", new THREE.Float32BufferAttribute(lowerUv, 2));
    const lowerGround = new THREE.Mesh(lowerGeometry, material); lowerGround.receiveShadow = true; lowerGround.userData.referenceSurface = true; lowerGround.userData.siteSide = "lowered"; scene.add(lowerGround);
    // The garden falling to the low end of the paseo wall, cut out of the sheet with the lowered lawn.
    const gardenGeometry = gardenFallSurface(), gardenUv: number[] = [], gardenAt = gardenGeometry.getAttribute("position");
    for (let i = 0; i < gardenAt.count; i++) gardenUv.push((gardenAt.getX(i) - (centre.x - span)) / (span * 2), 1 - (gardenAt.getZ(i) - (centre.z - span)) / (span * 2));
    gardenGeometry.setAttribute("uv", new THREE.Float32BufferAttribute(gardenUv, 2));
    const gardenGround = new THREE.Mesh(gardenGeometry, material); gardenGround.receiveShadow = true; gardenGround.userData.referenceSurface = true; scene.add(gardenGround);
  }
  // The sheet follows the surveyed ground: drapeScene bends it over siteY like the roads.
  const ground = new THREE.Mesh(geometry, material);
  ground.receiveShadow = true;
  ground.userData.referenceSurface = true;
  if (showLowerDeck) ground.userData.siteSide = "street";
  scene.add(ground);
  // Close the exposed sides of the ground cut at its existing slab boundary.
  // This visual fill changes neither top surfaces nor walking/collision heights.
  if (cutSilvia) {
    const positions: number[] = [], uvs: number[] = [], floor = liveGroundY(silviaDatum.x, silviaDatum.z) + 0.05;
    const vertex = (x: number, y: number, z: number) => { positions.push(x, y, z); uvs.push((x - centre.x + span) / (span * 2), 1 - (z - centre.z + span) / (span * 2)); };
    for (let edge = 0; edge < silviaSlabFloor.length; edge++) {
      const a = silviaSlabFloor[edge], b = silviaSlabFloor[(edge + 1) % silviaSlabFloor.length], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.1);
      for (let j = 0; j < n; j++) {
        const point = (t: number) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
        const p = point(j / n), q = point((j + 1) / n), low = (pt: number[]) => Math.min(floor - 0.01, siteY(pt[0], pt[1]) - 0.01), high = (pt: number[]) => Math.max(floor, siteY(pt[0], pt[1]) + 0.006);
        for (const [v, y] of [[p, low(p)], [q, low(q)], [q, high(q)], [p, low(p)], [q, high(q)], [p, high(p)]] as [number[], number][]) vertex(v[0], y, v[1]);
      }
    }
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3)); geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2)); geo.computeVertexNormals();
    const edge = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: texture, roughness: 1, side: THREE.DoubleSide })); edge.name = "silvia-ground-cut-edge"; edge.userData.noDrape = true; edge.receiveShadow = true; scene.add(edge);
  }

  // Plants grow according to the ground cover: trees on planting, tufts on lawn.
  const probe = document.createElement("canvas");
  probe.width = image.width;
  probe.height = image.height;
  const ctx = probe.getContext("2d", { willReadFrequently: true })!;
  ctx.drawImage(image, 0, 0);
  const data = ctx.getImageData(0, 0, image.width, image.height).data;
  const classes = Object.entries(skeleton.cover.classes).map(([name, hex]) => ({
    name,
    rgb: [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16)],
  }));
  const coverAt = (x: number, z: number): string => {
    const px = Math.floor(((x - cover.minX) / w) * image.width);
    const pz = Math.floor(((z - cover.minZ) / h) * image.height);
    if (px < 0 || pz < 0 || px >= image.width || pz >= image.height) return "";
    const i = (pz * image.width + px) * 4;
    let best = "";
    let bestD = 60;
    for (const c of classes) {
      const d = Math.abs(data[i] - c.rgb[0]) + Math.abs(data[i + 1] - c.rgb[1]) + Math.abs(data[i + 2] - c.rgb[2]);
      if (d < bestD) {
        bestD = d;
        best = c.name;
      }
    }
    return best;
  };
  const scatter = (step: number, wanted: string, reach: number): SpritePlacement[] => {
    const out: SpritePlacement[] = [];
    for (let x = centre.x - reach; x <= centre.x + reach; x += step) {
      for (let z = centre.z - reach; z <= centre.z + reach; z += step) {
        const jx = x + (hash(x, z) - 0.5) * step * 0.9;
        const jz = z + (hash(z, x) - 0.5) * step * 0.9;
        // The cover test is cheap and rules out most points, so it goes first.
        if (coverAt(jx, jz) !== wanted) continue;
        // Nothing grows on the sand.
        if (seaside?.inZone(jx, jz)) continue;
        if (inMiddlePoolReview(jx, jz) || inEvaLawn(jx, jz) || inEvaLane(jx, jz) || inPicassoFormalGarden(jx, jz)) continue;
        out.push({ x: jx, y: poolGroundY(jx, jz), z: jz, scale: 0.75 + hash(x + 7, z) * 0.5 });
      }
    }
    return out;
  };
  if (layoutOnly) return undefined;
  // The planting is a Show-details piece, added with the others once Layout is on screen
  // (see detailSteps in boot): scattered once, then added a ring of distance at a time.
  let trees: SpritePlacement[] | undefined, grass: SpritePlacement[] = [];
  return (into, keep) => {
    if (!trees) {
      // Inside the courtyard every tree is placed by hand from the photos, so the
      // scattered ones only fill in beyond it.
      const fromCourt = (p: SpritePlacement) => Math.min(...courts.map((c) => Math.hypot(p.x - c.x, p.z - c.z)));
      // Beyond the resort block the backdrop has the trees, from the aerial (src/backdrop.ts).
      trees = scatter(3.6, "planting", radius).filter((p) => fromCourt(p) > courtyard && !inElenaNorthReview(p.x, p.z) && inResortBlock(p.x, p.z));
      // Tufts only near the courtyards; the painted blades cover lawns further off.
      const onDeck = onPoolDeck(skeleton.pools, 0.2);
      // The north pool lawn is mown short: no tufts stand in it (IMG_2204, IMG_2205, IMG_2206).
      const mown = groundSurface("north-pool-lawn")?.polys.map(([outline]) => outline) ?? [];
      grass = scatter(0.8, "lawn", radius).filter((p) => fromCourt(p) < 45 && !inElenaNorthReview(p.x, p.z) && !onDeck(p.x, p.z) && !mown.some((ring) => pointInRing(p.x, p.z, ring))).map((p) => ({ ...p, scale: 0.16 + hash(p.x, p.z) * 0.14 }));
    }
    addSprites(into, "tree", trees.filter((p) => keep(p.x, p.z)));
    addSprites(into, "grass", grass.filter((p) => keep(p.x, p.z)));
  };
}
