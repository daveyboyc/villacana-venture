import { Vector3, type Material } from "three";
import carPark from "../../../../data/picasso_car_park.json";
import carParkDetails from "../../../../data/picasso_car_park_details.json";
import cervantesEastDetails from "../../../../data/cervantes_east_details.json";
import entranceDetails from "../../../../data/picasso_entrance_details.json";
import forecourt from "../../../../data/picasso_forecourt.json";
import formalGarden from "../../../../data/picasso_formal_garden.json";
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
 * Bird-of-paradise (Strelitzia) clump: rooted woody base + radiating upright petioles + broad paddle leaves.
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
  const count = 13;
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 + range(rng, -0.18, 0.18);
    const spread = range(rng, 0.25, 0.78) * scale;
    const stalkH = range(rng, 0.85, 1.48) * scale;
    const stalkTop = v3(x + Math.cos(a) * spread, bedY + stalkH, z + Math.sin(a) * spread);
    rod(stemGreen, rootBase, stalkTop, 0.022 * scale, 0.012 * scale, 4);
    addLeafBlade(
      leaf,
      stalkTop,
      a,
      0.56 * scale * range(rng, 0.85, 1.15),
      0.22 * scale * range(rng, 0.85, 1.15),
      0.22 * scale,
      0.34 * scale,
      range(rng, 0.42, 0.72),
    );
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
    const count = Math.max(1, Math.round(len / tuftStep));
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

/** Smooth multi-segment curved branch/trunk chain using tapered cylindrical segments. */
function addCurvedLimb(
  bark: MeshBuilder,
  pts: readonly Vector3[],
  radii: readonly number[],
  sides: number,
): void {
  for (let i = 0; i + 1 < pts.length; i++) {
    rod(bark, pts[i], pts[i + 1], radii[i], radii[i + 1], sides);
  }
}

/** Rounded knobby pollard burl head with woody callus lobules and upright pruned twig knuckles. */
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
  const p1 = neck.clone().addScaledVector(dir, 0.11);
  const p2 = neck.clone().addScaledVector(dir, 0.24);
  const p3 = neck.clone().addScaledVector(dir, 0.34);
  const p4 = neck.clone().addScaledVector(dir, 0.4);
  // Bulbous multi-ring rounded pollard club head (10-sided)
  rod(bark, p0, p1, neckR, burlR * 0.94, 10);
  rod(bark, p1, p2, burlR * 0.94, burlR * 1.06, 10);
  rod(bark, p2, p3, burlR * 1.06, burlR * 0.82, 10);
  rod(bark, p3, p4, burlR * 0.82, burlR * 0.36, 10);

  // 4 eccentric knobby callus lobules around the burl shoulder for organic gnarled silhouette
  for (let l = 0; l < 4; l++) {
    const a = (l / 4) * Math.PI * 2 + range(rng, -0.3, 0.3);
    const lobBase = p2.clone().add(v3(Math.cos(a) * burlR * 0.35, -0.02, Math.sin(a) * burlR * 0.35));
    const lobMid = lobBase.clone().add(v3(Math.cos(a) * burlR * 0.58, range(rng, 0.02, 0.08), Math.sin(a) * burlR * 0.58));
    const lobTip = lobMid.clone().add(v3(Math.cos(a) * burlR * 0.22, 0.04, Math.sin(a) * burlR * 0.22));
    rod(bark, lobBase, lobMid, burlR * 0.46, burlR * 0.42, 8);
    rod(bark, lobMid, lobTip, burlR * 0.42, burlR * 0.18, 8);
  }

  // Short upright 2-segment pruned winter twig knuckles sprouting from the burl crown (IMG_3202)
  for (let s = 0; s < shootCount; s++) {
    const a = (s / shootCount) * Math.PI * 2 + range(rng, -0.35, 0.35);
    const rOff = burlR * range(rng, 0.28, 0.65);
    const sRoot = p3.clone().add(v3(Math.cos(a) * rOff, range(rng, -0.04, 0.03), Math.sin(a) * rOff));
    const sLen = range(rng, 0.2, 0.36);
    const out = range(rng, 0.06, 0.15);
    const sMid = sRoot.clone().add(v3(Math.cos(a) * out * 0.72, sLen * 0.52, Math.sin(a) * out * 0.72));
    const sTip = sMid.clone().add(v3(Math.cos(a) * out * 0.28, sLen * 0.48, Math.sin(a) * out * 0.28));
    const rBase = range(rng, 0.026, 0.036);
    rod(bark, sRoot, sMid, rBase, rBase * 0.66, 8);
    rod(bark, sMid, sTip, rBase * 0.66, rBase * 0.34, 6);
  }
}

/**
 * Iconic Cervantes east mouth bare-forked pollarded tree (`IMG_3202`):
 * 12-sided subtly curved, organically flared gnarly trunk with root buttresses,
 * multi-segment bent boughs, rounded knobby pollard burls, and upright winter twig knuckles.
 */
function buildCervantesPollardedTree(
  bark: MeshBuilder,
  rng: Rng,
  x: number,
  z: number,
): void {
  const groundY = x3Y(x, z);
  const pt = (dx: number, dy: number, dz: number): Vector3 => v3(x + dx, groundY + dy, z + dz);

  // 1. Subtly curved, organically flared 12-sided gnarly trunk
  const trunkPts = [
    pt(0.0, -0.18, 0.0),
    pt(0.015, 0.18, -0.01),
    pt(0.045, 0.68, -0.028),
    pt(0.055, 1.24, -0.018),
    pt(0.018, 1.76, 0.016),
    pt(-0.022, 2.16, 0.028),
  ];
  const trunkRadii = [0.295, 0.232, 0.204, 0.196, 0.208, 0.236];
  addCurvedLimb(bark, trunkPts, trunkRadii, 12);

  // Fluted root-flare buttresses gripping the lawn cleanly
  for (let r = 0; r < 5; r++) {
    const a = (r / 5) * Math.PI * 2 + range(rng, -0.22, 0.22);
    const rBot = pt(Math.cos(a) * 0.24, -0.16, Math.sin(a) * 0.24);
    const rMid = pt(Math.cos(a) * 0.17, 0.12, Math.sin(a) * 0.17);
    const rTop = pt(Math.cos(a) * 0.09, 0.44, Math.sin(a) * 0.09);
    rod(bark, rBot, rMid, 0.105, 0.082, 8);
    rod(bark, rMid, rTop, 0.082, 0.036, 8);
  }

  // Gnarled crotch boss + small healed side knot seen in IMG_3202
  const crotch = trunkPts[trunkPts.length - 1];
  rod(bark, crotch.clone().add(v3(0, -0.14, 0)), crotch.clone().add(v3(0, 0.16, 0)), 0.228, 0.21, 12);
  rod(bark, pt(-0.1, 1.88, 0.06), pt(-0.24, 1.98, 0.11), 0.078, 0.054, 8);
  rod(bark, pt(-0.24, 1.98, 0.11), pt(-0.28, 2.02, 0.12), 0.054, 0.026, 8);

  // 2. Multi-segment bent primary & secondary pollard boughs (10-sided)
  // Arm 1: tall dominant right-leaning upright bough (h ~ 4.35 m)
  const arm1 = [
    crotch.clone().add(v3(0.04, -0.02, -0.02)),
    pt(0.22, 2.66, -0.14),
    pt(0.39, 3.18, -0.26),
    pt(0.46, 3.66, -0.33),
    pt(0.45, 4.02, -0.34),
  ];
  addCurvedLimb(bark, arm1, [0.155, 0.138, 0.122, 0.114, 0.122], 10);
  addPollardBurl(bark, rng, arm1[4], v3(0.06, 1.0, -0.05), 0.122, 0.175, 5);

  // Arm 2: tall left-centre curving upright bough (h ~ 4.25 m)
  const arm2 = [
    crotch.clone().add(v3(-0.04, -0.02, 0.02)),
    pt(-0.24, 2.62, 0.14),
    pt(-0.38, 3.16, 0.25),
    pt(-0.44, 3.64, 0.3),
    pt(-0.41, 3.96, 0.29),
  ];
  addCurvedLimb(bark, arm2, [0.15, 0.132, 0.118, 0.11, 0.118], 10);
  addPollardBurl(bark, rng, arm2[4], v3(-0.08, 1.0, 0.06), 0.118, 0.17, 5);

  // Arm 3: lower sweeping outer-left elbow bough branching off Arm 2 (IMG_3202 left silhouette)
  const arm3 = [
    arm2[1].clone(),
    pt(-0.56, 2.78, 0.34),
    pt(-0.79, 3.06, 0.47),
    pt(-0.84, 3.44, 0.49),
  ];
  addCurvedLimb(bark, arm3, [0.115, 0.098, 0.09, 0.096], 10);
  addPollardBurl(bark, rng, arm3[3], v3(-0.18, 0.98, 0.12), 0.096, 0.145, 4);

  // Arm 4: high outer-right forked arm branching off Arm 1 (IMG_3202 right twin head)
  const arm4 = [
    arm1[2].clone(),
    pt(0.62, 3.36, -0.18),
    pt(0.77, 3.64, -0.1),
  ];
  addCurvedLimb(bark, arm4, [0.108, 0.092, 0.098], 10);
  addPollardBurl(bark, rng, arm4[2], v3(0.28, 0.95, 0.14), 0.098, 0.148, 4);

  // Arm 5: back-depth curving bough for full 3D silhouette from all angles
  const arm5 = [
    crotch.clone().add(v3(-0.02, 0.02, -0.04)),
    pt(-0.08, 2.74, -0.34),
    pt(-0.14, 3.28, -0.56),
    pt(-0.12, 3.7, -0.62),
  ];
  addCurvedLimb(bark, arm5, [0.128, 0.11, 0.098, 0.104], 10);
  addPollardBurl(bark, rng, arm5[3], v3(-0.04, 0.98, -0.18), 0.104, 0.15, 4);
}

