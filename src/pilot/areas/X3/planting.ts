import { Vector3, type Material } from "three";
import beachLane from "../../../../data/picasso_beach_lane.json";
import carPark from "../../../../data/picasso_car_park.json";
import carParkDetails from "../../../../data/picasso_car_park_details.json";
import cervantesEastDetails from "../../../../data/cervantes_east_details.json";
import entranceDetails from "../../../../data/picasso_entrance_details.json";
import forecourt from "../../../../data/picasso_forecourt.json";
import formalGarden from "../../../../data/picasso_formal_garden.json";
import frontPatios from "../../../../data/picasso_front_patios.json";
import groundPlan from "../../../../data/ground_plan_picasso.json";
import lawnWall from "../../../../data/picasso_lawn_wall.json";
import serviceFrontage from "../../../../data/picasso_service_frontage.json";
import { frameFrom, lerp, toWorld, type P2 } from "../../util/geom";
import type { MeshBuilder, V3 } from "../../util/mesh";
import { plantSprays } from "../../util/planting";
import { mulberry32, range, type Rng } from "../../util/rng";
import { rod, xyz } from "../W1/forms";
import { point as cervantesPt } from "../W1/plan";
import type { X3Mats } from "./materials";
import {
  BEACH_BOLLARD,
  CENTRE_PALM_PITS,
  ISLAND_CENTRE,
  PARKED_CARS,
  PICASSO_ACCESS_PTS,
  servicePt,
  thujaPlanter,
  westLawnPt,
  x3Y,
  type ParkedCarSpec,
} from "./plan";

const v3 = (x: number, y: number, z: number): Vector3 => new Vector3(x, y, z);

/** Nearest point on a 2D polyline to `(x, z)`. */
function nearestOnPolyline(x: number, z: number, pts: readonly P2[]): P2 {
  let best: P2 = pts[0];
  let bestD2 = Infinity;
  for (let i = 0; i + 1 < pts.length; i++) {
    const [ax, az] = pts[i];
    const [bx, bz] = pts[i + 1];
    const dx = bx - ax;
    const dz = bz - az;
    const len2 = dx * dx + dz * dz;
    const t = len2 > 1e-9 ? Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / len2)) : 0;
    const px = ax + dx * t;
    const pz = az + dz * t;
    const d2 = (x - px) * (x - px) + (z - pz) * (z - pz);
    if (d2 < bestD2) {
      bestD2 = d2;
      best = [px, pz];
    }
  }
  return best;
}

/** Raised west-lawn surface height matching `ground.ts` (`x3Y(pathC) - 0.03`). */
function westLawnY(x: number, z: number): number {
  const [px, pz] = nearestOnPolyline(x, z, PICASSO_ACCESS_PTS);
  return x3Y(px, pz) - 0.03;
}

/**
 * Oriented 6-face box in a right-handed horizontal frame:
 * forward u = (ux, 0, uz), up = (0, 1, 0), right v = (-uz, 0, ux).
 */
function obox6(
  b: MeshBuilder,
  cx: number,
  cz: number,
  ux: number,
  uz: number,
  a0: number,
  a1: number,
  c0: number,
  c1: number,
  y0: number,
  y1: number,
): void {
  const vx = -uz;
  const vz = ux;
  const p = (a: number, y: number, c: number): V3 => [
    cx + ux * a + vx * c,
    y,
    cz + uz * a + vz * c,
  ];
  b.quad(p(a0, y0, c1), p(a1, y0, c1), p(a1, y1, c1), p(a0, y1, c1)); // +v
  b.quad(p(a1, y0, c0), p(a0, y0, c0), p(a0, y1, c0), p(a1, y1, c0)); // -v
  b.quad(p(a1, y0, c1), p(a1, y0, c0), p(a1, y1, c0), p(a1, y1, c1)); // +u
  b.quad(p(a0, y0, c0), p(a0, y0, c1), p(a0, y1, c1), p(a0, y1, c0)); // -u
  b.quad(p(a0, y1, c1), p(a1, y1, c1), p(a1, y1, c0), p(a0, y1, c0)); // +y
  b.quad(p(a0, y0, c0), p(a1, y0, c0), p(a1, y0, c1), p(a0, y0, c1)); // -y
}

/**
 * Tapered hexahedral prism between a bottom quad and top quad in local frame (u, y, v).
 * Corner order: [(-a,-c), (+a,-c), (+a,+c), (-a,+c)].
 */
function frustum(
  b: MeshBuilder,
  bot: readonly [V3, V3, V3, V3],
  top: readonly [V3, V3, V3, V3],
): void {
  const [b00, b10, b11, b01] = bot;
  const [t00, t10, t11, t01] = top;
  b.quad(b01, b11, t11, t01); // +v
  b.quad(b10, b00, t00, t10); // -v
  b.quad(b11, b10, t10, t11); // +u
  b.quad(b00, b01, t01, t00); // -u
  b.quad(t01, t11, t10, t00); // +y
  b.quad(b00, b10, b11, b01); // -y
}

/** Arched diamond leaf blade attached directly at `root` on a twig or stem. */
function addLeafBlade(
  leaf: MeshBuilder,
  root: Vector3,
  angle: number,
  length: number,
  width: number,
  rise: number,
  sag: number,
  tint: number,
): void {
  const side = new Vector3(-Math.sin(angle), 0, Math.cos(angle)).multiplyScalar(width * 0.5);
  const tip = root
    .clone()
    .add(new Vector3(Math.cos(angle) * length, rise - sag, Math.sin(angle) * length));
  const mid = root.clone().lerp(tip, 0.48);
  mid.y += sag * 0.28;
  leaf.seed = tint;
  leaf.quad(xyz(root), xyz(mid.clone().add(side)), xyz(tip), xyz(mid.sub(side)));
}

/**
 * Broad 3D-angled cupped foliage card rooted at `root` and pointing along `dir`.
 * Supports arbitrary 3D pitch & roll so billowing mounds, overhanging canopies, and feathered
 * cypress flanks read softly from every camera angle with zero flat rectangular edges.
 */
function addBroadLeafCard(
  leaf: MeshBuilder,
  root: Vector3,
  dir: Vector3,
  length: number,
  width: number,
  roll: number,
  cup: number,
  tint: number,
): void {
  const fwd = dir.clone().normalize();
  const ref = Math.abs(fwd.y) > 0.92 ? v3(1, 0, 0) : v3(0, 1, 0);
  const right0 = fwd.clone().cross(ref).normalize();
  const up0 = right0.clone().cross(fwd).normalize();
  const cr = Math.cos(roll);
  const sr = Math.sin(roll);
  const side = right0
    .clone()
    .multiplyScalar(cr)
    .addScaledVector(up0, sr)
    .multiplyScalar(width * 0.5);
  const norm = up0.clone().multiplyScalar(cr).addScaledVector(right0, -sr);
  const tip = root.clone().addScaledVector(fwd, length);
  const mid = root.clone().addScaledVector(fwd, length * 0.48).addScaledVector(norm, cup);
  leaf.seed = tint;
  leaf.quad(xyz(root), xyz(mid.clone().add(side)), xyz(tip), xyz(mid.clone().sub(side)));
}

/**
 * Small woody tuft of 5-7 angled leaf blades rooted directly onto `anchor` (twig/branch/hedge frame).
 */
function addFoliageTuft(
  bark: MeshBuilder,
  leaf: MeshBuilder,
  rng: Rng,
  anchor: Vector3,
  dir: Vector3,
  twigLen: number,
  bladeLen: number,
  bladeW: number,
  count: number,
  seedMin: number,
  seedMax: number,
): void {
  const tip = anchor.clone().addScaledVector(dir, twigLen);
  rod(bark, anchor, tip, 0.011, 0.004, 4);
  for (let i = 0; i < count; i++) {
    const t = 0.25 + (0.75 * i) / Math.max(1, count - 1);
    const root = anchor.clone().lerp(tip, t);
    const a = i * 2.39996 + rng() * 0.55;
    const len = bladeLen * range(rng, 0.78, 1.22);
    const wid = bladeW * range(rng, 0.8, 1.2);
    const rise = len * range(rng, 0.22, 0.65);
    const sag = len * range(rng, 0.16, 0.44);
    addLeafBlade(leaf, root, a, len, wid, rise, sag, range(rng, seedMin, seedMax));
  }
}

/**
 * Tall slender ringed Washingtonia / Canary palm rooted `-0.18 m` below `groundY`.
 * Curved tapered ringed trunk + dry petiole skirt + 18 arched multi-segment pinnate fronds.
 */
function buildTallPalm(
  palmBark: MeshBuilder,
  stemGreen: MeshBuilder,
  leaf: MeshBuilder,
  rng: Rng,
  x: number,
  z: number,
  height: number,
  frondCount = 18,
  baseY?: number,
): void {
  const groundY = baseY ?? x3Y(x, z);
  const leanAng = rng() * Math.PI * 2;
  const leanMag = range(rng, 0.18, 0.52);
  const segs = 11;
  let prev = v3(x, groundY - 0.18, z);

  for (let i = 1; i <= segs; i++) {
    const t = i / segs;
    const bend = Math.sin(t * Math.PI * 0.78) * leanMag;
    const next = v3(
      x + Math.cos(leanAng) * bend,
      groundY - 0.18 + (height + 0.18) * t,
      z + Math.sin(leanAng) * bend,
    );
    const r0 = lerp(0.29, 0.145, (i - 1) / segs) * (i === 1 ? 1.12 : 1.0);
    const r1 = lerp(0.29, 0.145, t) * (1.0 + 0.05 * ((i % 2) * 2 - 1));
    rod(palmBark, prev, next, r0, r1, 7);
    prev = next;
  }

  // Crown bulb & short skirt of dry lower petiole stubs
  const crownTop = prev.clone().add(v3(0, 0.34, 0));
  rod(palmBark, prev.clone().add(v3(0, -0.18, 0)), crownTop, 0.21, 0.16, 7);
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2 + rng() * 0.3;
    const p0 = prev.clone().add(v3(Math.cos(a) * 0.14, -0.08, Math.sin(a) * 0.14));
    const p1 = prev.clone().add(v3(Math.cos(a) * 0.44, -0.68 - rng() * 0.28, Math.sin(a) * 0.44));
    rod(palmBark, p0, p1, 0.036, 0.012, 4);
  }

  // 18 arched multi-segment pinnate fronds radiating from crown bulb
  const crown = prev.clone().add(v3(0, 0.18, 0));
  for (let f = 0; f < frondCount; f++) {
    const tier = f < 5 ? 0 : f < 12 ? 1 : 2;
    const az = f * 2.39996 + rng() * 0.28;
    const dx = Math.cos(az);
    const dz = Math.sin(az);
    const px = -dz;
    const pz = dx;
    const reach = (tier === 0 ? 1.85 : tier === 1 ? 2.55 : 2.35) * range(rng, 0.88, 1.14);
    const peakH = tier === 0 ? 1.35 : tier === 1 ? 0.72 : 0.12;
    const tipDrop = tier === 0 ? -0.15 : tier === 1 ? -0.85 : -1.55;

    const spineSegs = 5;
    let rPrev = crown.clone();
    for (let s = 1; s <= spineSegs; s++) {
      const t = s / spineSegs;
      const archY = Math.sin(t * Math.PI * 0.85) * peakH + t * t * tipDrop;
      const rNext = crown.clone().add(v3(dx * reach * t, archY, dz * reach * t));
      rod(stemGreen, rPrev, rNext, lerp(0.028, 0.008, (s - 1) / spineSegs), lerp(0.028, 0.005, t), 4);

      // Pair of pinnate leaflets on each side of the arched rachis
      const pairs = s === 1 ? 1 : 2;
      for (let q = 0; q < pairs; q++) {
        const u = (q + 0.5) / pairs;
        const frac = (s - 1 + u) / spineSegs;
        if (frac < 0.16) continue;
        const root = rPrev.clone().lerp(rNext, u);
        const env = Math.sin(Math.min(1, (frac - 0.12) / 0.88) * Math.PI);
        const lLen = (0.36 + 0.44 * env) * range(rng, 0.88, 1.12);
        const lW = 0.055 + 0.03 * env;
        const tint = range(rng, 0.55, 0.88);
        for (const sideSign of [-1, 1] as const) {
          const out = v3(px * sideSign * 0.76 + dx * 0.48, 0.24 - 0.55 * frac, pz * sideSign * 0.76 + dz * 0.48).normalize();
          const mid = root.clone().addScaledVector(out, lLen * 0.52);
          mid.y += 0.05;
          const tip = root.clone().addScaledVector(out, lLen);
          tip.y -= lLen * 0.36;
          const perp = v3(dx * lW * 0.5, 0.02, dz * lW * 0.5);
          leaf.seed = tint;
          leaf.quad(xyz(root), xyz(mid.clone().add(perp)), xyz(tip), xyz(mid.clone().sub(perp)));
        }
      }
      rPrev = rNext;
    }
  }
}

/**
 * Low Mediterranean fan palm (Chamaerops / Washingtonia juvenile) rooted `-0.14 m` below bed.
 */
function buildFanPalm(
  palmBark: MeshBuilder,
  stemGreen: MeshBuilder,
  leaf: MeshBuilder,
  rng: Rng,
  x: number,
  z: number,
  scale: number,
  bedLift = 0,
): void {
  const groundY = x3Y(x, z) + bedLift;
  const trunkH = 1.05 * scale;
  const base = v3(x, groundY - 0.16 - bedLift, z);
  const crown = v3(x + range(rng, -0.06, 0.06), groundY + trunkH, z + range(rng, -0.06, 0.06));
  rod(palmBark, base, crown, 0.19 * scale, 0.15 * scale, 7);

  const fronds = 13;
  for (let i = 0; i < fronds; i++) {
    const az = i * 2.39996 + rng() * 0.25;
    const elev = i < 4 ? 0.88 : i < 9 ? 0.52 : 0.16;
    const petLen = (0.72 + rng() * 0.28) * scale;
    const dx = Math.cos(az);
    const dz = Math.sin(az);
    const fanOrigin = crown.clone().add(v3(dx * petLen * Math.cos(elev), Math.sin(elev) * petLen, dz * petLen * Math.cos(elev)));
    rod(stemGreen, crown, fanOrigin, 0.022 * scale, 0.014 * scale, 4);

    // Semicircular fan of 7 pleated strap blades radiating from `fanOrigin`
    const fanR = (0.62 + rng() * 0.16) * scale;
    for (let k = -3; k <= 3; k++) {
      const a = az + k * 0.26;
      const strapLen = fanR * (1.0 - Math.abs(k) * 0.07);
      const rise = (0.24 - Math.abs(k) * 0.04) * scale;
      const sag = (0.28 + Math.abs(k) * 0.05) * scale;
      addLeafBlade(leaf, fanOrigin, a, strapLen, 0.095 * scale, rise, sag, range(rng, 0.42, 0.78));
    }
  }
}

/**
 * Multi-stemmed branching candelabra euphorbia cactus (`IMG_3100` & `E1/garden.ts`):
 * rooted woody trunk + central ribbed stem + 18 upturned dark-green ribbed arms.
 */
function buildCandelabraCactus(
  bark: MeshBuilder,
  green: MeshBuilder,
  rng: Rng,
  x: number,
  z: number,
  height: number,
  bedLift = 0.16,
): void {
  const groundY = x3Y(x, z);
  const bedY = groundY + bedLift;
  const joint = v3(x, bedY + 0.68, z);

  // Rooted woody trunk into island soil
  rod(bark, v3(x, groundY - 0.15, z), joint, 0.19, 0.135, 8);
  // Central vertical ribbed leader
  const mainTop = v3(x, bedY + height, z);
  rod(green, joint.clone().add(v3(0, -0.06, 0)), mainTop, 0.115, 0.062, 6);

  // 18 upturned dark-green ribbed arms with elbows and secondary forks
  for (let j = 0; j < 18; j++) {
    const a = j * 2.39996 + range(rng, -0.18, 0.18);
    const tier = j / 18;
    const origin = v3(
      x + Math.cos(a) * 0.05,
      bedY + 0.56 + tier * 0.55,
      z + Math.sin(a) * 0.05,
    );
    const spread = 0.28 + range(rng, 0.14, 0.62);
    const ex = x + Math.cos(a) * spread;
    const ez = z + Math.sin(a) * spread;
    const elbow = v3(ex, origin.y + range(rng, 0.16, 0.34), ez);
    const topY = bedY + height * range(rng, 0.62, 0.98);
    const top = v3(ex + Math.cos(a) * 0.05, topY, ez + Math.sin(a) * 0.05);

    rod(green, origin, elbow, 0.088, 0.072, 6);
    rod(green, elbow, top, 0.074, 0.042, 6);

    // Secondary upturned fork on half the arms for lush branching candelabra silhouette
    if (j % 2 === 0) {
      const mid = elbow.clone().lerp(top, 0.38);
      const fx = mid.x + Math.cos(a + 0.35) * 0.22;
      const fz = mid.z + Math.sin(a + 0.35) * 0.22;
      const forkElbow = v3(fx, mid.y + 0.16, fz);
      const forkTop = v3(fx, topY - range(rng, 0.12, 0.36), fz);
      rod(green, mid, forkElbow, 0.058, 0.048, 6);
      rod(green, forkElbow, forkTop, 0.05, 0.03, 6);
    }
  }
}

/**
 * Ornamental yucca rosette rooted `-0.14 m` into soil bed.
 */
function buildYucca(
  bark: MeshBuilder,
  leaf: MeshBuilder,
  rng: Rng,
  x: number,
  z: number,
  scale: number,
  bedLift = 0,
): void {
  const groundY = x3Y(x, z);
  const crown = v3(x, groundY + bedLift + 0.42 * scale, z);
  rod(bark, v3(x, groundY - 0.14, z), crown, 0.085 * scale, 0.065 * scale, 6);
  for (let i = 0; i < 20; i++) {
    const tier = i / 20;
    const a = i * 2.39996 + rng() * 0.2;
    const len = (0.58 + 0.26 * (1 - Math.abs(tier - 0.5))) * scale;
    const rise = (0.58 * tier - 0.06) * scale;
    const sag = 0.07 * scale;
    const anchor = crown.clone().add(v3(0, (tier - 0.5) * 0.14 * scale, 0));
    addLeafBlade(leaf, anchor, a, len, 0.075 * scale, rise, sag, range(rng, 0.32, 0.65));
  }
}

/**
 * Smooth analytical-normal revolved lathe mesh around `(cx, baseY, cz)`.
 * Maps `u` across `0..uScale` (keep `uScale <= 1.0` for horizontal-band bollard shaders)
 * and `v` across `0..1` along `y / vHeight` so horizontal bands stay razor-crisp.
 */
function buildSmoothLathe(
  b: MeshBuilder,
  cx: number,
  baseY: number,
  cz: number,
  profile: readonly [number, number][],
  segs = 20,
  uScale = 1.0,
  vHeight = 1.0,
): void {
  const rings = profile.length;
  if (rings < 2) return;
  // Analytical smooth outward normals (nr, ny) along the profile curve
  const profN: [number, number][] = [];
  for (let j = 0; j < rings; j++) {
    const prev = profile[Math.max(0, j - 1)];
    const next = profile[Math.min(rings - 1, j + 1)];
    const dr = next[0] - prev[0];
    const dy = next[1] - prev[1];
    const len = Math.hypot(dr, dy) || 1;
    profN.push([dy / len, -dr / len]);
  }

  const cols = segs + 1;
  const startIdx = b.vertexCount;
  for (let j = 0; j < rings; j++) {
    const [r, y] = profile[j];
    const [nr, ny] = profN[j];
    const v = vHeight > 1e-6 ? Math.max(0, Math.min(1, y / vHeight)) : 0;
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const u = (i / segs) * uScale;
      b.vertex(
        [cx + ca * r, baseY + y, cz + sa * r],
        r < 1e-5 ? [0, ny >= 0 ? 1 : -1, 0] : [ca * nr, ny, sa * nr],
        u,
        v,
      );
    }
  }

  for (let j = 0; j + 1 < rings; j++) {
    for (let i = 0; i < segs; i++) {
      const v00 = startIdx + j * cols + i;
      const v01 = startIdx + j * cols + i + 1;
      const v10 = startIdx + (j + 1) * cols + i;
      const v11 = startIdx + (j + 1) * cols + i + 1;
      b.tri(v01, v00, v10);
      b.tri(v01, v10, v11);
    }
  }
}

/**
 * Smooth organic rounded ellipsoid foliage heart tucked inside dense billowing shrub/vine mounds
 * so tiny delicate leaves never leak gaps while keeping ZERO rectangular box edges.
 */
function addOrganicFoliageLobe(
  core: MeshBuilder,
  cx: number,
  cy: number,
  cz: number,
  rx: number,
  ry: number,
  rz: number,
  segs = 10,
  stacks = 6,
): void {
  const cols = segs + 1;
  const startIdx = core.vertexCount;
  for (let j = 0; j <= stacks; j++) {
    const phi = -Math.PI * 0.5 + (j / stacks) * Math.PI;
    const cp = Math.cos(phi);
    const sp = Math.sin(phi);
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const nx = ca * cp;
      const ny = sp;
      const nz = sa * cp;
      core.vertex(
        [cx + nx * rx, cy + ny * ry, cz + nz * rz],
        [nx, ny, nz],
        i / segs,
        j / stacks,
      );
    }
  }
  for (let j = 0; j < stacks; j++) {
    for (let i = 0; i < segs; i++) {
      const v00 = startIdx + j * cols + i;
      const v01 = startIdx + j * cols + i + 1;
      const v10 = startIdx + (j + 1) * cols + i;
      const v11 = startIdx + (j + 1) * cols + i + 1;
      core.tri(v01, v00, v10);
      core.tri(v01, v10, v11);
    }
  }
}

/** Chaikin corner-smoothing subdivision for natural curved boxwood hedges. */
function smoothPolyline2D(pts: readonly P2[], closed: boolean, iterations = 2): P2[] {
  let cur: P2[] = pts.map((p) => [p[0], p[1]]);
  for (let it = 0; it < iterations; it++) {
    if (cur.length < 3) break;
    const next: P2[] = [];
    if (!closed) next.push(cur[0]);
    const segs = closed ? cur.length : cur.length - 1;
    for (let i = 0; i < segs; i++) {
      const a = cur[i];
      const b = cur[(i + 1) % cur.length];
      next.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25]);
      next.push([a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]);
    }
    if (!closed) next.push(cur[cur.length - 1]);
    cur = next;
  }
  return cur;
}

/**
 * Smoothly curved manicured low boxwood hedge (`IMG_3098` X3E & curved planter borders):
 * continuous beveled inner core with ZERO internal segment seams, richly dressed in dense fine
 * overlapping boxwood leaf cards (`0.12..0.19 m`) around outer, inner, and top faces.
 */
