import * as THREE from "three";

/**
 * Leafy plants built in the browser from numbers: a lumpy clipped hull (the shadowed inside) covered
 * in small leaf cards in three greens, as scripts/build_plants.py builds the north-pool hedges in Blender.
 * Seeded, so a plant is the same on every load. Local frame: x along, z across, y up, standing on y = 0.
 * They are original illustrative models of the photographed plant types, not scans.
 */

type Rng = () => number;
export function seeded(seed: number): Rng {
  let s = (seed * 2654435761) >>> 0 || 1;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}

export type LeafKind = "small" | "narrow" | "glossy" | "petal" | "star";
const LEAF_SHAPES: Record<LeafKind, [number, number][]> = {
  // Outline in a unit leaf (x along the leaf, y across), scaled by each leaf's size.
  small: [[-1, 0], [-0.4, 0.55], [0.4, 0.6], [1, 0], [0.4, -0.6], [-0.4, -0.55]],
  narrow: [[-1, 0], [-0.5, 0.18], [0.5, 0.16], [1, 0], [0.5, -0.16], [-0.5, -0.18]],
  glossy: [[-1, 0], [-0.5, 0.62], [0.35, 0.7], [1, 0], [0.35, -0.7], [-0.5, -0.62]],
  petal: [[-1, 0], [-0.3, 0.8], [0.6, 0.7], [1, 0], [0.6, -0.7], [-0.3, -0.8]],
  star: [[-1, 0], [-0.2, 0.25], [0, 1], [0.2, 0.25], [1, 0], [0.2, -0.25], [0, -1], [-0.2, -0.25]],
};
const leafGeometries = new Map<LeafKind, THREE.BufferGeometry>();
function leafGeometry(kind: LeafKind): THREE.BufferGeometry {
  let g = leafGeometries.get(kind);
  if (!g) {
    const shape = new THREE.Shape(LEAF_SHAPES[kind].map(([x, y]) => new THREE.Vector2(x * 0.5, y * 0.5)));
    // Leaf in the x-z plane facing +y, so `normal` can be mapped onto +y.
    g = new THREE.ShapeGeometry(shape).rotateX(-Math.PI / 2);
    leafGeometries.set(kind, g);
  }
  return g;
}

/** Collects leaves for one plant group and turns them into one InstancedMesh per leaf shape. */
export class Foliage {
  private leaves = new Map<LeafKind, { m: THREE.Matrix4; c: THREE.Color }[]>();
  private parts: THREE.Mesh[] = [];
  constructor(readonly rng: Rng) {}
  leaf(kind: LeafKind, at: THREE.Vector3, normal: THREE.Vector3, size: [number, number], colour: THREE.Color | string): void {
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal.clone().normalize());
    q.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), this.rng() * Math.PI * 2));
    const m = new THREE.Matrix4().compose(at, q, new THREE.Vector3(size[0], 1, size[1]));
    const list = this.leaves.get(kind) ?? [];
    list.push({ m, c: typeof colour === "string" ? new THREE.Color(colour) : colour });
    this.leaves.set(kind, list);
  }
  /** A leaf that points along `along` from its foot at `at`, for leaves that grow in a whorl. */
  leafAlong(kind: LeafKind, at: THREE.Vector3, along: THREE.Vector3, up: THREE.Vector3, size: [number, number], colour: THREE.Color): void {
    const x = along.clone().normalize(), z = new THREE.Vector3().crossVectors(x, up).normalize(), y = new THREE.Vector3().crossVectors(z, x);
    const m = new THREE.Matrix4().makeBasis(x, y, z).scale(new THREE.Vector3(size[0], 1, size[1])).setPosition(at.clone().addScaledVector(x, size[0]));
    const list = this.leaves.get(kind) ?? []; list.push({ m, c: colour }); this.leaves.set(kind, list);
  }
  add(mesh: THREE.Mesh): void { this.parts.push(mesh); }
  build(name: string): THREE.Group {
    const group = new THREE.Group(); group.name = name;
    for (const p of this.parts) group.add(p);
    for (const [kind, list] of this.leaves) {
      const material = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: kind === "glossy" ? 0.55 : 0.8 });
      const mesh = new THREE.InstancedMesh(leafGeometry(kind), material, list.length);
      list.forEach((l, i) => { mesh.setMatrixAt(i, l.m); mesh.setColorAt(i, l.c); });
      mesh.instanceMatrix.needsUpdate = true; if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      mesh.castShadow = true; mesh.receiveShadow = true; mesh.name = `${name}-leaves-${kind}`;
      mesh.computeBoundingSphere();
      group.add(mesh);
    }
    return group;
  }
}

