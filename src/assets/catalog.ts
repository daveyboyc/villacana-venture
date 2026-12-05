import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { asset } from "../asset";
import { candelabraCactus } from "../candelabra-cactus";
import { carParkCar, type CarStyle } from "../car-park-cars";
import { lanternPost } from "../lantern-post";
import { plantCardPreview, type SpriteKind } from "../sprites";
import rawCatalog from "../../data/asset_catalog.json";

export interface AssetDimensions {
  width: number;
  depth: number;
  height: number;
}

export interface AssetVariant {
  id: string;
  label: string;
  modelPath?: string;
  builder?: string;
  dimensions?: AssetDimensions;
  materialOverrides?: Record<string, string>;
  params?: Record<string, number>;
  note?: string;
}

export interface AssetSource {
  kind: "procedural-python" | "procedural-blender" | "procedural-ts" | "cc0-adapted";
  script: string;
  licence: string;
  author: string;
  url?: string;
  checksum?: string;
}

export interface CatalogAsset {
  id: string;
  revision: number;
  name: string;
  category: "plants" | "trees" | "furniture" | "props" | "facade" | "vehicles";
  batch?: string;
  description: string;
  modelPath?: string;
  builder?: string;
  mapKind?: string;
  dimensions: AssetDimensions;
  origin: string;
  mobileFallback: string;
  evidence: string[];
  source: AssetSource;
  variants: AssetVariant[];
}

export interface AssetCatalogData {
  about: string;
  version: number;
  assets: CatalogAsset[];
}

export const ASSET_CATALOG = rawCatalog as AssetCatalogData;

export function getCatalogAsset(id: string): CatalogAsset {
  const found = ASSET_CATALOG.assets.find((a) => a.id === id);
  if (!found) {
    throw new Error(`Unknown catalog asset ID: "${id}"`);
  }
  return found;
}

export function getCatalogVariant(assetDef: CatalogAsset, variantId?: string): AssetVariant {
  if (!variantId) return assetDef.variants[0];
  const found = assetDef.variants.find((v) => v.id === variantId);
  if (!found) {
    throw new Error(`Unknown variant "${variantId}" for asset "${assetDef.id}"`);
  }
  return found;
}

const gltfLoader = new GLTFLoader();
const glbPromiseCache = new Map<string, Promise<THREE.Object3D | null>>();

export function loadCatalogGlb(modelPath: string): Promise<THREE.Object3D | null> {
  const url = asset(modelPath);
  let pending = glbPromiseCache.get(url);
  if (!pending) {
    pending = gltfLoader
      .loadAsync(url)
      .then((gltf) => {
        gltf.scene.updateMatrixWorld(true);
        return gltf.scene;
      })
      .catch(() => null);
    glbPromiseCache.set(url, pending);
  }
  return pending;
}

/**
 * Clone a loaded GLTF scene while sharing underlying BufferGeometries and cloning only
 * materials that receive per-variant overrides (preserving variant isolation).
 */
export function instantiateGlb(
  source: THREE.Object3D,
  materialOverrides?: Record<string, string>,
): THREE.Group {
  const group = new THREE.Group();
  const clonedMats = new Map<THREE.Material, THREE.Material>();

  const cloneNode = (src: THREE.Object3D): THREE.Object3D => {
    const mesh = src as THREE.Mesh;
    if (mesh.isMesh) {
      const overrideMat = (mat: THREE.Material): THREE.Material => {
        if (!materialOverrides || !(mat.name in materialOverrides)) return mat;
        let out = clonedMats.get(mat);
        if (!out) {
          out = mat.clone();
          if ((out as THREE.MeshStandardMaterial).color) {
            (out as THREE.MeshStandardMaterial).color.set(materialOverrides[mat.name]);
          }
          clonedMats.set(mat, out);
        }
        return out;
      };
      const mat = Array.isArray(mesh.material)
        ? mesh.material.map(overrideMat)
        : overrideMat(mesh.material);
      const copy = new THREE.Mesh(mesh.geometry, mat);
      copy.name = mesh.name;
      copy.position.copy(mesh.position);
      copy.quaternion.copy(mesh.quaternion);
      copy.scale.copy(mesh.scale);
      copy.castShadow = true;
      copy.receiveShadow = true;
      return copy;
    }
    const copy = new THREE.Group();
    copy.name = src.name;
    copy.position.copy(src.position);
    copy.quaternion.copy(src.quaternion);
    copy.scale.copy(src.scale);
    for (const child of src.children) copy.add(cloneNode(child));
    return copy;
  };

  for (const child of source.children) group.add(cloneNode(child));
  return group;
}