function buildCurvedClippedHedge(
  core: MeshBuilder,
  leaf: MeshBuilder,
  rng: Rng,
  rawPts: readonly P2[],
  width: number,
  height: number,
  closed: boolean,
  bedLift = 0,
  seedMin = 0.12,
  seedMax = 0.38,
  smoothPasses = 2,
  trim?: { columns: readonly number[]; leafScale: number },
): void {
  const pts = smoothPasses > 0 ? smoothPolyline2D(rawPts, closed, smoothPasses) : [...rawPts];
  const n = pts.length;
  if (n < (closed ? 3 : 2)) return;

  const coreW = width * 0.82;
  const hw = coreW * 0.5;
  const coreH = height * 0.93;
  const bevelY = Math.min(0.1, coreH * 0.2);
  const bevelIn = Math.min(0.075, hw * 0.28);

  // Smooth mitered right-hand normals R = (-tz, tx) at every station
  const rNormals: { rx: number; rz: number; scale: number }[] = [];
  for (let i = 0; i < n; i++) {
    const prev = pts[closed ? (i - 1 + n) % n : Math.max(0, i - 1)];
    const curr = pts[i];
    const next = pts[closed ? (i + 1) % n : Math.min(n - 1, i + 1)];
    let d1x = curr[0] - prev[0];
    let d1z = curr[1] - prev[1];
    const l1 = Math.hypot(d1x, d1z);
    if (l1 > 1e-6) {
      d1x /= l1;
      d1z /= l1;
    }
    let d2x = next[0] - curr[0];
    let d2z = next[1] - curr[1];
    const l2 = Math.hypot(d2x, d2z);
    if (l2 > 1e-6) {
      d2x /= l2;
      d2z /= l2;
    }
    let tx = l1 > 1e-6 && l2 > 1e-6 ? d1x + d2x : l2 > 1e-6 ? d2x : d1x;
    let tz = l1 > 1e-6 && l2 > 1e-6 ? d1z + d2z : l2 > 1e-6 ? d2z : d1z;
    const tl = Math.hypot(tx, tz) || 1;
    tx /= tl;
    tz /= tl;
    const rx = -tz;
    const rz = tx;
    let scale = 1;
    if (l1 > 1e-6 && l2 > 1e-6) {
      const dot = rx * -d1z + rz * d1x;
      scale = dot > 0.4 ? Math.min(1.35, 1 / dot) : 1.35;
    }
    rNormals.push({ rx, rz, scale });
  }

  const gYs = pts.map(([x, z]) => x3Y(x, z));
  const offPt = (i: number, off: number, y: number): V3 => [
    pts[i][0] + rNormals[i].rx * off * rNormals[i].scale,
    y,
    pts[i][1] + rNormals[i].rz * off * rNormals[i].scale,
  ];

  const segCount = closed ? n : n - 1;
  for (let i = 0; i < segCount; i++) {
    const j = (i + 1) % n;
    const yBotI = gYs[i] - 0.14;
    const yBotJ = gYs[j] - 0.14;
    const yTopI = gYs[i] + bedLift + coreH;
    const yTopJ = gYs[j] + bedLift + coreH;
    const yMidI = yTopI - bevelY;
    const yMidJ = yTopJ - bevelY;

    // +R side wall & beveled shoulder (outward normal +R)
    core.quad(
      offPt(i, hw, yBotI),
      offPt(j, hw, yBotJ),
      offPt(j, hw * 0.96, yMidJ),
      offPt(i, hw * 0.96, yMidI),
    );
    core.quad(
      offPt(i, hw * 0.96, yMidI),
      offPt(j, hw * 0.96, yMidJ),
      offPt(j, hw - bevelIn, yTopJ),
      offPt(i, hw - bevelIn, yTopI),
    );

    // -R side wall & beveled shoulder (outward normal -R)
    core.quad(
      offPt(j, -hw, yBotJ),
      offPt(i, -hw, yBotI),
      offPt(i, -hw * 0.96, yMidI),
      offPt(j, -hw * 0.96, yMidJ),
    );
    core.quad(
      offPt(j, -hw * 0.96, yMidJ),
      offPt(i, -hw * 0.96, yMidI),
      offPt(i, -(hw - bevelIn), yTopI),
      offPt(j, -(hw - bevelIn), yTopJ),
    );

    // Clipped top (+Y) & rooted base (-Y)
    core.quad(
      offPt(i, -(hw - bevelIn), yTopI),
      offPt(i, hw - bevelIn, yTopI),
      offPt(j, hw - bevelIn, yTopJ),
      offPt(j, -(hw - bevelIn), yTopJ),
    );
    core.quad(
      offPt(i, hw, yBotI),
      offPt(i, -hw, yBotI),
      offPt(j, -hw, yBotJ),
      offPt(j, hw, yBotJ),
    );
  }

  if (!closed) {
    // Follow both changes in width at the shoulders. A single trapezoid
    // leaves a wedge of daylight between the end face and each flank.
    for (const i of [0, n - 1]) {
      const side = i === 0 ? hw : -hw;
      const bottom = gYs[i] - 0.14;
      const top = gYs[i] + bedLift + coreH;
      const shoulder = top - bevelY;
      const crown = Math.sign(side) * (hw - bevelIn);
      core.quad(
        offPt(i, -side, bottom), offPt(i, side, bottom),
        offPt(i, side * 0.96, shoulder), offPt(i, -side * 0.96, shoulder),
      );
      core.quad(
        offPt(i, -side * 0.96, shoulder), offPt(i, side * 0.96, shoulder),
        offPt(i, crown, top), offPt(i, -crown, top),
      );
    }
  }

  // Dense fine clipped boxwood leaf cards along both flanks & crown
  for (let i = 0; i < segCount; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % n];
    const dx = b[0] - a[0];
    const dz = b[1] - a[1];
    const len = Math.hypot(dx, dz);
    if (len < 0.04) continue;
    const tx = dx / len;
    const tz = dz / len;
    const rx = -tz;
    const rz = tx;
    const cols = trim?.columns[i] ?? Math.max(1, Math.round(len / 0.19));
    const leafScale = trim?.leafScale ?? 1;

    for (let c = 0; c < cols; c++) {
      const u = (c + 0.5 + range(rng, -0.22, 0.22)) / cols;
      const px = a[0] + dx * u;
      const pz = a[1] + dz * u;
      const bY = x3Y(px, pz) + bedLift;

      // Both side flanks (3 vertical rows of fine overlapping boxwood leaves)
      const sideRows = height > 0.9 ? 4 : 3;
      for (const side of [-1, 1] as const) {
        for (let row = 0; row < sideRows; row++) {
          const hFrac = (row + 0.5 + range(rng, -0.2, 0.2)) / sideRows;
          const ly = bY + height * (0.08 + 0.84 * hFrac);
          const rOff = side * hw * (row === sideRows - 1 ? 0.88 : 0.98);
          const root = v3(px + rx * rOff, ly, pz + rz * rOff);
          const dir = v3(
            rx * side * range(rng, 0.45, 0.95) + tx * range(rng, -0.75, 0.75),
            range(rng, -0.22, 0.62),
            rz * side * range(rng, 0.45, 0.95) + tz * range(rng, -0.75, 0.75),
          );
          addBroadLeafCard(
            leaf,
            root,
            dir,
            range(rng, 0.12, 0.19) * leafScale,
            range(rng, 0.08, 0.13) * leafScale,
            range(rng, -1.1, 1.1),
            0.02,
            range(rng, seedMin, seedMax),
          );
        }
      }

      // Clipped crown top (3 across-width staggered boxwood clusters)
      for (const frac of [-0.6, 0.0, 0.6] as const) {
        const off = frac * hw + range(rng, -0.04, 0.04);
        const root = v3(px + rx * off, bY + height * range(rng, 0.88, 0.97), pz + rz * off);
        const dir = v3(
          rx * range(rng, -0.65, 0.65) + tx * range(rng, -0.75, 0.75),
          range(rng, 0.28, 0.8),
          rz * range(rng, -0.65, 0.65) + tz * range(rng, -0.75, 0.75),
        );
        addBroadLeafCard(
          leaf,
          root,
          dir,
          range(rng, 0.13, 0.2) * leafScale,
          range(rng, 0.09, 0.14) * leafScale,
          range(rng, -1.2, 1.2),
          0.022,
          range(rng, seedMin, seedMax),
        );
      }
    }
  }
}

/** IMG_2444 down the planter and IMG_3202 looking back across the lawn. */
export function buildThujaHedge(core: MeshBuilder, leaf: MeshBuilder, rng: Rng): void {
  const bed = thujaPlanter();
  const [start, end] = bed.s;
  const [near, far] = bed.o;
  const mid = (near + far) / 2;
  const half = (near - far) / 2;
  const turn = end - half;
  const width = (near - far) * 0.8;
  const lift = bed.height - 0.04;
  // Keep leaves inside the path edge and inset both axes at the end.
  // Preserve the previous column counts to keep downstream plant RNG stable.
  buildCurvedClippedHedge(
    core, leaf, rng,
    [cervantesPt(start + bed.wall, mid), cervantesPt((start + end) / 2, mid), cervantesPt(end - bed.wall, mid)],
    width, 1.24, false, lift, 0.16, 0.44, 0, { columns: [17, 16], leafScale: 0.7 },
  );
  // The shorter return meets the main run inside the corner. Its far end
  // behind the pollard remains an estimate.
  buildCurvedClippedHedge(
    core, leaf, rng,
    [cervantesPt(turn, mid), cervantesPt(turn, -3.1), cervantesPt(turn, -4.85)],
    width, 0.94, false, lift, 0.1, 0.34, 0, { columns: [9, 9], leafScale: 0.7 },
  );
}

/**
 * Lush Bird-of-paradise (Strelitzia nicolai / reginae) fan clump (`IMG_3098`):
 * rooted multi-stalk base + arching green petioles + broad tropical paddle-shaped banana-like leaves
 * fanning gracefully outward in a rich layered rosette.
 */
function buildBirdOfParadise(
  stemGreen: MeshBuilder,
  leaf: MeshBuilder,
  rng: Rng,
  x: number,
  z: number,
  scale: number,
  bedLift = 0,
): void {
  const bedY = x3Y(x, z) + bedLift;
  const rootBase = v3(x, bedY - 0.14, z);
  const count = 16;
  for (let i = 0; i < count; i++) {
    const tier = i < 6 ? 0 : i < 12 ? 1 : 2;
    const a = i * 2.39996 + range(rng, -0.22, 0.22);
    const spread = (tier === 0 ? 0.22 : tier === 1 ? 0.52 : 0.76) * scale * range(rng, 0.82, 1.18);
    const stalkH = (tier === 0 ? 1.42 : tier === 1 ? 1.12 : 0.78) * scale * range(rng, 0.86, 1.14);
    const dx = Math.cos(a);
    const dz = Math.sin(a);
    const stalkTop = v3(x + dx * spread, bedY + stalkH, z + dz * spread);
    rod(stemGreen, rootBase, stalkTop, 0.026 * scale, 0.015 * scale, 5);

    // Broad two-segment arching Strelitzia paddle blade (base-to-mid + mid-to-tip)
    const bladeLen = (tier === 0 ? 0.78 : tier === 1 ? 0.88 : 0.74) * scale * range(rng, 0.88, 1.14);
    const bladeW = (0.28 + 0.08 * (1 - tier * 0.2)) * scale * range(rng, 0.88, 1.14);
    const dir1 = v3(dx * 0.82, tier === 0 ? 0.72 : tier === 1 ? 0.42 : 0.16, dz * 0.82).normalize();
    const midPt = stalkTop.clone().addScaledVector(dir1, bladeLen * 0.54);
    const dir2 = v3(dx * 0.94, tier === 0 ? 0.24 : tier === 1 ? -0.14 : -0.36, dz * 0.94).normalize();
    const tint = range(rng, 0.44, 0.82);

    // Inner-half & outer-half broad cupped paddle leaf cards overlapping seamlessly along the midrib
    addBroadLeafCard(leaf, stalkTop, dir1, bladeLen * 0.62, bladeW, range(rng, -0.35, 0.35), 0.045 * scale, tint);
    addBroadLeafCard(leaf, midPt, dir2, bladeLen * 0.58, bladeW * 0.86, range(rng, -0.45, 0.45), 0.035 * scale, tint + 0.04);
  }
}

/**
 * Clipped hedge along an open or closed polyline: shaded inner core + dense rooted twigs & angled leaf tufts.
 * Always rooted `-0.12 m` into ground/bed so it never floats.
 */
function buildClippedHedgeRun(
  core: MeshBuilder,
  bark: MeshBuilder,
  leaf: MeshBuilder,
  rng: Rng,
  pts: P2[],
  width: number,
  height: number,
  closed: boolean,
  bedLift = 0,
  seedMin = 0.14,
  seedMax = 0.38,
  yFn: (x: number, z: number) => number = x3Y,
  plantingLengths?: number[],
): void {
  const segCount = closed ? pts.length : pts.length - 1;
  const coreW = width * 0.76;
  const coreH = height * 0.9;

  for (let i = 0; i < segCount; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    const dx = b[0] - a[0];
    const dz = b[1] - a[1];
    const len = Math.hypot(dx, dz);
    if (len < 0.05) continue;
    const ux = dx / len;
    const uz = dz / len;
    const vx = -uz;
    const vz = ux;

    // Terrain-following inner core chunks every <= 1.2 m
    const chunks = Math.max(1, Math.ceil(len / 1.2));
    for (let c = 0; c < chunks; c++) {
      const t0 = c / chunks;
      const t1 = (c + 1) / chunks;
      const p0x = a[0] + dx * t0;
      const p0z = a[1] + dz * t0;
      const p1x = a[0] + dx * t1;
      const p1z = a[1] + dz * t1;
      const y0Base = yFn(p0x, p0z);
      const y1Base = yFn(p1x, p1z);
      const hw = coreW * 0.5;
      const bot: [V3, V3, V3, V3] = [
        [p0x - vx * hw, y0Base - 0.12, p0z - vz * hw],
        [p1x - vx * hw, y1Base - 0.12, p1z - vz * hw],
        [p1x + vx * hw, y1Base - 0.12, p1z + vz * hw],
        [p0x + vx * hw, y0Base - 0.12, p0z + vz * hw],
      ];
      const top: [V3, V3, V3, V3] = [
        [p0x - vx * hw * 0.94, y0Base + bedLift + coreH, p0z - vz * hw * 0.94],
        [p1x - vx * hw * 0.94, y1Base + bedLift + coreH, p1z - vz * hw * 0.94],
        [p1x + vx * hw * 0.94, y1Base + bedLift + coreH, p1z + vz * hw * 0.94],
        [p0x + vx * hw * 0.94, y0Base + bedLift + coreH, p0z + vz * hw * 0.94],
      ];
      frustum(core, bot, top);
    }

    // Rooted woody inner stems & lush angled leaf tufts along both flanks and crown
    const tuftStep = 0.42;
    const count = Math.max(1, Math.round((plantingLengths?.[i] ?? len) / tuftStep));
    for (let k = 0; k < count; k++) {
      const t = (k + 0.5) / count;
      const wx = a[0] + dx * t + (rng() - 0.5) * 0.06;
      const wz = a[1] + dz * t + (rng() - 0.5) * 0.06;
      const gY = yFn(wx, wz);
      const bY = gY + bedLift;

      // Vertical woody stem anchored inside soil up into the hedge core (never protruding above foliage)
      const stemBase = v3(wx, gY - 0.12, wz);
      const stemTop = v3(wx, bY + height * range(rng, 0.78, 0.88), wz);
      rod(bark, stemBase, stemTop, 0.018, 0.008, 4);

      // Crown tuft
      addFoliageTuft(
        bark,
        leaf,
        rng,
        stemTop.clone(),
        v3((rng() - 0.5) * 0.4, 0.92, (rng() - 0.5) * 0.4).normalize(),
        0.1,
        0.22,
        0.12,
        5,
        seedMin,
        seedMax,
      );

      // Left & right side foliage tufts anchored onto the woody stem
      for (const side of [-1, 1] as const) {
        const midY = bY + height * range(rng, 0.36, 0.72);
        const anchor = v3(wx, midY, wz);
        const outDir = v3(vx * side, range(rng, 0.08, 0.45), vz * side).normalize();
        addFoliageTuft(
          bark,
          leaf,
          rng,
          anchor,
          outDir,
          width * 0.44,
          0.21,
          0.11,
          4,
          seedMin,
          seedMax,
        );
      }
    }
  }
}

/**
 * Seamless circular manicured clipped hedge ring (`IMG_3100`):
 * one continuous smooth `segs`-segment annular inner core with beveled shoulders and ZERO internal
 * segment end-caps (eliminating vertical dark seams), cloaked with dense overlapping outer, inner,
 * and top clipped-hedge leaf clusters with varied leaf orientation.
 */
function buildCircularClippedHedge(
  core: MeshBuilder,
  leaf: MeshBuilder,
  rng: Rng,
  cx: number,
  cz: number,
  radius: number,
  width: number,
  height: number,
  segs = 36,
  bedLift = 0,
  seedMin = 0.14,
  seedMax = 0.4,
): void {
  const coreW = width * 0.84;
  const hw = coreW * 0.5;
  const coreH = height * 0.94;
  const bevelY = Math.min(0.11, coreH * 0.18);
  const bevelIn = Math.min(0.085, hw * 0.24);

  // Precompute shared radial ring stations so adjacent segments share exact edges with zero seams
  const cosA: number[] = [];
  const sinA: number[] = [];
  const gY: number[] = [];
  for (let i = 0; i < segs; i++) {
    const a = (i / segs) * Math.PI * 2;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    cosA.push(ca);
    sinA.push(sa);
    gY.push(x3Y(cx + ca * radius, cz + sa * radius));
  }

  const ringPt = (i: number, r: number, y: number): V3 => [
    cx + cosA[i] * r,
    y,
    cz + sinA[i] * r,
  ];

  const rOutBot = radius + hw;
  const rOutMid = radius + hw * 0.98;
  const rOutTop = radius + hw - bevelIn;
  const rInBot = Math.max(0.2, radius - hw);
  const rInMid = Math.max(0.2, radius - hw * 0.98);
  const rInTop = Math.max(0.2, radius - hw + bevelIn);

  for (let i = 0; i < segs; i++) {
    const j = (i + 1) % segs;
    const yBotI = gY[i] - 0.12;
    const yBotJ = gY[j] - 0.12;
    const yTopI = gY[i] + bedLift + coreH;
    const yTopJ = gY[j] + bedLift + coreH;
    const yMidI = yTopI - bevelY;
    const yMidJ = yTopJ - bevelY;

    // Continuous outer wall + beveled top shoulder (outward normal +R)
    core.quad(
      ringPt(j, rOutBot, yBotJ),
      ringPt(i, rOutBot, yBotI),
      ringPt(i, rOutMid, yMidI),
      ringPt(j, rOutMid, yMidJ),
    );
    core.quad(
      ringPt(j, rOutMid, yMidJ),
      ringPt(i, rOutMid, yMidI),
      ringPt(i, rOutTop, yTopI),
      ringPt(j, rOutTop, yTopJ),
    );

    // Continuous inner wall + beveled top shoulder (inward normal -R)
    core.quad(
      ringPt(i, rInBot, yBotI),
      ringPt(j, rInBot, yBotJ),
      ringPt(j, rInMid, yMidJ),
      ringPt(i, rInMid, yMidI),
    );
    core.quad(
      ringPt(i, rInMid, yMidI),
      ringPt(j, rInMid, yMidJ),
      ringPt(j, rInTop, yTopJ),
      ringPt(i, rInTop, yTopI),
    );

    // Continuous clipped crown top (+Y) & rooted base (-Y)
    core.quad(
      ringPt(i, rInTop, yTopI),
      ringPt(j, rInTop, yTopJ),
      ringPt(j, rOutTop, yTopJ),
      ringPt(i, rOutTop, yTopI),
    );
    core.quad(
      ringPt(j, rInBot, yBotJ),
      ringPt(i, rInBot, yBotI),
      ringPt(i, rOutBot, yBotI),
      ringPt(j, rOutBot, yBotJ),
    );
  }

  // Dense overlapping outer, inner, and top clipped-hedge leaf clusters with varied leaf orientation
  const circum = 2 * Math.PI * radius;
  const leafCols = Math.max(segs * 2, Math.round(circum / 0.21));
  for (let c = 0; c < leafCols; c++) {
    const a = ((c + range(rng, -0.25, 0.25)) / leafCols) * Math.PI * 2;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const tx = -sa;
    const tz = ca;
    const baseY = x3Y(cx + ca * radius, cz + sa * radius) + bedLift;

    // 3 vertical bands of outer clipped-hedge leaves wrapping smoothly around the manicured face
    for (let row = 0; row < 3; row++) {
      const hFrac = (row + 0.5 + range(rng, -0.18, 0.18)) / 3;
      const ly = baseY + height * (0.14 + 0.78 * hFrac);
      const rSurf = radius + hw * (row === 2 ? 0.88 : 0.96);
      const root = v3(cx + ca * rSurf, ly, cz + sa * rSurf);
      for (let b = 0; b < 2; b++) {
        const tangTilt = range(rng, -0.85, 0.85);
        const dir = v3(
          ca * range(rng, 0.45, 0.95) + tx * tangTilt,
          range(rng, -0.25, 0.65),
          sa * range(rng, 0.45, 0.95) + tz * tangTilt,
        );
        addBroadLeafCard(
          leaf,
          root,
          dir,
          range(rng, 0.16, 0.24),
          range(rng, 0.11, 0.16),
          range(rng, -1.1, 1.1),
          range(rng, 0.015, 0.035),
          range(rng, seedMin, seedMax),
        );
      }
    }

    // 2 vertical bands along the inner wall facing the island bed
    for (let row = 0; row < 2; row++) {
      const ly = baseY + height * (0.34 + 0.42 * row + range(rng, -0.06, 0.06));
      const rSurf = Math.max(0.2, radius - hw * 0.94);
      const root = v3(cx + ca * rSurf, ly, cz + sa * rSurf);
      const tangTilt = range(rng, -0.75, 0.75);
      const dir = v3(
        -ca * range(rng, 0.45, 0.9) + tx * tangTilt,
        range(rng, -0.15, 0.55),
        -sa * range(rng, 0.45, 0.9) + tz * tangTilt,
      );
      addBroadLeafCard(
        leaf,
        root,
        dir,
        range(rng, 0.16, 0.23),
        range(rng, 0.11, 0.16),
        range(rng, -1.0, 1.0),
        0.025,
        range(rng, seedMin, seedMax),
      );
    }

    // 3 across-width staggered clipped-top foliage clusters so the crown is lush & seamless
    for (const rOff of [-hw * 0.62, 0.0, hw * 0.62] as const) {
      const rPos = radius + rOff + range(rng, -0.05, 0.05);
      const root = v3(
        cx + ca * rPos,
        baseY + height * range(rng, 0.88, 0.96),
        cz + sa * rPos,
      );
      const dir = v3(
        ca * range(rng, -0.65, 0.65) + tx * range(rng, -0.75, 0.75),
        range(rng, 0.28, 0.78),
        sa * range(rng, -0.65, 0.65) + tz * range(rng, -0.75, 0.75),
      );
      addBroadLeafCard(
        leaf,
        root,
        dir,
        range(rng, 0.17, 0.25),
        range(rng, 0.12, 0.17),
        range(rng, -1.2, 1.2),
        0.025,
        range(rng, seedMin, seedMax),
      );
    }
  }
}

/**
 * Leafy Mediterranean shade tree:
 * rooted trunk (-0.18 m), spreading scaffold limbs, secondary branches, and attached leaf sprays.
 */
function buildBroadleafTree(
  bark: MeshBuilder,
  leaf: MeshBuilder,
  rng: Rng,
  x: number,
  z: number,
  height: number,
  crownSpread: number,
  seedMin: number,
  seedMax: number,
  trunkR = 0.24,
  leaderCount = 5,
  baseY?: number,
): void {
  const groundY = baseY ?? x3Y(x, z);
  const crotchH = height * range(rng, 0.34, 0.42);
  const root = v3(x, groundY - 0.18, z);
  const midTrunk = v3(
    x + range(rng, -0.14, 0.14),
    groundY + crotchH * 0.55,
    z + range(rng, -0.14, 0.14),
  );
  const crotch = v3(
    x + range(rng, -0.22, 0.22),
    groundY + crotchH,
    z + range(rng, -0.22, 0.22),
  );
  rod(bark, root, midTrunk, trunkR * 1.15, trunkR * 0.92, 8);
  rod(bark, midTrunk, crotch, trunkR * 0.92, trunkR * 0.74, 8);

  for (let i = 0; i < leaderCount; i++) {
    const a = (i / leaderCount) * Math.PI * 2 + range(rng, -0.35, 0.35);
    const reach1 = crownSpread * range(rng, 0.35, 0.56);
    const rise1 = (height - crotchH) * range(rng, 0.44, 0.65);
    const elbow = crotch
      .clone()
      .add(v3(Math.cos(a) * reach1, rise1, Math.sin(a) * reach1));
    rod(bark, crotch, elbow, trunkR * 0.52, trunkR * 0.32, 7);

    // 3 spreading sub-limbs per scaffold leader
    for (let j = 0; j < 3; j++) {
      const ba = a + (j - 1) * 0.65 + range(rng, -0.22, 0.22);
      const bReach = crownSpread * range(rng, 0.32, 0.55);
      const bRise = (height - crotchH) * range(rng, 0.18, 0.46);
      const tip = elbow
        .clone()
        .add(v3(Math.cos(ba) * bReach, bRise, Math.sin(ba) * bReach));
      rod(bark, elbow, tip, trunkR * 0.28, trunkR * 0.11, 5);

      // 4 twigs radiating from each sub-limb tip, each carrying attached leaf clusters
      for (let k = 0; k < 4; k++) {
        const ta = ba + (k - 1.5) * 0.85 + rng() * 0.3;
        const tDir = v3(Math.cos(ta), range(rng, -0.15, 0.58), Math.sin(ta)).normalize();
        const twigAnchor = elbow.clone().lerp(tip, 0.55 + 0.45 * (k / 3));
        addFoliageTuft(
          bark,
          leaf,
          rng,
          twigAnchor,
          tDir,
          range(rng, 0.65, 1.15),
          range(rng, 0.42, 0.68),
          range(rng, 0.24, 0.38),
          7,
          seedMin,
          seedMax,
        );
      }
    }
  }
}