const tone = (hex: string, rng: Rng, spread = 0.12) => new THREE.Color(hex).offsetHSL((rng() - 0.5) * 0.02, (rng() - 0.5) * spread, (rng() - 0.5) * spread);

/**
 * A lumpy superellipsoid hull with half-extents (a, h/2, b) standing on y = 0; `p` near 2 is round,
 * larger is boxier (clipped). Returns the mesh and a function giving a surface point and normal.
 */
function hull(a: number, h: number, b: number, p: number, rng: Rng, colour: string, lumpiness = 0.05) {
  const se = (w: number) => Math.sign(w) * Math.abs(w) ** (2 / p);
  const lumps = Array.from({ length: 9 }, () => [rng() * Math.PI * 2, (rng() - 0.3) * Math.PI, (0.4 + rng() * 0.6) * lumpiness] as const);
  const bump = (u: number, v: number) => 1 + lumps.reduce((s, [lu, lv, k]) => s + k * Math.max(0, Math.cos(u - lu)) * Math.max(0, Math.cos(v - lv)), 0);
  const point = (u: number, v: number, out = 1) => {
    const r = bump(u, v) * out;
    return new THREE.Vector3(se(Math.cos(v) * Math.cos(u)) * a * r, Math.max(0, h / 2 + se(Math.sin(v)) * h / 2 * r), se(Math.cos(v) * Math.sin(u)) * b * r);
  };
  const rows = 12, cols = 24, pos: number[] = [], index: number[] = [];
  for (let i = 0; i <= rows; i++) for (let j = 0; j <= cols; j++) {
    const v = -Math.PI / 2 + Math.PI * i / rows, u = 2 * Math.PI * j / cols, q = point(u, v);
    pos.push(q.x, q.y, q.z);
    if (i < rows && j < cols) { const k = i * (cols + 1) + j; index.push(k, k + cols + 1, k + 1, k + 1, k + cols + 1, k + cols + 2); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(index); g.computeVertexNormals();
  const mesh = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: colour, roughness: 1, side: THREE.DoubleSide }));
  mesh.castShadow = mesh.receiveShadow = true;
  /** A surface point a little outside the hull, and its outward normal. */
  const surface = (u: number, v: number, out = 1.02) => {
    const q = point(u, v, out), e = 0.01;
    const du = point(u + e, v, out).sub(point(u - e, v, out)), dv = point(u, v + e, out).sub(point(u, v - e, out));
    const n = new THREE.Vector3().crossVectors(dv, du).normalize();
    if (n.dot(new THREE.Vector3(q.x, q.y - h / 2, q.z)) < 0) n.negate();
    return { q, n };
  };
  return { mesh, surface };
}

/** Area-weighted (u, v) on the hull: more leaves round the middle than at the poles. */
function sampleUV(rng: Rng, vMin = -0.25): [number, number] {
  const u = rng() * Math.PI * 2, s = vMin + rng() * (1 - vMin);
  return [u, Math.asin(Math.max(-1, Math.min(1, s)))];
}

export type ClippedHedgeOptions = { length: number; depth: number; height: number; seed: number; clip?: number; density?: number; leaf?: LeafKind; leafSize?: [number, number]; greens?: string[]; inside?: string; flowers?: { count: number; colour: string; kind?: LeafKind; size?: [number, number] } };
/** A clipped hedge piece: x along its length, z across; slightly longer than `length` so a row joins. */
export function clippedHedge(o: ClippedHedgeOptions): THREE.Group {
  const rng = seeded(o.seed), f = new Foliage(rng);
  const { mesh, surface } = hull(o.length * 0.56, o.height, o.depth * 0.5, o.clip ?? 4.5, rng, o.inside ?? "#24391f", 0.035);
  mesh.userData.walkSolid = true;
  f.add(mesh);
  const greens = o.greens ?? ["#3b5631", "#4b6a37", "#58783f"], area = 2 * o.length * o.height + o.length * o.depth + 2 * o.depth * o.height;
  for (let i = 0, n = Math.round(area * (o.density ?? 260)); i < n; i++) {
    const [u, v] = sampleUV(rng), { q, n: nn } = surface(u, v, 1.0 + rng() * 0.06);
    nn.add(new THREE.Vector3((rng() - 0.5) * 1.1, (rng() - 0.3) * 0.9, (rng() - 0.5) * 1.1)).normalize();
    const s = o.leafSize ?? [0.07, 0.045], k = 0.8 + rng() * 0.45;
    f.leaf(o.leaf ?? "small", q, nn, [s[0] * k, s[1] * k], tone(greens[Math.floor(rng() * greens.length)], rng));
  }
  if (o.flowers) for (let i = 0; i < o.flowers.count; i++) {
    const [u, v] = sampleUV(rng, 0.1), { q, n } = surface(u, v, 1.07);
    const s = o.flowers.size ?? [0.06, 0.06];
    f.leaf(o.flowers.kind ?? "petal", q, n, s, tone(o.flowers.colour, rng, 0.08));
  }
  return f.build("clipped-hedge");
}

