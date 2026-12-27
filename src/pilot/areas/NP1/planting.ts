import * as THREE from "three";
import { mulberry32, range, type Rng } from "../../util/rng";
import { toLocal, toWorld, type P2 } from "../../util/geom";
import { bays, climber, floor, hedgeRings, patio, planter, skin, yuccaBed } from "./plan";

/** The shared planting this area adds to, from scene/foliage.ts: no meshes or draw calls of its own. */
export interface Beds {
  leaf: Leaves; hedge: Leaves; bract: Leaves; flower: Leaves; blade: Leaves;
  cores: THREE.BufferGeometry[]; mounds: THREE.BufferGeometry[]; density: number;
  place: (into: never, x: number, y: number, z: number, rx: number, ry: number, rz: number, size: number, colour: THREE.Color) => void;
  trunk: (x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, r0: number, r1: number) => void;
}
interface Leaves { add(m: THREE.Matrix4, c: THREE.Color): void }

/** Everything that grows on the patio. Its own random draws, so no other planting moves. */
export function plantGatewayPatio(beds: Beds) {
  const place = beds.place as (into: Leaves, ...rest: [number, number, number, number, number, number, number, THREE.Color]) => void;
  const { trunk } = beds, few = Math.sqrt(beds.density);

  // The shared bark cylinders are open at both ends. Bury each end into the
  // next segment so a turn or fork does not leave daylight between the rims.
  type StemPoint = readonly [number, number, number];
  function woody(a: StemPoint, b: StemPoint, r0: number, r1: number) {
    const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], length = Math.hypot(dx, dy, dz);
    if (length < 0.0001) return;
    const u = Math.min(0.25, r0 * 0.55 / length), v = Math.min(0.25, r1 * 0.55 / length);
    trunk(a[0] - u * dx, a[1] - u * dy, a[2] - u * dz, b[0] + v * dx, b[1] + v * dy, b[2] + v * dz, r0, r1);
  }

  // The clipped hedges: tall and broad-leaved in the curved planter (IMG_3170), lower and darker behind the long wall (IMG_3169).
  const bed = planter.planting!, row = patio.planting!;
  hedge(rounded(shrunk(planter.outline as P2[], -0.07), 2), planter.rise + 0.09, planter.rise + bed.height!, mulberry32(31701), 1);
  hedgeRings.forEach((ring, i) => hedge(rounded(ring, 2), floor + 0.13, floor + row.height!, mulberry32(31690 + i), 0));

  function hedge(ring: P2[], y0: number, y1: number, rng: Rng, fresh: number) {
    const outline = resampled(ring, 0.17), n = outline.length, levels = 9, rim = 0.13;
    // Drawn in at the soil, full at the shoulder, its top edges clipped round; a slight unevenness from the shears.
    const layer = (k: number): [number, number] => {
      if (k > levels - 4) { const a = ((k - levels + 4) * Math.PI) / 6; return [y1 - rim + Math.sin(a) * rim, (1 - Math.cos(a)) * rim]; }
      const t = k / (levels - 3);
      return [y0 + (y1 - rim - y0) * t, (fresh ? 0.2 : 0.13) * (1 - THREE.MathUtils.smoothstep(t, 0, 0.45))];
    };
    const at = (k: number, i: number): THREE.Vector3 => {
      const [y, cut] = layer(k), [x, z] = outline[i % n], [nx, nz] = out(outline, i % n);
      const shear = 0.024 * Math.sin(x * 4.1 + y * 3.4) + 0.02 * Math.sin(z * 6.3 - y * 5) + 0.012 * Math.sin((x + z) * 13 + y * 9);
      return new THREE.Vector3(x - nx * (cut + shear), y + (k ? shear * 0.8 : 0), z - nz * (cut + shear));
    };
    const pos: number[] = [], tri = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3) => pos.push(...a.toArray(), ...b.toArray(), ...c.toArray());
    const turn = area(outline) > 0;
    for (let k = 0; k < levels - 1; k++) for (let i = 0; i < n; i++) {
      const [a, b, c, d] = [at(k, i), at(k, i + 1), at(k + 1, i + 1), at(k + 1, i)];
      if (turn) { tri(a, c, b); tri(a, d, c); } else { tri(a, b, c); tri(a, c, d); }
    }
    const top = outline.map((_, i) => at(levels - 1, i));
    for (const [a, b, c] of THREE.ShapeUtils.triangulateShape(top.map((v) => new THREE.Vector2(v.x, v.z)), [])) {
      const up = (top[b].z - top[a].z) * (top[c].x - top[a].x) - (top[b].x - top[a].x) * (top[c].z - top[a].z) > 0;
      if (up) tri(top[a], top[b], top[c]); else tri(top[a], top[c], top[b]);
    }
    const core = new THREE.BufferGeometry();
    core.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    core.computeVertexNormals();
    // The shaded inside stays a little behind the leaves.
    const inside = core.clone(), p = inside.getAttribute("position"), nrm = inside.getAttribute("normal");
    for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) - nrm.getX(i) * 0.03, p.getY(i) - nrm.getY(i) * 0.03, p.getZ(i) - nrm.getZ(i) * 0.03);
    beds.cores.push(inside);

    // Leaf pairs rooted evenly over the clipped faces, fanned along them with a small lift.
    const face = new THREE.Triangle(), normal = new THREE.Vector3(), root = new THREE.Vector3(), edge = new THREE.Vector3();
    const blade = new THREE.Vector3(), side = new THREE.Vector3(), axis = new THREE.Vector3(), pose = new THREE.Matrix4(), tone = new THREE.Color();
    for (let i = 0; i < pos.length; i += 9) {
      face.a.fromArray(pos, i); face.b.fromArray(pos, i + 3); face.c.fromArray(pos, i + 6);
      face.getNormal(normal);
      const count = Math.floor(face.getArea() * (fresh ? 640 : 720) * few + rng());
      for (let j = 0; j < count; j++) {
        root.lerpVectors(face.a, face.b, rng()).lerp(face.c, 1 - Math.sqrt(rng()));
        edge.set(0, 1, 0);
        if (Math.abs(normal.y) > 0.9) edge.set(1, 0, 0);
        edge.cross(normal).normalize().applyAxisAngle(normal, rng() * Math.PI);
        const light = THREE.MathUtils.smoothstep(root.y, y0 + 0.15, y1), tip = rng() < 0.1 + 0.3 * light * (0.4 + normal.y);
        tone.setRGB(range(rng, 0.045, 0.085), range(rng, 0.13, 0.215), range(rng, 0.03, 0.055)).multiplyScalar((0.42 + 0.42 * light + 0.12 * fresh) * (0.75 + 0.5 * drift(root)));
        if (tip) tone.multiply(new THREE.Color(1.75, 1.4, 0.95));
        for (const s of [-1, 1]) {
          blade.copy(edge).multiplyScalar(s).addScaledVector(normal, range(rng, 0.18, 0.75));
          blade.y += range(rng, -0.45, 0.2) * (1 - Math.abs(normal.y));
          blade.normalize();
          side.crossVectors(blade, normal).normalize().applyAxisAngle(blade, range(rng, -0.6, 0.6));
          pose.makeBasis(side, blade, axis.crossVectors(side, blade));
          const size = range(rng, 0.045, 0.074) + range(rng, 0.008, 0.032) * fresh;
          pose.scale(axis.set(size * 1.15, size, size)).setPosition(root);
          beds.hedge.add(pose, tone.clone().multiplyScalar(range(rng, 0.8, 1.2)));
        }
      }
    }
    // New shoots stand up out of the last clip.
    for (let k = 0; k < Math.abs(area(outline)) * 26 * few; k++) {
      const i = Math.floor(rng() * n), v = at(levels - 1, i), [nx, nz] = out(outline, i), t = range(rng, -0.05, 0.5), h = range(rng, 0.03, 0.11);
      for (let q = 0; q < 5; q++) place(beds.hedge, v.x - nx * t, v.y + (h * q) / 5, v.z - nz * t, range(rng, -0.9, 0.9), q * 2.4 + k, range(rng, -0.7, 0.7), range(rng, 0.035, 0.06), new THREE.Color(0.1, 0.2, 0.05).multiplyScalar(range(rng, 0.6, 1.1)));
    }
    // Bare stems show between the wall and the clipped leaves (IMG_3169, IMG_3170).
    const foot = shrunk(outline, -0.22);
    for (let i = 0; i < n; i += 2) {
      const [x, z] = foot[i], [u, v] = outline[(i + 1) % n];
      trunk(x + range(rng, -0.04, 0.04), y0 - 0.12, z + range(rng, -0.04, 0.04), (x + u) / 2, y0 + range(rng, 0.1, 0.24), (z + v) / 2, range(rng, 0.008, 0.017), 0.005);
    }
    // A few red hibiscus flowers (IMG_2207, IMG_3170).
    const blooms = Math.round(area(outline) * (turn ? 1 : -1) * 1.6);
    for (let k = 0; k < blooms; k++) {
      const i = Math.floor(rng() * n), high = rng() < 0.6, v = at(high ? levels - 1 : levels - 4, i), [nx, nz] = out(outline, i);
      const t = high ? range(rng, 0, 0.35) : -0.03;
      for (let q = 0; q < 2; q++)
        place(beds.flower, v.x - nx * t, v.y + (high ? 0.035 : 0), v.z - nz * t, range(rng, -0.5, 0.5) + (high ? -1.2 : 0), Math.atan2(nx, nz), rng() * 6, range(rng, 0.045, 0.062), new THREE.Color(0.68, 0.018, 0.022));
    }
  }

  // Old climber up the wall beside the doors: bare forked wood, a few leaves and magenta bracts (IMG_3170, IMG_3167).
  {
    const rng = mulberry32(3167), bay = bays.find((b) => { const [s, c] = toLocal(b.frame, ...(climber.at as P2)); return s > 0 && s < b.length && Math.abs(c) < 0.6; })!;
    const [foot] = toLocal(bay.frame, ...(climber.at as P2)), reach = climber.spread / 2;
    const point = (s: number, c: number, y: number) => { const [x, z] = toWorld(bay.frame, Math.min(s, bay.length - 0.05), -skin - Math.max(0.15, c)); return [x, y, z] as const; };
    const grow = (s: number, c: number, y: number, lean: number, r: number, left: number, order: number) => {
      const path: [number, number, number][] = [];
      const steps = Math.max(2, Math.round(left / 0.2));
      for (let k = 0; k < steps; k++) {
        const nextLean = lean + range(rng, -0.3, 0.3), l = left / steps;
        let s1 = s + Math.sin(nextLean) * l;
        const y1 = Math.min(floor + climber.height, y + Math.cos(nextLean) * l), c1 = THREE.MathUtils.clamp(c + range(rng, -0.035, 0.035), 0.16, 0.32);
        if (Math.abs(s1 - foot) > reach) s1 = foot + Math.sign(s1 - foot) * reach;
        const thin = r * (1 - (0.55 * (k + 1)) / steps);
        // IMG_3170: heavy, tapering lower fork with distinct woody laterals.
        // Preserve the branch centres and seeded shoots. Sizes are estimated.
        const radius = (v: number) => Math.max(0.003, v * (order ? 1.4 : 1.18));
        woody(point(s, c, y), point(s1, c1, y1), radius(r * (1 - (0.55 * k) / steps)), radius(thin));
        [s, c, y, lean] = [s1, c1, y1, nextLean * 0.92];
        path.push([s, c, y]);
        if (order < 3 && k && rng() < (order ? 0.55 : 0.7)) grow(s, c, y, lean + (rng() < 0.5 ? -1 : 1) * range(rng, 0.5, 1.15), thin * 0.62, left * range(rng, 0.35, 0.6), order + 1);
        // Leaves only towards the tips; bracts gather on the side over the doors.
        if (order > 0 && y > floor + 1.7) for (let j = 0; j < Math.round((order === 3 ? 5 : 2) * few); j++) {
          const [x, h, z] = point(s + range(rng, -0.09, 0.09), c + range(rng, 0, 0.09), y + range(rng, -0.09, 0.09));
          place(beds.leaf, x, h, z, rng() * 6, rng() * 6, rng() * 6, range(rng, 0.045, 0.08), new THREE.Color(range(rng, 0.06, 0.12), range(rng, 0.15, 0.24), range(rng, 0.03, 0.06)));
        }
        if (order > 1 && s < foot - 0.25 && y > floor + 2.2 && rng() < 0.3) for (let j = 0; j < 7; j++) {
          const [x, h, z] = point(s + range(rng, -0.09, 0.09), c + range(rng, 0.02, 0.12), y + range(rng, -0.12, 0.05));
          place(beds.bract, x, h, z, rng() * 6, rng() * 6, rng() * 6, range(rng, 0.04, 0.06), new THREE.Color(range(rng, 0.42, 0.62), range(rng, 0.012, 0.03), range(rng, 0.17, 0.28)));
        }
      }
      return path;
    };
    // Two heavy limbs fork from the old trunk.
    const old = grow(foot, 0.2, floor, -0.12, 0.052, 1.7, 0);
    grow(...old[2], 0.42, 0.036, 2.3, 1);
    grow(...old[4], -0.55, 0.036, 2.2, 1);
  }

  // The many-stemmed yucca in its round bed of lantana and agaves, on the lawn's corner in front (IMG_3169, IMG_3170).
  {
    const rng = mulberry32(3169), [x, z] = yuccaBed.at, r = yuccaBed.r;
    const mound = new THREE.CylinderGeometry(r * 0.72, r, 0.11, 26, 1).translate(x, 0.045, z);
    beds.mounds.push(mound);
    const stems: [number, number, number, number, number][] = [[0.35, 1.0, 3.3, 0.16, 1], [1.7, 0.7, 2.9, 0.085, 2], [2.9, 0.95, 3.0, 0.1, 3], [4.0, 0.4, 3.9, 0.105, 4], [5.2, 0.85, 3.5, 0.09, 5], [4.6, 0.3, 1.5, 0.05, 6]];
    for (const [a, lean, h, w, id] of stems) {
      // Swollen feet close together, the stems curving apart to heavy crowns.
      const [tx, tz] = [x + Math.cos(a) * 0.2, z + Math.sin(a) * 0.2];
      // The thick trunk nearest the gateway leans early, then turns upright
      // (IMG_3169, IMG_3170). Keep the crown fixed and the lower stem in the bed.
      const line = [0, 0.18, 0.45, 0.75, 1].map((t): [number, number, number] => {
        const offset = lean * (id === 1 ? t + 0.11 * Math.sin(Math.PI * t) : t ** 1.25);
        return [tx + Math.cos(a) * offset, h * t, tz + Math.sin(a) * offset];
      });
      line.slice(1).forEach((q, i) => woody(line[i], q, w * (i ? 1.05 - i * 0.09 : 1.75), w * (1.05 - (i + 1) * 0.09)));
      const [cx, cy, cz] = line[line.length - 1], crown = h > 2 ? 1 : 0.6;
      for (let k = 0; k < Math.round(210 * crown * Math.min(1, few + 0.2)); k++) {
        // Stiff blades all round: young ones upright, the old skirt hanging.
        const t = k / (210 * crown), tilt = 0.15 + 2.35 * t ** 0.8 + range(rng, -0.12, 0.12), low = t * 0.6 * crown;
        const old = t > 0.9;
        place(beds.blade, cx, cy + 0.12 - low, cz, tilt, k * 2.4 + rng() * 0.4, range(rng, -0.2, 0.2), range(rng, 0.85, 1.12) * crown,
          old ? new THREE.Color(0.2, 0.16, 0.07) : new THREE.Color(range(rng, 0.055, 0.11), range(rng, 0.14, 0.23), range(rng, 0.035, 0.06)).multiplyScalar(1.15 - 0.4 * t));
      }
    }
    for (let k = 0; k < Math.round(4600 * few); k++) {
      const a = rng() * Math.PI * 2, d = r * Math.sqrt(0.12 + 0.88 * rng()), edge = d / r, h = 0.1 + 0.34 * Math.sin(Math.min(1, (1.04 - edge) * 2.6) * 1.57) * range(rng, 0.35, 1);
      const px = x + Math.cos(a) * d, pz = z + Math.sin(a) * d;
      place(beds.leaf, px, h, pz, range(rng, -1.3, 1.3), rng() * 6.3, range(rng, -1, 1), range(rng, 0.03, 0.055), new THREE.Color(range(rng, 0.045, 0.09), range(rng, 0.13, 0.22), range(rng, 0.03, 0.05)));
      if (k % 17 === 0) for (let j = 0; j < 5; j++)
        place(beds.flower, px + range(rng, -0.02, 0.02), h + 0.045, pz + range(rng, -0.02, 0.02), -1.57 + range(rng, -0.6, 0.6), rng() * 6, rng() * 6, range(rng, 0.016, 0.026), new THREE.Color(range(rng, 0.5, 0.62), range(rng, 0.17, 0.25), range(rng, 0.6, 0.72)));
    }
    for (const [a, d, size] of [[4.4, 0.72, 0.5], [5.3, 0.78, 0.42], [3.3, 0.7, 0.4]]) for (let k = 0; k < 26; k++)
      place(beds.blade, x + Math.cos(a) * d * r, 0.16, z + Math.sin(a) * d * r, 0.2 + 1.1 * (k / 26), k * 2.4, 0, size * range(rng, 0.8, 1.05), new THREE.Color(range(rng, 0.1, 0.14), range(rng, 0.19, 0.24), range(rng, 0.13, 0.17)));
  }
}

