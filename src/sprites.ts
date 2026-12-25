import { asset } from "./asset";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

/**
 * Painted sprites for plants. Each kind is a small picture drawn once onto a
 * canvas, then stood up in the world as two crossed flat cards.
 *
 * Palms, hedges, bougainvillea and Strelitzia use an original photo-referenced
 * atlas; the procedural painters remain immediate fallbacks and fill other kinds.
 * On larger screens the palms, Strelitzia, yucca, hedges and trees are then replaced
 * by 3D plants built in Blender (MODELS below); trees far beyond the resort use the
 * lighter `-far` models (FAR_MODELS).
 */
export type SpriteKind =
  | "tree"
  | "feathery_tree"
  | "pollarded_tree"
  | "gnarled_pollard"
  | "magnolia"
  | "pine"
  | "umbrella_pine"
  | "norfolk_pine"
  | "eucalyptus"
  | "palm"
  | "bird_of_paradise"
  | "banana"
  | "fan_palm"
  | "cycad"
  | "yucca"
  | "hedge"
  | "hibiscus_hedge"
  | "bougainvillea"
  | "oleander"
  | "cactus"
  | "grass";

/** Width and height in metres, and whether the sprite throws a shadow. */
export const SPRITE_SIZE: Record<SpriteKind, { w: number; h: number; shadow: boolean }> = {
  tree: { w: 5.2, h: 6.2, shadow: true },
  feathery_tree: { w: 5.6, h: 5.4, shadow: true },
  pollarded_tree: { w: 2.6, h: 4.2, shadow: true },
  gnarled_pollard: { w: 1.8, h: 3.5, shadow: true },
  magnolia: { w: 2.4, h: 3.2, shadow: true },
  pine: { w: 6, h: 16, shadow: false },
  umbrella_pine: { w: 10, h: 12, shadow: true },
  norfolk_pine: { w: 7, h: 26, shadow: true },
  eucalyptus: { w: 9, h: 20, shadow: true },
  palm: { w: 5, h: 10, shadow: false },
  bird_of_paradise: { w: 3.4, h: 4.6, shadow: true },
  banana: { w: 4.4, h: 6.0, shadow: true },
  fan_palm: { w: 3.0, h: 4.2, shadow: true },
  cycad: { w: 2.2, h: 1.6, shadow: true },
  yucca: { w: 4.2, h: 4.8, shadow: true },
  hedge: { w: 1.7, h: 1.3, shadow: false },
  hibiscus_hedge: { w: 1.7, h: 1.3, shadow: false },
  bougainvillea: { w: 2.6, h: 2.6, shadow: false },
  oleander: { w: 1.6, h: 1.5, shadow: false },
  cactus: { w: 3.2, h: 4.6, shadow: true },
  grass: { w: 0.55, h: 0.34, shadow: false },
};

/** `clearance`: the radius the route-clearance guard checks, when it is the trunk rather than the whole sprite (a canopy that overhangs a route). */
/** `yaw`: radians about the vertical, for a plant built to face one way (the banana's photographed side); others turn at random. */
/** `lean`: metres the plant leans east and south for each metre it rises, about its foot. */
export type SpritePlacement = { x: number; y?: number; z: number; scale?: number; clearance?: number; yaw?: number; lean?: [number, number] };

/** How a set is drawn: `far` uses the lighter distant models, unshadowed and hazed instead of fogged. */
export type SpriteOptions = { far?: boolean };

