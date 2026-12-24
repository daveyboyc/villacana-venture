import * as THREE from "three";

/**
 * Leaves for the model's own trees and hedges, in Afterlight only. The plant models are smooth clumps with
 * a scatter of leaf cards; the pilot (scene/foliage.ts, 3882769) covers its shapes in small folded leaves.
 * This grows those on the clumps of the plants nearest the view. Every plant keeps the place, size and
 * colour the model gives it: nothing is planted or moved, and nothing here is part of the model.
 */
type Crop = { size: number; perMetre: number; reach: number; most: number };
/** Tall pines and eucalyptus are left out: their crowns are mostly loose cards already, and thin out without them.
 * By plant material: leaf length (m), leaves per square metre, how far away they are worth drawing, how many plants. */
const CROPS: [RegExp, Crop][] = [
  [/^hedge/, { size: 0.075, perMetre: 420, reach: 32, most: 60 }],
  [/^(pollard|sprout)/, { size: 0.13, perMetre: 170, reach: 45, most: 12 }],
  [/^(broadleaf|feathery)/, { size: 0.17, perMetre: 135, reach: 65, most: 12 }],
];
const BARE = /bark|trunk|stem|dark-wood|hibiscus|bract/;

type Patch = { leaves: THREE.InstancedMesh; plants: THREE.InstancedMesh; centre: THREE.Vector3; crop: Crop };
const random = (seed: number) => () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