/**
 * Tall Norfolk Island Pine (Araucaria heterophylla) at (-56.5, 44.0), h = 13.5 m (`IMG_3098`).
 * Straight tapered trunk + 14 distinct horizontal whorled tiers with thick dark-green upturned
 * needle sprays forming the iconic dense pyramidal coastal pine silhouette.
 */
function buildNorfolkPine(
  bark: MeshBuilder,
  leaf: MeshBuilder,
  rng: Rng,
  x: number,
  z: number,
  height: number,
): void {
  const groundY = x3Y(x, z);
  const segs = 14;
  let prev = v3(x, groundY - 0.18, z);
  for (let i = 1; i <= segs; i++) {
    const t = i / segs;
    const next = v3(x, groundY - 0.18 + (height + 0.18) * t, z);
    rod(bark, prev, next, lerp(0.3, 0.032, (i - 1) / segs), lerp(0.3, 0.032, t), 8);
    prev = next;
  }

  // 14 dense tiered horizontal whorls from 2.5 m to apex forming a crisp pyramidal silhouette
  const whorls = 14;
  for (let w = 0; w < whorls; w++) {
    const frac = w / (whorls - 1);
    const wy = groundY + lerp(2.5, height - 0.18, frac);
    const tierR = lerp(3.4, 0.42, Math.pow(frac, 0.88));
    const branches = w < 6 ? 8 : w < 11 ? 7 : 6;
    const rotOffset = w * 0.72;

    // Inner-whorl dark needle collar hugging the trunk so tiers never look bare inside
    for (let c = 0; c < 5; c++) {
      const ca = rotOffset + (c / 5) * Math.PI * 2 + range(rng, -0.2, 0.2);
      const collarRoot = v3(x + Math.cos(ca) * 0.16, wy - 0.05, z + Math.sin(ca) * 0.16);
      const collarDir = v3(Math.cos(ca) * 0.82, 0.56, Math.sin(ca) * 0.82);
      addBroadLeafCard(
        leaf,
        collarRoot,
        collarDir,
        lerp(0.62, 0.3, frac),
        lerp(0.28, 0.16, frac),
        range(rng, -0.5, 0.5),
        0.04,
        range(rng, 0.04, 0.18),
      );
    }

    for (let b = 0; b < branches; b++) {
      const a = rotOffset + (b / branches) * Math.PI * 2 + range(rng, -0.09, 0.09);
      const dx = Math.cos(a);
      const dz = Math.sin(a);
      const px = -dz;
      const pz = dx;
      const p0 = v3(x, wy, z);
      const pMid = v3(x + dx * tierR * 0.58, wy - tierR * 0.08, z + dz * tierR * 0.58);
      const pTip = v3(x + dx * tierR, wy + tierR * 0.17, z + dz * tierR);
      rod(bark, p0, pMid, lerp(0.058, 0.022, frac), lerp(0.036, 0.014, frac), 5);
      rod(bark, pMid, pTip, lerp(0.036, 0.014, frac), 0.008, 4);

      // Thick upturned Araucaria needle sprays paired along both sides & top of every branch
      const sprays = Math.max(4, Math.round(tierR * 3.1));
      for (let s = 1; s <= sprays; s++) {
        const u = s / sprays;
        const anchor =
          u < 0.58
            ? p0.clone().lerp(pMid, u / 0.58)
            : pMid.clone().lerp(pTip, (u - 0.58) / 0.42);
        const lenScale = lerp(1.0, 0.68, u * 0.65) * lerp(1.0, 0.54, frac);

        for (const sideSign of [-1, 1] as const) {
          const outDir = v3(
            dx * 0.58 + px * sideSign * 0.72,
            range(rng, 0.42, 0.84),
            dz * 0.58 + pz * sideSign * 0.72,
          );
          addBroadLeafCard(
            leaf,
            anchor,
            outDir,
            range(rng, 0.34, 0.52) * lenScale,
            range(rng, 0.16, 0.24) * lenScale,
            range(rng, -0.65, 0.65),
            0.035,
            range(rng, 0.04, 0.22),
          );
          // Secondary upturned upper needle plume creating lush vertical tier thickness
          const upDir = v3(
            dx * 0.34 + px * sideSign * 0.48,
            range(rng, 0.78, 1.15),
            dz * 0.34 + pz * sideSign * 0.48,
          );
          addBroadLeafCard(
            leaf,
            anchor.clone().add(v3(0, 0.04, 0)),
            upDir,
            range(rng, 0.28, 0.44) * lenScale,
            range(rng, 0.14, 0.21) * lenScale,
            range(rng, -0.8, 0.8),
            0.03,
            range(rng, 0.05, 0.24),
          );
        }
      }

      // Upturned terminal brush tuft at the branch tip
      for (let k = 0; k < 3; k++) {
        const tipDir = v3(
          dx * 0.78 + px * (k - 1) * 0.42,
          range(rng, 0.62, 1.05),
          dz * 0.78 + pz * (k - 1) * 0.42,
        );
        addBroadLeafCard(
          leaf,
          pTip,
          tipDir,
          lerp(0.42, 0.22, frac),
          lerp(0.18, 0.11, frac),
          range(rng, -0.5, 0.5),
          0.03,
          range(rng, 0.05, 0.23),
        );
      }
    }
  }

  // Iconic pointed upright terminal Araucaria apex plume (IMG_3098)
  const apexBase = v3(x, groundY + height - 0.18, z);
  for (let p = 0; p < 8; p++) {
    const a = p * 2.39996 + rng() * 0.25;
    const pRoot = apexBase.clone().add(v3(Math.cos(a) * 0.06, p * 0.055, Math.sin(a) * 0.06));
    const pDir = v3(Math.cos(a) * 0.34, 1.0, Math.sin(a) * 0.34);
    addBroadLeafCard(
      leaf,
      pRoot,
      pDir,
      range(rng, 0.32, 0.46),
      range(rng, 0.13, 0.18),
      range(rng, -0.5, 0.5),
      0.025,
      range(rng, 0.04, 0.2),
    );
  }
}