/** A loose shrub: rounder, airier, leaves sticking out further; woody stems at the base. */
export function looseShrub(o: { width: number; depth: number; height: number; seed: number; leaf: LeafKind; leafSize: [number, number]; greens: string[]; stems?: number; flowers?: { count: number; colour: string; size?: number }; inside?: string }): THREE.Group {
  const rng = seeded(o.seed), f = new Foliage(rng);
  const lift = o.height * 0.18, { mesh, surface } = hull(o.width * 0.46, o.height - lift, o.depth * 0.46, 2.6, rng, o.inside ?? "#22341d", 0.09);
  mesh.position.y = lift; f.add(mesh);
  const wood = new THREE.MeshStandardMaterial({ color: "#5b4a38", roughness: 1 });
  for (let i = 0; i < (o.stems ?? 7); i++) {
    const a = rng() * Math.PI * 2, r = rng() * o.width * 0.2, top = new THREE.Vector3(Math.cos(a) * r * 2, lift + o.height * 0.3, Math.sin(a) * r * 2);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.022, top.length() + 0.05, 5), wood);
    stem.position.set(top.x / 2, top.y / 2, top.z / 2); stem.lookAt(top); stem.rotateX(Math.PI / 2); stem.castShadow = true; f.add(stem);
  }
  const area = 2 * (o.width + o.depth) * o.height;
  for (let i = 0, n = Math.round(area * 230); i < n; i++) {
    const [u, v] = sampleUV(rng, -0.1), { q, n: nn } = surface(u, v, 0.95 + rng() * 0.2);
    q.y += lift;
    // Narrow leaves point out and up from the twigs, as on an oleander.
    nn.add(new THREE.Vector3((rng() - 0.5) * 1.6, rng() * 0.8, (rng() - 0.5) * 1.6)).normalize();
    const k = 0.75 + rng() * 0.5;
    f.leaf(o.leaf, q, nn, [o.leafSize[0] * k, o.leafSize[1] * k], tone(o.greens[Math.floor(rng() * o.greens.length)], rng));
  }
  if (o.flowers) for (let i = 0; i < o.flowers.count; i++) {
    const [u, v] = sampleUV(rng, 0.2), { q, n } = surface(u, v, 1.08);
    q.y += lift;
    f.leaf("petal", q, n, [o.flowers.size ?? 0.07, o.flowers.size ?? 0.07], tone(o.flowers.colour, rng, 0.08));
  }
  return f.build("loose-shrub");
}

/** A potted schefflera: an open, uneven bush of leaflet whorls, standing on y = 0 at the pot's soil. */
export function scheffleraBush(o: { width: number; height: number; seed: number }): THREE.Group {
  const rng = seeded(o.seed), f = new Foliage(rng), R = o.width / 2, H = o.height;
  const { mesh } = hull(R * 0.44, H * 0.56, R * 0.42, 2.2, rng, "#22401c", 0.3);
  mesh.position.y = H * 0.14; f.add(mesh);
  const wood = new THREE.MeshStandardMaterial({ color: "#6a5b42", roughness: 1 });
  for (let i = 0; i < 7; i++) {
    const a = rng() * Math.PI * 2, top = new THREE.Vector3(Math.cos(a) * R * 0.35, H * 0.3, Math.sin(a) * R * 0.35);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.014, top.length(), 5), wood);
    stem.position.copy(top).multiplyScalar(0.5); stem.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), top.clone().normalize()); f.add(stem);
  }
  // Boughs of different reach give the uneven outline; each carries whorls of seven drooping leaflets.
  const boughs = Array.from({ length: 11 }, (_, i) => ({ d: new THREE.Vector3().setFromSphericalCoords(1, Math.acos(1 - 1.5 * (i + 0.5) / 11), i * 2.4 + rng()), r: 0.82 + rng() * 0.3 }));
  const greens = ["#33622b", "#437736", "#548b3f", "#66a04c"], dir = new THREE.Vector3();
  for (let i = 0; i < 420; i++) {
    const a = rng() * Math.PI * 2, e = Math.asin(-0.55 + rng() * 1.55); dir.setFromSphericalCoords(1, Math.PI / 2 - e, Math.PI / 2 - a);
    const near = boughs.reduce((m, b) => { const c = b.d.dot(dir); return c > m.c ? { c, r: b.r } : m; }, { c: -1, r: 1 });
    const r = near.r * (0.62 + 0.42 * near.c ** 3) * (0.62 + rng() * 0.42);
    const out = new THREE.Vector3(Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e));
    const at = new THREE.Vector3(out.x * R * r, H * 0.47 + out.y * H * 0.5 * r, out.z * R * r);
    const up = out.clone().add(new THREE.Vector3(0, 0.7, 0)).normalize(), side = new THREE.Vector3(up.y, -up.x, 0.01).normalize(), other = new THREE.Vector3().crossVectors(up, side);
    const colour = greens[Math.min(3, Math.floor((0.25 + 0.55 * (out.y * 0.5 + 0.5) + rng() * 0.3) * 4))], turn = rng() * 6, size = 0.05 + rng() * 0.02;
    for (let k = 0; k < 7; k++) {
      const t = turn + k * Math.PI * 2 / 7, along = side.clone().multiplyScalar(Math.cos(t)).addScaledVector(other, Math.sin(t)).addScaledVector(up, -0.28);
      f.leafAlong("glossy", at, along, up, [size, size * 0.5], tone(colour, rng, 0.07));
    }
  }
  return f.build("schefflera");
}