/** Stand a set of sprites of one kind in the scene. */
export function addSprites(scene: THREE.Scene, kind: SpriteKind, places: SpritePlacement[], options: SpriteOptions = {}): void {
  if(scene.userData.layoutOnly)return;
  const guard=scene.userData.decorationClearance as ((x:number,z:number,radius:number)=>boolean)|undefined;
  if(guard)places=places.filter(p=>guard(p.x,p.z,p.clearance??SPRITE_SIZE[kind].w*(p.scale??1)/2));
  if (!places.length) return;
  const { w, h } = SPRITE_SIZE[kind], far = !!options.far && !!FAR_MODELS[kind], shadow = SPRITE_SIZE[kind].shadow && !options.far;
  const card = new THREE.PlaneGeometry(w, h).translate(0, h / 2, 0);
  const geometry = mergeGeometries([card, card.clone().rotateY(Math.PI / 2)])!;
  const material = new THREE.MeshStandardMaterial({ map: paint(kind), alphaTest: 0.4, side: THREE.DoubleSide, roughness:0.9 });
  if(kind==="palm") {
    // Discard isolated red matte fringe from the generated alpha atlas.
    material.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace("#include <map_fragment>","#include <map_fragment>\nif(diffuseColor.r>.7 && diffuseColor.g<.3 && diffuseColor.b<.3) discard;");};
    material.customProgramCacheKey=()=>"palm-alpha-fringe-v1";
  }
  if(kind in ATLAS_CELLS) atlasFor(kind).then(texture=>{if(texture){material.map=texture;material.needsUpdate=true;}});
  const mesh = new THREE.InstancedMesh(geometry, material, places.length);
  const m = new THREE.Matrix4();
  const foot = new THREE.Matrix4(), shear = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const up = new THREE.Vector3(0, 1, 0);
  places.forEach((p, i) => {
    const s = p.scale ?? 1;
    q.setFromAxisAngle(up, p.yaw ?? rand(p.x * 3.3, p.z * 1.9) * Math.PI);
    m.compose(new THREE.Vector3(p.x, p.y ?? 0, p.z), q, new THREE.Vector3(s, s, s));
    if (p.lean) m.premultiply(foot.makeTranslation(-p.x, -(p.y ?? 0), -p.z)).premultiply(shear.set(1, p.lean[0], 0, 0, 0, 1, 0, 0, 0, p.lean[1], 1, 0, 0, 0, 0, 1)).premultiply(foot.makeTranslation(p.x, p.y ?? 0, p.z));
    mesh.setMatrixAt(i, m);
  });
  mesh.userData.spriteKind=kind;mesh.userData.spriteWidth=w;
  mesh.castShadow = shadow;
  scene.add(mesh);
  // Where a 3D plant exists it replaces the cards once loaded, at the same places and sizes.
  // Small screens keep the cards, as they keep the flat shutters instead of the facade kit.
  if (MODELS[kind] && (ALWAYS_MODEL.has(kind) || !matchMedia("(max-width:700px), (max-height:500px)").matches)) void plantModel(kind, far).then((model) => {
    if (!model || !mesh.parent) return;
    const parent = mesh.parent, matrix = new THREE.Matrix4();
    model.traverse((o) => {
      const source = o as THREE.Mesh;
      if (!source.isMesh) return;
      const part = new THREE.InstancedMesh(source.geometry, far ? hazed(source.material as THREE.MeshStandardMaterial) : source.material, mesh.count);
      for (let i = 0; i < mesh.count; i++) { mesh.getMatrixAt(i, matrix); part.setMatrixAt(i, matrix.clone().multiply(source.matrixWorld)); }
      part.computeBoundingSphere();
      part.userData.spriteKind = kind; part.userData.spriteWidth = w;
      part.castShadow = shadow; part.receiveShadow = true;
      part.name = `plant:${kind}`;
      parent.add(part);
    });
    parent.remove(mesh);
  });
}

/**
 * 3D plants and trees built in Blender (scripts/build_plants.py, scripts/build_trees.py), each the
 * size of the card it replaces, under public/models/.
 */
const MODELS: Partial<Record<SpriteKind, string>> = {
  bird_of_paradise: "plants/strelitzia", palm: "plants/palm", banana: "plants/banana", fan_palm: "plants/fan-palm-clump", cycad: "plants/cycad", yucca: "plants/yucca", hedge: "plants/hedge", hibiscus_hedge: "plants/hibiscus-hedge", bougainvillea: "plants/bougainvillea",
  tree: "trees/broadleaf", feathery_tree: "trees/spreading-tree", pollarded_tree: "trees/pollarded-tree", gnarled_pollard: "trees/gnarled-pollard",
  umbrella_pine: "trees/umbrella-pine", norfolk_pine: "trees/norfolk-pine", eucalyptus: "trees/eucalyptus",
};
/** Single photographed plants whose 3D model also loads on small screens, where the others keep their cards:
 * the banana's card is only a borrowed Strelitzia picture, without the photographed bunch. */