/**
 * Tapered 8-sided irregular Mediterranean cypress foliage column rooted `-0.20 m` into soil
 * (`IMG_3125`, `IMG_3129`). Builds an organic undulating dark-green volume tapering smoothly to a
 * rounded-pointed top (NO sharp picket spikes), richly cloaked along the road-facing flank and
 * crown with dense overlapping feathered cypress foliage fronds (`vPSeed = 0.12..0.48`).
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
  const leanX = range(rng, -0.09, 0.09);
  const leanZ = range(rng, -0.09, 0.09);
  const phase = rng() * Math.PI * 2;

  // 8-sided irregular undulating tapered cypress core with smooth rounded-pointed crown
  const sides = 8;
  const fracs = [0.0, 0.14, 0.34, 0.54, 0.72, 0.85, 0.93];
  const radEnv = [0.88, 0.96, 0.92, 0.8, 0.62, 0.38, 0.18];

  const rings: V3[][] = [];
  for (let r = 0; r < fracs.length; r++) {
    const f = fracs[r];
    const wy = r === 0 ? groundY - 0.2 : groundY + height * f;
    const cx = x + leanX * f;
    const cz = z + leanZ * f;
    const baseR = radius * radEnv[r];
    const ring: V3[] = [];
    for (let s = 0; s < sides; s++) {
      const a = (s / sides) * Math.PI * 2 + phase * 0.25;
      // Smoothly correlated organic irregularity across height and azimuth
      const lump =
        1.0 +
        0.09 * Math.sin(a * 2 + phase + f * 3.1) +
        0.06 * Math.cos(a * 3 - phase * 1.4 + f * 4.5);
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
      // Outward normal (+R): (bot[s] - bot[sNext]) x (top[sNext] - bot[sNext]) = (-T) x (+Y) = +R
      core.quad(bot[sNext], bot[s], top[s], top[sNext]);
    }
  }
  // Soft rounded-pointed crown cap (never a needle-thin spike)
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

  // Dense overlapping feathered cypress foliage fronds (vPSeed = 0.12..0.48), extra lush on road-facing flank
  const tiers = 10;
  for (let t = 0; t < tiers; t++) {
    const frac = 0.06 + (t / (tiers - 1)) * 0.88;
    const wy = groundY + height * frac;
    const cx = x + leanX * frac;
    const cz = z + leanZ * frac;
    const env =
      frac < 0.34
        ? lerp(0.92, 0.96, frac / 0.34)
        : lerp(0.96, 0.22, Math.pow((frac - 0.34) / 0.66, 1.25));
    const rTier = radius * env;

    const slots = 8;
    for (let k = 0; k < slots; k++) {
      const a = phase + t * 0.48 + (k / slots) * Math.PI * 2 + range(rng, -0.18, 0.18);
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      // Bias frond density toward the road-facing hemisphere so X3G/X3H read super soft & feathery
      const roadDot = ca * roadNx + sa * roadNz;
      const frondCount = roadDot > -0.15 ? 3 : 1;
      const anchor = v3(cx + ca * rTier * 0.86, wy, cz + sa * rTier * 0.86);
      const tx = -sa;
      const tz = ca;

      for (let f = 0; f < frondCount; f++) {
        const fRoot = anchor
          .clone()
          .add(
            v3(
              tx * range(rng, -0.18, 0.18) + ca * range(rng, -0.06, 0.08),
              range(rng, -0.22, 0.24),
              tz * range(rng, -0.18, 0.18) + sa * range(rng, -0.06, 0.08),
            ),
          );
        const fDir = v3(
          ca * range(rng, 0.45, 0.82) + tx * range(rng, -0.36, 0.36),
          range(rng, 0.58, 1.05),
          sa * range(rng, 0.45, 0.82) + tz * range(rng, -0.36, 0.36),
        );
        const fLen = lerp(0.68, 0.42, frac) * range(rng, 0.84, 1.18);
        const fWid = fLen * range(rng, 0.52, 0.68);
        addBroadLeafCard(
          leaf,
          fRoot,
          fDir,
          fLen,
          fWid,
          range(rng, -0.75, 0.75),
          fLen * 0.1,
          range(rng, 0.12, 0.48),
        );
      }
    }
  }

  // Soft rounded organic cypress crown tufts (broad overlapping feathered tops, ZERO picket pins)
  const crownBase = v3(x + leanX * 0.94, groundY + height * 0.92, z + leanZ * 0.94);
  for (let p = 0; p < 10; p++) {
    const a = p * 2.39996 + rng() * 0.35;
    const rOff = radius * range(rng, 0.08, 0.26);
    const root = crownBase
      .clone()
      .add(v3(Math.cos(a) * rOff, range(rng, -0.14, 0.18), Math.sin(a) * rOff));
    const dir = v3(Math.cos(a) * range(rng, 0.32, 0.62), range(rng, 0.72, 1.0), Math.sin(a) * range(rng, 0.32, 0.62));
    const len = range(rng, 0.42, 0.6);
    addBroadLeafCard(
      leaf,
      root,
      dir,
      len,
      len * range(rng, 0.56, 0.72),
      range(rng, -0.8, 0.8),
      len * 0.1,
      range(rng, 0.14, 0.46),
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
 * Red-and-white striped cylindrical safety bollard rooted `-0.14 m` into paving.
 */
function buildRedWhiteBollard(
  mats: X3Mats,
  batch: (mat: Material) => MeshBuilder,
  x: number,
  z: number,
  height = 0.87,
): void {
  const stripe = batch(mats.redStripe);
  const red = batch(mats.base.lifeRing);
  const dark = batch(mats.base.ironBlack);
  const baseY = x3Y(x, z);

  rod(dark, v3(x, baseY - 0.14, z), v3(x, baseY + 0.04, z), 0.092, 0.085, 10);
  rod(stripe, v3(x, baseY + 0.02, z), v3(x, baseY + height - 0.04, z), 0.075, 0.075, 10);
  rod(red, v3(x, baseY + height - 0.04, z), v3(x, baseY + height, z), 0.075, 0.042, 10);
}