/** Lightweight phone / stand-in representation for an asset or variant. */
export function buildMobileFallback(assetDef: CatalogAsset, variant: AssetVariant): THREE.Group {
  const g = new THREE.Group();
  g.name = `fallback:${assetDef.id}:${variant.id}`;

  if (assetDef.mapKind && ["bougainvillea", "bird_of_paradise", "palm", "yucca", "hedge", "hibiscus_hedge", "banana", "fan_palm", "cycad", "cactus", "tree", "feathery_tree", "pollarded_tree", "gnarled_pollard", "umbrella_pine", "norfolk_pine", "eucalyptus"].includes(assetDef.mapKind)) {
    const kind = (variant.id === "hibiscus" ? "hibiscus_hedge" : assetDef.mapKind) as SpriteKind;
    g.add(plantCardPreview(kind));
    return g;
  }

  if (assetDef.id === "parked-car") {
    const style: CarStyle = variant.id.startsWith("suv")
      ? "suv"
      : variant.id.startsWith("sedan")
        ? "sedan"
        : "hatchback";
    const color = variant.materialOverrides?.["car-paint"] ?? "#6e7276";
    return carParkCar({ style, color, modelUrl: "" });
  }

  if (assetDef.id === "parasol") {
    const steel = new THREE.MeshStandardMaterial({ color: "#c9d1d6", roughness: 0.4, metalness: 0.6 });
    if (variant.id === "furled") {
      const wrap = new THREE.MeshStandardMaterial({ color: "#f2efe7", roughness: 0.85 });
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.2, 6), steel);
      pole.position.y = 1.1;
      const sleeve = new THREE.Mesh(new THREE.ConeGeometry(0.16, 1.5, 8), wrap);
      sleeve.position.y = 1.5;
      sleeve.rotation.x = Math.PI;
      g.add(pole, sleeve);
    } else {
      const color = variant.id === "beach-thatch" ? "#807365" : (variant.materialOverrides?.canopy ?? "#efe6d2");
      const canopy = new THREE.MeshStandardMaterial({ color, roughness: 0.9 });
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.3, 6), steel);
      pole.position.y = 1.15;
      const cone = new THREE.Mesh(new THREE.ConeGeometry(1.45, 0.5, 8), canopy);
      cone.position.y = 2.4;
      cone.castShadow = true;
      g.add(pole, cone);
    }
    return g;
  }

  if (assetDef.id === "sun-lounger") {
    const fabricColor = variant.id === "beach-timber"
      ? "#dec7a4"
      : (variant.materialOverrides?.sling ?? "#2d5694");
    const mat = new THREE.MeshStandardMaterial({ color: fabricColor, roughness: 0.8 });
    const frameMat = new THREE.MeshStandardMaterial({
      color: variant.id === "beach-timber" ? "#543420" : "#e8e6e1",
      roughness: 0.5,
    });
    const bed = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.08, 1.3), mat);
    bed.position.set(0, 0.32, 0.28);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.08, 0.72), mat);
    back.position.set(0, 0.56, -0.64);
    back.rotation.x = 0.75;
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.28, 1.45), frameMat);
    base.position.set(0, 0.14, 0.05);
    g.add(base, bed, back);
    return g;
  }

  if (assetDef.id === "terracotta-pot") {
    const pot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.22, 0.5, 10),
      new THREE.MeshStandardMaterial({ color: "#a65c3e", roughness: 0.9 }),
    );
    pot.position.y = 0.25;
    pot.castShadow = true;
    g.add(pot);
    if (variant.id !== "empty-pot") {
      const card = plantCardPreview(variant.id === "banded-strelitzia" ? "bird_of_paradise" : "oleander");
      card.scale.setScalar(variant.id === "banded-strelitzia" ? 0.28 : 0.55);
      card.position.y = 0.45;
      g.add(card);
    }
    return g;
  }

  if (assetDef.id === "street-lamp") {
    if (variant.id === "lane-lantern") {
      const simple = new THREE.Group();
      const post = new THREE.Mesh(
        new THREE.CylinderGeometry(0.035, 0.055, 3.0, 6),
        new THREE.MeshStandardMaterial({ color: "#27473a", roughness: 0.6 }),
      );
      post.position.y = 1.5;
      const head = new THREE.Mesh(
        new THREE.CylinderGeometry(0.16, 0.10, 0.42, 4),
        new THREE.MeshStandardMaterial({ color: "#efe8cf", roughness: 0.4 }),
      );
      head.position.y = 3.2;
      simple.add(post, head);
      return simple;
    }
    const white = new THREE.MeshStandardMaterial({ color: "#f3f1eb", roughness: 0.6 });
    const dark = new THREE.MeshStandardMaterial({ color: "#202b3a", roughness: 0.5 });
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 4.0, 8), white);
    shaft.position.y = 2.0;
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.05, 0.65), dark);
    head.position.set(0, 4.0, 0.20);
    g.add(shaft, head);
    return g;
  }

  // Generic bounding-volume stand-in for facade / pool / lawn kit pieces
  const dims = variant.dimensions ?? assetDef.dimensions;
  const box = new THREE.Mesh(
    new THREE.BoxGeometry(dims.width, dims.height, dims.depth),
    new THREE.MeshStandardMaterial({ color: "#cfc9bc", roughness: 0.85, wireframe: false }),
  );
  box.position.y = dims.height / 2;
  box.castShadow = true;
  g.add(box);
  return g;
}

