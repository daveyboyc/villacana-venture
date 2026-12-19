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

/**
 * Mature southern magnolia in the hedged bed east of the Elena north mouth (IMG_2514, IMG_2198, IMG_2455):
 * grey trunk, dense glossy crown, rusty seed cones, and limbs reaching toward `reach` (map xz).
 * Crown radius is `crown / 2`; the canopy is meant to overhang the lane and the CALLE DE ELENA wall.
 * Leaf count is capped so Show details stays usable on a phone.
 */
export function magnoliaTree(o: { trunk: number; crown: number; crownHeight: number; seed: number; reach?: [number, number] }): THREE.Group {
  const rng = seeded(o.seed), f = new Foliage(rng);
  const bark = new THREE.MeshStandardMaterial({ color: "#6a675c", roughness: 0.92 });
  const lean = new THREE.Vector3((rng() - 0.5) * 0.08, 1, (rng() - 0.5) * 0.08).normalize();
  const trunkH = o.trunk + 0.35;
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.18, trunkH, 10), bark);
  trunk.position.copy(lean.clone().multiplyScalar(trunkH / 2));
  trunk.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), lean);
  trunk.castShadow = true; f.add(trunk);
  const fork = lean.clone().multiplyScalar(o.trunk);
  const reach = o.reach ?? [-1, 0], rl = Math.hypot(reach[0], reach[1]) || 1;
  const rx = reach[0] / rl, rz = reach[1] / rl;
  for (let i = 0; i < 6; i++) {
    const towardWall = i === 0;
    const a = towardWall ? Math.atan2(rz, rx) : (i * Math.PI * 2) / 6 + rng() * 0.4;
    const len = towardWall ? o.crown * 0.46 : 0.7 + rng() * 0.45;
    const tip = fork.clone().add(new THREE.Vector3(Math.cos(a) * len, 0.55 + rng() * 0.4, Math.sin(a) * len));
    const l = tip.distanceTo(fork), b = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.065, l, 6), bark);
    b.position.copy(fork.clone().add(tip).multiplyScalar(0.5));
    b.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tip.clone().sub(fork).normalize());
    b.castShadow = true; f.add(b);
  }
  const crownCentre = fork.clone();
  crownCentre.x += rx * o.crown * 0.1; crownCentre.z += rz * o.crown * 0.1;
  // Interior close to the photographed canopy shade, so gaps between leaves stay green.
  const { mesh, surface } = hull(o.crown / 2, o.crownHeight, o.crown / 2, 2.15, rng, "#3a4a32", 0.08);
  mesh.position.copy(crownCentre).setY(o.trunk - o.crownHeight * 0.06); f.add(mesh);
  // Photo greens: canopy shade about #515c41 / #4a5533; undersides a little rustier.
  const greens = ["#3d4a32", "#4a5533", "#515c41", "#5a6644", "#2f3a28", "#6a5a38"];
  const area = Math.PI * o.crown * (o.crownHeight + o.crown / 2);
  for (let i = 0, n = Math.min(7200, Math.round(area * 95)); i < n; i++) {
    const [u, v] = sampleUV(rng, -0.7), { q, n: nn } = surface(u, v, 1.0 + rng() * 0.08);
    q.add(mesh.position);
    nn.add(new THREE.Vector3((rng() - 0.5) * 0.85, (rng() - 0.1) * 0.7, (rng() - 0.5) * 0.85)).normalize();
    const k = 0.85 + rng() * 0.45;
    f.leaf("glossy", q, nn, [0.22 * k, 0.1 * k], tone(greens[Math.floor(rng() * greens.length)], rng, 0.1));
  }
  const cones = ["#8a5a2b", "#a0703a", "#6f4a26", "#9a6840"];
  for (let i = 0; i < 36; i++) {
    const [u, v] = sampleUV(rng, 0.0), { q, n: nn } = surface(u, v, 1.05);
    q.add(mesh.position);
    f.leaf("petal", q, nn, [0.09, 0.05], cones[Math.floor(rng() * cones.length)]);
  }
  return f.build("magnolia-tree");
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