const ALWAYS_MODEL = new Set<SpriteKind>(["banana", "gnarled_pollard"]);
/** Lighter versions for trees far beyond the resort: a few lumpy clumps, no leaf cards. */
const FAR_MODELS: Partial<Record<SpriteKind, string>> = {
  palm: "trees/palm-far", tree: "trees/broadleaf-far", umbrella_pine: "trees/umbrella-pine-far",
  norfolk_pine: "trees/norfolk-pine-far", eucalyptus: "trees/eucalyptus-far",
};
const models = new Map<string, Promise<THREE.Object3D | null>>();
function plantModel(kind: SpriteKind, far = false): Promise<THREE.Object3D | null> {
  const name = (far && FAR_MODELS[kind]) || MODELS[kind]!;
  let model = models.get(name);
  if (!model) {
    model = new GLTFLoader().loadAsync(asset(`/models/${name}.glb`)).then((gltf) => { gltf.scene.updateMatrixWorld(true); return gltf.scene; }, () => null);
    models.set(name, model);
  }
  return model;
}

/** Distant trees keep their colour against the haze instead of fading into the fog: a little paler, unfogged. */
const hazedMaterials = new Map<THREE.Material, THREE.Material>();
function hazed(material: THREE.MeshStandardMaterial): THREE.Material {
  let out = hazedMaterials.get(material);
  if (!out) {
    const m = material.clone();
    m.fog = false;
    m.color.lerp(new THREE.Color("#a9b8b8"), 0.18);
    hazedMaterials.set(material, (out = m));
  }
  return out;
}

