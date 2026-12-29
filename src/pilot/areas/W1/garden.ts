import { DoubleSide, Group, Mesh, Vector3 as Vec } from "three";
import { MeshBuilder } from "../../util/mesh";
import { pilotMaterial } from "../../render/materials/common";
import { mulberry32 } from "../../util/rng";
import { lane, station } from "./plan";
import { at, xyz, rod } from "./forms";
import type { Mats } from "../../scene/materials";
import { plantSprays } from "../../util/planting";

const up = new Vec(0, 1, 0);
const radial = (a: number, d: number, h: number) => new Vec(d * Math.cos(a), h, d * Math.sin(a));
export function garden(M: Mats, density: number) {
  const group = new Group();
  group.name = "W1-planting";
  // Saved Mulberry states at the original bed boundaries. A replacement
  // starts a fresh stream without consuming draws owed to the next bed.
  let rng = mulberry32(3090);
  const leaf = new MeshBuilder(),
    wood = new MeshBuilder(),
    palm = new MeshBuilder();
  // Train the north bed against the lane side of the garden wall
  // (o = -1.89). Ease rear growth toward the face without flattening
  // leaf blades. Stems and their leaves share the same deformation.
  function train(p: Vec) {
    const [s, o] = station(p.x, p.z);
    if (s < 10.1) {
      // The raised planter ends at the lamp return (s=8.84). Keep
      // the lilac sprays and their stems on the soil side of the post.
      if (s <= 8.5) return p;
      const shift = s - 8.5 - 0.30 * Math.tanh((s - 8.5) / 0.30);
      return new Vec(p.x - lane.ax * shift, p.y, p.z - lane.az * shift);
    }
    const depth = -o - 1.55;
    if (depth <= 0) return p;
    const shift = depth - 0.30 * Math.tanh(depth / 0.30);
    return new Vec(p.x + lane.cx * shift, p.y, p.z + lane.cz * shift);
  }
  // Each blade starts on its parent node. Midrib fold and sag are geometric.
  function blade(root: Vec, a: number, len: number, w: number, rise: number, sag: number, tint: number, n = 2) {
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
          xyz(train(last[k])),
          xyz(train(next[k])),
          xyz(train(next[k + 1])),
          xyz(train(last[k + 1])),
          [k / 2, (j - 1) / n],
          [k / 2, t],
          [(k + 1) / 2, t],
          [(k + 1) / 2, (j - 1) / n],
        );
      }
      last = next;
    }
  }
  const { climber, shrub, tree } = plantSprays(
    () => rng(),
    density,
    (p, q, a, b, sides) => {
      // Thicken fine pedicels so attachment survives the performance downsample.
      rod(wood, train(p), train(q), Math.max(a, 0.007), Math.max(b, 0.0035), sides);
      // Carry basal foliage on the shrub forks, leaving the vine trunks open
      // between the clipped edge and the wall canopy (IMG_2274).
      if (sides === 5 && p.y < 0.69) {
        for (let j = 1; j <= 6; j++)
          blade(p.clone().lerp(q, j / 7), j * 2.4 + q.z, 0.118, 0.052, 0.095, 0.064, 0.29);
      }
    },
    (p, a, len, w, rise, sag, tint) => {
      const scale = tint > 0.7 ? 0.93 : p.y > 1.55 ? 1.57 : 1.17;
      blade(p, a, len * scale, w * scale, rise, sag * scale, tint);
    },
  );
  // IMG_2274 clipped plants inside the low kerb. Taller canes against the wall.
  for (let s = 11.82; s < 25.6; s += 0.245 + rng() * 0.1)
    shrub(at(s, -1.31, 0.678), s, 0.59 + 0.19 * rng(), 0.22);
  rng = mulberry32(4094428816);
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
      const crown = at(s + k * 0.43, -1.73 + rng() * 0.14, 0.67 + h + rng() * 0.37);
      climber(root, fork, crown, fl);
    }
  }
  // IMG_3090 and 3092. A low fan of climbing canes under the bunch,
  // rooted inside the soil return. Leave the photographed opening above.
  rng = mulberry32(3092);
  for (let k = -3; k <= 3; k++)
    climber(
      at(28.25, -1.76, 0.68),
      at(28.25 + k * 0.18, -1.8, 1.46),
      at(28.25 + k * 0.41, -1.69, 1.87 + 0.17 * rng()),
      0.91,
    );
  rng = mulberry32(3685289768);
  // IMG_2468 striped dracaena. The fruiting Musa is a separate mapped feature.
  for (const s of [19.13, 23.93, 24.33]) {
    const head = at(s, -1.4, 1.43 + rng() * 0.35);
    rod(wood, at(s + 0.09, -1.39, 0.67), head, 0.038, 0.023);
    for (let i = 0; i < 23; i++)
      blade(head, i * 2.4, 0.3 + rng() * 0.25, 0.078, 0.26 + rng() * 0.48, 0.14 + i * 0.04, 0.735, 8);
  }
  rng = mulberry32(687629809);
  // IMG_3088 low fan palm and small lilac flowers in the raised planter.
  const head = at(7.5, -2.03, 2.36);
  rod(palm, at(7.26, -1.85, 1.37), head, 0.165, 0.121, 9);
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
  rng = mulberry32(2770714907);
  for (let s = 6.57; s < 8.82; s += 0.31) shrub(at(s, -1.3, 1.38), s, 0.19, 0.24, 0.81);
  rng = mulberry32(724199201);
  // IMG_3086: squat cycad under the overhanging vine, not a second fan palm.
  const centre = at(11.84, -1.65, 1.31);
  rod(palm, at(11.82, -1.54, 0.684), train(centre), 0.14, 0.109, 9);
  for (let j = 0; j < 19; j++) {
    const a = j * 2.4,
      reach = 0.63 + 0.15 * rng(),
      lift = 0.95 - 0.032 * j;
    let prev = centre;
    for (let k = 1; k <= 20; k++) {
      const t = k / 20,
        p = centre.clone().add(radial(a, reach * t, lift * t - 0.38 * t * t));
      rod(wood, train(prev), train(p), 0.009, 0.007, 3);
      if (k >= 3)
        for (const side of [-1, 1])
          blade(p, a + side * 1.12, 0.176 * Math.sin(t * 2.99), 0.011, 0.088, 0.045, 0.24);
      prev = p;
    }
  }
  rng = mulberry32(1164211280);
  for (const s of [11.68, 12.18, 12.7, 13.27, 13.82, 15.8, 16.48, 22.81, 24.26])
    shrub(at(s, -1.53, 0.68), s, (s < 14 ? 1.51 : 0.91) + 0.39 * rng(), 0.35, s < 13 ? 0.81 : 0.91);
  // IMG_3090: raised green shoulder at the west return, below the flowering tips.
  rng = mulberry32(3090);
  for (const s of [12.03, 12.57, 13.07, 13.62, 14.07])
    shrub(at(s, -1.43, 0.68), s, 1.39 + rng() * 0.38, 0.29);
  rng = mulberry32(1925033327);
  // Shade tree behind the private wall, IMG_3091.
  const crotch = at(13.43, 2.26, 2.57);
  tree(at(13.75, 2.33, 0), crotch, [at(13.04, 2.37, 3.15), at(13.79, 2.13, 2.96), at(13.39, 1.76, 3.34)]);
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
  for (const [name, builder, material] of [
    ["W1-bark", wood, M.bark],
    ["W1-palmBark", palm, M.palmBark],
  ] as const) {
    const stems = new Mesh(builder.build(), material);
    stems.name = name;
    stems.castShadow = stems.receiveShadow = true;
    group.add(stems);
  }
  group.userData.dispose = () => {
    group.removeFromParent();
    for (const child of group.children) if (child instanceof Mesh) child.geometry.dispose();
    mat.dispose();
  };
  return group;
}