/**
 * Towering golden-ochre autumn London Plane tree (`IMG_3124`, `IMG_3118`, `IMG_3119`):
 * sturdy spreading scaffold + 4 secondary limbs per leader + tertiary branch tips richly clothed
 * in 3x denser billowing golden-amber & warm ochre broad foliage cards (`vPSeed = 1.55..1.98`,
 * `0.45-0.75 m` overlapping 3D-angled leaf clusters) that overhang the road and forecourt wall.
 */
function buildAutumnPlaneTree(
  bark: MeshBuilder,
  leaf: MeshBuilder,
  rng: Rng,
  x: number,
  z: number,
  height: number,
  crownSpread: number,
  trunkR = 0.34,
): void {
  const groundY = x3Y(x, z);
  const crotchH = height * range(rng, 0.33, 0.39);
  const root = v3(x, groundY - 0.22, z);
  const midTrunk = v3(
    x + range(rng, -0.12, 0.12),
    groundY + crotchH * 0.54,
    z + range(rng, -0.12, 0.12),
  );
  const crotch = v3(
    x + range(rng, -0.18, 0.18),
    groundY + crotchH,
    z + range(rng, -0.18, 0.18),
  );
  rod(bark, root, midTrunk, trunkR * 1.18, trunkR * 0.94, 8);
  rod(bark, midTrunk, crotch, trunkR * 0.94, trunkR * 0.78, 8);

  /** Emit a dense billowing rosette of broad 3D-angled golden autumn plane-leaf cards. */
  const addGoldenCluster = (center: Vector3, radius: number, count: number): void => {
    for (let m = 0; m < count; m++) {
      const az = m * 2.39996 + rng() * 0.65;
      const elev = range(rng, -0.45, 0.72);
      const rOff = radius * range(rng, 0.08, 0.68);
      const cosE = Math.cos(elev);
      const dir = v3(Math.cos(az) * cosE, Math.sin(elev), Math.sin(az) * cosE);
      const anchor = center.clone().addScaledVector(dir, rOff);
      const cardDir = dir
        .clone()
        .add(v3(range(rng, -0.35, 0.35), range(rng, -0.25, 0.42), range(rng, -0.35, 0.35)));
      const cardLen = range(rng, 0.45, 0.75);
      const cardWid = cardLen * range(rng, 0.68, 0.86);
      addBroadLeafCard(
        leaf,
        anchor,
        cardDir,
        cardLen,
        cardWid,
        range(rng, -1.25, 1.25),
        cardLen * range(rng, 0.08, 0.18),
        range(rng, 1.55, 1.98),
      );
    }
  };

  const leaderCount = 7;
  for (let i = 0; i < leaderCount; i++) {
    const a = (i / leaderCount) * Math.PI * 2 + range(rng, -0.24, 0.24);
    const isUpper = i % 3 === 0;
    const reach1 = crownSpread * range(rng, isUpper ? 0.3 : 0.42, isUpper ? 0.5 : 0.64);
    const rise1 = (height - crotchH) * range(rng, isUpper ? 0.48 : 0.28, isUpper ? 0.68 : 0.52);
    const elbow = crotch
      .clone()
      .add(v3(Math.cos(a) * reach1, rise1, Math.sin(a) * reach1));
    rod(bark, crotch, elbow, trunkR * 0.54, trunkR * 0.32, 7);

    // 4 spreading secondary limbs per primary scaffold
    for (let j = 0; j < 4; j++) {
      const ba = a + (j - 1.5) * 0.54 + range(rng, -0.18, 0.18);
      const bReach = crownSpread * range(rng, 0.32, 0.56);
      const bRise = (height - crotchH) * range(rng, isUpper ? 0.16 : 0.04, isUpper ? 0.44 : 0.34);
      const secTip = elbow
        .clone()
        .add(v3(Math.cos(ba) * bReach, bRise, Math.sin(ba) * bReach));
      // Keep overhanging boughs comfortably above road clearance
      secTip.y = Math.max(groundY + 4.35, secTip.y);
      rod(bark, elbow, secTip, trunkR * 0.28, trunkR * 0.11, 5);

      // Rich mid-branch billowing leaf cluster
      const midPt = elbow.clone().lerp(secTip, 0.58);
      addGoldenCluster(midPt, 0.95, 10);

      // 3 tertiary twigs radiating from each secondary limb, each heavily laden with golden leaf sprays
      for (let k = 0; k < 3; k++) {
        const ta = ba + (k - 1) * 0.72 + range(rng, -0.22, 0.22);
        const tLen = range(rng, 0.85, 1.45);
        const tRise = range(rng, -0.18, 0.78);
        const twigAnchor = elbow.clone().lerp(secTip, 0.7 + 0.3 * (k / 2));
        const tertTip = twigAnchor
          .clone()
          .add(v3(Math.cos(ta) * tLen, tRise, Math.sin(ta) * tLen));
        tertTip.y = Math.max(groundY + 4.15, tertTip.y);
        rod(bark, twigAnchor, tertTip, 0.036, 0.012, 4);
        addGoldenCluster(tertTip, 1.05, 14);
      }
    }
  }

  // Upper crown billowing dome clusters so the top silhouette glows solidly against the sky (IMG_3118)
  const crownCenterY = groundY + height * 0.76;
  for (let d = 0; d < 18; d++) {
    const a = d * 2.39996 + rng() * 0.4;
    const ringR = crownSpread * range(rng, 0.14, 0.72);
    const domeY =
      crownCenterY + (1.0 - (ringR / (crownSpread * 0.85)) * 0.55) * height * 0.19 + range(rng, -0.4, 0.45);
    addGoldenCluster(v3(x + Math.cos(a) * ringR, domeY, z + Math.sin(a) * ringR), 1.15, 10);
  }
}

/**
 * Smooth Catmull-Rom lofted organic trunk/branch mesh with parallel-transported cross-sections
 * and smooth per-vertex normals — ZERO flat-shaded hexagonal prisms or segmented kinks.
 */
function addSmoothCurvedLimb(
  bark: MeshBuilder,
  pts: readonly Vector3[],
  radii: readonly number[],
  sides: number,
  subdivs = 3,
  furrowAmp = 0,
  phase = 0,
): void {
  if (pts.length < 2) return;

  // Sample smooth Catmull-Rom spine & radii
  const spine: Vector3[] = [];
  const rads: number[] = [];
  const nCtrl = pts.length;
  for (let i = 0; i + 1 < nCtrl; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(nCtrl - 1, i + 2)];
    const r0 = radii[Math.max(0, i - 1)];
    const r1 = radii[i];
    const r2 = radii[i + 1];
    const r3 = radii[Math.min(nCtrl - 1, i + 2)];
    const steps = i === nCtrl - 2 ? subdivs + 1 : subdivs;
    for (let s = 0; s < steps; s++) {
      const t = s / subdivs;
      const t2 = t * t;
      const t3 = t2 * t;
      const cr = (a: number, b: number, c: number, d: number) =>
        0.5 *
        (2 * b +
          (-a + c) * t +
          (2 * a - 5 * b + 4 * c - d) * t2 +
          (-a + 3 * b - 3 * c + d) * t3);
      spine.push(v3(cr(p0.x, p1.x, p2.x, p3.x), cr(p0.y, p1.y, p2.y, p3.y), cr(p0.z, p1.z, p2.z, p3.z)));
      rads.push(Math.max(0.004, cr(r0, r1, r2, r3)));
    }
  }

  const m = spine.length;
  const cols = sides + 1;
  const tangents: Vector3[] = [];
  for (let j = 0; j < m; j++) {
    const prev = spine[Math.max(0, j - 1)];
    const next = spine[Math.min(m - 1, j + 1)];
    tangents.push(next.clone().sub(prev).normalize());
  }

  // Parallel-transported right-handed frame (U x V = +T)
  const us: Vector3[] = [];
  const vs: Vector3[] = [];
  const t0 = tangents[0];
  const ref0 = Math.abs(t0.y) > 0.92 ? v3(1, 0, 0) : v3(0, 1, 0);
  let uCur = t0.clone().cross(ref0).normalize();
  for (let j = 0; j < m; j++) {
    const tj = tangents[j];
    const proj = uCur.clone().addScaledVector(tj, -uCur.dot(tj));
    uCur = proj.lengthSq() > 1e-8 ? proj.normalize() : tj.clone().cross(Math.abs(tj.y) > 0.9 ? v3(1, 0, 0) : v3(0, 1, 0)).normalize();
    const vj = tj.clone().cross(uCur).normalize();
    us.push(uCur.clone());
    vs.push(vj);
  }

  // Ring positions & smooth outward normals
  const ringPos: V3[][] = [];
  const ringNor: V3[][] = [];
  const ringDist: number[] = [0];
  for (let j = 1; j < m; j++) {
    ringDist.push(ringDist[j - 1] + spine[j].distanceTo(spine[j - 1]));
  }

  for (let j = 0; j < m; j++) {
    const frac = j / Math.max(1, m - 1);
    const dr =
      j === 0
        ? rads[1] - rads[0]
        : j === m - 1
          ? rads[m - 1] - rads[m - 2]
          : (rads[j + 1] - rads[j - 1]) * 0.5;
    const ds =
      j === 0
        ? Math.max(1e-4, ringDist[1] - ringDist[0])
        : j === m - 1
          ? Math.max(1e-4, ringDist[m - 1] - ringDist[m - 2])
          : Math.max(1e-4, (ringDist[j + 1] - ringDist[j - 1]) * 0.5);
    const slope = dr / ds;
    const posRow: V3[] = [];
    const norRow: V3[] = [];
    for (let i = 0; i <= sides; i++) {
      const a = (i / sides) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const radial = us[j].clone().multiplyScalar(ca).addScaledVector(vs[j], sa);
      const furrow =
        furrowAmp > 0
          ? 1.0 +
            furrowAmp *
              (0.62 * Math.sin(a * 5 + phase + frac * 4.2) +
                0.38 * Math.cos(a * 3 - phase * 1.3 + frac * 6.5))
          : 1.0;
      const rr = rads[j] * furrow;
      const p = spine[j].clone().addScaledVector(radial, rr);
      const n = radial.clone().addScaledVector(tangents[j], -slope).normalize();
      posRow.push(xyz(p));
      norRow.push(xyz(n));
    }
    ringPos.push(posRow);
    ringNor.push(norRow);
  }

  const startIdx = bark.vertexCount;
  for (let j = 0; j < m; j++) {
    const vCoord = ringDist[j];
    for (let i = 0; i <= sides; i++) {
      bark.vertex(ringPos[j][i], ringNor[j][i], (i / sides) * (2 * Math.PI * rads[j]), vCoord);
    }
  }
  for (let j = 0; j + 1 < m; j++) {
    for (let i = 0; i < sides; i++) {
      const v00 = startIdx + j * cols + i;
      const v01 = startIdx + j * cols + i + 1;
      const v10 = startIdx + (j + 1) * cols + i;
      const v11 = startIdx + (j + 1) * cols + i + 1;
      bark.tri(v00, v01, v11);
      bark.tri(v00, v11, v10);
    }
  }

  // Smooth rounded end caps
  const capEnd = (ringIdx: number, isEnd: boolean): void => {
    const nVec = isEnd ? tangents[ringIdx] : tangents[ringIdx].clone().negate();
    const nArr = xyz(nVec);
    const tipCenter = spine[ringIdx]
      .clone()
      .addScaledVector(nVec, isEnd ? rads[ringIdx] * 0.25 : 0);
    const cIdx = bark.vertex(xyz(tipCenter), nArr, 0, 0);
    const baseRim = bark.vertexCount;
    for (let i = 0; i < sides; i++) {
      bark.vertex(ringPos[ringIdx][i], nArr, 0, 0);
    }
    for (let i = 0; i < sides; i++) {
      const iNext = (i + 1) % sides;
      if (isEnd) bark.tri(cIdx, baseRim + i, baseRim + iNext);
      else bark.tri(cIdx, baseRim + iNext, baseRim + i);
    }
  };
  capEnd(0, false);
  capEnd(m - 1, true);
}

/** Smooth gnarled bulbous pollard knuckle/burl with organic callus swells and clusters of fine woody shoots/twigs. */
function addPollardBurl(
  bark: MeshBuilder,
  rng: Rng,
  neck: Vector3,
  axis: Vector3,
  neckR: number,
  burlR: number,
  shootCount: number,
): void {
  const dir = axis.clone().normalize();
  const p0 = neck.clone();
  const p1 = neck.clone().addScaledVector(dir, 0.1);
  const p2 = neck.clone().addScaledVector(dir, 0.23);
  const p3 = neck.clone().addScaledVector(dir, 0.34);
  const p4 = neck.clone().addScaledVector(dir, 0.41);
  // Smooth 14-segment gnarled bulbous pollard club head
  addSmoothCurvedLimb(
    bark,
    [p0, p1, p2, p3, p4],
    [neckR, burlR * 0.96, burlR * 1.12, burlR * 0.88, burlR * 0.34],
    14,
    2,
    0.1,
    rng() * Math.PI * 2,
  );

  // 5 organic rounded callus swells around the pollard knuckle shoulder
  for (let l = 0; l < 5; l++) {
    const a = (l / 5) * Math.PI * 2 + range(rng, -0.28, 0.28);
    const lobBase = p2.clone().add(v3(Math.cos(a) * burlR * 0.32, -0.03, Math.sin(a) * burlR * 0.32));
    const lobMid = lobBase
      .clone()
      .add(v3(Math.cos(a) * burlR * 0.56, range(rng, 0.02, 0.09), Math.sin(a) * burlR * 0.56));
    const lobTip = lobMid.clone().add(v3(Math.cos(a) * burlR * 0.22, 0.05, Math.sin(a) * burlR * 0.22));
    addSmoothCurvedLimb(bark, [lobBase, lobMid, lobTip], [burlR * 0.46, burlR * 0.4, burlR * 0.14], 10, 2, 0.08, l);
  }

  // Dense clusters of fine dark woody shoots & forked winter twigs sprouting from the pollard crown (IMG_3202/2444)
  for (let s = 0; s < shootCount; s++) {
    const a = (s / shootCount) * Math.PI * 2 + range(rng, -0.32, 0.32);
    const rOff = burlR * range(rng, 0.22, 0.68);
    const sRoot = p3
      .clone()
      .add(v3(Math.cos(a) * rOff, range(rng, -0.05, 0.04), Math.sin(a) * rOff));
    const sLen = range(rng, 0.22, 0.42);
    const out = range(rng, 0.06, 0.18);
    const sMid = sRoot
      .clone()
      .add(v3(Math.cos(a) * out * 0.68, sLen * 0.52, Math.sin(a) * out * 0.68));
    const sTip = sMid
      .clone()
      .add(
        v3(
          Math.cos(a + range(rng, -0.3, 0.3)) * out * 0.36,
          sLen * 0.48,
          Math.sin(a + range(rng, -0.3, 0.3)) * out * 0.36,
        ),
      );
    const rBase = range(rng, 0.02, 0.03);
    addSmoothCurvedLimb(bark, [sRoot, sMid, sTip], [rBase, rBase * 0.58, 0.007], 8, 2);

    // Fine lateral winter twiglet forking off the shoot
    if (s % 2 === 0) {
      const fa = a + (s % 4 === 0 ? 0.65 : -0.65);
      const fLen = range(rng, 0.14, 0.24);
      const fTip = sMid
        .clone()
        .add(v3(Math.cos(fa) * fLen * 0.55, fLen * 0.84, Math.sin(fa) * fLen * 0.55));
      addSmoothCurvedLimb(bark, [sMid, sMid.clone().lerp(fTip, 0.55), fTip], [rBase * 0.55, rBase * 0.35, 0.006], 6, 1);
    }
  }
}

/**
 * Iconic Cervantes east mouth bare-forked pollarded mulberry tree (`IMG_3202`, `IMG_2444`):
 * smooth 16-segment curved organic trunk with flared root buttresses & bark furrow modulation,
 * 4 organically curved diverging boughs (12-segment smooth lofted limbs), gnarled bulbous pollard
 * knuckles, and dense clusters of fine dark woody shoots/twigs — ZERO angular hexagonal prisms.
 */
function buildCervantesPollardedTree(
  bark: MeshBuilder,
  rng: Rng,
  x: number,
  z: number,
): void {
  const groundY = x3Y(x, z);
  const pt = (dx: number, dy: number, dz: number): Vector3 => v3(x + dx, groundY + dy, z + dz);

  // 1. Smooth 16-segment curved organic trunk with gentle natural S-lean & bark furrows
  const trunkPts = [
    pt(0.0, -0.2, 0.0),
    pt(0.014, 0.16, -0.01),
    pt(0.044, 0.66, -0.026),
    pt(0.056, 1.24, -0.016),
    pt(0.02, 1.76, 0.016),
    pt(-0.02, 2.18, 0.028),
  ];
  const trunkRadii = [0.3, 0.236, 0.204, 0.194, 0.21, 0.242];
  addSmoothCurvedLimb(bark, trunkPts, trunkRadii, 16, 3, 0.055, 0.4);

  // 5 smooth fluted root-flare buttresses gripping the lawn cleanly
  for (let r = 0; r < 5; r++) {
    const a = (r / 5) * Math.PI * 2 + range(rng, -0.22, 0.22);
    const rBot = pt(Math.cos(a) * 0.26, -0.18, Math.sin(a) * 0.26);
    const rMid = pt(Math.cos(a) * 0.18, 0.12, Math.sin(a) * 0.18);
    const rTop = pt(Math.cos(a) * 0.09, 0.48, Math.sin(a) * 0.09);
    addSmoothCurvedLimb(bark, [rBot, rMid, rTop], [0.105, 0.078, 0.032], 10, 2);
  }

  // Smooth gnarled crotch boss + small healed bark knot on trunk side (IMG_3202)
  const crotch = trunkPts[trunkPts.length - 1];
  addSmoothCurvedLimb(
    bark,
    [pt(-0.08, 1.84, 0.05), pt(-0.22, 1.96, 0.1), pt(-0.28, 2.02, 0.12)],
    [0.082, 0.056, 0.024],
    10,
    2,
    0.08,
    1.1,
  );

  // 2. Four organically curved diverging boughs (12-segment smooth lofted limbs + gnarled pollard knuckles)
  // Bough 1: tall dominant right-leaning curved bough with high twin fork (h ~ 4.4 m, IMG_3202/2444)
  const bough1 = [
    crotch.clone().add(v3(0.04, -0.04, -0.02)),
    pt(0.24, 2.66, -0.15),
    pt(0.42, 3.2, -0.27),
    pt(0.48, 3.68, -0.34),
    pt(0.46, 4.04, -0.34),
  ];
  addSmoothCurvedLimb(bark, bough1, [0.158, 0.136, 0.122, 0.114, 0.124], 12, 3, 0.05, 0.9);
  addPollardBurl(bark, rng, bough1[4], v3(0.06, 1.0, -0.05), 0.124, 0.182, 8);
  // Secondary twin fork off Bough 1
  const bough1Fork = [
    bough1[2].clone(),
    pt(0.64, 3.38, -0.18),
    pt(0.79, 3.68, -0.09),
  ];
  addSmoothCurvedLimb(bark, bough1Fork, [0.106, 0.092, 0.1], 12, 2, 0.06, 2.1);
  addPollardBurl(bark, rng, bough1Fork[2], v3(0.26, 0.95, 0.14), 0.1, 0.154, 7);

  // Bough 2: tall left-centre curving upright bough (h ~ 4.3 m, IMG_3202)
  const bough2 = [
    crotch.clone().add(v3(-0.04, -0.04, 0.02)),
    pt(-0.24, 2.62, 0.14),
    pt(-0.38, 3.16, 0.25),
    pt(-0.44, 3.64, 0.3),
    pt(-0.4, 3.98, 0.29),
  ];
  addSmoothCurvedLimb(bark, bough2, [0.152, 0.132, 0.118, 0.11, 0.12], 12, 3, 0.05, 1.7);
  addPollardBurl(bark, rng, bough2[4], v3(-0.08, 1.0, 0.06), 0.12, 0.176, 8);

  // Bough 3: lower sweeping outer-left elbow bough branching cleanly from lower crotch/Bough 2 (IMG_3202 left silhouette)
  const bough3 = [
    crotch.clone().add(v3(-0.1, 0.08, 0.06)),
    pt(-0.46, 2.64, 0.28),
    pt(-0.76, 3.0, 0.45),
    pt(-0.84, 3.44, 0.49),
  ];
  addSmoothCurvedLimb(bark, bough3, [0.122, 0.102, 0.092, 0.1], 12, 3, 0.06, 2.8);
  addPollardBurl(bark, rng, bough3[3], v3(-0.18, 0.98, 0.12), 0.1, 0.152, 7);

  // Bough 4: rear-depth curving bough for full 3D silhouette from both X3A and X3B
  const bough4 = [
    crotch.clone().add(v3(-0.02, 0.0, -0.04)),
    pt(-0.08, 2.74, -0.34),
    pt(-0.14, 3.28, -0.56),
    pt(-0.12, 3.72, -0.62),
  ];
  addSmoothCurvedLimb(bark, bough4, [0.132, 0.112, 0.1, 0.108], 12, 3, 0.05, 3.6);
  addPollardBurl(bark, rng, bough4[3], v3(-0.04, 0.98, -0.18), 0.108, 0.156, 7);
}

/**
 * Tall Norfolk Island Pine (Araucaria heterophylla) at (-56.5, 44.0), h = 13.5 m (`IMG_3098`).
 * Smooth tapered trunk + 19 densely tiered horizontal whorls of continuous feathered green pine
 * bough fronds & upturned lateral needle cordlets — NO sparse floating dark triangle dots.
 */