/** Leaves over the surface of one clump geometry, in its own frame, each tilted off the surface it grows from. */
function grow(source: THREE.BufferGeometry, colours: THREE.Color[], crop: Crop, scale: number): THREE.BufferGeometry | null {
  const at = source.attributes.position, up = source.attributes.normal, index = source.index;
  if (!up) return null;
  const count = (index ? index.count : at.count) / 3, pick = (t: number, k: number) => (index ? index.getX(t * 3 + k) : t * 3 + k);
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), n = new THREE.Vector3(), areas: number[] = [];
  let total = 0;
  // The models' loose cards are a triangle or two on their own; the leaves belong on the clumps. Join the
  // faces that touch (by position: corners are not always the same vertex) and count each piece's faces.
  const ids = new Map<string, number>(), root: number[] = [], vertex = new Uint32Array(at.count);
  for (let i = 0; i < at.count; i++) {
    const place = `${Math.round(at.getX(i) * 500)},${Math.round(at.getY(i) * 500)},${Math.round(at.getZ(i) * 500)}`;
    if (!ids.has(place)) { ids.set(place, root.length); root.push(root.length); }
    vertex[i] = ids.get(place)!;
  }
  const find = (i: number) => { while (root[i] !== i) i = root[i] = root[root[i]]; return i; };
  for (let t = 0; t < count; t++) for (let k = 1; k < 3; k++) root[find(vertex[pick(t, k)])] = find(vertex[pick(t, 0)]);
  const faceCount = new Map<number, number>();
  for (let t = 0; t < count; t++) { const piece = find(vertex[pick(t, 0)]); faceCount.set(piece, (faceCount.get(piece) ?? 0) + 1); }
  const card = new Float32Array(at.count);
  for (let t = 0; t < count; t++) {
    const i = [pick(t, 0), pick(t, 1), pick(t, 2)];
    a.fromBufferAttribute(at, i[0]); b.fromBufferAttribute(at, i[1]); c.fromBufferAttribute(at, i[2]);
    const clump = faceCount.get(find(vertex[i[0]]))! > 12;
    // Marks the loose cards, so that near the camera the small leaves are seen in their place (finish-materials.ts).
    if (!clump) for (const v of i) card[v] = crop.reach * 0.8;
    total += clump ? b.clone().sub(a).cross(c.clone().sub(a)).length() / 2 : 0;
    areas.push(total);
  }
  const wanted = Math.min(18000, Math.round(total * scale * scale * crop.perMetre));
  source.setAttribute("aCard", new THREE.BufferAttribute(card, 1));
  if (wanted < 20) return null;
  const next = random(wanted), position: number[] = [], normal: number[] = [], tint: number[] = [], uv: number[] = [], faces: number[] = [];
  const base = new THREE.Vector3(), along = new THREE.Vector3(), side = new THREE.Vector3(), p = new THREE.Vector3(), leaf = new THREE.Color();
  for (let i = 0; i < wanted; i++) {
    const target = next() * total;
    let lo = 0, hi = areas.length - 1;
    while (lo < hi) { const m = (lo + hi) >> 1; if (areas[m] < target) lo = m + 1; else hi = m; }
    let u = next(), v = next(); if (u + v > 1) { u = 1 - u; v = 1 - v; }
    const w = 1 - u - v, k = [pick(lo, 0), pick(lo, 1), pick(lo, 2)];
    base.set(0, 0, 0); n.set(0, 0, 0);
    for (const [j, f] of [[k[0], w], [k[1], u], [k[2], v]] as const) { base.addScaledVector(a.fromBufferAttribute(at, j), f); n.addScaledVector(b.fromBufferAttribute(up, j), f); }
    n.normalize();
    // half out from the surface, half any way along it
    along.set(next() - 0.5, next() - 0.35, next() - 0.5).normalize().addScaledVector(n, 0.75).normalize();
    side.crossVectors(along, n); if (side.lengthSq() < 1e-4) side.set(1, 0, 0); side.normalize();
    const length = (crop.size / scale) * (0.7 + 0.6 * next()), width = length * 0.27, start = position.length / 3, shade = 0.72 + 0.62 * next();
    leaf.copy(colours[Math.floor(next() * colours.length)]).multiplyScalar(shade); leaf.r *= 0.85 + 0.5 * next();
    // root, two shoulders folded back a little, tip
    for (const [y, x] of [[0, 0], [0.45, 1], [0.45, -1], [1, 0]]) {
      p.copy(base).addScaledVector(along, y * length).addScaledVector(side, x * width).addScaledVector(n, -Math.abs(x) * width * 0.4);
      position.push(p.x, p.y, p.z);
      // rounded like the clump, so a crown reads as one mass, with a little of the leaf's own turn
      a.copy(n).addScaledVector(side, x * 0.35).addScaledVector(along, 0.25).normalize(); normal.push(a.x, a.y, a.z);
      const tip = 0.8 + 0.3 * y; tint.push(leaf.r * tip, leaf.g * tip, leaf.b * tip); uv.push(x * 0.5 + 0.5, y);
    }
    faces.push(start, start + 1, start + 2, start + 1, start + 3, start + 2);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(position, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(normal, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(tint, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(faces);
  return g;
}

export class GrownLeaves {
  readonly group = new THREE.Group();
  private patches: Patch[] = [];
  private seen = new WeakSet<THREE.Object3D>();
  private grown = new Map<THREE.BufferGeometry, THREE.BufferGeometry | null>();
  private material = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.68 });
  private last = new THREE.Vector3(Infinity, 0, 0);

  /** Small screens draw flat plant pictures, which have no clumps to grow on. */
  constructor(private phone: boolean) { this.group.name = "afterlight-leaves"; this.group.visible = false; }

  /** Finds plants that have loaded since the last look. */
  gather(scene: THREE.Object3D): void {
    if (this.phone) return;
    const found: THREE.InstancedMesh[] = [];
    scene.traverse((o) => { if ((o as THREE.InstancedMesh).isInstancedMesh && o.name.startsWith("plant:") && !this.seen.has(o)) found.push(o as THREE.InstancedMesh); });
    const cropOf = (plants: THREE.InstancedMesh) => { const { name } = plants.material as THREE.Material; return BARE.test(name) ? undefined : CROPS.find(([is]) => is.test(name))?.[1]; };
    for (const plants of found) {
      this.seen.add(plants);
      const crop = cropOf(plants);
      if (!crop) continue;
      // The greens of the whole plant, except the dark one that stands for shade inside a hedge.
      const greens = found.filter((o) => o.name === plants.name && cropOf(o)).map((o) => o.material as THREE.MeshStandardMaterial).filter((m) => !m.name.endsWith("-dark")).map((m) => m.color);
      const m = new THREE.Matrix4(); plants.getMatrixAt(0, m);
      if (!this.grown.has(plants.geometry)) this.grown.set(plants.geometry, grow(plants.geometry, greens, crop, m.getMaxScaleOnAxis()));
      const geometry = this.grown.get(plants.geometry);
      if (!geometry) continue;
      if (!plants.geometry.boundingSphere) plants.geometry.computeBoundingSphere();
      const leaves = new THREE.InstancedMesh(geometry, this.material, Math.min(crop.most, plants.count));
      leaves.count = 0; leaves.name = "afterlight-leaves"; leaves.castShadow = leaves.receiveShadow = true; leaves.frustumCulled = false;
      leaves.userData.afterlightLeaves = true; leaves.raycast = () => {};
      this.group.add(leaves);
      this.patches.push({ leaves, plants, centre: plants.geometry.boundingSphere!.center, crop });
      this.last.x = Infinity;
    }
  }

  /** Gives the leaves to the plants nearest the camera, when it has moved far enough to matter. */
  follow(camera: THREE.Camera): void {
    if (!this.patches.length || this.last.distanceToSquared(camera.position) < 4) return;
    this.last.copy(camera.position);
    const m = new THREE.Matrix4(), at = new THREE.Vector3();
    for (const { leaves, plants, centre, crop } of this.patches) {
      const near: [number, THREE.Matrix4][] = [];
      for (let i = 0; i < plants.count; i++) {
        plants.getMatrixAt(i, m); m.premultiply(plants.matrixWorld);
        const d = at.copy(centre).applyMatrix4(m).distanceTo(camera.position);
        if (d < crop.reach) near.push([d, m.clone()]);
      }
      near.sort((p, q) => p[0] - q[0]);
      leaves.count = Math.min(leaves.instanceMatrix.count, near.length);
      for (let i = 0; i < leaves.count; i++) leaves.setMatrixAt(i, near[i][1]);
      leaves.instanceMatrix.needsUpdate = true;
    }
  }
}
