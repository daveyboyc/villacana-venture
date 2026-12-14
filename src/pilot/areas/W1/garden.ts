import { DoubleSide, Group, Mesh, Vector3 as Vec } from "three";
import { MeshBuilder } from "../../util/mesh";
import { pilotMaterial } from "../../render/materials/common";
import { mulberry32 } from "../../util/rng";
import { at, xyz, rod } from "./forms";
import type { Batch } from "./detail";

const up = new Vec(0, 1, 0);
const radial = (a: number, d: number, h: number) => new Vec(d * Math.cos(a), h, d * Math.sin(a));
export function garden(group: Group, b: Batch) {
  const rng = mulberry32(3090);
  const leaf = new MeshBuilder(),
    wood = b("bark");
  // Each blade starts on its parent node. Midrib fold and sag are geometric.
  function blade(
    root: Vec,
    a: number,
    len: number,
    w: number,
    rise: number,
    sag: number,
    tint: number,
    n = 2,
  ) {
    const right = radial(a + Math.PI / 2, 1, 0);
    const dir = radial(a, len, rise);
    leaf.seed = tint;
    const toe = right.clone().multiplyScalar(0.0008);
    let last = [root.clone().sub(toe), root, root.clone().add(toe)];
    for (let j = 1; j <= n; j++) {
      const t = j / n,
        mid = root
          .clone()
          .addScaledVector(dir, t)
          .addScaledVector(up, -sag * t * t);
      const width = w * (0.035 + 0.965 * Math.sin(t * Math.PI) ** 0.64);
      const edge = mid.clone().addScaledVector(up, -0.24 * width);
      const next = [
        edge.clone().addScaledVector(right, -width),
        mid,
        edge.clone().addScaledVector(right, width),
      ];
      for (let k = 0; k < 2; k++) {
        leaf.quadUV(
          xyz(last[k]),
          xyz(next[k]),
          xyz(next[k + 1]),
          xyz(last[k + 1]),
          [k / 2, (j - 1) / n],
          [k / 2, t],
          [(k + 1) / 2, t],
          [(k + 1) / 2, (j - 1) / n],
        );
      }
      last = next;
    }
  }
  function spray(base: Vec, tip: Vec, flower: number) {
    rod(wood, base, tip, 0.005, 0.0015, 3);
    const hue = rng() * 0.5;
    for (let j = 0; j < 11; j++) {
      const a = j * 2.4 + tip.x * 0.9;
      blade(
        base.clone().lerp(tip, j / 10),
        a,
        0.06 + rng() * 0.085,
        0.023 + rng() * 0.025,
        0.035 + rng() * 0.086,
        0.045 + rng() * 0.075,
        hue + 0.18 * rng(),
      );
    }
    if (flower && rng() < 0.34)
      for (let k = 0; k < 6; k++) blade(tip, k * 1.047, 0.044, 0.03, 0.055 + rng() * 0.029, 0.025, flower);
  }
  function shrub(s: number, o: number, y: number, h: number, r: number, flower = 0) {
    const root = at(s, o, y);
    for (let i = 0; i < 8; i++) {
      const a = i * 2.4 + s;
      const fork = root.clone().add(radial(a, r * 0.58, h * (0.34 + rng() * 0.31)));
      rod(wood, root, fork, 0.017, 0.006, 5);
      for (let j = 0; j < 5; j++) {
        const t = a + j * 0.91 - 1.82;
        const end = fork.clone().add(radial(t, r * (0.34 + rng() * 0.45), h * (0.08 + rng() * 0.35)));
        spray(fork, end, flower);
      }
    }
  }
  // IMG_2274 clipped plants inside the low kerb. Taller canes against the wall.
  for (let s = 11.82; s < 25.6; s += 0.245 + rng() * 0.1) shrub(s, -1.245, 0.678, 0.48 + 0.22 * rng(), 0.235);
  for (const [s, h, fl] of [
    [11.96, 1.72, 0.91],
    [13.3, 1.44, 0.91],
    [15.5, 1.49, 0.91],
    [17.7, 1.82, 0.91],
    [20.7, 1.64, 0.91],
    [22.43, 1.67, 0.91],
    [25, 1.6, 0.78],
  ]) {
    const root = at(s, -1.76, 0.67);
    for (let k = -2; k <= 2; k++) {
      const fork = root.clone().lerp(at(s + k * 0.38, -1.68, 0.69 + h), 0.62);
      const crown = at(s + k * 0.43, -1.63 + rng() * 0.21, 0.67 + h + rng() * 0.37);
      rod(wood, root, fork, 0.026, 0.017);
      rod(wood, fork, crown, 0.018, 0.009);
      for (let j = 0; j < 8; j++) {
        const a = crown.clone().lerp(fork, rng() ** 2);
        const c = a.clone().add(radial(2.4 * j, 0.19 + rng() * 0.24, rng() * 0.45 - 0.12));
        rod(wood, a, c, 0.009, 0.004, 4);
        for (let t = 0; t < 4; t++)
          spray(c, c.clone().add(radial(t * 1.57, 0.12 + rng() * 0.15, rng() * 0.43 - 0.22)), fl);
      }
    }
  }
  // IMG_2468 striped dracaena, IMG_3090 banana pseudostems behind the wall.
  for (const s of [19.13, 23.93, 24.33]) {
    const head = at(s, -1.36, 1.43 + rng() * 0.35);
    rod(wood, at(s + 0.09, -1.39, 0.67), head, 0.038, 0.023);
    for (let i = 0; i < 23; i++)
      blade(head, i * 2.4, 0.3 + rng() * 0.25, 0.058, 0.26 + rng() * 0.48, 0.14 + i * 0.04, 0.735, 8);
  }
  for (const [s, h] of [
    [18.92, 3.74],
    [19.5, 3.24],
    [20.24, 3.12],
  ]) {
    const head = at(s, -2.25, h);
    rod(b("palmBark"), at(s - 0.19, -2.53, 0), head, 0.17, 0.099, 10);
    for (let i = 0; i < 10; i++) {
      const a = i * 2.4 + s;
      const joint = head.clone().add(radial(a, 0.46, 0.76 - i * 0.059));
      rod(b("palmBark"), head, joint, 0.045, 0.022);
      blade(
        joint,
        a,
        1.18 + rng() * 1.02,
        0.27 + rng() * 0.13,
        1.42 - i * 0.091,
        0.77 + rng() * 0.64,
        0.44 + rng() * 0.18,
        14,
      );
    }
  }
  // IMG_3088 low fan palm and small lilac flowers in the raised planter.
  const head = at(7.5, -1.83, 2.36);
  rod(b("palmBark"), at(7.26, -1.85, 1.37), head, 0.165, 0.121, 9);
  for (let j = 0; j < 17; j++) {
    const a = j * 2.4,
      tip = head.clone().add(radial(a, 0.48, 0.71 - j * 0.056));
    rod(wood, head, tip, 0.026, 0.015);
    for (let k = -8; k <= 8; k++)
      blade(
        tip,
        a + k * 0.123,
        0.69 - 0.003 * k * k,
        0.047,
        0.75 - j * 0.044,
        0.25 + rng() * 0.31,
        0.33 + rng() * 0.29,
        4,
      );
  }
  for (let s = 6.57; s < 8.82; s += 0.31) shrub(s, -1.3, 1.38, 0.19, 0.24, 0.81);
  // IMG_3086: squat cycad under the overhanging vine, not a second fan palm.
  const centre = at(11.84, -1.54, 1.31);
  rod(b("palmBark"), at(11.82, -1.54, 0.684), centre, 0.14, 0.109, 9);
  for (let j = 0; j < 19; j++) {
    const a = j * 2.4,
      reach = 0.63 + 0.15 * rng(),
      lift = 0.95 - 0.032 * j;
    let prev = centre;
    for (let k = 1; k <= 20; k++) {
      const t = k / 20,
        p = centre.clone().add(radial(a, reach * t, lift * t - 0.38 * t * t));
      rod(wood, prev, p, 0.009, 0.007, 3);
      if (k >= 3)
        for (const side of [-1, 1])
          blade(p, a + side * 1.12, 0.176 * Math.sin(t * 2.99), 0.011, 0.088, 0.045, 0.24);
      prev = p;
    }
  }
  for (const s of [11.68, 12.18, 12.7, 13.27, 13.82, 15.8, 16.48, 22.81, 24.26])
    shrub(s, -1.45, 0.68, 0.9 + 0.47 * rng(), 0.42, s < 13 ? 0.81 : 0.91);
  // Shade tree behind the private wall, IMG_3091.
  const crotch = at(13.43, 2.26, 2.57);
  rod(wood, at(13.75, 2.33, 0.1), crotch, 0.133, 0.085, 9);
  const leaders = [at(13.04, 2.37, 3.15), at(13.79, 2.13, 2.96), at(13.39, 1.76, 3.34)];
  for (const p of leaders) rod(wood, crotch, p, 0.078, 0.051, 9);
  for (let j = 0; j < 13; j++) {
    const base = leaders[j % 3];
    const elbow = base.clone().add(radial(j * 2.4, 0.23 + rng() * 0.23, 0.04 + rng() * 0.2));
    const tip = elbow.clone().add(radial(j * 2.4 + 0.38, 0.39 + rng() * 0.64, 0.11 + rng() * 0.84));
    rod(wood, base, elbow, 0.042, 0.03);
    rod(wood, elbow, tip, 0.03, 0.013);
    for (let k = 0; k < 12; k++) {
      const twig = tip.clone().add(radial(k * 2.4, 0.52, rng() * 0.83 - 0.31));
      rod(wood, tip, twig, 0.014, 0.004, 4);
      for (let n = 0; n < 6; n++) spray(twig, twig.clone().add(radial(n, 0.28, rng() * 0.55 - 0.26)), 0);
    }
  }
  const mat = pilotMaterial({
    key: "W1-garden",
    translucency: true,
    surface: `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s=newPS();
  float t=vPSeed;
  vec3 c=mix(vec3(.033,.105,.018),vec3(.26,.43,.095),t);
  if(t>.7) c=mix(vec3(.034,.11,.047),vec3(.54,.55,.25),smoothstep(.24,.36,abs(uv.x-.5)));
  if(t>.77) c=t>.86?vec3(.59,.026,.16):vec3(.32,.29,.64);
  float vein=1.-smoothstep(.0,.028,abs(uv.x-.5));
  s.albedo=c*(.61+.39*uv.y+.19*vein+.20*vnoise(wp*51.));
  s.trans=.62; s.rough=.62; s.height=.00055*vein;
  return s;
}`,
  });
  mat.side = DoubleSide;
  const mesh = new Mesh(leaf.build(), mat);
  mesh.name = "W1-garden";
  mesh.castShadow = mesh.receiveShadow = true;
  group.add(mesh);
}