function buildNorfolkPine(
  bark: MeshBuilder,
  core: MeshBuilder,
  leaf: MeshBuilder,
  rng: Rng,
  x: number,
  z: number,
  height: number,
): void {
  const groundY = x3Y(x, z);
  // Smooth 12-sided straight tapered coastal pine trunk
  const trunkPts = [
    v3(x, groundY - 0.2, z),
    v3(x, groundY + height * 0.35, z),
    v3(x, groundY + height * 0.72, z),
    v3(x, groundY + height, z),
  ];
  addSmoothCurvedLimb(bark, trunkPts, [0.3, 0.22, 0.12, 0.028], 12, 3);

  // 19 closely stacked horizontal-to-upturned whorls from 2.4 m to apex forming the crisp pyramidal silhouette (IMG_3098)
  const whorls = 19;
  for (let w = 0; w < whorls; w++) {
    const frac = w / (whorls - 1);
    const wy = groundY + lerp(2.4, height - 0.18, frac);
    // Natural conical Araucaria silhouette tapering cleanly to the spire top
    const tierR = lerp(3.45, 0.38, Math.pow(frac, 0.9));
    const branches = w < 7 ? 8 : w < 14 ? 7 : 6;
    const rotOffset = w * 0.68;

    // Continuous dark-green inner whorl needle collar around the trunk
    for (let c = 0; c < 6; c++) {
      const ca = rotOffset + (c / 6) * Math.PI * 2 + range(rng, -0.18, 0.18);
      const collarRoot = v3(x + Math.cos(ca) * 0.14, wy - 0.04, z + Math.sin(ca) * 0.14);
      const collarDir = v3(Math.cos(ca) * 0.85, 0.52, Math.sin(ca) * 0.85);
      addBroadLeafCard(
        leaf,
        collarRoot,
        collarDir,
        lerp(0.64, 0.28, frac),
        lerp(0.24, 0.13, frac),
        range(rng, -0.45, 0.45),
        0.035,
        range(rng, 0.08, 0.24),
      );
    }

    for (let b = 0; b < branches; b++) {
      const a = rotOffset + (b / branches) * Math.PI * 2 + range(rng, -0.07, 0.07);
      const dx = Math.cos(a);
      const dz = Math.sin(a);
      const px = -dz;
      const pz = dx;
      const p0 = v3(x, wy, z);
      const pMid = v3(x + dx * tierR * 0.56, wy - tierR * 0.06, z + dz * tierR * 0.56);
      const pTip = v3(x + dx * tierR, wy + tierR * 0.19, z + dz * tierR);

      // Woody inner branch spine + continuous feathered green bough needle-core wrapping the branch
      rod(bark, p0, pMid, lerp(0.052, 0.02, frac), lerp(0.032, 0.012, frac), 5);
      rod(
        core,
        p0.clone().lerp(pMid, 0.18),
        pMid.clone().add(v3(0, 0.03, 0)),
        lerp(0.14, 0.06, frac),
        lerp(0.11, 0.045, frac),
        6,
      );
      rod(
        core,
        pMid.clone().add(v3(0, 0.03, 0)),
        pTip.clone().add(v3(0, 0.04, 0)),
        lerp(0.11, 0.045, frac),
        lerp(0.042, 0.018, frac),
        6,
      );

      // Continuous dense feathered green pine bough fronds closely spaced along the entire bough
      const steps = Math.max(5, Math.round(tierR * 4.2));
      for (let s = 1; s <= steps; s++) {
        const u = s / steps;
        const anchor =
          u < 0.56
            ? p0.clone().lerp(pMid, u / 0.56)
            : pMid.clone().lerp(pTip, (u - 0.56) / 0.44);
        const env = lerp(1.0, 0.58, u * 0.72) * lerp(1.0, 0.48, frac);

        for (const sideSign of [-1, 1] as const) {
          // Lateral feathered Araucaria bough frond sweeping forward-outward at ~40 deg
          const latDir = v3(
            dx * 0.64 + px * sideSign * 0.74,
            range(rng, 0.24, 0.58),
            dz * 0.64 + pz * sideSign * 0.74,
          );
          addBroadLeafCard(
            leaf,
            anchor,
            latDir,
            range(rng, 0.34, 0.48) * env,
            range(rng, 0.14, 0.2) * env,
            range(rng, -0.55, 0.55),
            0.03,
            range(rng, 0.08, 0.3),
          );
          // Upturned cord-like secondary pine shootlet giving crisp horizontal layered tier density
          const upDir = v3(
            dx * 0.42 + px * sideSign * 0.46,
            range(rng, 0.72, 1.08),
            dz * 0.42 + pz * sideSign * 0.46,
          );
          addBroadLeafCard(
            leaf,
            anchor.clone().add(v3(0, 0.03, 0)),
            upDir,
            range(rng, 0.24, 0.36) * env,
            range(rng, 0.11, 0.16) * env,
            range(rng, -0.7, 0.7),
            0.025,
            range(rng, 0.1, 0.34),
          );
        }
      }

      // Feathered upturned terminal pine brush tuft at bough tip
      for (let k = 0; k < 4; k++) {
        const tipDir = v3(
          dx * 0.78 + px * (k - 1.5) * 0.36,
          range(rng, 0.55, 0.98),
          dz * 0.78 + pz * (k - 1.5) * 0.36,
        );
        addBroadLeafCard(
          leaf,
          pTip,
          tipDir,
          lerp(0.38, 0.2, frac),
          lerp(0.15, 0.09, frac),
          range(rng, -0.45, 0.45),
          0.025,
          range(rng, 0.1, 0.32),
        );
      }
    }
  }

  // Crisp feathered upright terminal Araucaria spire plume (IMG_3098)
  const apexBase = v3(x, groundY + height - 0.22, z);
  rod(core, apexBase, apexBase.clone().add(v3(0, 0.65, 0)), 0.075, 0.014, 6);
  for (let p = 0; p < 10; p++) {
    const a = p * 2.39996 + rng() * 0.22;
    const pRoot = apexBase.clone().add(v3(Math.cos(a) * 0.05, p * 0.06, Math.sin(a) * 0.05));
    const pDir = v3(Math.cos(a) * 0.32, 1.0, Math.sin(a) * 0.32);
    addBroadLeafCard(
      leaf,
      pRoot,
      pDir,
      range(rng, 0.26, 0.38),
      range(rng, 0.1, 0.15),
      range(rng, -0.45, 0.45),
      0.02,
      range(rng, 0.08, 0.28),
    );
  }
}

/**
 * Tapered 10-sided irregular Mediterranean cypress foliage column rooted `-0.22 m` into soil
 * (`IMG_3125`, `IMG_3124`, `IMG_3129`). Builds an organic undulating dark-green volume tapering
 * smoothly to a rounded-pointed crown, dressed in fine 0.55x feathery Mediterranean cypress
 * needle cards (`vPSeed = 0.10..0.46`) — zero giant flat triangular polygons up close.
 */
function buildCypressColumn(
  core: MeshBuilder,
  leaf: MeshBuilder,
  rng: Rng,
  x: number,
  z: number,
  height: number,
  radius: number,
  roadNx: number,
  roadNz: number,
): void {
  const groundY = x3Y(x, z);
  const leanX = range(rng, -0.07, 0.07);
  const leanZ = range(rng, -0.07, 0.07);
  const phase = rng() * Math.PI * 2;

  // 10-sided irregular undulating tapered cypress core with smooth rounded-pointed crown
  const sides = 10;
  const fracs = [0.0, 0.16, 0.38, 0.58, 0.75, 0.87, 0.94];
  const radEnv = [0.94, 0.98, 0.94, 0.82, 0.64, 0.38, 0.18];

  const rings: V3[][] = [];
  for (let r = 0; r < fracs.length; r++) {
    const f = fracs[r];
    const wy = r === 0 ? groundY - 0.22 : groundY + height * f;
    const cx = x + leanX * f;
    const cz = z + leanZ * f;
    const baseR = radius * radEnv[r];
    const ring: V3[] = [];
    for (let s = 0; s < sides; s++) {
      const a = (s / sides) * Math.PI * 2 + phase * 0.25;
      const lump =
        1.0 +
        0.08 * Math.sin(a * 2 + phase + f * 3.1) +
        0.05 * Math.cos(a * 3 - phase * 1.4 + f * 4.5);
      const rr = baseR * lump;
      ring.push([cx + Math.cos(a) * rr, wy, cz + Math.sin(a) * rr]);
    }
    rings.push(ring);
  }

  for (let r = 0; r + 1 < rings.length; r++) {
    const bot = rings[r];
    const top = rings[r + 1];
    for (let s = 0; s < sides; s++) {
      const sNext = (s + 1) % sides;
      core.quad(bot[sNext], bot[s], top[s], top[sNext]);
    }
  }
  const apexPos: V3 = [x + leanX * 0.97, groundY + height * 0.97, z + leanZ * 0.97];
  const topRing = rings[rings.length - 1];
  const apexN: V3 = [0, 1, 0];
  const apexIdx = core.vertex(apexPos, apexN, 0, 0);
  for (let s = 0; s < sides; s++) {
    const sNext = (s + 1) % sides;
    const iA = core.vertex(topRing[sNext], apexN, 0, 0);
    const iB = core.vertex(topRing[s], apexN, 0, 0);
    core.tri(apexIdx, iA, iB);
  }

  // Fine 0.55x feathery Mediterranean cypress needle cards (extra lush on road-facing flank)
  const tiers = 12;
  for (let t = 0; t < tiers; t++) {
    const frac = 0.06 + (t / (tiers - 1)) * 0.88;
    const wy = groundY + height * frac;
    const cx = x + leanX * frac;
    const cz = z + leanZ * frac;
    const env =
      frac < 0.36
        ? lerp(0.95, 0.98, frac / 0.36)
        : lerp(0.98, 0.22, Math.pow((frac - 0.36) / 0.64, 1.25));
    const rTier = radius * env;

    const slots = 8;
    for (let k = 0; k < slots; k++) {
      const a = phase + t * 0.48 + (k / slots) * Math.PI * 2 + range(rng, -0.18, 0.18);
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const roadDot = ca * roadNx + sa * roadNz;
      const frondCount = roadDot > -0.15 ? 4 : 1;
      const anchor = v3(cx + ca * rTier * 0.9, wy, cz + sa * rTier * 0.9);
      const tx = -sa;
      const tz = ca;

      for (let f = 0; f < frondCount; f++) {
        const fRoot = anchor
          .clone()
          .add(
            v3(
              tx * range(rng, -0.16, 0.16) + ca * range(rng, -0.04, 0.05),
              range(rng, -0.2, 0.22),
              tz * range(rng, -0.16, 0.16) + sa * range(rng, -0.04, 0.05),
            ),
          );
        const fDir = v3(
          ca * range(rng, 0.36, 0.72) + tx * range(rng, -0.34, 0.34),
          range(rng, 0.65, 1.08),
          sa * range(rng, 0.36, 0.72) + tz * range(rng, -0.34, 0.34),
        );
        // 0.55x finer feathery cypress needle scale (0.23..0.37 m instead of giant 0.42..0.68 m triangles)
        const fLen = lerp(0.37, 0.23, frac) * range(rng, 0.84, 1.18);
        const fWid = fLen * range(rng, 0.44, 0.58);
        addBroadLeafCard(
          leaf,
          fRoot,
          fDir,
          fLen,
          fWid,
          range(rng, -0.75, 0.75),
          fLen * 0.09,
          range(rng, 0.1, 0.46),
        );
      }
    }
  }

  // Fine feathery cypress crown tufts (0.55x scale, rounded organic tops)
  const crownBase = v3(x + leanX * 0.94, groundY + height * 0.92, z + leanZ * 0.94);
  for (let p = 0; p < 12; p++) {
    const a = p * 2.39996 + rng() * 0.35;
    const rOff = radius * range(rng, 0.06, 0.24);
    const root = crownBase
      .clone()
      .add(v3(Math.cos(a) * rOff, range(rng, -0.14, 0.16), Math.sin(a) * rOff));
    const dir = v3(
      Math.cos(a) * range(rng, 0.28, 0.55),
      range(rng, 0.75, 1.05),
      Math.sin(a) * range(rng, 0.28, 0.55),
    );
    const len = range(rng, 0.23, 0.33);
    addBroadLeafCard(
      leaf,
      root,
      dir,
      len,
      len * range(rng, 0.46, 0.6),
      range(rng, -0.8, 0.8),
      len * 0.09,
      range(rng, 0.12, 0.44),
    );
  }
}

/**
 * Traditional Villacana dark-green iron lantern post bolted with a square baseplate
 * (`IMG_3202`, `IMG_3131`).
 */
function buildLanternPost(
  mats: X3Mats,
  batch: (mat: Material) => MeshBuilder,
  x: number,
  z: number,
  height: number,
  kerbLift = 0,
): void {
  const iron = batch(mats.base.ironGreen);
  const steel = batch(mats.base.steel);
  const opal = batch(mats.base.ceramicWhite);
  const baseY = x3Y(x, z) + kerbLift;

  // Rooted subterranean anchor & square bolted baseplate
  rod(iron, v3(x, baseY - 0.18 - kerbLift, z), v3(x, baseY + 0.04, z), 0.075, 0.075, 8);
  obox6(iron, x, z, 1, 0, -0.14, 0.14, -0.14, 0.14, baseY - 0.02, baseY + 0.035);
  for (const bx of [-0.1, 0.1]) {
    for (const bz of [-0.1, 0.1]) {
      rod(steel, v3(x + bx, baseY + 0.03, z + bz), v3(x + bx, baseY + 0.055, z + bz), 0.012, 0.012, 6);
    }
  }

  // Stepped pedestal & tapered column
  const postTop = baseY + height - 0.56;
  rod(iron, v3(x, baseY + 0.035, z), v3(x, baseY + 0.52, z), 0.095, 0.068, 10);
  rod(iron, v3(x, baseY + 0.52, z), v3(x, postTop, z), 0.056, 0.038, 10);
  // Decorative collar ring
  rod(iron, v3(x, baseY + 0.49, z), v3(x, baseY + 0.55, z), 0.088, 0.078, 10);

  // Hexagonal carriage lantern head
  const collarTop = postTop + 0.09;
  const glassTop = collarTop + 0.28;
  const roofTop = glassTop + 0.19;
  rod(iron, v3(x, postTop, z), v3(x, collarTop, z), 0.065, 0.14, 6);
  rod(opal, v3(x, collarTop, z), v3(x, glassTop, z), 0.135, 0.195, 6);
  // 6 vertical corner mullions framing the opal lantern glass
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    rod(
      iron,
      v3(x + Math.cos(a) * 0.142, collarTop, z + Math.sin(a) * 0.142),
      v3(x + Math.cos(a) * 0.202, glassTop, z + Math.sin(a) * 0.202),
      0.011,
      0.011,
      4,
    );
  }
  rod(iron, v3(x, glassTop, z), v3(x, roofTop, z), 0.25, 0.025, 6);
  rod(iron, v3(x, roofTop, z), v3(x, roofTop + 0.08, z), 0.024, 0.008, 6);
}

/**
 * Smooth 20-segment red-and-white cylindrical safety bollard (`IMG_3131`, `IMG_3098`)
 * with beveled domed top and clean vertical UV mapping (`u <= 1.0`, `v = 0..1`) so
 * `mats.redStripe` renders crisp horizontal red-white-red bands.
 */
function buildRedWhiteBollard(
  mats: X3Mats,
  batch: (mat: Material) => MeshBuilder,
  x: number,
  z: number,
  height = 0.87,
): void {
  const stripe = batch(mats.redStripe);
  const dark = batch(mats.base.ironBlack);
  const baseY = x3Y(x, z);

  // Smooth 20-segment dark steel anchor base collar rooted -0.14 m into paving
  buildSmoothLathe(
    dark,
    x,
    baseY,
    z,
    [
      [0.094, -0.14],
      [0.092, 0.015],
      [0.086, 0.035],
      [0.075, 0.045],
    ],
    20,
    1.0,
    0.2,
  );

  // Smooth 20-segment cylinder with beveled domed top (u = 0..1 <= 1.0, v = 0..1 base to top)
  const r = 0.074;
  buildSmoothLathe(
    stripe,
    x,
    baseY,
    z,
    [
      [r, 0.01],
      [r, height * 0.34],
      [r, height * 0.69],
      [r, height - 0.042],
      [r * 0.94, height - 0.022],
      [r * 0.72, height - 0.007],
      [r * 0.36, height],
      [0.0, height + 0.004],
    ],
    20,
    1.0,
    height,
  );
}

/**
 * Entry / exit car-park boom barrier (`IMG_3131`, `picasso_car_park.json`):
 * white drive cabinet + red cap at pivot, red/white striped boom arm at h = 0.95 m
 * (with `uv.x >= 2.0` along the entire boom length so `redStripe` renders crisp alternating stripes),
 * red steel square rest post with V-fork cradle and black photocell box.
 */
function buildBarrier(
  mats: X3Mats,
  batch: (mat: Material) => MeshBuilder,
  pivot: P2,
  restPost: P2,
  raisedAngleDeg = 0,
): void {
  const white = batch(mats.base.painted);
  const red = batch(mats.base.lifeRing);
  const stripe = batch(mats.redStripe);
  const dark = batch(mats.base.ironBlack);
  const steel = batch(mats.base.steel);

  const dx = restPost[0] - pivot[0];
  const dz = restPost[1] - pivot[1];
  const len = Math.hypot(dx, dz) || 1;
  const ux = dx / len;
  const uz = dz / len;

  const pivY = x3Y(pivot[0], pivot[1]);
  const restY = x3Y(restPost[0], restPost[1]);

  // Pivot housing cabinet (white painted body, dark steel plinth, red cap)
  obox6(dark, pivot[0], pivot[1], ux, uz, -0.21, 0.21, -0.19, 0.19, pivY - 0.12, pivY + 0.08);
  obox6(white, pivot[0], pivot[1], ux, uz, -0.19, 0.19, -0.17, 0.17, pivY + 0.08, pivY + 1.04);
  obox6(red, pivot[0], pivot[1], ux, uz, -0.2, 0.2, -0.18, 0.18, pivY + 1.04, pivY + 1.12);
  // Boom hub flange on cabinet side
  rod(
    steel,
    v3(pivot[0] - uz * 0.17, pivY + 0.95, pivot[1] + ux * 0.17),
    v3(pivot[0] - uz * 0.25, pivY + 0.95, pivot[1] + ux * 0.25),
    0.075,
    0.068,
    12,
  );

  // Red-and-white striped boom arm: map uv.x from 2.0..(2.0 + armLen) so isBoom (> 1.2) is active along 100% of boom
  const vx = -uz;
  const vz = ux;
  const armOffset = 0.21;
  const armStart = v3(pivot[0] + vx * armOffset + ux * 0.05, pivY + 0.95, pivot[1] + vz * armOffset + uz * 0.05);
  const armEnd = v3(restPost[0] + vx * armOffset - ux * 0.02, restY + 0.95, restPost[1] + vz * armOffset - uz * 0.02);
  const armLen = armStart.distanceTo(armEnd);
  const hubX = pivot[0] + vx * armOffset;
  const hubY = pivY + 0.95;
  const hubZ = pivot[1] + vz * armOffset;
  const rad = (raisedAngleDeg * Math.PI) / 180;
  const cosA = Math.cos(rad);
  const sinA = Math.sin(rad);
  const slopeY = raisedAngleDeg > 0 ? 0 : (restY - pivY) / Math.max(0.1, armLen);
  const armPt = (a: number, h: number, s: number): V3 => [
    hubX + ux * (a * cosA - h * sinA) + vx * s,
    hubY + a * sinA + h * cosA + a * slopeY,
    hubZ + uz * (a * cosA - h * sinA) + vz * s,
  ];
  const u0 = 2.0;
  const u1 = 2.0 + armLen + 0.04;
  const b00 = armPt(-0.04, -0.045, -0.024);
  const b10 = armPt(armLen, -0.045, -0.024);
  const b11 = armPt(armLen, -0.045, 0.024);
  const b01 = armPt(-0.04, -0.045, 0.024);
  const t00 = armPt(-0.04, 0.045, -0.024);
  const t10 = armPt(armLen, 0.045, -0.024);
  const t11 = armPt(armLen, 0.045, 0.024);
  const t01 = armPt(-0.04, 0.045, 0.024);
  // +v, -v, +y, -y long faces carry u = 2.0..2.0+armLen for crisp alternating boom stripes
  stripe.quadUV(b01, b11, t11, t01, [u0, 0], [u1, 0], [u1, 0.09], [u0, 0.09]);
  stripe.quadUV(b10, b00, t00, t10, [u1, 0], [u0, 0], [u0, 0.09], [u1, 0.09]);
  stripe.quadUV(t01, t11, t10, t00, [u0, 0], [u1, 0], [u1, 0.05], [u0, 0.05]);
  stripe.quadUV(b00, b10, b11, b01, [u0, 0], [u1, 0], [u1, 0.05], [u0, 0.05]);
  // End caps (+u tip, -u hub)
  stripe.quadUV(b11, b10, t10, t11, [u1, 0], [u1 + 0.05, 0], [u1 + 0.05, 0.09], [u1, 0.09]);
  stripe.quadUV(b00, b01, t01, t00, [u0, 0], [u0 + 0.05, 0], [u0 + 0.05, 0.09], [u0, 0.09]);

  // Red steel square rest post with bolted steel baseplate, V-cradle fork & black photocell box
  const rx = restPost[0] + vx * armOffset;
  const rz = restPost[1] + vz * armOffset;
  const rBaseY = x3Y(rx, rz);
  obox6(steel, rx, rz, ux, uz, -0.11, 0.11, -0.11, 0.11, rBaseY - 0.1, rBaseY + 0.025);
  obox6(red, rx, rz, ux, uz, -0.04, 0.04, -0.04, 0.04, rBaseY + 0.025, rBaseY + 0.91);
  // V-fork arms cradling the boom
  rod(red, v3(rx, rBaseY + 0.9, rz), v3(rx + vx * 0.075, rBaseY + 1.03, rz + vz * 0.075), 0.018, 0.014, 6);
  rod(red, v3(rx, rBaseY + 0.9, rz), v3(rx - vx * 0.075, rBaseY + 1.03, rz - vz * 0.075), 0.018, 0.014, 6);
  // Black photocell box facing the pivot cabinet
  obox6(dark, rx, rz, ux, uz, -0.09, -0.04, -0.04, 0.04, rBaseY + 0.52, rBaseY + 0.64);
}

/**
 * Sleek smooth-shaded modern European hatchback/sedan/SUV placed at an exact `ParkedCarSpec`
 * from `./plan.ts` so visual vehicles match collision 100%, with smooth averaged vertex normals
 * across curved body panels, rounder bonnet & curved roofline, smooth tinted greenhouse, crisp
 * wheel arches, recessed headlights & red taillights, outward-facing wing mirrors, and strictly
 * BLANK white number plates.
 */