export async function buildCatalogAsset(
  assetId: string,
  variantId?: string,
  options: { mobileFallback?: boolean } = {},
): Promise<{ object: THREE.Group; assetDef: CatalogAsset; variant: AssetVariant }> {
  const assetDef = getCatalogAsset(assetId);
  const variant = getCatalogVariant(assetDef, variantId);

  if (options.mobileFallback) {
    return { object: buildMobileFallback(assetDef, variant), assetDef, variant };
  }

  const builder = variant.builder ?? assetDef.builder;
  if (builder === "lantern-post") {
    return { object: lanternPost({ height: 3.5 }), assetDef, variant };
  }
  if (builder === "candelabra-cactus") {
    const p = variant.params ?? {};
    const mesh = candelabraCactus({
      height: p.height ?? 4.6,
      spread: p.spread ?? 3.2,
      seed: p.seed ?? 2183,
      trunkRadius: p.trunkRadius,
      stemScale: p.stemScale,
    });
    const g = new THREE.Group();
    g.add(mesh);
    return { object: g, assetDef, variant };
  }

  const modelPath = variant.modelPath ?? assetDef.modelPath;
  if (!modelPath) {
    return { object: buildMobileFallback(assetDef, variant), assetDef, variant };
  }

  const loaded = await loadCatalogGlb(modelPath);
  if (!loaded) {
    return { object: buildMobileFallback(assetDef, variant), assetDef, variant };
  }
  return {
    object: instantiateGlb(loaded, variant.materialOverrides),
    assetDef,
    variant,
  };
}
