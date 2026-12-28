import { fork as daliFork, mouth } from "../D2/plan";
import { DoubleSide, Vector3 as V } from "three";
import { pilotMaterial } from "../../render/materials/common";
import type { Mats } from "../../scene/materials";
import { mulberry32 } from "../../util/rng";
import type { V3 } from "../../util/mesh";
import type { Batch } from "./details";
import { floor, gateBedBack, gateBedCentre } from "./plan";

// A leaf starts exactly at a stem node. Two folded halves shade independently.
export function garden(batch: Batch, m: Mats, density: number) {
  const random = mulberry32(2708);
  const skin = batch(
    pilotMaterial({
      key: "eva-leaf",
      params: { side: DoubleSide },
      translucency: true,
      surface: `
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  float f=vPSeed;
  vec3 col=mix(vec3(.019,.063,.009),vec3(.155,.283,.046),fract(f));
  if(f>1.)col=mix(vec3(.54,.009,.123),vec3(.94,.075,.39),fract(f));
  if(f>2.)col=vec3(.93,.83,.62);
  s.albedo=col*(.65+.37*uv.y+.12*vnoise2(wp.xz*175.));
  s.trans=.32;s.rough=.61;
  s.height=.0005*(1.-smoothstep(.0,.08,abs(uv.x-.5)));
  return s;
}`,
    }),
  );
  const bark = batch(m.bark);
  const up = new V(0, 1, 0);
  const v = (x: V) => x.toArray() as V3;
  function stem(p: V, q: V, r: number, t = r * 0.65) {
    // Fine terminal shoots should still read against the lime in low resolution.
    t = Math.max(t, 0.0035);
    const d = q.clone().sub(p).normalize();
    const u = d
        .clone()
        .cross(Math.abs(d.y) > 0.96 ? new V(1, 0, 0) : up)
        .normalize(),
      w = d.clone().cross(u);
    const count = r > 0.036 ? 8 : 3;
    let a = p.clone().addScaledVector(u, r),
      b = q.clone().addScaledVector(u, t);
    for (let j = 1; j <= count; j++) {
      const theta = (Math.PI * 2 * j) / count;
      const n = u.clone().multiplyScalar(Math.cos(theta)).addScaledVector(w, Math.sin(theta));
      const c = p.clone().addScaledVector(n, r),
        e = q.clone().addScaledVector(n, t);
      bark.quad(v(a), v(c), v(e), v(b));
      if (r > 0.024) {
        bark.quad(v(p), v(c), v(c), v(a));
        bark.quad(v(q), v(b), v(b), v(e));
      }
      a = c;
      b = e;
    }
  }
  function leaf(p: V, a: number, l: number, rise: number, width: number, hue = 0, tint = random, depth = 1) {
    if (l < 0.001) return;
    const x = Math.cos(a),
      z = Math.sin(a);
    const q = p.clone().add(new V(x * l, rise, z * l * depth));
    const mid = p.clone().lerp(q, 0.49);
    mid.y += l * 0.21;
    skin.seed = hue + tint();
    for (const side of [-1, 1]) {
      const wing = mid.clone().add(new V(z * width * side, -width * 0.38, -x * width * side * depth));
      const edge = p
        .clone()
        .lerp(q, 0.81)
        .add(new V(z * width * side * 0.66, l * 0.08, -x * width * side * depth * 0.66));
      skin.quadUV(
        v(p),
        v(wing),
        v(edge),
        v(q),
        [0.5, 0],
        [0.5 + side * 0.5, 0.48],
        [0.5 + side * 0.33, 0.81],
        [0.5, 1],
      );
    }
  }
  function spray(p: V, size: number, n: number, hue = 0, depth = 1) {
    const phase = random() * 6;
    for (let j = 0; j < n; j++) {
      const l = size * (0.51 + 0.6 * random());
      leaf(p, phase + j * 2.4, l, l * (random() * 1.9 - 0.96), l * (hue ? 0.43 : 0.24), hue, random, depth);
    }
  }
  function bush(root: V, h: number, r: number, n: number, flower = 0, depth = 1) {
    // Preserve the seeded stream for every other garden when cutting the fork.
    const stems = bark.idx.length, blades = skin.idx.length;
    for (let i = 0; i < n * (0.55 + density * 0.45); i++) {
      const a = i * 2.4,
        reach = r * Math.sqrt(random());
      const q = root
        .clone()
        .add(new V(Math.cos(a) * reach, h * (0.5 + random() * 0.51), Math.sin(a) * reach * depth));
      stem(root, q, 0.009, 0.003);
      for (let j = 1; j <= 3; j++) spray(root.clone().lerp(q, j / 3), 0.089 + r * 0.13, 6, 0, depth);
      if (flower && random() < 0.23) spray(q, 0.048, 7, flower, depth);
    }
    if (root.x > mouth - r - .12 && root.x < daliFork[1] + r + .12 && root.z > 1) {
      bark.idx.length = stems;
      skin.idx.length = blades;
    }
  }
  // Box edging opens at the two gates. Roses stand in bare soil behind it.
  for (const [a, b] of [
    [0.17, 5.8],
    [7.21, 18.76],
    [20.66, 24.06],
  ]) {
    for (let s = a; s < b; s += 0.14)
      bush(new V(s, floor(s) + 0.05, 1.31), 0.35 + random() * 0.059, 0.137, 9);
    for (let s = a + 0.51; s < b; s += 1.26 + random() * 0.75)
      bush(new V(s, floor(s) + 0.05, 2.1 + random() * 0.49), 0.4 + random() * 0.48, 0.31, 18, 1);
  }
  for (const [a, b] of [
    [16.42, 20.64],
    [23.73, 29.43],
    [32.12, 34.13],
  ]) {
    // Fit the same eight shrubs between the MP1 wall and the gate return.
    // Compress the row and its depth without changing downstream seeds.
    for (let s = a; s < b; s += 0.26) {
      const x = a > 32 ? a + (s - a) * .9 : Math.max(a + .15, Math.min(s, b - .22));
      bush(
        new V(x, a > 32 ? floor(x) + .17 : floor(a) + .26, a > 32 ? gateBedCentre(x) : -1.26),
        0.46 + random() * 0.36,
        0.17,
        14,
        random() < 0.5 ? 2 : 1,
        a > 32 ? (gateBedCentre(x) - gateBedBack) / .32 : .72,
      );
    }
  }
  // IMG_2549 loquat-like tree. Forks carry each finer tier, including overhanging crowns.
  function crown(p: V, angle: number, len: number, depth: number, r: number) {
    const q = p.clone().add(new V(Math.cos(angle) * len, len * (0.31 + random()), Math.sin(angle) * len));
    if (p.x < 22) {
      // IMG_2549: the broadleaf leans out above the grille. Constrain
      // lower laterals to the bed and carry the taller leaders upward.
      if (depth === 3) q.y += 0.76 * len;
      q.z = Math.max(-1.24, Math.min(q.y < 2.98 ? -0.99 : 0.72, q.z));
    } else {
      // IMG_2709. Reserve 32 cm for the terminal sprays before the
      // Middle Pool return at station 32.075, including full density.
      q.x = Math.min(q.x, 31.75);
      q.z = Math.max(-3.19, Math.min(-2.28, q.z));
    }
    if (r > 0.035) {
      const elbow = p.clone().lerp(q, 0.43);
      elbow.y -= 0.09 * len;
      elbow.x += 0.11 * len * Math.sin(angle);
      stem(p, elbow, r, r * 0.83);
      stem(elbow, q, r * 0.83, r * 0.64);
    } else stem(p, q, r, r * 0.64);
    if (depth) {
      for (let i = 0; i < 3; i++) crown(q, angle + i * 2.1 + random(), len * 0.66, depth - 1, r * 0.56);
    } else {
      const size = p.x < 22 ? 0.315 : 0.263;
      for (let i = 0; i < 4; i++) spray(p.clone().lerp(q, 0.25 * (i + 1)), size, 9);
    }
  }
  // Potted broadleaf in the back corner of IMG_2709.
  const pot = new V(31.47, 0.82, -3.05);
  const vessel = batch(m.pot);
  for (let j = 0; j < 20; j++) {
    const pt = (k: number, r: number, y: number): V3 => [
      pot.x + Math.cos((k * Math.PI) / 10) * r,
      y,
      pot.z + Math.sin((k * Math.PI) / 10) * r,
    ];
    vessel.quad(pt(j, 0.18, 0.82), pt(j, 0.265, 1.24), pt(j + 1, 0.265, 1.24), pt(j + 1, 0.18, 0.82));
    vessel.quad(pt(j, 0.27, 1.19), pt(j, 0.27, 1.26), pt(j + 1, 0.27, 1.26), pt(j + 1, 0.27, 1.19));
    batch(m.soil).quad(pt(j, 0, 1.24), pt(j + 1, 0.27, 1.24), pt(j + 1, 0.27, 1.24), pt(j, 0.27, 1.24));
  }
  const hub = new V(31.31, 2.14, -2.91);
  stem(pot, hub, 0.042);
  for (let k = 0; k < 8; k++) crown(hub, k * 2.4, 0.23 + 0.03 * k, 1, 0.018);
  bush(new V(31.47, 1.21, -3.05), 0.32, 0.21, 14);
  const base = new V(17.34, 0.87, -1.31),
    fork = new V(17.04, 2.73, -1.03);
  const knee = new V(17.37, 1.63, -1.26);
  // Share a single ring at the bend. Two open angled cylinders leave a
  // crescent of wall visible through the trunk in the reverse view.
  const profile: [V, number][] = [
    [base, 0.135],
    [base.clone().lerp(knee, 0.68), 0.111],
    [knee, 0.11],
    [knee.clone().lerp(fork, 0.22), 0.099],
    [fork, 0.078],
  ];
  for (let i = 0; i < 12; i++) {
    function point(j: number, k: number) {
      const [p, r] = profile[j],
        a = (k * Math.PI) / 6;
      return v(p.clone().add(new V(Math.cos(a) * r, 0, Math.sin(a) * r)));
    }
    for (let j = 1; j < profile.length; j++)
      bark.quad(point(j - 1, i), point(j, i), point(j, i + 1), point(j - 1, i + 1));
    bark.quad(v(fork), point(4, i + 1), point(4, i + 1), point(4, i));
  }
  for (const side of [-1, 1]) {
    const branch = knee.clone().lerp(fork, side < 0 ? 0.39 : 0.68);
    const elbow = branch.clone().add(new V(side * 0.24, 0.32, 0.055));
    const shoulder = elbow.clone().add(new V(side * 0.46, 0.43, 0.19));
    stem(branch, elbow, 0.069, 0.054);
    stem(elbow, shoulder, 0.057, 0.039);
    crown(shoulder, side < 0 ? 2.7 : 0.31, 0.58, 2, 0.039);
  }
  for (let k = 0; k < 12; k++) crown(fork, k * 2.4, 0.32 + random() * 0.2, 2, 0.028);
  for (let i = 0; i < 6; i++) crown(fork, i * 1.04, 0.73 + random() * 0.36, 3, 0.081);
  // Fanned Strelitzia clump, not spherical crown cards.
  for (let k = 0; k < 5; k++) {
    const root = new V(8.97 + random() * 0.77, 0.83, -2.98 + random() * 0.5);
    const fan = root.clone().add(new V(random() * 0.48 - 0.24, 1.1 + random(), random() * 0.54 - 0.27));
    stem(root, fan, 0.094, 0.063);
    for (let j = 0; j < 9; j++) {
      const a = 0.5 + k * 0.82 + j * Math.PI + 0.24 * random();
      const mid = fan
        .clone()
        .add(new V(Math.cos(a) * random() * 0.83, 0.32 + random() * 0.76, Math.sin(a) * random() * 0.87));
      stem(fan, mid, 0.03, 0.015);
      // A bowed rib supports both sides of a split, paddle-shaped blade.
      const len = 0.29 + random() * 0.73,
        rise = 0.53 + random() * 0.91,
        width = 0.213 + random() * 0.14;
      skin.seed = 0.18 + random() * 0.77;
      const x = Math.cos(a),
        z = Math.sin(a);
      for (const side of [-1, 1]) {
        let rib = mid,
          edge = mid.clone().add(new V(z * 0.005 * side, 0, -x * 0.005 * side));
        for (let i = 1; i <= 9; i++) {
          const t = i / 9,
            w = width * Math.pow(Math.sin(Math.PI * t), 0.56);
          const bend = 0.24 * Math.sin(t * Math.PI);
          const q = mid.clone().add(new V(x * len * t, rise * t + bend, z * len * t));
          const tip = q
            .clone()
            .add(new V(z * w * side, -w * (0.35 + 0.27 * Math.sin(t * 11 + k)), -x * w * side));
          const prev = (i - 1) / 9;
          if (i === 1 || i === 9 || (j + 3 * k + i * 2 + side) % 13 !== 0) {
            skin.quadUV(
              v(rib),
              v(q),
              v(tip),
              v(edge),
              [0.5, prev],
              [0.5, t],
              [0.5 + 0.5 * side, t],
              [0.5 + 0.5 * side, prev],
            );
          } else {
            const notch = edge.clone().lerp(tip, 0.8);
            skin.quadUV(
              v(rib),
              v(q),
              v(notch),
              v(edge),
              [0.5, prev],
              [0.5, t],
              [0.5 + 0.5 * side, t],
              [0.5 + 0.5 * side, prev],
            );
          }
          rib = q;
          edge = tip;
        }
      }
    }
  }
  // IMG_2706: short, uneven curtains behind the roses. Start each
  // pendant at an existing wall runner. Keep the timber gate clear.
  const curtains = mulberry32(2706);
  function pendant(node: V) {
    let p = node;
    const n = 3 + Math.floor(curtains() * 5);
    for (let j = 0; j < n; j++) {
      const q = p.clone().add(new V(curtains() * 0.13 - 0.065, -0.108, -0.027));
      stem(p, q, 0.008, 0.006);
      for (let k = 0; k < 6; k++) {
        const len = 0.086 + curtains() * 0.105;
        leaf(q, k * 2.4 + j, len, len * (curtains() - 0.72), len * 0.32, 0, curtains);
      }
      p = q;
    }
  }
  // Trained climbing stems. Terminal clusters share nodes with the finer twigs.
  function vine(root: V, tip: V, spread: V, colour: number, depth = 1) {
    const foliage = (p: V, size: number, n: number, hue = 0) => spray(p, size, n, hue, depth);
    const join = root.clone().lerp(tip, 0.68);
    if (root.x > 33) join.set(34.25, 2.98, -1.68);
    join.x -= 0.16;
    stem(root, join, 0.032);
    stem(join, tip, 0.024);
    {
      for (let i = 0; i < 6; i++) {
        const t = 0.28 + 0.12 * i,
          p = root.clone().lerp(join, t),
          side = i % 2 ? 1 : -1;
        const q = p
          .clone()
          .add(new V((0.09 + random() * 0.21) * side, 0.21 + random() * 0.19, (root.z > 0 ? -0.06 : 0.06) * depth));
        for (let j = 1; j <= 3; j++) {
          const base = p.clone().lerp(q, j / 4);
          const end = base
            .clone()
            .add(
              new V(
                side * (0.06 + 0.17 * random()),
                random() * 0.29 - 0.095,
                (root.z > 0 ? -1 : 1) * 0.085 * depth,
              ),
            );
          stem(base, end, 0.005, 0.002);
          foliage(end, 0.165, 6);
          if (colour && i > 2 && random() < 0.42) foliage(end, 0.065, 6, colour);
        }
        stem(p, q, 0.009);
        foliage(q, 0.177, 9);
        foliage(p, 0.126, 6);
      }
    }
    for (const dir of [-1, 1]) {
      let p = tip;
      for (let i = 1; i <= 12; i++) {
        const q = tip.clone().addScaledVector(spread, (i * dir) / 12);
        q.y += 0.13 * Math.sin(i * 0.75) + 0.16 * Math.sin(i * 0.49 + root.x) - 0.095 * random();
        stem(p, q, 0.014);
        if (q.z > 3 && q.x > 7.45 && q.x < 14.2 && i % 2 === 0) pendant(q);
        for (let k = 0; k < 6; k++) {
          const e = q
            .clone()
            .add(new V(random() * 0.38 - 0.19, random() * 0.66 - 0.36, (random() * 0.36 - 0.18) * depth));
          stem(q, e, 0.004);
          foliage(e, 0.194, 8);
          foliage(q.clone().lerp(e, 0.49), 0.154, 5);
          if (colour && random() < 0.71) foliage(e, 0.099, 9, colour);
        }
        p = q;
      }
    }
  }
  for (const [x, c, f] of [
    [3.56, 3.36, 1],
    [8.46, 3.32, 2],
    [12.35, 3.32, 1],
    [16.63, 4.37, 0],
    [22, 4.33, 1],
  ])
    vine(
      new V(x, floor(x), c),
      new V(x, floor(x) + 2.06, c - 0.04),
      new V(x === 16.63 ? 1.34 : x === 22 ? 1.02 : 1.81, 0, 0),
      f,
    );
  // A shallow trellis between the pocket lip (0.875) and coping (1.006).
  // Limit both twig reach and individual leaf depth, keeping the cane round.
  vine(new V(27.6, 0.94, 0.94), new V(27.6, 2.78, 0.935), new V(0.78, 0, 0), 1, 0.165);
  vine(new V(28.87, 0.86, -1.22), new V(28.68, 3.68, -1.19), new V(1.49, 0, 0), 1);
  // Train the gate vine above head height and shorten the return at the porch.
  vine(new V(33.73, floor(33.73) + .17, gateBedCentre(33.73)), new V(34.33, 3.38, -.89), new V(0, 0, .96), 1, .52);
  vine(new V(11.27, 0.77, -5.43), new V(11.24, 2.67, -4.58), new V(0, 0, 1.68), 1);
  vine(new V(24.05, 0.63, 1.69), new V(24.09, 2.74, 2.16), new V(0, 0, 0.94), 1);
  for (let i = 0; i < 15; i++) {
    const x = 32.2 + i * .108;
    const foot = new V(x, floor(x) + .185, gateBedCentre(x));
    for (let i = 0; i < 13; i++)
      leaf(foot, i * 2.4, 0.18 + random() * 0.21, 0.08 + random() * 0.36, .019, 0, random, (foot.z - gateBedBack) / .40);
  }
  for (let s = 16.58; s < 20.63; s += 0.3) {
    const root = new V(s, floor(16.3) + 0.295, -1.13);
    for (let j = 0; j < 9; j++)
      leaf(root, j * 2.4, 0.088 + random() * 0.15, 0.15 + random() * 0.21, 0.012);
  }
  // Columnar pair either side of the garden door, and arching palm fronds.
  for (const x of [18.52, 20.86]) {
    const root = new V(x, 0.65, 4.1);
    stem(root, root.clone().addScaledVector(up, 2.54), 0.048);
    for (let i = 0; i < 10; i++)
      bush(root.clone().addScaledVector(up, 0.236 * i), 0.36, i > 7 ? 0.12 : 0.23, 13);
  }
  const palm = new V(17.86, 3.17, 3.82);
  stem(new V(18, 0.65, 3.82), palm, 0.103, 0.082);
  for (let j = 0; j < 14; j++) {
    const a = j * 2.4,
      dx = Math.cos(a),
      dz = Math.sin(a);
    let p = palm;
    for (let i = 1; i <= 17; i++) {
      const t = i / 17,
        q = palm.clone().add(new V(dx * t * 1.43, 2.37 * t - (1.1 + j * 0.128) * t * t, dz * t * 1.43));
      stem(p, q, 0.013 * (1 - t * 0.8));
      for (const sign of [-1, 1])
        leaf(q, a + sign * 1.24, 0.38 * Math.sin(Math.PI * t) + 0.04, -0.215 * t, 0.032);
      p = q;
    }
  }

  // Lower broadleaf tier inside the white lip, kept away from the tree base.
  for (const x of [16.61, 16.93, 17.77, 18.12, 18.51, 18.96, 19.41, 19.86, 20.37]) {
    bush(new V(x, floor(16.3) + 0.28, -1.25), 0.57 + random() * 0.32, 0.146, 18);
  }
  for (const x of [5.81, 7.19, 18.76, 20.64]) {
    for (let i = 0; i < 5; i++)
      bush(new V(x, floor(x) + 0.05, 1.47 + i * 0.125), 0.25 + random() * 0.13, 0.092, 7);
  }
}