function buildParkedCar(
  mats: X3Mats,
  batch: (mat: Material) => MeshBuilder,
  car: ParkedCarSpec,
): void {
  const paint = batch(mats.carPaint);
  const glass = batch(mats.carGlass);
  const tyre = batch(mats.tyre);
  const steel = batch(mats.base.steel);
  const dark = batch(mats.base.ironBlack);
  const head = batch(mats.base.ceramicWhite);
  const tail = batch(mats.base.lifeRing);

  const L = car.length;
  const W = car.width;
  const H = car.height;
  const ux = Math.cos(car.angle);
  const uz = Math.sin(car.angle);
  const vx = -uz;
  const vz = ux;

  // Pitch body naturally with the car-park asphalt slope between rear and front axles
  const axle = L * 0.31;
  const yRear = x3Y(car.x - ux * axle, car.z - uz * axle);
  const yFront = x3Y(car.x + ux * axle, car.z + uz * axle);
  const gAt = (a: number): number => lerp(yRear, yFront, a / (2 * axle) + 0.5);
  const pt = (a: number, y: number, c: number): V3 => [
    car.x + ux * a + vx * c,
    gAt(a) + y,
    car.z + uz * a + vz * c,
  ];
  const quad4 = (a0: number, a1: number, c0: number, c1: number, y: number): [V3, V3, V3, V3] => [
    pt(a0, y, c0),
    pt(a1, y, c0),
    pt(a1, y, c1),
    pt(a0, y, c1),
  ];

  /**
   * Loft a sequence of symmetric cross-section rings from rear (-u) to front (+u)
   * with smooth area-weighted vertex normals across all curved side/top panels.
   */
  const loftSmoothRings = (b: MeshBuilder, rings: V3[][], capBottom = true): void => {
    const kCount = rings.length;
    const mCount = rings[0].length;
    // Accumulate smooth outward area-weighted normals across the open perimeter m = 0..mCount-1
    const accN: [number, number, number][][] = Array.from({ length: kCount }, () =>
      Array.from({ length: mCount }, () => [0, 0, 0]),
    );
    const addFaceN = (k: number, m: number, mNext: number): void => {
      const a = rings[k + 1][m];
      const d0 = rings[k][m];
      const d1 = rings[k + 1][mNext];
      const e1x = d0[0] - a[0];
      const e1y = d0[1] - a[1];
      const e1z = d0[2] - a[2];
      const e2x = d1[0] - a[0];
      const e2y = d1[1] - a[1];
      const e2z = d1[2] - a[2];
      const nx = e1y * e2z - e1z * e2y;
      const ny = e1z * e2x - e1x * e2z;
      const nz = e1x * e2y - e1y * e2x;
      for (const [kk, mm] of [
        [k + 1, m],
        [k, m],
        [k, mNext],
        [k + 1, mNext],
      ] as const) {
        accN[kk][mm][0] += nx;
        accN[kk][mm][1] += ny;
        accN[kk][mm][2] += nz;
      }
    };
    for (let k = 0; k + 1 < kCount; k++) {
      for (let m = 0; m + 1 < mCount; m++) {
        addFaceN(k, m, m + 1);
      }
    }

    // Emit smooth shaded hull vertices & triangles
    const startIdx = b.vertexCount;
    for (let k = 0; k < kCount; k++) {
      for (let m = 0; m < mCount; m++) {
        const n = accN[k][m];
        const l = Math.hypot(n[0], n[1], n[2]) || 1;
        b.vertex(rings[k][m], [n[0] / l, n[1] / l, n[2] / l], k / Math.max(1, kCount - 1), m / Math.max(1, mCount - 1));
      }
    }
    for (let k = 0; k + 1 < kCount; k++) {
      for (let m = 0; m + 1 < mCount; m++) {
        const iA = startIdx + (k + 1) * mCount + m;
        const iB = startIdx + k * mCount + m;
        const iC = startIdx + k * mCount + (m + 1);
        const iD = startIdx + (k + 1) * mCount + (m + 1);
        b.tri(iA, iB, iC);
        b.tri(iA, iC, iD);
      }
    }

    // Separate flat underbody strip connecting mCount - 1 -> 0 (keeps lower rocker crease sharp)
    if (capBottom) {
      for (let k = 0; k + 1 < kCount; k++) {
        b.quad(rings[k + 1][mCount - 1], rings[k][mCount - 1], rings[k][0], rings[k + 1][0]);
      }
    }

    // Smoothly rounded rear (-u) and front (+u) end caps
    const capRing = (ring: V3[], isFront: boolean): void => {
      let sx = 0;
      let sy = 0;
      let sz = 0;
      for (const p of ring) {
        sx += p[0];
        sy += p[1];
        sz += p[2];
      }
      const center: V3 = [sx / mCount, sy / mCount, sz / mCount];
      const n: V3 = isFront ? [ux, 0, uz] : [-ux, 0, -uz];
      const cIdx = b.vertex(center, n, 0, 0);
      const rimStart = b.vertexCount;
      for (let m = 0; m < mCount; m++) {
        const kIdx = isFront ? kCount - 1 : 0;
        const sn = accN[kIdx][m];
        const sl = Math.hypot(sn[0], sn[1], sn[2]) || 1;
        // Blend 65% axial cap normal + 35% side normal for soft rounded bumper nose/tail highlights
        let bx = n[0] * 0.65 + (sn[0] / sl) * 0.35;
        let by = n[1] * 0.65 + (sn[1] / sl) * 0.35;
        let bz = n[2] * 0.65 + (sn[2] / sl) * 0.35;
        const bl = Math.hypot(bx, by, bz) || 1;
        b.vertex(ring[m], [bx / bl, by / bl, bz / bl], 0, 0);
      }
      for (let m = 0; m < mCount; m++) {
        const mNext = (m + 1) % mCount;
        if (isFront) b.tri(cIdx, rimStart + m, rimStart + mNext);
        else b.tri(cIdx, rimStart + mNext, rimStart + m);
      }
    };
    capRing(rings[0], false);
    capRing(rings[kCount - 1], true);
  };

  /** Build a 12-point symmetric sculpted rounded cross-section ring at longitudinal station `a`. */
  const bodySection = (
    a: number,
    yBot: number,
    cBot: number,
    ySill: number,
    cSill: number,
    yMid: number,
    cMid: number,
    yBelt: number,
    cBelt: number,
    yShoulder: number,
    cShoulder: number,
    yCrown: number,
    cCrown: number,
  ): V3[] => [
    pt(a, yBot, -cBot),
    pt(a, ySill, -cSill),
    pt(a, yMid, -cMid),
    pt(a, yBelt, -cBelt),
    pt(a, yShoulder, -cShoulder),
    pt(a, yCrown, -cCrown),
    pt(a, yCrown, cCrown),
    pt(a, yShoulder, cShoulder),
    pt(a, yBelt, cBelt),
    pt(a, yMid, cMid),
    pt(a, ySill, cSill),
    pt(a, yBot, cBot),
  ];

  const isSuv = H > 1.53;
  const isHatch = H <= 1.47;
  const wheelR = isSuv ? 0.325 : 0.295;
  const wheelW = 0.2;
  const hw = W * 0.5;
  const hl = L * 0.5;
  const sillY = isSuv ? 0.24 : 0.2;
  const beltY = isSuv ? 0.92 : 0.83;
  const hoodTopY = isSuv ? 0.86 : 0.76;
  const noseTopY = isSuv ? 0.66 : 0.57;
  const rearDeckY = isSuv ? 0.92 : isHatch ? 0.86 : 0.81;

  // 1. Smooth 18-sided tyres + crisp dark wheel-arch housings & outer flares + metallic alloy rims
  for (const axSign of [-1, 1] as const) {
    const a = axSign * axle;
    const wy = gAt(a) + wheelR;
    for (const side of [-1, 1] as const) {
      const cOut = side * (hw - 0.018);
      const cIn = cOut - side * wheelW;
      const pIn = v3(car.x + ux * a + vx * cIn, wy, car.z + uz * a + vz * cIn);
      const pOut = v3(car.x + ux * a + vx * cOut, wy, car.z + uz * a + vz * cOut);
      rod(tyre, pIn, pOut, wheelR, wheelR, 18);
      // Recessed dark wheel-well cavity & crisp wheel-arch lip hugging the tyre
      const wellOut = cOut + side * 0.016;
      const wellIn = cIn - side * 0.035;
      rod(
        dark,
        v3(car.x + ux * a + vx * wellIn, wy + 0.022, car.z + uz * a + vz * wellIn),
        v3(car.x + ux * a + vx * wellOut, wy + 0.022, car.z + uz * a + vz * wellOut),
        wheelR * 1.13,
        wheelR * 1.09,
        16,
      );
      // Metallic silver multi-ring alloy rim dish + inner dark brake hub
      const pRimIn = v3(car.x + ux * a + vx * (cOut - side * 0.006), wy, car.z + uz * a + vz * (cOut - side * 0.006));
      const pRimOut = v3(car.x + ux * a + vx * (cOut + side * 0.015), wy, car.z + uz * a + vz * (cOut + side * 0.015));
      rod(steel, pRimIn, pRimOut, wheelR * 0.68, wheelR * 0.6, 16);
      const pCapOut = v3(car.x + ux * a + vx * (cOut + side * 0.022), wy, car.z + uz * a + vz * (cOut + side * 0.022));
      rod(dark, pRimOut, pCapOut, wheelR * 0.22, wheelR * 0.16, 10);
    }
  }

  // 2. Recessed dark underbody pan & rocker sill shadow skirt
  frustum(
    dark,
    quad4(-hl + 0.14, hl - 0.14, -hw + 0.16, hw - 0.16, sillY - 0.04),
    quad4(-hl + 0.1, hl - 0.1, -hw + 0.1, hw - 0.1, sillY + 0.08),
  );

  // 3. Smooth-shaded sculpted 10-station modern European lower body (rounded bumper, curved bonnet, soft shoulders)
  paint.seed = car.seed;
  const cowlA = hl * 0.43;
  const rearDeckA = isHatch || isSuv ? -hl + 0.28 : -hl * 0.64;
  const hoodMid1 = lerp(cowlA, hl - 0.22, 0.38);
  const hoodMid2 = lerp(cowlA, hl - 0.16, 0.74);

  const lowerSections: V3[][] = [
    // Softly rounded rear bumper tail
    bodySection(
      -hl,
      sillY + 0.1,
      hw * 0.64,
      sillY + 0.17,
      hw * 0.76,
      0.52,
      hw * 0.81,
      rearDeckY - 0.16,
      hw * 0.78,
      rearDeckY - 0.06,
      hw * 0.7,
      rearDeckY - 0.03,
      hw * 0.48,
    ),
    // Rear bumper wrap corner
    bodySection(
      -hl + 0.13,
      sillY + 0.03,
      hw * 0.82,
      sillY + 0.09,
      hw * 0.93,
      0.55,
      hw * 0.97,
      rearDeckY - 0.09,
      hw * 0.94,
      rearDeckY - 0.01,
      hw * 0.86,
      rearDeckY + 0.02,
      hw * 0.66,
    ),
    // Rear quarter shoulder
    bodySection(
      rearDeckA,
      sillY,
      hw * 0.89,
      sillY + 0.06,
      hw * 0.97,
      0.56,
      hw,
      beltY - 0.08,
      hw * 0.98,
      beltY,
      hw * 0.91,
      beltY + 0.03,
      hw * 0.72,
    ),
    // Rear door sculpted flank
    bodySection(
      lerp(rearDeckA, cowlA, 0.34),
      sillY,
      hw * 0.9,
      sillY + 0.06,
      hw * 0.98,
      0.55,
      hw,
      beltY - 0.08,
      hw * 0.98,
      beltY,
      hw * 0.91,
      beltY + 0.025,
      hw * 0.74,
    ),
    // Front door sculpted flank
    bodySection(
      lerp(rearDeckA, cowlA, 0.72),
      sillY,
      hw * 0.9,
      sillY + 0.06,
      hw * 0.98,
      0.55,
      hw,
      beltY - 0.08,
      hw * 0.97,
      beltY - 0.01,
      hw * 0.9,
      beltY + 0.02,
      hw * 0.72,
    ),
    // Windscreen cowl / front fender arch
    bodySection(
      cowlA,
      sillY,
      hw * 0.89,
      sillY + 0.06,
      hw * 0.97,
      0.54,
      hw,
      hoodTopY - 0.06,
      hw * 0.96,
      hoodTopY + 0.01,
      hw * 0.88,
      hoodTopY + 0.055,
      hw * 0.62,
    ),
    // Upper curved bonnet slope
    bodySection(
      hoodMid1,
      sillY + 0.01,
      hw * 0.88,
      sillY + 0.07,
      hw * 0.96,
      0.51,
      hw * 0.98,
      lerp(hoodTopY, noseTopY, 0.3) - 0.05,
      hw * 0.93,
      lerp(hoodTopY, noseTopY, 0.28),
      hw * 0.84,
      lerp(hoodTopY, noseTopY, 0.24) + 0.048,
      hw * 0.56,
    ),
    // Lower curved bonnet crest rounding down into front grille
    bodySection(
      hoodMid2,
      sillY + 0.02,
      hw * 0.84,
      sillY + 0.08,
      hw * 0.92,
      0.47,
      hw * 0.94,
      lerp(hoodTopY, noseTopY, 0.74) - 0.04,
      hw * 0.88,
      lerp(hoodTopY, noseTopY, 0.74) + 0.01,
      hw * 0.78,
      lerp(hoodTopY, noseTopY, 0.72) + 0.045,
      hw * 0.5,
    ),
    // Rounded front bumper shoulder
    bodySection(
      hl - 0.13,
      sillY + 0.04,
      hw * 0.76,
      sillY + 0.1,
      hw * 0.86,
      0.44,
      hw * 0.89,
      noseTopY - 0.02,
      hw * 0.82,
      noseTopY + 0.025,
      hw * 0.72,
      noseTopY + 0.04,
      hw * 0.44,
    ),
    // Smoothly curved modern nose apex
    bodySection(
      hl,
      sillY + 0.09,
      hw * 0.58,
      sillY + 0.15,
      hw * 0.69,
      0.41,
      hw * 0.74,
      noseTopY - 0.07,
      hw * 0.68,
      noseTopY - 0.03,
      hw * 0.58,
      noseTopY - 0.015,
      hw * 0.34,
    ),
  ];
  loftSmoothRings(paint, lowerSections, true);

  // 4. Smoothly curved modern tinted cabin greenhouse + arched painted roof crown + A/B/C pillars
  const roofFrontA = hl * 0.06;
  const roofBackA = isSuv ? -hl + 0.34 : isHatch ? -hl + 0.42 : -hl * 0.44;
  const roofMidA = lerp(roofBackA, roofFrontA, 0.52);
  const glassRearA = isSuv ? -hl + 0.14 : isHatch ? -hl + 0.16 : -hl * 0.64;
  const glassFrontA = cowlA - 0.01;
  const glassBotHW = hw * 0.88;
  const roofRailHW = hw * 0.69;
  const roofCrownHW = hw * 0.5;
  const roofRailY = H - 0.06;

  // Smooth curved multi-station tinted cabin greenhouse (replaces angular 4-corner glass box!)
  const glassSection = (a: number, yBot: number, yMid: number, yTop: number, cBot: number, cMid: number, cTop: number): V3[] => [
    pt(a, yBot, -cBot),
    pt(a, yMid, -cMid),
    pt(a, yTop, -cTop),
    pt(a, yTop, cTop),
    pt(a, yMid, cMid),
    pt(a, yBot, cBot),
  ];
  const gMidY = lerp(beltY, roofRailY, 0.54);
  const gMidHW = lerp(glassBotHW, roofRailHW, 0.46) + 0.025;
  loftSmoothRings(
    glass,
    [
      glassSection(glassRearA, beltY - 0.02, beltY + 0.04, beltY + 0.08, glassBotHW * 0.82, glassBotHW * 0.78, glassBotHW * 0.7),
      glassSection(lerp(glassRearA, roofBackA, 0.65), beltY - 0.02, lerp(beltY, roofRailY, 0.48), lerp(beltY, roofRailY, 0.82), glassBotHW * 0.94, gMidHW * 0.94, roofRailHW * 0.96),
      glassSection(roofBackA + 0.06, beltY - 0.02, gMidY, roofRailY - 0.008, glassBotHW, gMidHW, roofRailHW),
      glassSection(roofMidA, beltY - 0.02, gMidY + 0.01, roofRailY + 0.006, glassBotHW, gMidHW + 0.01, roofRailHW + 0.008),
      glassSection(roofFrontA - 0.04, beltY - 0.02, gMidY, roofRailY - 0.01, glassBotHW * 0.98, gMidHW * 0.98, roofRailHW * 0.98),
      glassSection(lerp(roofFrontA, glassFrontA, 0.58), beltY - 0.02, lerp(beltY, roofRailY, 0.36), lerp(beltY, roofRailY, 0.56), glassBotHW * 0.94, glassBotHW * 0.86, roofRailHW * 0.95),
      glassSection(glassFrontA, beltY - 0.02, beltY + 0.03, beltY + 0.06, glassBotHW * 0.84, glassBotHW * 0.78, glassBotHW * 0.68),
    ],
    false,
  );

  // Smoothly arched curved painted roof crown over the greenhouse (smooth vertex normals!)
  const roofSection = (a: number, yRail: number, yCrown: number, cRail: number, cCrown: number): V3[] => [
    pt(a, yRail - 0.018, -cRail),
    pt(a, yRail, -cRail * 0.94),
    pt(a, lerp(yRail, yCrown, 0.68), -lerp(cRail, cCrown, 0.55)),
    pt(a, yCrown, -cCrown),
    pt(a, yCrown, cCrown),
    pt(a, lerp(yRail, yCrown, 0.68), lerp(cRail, cCrown, 0.55)),
    pt(a, yRail, cRail * 0.94),
    pt(a, yRail - 0.018, cRail),
  ];
  loftSmoothRings(
    paint,
    [
      roofSection(roofBackA - 0.04, roofRailY - 0.018, H - 0.038, roofRailHW * 0.98, roofCrownHW * 0.92),
      roofSection(roofBackA + 0.18, roofRailY + 0.002, H - 0.006, roofRailHW + 0.014, roofCrownHW + 0.02),
      roofSection(roofMidA, roofRailY + 0.012, H + 0.008, roofRailHW + 0.018, roofCrownHW + 0.025),
      roofSection(roofFrontA - 0.16, roofRailY + 0.004, H - 0.008, roofRailHW + 0.012, roofCrownHW + 0.015),
      roofSection(roofFrontA + 0.04, roofRailY - 0.02, H - 0.044, roofRailHW * 0.97, roofCrownHW * 0.9),
    ],
    true,
  );

  // Sculpted A-pillars, slim dark B-pillars, curved C-pillars, and outward-facing beveled wing mirrors
  for (const side of [-1, 1] as const) {
    const cABot = side * (glassBotHW * 0.85);
    const cATop = side * (roofRailHW * 0.96);
    const cBot = side * (glassBotHW * 0.96);
    const cTop = side * (roofRailHW * 0.98);
    rod(paint, v3(...pt(glassFrontA, beltY - 0.01, cABot)), v3(...pt(roofFrontA, roofRailY, cATop)), 0.032, 0.026, 8);
    const bA = lerp(roofBackA, roofFrontA, 0.5);
    rod(dark, v3(...pt(bA, beltY - 0.01, cBot)), v3(...pt(bA, roofRailY, cTop)), 0.03, 0.026, 8);
    rod(paint, v3(...pt(glassRearA + 0.05, beltY - 0.01, cBot)), v3(...pt(roofBackA + 0.04, roofRailY, cTop)), 0.052, 0.042, 8);

    // Compact beveled wing mirror — strictly ordered min/max across c so side = -1 faces cleanly outward!
    const mA = cowlA - 0.16;
    const mRoot = v3(...pt(mA, beltY + 0.01, side * (hw * 0.91)));
    const mOut = v3(...pt(mA - 0.03, beltY + 0.048, side * (hw + 0.1)));
    rod(dark, mRoot, mOut, 0.016, 0.014, 6);
    const mc0Bot = Math.min(side * (hw + 0.03), side * (hw + 0.14));
    const mc1Bot = Math.max(side * (hw + 0.03), side * (hw + 0.14));
    const mc0Top = Math.min(side * (hw + 0.045), side * (hw + 0.125));
    const mc1Top = Math.max(side * (hw + 0.045), side * (hw + 0.125));
    frustum(
      paint,
      quad4(mA - 0.08, mA + 0.02, mc0Bot, mc1Bot, beltY + 0.018),
      quad4(mA - 0.06, mA + 0.01, mc0Top, mc1Top, beltY + 0.095),
    );
  }

  // 5. Recessed dark front air intake, upper grille, recessed wraparound headlights/taillights & BLANK white plates
  frustum(
    dark,
    quad4(hl - 0.09, hl - 0.002, -0.44, 0.44, sillY + 0.08),
    quad4(hl - 0.1, hl + 0.004, -0.4, 0.4, sillY + 0.18),
  );
  frustum(
    dark,
    quad4(hl - 0.09, hl + 0.005, -0.33, 0.33, noseTopY - 0.155),
    quad4(hl - 0.11, hl - 0.008, -0.3, 0.3, noseTopY - 0.055),
  );

  for (const side of [-1, 1] as const) {
    const innerC = side * 0.33;
    const fCornerC = side * (hw * 0.77);
    const fWrapC = side * (hw * 0.95);
    const cMinF = Math.min(innerC, fCornerC);
    const cMaxF = Math.max(innerC, fCornerC);
    const hlBot = noseTopY - 0.135;
    const hlTop = noseTopY - 0.048;

    // Dark recessed headlamp housing bezel
    frustum(
      dark,
      quad4(hl - 0.11, hl + 0.002, cMinF, cMaxF, hlBot - 0.014),
      quad4(hl - 0.13, hl - 0.012, cMinF, cMaxF, hlTop + 0.014),
    );
    // Recessed clear swept headlight lens (front strip + wraparound fender corner)
    const hlFrontBot =
      side > 0
        ? [pt(hl + 0.008, hlBot, innerC), pt(hl - 0.045, hlBot + 0.01, fCornerC)]
        : [pt(hl - 0.045, hlBot + 0.01, fCornerC), pt(hl + 0.008, hlBot, innerC)];
    const hlFrontTop =
      side > 0
        ? [pt(hl - 0.012, hlTop, innerC), pt(hl - 0.07, hlTop + 0.015, fCornerC)]
        : [pt(hl - 0.07, hlTop + 0.015, fCornerC), pt(hl - 0.012, hlTop, innerC)];
    head.quad(hlFrontBot[1], hlFrontBot[0], hlFrontTop[0], hlFrontTop[1]);
    const hlSideBot0 = pt(hl - 0.045, hlBot + 0.01, fCornerC);
    const hlSideBot1 = pt(hl - 0.23, hlBot + 0.042, fWrapC);
    const hlSideTop0 = pt(hl - 0.07, hlTop + 0.015, fCornerC);
    const hlSideTop1 = pt(hl - 0.26, hlTop + 0.048, fWrapC);
    if (side > 0) head.quad(hlSideBot1, hlSideBot0, hlSideTop0, hlSideTop1);
    else head.quad(hlSideBot0, hlSideBot1, hlSideTop1, hlSideTop0);

    // Sculpted wraparound red taillights on rear corners (IMG_3099)
    const rCornerC = side * (hw * 0.81);
    const rWrapC = side * (hw * 0.965);
    const tlBot = rearDeckY - 0.21;
    const tlTop = rearDeckY - 0.09;
    const cMinR = Math.min(innerC, rCornerC);
    const cMaxR = Math.max(innerC, rCornerC);
    frustum(
      dark,
      quad4(-hl - 0.006, -hl + 0.08, cMinR, cMaxR, tlBot - 0.012),
      quad4(-hl + 0.006, -hl + 0.095, cMinR, cMaxR, tlTop + 0.012),
    );
    const tlBackBot0 = pt(-hl - 0.01, tlBot, innerC);
    const tlBackBot1 = pt(-hl + 0.042, tlBot + 0.01, rCornerC);
    const tlBackTop0 = pt(-hl + 0.01, tlTop, innerC);
    const tlBackTop1 = pt(-hl + 0.064, tlTop + 0.01, rCornerC);
    if (side > 0) tail.quad(tlBackBot0, tlBackBot1, tlBackTop1, tlBackTop0);
    else tail.quad(tlBackBot1, tlBackBot0, tlBackTop0, tlBackTop1);
    const tlSideBot1 = pt(-hl + 0.23, tlBot + 0.025, rWrapC);
    const tlSideTop1 = pt(-hl + 0.24, tlTop + 0.025, rWrapC);
    if (side > 0) tail.quad(tlBackBot1, tlSideBot1, tlSideTop1, tlBackTop1);
    else tail.quad(tlSideBot1, tlBackBot1, tlBackTop1, tlSideTop1);
  }

  // Dark rear bumper lower valance strip
  frustum(
    dark,
    quad4(-hl - 0.002, -hl + 0.09, -hw * 0.6, hw * 0.6, sillY + 0.08),
    quad4(-hl + 0.008, -hl + 0.1, -hw * 0.64, hw * 0.64, sillY + 0.17),
  );

  // STRICT PRIVACY: Slim strictly BLANK white number plates front & rear (zero text/digits!)
  frustum(
    head,
    quad4(hl - 0.025, hl + 0.01, -0.23, 0.23, sillY + 0.16),
    quad4(hl - 0.03, hl + 0.008, -0.23, 0.23, sillY + 0.255),
  );
  frustum(
    head,
    quad4(-hl - 0.01, -hl + 0.025, -0.23, 0.23, sillY + 0.2),
    quad4(-hl - 0.008, -hl + 0.03, -0.23, 0.23, sillY + 0.295),
  );
}