/**
 * A slim dracaena: one bare ringed trunk with a single crown of long strap leaves, the young ones upright and
 * the old ones hanging. Stands on y = 0; no leaf reaches past `limit` along +z (the side of the path).
 */
export function dracaena(o: { trunk: number; radius: number; leaf: [number, number]; spread: number; limit: number; count: number; seed: number }): THREE.Group {
  const rng = seeded(o.seed), group = new THREE.Group(); group.name = "dracaena";
  const bark = new THREE.MeshStandardMaterial({ color: "#5d4a39", roughness: 1 });
  for (let i = 0, n = Math.round(o.trunk / 0.05); i < n; i++) {
    const t = i / n, r = o.radius * (1.12 - 0.3 * t), ring = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.94, r * 1.05, o.trunk / n + 0.004, 9), bark);
    ring.position.set(0, o.trunk * (t + 0.5 / n), 0); ring.castShadow = true; group.add(ring);
  }
  const pos: number[] = [], col: number[] = [], index: number[] = [], S = 8;
  const greens = ["#4c6f38", "#5d8345", "#6f9450", "#86a55c"].map((c) => new THREE.Color(c));
  for (let i = 0; i < o.count; i++) {
    const t = i / (o.count - 1), a = i * 2.39996 + (rng() - 0.5) * 0.5, len = o.leaf[0] + (o.leaf[1] - o.leaf[0]) * Math.min(1, t * 1.5) * (0.85 + rng() * 0.2);
    const start = 1.45 - 1.5 * t + (rng() - 0.5) * 0.2, end = Math.max(-1.5, 1.15 - 3.6 * t), width = 0.019 + rng() * 0.006, base = pos.length / 3;
    const colour = greens[Math.min(3, Math.floor(rng() * 2.4 + (1 - t) * 1.4))].clone().multiplyScalar(0.9 + rng() * 0.2);
    const p = new THREE.Vector3(Math.cos(a) * 0.015, o.trunk - 0.07 * t, Math.sin(a) * 0.015), side = new THREE.Vector3(-Math.sin(a), 0, Math.cos(a));
    for (let k = 0; k <= S; k++) {
      const u = k / S, e = start + (end - start) * Math.min(1, u * 1.5), w = width * Math.min(1, 0.55 + u * 2) * Math.sqrt(Math.max(0, 1 - u ** 3));
      for (const s of [-1, 1]) { const q = p.clone().addScaledVector(side, s * w); pos.push(q.x, q.y, Math.min(o.limit, q.z)); col.push(colour.r, colour.g, colour.b); }
      if (k < S) index.push(base + 2 * k, base + 2 * k + 1, base + 2 * k + 2, base + 2 * k + 1, base + 2 * k + 3, base + 2 * k + 2);
      const reach = Math.hypot(p.x, p.z) < o.spread ? 1 : 0.15;
      p.add(new THREE.Vector3(Math.cos(a) * Math.cos(e) * reach, Math.sin(e), Math.sin(a) * Math.cos(e) * reach).multiplyScalar(len / S));
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.setIndex(index); g.computeVertexNormals();
  const leaves = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.7 }));
  leaves.name = "dracaena-leaves"; leaves.castShadow = leaves.receiveShadow = true; group.add(leaves);
  return group;
}