/**
 * Entry / exit car-park boom barrier (`IMG_3131`, `picasso_car_park.json`):
 * white drive cabinet + red cap at pivot, red/white striped boom arm at h = 0.95 m,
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
    8,
  );

  // Red-and-white striped boom arm: closed horizontally at h = 0.95 m or raised upward at `raisedAngleDeg`
  const vx = -uz;
  const vz = ux;
  const armOffset = 0.21;
  const armStart = v3(pivot[0] + vx * armOffset + ux * 0.05, pivY + 0.95, pivot[1] + vz * armOffset + uz * 0.05);
  const armEnd = v3(restPost[0] + vx * armOffset - ux * 0.02, restY + 0.95, restPost[1] + vz * armOffset - uz * 0.02);
  const armLen = armStart.distanceTo(armEnd);
  if (raisedAngleDeg > 0) {
    const hubX = pivot[0] + vx * armOffset;
    const hubY = pivY + 0.95;
    const hubZ = pivot[1] + vz * armOffset;
    const rad = (raisedAngleDeg * Math.PI) / 180;
    const cosA = Math.cos(rad);
    const sinA = Math.sin(rad);
    const armPt = (a: number, h: number, s: number): V3 => [
      hubX + ux * (a * cosA - h * sinA) + vx * s,
      hubY + a * sinA + h * cosA,
      hubZ + uz * (a * cosA - h * sinA) + vz * s,
    ];
    frustum(
      stripe,
      [
        armPt(-0.04, -0.045, -0.024),
        armPt(armLen, -0.045, -0.024),
        armPt(armLen, -0.045, 0.024),
        armPt(-0.04, -0.045, 0.024),
      ],
      [
        armPt(-0.04, 0.045, -0.024),
        armPt(armLen, 0.045, -0.024),
        armPt(armLen, 0.045, 0.024),
        armPt(-0.04, 0.045, 0.024),
      ],
    );
  } else {
    const armCx = (armStart.x + armEnd.x) * 0.5;
    const armCz = (armStart.z + armEnd.z) * 0.5;
    const armY = (armStart.y + armEnd.y) * 0.5;
    obox6(stripe, armCx, armCz, ux, uz, -armLen * 0.5, armLen * 0.5, -0.024, 0.024, armY - 0.045, armY + 0.045);
  }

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
 * Sleek beveled procedural European car placed at an exact `ParkedCarSpec` from `./plan.ts`
 * so visual vehicles match collision 100%, with sloped bonnet, tapered curved greenhouse,
 * recessed dark air intake, slim wraparound headlights/taillights, alloy rims & blank white plates.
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

  /** Loft a closed sequence of symmetric cross-section rings from rear (-u) to front (+u). */
  const loftRings = (b: MeshBuilder, rings: V3[][]): void => {
    const mCount = rings[0].length;
    for (let k = 0; k + 1 < rings.length; k++) {
      const r0 = rings[k];
      const r1 = rings[k + 1];
      for (let m = 0; m < mCount; m++) {
        const mNext = (m + 1) % mCount;
        b.quad(r1[m], r0[m], r0[mNext], r1[mNext]);
      }
    }
    // End caps: rear (-u) and front (+u)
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
      for (let m = 0; m < mCount; m++) {
        const mNext = (m + 1) % mCount;
        const i0 = b.vertex(ring[m], n, 0, 0);
        const i1 = b.vertex(ring[mNext], n, 0, 0);
        if (isFront) b.tri(cIdx, i0, i1);
        else b.tri(cIdx, i1, i0);
      }
    };
    capRing(rings[0], false);
    capRing(rings[rings.length - 1], true);
  };

  /** Build a 10-point symmetric sculpted cross-section ring at longitudinal station `a`. */
  const bodySection = (
    a: number,
    yBot: number,
    cBot: number,
    ySill: number,
    cSill: number,
    yCrease: number,
    cCrease: number,
    yShoulder: number,
    cShoulder: number,
    yCrown: number,
    cCrown: number,
  ): V3[] => [
    pt(a, yBot, -cBot),
    pt(a, ySill, -cSill),
    pt(a, yCrease, -cCrease),
    pt(a, yShoulder, -cShoulder),
    pt(a, yCrown, -cCrown),
    pt(a, yCrown, cCrown),
    pt(a, yShoulder, cShoulder),
    pt(a, yCrease, cCrease),
    pt(a, ySill, cSill),
    pt(a, yBot, cBot),
  ];

  const isSuv = H > 1.53;
  const isHatch = H <= 1.47;
  const wheelR = isSuv ? 0.325 : 0.295;
  const wheelW = 0.195;
  const hw = W * 0.5;
  const hl = L * 0.5;
  const sillY = isSuv ? 0.24 : 0.21;
  const beltY = isSuv ? 0.92 : 0.82;
  const hoodTopY = isSuv ? 0.85 : 0.75;
  const noseTopY = isSuv ? 0.67 : 0.58;
  const rearDeckY = isSuv ? 0.91 : isHatch ? 0.84 : 0.79;

  // 1. Smooth 14-sided cylindrical tyres seated cleanly on asphalt + multi-ring metallic alloy rims
  for (const axSign of [-1, 1] as const) {
    const a = axSign * axle;
    const wy = gAt(a) + wheelR;
    for (const side of [-1, 1] as const) {
      const cOut = side * (hw - 0.022);
      const cIn = cOut - side * wheelW;
      const pIn = v3(car.x + ux * a + vx * cIn, wy, car.z + uz * a + vz * cIn);
      const pOut = v3(car.x + ux * a + vx * cOut, wy, car.z + uz * a + vz * cOut);
      rod(tyre, pIn, pOut, wheelR, wheelR, 14);
      // Recessed dark wheel-well arch cutout hugging the tyre inside the fender line
      const wellOut = cOut + side * 0.012;
      const wellIn = cIn - side * 0.03;
      rod(
        dark,
        v3(car.x + ux * a + vx * wellIn, wy + 0.02, car.z + uz * a + vz * wellIn),
        v3(car.x + ux * a + vx * wellOut, wy + 0.02, car.z + uz * a + vz * wellOut),
        wheelR * 1.12,
        wheelR * 1.07,
        10,
      );
      // Outer metallic silver alloy rim dish + inner dark brake hub cap
      const pRimIn = v3(car.x + ux * a + vx * (cOut - side * 0.008), wy, car.z + uz * a + vz * (cOut - side * 0.008));
      const pRimOut = v3(car.x + ux * a + vx * (cOut + side * 0.014), wy, car.z + uz * a + vz * (cOut + side * 0.014));
      rod(steel, pRimIn, pRimOut, wheelR * 0.66, wheelR * 0.58, 12);
      const pCapOut = v3(car.x + ux * a + vx * (cOut + side * 0.02), wy, car.z + uz * a + vz * (cOut + side * 0.02));
      rod(dark, pRimOut, pCapOut, wheelR * 0.22, wheelR * 0.17, 8);
    }
  }

  // 2. Recessed dark underbody pan & lower sill shadow skirt
  frustum(
    dark,
    quad4(-hl + 0.14, hl - 0.14, -hw + 0.16, hw - 0.16, sillY - 0.04),
    quad4(-hl + 0.1, hl - 0.1, -hw + 0.11, hw - 0.11, sillY + 0.09),
  );

  // 3. Sculpted multi-station beveled lower body (rounded rear bumper, creased flanks, sloped bonnet, rounded nose)
  paint.seed = car.seed;
  const cowlA = hl * 0.44;
  const rearDeckA = isHatch || isSuv ? -hl + 0.24 : -hl * 0.66;
  const midHoodA = lerp(cowlA, hl - 0.18, 0.52);

  const lowerSections: V3[][] = [
    // Rear bumper tail (rounded inward corners)
    bodySection(
      -hl,
      sillY + 0.08,
      hw * 0.68,
      sillY + 0.14,
      hw * 0.78,
      0.55,
      hw * 0.82,
      rearDeckY - 0.08,
      hw * 0.76,
      rearDeckY - 0.04,
      hw * 0.58,
    ),
    // Rear bumper shoulder bevel
    bodySection(
      -hl + 0.14,
      sillY + 0.02,
      hw * 0.84,
      sillY + 0.08,
      hw * 0.94,
      0.57,
      hw * 0.97,
      rearDeckY - 0.02,
      hw * 0.9,
      rearDeckY,
      hw * 0.74,
    ),
    // Rear deck / rear quarter flank
    bodySection(
      rearDeckA,
      sillY,
      hw * 0.9,
      sillY + 0.06,
      hw * 0.98,
      0.58,
      hw,
      beltY - 0.03,
      hw * 0.93,
      beltY + 0.01,
      hw * 0.78,
    ),
    // Mid-door sculpted flank with subtle horizontal body crease
    bodySection(
      lerp(rearDeckA, cowlA, 0.5),
      sillY,
      hw * 0.91,
      sillY + 0.06,
      hw * 0.98,
      0.57,
      hw,
      beltY - 0.03,
      hw * 0.93,
      beltY + 0.01,
      hw * 0.78,
    ),
    // Windscreen cowl / front fender shoulder
    bodySection(
      cowlA,
      sillY,
      hw * 0.9,
      sillY + 0.06,
      hw * 0.98,
      0.56,
      hw,
      hoodTopY,
      hw * 0.92,
      hoodTopY + 0.045,
      hw * 0.68,
    ),
    // Sloped mid-bonnet station (smoothly descending toward rounded nose)
    bodySection(
      midHoodA,
      sillY + 0.01,
      hw * 0.88,
      sillY + 0.07,
      hw * 0.96,
      0.52,
      hw * 0.98,
      lerp(hoodTopY, noseTopY, 0.44),
      hw * 0.88,
      lerp(hoodTopY, noseTopY, 0.4) + 0.035,
      hw * 0.64,
    ),
    // Front bumper-to-hood chamfer
    bodySection(
      hl - 0.16,
      sillY + 0.03,
      hw * 0.8,
      sillY + 0.09,
      hw * 0.9,
      0.47,
      hw * 0.92,
      noseTopY + 0.02,
      hw * 0.82,
      noseTopY + 0.045,
      hw * 0.58,
    ),
    // Lower rounded front nose (raked bumper)
    bodySection(
      hl,
      sillY + 0.07,
      hw * 0.62,
      sillY + 0.12,
      hw * 0.72,
      0.42,
      hw * 0.76,
      noseTopY - 0.04,
      hw * 0.68,
      noseTopY - 0.02,
      hw * 0.48,
    ),
  ];
  loftRings(paint, lowerSections);

  // 4. Tapered curved cabin greenhouse (inward-tapered glass + arched roof crown + A/B/C pillars)
  const roofFrontA = hl * 0.1;
  const roofBackA = isSuv ? -hl + 0.3 : isHatch ? -hl + 0.36 : -hl * 0.48;
  const roofMidA = lerp(roofBackA, roofFrontA, 0.52);
  const glassRearA = isSuv ? -hl + 0.1 : isHatch ? -hl + 0.14 : -hl * 0.66;
  const glassFrontA = cowlA - 0.02;
  const glassBotHW = hw * 0.89;
  const roofRailHW = hw * 0.71;
  const roofCrownHW = hw * 0.54;
  const roofRailY = H - 0.05;

  // Tapered sloped cabin glass volume
  frustum(
    glass,
    quad4(glassRearA, glassFrontA, -glassBotHW, glassBotHW, beltY - 0.02),
    quad4(roofBackA, roofFrontA, -roofRailHW, roofRailHW, roofRailY),
  );

  // Smoothly arched curved painted roof crown over the cabin
  const roofSection = (a: number, yRail: number, yCrown: number, cRail: number, cCrown: number): V3[] => [
    pt(a, yRail - 0.015, -cRail),
    pt(a, yRail, -cRail * 0.96),
    pt(a, yCrown, -cCrown),
    pt(a, yCrown, cCrown),
    pt(a, yRail, cRail * 0.96),
    pt(a, yRail - 0.015, cRail),
  ];
  loftRings(paint, [
    roofSection(roofBackA - 0.03, roofRailY - 0.01, H - 0.032, roofRailHW + 0.01, roofCrownHW),
    roofSection(roofBackA + 0.16, roofRailY + 0.005, H - 0.006, roofRailHW + 0.015, roofCrownHW + 0.02),
    roofSection(roofMidA, roofRailY + 0.01, H + 0.004, roofRailHW + 0.015, roofCrownHW + 0.02),
    roofSection(roofFrontA - 0.14, roofRailY + 0.004, H - 0.01, roofRailHW + 0.012, roofCrownHW + 0.01),
    roofSection(roofFrontA + 0.03, roofRailY - 0.014, H - 0.038, roofRailHW + 0.006, roofCrownHW * 0.95),
  ]);

  // Inward-tapered A-pillars, slim dark B-pillars, sculpted C-pillars, and beveled wing mirrors
  for (const side of [-1, 1] as const) {
    const cBot = side * (glassBotHW + 0.006);
    const cTop = side * (roofRailHW + 0.006);
    rod(paint, v3(...pt(glassFrontA, beltY - 0.01, cBot)), v3(...pt(roofFrontA, roofRailY, cTop)), 0.034, 0.028, 6);
    const bA = lerp(roofBackA, roofFrontA, 0.5);
    rod(dark, v3(...pt(bA, beltY - 0.01, cBot)), v3(...pt(bA, roofRailY, cTop)), 0.032, 0.028, 6);
    rod(paint, v3(...pt(glassRearA + 0.04, beltY - 0.01, cBot)), v3(...pt(roofBackA + 0.03, roofRailY, cTop)), 0.052, 0.042, 6);

    // Compact beveled wing mirror
    const mA = cowlA - 0.16;
    const mRoot = v3(...pt(mA, beltY + 0.01, side * (hw * 0.92)));
    const mOut = v3(...pt(mA - 0.03, beltY + 0.045, side * (hw + 0.1)));
    rod(dark, mRoot, mOut, 0.016, 0.014, 5);
    frustum(
      paint,
      quad4(mA - 0.08, mA + 0.02, side * (hw + 0.03), side * (hw + 0.14), beltY + 0.015),
      quad4(mA - 0.06, mA + 0.01, side * (hw + 0.045), side * (hw + 0.125), beltY + 0.095),
    );
  }

  // 5. Recessed dark front air intake, upper grille, slim wraparound headlights/taillights & blank white plates
  // Lower bumper air intake dam (recessed dark horizontal slot)
  frustum(
    dark,
    quad4(hl - 0.08, hl - 0.002, -0.44, 0.44, sillY + 0.07),
    quad4(hl - 0.09, hl + 0.004, -0.4, 0.4, sillY + 0.17),
  );
  // Sleek upper front radiator grille
  frustum(
    dark,
    quad4(hl - 0.08, hl + 0.005, -0.34, 0.34, noseTopY - 0.15),
    quad4(hl - 0.1, hl - 0.008, -0.31, 0.31, noseTopY - 0.06),
  );

  // Slim wraparound headlight lenses & slim wraparound red taillights (zero boxy squares!)
  for (const side of [-1, 1] as const) {
    const innerC = side * 0.34;
    const fCornerC = side * (hw * 0.79);
    const fWrapC = side * (hw * 0.965);
    const cMinF = Math.min(innerC, fCornerC);
    const cMaxF = Math.max(innerC, fCornerC);
    const hlBot = noseTopY - 0.135;
    const hlTop = noseTopY - 0.05;

    // Dark recessed headlamp housing bezel
    frustum(
      dark,
      quad4(hl - 0.1, hl + 0.002, cMinF, cMaxF, hlBot - 0.012),
      quad4(hl - 0.12, hl - 0.012, cMinF, cMaxF, hlTop + 0.012),
    );
    // Slim angled clear headlight lens (front strip + swept side corner wrap, proud of fender bevel)
    const hlFrontBot =
      side > 0
        ? [pt(hl + 0.01, hlBot, innerC), pt(hl - 0.04, hlBot + 0.01, fCornerC)]
        : [pt(hl - 0.04, hlBot + 0.01, fCornerC), pt(hl + 0.01, hlBot, innerC)];
    const hlFrontTop =
      side > 0
        ? [pt(hl - 0.01, hlTop, innerC), pt(hl - 0.065, hlTop + 0.015, fCornerC)]
        : [pt(hl - 0.065, hlTop + 0.015, fCornerC), pt(hl - 0.01, hlTop, innerC)];
    head.quad(hlFrontBot[1], hlFrontBot[0], hlFrontTop[0], hlFrontTop[1]);
    // Swept side wraparound corner lens
    const hlSideBot0 = pt(hl - 0.04, hlBot + 0.01, fCornerC);
    const hlSideBot1 = pt(hl - 0.22, hlBot + 0.04, fWrapC);
    const hlSideTop0 = pt(hl - 0.065, hlTop + 0.015, fCornerC);
    const hlSideTop1 = pt(hl - 0.25, hlTop + 0.045, fWrapC);
    if (side > 0) head.quad(hlSideBot1, hlSideBot0, hlSideTop0, hlSideTop1);
    else head.quad(hlSideBot0, hlSideBot1, hlSideTop1, hlSideTop0);

    // Slim wraparound red taillights on rear corners (proud of rear quarter bevel)
    const rCornerC = side * (hw * 0.84);
    const rWrapC = side * (hw * 0.985);
    const tlBot = rearDeckY - 0.19;
    const tlTop = rearDeckY - 0.095;
    const tlBackBot0 = pt(-hl - 0.008, tlBot, innerC);
    const tlBackBot1 = pt(-hl + 0.045, tlBot + 0.01, rCornerC);
    const tlBackTop0 = pt(-hl + 0.012, tlTop, innerC);
    const tlBackTop1 = pt(-hl + 0.065, tlTop + 0.01, rCornerC);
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
    quad4(-hl - 0.002, -hl + 0.09, -hw * 0.62, hw * 0.62, sillY + 0.07),
    quad4(-hl + 0.008, -hl + 0.1, -hw * 0.66, hw * 0.66, sillY + 0.16),
  );

  // Slim BLANK white number plates front & rear (zero text!)
  frustum(
    head,
    quad4(hl - 0.025, hl + 0.01, -0.23, 0.23, sillY + 0.15),
    quad4(hl - 0.03, hl + 0.008, -0.23, 0.23, sillY + 0.245),
  );
  frustum(
    head,
    quad4(-hl - 0.01, -hl + 0.025, -0.23, 0.23, sillY + 0.19),
    quad4(-hl - 0.008, -hl + 0.03, -0.23, 0.23, sillY + 0.285),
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
 * Pure geometric white border + icon (no text).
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
  const white = batch(mats.base.ceramicWhite);
  const baseY = x3Y(x, z);

  const fl = Math.hypot(faceX, faceZ) || 1;
  const vx = faceX / fl;
  const vz = faceZ / fl;
  const ux = vz;
  const uz = -vx;
  const postH = 2.15;

  rod(steel, v3(x, baseY - 0.14, z), v3(x, baseY + postH, z), 0.032, 0.03, 8);

  // Steel backing & blue sign plate (0.48 x 0.48 m)
  const sBot = baseY + postH - 0.48;
  const sTop = baseY + postH;
  obox6(steel, x, z, ux, uz, -0.24, 0.24, 0.025, 0.042, sBot, sTop);
  obox6(blue, x, z, ux, uz, -0.23, 0.23, 0.042, 0.05, sBot + 0.01, sTop - 0.01);

  // Geometric white border strips + simplified wheelchair icon on front face (no text)
  const c0 = 0.05;
  const c1 = 0.055;
  obox6(white, x, z, ux, uz, -0.215, 0.215, c0, c1, sTop - 0.036, sTop - 0.018);
  obox6(white, x, z, ux, uz, -0.215, 0.215, c0, c1, sBot + 0.018, sBot + 0.036);
  obox6(white, x, z, ux, uz, -0.215, -0.197, c0, c1, sBot + 0.036, sTop - 0.036);
  obox6(white, x, z, ux, uz, 0.197, 0.215, c0, c1, sBot + 0.036, sTop - 0.036);
  // Stylized geometric icon: head, torso, seat, leg & wheel ring
  const cy = (sBot + sTop) * 0.5;
  obox6(white, x, z, ux, uz, -0.045, 0.005, c0, c1, cy + 0.095, cy + 0.145); // head
  obox6(white, x, z, ux, uz, -0.035, 0.0, c0, c1, cy - 0.015, cy + 0.085); // torso
  obox6(white, x, z, ux, uz, -0.035, 0.08, c0, c1, cy - 0.025, cy + 0.008); // seat
  obox6(white, x, z, ux, uz, 0.06, 0.095, c0, c1, cy - 0.115, cy - 0.015); // leg
  // Wheel arc approximation
  obox6(white, x, z, ux, uz, -0.115, 0.035, c0, c1, cy - 0.13, cy - 0.105);
  obox6(white, x, z, ux, uz, -0.12, -0.095, c0, c1, cy - 0.11, cy - 0.02);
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

    // Cervantes east mouth landmark trees & kerb lantern (IMG_3202)
    const jl = cervantesEastDetails.junctionLawn;
    const [ptx, ptz] = cervantesPt(jl.pollardedTree.s, jl.pollardedTree.o);
    buildCervantesPollardedTree(bark, rng, ptx, ptz);

    const [ftx, ftz] = cervantesPt(jl.featheryTree.s, jl.featheryTree.o);
    buildBroadleafTree(bark, leaf, rng, ftx, ftz, 6.4, 2.8, 0.34, 0.72, 0.2, 5);

    const [bpx, bpz] = cervantesPt(jl.birdOfParadise.s, jl.birdOfParadise.o);
    buildBirdOfParadise(stemGreen, leaf, rng, bpx, bpz, 0.85);

    // Dark-green lantern post bolted onto white kerb corner at Cervantes mouth (IMG_3202)
    const [lx, lz] = cervantesEastDetails.junctionLantern.at as P2;
    buildLanternPost(mats, batch, lx, lz, cervantesEastDetails.junctionLantern.height, 0.1);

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

    // Continuous organic feathered cypress hedge wall along east side of Calle Pintor Picasso
    // (s = -98..-6, e ~ 6.95) with timber garden gate opening near s = -42 (IMG_3125, IMG_3129)
    const gateS0 = -42.75;
    const gateS1 = -41.25;
    const hedgeE = 6.95;

    // Road-facing unit normal (-e direction, facing SW toward Calle Pintor Picasso)
    const [sp0x, sp0z] = servicePt(0, 0);
    const [spRx, spRz] = servicePt(0, -1);
    const rLen = Math.hypot(spRx - sp0x, spRz - sp0z) || 1;
    const roadNx = (spRx - sp0x) / rLen;
    const roadNz = (spRz - sp0z) / rLen;

    const buildCypressSegment = (sStart: number, sEnd: number): void => {
      const span = Math.abs(sEnd - sStart);
      // Tightly overlapping 8-sided irregular cypress foliage columns (r = 0.85..1.15 m, h = 4.2..6.2 m)
      // Zero rectangular boxes and zero uniform picket spikes!
      const step = 1.32;
      const count = Math.max(2, Math.round(span / step) + 1);
      for (let i = 0; i < count; i++) {
        const u = count > 1 ? i / (count - 1) : 0.5;
        const s = lerp(sStart, sEnd, u);
        const atEnd = i === 0 || i === count - 1;
        const eJitter = atEnd ? 0.0 : range(rng, -0.16, 0.22);
        const [cx, cz] = servicePt(s, hedgeE + eJitter);
        // Natural undulating clump heights 4.2..6.2 m (never uniform picket tops)
        const waveH =
          5.05 +
          0.58 * Math.sin(s * 0.14 + 0.5) +
          0.34 * Math.cos(s * 0.33) +
          range(rng, -0.32, 0.38);
        const h = Math.max(4.2, Math.min(6.2, waveH));
        const rad = atEnd ? range(rng, 0.85, 0.92) : range(rng, 0.88, 1.15);
        buildCypressColumn(core, leaf, rng, cx, cz, h, rad, roadNx, roadNz);
      }
    };

    // Hug the gate piers cleanly without encroaching across the vertical-slatted timber gate
    buildCypressSegment(-98.0, gateS0 - 1.05);
    buildCypressSegment(gateS1 + 1.05, -6.0);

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
    const [bwp1X, bwp1Z] = servicePt(2.6, -5.6);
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
    buildClippedHedgeRun(
      core,
      bark,
      leaf,
      rng,
      [parterrePt(-hu, -hv), parterrePt(hu, -hv), parterrePt(hu, hv), parterrePt(-hu, hv)],
      0.55,
      0.65,
      true,
      0.04,
      0.14,
      0.36,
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

    // Curving clipped boxwood border hedge framing the south-end fan-palm beds (+0.18 m soil beds, IMG_3098/3194)
    const southBedLift = 0.18;
    buildClippedHedgeRun(
      core,
      bark,
      leaf,
      rng,
      [
        [-59.2, 31.6],
        [-56.0, 33.1],
        [-51.4, 33.6],
        [-47.0, 31.4],
      ],
      0.58,
      0.64,
      false,
      southBedLift,
      0.14,
      0.38,
    );

    // South-end bed planting: fan palms, bird-of-paradise, tall palms (+0.18 m soil beds) & 13.5 m Norfolk Island Pine
    for (const p of carParkDetails.southEnd.plants) {
      const [px, pz] = p.at as P2;
      if (p.kind === "norfolk_pine") {
        buildNorfolkPine(bark, leaf, rng, px, pz, 13.5);
      } else if (p.kind === "fan_palm") {
        buildFanPalm(palmBark, stemGreen, leaf, rng, px, pz, p.scale, southBedLift);
      } else if (p.kind === "bird_of_paradise") {
        buildBirdOfParadise(stemGreen, leaf, rng, px, pz, p.scale, southBedLift);
      } else {
        buildTallPalm(palmBark, stemGreen, leaf, rng, px, pz, 9.2 * p.scale, 16, x3Y(px, pz) + southBedLift);
      }
    }

    // Extra yucca rosettes in south-end beds
    buildYucca(bark, leaf, rng, -52.6, 34.8, 0.85, 0.08);
    buildYucca(bark, leaf, rng, -47.2, 32.4, 0.78, southBedLift);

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

    // Lush cascading magenta bougainvillea (vPSeed = 1.05..1.45 + dark green leaves)
    // rooted behind/beside and draping over the entire top of the bin-store car-park wall (IMG_3099, 3100)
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
      rod(bark, p0, p1, 0.09, 0.068, 7);
      rod(bark, p1, p2, 0.068, 0.052, 6);
    }

    // Undulating woody horizontal vine bough along wall coping (t = 0.25..13.85 m)
    // ZERO rectangular core boxes — built purely from overlapping rounded organic foliage mounds!
    {
      const boughSegs = 12;
      const [b0x, b0z] = binWallPt(0.25, 0.04);
      let prevBough = v3(b0x, wallTopY + 0.12, b0z);
      for (let s = 1; s <= boughSegs; s++) {
        const ts = lerp(0.25, 13.85, s / boughSegs);
        const [bx, bz] = binWallPt(ts, 0.05 + 0.08 * Math.sin(ts * 1.1));
        const nextBough = v3(bx, wallTopY + 0.12 + 0.07 * Math.cos(ts * 1.4), bz);
        rod(bark, prevBough, nextBough, 0.044, 0.036, 5);
        prevBough = nextBough;
      }
    }

    // Lush, rounded, billowing organic bougainvillea cascade along the bin-store front wall top (IMG_3099, 3100):
    // 34 overlapping rounded foliage mounds (0.28-0.42 m broad leaf clusters, vPSeed = 0.25..0.65 sunlit green
    // + ~25% abundant vibrant magenta-pink bracts vPSeed = 1.05..1.45), wavy height 0.65..1.15 m above coping,
    // spilling organically 0.35-0.55 m down over the white coping edge with zero rectangular box edges.
    const moundCount = 34;
    for (let i = 0; i < moundCount; i++) {
      const u = i / (moundCount - 1);
      const t = lerp(0.28, 13.82, u);
      const [wx, wz] = binWallPt(t, 0.1 + 0.08 * Math.sin(t * 1.35));
      // Wavy organic silhouette height 0.65..1.15 m above wall coping (slightly fuller over doorway t ~ 3.5..6.5)
      const doorwayLift = Math.exp(-Math.pow((t - 4.8) / 2.6, 2)) * 0.14;
      const rawH =
        0.82 +
        0.16 * Math.sin(t * 0.85 + 0.3) +
        0.11 * Math.cos(t * 1.95 - 0.6) +
        doorwayLift +
        range(rng, -0.06, 0.06);
      const moundH = Math.max(0.65, Math.min(1.15, rawH));
      const moundW = range(rng, 0.48, 0.68);
      const moundCenter = v3(wx, wallTopY + moundH * 0.44, wz);

      // Dense inner rounded foliage heart (pure broad curved leaf cards, zero boxes)
      for (let h = 0; h < 8; h++) {
        const az = h * 2.39996 + rng() * 0.5;
        const elev = range(rng, -0.25, 0.8);
        const cosE = Math.cos(elev);
        const dir = v3(Math.cos(az) * cosE, Math.sin(elev), Math.sin(az) * cosE);
        const root = moundCenter
          .clone()
          .add(
            v3(
              bfUx * range(rng, -0.24, 0.24) + cpOutX * range(rng, -0.22, 0.28),
              range(rng, -moundH * 0.28, moundH * 0.28),
              bfUz * range(rng, -0.24, 0.24) + cpOutZ * range(rng, -0.22, 0.28),
            ),
          );
        const len = range(rng, 0.32, 0.42);
        addBroadLeafCard(
          leaf,
          root,
          dir,
          len,
          len * range(rng, 0.72, 0.9),
          range(rng, -1.2, 1.2),
          len * 0.12,
          range(rng, 0.25, 0.5),
        );
      }

      // Billowing upper rounded dome sprays (rich sunlit Mediterranean green + ~25% vibrant magenta bracts)
      for (let k = 0; k < 18; k++) {
        const az = k * 2.39996 + rng() * 0.45;
        const elev = range(rng, -0.1, 0.95);
        const cosE = Math.cos(elev);
        const radial = v3(Math.cos(az) * cosE, Math.sin(elev), Math.sin(az) * cosE);
        const alongOff = bfUx * Math.cos(az) * 0.34;
        const alongOffZ = bfUz * Math.cos(az) * 0.34;
        const outOff = range(rng, -0.34, moundW * 0.78);
        const yOff = range(rng, 0.04, moundH * 0.88);
        const root = v3(
          wx + alongOff + cpOutX * outOff,
          wallTopY + yOff,
          wz + alongOffZ + cpOutZ * outOff,
        );
        const isBract = k % 4 === 0; // 25% vibrant magenta-pink bougainvillea bract clusters
        const len = range(rng, 0.28, 0.42);
        addBroadLeafCard(
          leaf,
          root,
          radial,
          len,
          len * range(rng, 0.68, 0.88),
          range(rng, -1.3, 1.3),
          len * 0.14,
          isBract ? range(rng, 1.05, 1.45) : range(rng, 0.25, 0.65),
        );
      }

      // Organic spilling cascade draping 0.35-0.55 m down over the white coping edge on car-park face
      const drapeDepth =
        0.44 + 0.08 * Math.sin(t * 1.4 + 0.9) + range(rng, -0.05, 0.06); // 0.35..0.55 m
      for (let d = 0; d < 8; d++) {
        const frac = (d + range(rng, 0.05, 0.95)) / 8;
        const dy = -frac * drapeDepth;
        const outDist = lerp(0.38, 0.16, frac) + range(rng, -0.06, 0.08);
        const alongJ = range(rng, -0.26, 0.26);
        const root = v3(
          wx + bfUx * alongJ + cpOutX * outDist,
          wallTopY + 0.12 + dy,
          wz + bfUz * alongJ + cpOutZ * outDist,
        );
        const drapeDir = v3(
          cpOutX * range(rng, 0.32, 0.78) + bfUx * range(rng, -0.42, 0.42),
          range(rng, -0.95, -0.25),
          cpOutZ * range(rng, 0.32, 0.78) + bfUz * range(rng, -0.42, 0.42),
        );
        const isBract = d % 4 === 1; // 25% magenta bracts spilling down the white wall
        const len = range(rng, 0.28, 0.4);
        addBroadLeafCard(
          leaf,
          root,
          drapeDir,
          len,
          len * range(rng, 0.64, 0.84),
          range(rng, -1.1, 1.1),
          len * 0.14,
          isBract ? range(rng, 1.05, 1.45) : range(rng, 0.25, 0.62),
        );
      }

      // Lush inner yard overhang behind wall coping
      for (let yk = 0; yk < 4; yk++) {
        const frac = (yk + 0.5) / 4;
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
        const len = range(rng, 0.28, 0.38);
        addBroadLeafCard(
          leaf,
          root,
          dir,
          len,
          len * 0.72,
          range(rng, -1.0, 1.0),
          len * 0.12,
          isBract ? range(rng, 1.08, 1.42) : range(rng, 0.25, 0.58),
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

    // Climbing pink bougainvillea rooted in Juan Gris mouth wall planter (IMG_3131)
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
      // Extra lush arching magenta & green vine sprays spilling from the Juan Gris planter
      for (let b = 0; b < 14; b++) {
        const frac = b / 14;
        const root = v3(
          jx - frac * 0.45 + range(rng, -0.18, 0.18),
          jY + jgP.height + 0.18 + frac * 1.15,
          jz - frac * 0.2 + range(rng, -0.12, 0.18),
        );
        const dir = v3(range(rng, -0.6, 0.6), range(rng, -0.35, 0.75), range(rng, 0.2, 0.9));
        const isFlower = b % 3 === 0;
        const len = range(rng, 0.24, 0.36);
        addBroadLeafCard(
          leaf,
          root,
          dir,
          len,
          len * 0.72,
          range(rng, -1.1, 1.1),
          0.04,
          isFlower ? range(rng, 1.06, 1.44) : range(rng, 0.26, 0.6),
        );
      }
    }

    // Lush Mediterranean backdrop behind CALLE DE PICASSO plinth & Juan Gris boundary wall (IMG_3131):
    // olive/ficus tree framing the plinth & lantern, overflowing pink bougainvillea along the boundary wall
    // coping, plus tall slender palms & garden canopy rising behind the wall into the blue sky.
    {
      // Spreading olive/ficus garden tree behind the plinth & dark-green lantern
      buildBroadleafTree(bark, leaf, rng, -118.4, -59.1, 4.6, 2.1, 0.2, 0.52, 0.16, 5);

      // Overflowing green & magenta bougainvillea cascading over the curved Juan Gris boundary wall top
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
          const wy = x3Y(wx, wz) + 1.94;
          for (let m = 0; m < 10; m++) {
            const isBract = m % 3 === 0;
            const root = v3(
              wx + range(rng, -0.35, 0.35) + jgNx * range(rng, -0.25, 0.28),
              wy + range(rng, -0.22, 0.52),
              wz + range(rng, -0.35, 0.35) + jgNz * range(rng, -0.25, 0.28),
            );
            const dir = v3(
              jgNx * range(rng, -0.2, 0.85) + range(rng, -0.4, 0.4),
              range(rng, -0.45, 0.85),
              jgNz * range(rng, -0.2, 0.85) + range(rng, -0.4, 0.4),
            );
            const len = range(rng, 0.28, 0.42);
            addBroadLeafCard(
              leaf,
              root,
              dir,
              len,
              len * 0.74,
              range(rng, -1.2, 1.2),
              len * 0.12,
              isBract ? range(rng, 1.05, 1.45) : range(rng, 0.24, 0.62),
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

    // 5b. Sculpted procedural parked cars at exact PARKED_CARS from ./plan.ts (100% collision sync!)
    for (const car of PARKED_CARS) {
      buildParkedCar(mats, batch, car);
    }

    // 5c. South bays & formal garden furniture (IMG_3097, 3098, 3184)
    const [sr0, sr1] = carPark.southRow.points as [P2, P2];
    const southFrame = frameFrom(sr0, [sr1[0] - sr0[0], sr1[1] - sr0[1]]);
    // Blue wheelchair sign on steel post at east/left edge of accessible bay (s = 6.35, c = 2.05), facing NNW into car park
    const [wcX, wcZ] = toWorld(southFrame, 6.35, 2.05);
    buildWheelchairSign(mats, batch, wcX, wcZ, -southFrame.cx, -southFrame.cz);
    // Red-and-white striped bollard at west/right edge past kerb ramp (s = 1.45, c = 2.05)
    const [bolX, bolZ] = toWorld(southFrame, 1.45, 2.05);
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
      // Yard north-west end is near s = -11.5; mount 1.2 m SE of far wall on long wall inner face
      const sLan = -11.5 + lSpec.fromNorthWall;
      const [wx, wz] = servicePt(sLan, -0.14);
      const [lx, lz] = servicePt(sLan, -0.14 - lSpec.out);
      const ly = Math.min(yardFloorY + lSpec.y, yardFloorY + 2.35);
      // Backplate, horizontal bracket arm & diagonal scrolled stay
      obox6(iron, wx, wz, bfUx, bfUz, -0.05, 0.05, -0.02, 0.02, ly - 0.34, ly + 0.08);
      rod(iron, v3(wx, ly, wz), v3(lx, ly, lz), 0.018, 0.016, 6);
      rod(iron, v3(wx, ly - 0.3, wz), v3(lerp(wx, lx, 0.72), ly, lerp(wz, lz, 0.72)), 0.013, 0.012, 5);
      // Carriage lantern standing on bracket tip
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
    // 2 green glass-recycling igloos
    for (const t of [17.4, 19.3] as const) {
      const [ix, iz] = plinthPt(t, 1.05);
      buildGreenGlassIgloo(mats, batch, ix, iz, hNx, hNz);
    }
    // 2 recycling containers (blue paper & yellow packaging / grey residual)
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

    // 5e. Beach lane mouth blue-and-white cylindrical bollard at BEACH_BOLLARD (26.9, 96.25) (IMG_2613, 3067)
    {
      const [bx, bz] = BEACH_BOLLARD;
      const baseY = x3Y(bx, bz);
      const blue = batch(mats.blueBollard);
      const dark = batch(mats.base.ironBlack);
      // Rooted -0.14 m solidly into the concrete edge + dark collar + 0.78 m blue/white body + chamfered cap
      rod(dark, v3(bx, baseY - 0.14, bz), v3(bx, baseY + 0.04, bz), 0.155, 0.148, 14);
      rod(blue, v3(bx, baseY + 0.02, bz), v3(bx, baseY + 0.72, bz), 0.14, 0.14, 14);
      rod(blue, v3(bx, baseY + 0.72, bz), v3(bx, baseY + 0.78, bz), 0.14, 0.095, 14);
    }
  }
}