/**
 * 1100 L wheeled refuse bin / dumpster (yellow inside bin yard, grey/blue/yellow on road & forecourt).
 */
function buildWheeledBin(
  bodyMat: Material,
  mats: X3Mats,
  batch: (mat: Material) => MeshBuilder,
  x: number,
  z: number,
  ux: number,
  uz: number,
  width: number,
  depth: number,
  height: number,
  floorY?: number,
): void {
  const body = batch(bodyMat);
  const dark = batch(mats.base.ironBlack);
  const tyre = batch(mats.tyre);
  const vx = -uz;
  const vz = ux;
  const baseY = floorY ?? x3Y(x, z);
  const hw = width * 0.5;
  const hd = depth * 0.5;

  // 4 black rubber castor wheels seated on paving
  for (const sx of [-1, 1] as const) {
    for (const sz of [-1, 1] as const) {
      const wx = x + ux * sx * (hw - 0.16) + vx * sz * (hd - 0.16);
      const wz = z + uz * sx * (hw - 0.16) + vz * sz * (hd - 0.16);
      rod(
        tyre,
        v3(wx - ux * 0.03, baseY + 0.1, wz - uz * 0.03),
        v3(wx + ux * 0.03, baseY + 0.1, wz + uz * 0.03),
        0.1,
        0.1,
        8,
      );
    }
  }

  // Tapered main bin hopper body
  const pt = (a: number, y: number, c: number): V3 => [
    x + ux * a + vx * c,
    baseY + y,
    z + uz * a + vz * c,
  ];
  frustum(
    body,
    [pt(-hw + 0.07, 0.18, -hd + 0.07), pt(hw - 0.07, 0.18, -hd + 0.07), pt(hw - 0.07, 0.18, hd - 0.07), pt(-hw + 0.07, 0.18, hd - 0.07)],
    [pt(-hw + 0.02, height - 0.16, -hd + 0.02), pt(hw - 0.02, height - 0.16, -hd + 0.02), pt(hw - 0.02, height - 0.16, hd - 0.02), pt(-hw + 0.02, height - 0.16, hd - 0.02)],
  );
  // Moulded upper collar rim & slightly domed hinged lid
  obox6(body, x, z, ux, uz, -hw - 0.02, hw + 0.02, -hd - 0.02, hd + 0.02, baseY + height - 0.16, baseY + height - 0.08);
  frustum(
    body,
    [pt(-hw, height - 0.08, -hd), pt(hw, height - 0.08, -hd), pt(hw, height - 0.08, hd), pt(-hw, height - 0.08, hd)],
    [pt(-hw + 0.1, height, -hd + 0.08), pt(hw - 0.1, height, -hd + 0.08), pt(hw - 0.1, height, hd - 0.08), pt(-hw + 0.1, height, hd - 0.08)],
  );
  // Black side lifting trunnions & front handle bar
  for (const sx of [-1, 1] as const) {
    rod(
      dark,
      v3(x + ux * sx * (hw - 0.02), baseY + height * 0.56, z + uz * sx * (hw - 0.02)),
      v3(x + ux * sx * (hw + 0.07), baseY + height * 0.56, z + uz * sx * (hw + 0.07)),
      0.032,
      0.028,
      6,
    );
  }
  obox6(dark, x, z, ux, uz, -hw * 0.6, hw * 0.6, hd + 0.01, hd + 0.05, baseY + height - 0.14, baseY + height - 0.1);
}

/**
 * Iconic Spanish green glass-recycling igloo (`IMG_3104`) with bell dome, steel lift ring & drop slot.
 */
function buildGreenGlassIgloo(
  mats: X3Mats,
  batch: (mat: Material) => MeshBuilder,
  x: number,
  z: number,
  faceX: number,
  faceZ: number,
): void {
  const igloo = batch(mats.greenIgloo);
  const dark = batch(mats.base.ironBlack);
  const steel = batch(mats.base.steel);
  const baseY = x3Y(x, z);

  // Dark recessed base skirt seated -0.08 m into paving
  rod(dark, v3(x, baseY - 0.08, z), v3(x, baseY + 0.1, z), 0.74, 0.72, 12);
  // Layered bell dome
  const rings: readonly [number, number][] = [
    [0.08, 0.73],
    [0.62, 0.71],
    [1.08, 0.63],
    [1.38, 0.45],
    [1.56, 0.24],
    [1.64, 0.08],
  ];
  for (let i = 0; i + 1 < rings.length; i++) {
    rod(
      igloo,
      v3(x, baseY + rings[i][0], z),
      v3(x, baseY + rings[i + 1][0], z),
      rings[i][1],
      rings[i + 1][1],
      12,
    );
  }
  // Top steel crane-lift hook collar
  rod(steel, v3(x, baseY + 1.63, z), v3(x, baseY + 1.78, z), 0.06, 0.04, 8);
  // Recessed dark circular bottle drop-port facing Calle Pintor Picasso
  const fl = Math.hypot(faceX, faceZ) || 1;
  const nx = faceX / fl;
  const nz = faceZ / fl;
  rod(
    dark,
    v3(x + nx * 0.56, baseY + 1.16, z + nz * 0.56),
    v3(x + nx * 0.69, baseY + 1.2, z + nz * 0.69),
    0.14,
    0.13,
    10,
  );
}

/**
 * Timber-and-iron park bench (`IMG_3097`, `3098`) in the formal garden plaza.
 */
function buildParkBench(
  mats: X3Mats,
  batch: (mat: Material) => MeshBuilder,
  x: number,
  z: number,
  faceX: number,
  faceZ: number,
): void {
  const wood = batch(mats.base.timberBench);
  const iron = batch(mats.base.ironBlack);
  const baseY = x3Y(x, z);

  // Local frame: +v = facing direction (front of bench), +u = along bench length
  const fl = Math.hypot(faceX, faceZ) || 1;
  const vx = faceX / fl;
  const vz = faceZ / fl;
  const ux = vz;
  const uz = -vx;
  const len = 1.55;

  // 4 horizontal timber seat slats
  for (let i = 0; i < 4; i++) {
    const c = -0.15 + i * 0.105;
    obox6(wood, x, z, ux, uz, -len * 0.5, len * 0.5, c - 0.044, c + 0.044, baseY + 0.425, baseY + 0.458);
  }
  // 3 angled timber backrest slats
  for (let i = 0; i < 3; i++) {
    const c = -0.22 - i * 0.025;
    const y0 = baseY + 0.54 + i * 0.115;
    obox6(wood, x, z, ux, uz, -len * 0.5, len * 0.5, c - 0.016, c + 0.016, y0, y0 + 0.088);
  }
  // Iron leg frames, cross-ties & armrests at both ends
  for (const sx of [-len * 0.5 + 0.14, len * 0.5 - 0.14]) {
    obox6(iron, x, z, ux, uz, sx - 0.024, sx + 0.024, 0.15, 0.2, baseY - 0.08, baseY + 0.44);
    obox6(iron, x, z, ux, uz, sx - 0.024, sx + 0.024, -0.25, -0.2, baseY - 0.08, baseY + 0.86);
    obox6(iron, x, z, ux, uz, sx - 0.02, sx + 0.02, -0.22, 0.19, baseY + 0.39, baseY + 0.43);
    obox6(iron, x, z, ux, uz, sx - 0.022, sx + 0.022, -0.22, 0.18, baseY + 0.61, baseY + 0.645);
    obox6(iron, x, z, ux, uz, sx - 0.018, sx + 0.018, 0.14, 0.18, baseY + 0.43, baseY + 0.62);
  }
}

/**
 * Blank framed directory signboard & angled solar street lamp (`IMG_3184`, `3097`).
 * Strictly BLANK white panels (zero text / zero personal names).
 */
function buildDirectorySignAndSolarLamp(
  mats: X3Mats,
  batch: (mat: Material) => MeshBuilder,
  x: number,
  z: number,
  faceX: number,
  faceZ: number,
): void {
  const steel = batch(mats.base.steel);
  const boardWhite = batch(mats.base.ceramicWhite);
  const dark = batch(mats.base.ironBlack);
  const solar = batch(mats.carGlass);
  const baseY = x3Y(x, z);

  const fl = Math.hypot(faceX, faceZ) || 1;
  const vx = faceX / fl;
  const vz = faceZ / fl;
  const ux = vz;
  const uz = -vx;
  const poleH = 3.25;

  // Galvanized steel pole rooted -0.15 m into ground
  rod(steel, v3(x, baseY - 0.15, z), v3(x, baseY + poleH, z), 0.042, 0.036, 10);

  // Framed BLANK white signboard (0.72 x 1.44 m)
  const bBot = baseY + 0.84;
  const bTop = baseY + 2.28;
  obox6(steel, x, z, ux, uz, -0.37, 0.37, 0.04, 0.072, bBot - 0.02, bTop + 0.02);
  obox6(boardWhite, x, z, ux, uz, -0.34, 0.34, 0.072, 0.08, bBot, bTop);
  obox6(boardWhite, x, z, ux, uz, -0.34, 0.34, 0.032, 0.04, bBot, bTop);

  // Mounting collar & sensor box above board
  obox6(dark, x, z, ux, uz, -0.055, 0.055, 0.02, 0.14, baseY + 2.7, baseY + 2.79);

  // Tilted solar lamp arm, photovoltaic panel & LED diffuser at top of pole
  const topY = baseY + poleH;
  rod(
    dark,
    v3(x, topY - 0.02, z),
    v3(x + vx * 0.42, topY + 0.13, z + vz * 0.42),
    0.034,
    0.028,
    6,
  );
  const hx = x + vx * 0.44;
  const hz = z + vz * 0.44;
  const hy = topY + 0.14;
  const pt = (a: number, y: number, c: number): V3 => [
    hx + ux * a + vx * c,
    hy + y + c * 0.3, // angled upward toward sun
    hz + uz * a + vz * c,
  ];
  frustum(
    dark,
    [pt(-0.14, -0.025, -0.34), pt(0.14, -0.025, -0.34), pt(0.14, -0.025, 0.34), pt(-0.14, -0.025, 0.34)],
    [pt(-0.14, 0.025, -0.34), pt(0.14, 0.025, -0.34), pt(0.14, 0.025, 0.34), pt(-0.14, 0.025, 0.34)],
  );
  // Photovoltaic panel on top & glowing LED diffuser below
  frustum(
    solar,
    [pt(-0.12, 0.025, -0.31), pt(0.12, 0.025, -0.31), pt(0.12, 0.025, 0.31), pt(-0.12, 0.025, 0.31)],
    [pt(-0.12, 0.034, -0.31), pt(0.12, 0.034, -0.31), pt(0.12, 0.034, 0.31), pt(-0.12, 0.034, 0.31)],
  );
  frustum(
    boardWhite,
    [pt(-0.1, -0.034, 0.02), pt(0.1, -0.034, 0.02), pt(0.1, -0.034, 0.3), pt(-0.1, -0.034, 0.3)],
    [pt(-0.1, -0.024, 0.02), pt(0.1, -0.024, 0.02), pt(0.1, -0.024, 0.3), pt(-0.1, -0.024, 0.3)],
  );
}

/**
 * Blue wheelchair accessible parking sign on galvanized steel post (`IMG_3097`, `3098`).
 * Mounts the crisp `mats.sign("wheelchair")` canvas face onto the front (`+v`) plate.
 */
function buildWheelchairSign(
  mats: X3Mats,
  batch: (mat: Material) => MeshBuilder,
  x: number,
  z: number,
  faceX: number,
  faceZ: number,
): void {
  const steel = batch(mats.base.steel);
  const blue = batch(mats.disabledBlue);
  const signFace = batch(mats.sign("wheelchair"));
  const baseY = x3Y(x, z);

  const fl = Math.hypot(faceX, faceZ) || 1;
  const vx = faceX / fl;
  const vz = faceZ / fl;
  const ux = vz;
  const uz = -vx;
  const postH = 2.15;

  rod(steel, v3(x, baseY - 0.14, z), v3(x, baseY + postH, z), 0.032, 0.03, 12);

  // Steel backing plate & slim blue edge bezel (0.50 x 0.50 m)
  const halfW = 0.25;
  const sBot = baseY + postH - 0.5;
  const sTop = baseY + postH;
  obox6(steel, x, z, ux, uz, -halfW, halfW, 0.024, 0.042, sBot, sTop);
  obox6(blue, x, z, ux, uz, -(halfW - 0.008), halfW - 0.008, 0.042, 0.05, sBot + 0.008, sTop - 0.008);

  // Crisp textured wheelchair sign face proud at c = 0.052 facing strictly +v toward car park (IMG_3098)
  const p = (a: number, y: number, c: number): V3 => [
    x + ux * a + vx * c,
    y,
    z + uz * a + vz * c,
  ];
  const fHalf = halfW - 0.008;
  signFace.quadUV(
    p(-fHalf, sBot + 0.008, 0.052),
    p(fHalf, sBot + 0.008, 0.052),
    p(fHalf, sTop - 0.008, 0.052),
    p(-fHalf, sTop - 0.008, 0.052),
    [0, 0],
    [1, 0],
    [1, 1],
    [0, 1],
  );
}

/**
 * Build all X3 photo-backed landscaping, street furniture, and collision-synced vehicles.
 */