/** The round clipped tree on the Eva lawn (IMG_2336, IMG_2503): pale smooth trunk, a domed crown of small glossy leaves. */
export function roundClippedTree(o: { trunk: number; crown: number; crownHeight: number; seed: number }): THREE.Group {
  const rng = seeded(o.seed), f = new Foliage(rng);
  const bark = new THREE.MeshStandardMaterial({ color: "#a39d8f", roughness: 0.9 });
  const lean = new THREE.Vector3((rng() - 0.5) * 0.12, 1, (rng() - 0.5) * 0.12).normalize();
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.11, o.trunk + 0.4, 10), bark);
  trunk.position.copy(lean.clone().multiplyScalar((o.trunk + 0.4) / 2)); trunk.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), lean); trunk.castShadow = true; f.add(trunk);
  const fork = lean.clone().multiplyScalar(o.trunk);
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 + rng() * 0.8, tip = fork.clone().add(new THREE.Vector3(Math.cos(a) * 0.45, 0.55 + rng() * 0.2, Math.sin(a) * 0.45));
    const l = tip.distanceTo(fork), b = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.06, l, 6), bark);
    b.position.copy(fork.clone().add(tip).multiplyScalar(0.5)); b.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tip.clone().sub(fork).normalize()); b.castShadow = true; f.add(b);
  }
  const { mesh, surface } = hull(o.crown / 2, o.crownHeight, o.crown / 2, 2.4, rng, "#1f3220", 0.07);
  mesh.position.copy(fork).setY(o.trunk - o.crownHeight * 0.12); f.add(mesh);
  const greens = ["#2f4a2a", "#3d5a31", "#4e6b3a", "#365231"], area = Math.PI * o.crown * (o.crownHeight + o.crown / 2);
  for (let i = 0, n = Math.round(area * 230); i < n; i++) {
    const [u, v] = sampleUV(rng, -0.55), { q, n: nn } = surface(u, v, 1.0 + rng() * 0.05);
    q.add(mesh.position);
    nn.add(new THREE.Vector3((rng() - 0.5) * 0.9, (rng() - 0.2) * 0.8, (rng() - 0.5) * 0.9)).normalize();
    const k = 0.8 + rng() * 0.4;
    f.leaf("glossy", q, nn, [0.075 * k, 0.05 * k], tone(greens[Math.floor(rng() * greens.length)], rng, 0.1));
  }
  return f.build("round-clipped-tree");
}

/** A bar between two points, thinner at `to`. */
function limb(from: THREE.Vector3, to: THREE.Vector3, r0: number, r1: number, material: THREE.Material): THREE.Mesh {
  const d = to.clone().sub(from), mesh = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, d.length(), 7), material);
  mesh.position.copy(from).addScaledVector(d, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}

/**
 * Mature southern magnolia (IMG_2514, IMG_2197, IMG_2455): a smooth pale trunk forking into crooked limbs that
 * show under the leaves, and an uneven crown of leaf clusters with gaps between them. Glossy dark green leaves
 * with rusty undersides, and upright seed cones. `spread` is the finished width, leaves included.
 */