function rand(x: number, z: number): number {
  const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

/** One small shared atlas request; fallbacks remain visible until it arrives. */
const ATLAS_CELLS:Partial<Record<SpriteKind,[number,number,number,number]>>={
  palm:[0,.5,.5,.5],hedge:[.5,.5,.5,.3],bougainvillea:[0,0,.5,.5],bird_of_paradise:[.5,0,.5,.5],
};
let atlas:Promise<THREE.Texture|null>|undefined;
const atlasTextures=new Map<SpriteKind,THREE.Texture>();
async function atlasFor(kind:SpriteKind):Promise<THREE.Texture|null> {
  const existing=atlasTextures.get(kind);if(existing)return existing;
  atlas??=new THREE.TextureLoader().loadAsync(asset("/art/villacana-vegetation.png")).catch(()=>null);
  const source=await atlas,cell=ATLAS_CELLS[kind];if(!source||!cell)return null;
  const texture=source.clone();texture.colorSpace=THREE.SRGBColorSpace;texture.offset.set(cell[0],cell[1]);texture.repeat.set(cell[2],cell[3]);texture.anisotropy=4;texture.needsUpdate=true;atlasTextures.set(kind,texture);return texture;
}

const cache = new Map<SpriteKind, THREE.CanvasTexture>();

function paint(kind: SpriteKind): THREE.CanvasTexture {
  const cached = cache.get(kind);
  if (cached) return cached;
  const { w, h } = SPRITE_SIZE[kind];
  const c = document.createElement("canvas");
  const px = 256 / Math.max(w, h);
  c.width = Math.max(32, Math.round(w * px));
  c.height = Math.max(32, Math.round(h * px));
  const g = c.getContext("2d")!;
  // Painters work in a unit box: x across 0..1, y up 0..1 from the ground.
  g.translate(0, c.height);
  g.scale(c.width, -c.height);
  PAINTERS[kind](new Brush(g, kind.length * 7.3, c.width / c.height));
  const texture = new THREE.CanvasTexture(c);
  texture.colorSpace = THREE.SRGBColorSpace;
  cache.set(kind, texture);
  return texture;
}

/** Single crossed-card preview for the asset gallery's phone-fallback view. */
export function plantCardPreview(kind: SpriteKind): THREE.Group {
  const { w, h, shadow } = SPRITE_SIZE[kind];
  const card = new THREE.PlaneGeometry(w, h).translate(0, h / 2, 0);
  const geometry = mergeGeometries([card, card.clone().rotateY(Math.PI / 2)])!;
  const material = new THREE.MeshStandardMaterial({ map: paint(kind), alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.9 });
  if (kind in ATLAS_CELLS) void atlasFor(kind).then((texture) => { if (texture) { material.map = texture; material.needsUpdate = true; } });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.castShadow = shadow;
  const g = new THREE.Group();
  g.add(mesh);
  return g;
}

/** A few painterly strokes with a repeatable random wobble. */
class Brush {
  private seed: number;

  constructor(
    readonly g: CanvasRenderingContext2D,
    seed: number,
    /** Width over height of the picture, to keep blobs round. */
    readonly aspect: number,
  ) {
    this.seed = seed;
  }

  next(): number {
    this.seed += 1;
    return rand(this.seed, this.seed * 0.37);
  }

  /** A clump of leaves: dark underneath, lighter towards the top, as if lit from above. */
  foliage(cx: number, cy: number, rx: number, ry: number, dark: string, mid: string, light: string, dabs = 60): void {
    const g = this.g;
    for (const [colour, lift, share] of [[dark, -0.12, 1], [mid, 0.04, 0.8], [light, 0.2, 0.45]] as const) {
      g.fillStyle = colour;
      for (let i = 0; i < dabs * share * 6; i++) {
        const a = this.next() * Math.PI * 2;
        const d = Math.sqrt(this.next()) * (share === 1 ? 1 : 0.82);
        const r = (0.045 + this.next() * 0.075) * (share === 1 ? 1 : 0.8);
        g.beginPath();
        g.ellipse(cx + Math.cos(a) * d * rx, cy + Math.sin(a) * d * ry + lift * ry, r * rx, r * rx * this.aspect * 0.55, this.next()*Math.PI, 0, Math.PI * 2);
        g.fill();
      }
    }
  }

  /** A trunk or stem from one point to another, tapering. */
  stem(x0: number, y0: number, x1: number, y1: number, width: number, colour: string): void {
    const g = this.g;
    g.strokeStyle = colour;
    g.lineCap = "round";
    g.lineWidth = width;
    g.beginPath();
    g.moveTo(x0, y0);
    g.quadraticCurveTo((x0 + x1) / 2 + (this.next() - 0.5) * 0.08, (y0 + y1) / 2, x1, y1);
    g.stroke();
  }

  /** A long leaf from a base point, at an angle from straight up. */
  leaf(x: number, y: number, angle: number, length: number, width: number, colour: string): void {
    const g = this.g;
    g.save();
    g.translate(x, y);
    g.scale(1, this.aspect);
    g.rotate(-angle);
    g.fillStyle = colour;
    g.beginPath();
    g.ellipse(0, length / 2, width / 2, length / 2, 0, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  dots(cx: number, cy: number, rx: number, ry: number, count: number, size: number, colours: string[]): void {
    const g = this.g;
    for (let i = 0; i < count; i++) {
      const a = this.next() * Math.PI * 2;
      const d = Math.sqrt(this.next());
      g.fillStyle = colours[Math.floor(this.next() * colours.length)];
      g.beginPath();
      g.ellipse(cx + Math.cos(a) * d * rx, cy + Math.sin(a) * d * ry, size, size * this.aspect, 0, 0, Math.PI * 2);
      g.fill();
    }
  }
}

const TRUNK = "#6b4a33";

const PAINTERS: Record<SpriteKind, (b: Brush) => void> = {
  tree(b) {
    b.stem(0.5, 0, 0.5, 0.5, 0.06, TRUNK);
    b.stem(0.5, 0.4, 0.36, 0.6, 0.035, TRUNK);
    b.stem(0.5, 0.42, 0.64, 0.62, 0.035, TRUNK);
    b.foliage(0.5, 0.68, 0.4, 0.26, "#2c5f37", "#3f7d45", "#63a05a", 90);
  },
  feathery_tree(b) {
    b.stem(0.48, 0, 0.5, 0.55, 0.045, "#7a5a40");
    b.stem(0.5, 0.45, 0.3, 0.68, 0.025, "#7a5a40");
    b.stem(0.5, 0.45, 0.72, 0.7, 0.025, "#7a5a40");
    b.foliage(0.5, 0.74, 0.44, 0.2, "#4d7d3a", "#7aa648", "#b3c95e", 110);
  },
  pollarded_tree(b) {
    b.stem(0.5, 0, 0.48, 0.62, 0.12, "#5a4636");
    b.stem(0.48, 0.55, 0.3, 0.74, 0.08, "#5a4636");
    b.stem(0.48, 0.55, 0.68, 0.76, 0.08, "#5a4636");
    for (const [x, y] of [[0.28, 0.8], [0.5, 0.72], [0.7, 0.82]]) b.foliage(x, y, 0.16, 0.1, "#3c6b3a", "#5c8f47", "#86b35a", 26);
  },
  gnarled_pollard(b) {
    b.stem(0.5, 0, 0.52, 0.52, 0.14, "#54463a");
    b.stem(0.52, 0.48, 0.24, 0.86, 0.09, "#54463a");
    b.stem(0.52, 0.48, 0.78, 0.92, 0.09, "#54463a");
    for (const [x, y] of [[0.24, 0.88], [0.78, 0.94]]) b.foliage(x, y, 0.08, 0.05, "#4a6136", "#5c7344", "#7a9458", 8);
  },
  magnolia(b) {
    // Dense glossy shrub with rusty leaf backs, as in the Elena beds (IMG_2364, IMG_2365).
    b.stem(0.5, 0, 0.47, 0.35, 0.05, "#4f3a2a");
    b.stem(0.47, 0.25, 0.32, 0.45, 0.03, "#4f3a2a");
    b.stem(0.47, 0.25, 0.66, 0.48, 0.03, "#4f3a2a");
    b.foliage(0.5, 0.58, 0.46, 0.4, "#1d3a24", "#2c5531", "#4d7b45", 95);
    b.dots(0.5, 0.6, 0.4, 0.34, 26, 0.03, ["#8a5a2b", "#a0703a", "#6f4a26"]);
  },
  umbrella_pine(b) {
    b.stem(0.5, 0, 0.52, 0.6, 0.035, "#6a5444");
    b.stem(0.52, 0.55, 0.3, 0.8, 0.02, "#6a5444");
    b.stem(0.52, 0.55, 0.74, 0.8, 0.02, "#6a5444");
    b.foliage(0.5, 0.86, 0.48, 0.11, "#2c4424", "#3e5631", "#5a6f3e", 110);
  },
  norfolk_pine(b) {
    b.stem(0.5, 0, 0.5, 1, 0.02, "#5c4a3b");
    for (let i = 0; i < 18; i++) {
      const y = 0.18 + i * 0.045, half = 0.42 * (1 - i / 19) + 0.04;
      b.foliage(0.5, y, half, 0.012, "#24391f", "#34502f", "#4d6a3c", 14);
    }
  },
  eucalyptus(b) {
    b.stem(0.5, 0, 0.5, 0.5, 0.03, "#b5a891");
    b.foliage(0.5, 0.66, 0.3, 0.3, "#3f4f35", "#5f7150", "#7f8f6a", 140);
  },
  pine(b) {
    b.stem(0.5, 0, 0.5, 0.9, 0.05, "#4a382c");
    for (let i = 0; i < 9; i++) {
      const y = 0.3 + i * 0.075;
      const half = 0.42 * (1 - i / 11);
      b.foliage(0.5, y, half, 0.06, "#16321f", "#234a2c", "#2f5f37", 34);
    }
  },
  palm(b) {
    b.stem(0.5, 0, 0.52, 0.78, 0.05, "#7b6248");
    for (let i = 0; i < 11; i++) {
      const a = -1.5 + (i / 10) * 3;
      b.leaf(0.52, 0.76, a, 0.44, 0.07, i % 2 ? "#3f7d45" : "#2f6b3a");
    }
  },
  bird_of_paradise(b) {
    for (let i = 0; i < 7; i++) {
      const a = -0.75 + (i / 6) * 1.5 + (b.next() - 0.5) * 0.15;
      const top = 0.42 + b.next() * 0.18;
      const x = 0.5 + Math.sin(a) * top * 0.5;
      const y = Math.cos(a) * top;
      b.stem(0.5, 0, x, y, 0.035, "#5d7d3a");
      b.leaf(x, y - 0.03, a * 1.15, 0.42, 0.2, i % 2 ? "#3c8a48" : "#2f7340");
      b.leaf(x, y - 0.02, a * 1.15, 0.36, 0.07, "#62a85a");
    }
  },
  // Card fallbacks for small screens: the nearest existing picture (the 3D models are in MODELS).
  banana(b) { PAINTERS.bird_of_paradise(b); },
  fan_palm(b) { PAINTERS.palm(b); },
  cycad(b) { PAINTERS.yucca(b); },
  yucca(b) {
    b.stem(0.5, 0, 0.46, 0.4, 0.07, "#6b5540");
    b.stem(0.46, 0.35, 0.28, 0.6, 0.05, "#6b5540");
    b.stem(0.46, 0.35, 0.7, 0.64, 0.05, "#6b5540");
    for (const [x, y] of [[0.26, 0.62], [0.47, 0.5], [0.72, 0.66]]) {
      for (let i = 0; i < 26; i++) {
        const a = -2.2 + b.next() * 4.4;
        b.leaf(x, y, a, 0.24 + b.next() * 0.1, 0.025, i % 3 ? "#3f6f3d" : "#6b9a4f");
      }
    }
  },
  hedge(b) {
    b.foliage(0.5, 0.42, 0.44, 0.36, "#234f2c", "#2f6b3a", "#4f8f4a", 80);
  },
  hibiscus_hedge(b) {
    b.foliage(0.5, 0.42, 0.44, 0.36, "#27562f", "#357a3d", "#5a9a4c", 80);
    b.dots(0.5, 0.48, 0.36, 0.28, 9, 0.035, ["#e8508c", "#d83a3a", "#f08fb4"]);
  },
  bougainvillea(b) {
    b.foliage(0.5, 0.45, 0.42, 0.4, "#2f5f37", "#3f7d45", "#5c9a4f", 40);
    b.dots(0.5, 0.5, 0.42, 0.4, 150, 0.04, ["#c81f7a", "#e23c93", "#a8186a", "#ee6cb0"]);
  },
  oleander(b) {
    // Upright stems, each a spray of narrow pointed leaves.
    for (let i = 0; i < 9; i++) {
      const x = 0.15 + b.next() * 0.7;
      const top = 0.55 + b.next() * 0.35;
      b.stem(x, 0, x + (b.next() - 0.5) * 0.1, top, 0.02, "#6f8a45");
      for (let k = 0; k < 14; k++) {
        const y = top * (0.25 + b.next() * 0.75);
        b.leaf(x, y, (b.next() - 0.5) * 2.4, 0.2, 0.03, k % 3 ? "#4f8a4a" : "#7fae5c");
      }
    }
  },
  cactus(b) {
    // Many upright arms rising from one base.
    for (let i = 0; i < 11; i++) {
      const x = 0.5 + (i - 5) * 0.075;
      const top = 0.95 - Math.abs(i - 5) * 0.07 - b.next() * 0.08;
      b.stem(0.5 + (i - 5) * 0.03, 0.05, x, top, 0.075, i % 2 ? "#5d8f5a" : "#4a7a4c");
    }
  },
  grass(b) {
    for (let i = 0; i < 9; i++) {
      const x = 0.15 + b.next() * 0.7;
      const lean = (b.next() - 0.5) * 0.5;
      b.stem(x, 0, x + lean, 0.55 + b.next() * 0.4, 0.07, i % 3 ? "#5c9a4f" : "#86b85a");
    }
  },
};