export function buildX3PlantingAndProps(
  mats: X3Mats,
  batch: (mat: Material) => MeshBuilder,
): void {
  const rng = mulberry32(39601);
  const bark = batch(mats.base.bark);
  const palmBark = batch(mats.base.palmBark);
  const stemGreen = batch(mats.base.timberGreen);
  const core = batch(mats.base.foliageCore);
  const leaf = batch(mats.leaf);

  const plants = plantSprays(
    rng,
    0.55,
    (a, b, r, end, n) => rod(bark, a, b, r, end, n),
    (root, angle, length, width, rise, sag, tint) =>
      addLeafBlade(leaf, root, angle, length, width, rise, sag, tint),
  );

  // =========================================================================
  // 1. MAIN CAR PARK ISLAND PLANTING (IMG_3100, picasso_car_park_details.json)
  // =========================================================================
  {
    const [icx, icz] = ISLAND_CENTRE;
    const islandBedLift = 0.16;

    // Seamless 36-segment circular clipped dark-green hedge ring (r = 4.45 m, w = 0.85 m, h = 0.78 m)
    buildCircularClippedHedge(
      core,
      leaf,
      rng,
      icx,
      icz,
      4.45,
      0.85,
      0.78,
      36,
      islandBedLift,
      0.14,
      0.4,
    );

    // Tall slender ringed Washingtonia/Canary palm (h = 11.5 m)
    const tp = carParkDetails.island.tallPalm;
    buildTallPalm(palmBark, stemGreen, leaf, rng, tp.x, tp.z, tp.height, 18);

    // Multi-stemmed branching candelabra euphorbia cactus (h = 2.6 m, IMG_3100)
    const eu = carParkDetails.island.euphorbia;
    buildCandelabraCactus(bark, stemGreen, rng, eu.x, eu.z, eu.height, islandBedLift);

    // 2 low fan palms inside the island bed
    for (const p of carParkDetails.island.plants) {
      const [px, pz] = p.at as P2;
      buildFanPalm(palmBark, stemGreen, leaf, rng, px, pz, p.scale, islandBedLift);
    }

    // 3 ornamental yuccas inside the island bed
    for (const [yx, yz, ys] of [
      [icx + 1.55, icz - 1.25, 0.95],
      [icx - 1.35, icz + 1.85, 0.85],
      [icx + 2.0, icz + 0.15, 0.8],
    ] as const) {
      buildYucca(bark, leaf, rng, yx, yz, ys, islandBedLift);
    }
  }

  // =========================================================================
  // 2. CENTRE-ROW PALMS, CERVANTES EAST MOUTH LANDMARKS & WEST-STRIP TREES
  // =========================================================================
  {
    // 6 tall slender palms (h = 8.5..11.0 m) rooted inside CENTRE_PALM_PITS
    const centreItems = carParkDetails.centreRowPalms.items;
    const centreHeights = [9.6, 10.6, 9.1, 11.0, 8.6, 10.1];
    for (let i = 0; i < CENTRE_PALM_PITS.length; i++) {
      const [candX, candZ] = CENTRE_PALM_PITS[i];
      const fallback = centreItems[i]?.at as P2 | undefined;
      const px = Number.isFinite(candX) ? candX : (fallback ? fallback[0] : -80);
      const pz = Number.isFinite(candZ) ? candZ : (fallback ? fallback[1] : -30);
      buildTallPalm(
        palmBark,
        stemGreen,
        leaf,
        rng,
        px,
        pz,
        centreHeights[i % centreHeights.length],
        16,
      );
    }

    buildThujaHedge(core, leaf, rng);

    // Cervantes east mouth landmark trees & kerb lantern (IMG_3202, IMG_2444)
    const jl = cervantesEastDetails.junctionLawn;
    const [ptx, ptz] = cervantesPt(jl.pollardedTree.s, jl.pollardedTree.o);
    buildCervantesPollardedTree(bark, rng, ptx, ptz);

    // X3B (IMG_3202 upper-right): second smaller leafy Mediterranean shade tree on the lawn right of the pollarded mulberry
    {
      const [smX, smZ] = cervantesPt(129.6, -6.4);
      const smG = x3Y(smX, smZ);
      const smPt = (dx: number, dy: number, dz: number): Vector3 => v3(smX + dx, smG + dy, smZ + dz);
      // Organic curved 12-segment trunk splitting into 4 spreading boughs with a dense bright olive-green umbrella crown
      addSmoothCurvedLimb(
        bark,
        [smPt(0, -0.18, 0), smPt(0.05, 0.55, 0.04), smPt(0.09, 1.25, -0.02), smPt(0.02, 1.85, -0.06)],
        [0.18, 0.145, 0.132, 0.125],
        12,
        2,
        0.04,
        0.7,
      );
      const smCrotch = smPt(0.02, 1.85, -0.06);
      const boughAngles = [0.2, 1.85, 3.45, 5.05];
      for (const a of boughAngles) {
        const reach = range(rng, 0.95, 1.35);
        const mid = smCrotch.clone().add(v3(Math.cos(a) * reach * 0.55, range(rng, 0.45, 0.72), Math.sin(a) * reach * 0.55));
        const tip = smCrotch.clone().add(v3(Math.cos(a) * reach, range(rng, 0.95, 1.32), Math.sin(a) * reach));
        addSmoothCurvedLimb(bark, [smCrotch, mid, tip], [0.095, 0.062, 0.028], 8, 2);
        // Rounded dark-green inner canopy lobe + dense fine olive-green leaf sprays
        addOrganicFoliageLobe(core, tip.x, tip.y + 0.12, tip.z, 0.55, 0.36, 0.55, 8, 5);
        for (let k = 0; k < 18; k++) {
          const la = k * 2.39996 + rng() * 0.4;
          const elev = range(rng, -0.25, 0.85);
          const cosE = Math.cos(elev);
          const dir = v3(Math.cos(la) * cosE, Math.sin(elev), Math.sin(la) * cosE);
          const root = tip.clone().addScaledVector(dir, range(rng, 0.12, 0.58));
          const len = range(rng, 0.24, 0.36);
          addBroadLeafCard(leaf, root, dir, len, len * 0.58, range(rng, -1.0, 1.0), 0.03, range(rng, 0.38, 0.78));
        }
      }
      // Crown dome cap tying the 4 boughs into a cohesive Mediterranean umbrella silhouette
      addOrganicFoliageLobe(core, smX, smG + 3.2, smZ, 0.92, 0.42, 0.92, 10, 6);
      for (let c = 0; c < 26; c++) {
        const la = c * 2.39996 + rng() * 0.35;
        const r = range(rng, 0.15, 1.45);
        const root = v3(smX + Math.cos(la) * r, smG + range(rng, 2.85, 3.68), smZ + Math.sin(la) * r);
        const dir = v3(Math.cos(la) * 0.75, range(rng, 0.1, 0.85), Math.sin(la) * 0.75);
        const len = range(rng, 0.24, 0.38);
        addBroadLeafCard(leaf, root, dir, len, len * 0.56, range(rng, -1.1, 1.1), 0.03, range(rng, 0.4, 0.8));
      }
      // Small Strelitzia clump tucked right behind the smaller tree's trunk (IMG_3202)
      const [stx, stz] = cervantesPt(129.1, -7.2);
      buildBirdOfParadise(stemGreen, leaf, rng, stx, stz, 0.52);
    }

    const [ftx, ftz] = cervantesPt(jl.featheryTree.s, jl.featheryTree.o);
    buildBroadleafTree(bark, leaf, rng, ftx, ftz, 4.6, 2.1, 0.34, 0.74, 0.18, 5);

    const [bpx, bpz] = cervantesPt(jl.birdOfParadise.s, jl.birdOfParadise.o);
    buildBirdOfParadise(stemGreen, leaf, rng, bpx, bpz, 0.8);

    // Dark-green iron lamp post bolted cleanly atop the foreground-right white planter wall at Cervantes mouth (IMG_3202)
    // Well clear of walkable Cervantes paving (o = -2.22 vs walk limit 1.55)
    const [lx, lz] = cervantesEastDetails.junctionLantern.at as P2;
    const lanternKerbLift = Math.max(0.14, westLawnY(lx, lz) + 0.055 - x3Y(lx, lz));
    buildLanternPost(mats, batch, lx, lz, cervantesEastDetails.junctionLantern.height, lanternKerbLift);

    // West-strip trees along the raised picasso-access west lawn (picasso_car_park_details.json)
    for (const item of carParkDetails.westStripTrees.items) {
      const [tx, tz] = item.at as P2;
      const lawnY = westLawnY(tx, tz);
      if (item.kind === "palm") {
        buildTallPalm(palmBark, stemGreen, leaf, rng, tx, tz, 9.4 * item.scale, 16, lawnY);
      } else {
        buildBroadleafTree(
          bark,
          leaf,
          rng,
          tx,
          tz,
          5.8 * item.scale,
          2.5 * item.scale,
          0.26,
          0.64,
          0.19,
          4,
          lawnY,
        );
      }
    }

    // Clipped low hedges along the raised picasso-access west lawn (clear of Cervantes gap s = 74.5..78.5)
    for (const [s0, s1] of [
      [10, 24],
      [32, 46],
      [54, 68],
      [82, 95],
    ] as const) {
      buildClippedHedgeRun(
        core,
        bark,
        leaf,
        rng,
        [westLawnPt(s0, 3.65), westLawnPt(s1, 3.65)],
        0.55,
        0.65,
        false,
        0.0,
        0.16,
        0.38,
        westLawnY,
      );
    }
  }

  // =========================================================================
  // 3. EAST SERVICE-ROAD CYPRESS HEDGE WALL & GOLDEN AUTUMN PLANE TREES
  // =========================================================================
  {
    const plaster = batch(mats.plaster);
    const darkWood = batch(mats.base.timberDark);
    const iron = batch(mats.base.ironBlack);

    // Continuous lush trimmed Mediterranean cypress hedge row along east boundary wall of Calle Pintor Picasso
    // Shifted outward to hedgeE = 7.75 (> 3.0 m open road clearance from X3G camera at e = 4.04!)
    // Ends cleanly at s = -11.2 flush with the hotel lower-wing corner (eliminating floating blobs in X3H asphalt!).
    const gateS0 = -42.75;
    const gateS1 = -41.25;
    const hedgeE = 7.75;

    // Road-facing unit normal (-e direction, facing SW toward Calle Pintor Picasso)
    const [sp0x, sp0z] = servicePt(0, 0);
    const [spRx, spRz] = servicePt(0, -1);
    const rLen = Math.hypot(spRx - sp0x, spRz - sp0z) || 1;
    const roadNx = (spRx - sp0x) / rLen;
    const roadNz = (spRz - sp0z) / rLen;

    const buildCypressSegment = (sStart: number, sEnd: number): void => {
      const span = Math.abs(sEnd - sStart);
      // 1. Continuous trimmed lower-to-mid lush cypress hedge wall (h = 3.65 m, w = 1.04 m centered at e = 7.75 -> road face e = 7.23)
      const basePts: P2[] = [];
      const baseSteps = Math.max(2, Math.round(span / 4.0));
      for (let i = 0; i <= baseSteps; i++) {
        basePts.push(servicePt(lerp(sStart, sEnd, i / baseSteps), hedgeE));
      }
      buildCurvedClippedHedge(core, leaf, rng, basePts, 1.04, 3.65, false, 0.0, 0.1, 0.42, 0);

      // 2. Tightly overlapping tapered cypress crowns rising naturally out of the continuous hedge row (h = 4.4..6.1 m)
      // Keep e >= hedgeE and rad <= 0.70 so road-facing edge stays >= e 7.05 (> 3.0 m clear of X3G camera at e = 4.04!)
      const colStart = sStart + 0.4;
      const colEnd = sEnd - 0.4;
      if (colEnd <= colStart) return;
      const step = 1.18;
      const count = Math.max(2, Math.round((colEnd - colStart) / step) + 1);
      for (let i = 0; i < count; i++) {
        const u = count > 1 ? i / (count - 1) : 0.5;
        const s = lerp(colStart, colEnd, u);
        const atEnd = i === 0 || i === count - 1;
        const eJitter = atEnd ? 0.04 : range(rng, 0.0, 0.16);
        const [cx, cz] = servicePt(s, hedgeE + eJitter);
        const waveH =
          5.1 +
          0.55 * Math.sin(s * 0.14 + 0.5) +
          0.32 * Math.cos(s * 0.33) +
          range(rng, -0.28, 0.34);
        const h = Math.max(4.35, Math.min(6.1, waveH));
        const rad = atEnd ? 0.6 : range(rng, 0.6, 0.7);
        buildCypressColumn(core, leaf, rng, cx, cz, h, rad, roadNx, roadNz);
      }
    };

    // Hug the gate piers cleanly and end flush at hotel lower-wing NW corner (s = -11.2, IMG_3124/3125/3129)
    buildCypressSegment(-98.0, gateS0 - 0.38);
    buildCypressSegment(gateS1 + 0.38, -11.2);

    // Timber garden gate & flanking rendered piers at s = -42 (IMG_3129)
    {
      const gA = servicePt(gateS0, hedgeE);
      const gB = servicePt(gateS1, hedgeE);
      const gDx = gB[0] - gA[0];
      const gDz = gB[1] - gA[1];
      const gLen = Math.hypot(gDx, gDz) || 1;
      const ux = gDx / gLen;
      const uz = gDz / gLen;
      const gMid = servicePt((gateS0 + gateS1) * 0.5, hedgeE);
      const gY = x3Y(gMid[0], gMid[1]);

      for (const ps of [gateS0 - 0.18, gateS1 + 0.18]) {
        const [px, pz] = servicePt(ps, hedgeE - 0.1);
        const py = x3Y(px, pz);
        obox6(plaster, px, pz, ux, uz, -0.18, 0.18, -0.2, 0.2, py - 0.16, py + 2.28);
        obox6(plaster, px, pz, ux, uz, -0.22, 0.22, -0.24, 0.24, py + 2.28, py + 2.36);
      }
      // Vertical-slatted dark timber gate & crossrails + iron latch
      const slats = 9;
      for (let i = 0; i < slats; i++) {
        const a0 = lerp(-gLen * 0.48, gLen * 0.48, i / slats);
        const a1 = lerp(-gLen * 0.48, gLen * 0.48, (i + 0.86) / slats);
        obox6(darkWood, gMid[0], gMid[1], ux, uz, a0, a1, -0.028, 0.028, gY + 0.05, gY + 2.02);
      }
      obox6(darkWood, gMid[0], gMid[1], ux, uz, -gLen * 0.49, gLen * 0.49, -0.045, 0.045, gY + 0.35, gY + 0.47);
      obox6(darkWood, gMid[0], gMid[1], ux, uz, -gLen * 0.49, gLen * 0.49, -0.045, 0.045, gY + 1.56, gY + 1.68);
      obox6(iron, gMid[0], gMid[1], ux, uz, gLen * 0.34, gLen * 0.46, -0.06, 0.06, gY + 1.02, gY + 1.12);
    }

    // 5 towering golden-ochre autumn plane trees (vPSeed = 1.55..1.98, IMG_3124/3125/3118/3119)
    // Lush 3x denser billowing golden-amber canopies overhanging Calle Pintor Picasso & forecourt wall
    const planeTrees: readonly [number, number, number, number][] = [
      [-36.0, 7.1, 11.6, 5.1], // just north of hotel lower wing, overhanging road (IMG_3124/3125)
      [-42.7, -4.6, 11.0, 4.7], // mid service road east verge (IMG_3125/3129)
      [-51.9, -20.1, 10.6, 4.5], // upper service road east verge (IMG_3129)
      [-2.2, 48.2, 12.4, 5.4], // plane-tree garden overhanging forecourt garden wall (IMG_3118/3119)
      [1.8, 49.0, 11.4, 4.9], // second plane tree in forecourt garden (IMG_3118)
    ];
    for (const [px, pz, ph, spread] of planeTrees) {
      buildAutumnPlaneTree(bark, leaf, rng, px, pz, ph, spread, 0.34);
    }

    // Tall Mediterranean trees behind the north stretch of the cypress hedge (eastRoadTrees)
    for (const item of carParkDetails.eastRoadTrees.items.slice(0, 4)) {
      const [tx, tz] = item.at as P2;
      buildBroadleafTree(bark, leaf, rng, tx, tz, 9.2 * item.scale, 3.1 * item.scale, 0.22, 0.52, 0.24, 5);
    }

    // Tall Washingtonia palms rising behind the long white car-park wall (IMG_3124/3125/3129)
    const [gpX, gpZ] = [-100.4, -70.6];
    buildTallPalm(palmBark, stemGreen, leaf, rng, gpX, gpZ, 11.2, 18, x3Y(gpX, gpZ) + 0.195);
    // The flowerpot wall (IMG_3099) runs across s=2.5. Root the
    // Washingtonia in the north hedge, clear of both plaster faces.
    const [bwp1X, bwp1Z] = servicePt(3.45, -5.6);
    const [bwp2X, bwp2Z] = servicePt(8.2, -4.4);
    buildTallPalm(palmBark, stemGreen, leaf, rng, bwp1X, bwp1Z, 11.8, 18);
    buildTallPalm(palmBark, stemGreen, leaf, rng, bwp2X, bwp2Z, 10.6, 16);
  }

  // =========================================================================
  // 4. SOUTH FORMAL GARDEN & BIN-STORE PLANTING (IMG_3097/3098/3099/3184/3194)
  // =========================================================================
  {
    const corners = formalGarden.parterre.corners as P2[];
    const [nw, ne, se, sw] = corners;
    const cx = (nw[0] + ne[0] + se[0] + sw[0]) / 4;
    const cz = (nw[1] + ne[1] + se[1] + sw[1]) / 4;
    const uDx = ne[0] - nw[0];
    const uDz = ne[1] - nw[1];
    const uLen = Math.hypot(uDx, uDz) || 1;
    const ux = uDx / uLen;
    const uz = uDz / uLen;
    const vDx = sw[0] - nw[0];
    const vDz = sw[1] - nw[1];
    const vLen = Math.hypot(vDx, vDz) || 1;
    const vx = vDx / vLen;
    const vz = vDz / vLen;
    const halfU = uLen * 0.5;
    const halfV = vLen * 0.5;
    const parterrePt = (u: number, v: number): P2 => [
      cx + ux * u + vx * v,
      cz + uz * u + vz * v,
    ];

    // Clipped boxwood perimeter hedge framing the parterre beds (h = 0.65 m)
    const inset = formalGarden.parterre.hedge.inset;
    const hu = halfU - inset;
    const hv = halfV - inset;
    // The bin-store extension (IMG_3099) cuts diagonally across the north
    // edge by up to 0.48 m, plus 0.12 m of plaster. Leave room for 0.5 m
    // leaf sprays on the garden side. Keep the original tuft counts so the
    // shared random stream for the rest of the garden stays unchanged.
    const northV = -halfV + 1.2;
    buildClippedHedgeRun(
      core,
      bark,
      leaf,
      rng,
      [parterrePt(-hu, northV), parterrePt(hu, northV), parterrePt(hu, hv), parterrePt(-hu, hv)],
      0.55,
      0.65,
      true,
      0.04,
      0.14,
      0.36,
      x3Y,
      [2 * hu, 2 * hv, 2 * hu, 2 * hv],
    );

    // Seamless circular clipped boxwood ring around the parterre fountain (r = 2.65 m)
    const [fx, fz] = formalGarden.parterre.fountain.centre as P2;
    buildCircularClippedHedge(
      core,
      leaf,
      rng,
      fx,
      fz,
      formalGarden.parterre.innerRingRadius,
      0.36,
      0.48,
      28,
      0.04,
      0.14,
      0.36,
    );

    // 4 quadrant low parterre corner boxwood hedges + warm flowering shrubs
    for (const su of [-1, 1] as const) {
      for (const sv of [-1, 1] as const) {
        const qPts: P2[] = [
          parterrePt(su * (hu - 1.15), sv * (hv - 1.25)),
          parterrePt(su * 0.9, sv * (hv - 1.25)),
          parterrePt(su * 0.9, sv * 3.8),
          parterrePt(su * (hu - 1.15), sv * 1.6),
        ];
        buildClippedHedgeRun(core, bark, leaf, rng, qPts, 0.32, 0.44, true, 0.04, 0.14, 0.38);
        const [lx, lz] = parterrePt(su * (hu - 2.0), sv * (hv - 2.3));
        plants.shrub(v3(lx, x3Y(lx, lz) - 0.1, lz), su * 2 + sv, 0.52, 0.55, 1.68);
      }
    }

    // NW corner rounded clipped topiary drum & yucca rosette (IMG_3184)
    const [topX, topZ] = formalGarden.parterre.nwCorner.topiaryAt as P2;
    const topBaseY = x3Y(topX, topZ);
    rod(bark, v3(topX, topBaseY - 0.14, topZ), v3(topX, topBaseY + 0.55, topZ), 0.13, 0.1, 8);
    rod(core, v3(topX, topBaseY + 0.42, topZ), v3(topX, topBaseY + 1.38, topZ), 0.56, 0.54, 12);
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      const y = topBaseY + 0.48 + (i % 3) * 0.32;
      addFoliageTuft(
        bark,
        leaf,
        rng,
        v3(topX, y, topZ),
        v3(Math.cos(a), 0.25, Math.sin(a)).normalize(),
        0.52,
        0.22,
        0.12,
        4,
        0.12,
        0.34,
      );
    }
    const [yucX, yucZ] = formalGarden.parterre.nwCorner.yuccaAt as P2;
    buildYucca(bark, leaf, rng, yucX, yucZ, 0.72);

    // X3E (IMG_3098): Two smoothly curved trimmed low box hedges wrapping cleanly inside the curved whitewashed
    // kerbs of eastBed (center-left) & westBed (right), leaving the terracotta ramp walkway completely open!
    const southBedLift = 0.18;
    const eastBedHedgePts: P2[] = [
      [-50.95, 34.25],
      [-49.35, 32.5],
      [-46.9, 31.12],
      [-45.6, 31.72],
      [-46.55, 33.15],
      [-48.65, 34.38],
      [-50.5, 35.12],
    ];
    buildCurvedClippedHedge(core, leaf, rng, eastBedHedgePts, 0.44, 0.58, true, southBedLift, 0.12, 0.38, 2);

    const westBedHedgePts: P2[] = [
      [-58.65, 32.25],
      [-57.38, 31.75],
      [-55.62, 33.05],
      [-54.18, 34.95],
      [-54.72, 36.08],
      [-56.65, 35.12],
      [-58.32, 33.7],
    ];
    buildCurvedClippedHedge(core, leaf, rng, westBedHedgePts, 0.44, 0.58, true, southBedLift, 0.12, 0.38, 2);

    // South-end bed planting: lush broad Strelitzia fan leaves, dwarf fan palms, tall palms & upgraded 13.5 m Norfolk Pine (IMG_3098)
    for (const p of carParkDetails.southEnd.plants) {
      const [px, pz] = p.at as P2;
      if (p.kind === "norfolk_pine") {
        buildNorfolkPine(bark, core, leaf, rng, px, pz, 13.5);
      } else if (p.kind === "fan_palm") {
        buildFanPalm(palmBark, stemGreen, leaf, rng, px, pz, p.scale, southBedLift);
      } else if (p.kind === "bird_of_paradise") {
        buildBirdOfParadise(stemGreen, leaf, rng, px, pz, p.scale * 1.12, southBedLift);
      } else {
        buildTallPalm(palmBark, stemGreen, leaf, rng, px, pz, 9.2 * p.scale, 16, x3Y(px, pz) + southBedLift);
      }
    }

    // Extra lush broad Strelitzia fan-leaf clumps & compact dwarf fan palms inside the curved X3E box hedges (IMG_3098)
    buildBirdOfParadise(stemGreen, leaf, rng, -47.4, 32.2, 1.18, southBedLift);
    buildBirdOfParadise(stemGreen, leaf, rng, -48.6, 33.3, 1.05, southBedLift);
    buildFanPalm(palmBark, stemGreen, leaf, rng, -49.7, 33.6, 0.88, southBedLift);
    buildFanPalm(palmBark, stemGreen, leaf, rng, -55.4, 34.6, 0.86, southBedLift);
    buildYucca(bark, leaf, rng, -47.0, 32.5, 0.78, southBedLift);

    // Courtyard shade tree, tall office palm & 4 fan palms along pool building north wall
    const ct = formalGarden.courtyard;
    buildBroadleafTree(
      bark,
      leaf,
      rng,
      ct.shadeTree.at[0],
      ct.shadeTree.at[1],
      7.4,
      3.4,
      0.26,
      0.66,
      0.24,
      5,
    );
    buildTallPalm(palmBark, stemGreen, leaf, rng, ct.officePalm.at[0], ct.officePalm.at[1], 10.6, 16);
    for (const sp of ct.southPalms) {
      buildFanPalm(palmBark, stemGreen, leaf, rng, sp.at[0], sp.at[1], sp.scale);
    }

    // Lush cascading bougainvillea along the bin-store car-park wall (X3F/X3D, IMG_3099, 3100):
    // scaled down to ~0.48x delicate ovate/diamond leaves & dainty magenta bract clusters (0.13..0.20 m)
    // over hidden rounded organic inner foliage lobes so billowing volume stays lush with ZERO giant confetti triangles!
    const [bfA, bfB] = serviceFrontage.binYard.front as [P2, P2];
    const bfDx = bfB[0] - bfA[0];
    const bfDz = bfB[1] - bfA[1];
    const bfLen = Math.hypot(bfDx, bfDz) || 1;
    const bfUx = bfDx / bfLen;
    const bfUz = bfDz / bfLen;
    const eastN = serviceFrontage.frame.east as P2;
    const cpOutX = -eastN[0];
    const cpOutZ = -eastN[1];
    const binWallPt = (t: number, outCarPark: number): P2 => [
      bfA[0] + bfUx * t + cpOutX * outCarPark,
      bfA[1] + bfUz * t + cpOutZ * outCarPark,
    ];

    const wallBaseY = x3Y((bfA[0] + bfB[0]) * 0.5, (bfA[1] + bfB[1]) * 0.5);
    const wallTopY = wallBaseY + 2.72;

    // Two thick rooted woody bougainvillea trunks climbing up onto the wall coping
    for (const [tTrunk, outDist] of [
      [3.75, 0.34], // south of doorway on car-park side (IMG_3099)
      [10.4, -0.32], // inside yard behind wall
    ] as const) {
      const [bx, bz] = binWallPt(tTrunk, outDist);
      const [mx, mz] = binWallPt(tTrunk + 0.15, outDist * 0.6);
      const [tx, tz] = binWallPt(tTrunk + 0.3, 0.02);
      const p0 = v3(bx, x3Y(bx, bz) - 0.16, bz);
      const p1 = v3(mx, wallBaseY + 1.35, mz);
      const p2 = v3(tx, wallTopY + 0.12, tz);
      addSmoothCurvedLimb(bark, [p0, p1, p2], [0.09, 0.068, 0.05], 10, 2);
    }

    // Undulating woody horizontal vine bough along wall coping (t = 0.25..13.85 m)
    {
      const boughSegs = 12;
      const [b0x, b0z] = binWallPt(0.25, 0.04);
      let prevBough = v3(b0x, wallTopY + 0.12, b0z);
      for (let s = 1; s <= boughSegs; s++) {
        const ts = lerp(0.25, 13.85, s / boughSegs);
        const [bx, bz] = binWallPt(ts, 0.05 + 0.08 * Math.sin(ts * 1.1));
        const nextBough = v3(bx, wallTopY + 0.12 + 0.07 * Math.cos(ts * 1.4), bz);
        rod(bark, prevBough, nextBough, 0.042, 0.034, 6);
        prevBough = nextBough;
      }
    }

    // 36 overlapping rounded billowing vine mounds with fine ~0.48x leaves & dainty magenta bract clusters
    const moundCount = 36;
    for (let i = 0; i < moundCount; i++) {
      const u = i / (moundCount - 1);
      const t = lerp(0.28, 13.82, u);
      const [wx, wz] = binWallPt(t, 0.1 + 0.07 * Math.sin(t * 1.35));
      const doorwayLift = Math.exp(-Math.pow((t - 4.8) / 2.6, 2)) * 0.14;
      const rawH =
        0.8 +
        0.15 * Math.sin(t * 0.85 + 0.3) +
        0.1 * Math.cos(t * 1.95 - 0.6) +
        doorwayLift +
        range(rng, -0.05, 0.05);
      const moundH = Math.max(0.62, Math.min(1.12, rawH));
      const moundW = range(rng, 0.44, 0.62);

      // Hidden organic rounded dark-green core lobe inside mound (zero flat box edges, zero daylight gaps)
      addOrganicFoliageLobe(
        core,
        wx + cpOutX * 0.06,
        wallTopY + moundH * 0.36,
        wz + cpOutZ * 0.06,
        0.34,
        moundH * 0.42,
        0.34,
        8,
        5,
      );

      // Dense billowing dome of delicate ~0.48x ovate green leaves & dainty magenta bract clusters (0.13..0.20 m)
      for (let k = 0; k < 32; k++) {
        const az = k * 2.39996 + rng() * 0.45;
        const elev = range(rng, -0.12, 0.96);
        const cosE = Math.cos(elev);
        const radial = v3(Math.cos(az) * cosE, Math.sin(elev), Math.sin(az) * cosE);
        const alongOff = range(rng, -0.34, 0.34);
        const outOff = range(rng, -0.32, moundW * 0.82);
        const yOff = range(rng, 0.02, moundH * 0.92);
        const root = v3(
          wx + bfUx * alongOff + cpOutX * outOff,
          wallTopY + yOff,
          wz + bfUz * alongOff + cpOutZ * outOff,
        );
        const isBract = k % 6 === 0; // ~17% delicate magenta-pink bract sprays matching IMG_3099
        const len = isBract ? range(rng, 0.12, 0.17) : range(rng, 0.14, 0.2);
        addBroadLeafCard(
          leaf,
          root,
          radial,
          len,
          len * range(rng, 0.62, 0.78),
          range(rng, -1.3, 1.3),
          len * 0.13,
          isBract ? range(rng, 1.06, 1.44) : range(rng, 0.22, 0.62),
        );
      }

      // Organic spilling cascade draping 0.35-0.55 m down over the white coping edge (fine ~0.48x leaves)
      const drapeDepth =
        0.44 + 0.08 * Math.sin(t * 1.4 + 0.9) + range(rng, -0.05, 0.06);
      for (let d = 0; d < 16; d++) {
        const frac = (d + range(rng, 0.05, 0.95)) / 16;
        const dy = -frac * drapeDepth;
        const outDist = lerp(0.4, 0.16, frac) + range(rng, -0.05, 0.07);
        const alongJ = range(rng, -0.26, 0.26);
        const root = v3(
          wx + bfUx * alongJ + cpOutX * outDist,
          wallTopY + 0.14 + dy,
          wz + bfUz * alongJ + cpOutZ * outDist,
        );
        const drapeDir = v3(
          cpOutX * range(rng, 0.32, 0.78) + bfUx * range(rng, -0.45, 0.45),
          range(rng, -0.96, -0.22),
          cpOutZ * range(rng, 0.32, 0.78) + bfUz * range(rng, -0.45, 0.45),
        );
        const isBract = d % 6 === 1;
        const len = isBract ? range(rng, 0.11, 0.16) : range(rng, 0.13, 0.19);
        addBroadLeafCard(
          leaf,
          root,
          drapeDir,
          len,
          len * range(rng, 0.6, 0.76),
          range(rng, -1.1, 1.1),
          len * 0.13,
          isBract ? range(rng, 1.06, 1.44) : range(rng, 0.22, 0.6),
        );
      }

      // Lush inner yard overhang behind wall coping (fine ~0.48x leaves)
      for (let yk = 0; yk < 7; yk++) {
        const frac = (yk + 0.5) / 7;
        const root = v3(
          wx - cpOutX * range(rng, 0.18, 0.36) + bfUx * range(rng, -0.22, 0.22),
          wallTopY + 0.14 - frac * 0.36,
          wz - cpOutZ * range(rng, 0.18, 0.36) + bfUz * range(rng, -0.22, 0.22),
        );
        const dir = v3(
          -cpOutX * 0.55 + bfUx * range(rng, -0.35, 0.35),
          range(rng, -0.75, 0.15),
          -cpOutZ * 0.55 + bfUz * range(rng, -0.35, 0.35),
        );
        const isBract = yk === 0;
        const len = range(rng, 0.13, 0.19);
        addBroadLeafCard(
          leaf,
          root,
          dir,
          len,
          len * 0.68,
          range(rng, -1.0, 1.0),
          len * 0.12,
          isBract ? range(rng, 1.08, 1.42) : range(rng, 0.24, 0.56),
        );
      }
    }

    // Dark clipped shrub south of bin-store doorway (IMG_3099)
    const sh = serviceFrontage.binStoreDetails.front.shrub;
    buildClippedHedgeRun(
      core,
      bark,
      leaf,
      rng,
      [binWallPt(sh.from, 0.48), binWallPt(sh.to, 0.48)],
      sh.depth,
      sh.height,
      false,
      0.0,
      0.12,
      0.34,
    );

    // Flowering shrub rooted in the low white planter box built by architecture.ts (IMG_3099/3100)
    const pl = serviceFrontage.binStoreDetails.front.planter;
    const [plx, plz] = binWallPt(pl.t, 0.375);
    plants.shrub(v3(plx, wallBaseY + 0.42, plz), 9.1, pl.plantHeight, 0.42, 1.24);
  }

  // =========================================================================
  // 5. STREET FURNITURE & VEHICLES
  // =========================================================================
  {
    // 5a. North entrance entry barrier (closed at h = 0.95 m) & exit barrier (raised open at 68 deg) + bollard + plinth lantern (IMG_3131)
    const [entryB, exitB] = carPark.barriers;
    buildBarrier(mats, batch, entryB.pivot as P2, entryB.restPost as P2, 0);
    if (entryB.bollard) {
      buildRedWhiteBollard(mats, batch, entryB.bollard[0], entryB.bollard[1], 0.87);
    }
    buildBarrier(mats, batch, exitB.pivot as P2, exitB.restPost as P2, 68);

    const [plLanX, plLanZ] = entranceDetails.lantern.at as P2;
    buildLanternPost(mats, batch, plLanX, plLanZ, 3.55, 0.05);

    // X3C (IMG_3131): Neat trimmed green hedge sitting atop/behind the low white garden wall immediately left of CALLE DE PICASSO plinth
    {
      const fOrigin = frontPatios.frame.origin as P2;
      const fToward = frontPatios.frame.toward as P2;
      const pFrame = frameFrom(fOrigin, [fToward[0] - fOrigin[0], fToward[1] - fOrigin[1]]);
      const patioPt = (s: number, o: number): P2 => toWorld(pFrame, s, -o);
      // Patio n0a front wall runs s = 0.72..6.4 at o = -0.96, h = 0.62 m; place trimmed hedge cleanly atop/behind at o = -1.25
      buildCurvedClippedHedge(
        core,
        leaf,
        rng,
        [patioPt(0.85, -1.25), patioPt(3.55, -1.25), patioPt(6.2, -1.25)],
        0.54,
        0.72,
        false,
        0.58,
        0.14,
        0.38,
        0,
      );
    }

    // Climbing pink bougainvillea rooted in Juan Gris mouth wall planter (IMG_3131, fine ~0.48x leaves & dainty bracts)
    {
      const jgP = entranceDetails.juanGrisMouth.planter;
      const [jx, jz] = jgP.at as P2;
      const jY = x3Y(jx, jz);
      plants.climber(
        v3(jx, jY + jgP.height - 0.12, jz),
        v3(jx - 0.15, jY + 1.05, jz - 0.1),
        v3(jx - 0.42, jY + 1.78, jz - 0.2),
        1.26,
      );
      for (let b = 0; b < 26; b++) {
        const frac = b / 26;
        const root = v3(
          jx - frac * 0.48 + range(rng, -0.18, 0.18),
          jY + jgP.height + 0.16 + frac * 1.18,
          jz - frac * 0.22 + range(rng, -0.12, 0.18),
        );
        const dir = v3(range(rng, -0.6, 0.6), range(rng, -0.35, 0.75), range(rng, 0.2, 0.9));
        const isFlower = b % 4 === 0;
        const len = isFlower ? range(rng, 0.11, 0.16) : range(rng, 0.12, 0.18);
        addBroadLeafCard(
          leaf,
          root,
          dir,
          len,
          len * 0.68,
          range(rng, -1.1, 1.1),
          0.02,
          isFlower ? range(rng, 1.06, 1.44) : range(rng, 0.24, 0.58),
        );
      }
    }

    // Lush Mediterranean backdrop behind CALLE DE PICASSO plinth & Juan Gris boundary wall (IMG_3131):
    // olive/ficus tree framing the plinth & lantern, overflowing fine-leaved bougainvillea along the boundary wall
    // coping, plus tall slender palms & garden canopy rising behind the wall into the blue sky.
    {
      // Spreading olive/ficus garden tree behind the plinth & dark-green lantern
      buildBroadleafTree(bark, leaf, rng, -118.4, -59.1, 4.6, 2.1, 0.2, 0.52, 0.16, 5);

      // Overflowing fine-leaved (~0.48x) green & magenta bougainvillea cascading over curved Juan Gris boundary wall top
      const jgWallPts: readonly P2[] = [
        [-121.3, -61.35],
        [-119.9, -62.28],
        [-118.4, -63.2],
        [-117.1, -64.15],
        [-116.0, -65.05],
      ];
      const [jgNx, jgNz] = entranceDetails.juanGrisMouth.plaque.face as P2;
      for (let s = 0; s + 1 < jgWallPts.length; s++) {
        const wa = jgWallPts[s];
        const wb = jgWallPts[s + 1];
        const subSteps = 4;
        for (let k = 0; k < subSteps; k++) {
          const u = (k + 0.5) / subSteps;
          const wx = lerp(wa[0], wb[0], u) - jgNx * 0.14;
          const wz = lerp(wa[1], wb[1], u) - jgNz * 0.14;
          const wy = x3Y(wx, wz) + 1.96;
          addOrganicFoliageLobe(core, wx, wy + 0.18, wz, 0.28, 0.22, 0.28, 7, 4);
          for (let m = 0; m < 19; m++) {
            const isBract = m % 4 === 0;
            const root = v3(
              wx + range(rng, -0.35, 0.35) + jgNx * range(rng, -0.22, 0.28),
              wy + range(rng, -0.22, 0.52),
              wz + range(rng, -0.35, 0.35) + jgNz * range(rng, -0.22, 0.28),
            );
            const dir = v3(
              jgNx * range(rng, -0.2, 0.85) + range(rng, -0.4, 0.4),
              range(rng, -0.45, 0.85),
              jgNz * range(rng, -0.2, 0.85) + range(rng, -0.4, 0.4),
            );
            const len = isBract ? range(rng, 0.12, 0.17) : range(rng, 0.13, 0.2);
            addBroadLeafCard(
              leaf,
              root,
              dir,
              len,
              len * 0.7,
              range(rng, -1.2, 1.2),
              len * 0.12,
              isBract ? range(rng, 1.06, 1.44) : range(rng, 0.22, 0.6),
            );
          }
        }
      }

      // 4 tall slender Mediterranean palms rising behind the Juan Gris wall (IMG_3131 center-right & right)
      const northBackdropPalms: readonly [number, number, number][] = [
        [-122.4, -63.4, 8.4],
        [-120.8, -64.4, 7.6],
        [-119.2, -65.6, 9.5],
        [-117.4, -67.0, 8.9],
      ];
      for (const [px, pz, ph] of northBackdropPalms) {
        buildTallPalm(palmBark, stemGreen, leaf, rng, px, pz, ph, 16);
      }

      // Lush Mediterranean garden trees filling the green canopy behind the boundary wall
      buildBroadleafTree(bark, leaf, rng, -118.2, -66.0, 4.9, 2.2, 0.22, 0.56, 0.18, 5);
      buildBroadleafTree(bark, leaf, rng, -121.6, -63.0, 4.3, 1.9, 0.24, 0.58, 0.16, 4);
    }

    // North entrance gatehouse island (+0.195 m lawn) & narrow entry planter (+0.22 m soil) planting (IMG_3131)
    const gatehouseLawnLift = 0.195;
    const entryPlanterLift = 0.22;
    for (const ep of entranceDetails.planting) {
      const [ex, ez] = ep.at as P2;
      if (ep.kind === "bird_of_paradise") {
        buildBirdOfParadise(stemGreen, leaf, rng, ex, ez, ep.scale, gatehouseLawnLift);
      } else if (ep.kind === "cycad") {
        buildFanPalm(palmBark, stemGreen, leaf, rng, ex, ez, ep.scale * 0.65, gatehouseLawnLift);
      } else if (ep.kind === "feathery_tree") {
        buildBroadleafTree(
          bark,
          leaf,
          rng,
          ex,
          ez,
          5.4 * ep.scale,
          2.3 * ep.scale,
          0.32,
          0.68,
          0.17,
          4,
          x3Y(ex, ez) + gatehouseLawnLift,
        );
      } else if (ep.kind === "bougainvillea") {
        plants.shrub(v3(ex, x3Y(ex, ez) + entryPlanterLift - 0.04, ez), ex, 1.2 * ep.scale, 0.85 * ep.scale, 1.28);
      }
    }

    // X3C (IMG_3131 bottom-right): Fill the foreground-right narrow entry planter (`picasso-entry-planter`)
    // completely with dense leafy flowering ground-cover shrubs & dark mulch mounds so ZERO bare brown slab shows!
    {
      const epSurface = groundPlan.surfaces.find((s) => s.id === "picasso-entry-planter");
      const epOutline = (epSurface?.outline ?? []) as P2[];
      const epSpine: readonly [number, number, number][] = [
        [-111.24, -62.62, 0.34], // south nose directly in X3C bottom-right foreground
        [-111.52, -63.08, 0.42],
        [-111.88, -63.52, 0.4],
        [-112.22, -64.45, 0.46], // north of notice pillar (-111.8, -64.1)
        [-112.55, -65.2, 0.48],
        [-112.9, -66.15, 0.46],
      ];
      const mulch = batch(mats.base.bark);
      for (const [sx, sz, rad] of epSpine) {
        const sy = x3Y(sx, sz) + entryPlanterLift;
        // Organic dark textured mulch clods covering the flat brown bed surface
        addOrganicFoliageLobe(mulch, sx, sy + 0.02, sz, rad * 0.92, 0.075, rad * 0.92, 8, 4);
        // Low rounded lush green ground-cover shrub cushion
        addOrganicFoliageLobe(core, sx, sy + rad * 0.32, sz, rad * 0.72, rad * 0.42, rad * 0.72, 8, 5);
        for (let k = 0; k < 22; k++) {
          const a = k * 2.39996 + rng() * 0.5;
          const r = rad * range(rng, 0.1, 0.95);
          const ly = sy + range(rng, 0.05, rad * 0.88);
          const root = v3(sx + Math.cos(a) * r, ly, sz + Math.sin(a) * r);
          const dir = v3(
            Math.cos(a) * range(rng, 0.35, 0.95),
            range(rng, 0.25, 0.95),
            Math.sin(a) * range(rng, 0.35, 0.95),
          );
          const isBloom = k % 5 === 0;
          const len = isBloom ? range(rng, 0.09, 0.14) : range(rng, 0.11, 0.18);
          addBroadLeafCard(
            leaf,
            root,
            dir,
            len,
            len * 0.72,
            range(rng, -1.1, 1.1),
            0.02,
            isBloom ? range(rng, 1.08, 1.44) : range(rng, 0.16, 0.56),
          );
        }
      }
      // Low leafy ground-cover tufts tucking cleanly right up against the planter kerb corners
      for (const [kx, kz] of epOutline) {
        const mx = lerp(kx, -112.0, 0.28);
        const mz = lerp(kz, -64.3, 0.28);
        if (Math.hypot(mx - -111.8, mz - -64.1) < 0.42) continue; // clear of notice pillar
        const my = x3Y(mx, mz) + entryPlanterLift;
        for (let t = 0; t < 8; t++) {
          const a = t * 2.39996 + rng() * 0.4;
          const root = v3(mx + Math.cos(a) * 0.14, my + range(rng, 0.04, 0.18), mz + Math.sin(a) * 0.14);
          const dir = v3(Math.cos(a) * 0.7, range(rng, 0.3, 0.9), Math.sin(a) * 0.7);
          const len = range(rng, 0.1, 0.16);
          addBroadLeafCard(
            leaf,
            root,
            dir,
            len,
            len * 0.7,
            range(rng, -1.0, 1.0),
            0.018,
            t === 0 ? range(rng, 1.1, 1.42) : range(rng, 0.18, 0.54),
          );
        }
      }
    }

    // 5b. Sculpted smooth procedural parked cars at exact PARKED_CARS from ./plan.ts (100% collision sync!)
    for (const car of PARKED_CARS) {
      buildParkedCar(mats, batch, car);
    }

    // 5c. South bays & formal garden furniture (IMG_3097, 3098, 3184)
    const [sr0, sr1] = carPark.southRow.points as [P2, P2];
    const southFrame = frameFrom(sr0, [sr1[0] - sr0[0], sr1[1] - sr0[1]]);
    // Blue wheelchair sign on steel post at east/left edge of accessible bay (s = 6.35, c = 2.05), facing NNW into car park
    const [wcX, wcZ] = toWorld(southFrame, 6.35, 2.05);
    buildWheelchairSign(mats, batch, wcX, wcZ, -southFrame.cx, -southFrame.cz);
    // Red-and-white striped bollard moved far to the right past the accessible bay & concrete kerb ramp (s = -1.55, c = 1.85, IMG_3098)
    const [bolX, bolZ] = toWorld(southFrame, -1.55, 1.85);
    buildRedWhiteBollard(mats, batch, bolX, bolZ, 0.87);
    // Timber-and-iron park bench at formalGarden benchAt (-42.2, 39.8), facing WSW toward office walk
    const [benchX, benchZ] = formalGarden.parterre.nwCorner.benchAt as P2;
    buildParkBench(mats, batch, benchX, benchZ, -0.85, 0.52);
    // Blank framed directory signboard & solar lamp post at (-45.1, 32.9), facing NW toward south bays
    const [signX, signZ] = formalGarden.parterre.nwCorner.signAt as P2;
    buildDirectorySignAndSolarLamp(mats, batch, signX, signZ, -0.52, -0.85);

    // 5d. Service road & bin yard refuse bins + wall lantern (IMG_3103, 3104, 3119)
    // 4 yellow 1100 L wheeled bins inside the bin yard seated flush on the terrazzo floor slab
    const [bfA, bfB] = serviceFrontage.binYard.front as [P2, P2];
    const bfDx = bfB[0] - bfA[0];
    const bfDz = bfB[1] - bfA[1];
    const bfLen = Math.hypot(bfDx, bfDz) || 1;
    const bfUx = bfDx / bfLen;
    const bfUz = bfDz / bfLen;
    const eastN = serviceFrontage.frame.east as P2;
    const yardFloorY = x3Y((bfA[0] + bfB[0]) * 0.5, (bfA[1] + bfB[1]) * 0.5) + 0.02;
    const cSpec = serviceFrontage.binStoreDetails.containers;
    const [cw, cd, ch] = cSpec.size;
    for (let i = 0; i < cSpec.count; i++) {
      const t = lerp(cSpec.from, cSpec.to, i / Math.max(1, cSpec.count - 1));
      const bx = bfA[0] + bfUx * t + eastN[0] * cSpec.inward;
      const bz = bfA[1] + bfUz * t + eastN[1] * cSpec.inward;
      buildWheeledBin(mats.yellowBin, mats, batch, bx, bz, bfUx, bfUz, cw, cd, ch, yardFloorY);
    }

    // Wrought-iron wall lantern inside the bin yard (IMG_3103)
    {
      const iron = batch(mats.base.ironBlack);
      const opal = batch(mats.base.ceramicWhite);
      const lSpec = serviceFrontage.binStoreDetails.inside.lantern;
      const sLan = -11.5 + lSpec.fromNorthWall;
      const [wx, wz] = servicePt(sLan, -0.14);
      const [lx, lz] = servicePt(sLan, -0.14 - lSpec.out);
      const ly = Math.min(yardFloorY + lSpec.y, yardFloorY + 2.35);
      obox6(iron, wx, wz, bfUx, bfUz, -0.05, 0.05, -0.02, 0.02, ly - 0.34, ly + 0.08);
      rod(iron, v3(wx, ly, wz), v3(lx, ly, lz), 0.018, 0.016, 6);
      rod(iron, v3(wx, ly - 0.3, wz), v3(lerp(wx, lx, 0.72), ly, lerp(wz, lz, 0.72)), 0.013, 0.012, 5);
      rod(iron, v3(lx, ly, lz), v3(lx, ly + 0.08, lz), 0.04, 0.1, 6);
      rod(opal, v3(lx, ly + 0.08, lz), v3(lx, ly + 0.32, lz), 0.1, 0.15, 6);
      rod(iron, v3(lx, ly + 0.32, lz), v3(lx, ly + 0.48, lz), 0.19, 0.02, 6);
    }

    // 2 iconic green glass-recycling igloos + 2 grey/blue/yellow recycling containers
    // along the hotel lower-wing stone plinth (IMG_3104)
    const ha = [-34.24, 9.81] as const;
    const hb = [-5.33, 43.75] as const;
    const hl = Math.hypot(hb[0] - ha[0], hb[1] - ha[1]) || 1;
    const hUx = (hb[0] - ha[0]) / hl;
    const hUz = (hb[1] - ha[1]) / hl;
    const hNx = -hUz; // outward SW toward Calle Pintor Picasso
    const hNz = hUx;
    const plinthPt = (t: number, out: number): P2 => [
      ha[0] + hUx * t + hNx * out,
      ha[1] + hUz * t + hNz * out,
    ];
    for (const t of [17.4, 19.3] as const) {
      const [ix, iz] = plinthPt(t, 1.05);
      buildGreenGlassIgloo(mats, batch, ix, iz, hNx, hNz);
    }
    const [rc1X, rc1Z] = plinthPt(21.4, 1.0);
    buildWheeledBin(mats.disabledBlue, mats, batch, rc1X, rc1Z, hUx, hUz, 1.32, 1.04, 1.44);
    const [rc2X, rc2Z] = plinthPt(23.1, 1.0);
    buildWheeledBin(mats.yellowBin, mats, batch, rc2X, rc2Z, hUx, hUz, 1.32, 1.04, 1.44);

    // 2 grey wheeled dumpsters at forecourt (-8.0, 48.9) and (-6.6, 49.6) (picasso_forecourt.json, IMG_3119)
    const [fcW, fcD, fcH] = forecourt.containers.size;
    const fcAng = Math.atan2(49.6 - 48.9, -6.6 - -8.0);
    const fcUx = Math.cos(fcAng);
    const fcUz = Math.sin(fcAng);
    for (const [cx, cz] of forecourt.containers.centres as P2[]) {
      buildWheeledBin(mats.greyBin, mats, batch, cx, cz, fcUx, fcUz, fcW, fcD, fcH);
    }

    // 5e. Beach lane mouth: smooth 20-segment blue-and-white bollard + X3K upper-right olive/oleander & top-left villa foliage (IMG_2613)
    {
      const [bx, bz] = BEACH_BOLLARD;
      const baseY = x3Y(bx, bz);
      const blue = batch(mats.blueBollard);
      const dark = batch(mats.base.ironBlack);
      // Dark steel anchor base collar rooted -0.14 m into concrete edge
      buildSmoothLathe(
        dark,
        bx,
        baseY,
        bz,
        [
          [0.152, -0.14],
          [0.15, 0.012],
          [0.144, 0.03],
          [0.132, 0.04],
        ],
        20,
        1.0,
        0.2,
      );
      // Smooth 20-segment blue cylindrical bollard with beveled domed top (u = 0..1, v = 0..1 -> TWO crisp white reflective bands!)
      const bH = 0.78;
      const bR = 0.136;
      buildSmoothLathe(
        blue,
        bx,
        baseY,
        bz,
        [
          [bR, 0.015],
          [bR, bH * 0.36],
          [bR, bH * 0.52],
          [bR, bH * 0.64],
          [bR, bH * 0.8],
          [bR, bH - 0.048],
          [bR * 0.94, bH - 0.024],
          [bR * 0.72, bH - 0.008],
          [bR * 0.36, bH],
          [0.0, bH + 0.004],
        ],
        20,
        1.0,
        bH,
      );

      // X3K (IMG_2613 top-right): Delicate overhanging green olive/oleander branches peeking in from upper-right terrace roof edge
      const etRing = beachLane.eastTerrace.ring as P2[];
      const backA = etRing[3]; // (13.18, 73.74)
      const backB = etRing[4]; // (30.52, 93.74)
      const bdx = backB[0] - backA[0];
      const bdz = backB[1] - backA[1];
      const bLen = Math.hypot(bdx, bdz) || 1;
      const bux = bdx / bLen;
      const buz = bdz / bLen;
      const bnx = -buz; // SW outward toward beach lane
      const bnz = bux;
      const hostGround = (x3Y(backA[0], backA[1]) + x3Y(backB[0], backB[1])) * 0.5;
      const roofY = hostGround + 3.6;

      // 7 graceful drooping olive/oleander branch sprays arcing past the south-east eaves lip (f = 0.80..0.98)
      const branchFracs = [0.81, 0.84, 0.87, 0.9, 0.93, 0.955, 0.98];
      for (let b = 0; b < branchFracs.length; b++) {
        const f = branchFracs[b];
        const rx = backA[0] + bdx * f + bnx * 1.45;
        const rz = backA[1] + bdz * f + bnz * 1.45;
        const p0 = v3(rx, roofY + range(rng, 0.05, 0.28), rz);
        const reach = range(rng, 0.85, 1.55);
        const drop = range(rng, 0.25, 0.82);
        const alongSway = range(rng, -0.4, 0.4);
        const p1 = v3(
          rx + bnx * reach * 0.52 + bux * alongSway * 0.5,
          p0.y - drop * 0.32,
          rz + bnz * reach * 0.52 + buz * alongSway * 0.5,
        );
        const p2 = v3(
          rx + bnx * reach + bux * alongSway,
          Math.max(hostGround + 2.65, p0.y - drop),
          rz + bnz * reach + buz * alongSway,
        );
        addSmoothCurvedLimb(bark, [p0, p1, p2], [0.016, 0.01, 0.005], 6, 2);

        // Delicate narrow lanceolate olive/oleander leaves paired along the drooping branch & sub-twigs
        for (let k = 0; k < 18; k++) {
          const t = 0.16 + 0.84 * (k / 17);
          const anchor = t < 0.5 ? p0.clone().lerp(p1, t * 2) : p1.clone().lerp(p2, (t - 0.5) * 2);
          const sideSign = k % 2 === 0 ? 1 : -1;
          const lDir = v3(
            bnx * range(rng, 0.45, 0.9) + bux * sideSign * range(rng, 0.25, 0.72),
            range(rng, -0.75, 0.15),
            bnz * range(rng, 0.45, 0.9) + buz * sideSign * range(rng, 0.25, 0.72),
          );
          const len = range(rng, 0.12, 0.19);
          addBroadLeafCard(
            leaf,
            anchor,
            lDir,
            len,
            len * range(rng, 0.24, 0.34),
            range(rng, -0.9, 0.9),
            0.014,
            range(rng, 0.34, 0.68),
          );
        }
      }

      // Dark Mediterranean cypress/pine tree crown rising behind the east building roof (IMG_2613 upper-right skyline)
      {
        const tx = backA[0] + bdx * 0.68 - bnx * 2.8;
        const tz = backA[1] + bdz * 0.68 - bnz * 2.8;
        buildBroadleafTree(bark, leaf, rng, tx, tz, 7.6, 2.5, 0.1, 0.34, 0.24, 5);
      }

      // X3K (IMG_2613 top-left): Lush green garden foliage peeking organically over the stepped white left villa wall
      const lwPts = lawnWall.points as P2[];
      const wa = lwPts[1]; // (14.99, 86.22)
      const wb = lwPts[2]; // (24.5, 96.17)
      const wdx = wb[0] - wa[0];
      const wdz = wb[1] - wa[1];
      const wLen = Math.hypot(wdx, wdz) || 1;
      const wux = wdx / wLen;
      const wuz = wdz / wLen;
      const wnx = wuz; // NE toward beach lane
      const wnz = -wux;
      const leftWallH = 1.95;

      for (let i = 0; i < 12; i++) {
        const f = lerp(0.42, 0.94, i / 11);
        // Rooted 0.48 m SW behind the white stepped wall (strictly clear of the beach lane footway!)
        const gx = wa[0] + wdx * f - wnx * 0.48;
        const gz = wa[1] + wdz * f - wnz * 0.48;
        const gY = x3Y(gx, gz);
        const topY = gY + leftWallH;
        const peekH = range(rng, 0.32, 0.86);

        // Woody shrub stems rising from behind the wall to the coping crest
        const sTop = v3(gx + wnx * 0.26, topY + peekH * 0.55, gz + wnz * 0.26);
        rod(bark, v3(gx, topY - 0.5, gz), sTop, 0.022, 0.01, 5);

        // Lush fine garden leaves & sparse subtle pink/magenta blooms peeking over the stepped white wall crest
        for (let k = 0; k < 14; k++) {
          const az = k * 2.39996 + rng() * 0.5;
          const root = v3(
            gx + wux * range(rng, -0.35, 0.35) + wnx * range(rng, -0.05, 0.42),
            topY + range(rng, -0.04, peekH),
            gz + wuz * range(rng, -0.35, 0.35) + wnz * range(rng, -0.05, 0.42),
          );
          const dir = v3(
            wnx * range(rng, 0.2, 0.85) + wux * Math.cos(az) * 0.55,
            range(rng, 0.15, 0.95),
            wnz * range(rng, 0.2, 0.85) + wuz * Math.cos(az) * 0.55,
          );
          const isAccent = k === 0 && i % 2 === 0;
          const len = range(rng, 0.11, 0.18);
          addBroadLeafCard(
            leaf,
            root,
            dir,
            len,
            len * range(rng, 0.42, 0.64),
            range(rng, -1.0, 1.0),
            0.018,
            isAccent ? range(rng, 1.08, 1.42) : range(rng, 0.18, 0.58),
          );
        }
      }
    }
  }
}