export function magnoliaTree(o: { trunk: number; spread: number; crownHeight: number; seed: number }): THREE.Group {
  const rng = seeded(o.seed), f = new Foliage(rng);
  const bark = new THREE.MeshStandardMaterial({ color: "#a59c8d", roughness: 0.9 });
  const fork = new THREE.Vector3(0.05, o.trunk, -0.04);
  f.add(limb(new THREE.Vector3(), fork, 0.14, 0.11, bark));
  f.add(limb(new THREE.Vector3(0, -0.02, 0), new THREE.Vector3(0.004, 0.12, 0), 0.2, 0.14, bark));
  const greens = ["#2c4426", "#35502c", "#3f5d33", "#4a683a", "#2a3d26"], rust = ["#7a4f2c", "#8a5c34", "#6b4728"];
  const cone = new THREE.MeshStandardMaterial({ color: "#b0662f", roughness: 0.85 });
  // Clusters stand round the fork in three uneven tiers; the widest is the lowest but one.
  const tiers = [{ n: 5, out: 0.66, up: 0.3, r: 0.64 }, { n: 6, out: 0.66, up: 0.47, r: 0.74 }, { n: 4, out: 0.34, up: 0.76, r: 0.7 }];
  const reach = o.spread / 2, clusters: { c: THREE.Vector3; r: number }[] = [];
  tiers.forEach((t, k) => {
    for (let i = 0; i < t.n; i++) {
      const r = t.r * (0.86 + rng() * 0.28), a = (i + k * 0.45 + (rng() - 0.5) * 0.45) * Math.PI * 2 / t.n;
      const out = Math.min(t.out * reach * (0.85 + rng() * 0.3), reach - r * 1.12);
      clusters.push({ c: new THREE.Vector3(fork.x + Math.cos(a) * out, o.trunk + t.up * o.crownHeight + (rng() - 0.5) * 0.25, fork.z + Math.sin(a) * out), r });
    }
  });
  clusters.push({ c: new THREE.Vector3(fork.x, o.trunk + o.crownHeight * 0.55, fork.z), r: 0.75 });
  // Five main limbs, each bent once, feeding the clusters nearest their ends.
  const elbows = Array.from({ length: 5 }, (_, i) => {
    const a = (i + rng() * 0.4) * Math.PI * 2 / 5, out = reach * (0.34 + rng() * 0.12);
    return new THREE.Vector3(fork.x + Math.cos(a) * out, o.trunk + 0.22 + rng() * 0.2, fork.z + Math.sin(a) * out);
  });
  for (const e of elbows) f.add(limb(fork, e, 0.1, 0.07, bark));
  let cones = 0;
  for (const { c, r } of clusters) {
    const elbow = elbows.reduce((best, e) => e.distanceTo(c) < best.distanceTo(c) ? e : best);
    f.add(limb(elbow, c, 0.045, 0.022, bark));
    // A small dark core stops daylight showing through the middle of a cluster; the leaves stand well outside it.
    const flat = r * 1.5, { mesh, surface } = hull(r * 0.6, flat * 0.62, r * 0.6, 2, rng, "#1d2c1a", 0.12);
    mesh.position.copy(c); mesh.position.y -= flat * 0.31; f.add(mesh);
    for (let i = 0, n = Math.round(4 * Math.PI * r * r * 75); i < n; i++) {
      const [u, v] = sampleUV(rng, -1), out = 1.1 + rng() * 0.6, { q, n: nn } = surface(u, v, 1);
      const at = new THREE.Vector3(q.x, q.y - flat * 0.31, q.z).multiplyScalar(out).add(c);
      // Leaves stand out from the twig ends in whorls, so they are tipped well away from the surface.
      nn.add(new THREE.Vector3((rng() - 0.5) * 1.7, rng() * 0.7, (rng() - 0.5) * 1.7)).normalize();
      const k = 0.8 + rng() * 0.45, brown = rng() < (v < 0 ? 0.14 : 0.04);
      f.leaf("glossy", at, nn, [0.2 * k, 0.1 * k], tone((brown ? rust : greens)[Math.floor(rng() * (brown ? rust : greens).length)], rng, 0.08));
    }
    if (cones < 10 && rng() < 0.75) {
      const a = rng() * Math.PI * 2, m = new THREE.Mesh(new THREE.SphereGeometry(0.045, 7, 6), cone);
      m.scale.y = 1.7; m.position.set(c.x + Math.cos(a) * r * 0.85, c.y + r * 0.45, c.z + Math.sin(a) * r * 0.85);
      m.castShadow = true; f.add(m); cones++;
    }
  }
  return f.build("magnolia-tree");
}

/** A leggy rose bush after pruning (IMG_2514, IMG_2200): a few upright canes with sparse leaflets and no flowers. */
export function roseBush(o: { height: number; canes: number; seed: number }): THREE.Group {
  const rng = seeded(o.seed), f = new Foliage(rng);
  const wood = new THREE.MeshStandardMaterial({ color: "#6d6a45", roughness: 0.95 });
  const greens = ["#4d6b3c", "#5f7d47", "#7a9150", "#46603c", "#8a7a48"];
  for (let i = 0; i < o.canes; i++) {
    const a = (i + rng() * 0.6) * Math.PI * 2 / o.canes, h = o.height * (i ? 0.55 + rng() * 0.35 : 1);
    const foot = new THREE.Vector3(Math.cos(a) * 0.03, 0, Math.sin(a) * 0.03), top = new THREE.Vector3(Math.cos(a) * (0.08 + rng() * 0.12), h, Math.sin(a) * (0.08 + rng() * 0.12));
    f.add(limb(foot, top, 0.011, 0.005, wood));
    for (let t = 0.28; t < 1.02; t += 0.05 / h) {
      if (rng() < 0.25) continue;
      const b = rng() * Math.PI * 2, stalk = foot.clone().lerp(top, Math.min(1, t));
      for (let k = 1; k <= 3; k++) {
        const at = stalk.clone().add(new THREE.Vector3(Math.cos(b) * 0.035 * k, 0.012 * k, Math.sin(b) * 0.035 * k));
        f.leaf("small", at, new THREE.Vector3((rng() - 0.5) * 0.9, 1, (rng() - 0.5) * 0.9), [0.075, 0.055], tone(greens[Math.floor(rng() * greens.length)], rng, 0.1));
      }
    }
  }
  return f.build("rose-bush");
}