/** Slow light and dark patches over the clipped faces. */
const drift = ({ x, y, z }: THREE.Vector3) => 0.5 + 0.25 * Math.sin(x * 6.1 + y * 5.3) + 0.25 * Math.sin(z * 7.7 - y * 6.9 + x * 2);
const area = (ring: P2[]) => ring.reduce((s, [x, z], i) => { const [u, v] = ring[(i + 1) % ring.length]; return s + x * v - u * z; }, 0) / 2;
/** Outward unit direction at a corner of a ring. */
function out(ring: P2[], i: number): P2 {
  const [ax, az] = ring[(i + ring.length - 1) % ring.length], [bx, bz] = ring[(i + 1) % ring.length], l = Math.hypot(bx - ax, bz - az) || 1, s = area(ring) > 0 ? 1 : -1;
  return [((bz - az) / l) * s, (-(bx - ax) / l) * s];
}
/** A ring moved out by `d` metres (in, when negative). */
const shrunk = (ring: P2[], d: number) => ring.map(([x, z], i): P2 => { const [nx, nz] = out(ring, i); return [x + nx * d, z + nz * d]; });
/** Corners cut round. */
function rounded(ring: P2[], times: number): P2[] {
  for (let k = 0; k < times; k++) ring = ring.flatMap(([x, z], i): P2[] => {
    const [u, v] = ring[(i + 1) % ring.length], cut = Math.min(0.25, 0.14 / Math.hypot(u - x, v - z));
    return [[x + (u - x) * cut, z + (v - z) * cut], [u + (x - u) * cut, v + (z - v) * cut]];
  });
  return ring;
}
/** Evenly spaced points round a ring. */
function resampled(ring: P2[], step: number): P2[] {
  const lengths = ring.map(([x, z], i) => { const [u, v] = ring[(i + 1) % ring.length]; return Math.hypot(u - x, v - z); });
  const total = lengths.reduce((s, l) => s + l, 0), n = Math.round(total / step), points: P2[] = [];
  let i = 0, start = 0;
  for (let k = 0; k < n; k++) {
    const d = (k * total) / n;
    while (start + lengths[i] < d) start += lengths[i++];
    const t = (d - start) / lengths[i], [x, z] = ring[i], [u, v] = ring[(i + 1) % ring.length];
    points.push([x + (u - x) * t, z + (v - z) * t]);
  }
  return points;
}
