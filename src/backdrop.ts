import * as THREE from "three";
import data from "../data/backdrop.json";
import gregorioSurroundings from "../data/gregorio_surroundings.json";
import gregorioRestaurant from "../data/gregorio_restaurant.json";
import { asset } from "./asset";
import { closestOnSegment, pointInRing } from "./geom";
import { loiraNorthExcludedRings, loiraNorthRoadPolylines } from "./loira-north-outlines";
import { lisaShopNeExcludedRings, lisaShopNeRoadPolylines } from "./lisa-shop-ne-outlines";
import { addSprites, type SpriteKind, type SpritePlacement } from "./sprites";
import type { Vec2 } from "./types";

/**
 * The trees and mountains beyond the resort (data/backdrop.json, scripts/build_backdrop.py):
 * trees where the aerial shows canopy and where the north-pool photos show them over the roofs,
 * groves filling the land beyond the aerial, and the distant mountain panorama.
 */
type Tree = [SpriteKind, number, number, number, string];
const trees = data.trees as unknown as Tree[];
const [bx0, bz0, bx1, bz1] = data.block;
const TURN = (26 * Math.PI) / 180;
/** Trees nearer than this to a shown pool get the detailed models; the rest the light distant ones.
 * Palms always use the distant model here: the detailed palm is 11,000 triangles. */
const NEAR = 85;

/** Whether a point is inside the resort block, whose own trees come from the ground cover and the props. */
export function inResortBlock(x: number, z: number): boolean {
  const tx = x * Math.cos(TURN) - z * Math.sin(TURN), tz = x * Math.sin(TURN) + z * Math.cos(TURN);
  return tx >= bx0 && tx <= bx1 && tz >= bz0 && tz <= bz1;
}

/**
 * Aerial backdrop fill was placed before Gregorio's driveway and the northern perimeter outlines
 * existed, and several trunks landed on roads, arenas, courts, pools and buildings. Skip any
 * backdrop trunk on (or within a short clearance of) those modelled rings or road strips.
 */
const PAVING_CLEARANCE = 0.8;
const gregorioPavedRings: Vec2[][] = [
  gregorioSurroundings.drivewayForecourt.ring as Vec2[],
  gregorioRestaurant.mainBuilding.ring as Vec2[],
  gregorioRestaurant.terrace.ring as Vec2[],
  ...loiraNorthExcludedRings(),
  ...lisaShopNeExcludedRings(),
];
const excludedRoads: { points: Vec2[]; half: number }[] = [
  { points: gregorioSurroundings.calleDeLaLuz.points as Vec2[], half: gregorioSurroundings.calleDeLaLuz.width / 2 },
  ...loiraNorthRoadPolylines().map((r) => ({ points: r.points, half: r.width / 2 })),
  ...lisaShopNeRoadPolylines().map((r) => ({ points: r.points, half: r.width / 2 })),
];

function distToRing(x: number, z: number, ring: Vec2[]): number {
  let best = Infinity;
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length];
    best = Math.min(best, closestOnSegment(x, z, a[0], a[1], b[0], b[1]).d);
  }
  return best;
}

function distToPolyline(x: number, z: number, points: Vec2[]): number {
  let best = Infinity;
  for (let i = 0; i < points.length - 1; i++) {
    best = Math.min(best, closestOnSegment(x, z, points[i][0], points[i][1], points[i + 1][0], points[i + 1][1]).d);
  }
  return best;
}

function onGregorioPaving(x: number, z: number): boolean {
  if (excludedRoads.some((r) => distToPolyline(x, z, r.points) <= r.half + PAVING_CLEARANCE)) return true;
  return gregorioPavedRings.some((ring) => pointInRing(x, z, ring) || distToRing(x, z, ring) <= PAVING_CLEARANCE);
}

export function addBackdropTrees(scene: THREE.Scene, courts: { x: number; z: number }[]): void {
  const near = new Map<SpriteKind, SpritePlacement[]>(), far = new Map<SpriteKind, SpritePlacement[]>();
  for (const [kind, x, z, scale] of trees) {
    if (onGregorioPaving(x, z)) continue;
    const close = kind !== "palm" && courts.some((c) => Math.hypot(c.x - x, c.z - z) < NEAR);
    const list = close ? near : far;
    if (!list.has(kind)) list.set(kind, []);
    list.get(kind)!.push({ x, z, scale });
  }
  for (const [kind, places] of near) addSprites(scene, kind, places);
  for (const [kind, places] of far) addSprites(scene, kind, places, { far: true });
}

/**
 * A flat photographic panorama of the ranges behind Villacana, built from Dave's own photo
 * IMG_2214 and the measured skyline (scripts/build_mountain_texture.py), with soft feathered
 * edges that blend into the sky, replacing the old traced polygon ridges.
 */
const RESORT_CENTRE: [number, number] = [-80, 90];
const FAR_DISTANCE = 4200;
// Real elevation range in degrees; the strip is 21.1 px per degree, produced by scripts/build_mountain_texture.py.
const E_BOTTOM = -2.1;
const E_TOP = 8.5;

export function addRidge(scene: THREE.Scene): void {
  const [cx, cz] = RESORT_CENTRE;
  const R = FAR_DISTANCE;
  const N = 194;
  const yBottom = R * Math.tan((E_BOTTOM * Math.PI) / 180);
  const yTop = R * Math.tan((E_TOP * Math.PI) / 180);

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= N; i++) {
    const bDeg = -112 + i * (194 / N);
    const b = (bDeg * Math.PI) / 180;
    const x = cx + Math.sin(b) * R;
    const z = cz - Math.cos(b) * R;
    const u = i / N;
    positions.push(x, yBottom, z, x, yTop, z);
    // Default flipY = true maps the top row of the image to v = 1 and bottom row to v = 0.
    uvs.push(u, 0, u, 1);
  }

  for (let i = 0; i < N; i++) {
    const v0 = i * 2;
    indices.push(v0, v0 + 2, v0 + 3, v0, v0 + 3, v0 + 1);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);

  const mat = new THREE.MeshBasicMaterial({
    transparent: true,
    depthWrite: false,
    fog: false,
    side: THREE.DoubleSide,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = "mountain-panorama";
  mesh.frustumCulled = false;
  mesh.renderOrder = -500;
  mesh.visible = false;
  mesh.userData.noDrape = true;
  mesh.userData.noOcclusion = true;
  mesh.userData.noBatch = true;
  scene.add(mesh);

  const loader = new THREE.TextureLoader();
  loader.load(asset("/art/mountains/panorama.webp"), (tex) => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.generateMipmaps = true;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.anisotropy = 8;
    mat.map = tex;
    mat.needsUpdate = true;
    mesh.visible = true;
  });
}