/**
 * Shrubs and climbers grown up against a wall: leaves in a shallow layer over the face with a ragged top,
 * and white star flowers (jasmine), or bracts in `flowerColour` (bougainvillea). x along the wall, z out from it (0 at the wall), y up.
 */
export function wallClimber(o: { length: number; height: number; depth: number; seed: number; flowers: number; flowerColour?: string; sparse?: boolean }): THREE.Group {
  const rng = seeded(o.seed), f = new Foliage(rng);
  const top = Array.from({ length: Math.max(3, Math.ceil(o.length / 0.6)) + 1 }, () => o.height * (0.7 + rng() * 0.3));
  const topAt = (x: number) => { const t = (x / o.length) * (top.length - 1), i = Math.min(top.length - 2, Math.floor(t)), k = t - i; return top[i] * (1 - k) + top[i + 1] * k; };
  const back = new THREE.Shape([new THREE.Vector2(0, 0), ...top.map((h, i) => new THREE.Vector2(o.length * i / (top.length - 1), h * 0.92)), new THREE.Vector2(o.length, 0)]);
  const backing = new THREE.Mesh(new THREE.ShapeGeometry(back), new THREE.MeshStandardMaterial({ color: "#22361e", roughness: 1, side: THREE.DoubleSide }));
  // A sparse climber is trained flat on the wall and lets the wall show through: no dark backing, a third of the leaves.
  backing.position.z = 0.03; if (!o.sparse) f.add(backing);
  const mid = backing.clone(); mid.position.z = o.depth * 0.45; mid.scale.set(1, 0.75, 1); if (!o.sparse) f.add(mid);
  const greens = ["#365a2c", "#4a6d36", "#5b7c3f", "#2f4a28"];
  for (let i = 0, n = Math.round(o.length * o.height * (o.sparse ? 190 : 560)); i < n; i++) {
    // A bushy mass: deepest low down, thinning to a ragged top.
    const x = rng() * o.length, y = rng() ** 0.7 * topAt(x), z = 0.05 + rng() ** 0.8 * o.depth * (0.35 + 0.65 * (1 - y / o.height));
    const nn = new THREE.Vector3((rng() - 0.5) * 1.4, (rng() - 0.3) * 1.0, 1).normalize(), k = 0.8 + rng() * 0.5;
    f.leaf(rng() < 0.35 ? "glossy" : "small", new THREE.Vector3(x, y, z), nn, [0.11 * k, 0.07 * k], tone(greens[Math.floor(rng() * greens.length)], rng));
  }
  if (o.flowerColour) {
    // Bougainvillea: papery bracts in clusters on the outside of the mass, thickest towards the top (IMG_2229, IMG_2697).
    // A duller, varied palette, as the bracts are in the photos: the given colour, a paler pink and a dark shaded purple.
    const base = new THREE.Color(o.flowerColour), bractTones = [base, base.clone().lerp(new THREE.Color("#c79ab0"), 0.4), base.clone().lerp(new THREE.Color("#3a1d3a"), 0.4)];
    for (let made = 0; made < o.flowers;) {
      const cx = rng() * o.length, cy = (0.3 + rng() ** 0.6 * 0.7) * topAt(cx), size = 5 + Math.floor(rng() * 6), shade = bractTones[Math.floor(rng() * bractTones.length)];
      for (let k = 0; k < size && made < o.flowers; k++, made++) {
        const x = Math.min(o.length, Math.max(0, cx + (rng() - 0.5) * 0.45)), y = Math.max(0.1, cy + (rng() - 0.5) * 0.4);
        const z = 0.08 + o.depth * (0.55 + rng() * 0.55) * (0.4 + 0.6 * (1 - y / o.height));
        const b = 0.8 + rng() * 0.5;
        f.leaf("petal", new THREE.Vector3(x, y, z + 0.03), new THREE.Vector3((rng() - 0.5) * 1.2, (rng() - 0.3) * 1.0, 1), [0.12 * b, 0.1 * b], shade.clone().offsetHSL((rng() - 0.5) * 0.03, (rng() - 0.5) * 0.1, (rng() - 0.5) * 0.12));
      }
    }
  } else for (let i = 0; i < o.flowers; i++) {
    const x = rng() * o.length, y = (0.35 + rng() * 0.65) * topAt(x), z = 0.06 + rng() * o.depth * 0.7;
    f.leaf("star", new THREE.Vector3(x, y, z + 0.02), new THREE.Vector3((rng() - 0.5) * 0.6, (rng() - 0.5) * 0.6, 1), [0.035, 0.035], "#f7f5ee");
  }
  return f.build("wall-climber");
}

/**
 * A clump of Mediterranean fan palm (Chamaerops), as in the raised bed at the Elena north corner (IMG_2455, IMG_2800,
 * IMG_2967): many fronds on thin stalks from one base, each ending in a stiff fan of narrow leaflets. The stalks and fans
 * stay inside `width` x `depth` (plus 0.1 m) so the route guard can bound the piece. x along, z across, y up, on y = 0.
 */
export function fanPalm(o: { width: number; depth: number; height: number; seed: number }): THREE.Group {
  const rng = seeded(o.seed), group = new THREE.Group(); group.name = "fan-palm";
  const hx = o.width / 2 + 0.1, hz = o.depth / 2 + 0.1, leaflet = Math.min(0.45, o.height * 0.32, Math.min(hx, hz) * 0.85);
  const fronds = Math.round(22 + o.width * o.depth * 75), leaflets = 22;
  const stalk = new THREE.CylinderGeometry(0.008, 0.014, 1, 4).translate(0, 0.5, 0);
  const card = leafGeometry("narrow");
  const stalks = new THREE.InstancedMesh(stalk, new THREE.MeshStandardMaterial({ color: "#6b6a3e", roughness: 0.9 }), fronds);
  const leaves = new THREE.InstancedMesh(card, new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.7 }), fronds * leaflets);
  const greens = ["#3d6638", "#4a7441", "#577f48", "#3a5c35", "#6d7f45"];
  const up = new THREE.Vector3(0, 1, 0), m = new THREE.Matrix4(), basis = new THREE.Matrix4();
  let k = 0;
  for (let i = 0; i < fronds; i++) {
    const a = rng() * Math.PI * 2, e = THREE.MathUtils.degToRad(8 + rng() * 75);
    // A dense mound: low fronds over the soil and the kerb, the tallest in the middle.
    const reach = (o.height - leaflet * 0.5) * (0.3 + rng() * 0.7);
    const dir = new THREE.Vector3(Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e));
    const end = dir.clone().multiplyScalar(reach);
    // Keep the fan inside the footprint: shorten the stalk's spread, not its height.
    const room = Math.max(0.02, Math.min((hx - leaflet) / Math.max(1e-3, Math.abs(end.x)), (hz - leaflet) / Math.max(1e-3, Math.abs(end.z)), 1));
    end.x *= room; end.z *= room;
    const stalkDir = end.clone().normalize();
    stalks.setMatrixAt(i, m.compose(new THREE.Vector3(), new THREE.Quaternion().setFromUnitVectors(up, stalkDir), new THREE.Vector3(1, end.length(), 1)));
    // The fan: leaflets radiating over about 200 degrees in the plane across the stalk, tips drooping a little.
    const side = new THREE.Vector3(-Math.sin(a), 0, Math.cos(a)), face = new THREE.Vector3().crossVectors(side, stalkDir).normalize();
    for (let j = 0; j < leaflets; j++) {
      const t = THREE.MathUtils.degToRad(-115 + (230 * j) / (leaflets - 1) + (rng() - 0.5) * 6);
      const d = stalkDir.clone().multiplyScalar(Math.cos(t)).addScaledVector(side, Math.sin(t)).addScaledVector(up, -0.18 * Math.abs(Math.sin(t))).normalize();
      const n = face.clone().addScaledVector(d, -face.dot(d)).normalize(), z = new THREE.Vector3().crossVectors(d, n);
      basis.makeBasis(d, n, z);
      const q = new THREE.Quaternion().setFromRotationMatrix(basis), len = leaflet * (0.75 + rng() * 0.35);
      const at = end.clone().addScaledVector(d, len * 0.5);
      leaves.setMatrixAt(k, m.compose(at, q, new THREE.Vector3(len, 1, 0.16)));
      leaves.setColorAt(k++, tone(greens[Math.floor(rng() * greens.length)], rng, 0.1));
    }
  }
  for (const mesh of [stalks, leaves]) { mesh.instanceMatrix.needsUpdate = true; mesh.castShadow = mesh.receiveShadow = true; mesh.computeBoundingSphere(); group.add(mesh); }
  if (leaves.instanceColor) leaves.instanceColor.needsUpdate = true;
  stalks.name = "fan-palm-stalks"; leaves.name = "fan-palm-leaves";
  return group;
}
