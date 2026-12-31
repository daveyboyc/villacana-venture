import * as T from "three";
import passage from "../../../../data/south_pool_passage.json";
import { passageAt } from "../../../south-pool-passage";
import { MeshBuilder } from "../../util/mesh";
import { plantSprays } from "../../util/planting";
import { mulberry32 } from "../../util/rng";
import { rod, xyz } from "../W1/forms";

const V = T.Vector3;
const { arch, arcadeFinish, halfWidth: half } = passage;

// Local X is station from Dalí, Z is right towards the lawn. Follow the
// actual inclined tile surface below and the fixed arch datum above.
export function arcadeReturns(
  floor: (station: number) => number,
  datum: number,
) {
  const group = new T.Group();
  group.name = "L3-arcade-returns";
  const [x, z] = passageAt(0, 0),
    [u, v] = passageAt(1, 0);
  group.position.set(x, 0, z);
  group.rotation.y = Math.atan2(z - v, u - x);
  const scale = Math.hypot(u - x, v - z);
  group.scale.set(scale, 1, scale);

  const walls = new MeshBuilder(),
    soil = new MeshBuilder(),
    wood = new MeshBuilder();
  const leaves = new MeshBuilder(),
    iron = new MeshBuilder(),
    glass = new MeshBuilder();
  leaves.addAttr("color", 3);
  const rng = mulberry32(29802640);
  const greens = [0x264725, 0x385d24, 0x59762f, 0x829643].map(
    (c) => new T.Color(c),
  );
  const pink = [0xb71a69, 0xec4093, 0xe579ae].map((c) => new T.Color(c));
  const pick = (palette: T.Color[]) =>
    palette[Math.floor(rng() * palette.length)];

  function blade(
    p: T.Vector3,
    angle: number,
    length: number,
    width: number,
    rise: number,
    sag: number,
    color: T.Color,
  ) {
    const dx = Math.cos(angle),
      dz = Math.sin(angle);
    const tip = p.clone().add(new V(dx * length, rise - sag, dz * length));
    const mid = p.clone().lerp(tip, 0.5);
    mid.y += sag * 0.46;
    const side = new V(-dz * width, width * 0.38, dx * width);
    leaves.quad(
      xyz(p),
      xyz(mid.clone().add(side)),
      xyz(tip),
      xyz(mid.sub(side)),
      0,
      0,
      { color: color.toArray() },
    );
  }
  // Adapt the garden sprays to the tight clipped shrubs in 2641 and 2979.
  const sprays = plantSprays(
    rng,
    0.62,
    (p, q, r, t, n) => rod(wood, p, q, r, t, n),
    (p, a, l, w, r, s) =>
      blade(p, a, l * 0.52, w * 0.58, r * 0.55, s * 0.45, pick(greens)),
  );

  for (const { from, to, sides, plant } of arcadeFinish.beds)
    for (const side of sides) {
      const h = plant === "vine" ? 0.22 : 0.17;
      const inner = half - (plant === "vine" ? 0.3 : 0.225);
      const top = floor((from + to) / 2) + h;
      // Solid white return on each end. The foot is buried to the low end
      // of the floor rather than floating at the midpoint of a long bed.
      const edge = (a: number, b: number, c: number, d: number) =>
        walls.box(a, floor(to) - 0.012, side * c, b, top, side * d);
      edge(from, to, inner, inner + 0.046);
      for (const s of [from, to - 0.05]) edge(s, s + 0.05, inner + 0.046, half);
      soil.box(
        from + 0.05,
        top - 0.09,
        side * (inner + 0.046),
        to - 0.05,
        top - 0.025,
        side * half,
      );
      const n = Math.floor((to - from) / (plant === "strap" ? 0.16 : 0.205));
      for (let i = 0; i < n; i++) {
        const root = new V(
          from + ((i + 0.5) * (to - from)) / n,
          top - 0.029,
          side * ((inner + half) / 2 + 0.015),
        );
        if (plant === "strap") {
          // Pale, arching strap leaves at the Dalí end (2639 and 2983).
          for (let j = 0; j < 25; j++) {
            const a = j * 2.4 + i,
              drop = rng();
            const colour = new T.Color(0x73843f).lerp(
              new T.Color(0xc7cd82),
              rng(),
            );
            blade(
              root,
              a,
              0.055 + 0.16 * drop,
              0.014,
              0.24 + rng() * 0.065,
              0.38 * drop,
              colour,
            );
          }
        } else
          sprays.shrub(
            root,
            i * 1.9,
            (plant === "vine" ? 0.34 : 0.16) + rng() * 0.06,
            0.09,
          );
      }
    }

  // Looking into the court in 2640 the trunk is on the left. In 2980
  // looking back, the other trunk is on the right, the same local side.
  for (const dir of [1, -1]) {
    const face =
      dir === 1
        ? passage.length / 3 + arch.thickness
        : (2 * passage.length) / 3;
    const at = (depth: number, y: number, q: number) =>
      new V(face + dir * depth, datum + y, q);
    const span = half - arch.pier;
    for (const sign of [-1, 1]) {
      const trim = (lo: number, hi: number, out: number) => {
        const a = at(-0.004, lo, sign * (span - 0.023)),
          b = at(out, hi, sign * half);
        walls.box(
          Math.min(a.x, b.x),
          a.y,
          Math.min(a.z, b.z),
          Math.max(a.x, b.x),
          b.y,
          Math.max(a.z, b.z),
        );
      };
      trim(floor(face) - datum - 0.01, 0.33, 0.055);
      trim(0.33, 1.3, 0.023);
      trim(1.3, 1.35, 0.062);
      trim(1.35, arch.spring, 0.018);
    }
    // Shallow plaster edging around the existing eighteen-segment arch.
    const rim = (i: number, r: number, d: number) => {
      const a = (i * Math.PI) / 18;
      return xyz(
        at(
          d,
          arch.spring + (arch.crown - arch.spring + r) * Math.sin(a),
          (span + r) * Math.cos(a),
        ),
      );
    };
    for (let i = 0; i < 18; i++) {
      walls.quad(
        rim(i, 0, 0.027),
        rim(i + 1, 0, 0.027),
        rim(i + 1, 0.055, 0.027),
        rim(i, 0.055, 0.027),
      );
      for (const r of [0, 0.055])
        walls.quad(
          rim(i, r, 0),
          rim(i + 1, r, 0),
          rim(i + 1, r, 0.027),
          rim(i, r, 0.027),
        );
    }
    const trunk = [
      at(0.21, 0.18, -0.89),
      at(0.13, 0.86, -0.95),
      at(0.155, 1.43, -0.91),
      at(0.09, 1.88, -0.94),
      at(0.12, 2.23, -0.8),
      at(0.1, 2.48, -0.52),
      at(0.1, 2.56, -0.14),
      at(0.115, 2.62, 0.42),
      at(0.09, 2.71, 0.87),
    ];
    for (let i = 1; i < trunk.length; i++) {
      const start = trunk[i - 1],
        end = trunk[i];
      rod(wood, start, end, 0.052 - i * 0.004, 0.049 - i * 0.004, 7);
      if (i < 3) continue;
      for (let j = 0; j < (i < 5 ? 4 : 13); j++) {
        const p = start.clone().lerp(end, rng());
        const q = p
          .clone()
          .add(
            new V(
              dir * (0.05 + rng() * 0.17),
              rng() * 0.26 - 0.035,
              rng() * 0.23 - 0.115,
            ),
          );
        rod(wood, p, q, 0.009, 0.003, 4);
        for (let k = 0; k < 24; k++) {
          const root = p.clone().lerp(q, k / 23);
          blade(
            root,
            k * 2.4,
            0.06 + rng() * 0.095,
            0.025 + rng() * 0.026,
            rng() * 0.17 - 0.02,
            0.07,
            pick(greens),
          );
        }
        if (rng() < (dir === 1 ? 0.26 : 0.48))
          for (let k = 0; k < 10; k++)
            blade(q, k * 2.4, 0.053, 0.025, rng() * 0.11, 0.067, pick(pink));
      }
    }
  }

  // 2639 and 2979 show clay sills and shaded, arched reveals. Form a
  // shallow recess in the plaster facing, without cutting a private opening.
  const clay = new MeshBuilder(),
    shade = new MeshBuilder();
  for (const { station: s, side, sill } of arcadeFinish.reveals) {
    const at = (depth: number) => side * (half - depth);
    const y = floor(s) + sill,
      spring = y + 0.65,
      r = 0.19;
    const slab = (
      b: MeshBuilder,
      a: number,
      c: number,
      l: number,
      h: number,
      d: number,
      t: number,
    ) => b.box(a, l, Math.min(at(d), at(t)), c, h, Math.max(at(d), at(t)));
    slab(clay, s - r - 0.045, s + r + 0.045, y - 0.035, y, 0, 0.124);
    for (const sign of [-1, 1]) {
      const x = s + sign * r;
      slab(
        walls,
        Math.min(x, x + sign * 0.046),
        Math.max(x, x + sign * 0.046),
        y,
        spring,
        0,
        0.09,
      );
    }
    slab(shade, s - r, s + r, y, spring, 0, 0.009);
    const arc = (i: number, w: number, d: number): [number, number, number] => [
      s + (r + w) * Math.cos((i * Math.PI) / 12),
      spring + (0.137 + w) * Math.sin((i * Math.PI) / 12),
      at(d),
    ];
    for (let i = 0; i < 12; i++) {
      walls.quad(
        arc(i, 0, 0.09),
        arc(i + 1, 0, 0.09),
        arc(i + 1, 0.046, 0.09),
        arc(i, 0.046, 0.09),
      );
      for (const w of [0, 0.046])
        walls.quad(
          arc(i, w, 0),
          arc(i + 1, w, 0),
          arc(i + 1, w, 0.09),
          arc(i, w, 0.09),
        );
      shade.quad(
        arc(i, 0, 0.009),
        arc(i + 1, 0, 0.009),
        [arc(i + 1, 0, 0)[0], spring, at(0.009)],
        [arc(i, 0, 0)[0], spring, at(0.009)],
      );
    }
  }

  // The two pendants in 2639, 2979 and 2983 hang from the flat ceilings.
  // Tapered panes, cap, ribs and finial share rings, including at the foot.
  for (const station of arcadeFinish.pendants) {
    const center = (drop: number) => new V(station, datum + 2.62 - drop, 0);
    const ring = (i: number, d: number, r: number) =>
      center(d).add(
        new V(
          r * Math.cos((i * Math.PI) / 3),
          0,
          r * Math.sin((i * Math.PI) / 3),
        ),
      );
    rod(iron, center(-0.004), center(0.033), 0.056, 0.025, 10);
    rod(iron, center(0.033), center(0.117), 0.008);
    const profile = [
      [0.11, 0.017],
      [0.13, 0.05],
      [0.18, 0.127],
      [0.195, 0.127],
      [0.36, 0.083],
      [0.38, 0.09],
      [0.403, 0.023],
      [0.437, 0.005],
    ];
    for (let i = 0; i < 6; i++)
      for (let j = 1; j < profile.length; j++) {
        const [a, r] = profile[j - 1],
          [b, t] = profile[j];
        const p = ring(i, a, r),
          q = ring(i, b, t);
        (j === 4 ? glass : iron).quad(
          xyz(p),
          xyz(q),
          xyz(ring(i + 1, b, t)),
          xyz(ring(i + 1, a, r)),
        );
        if (j === 4) rod(iron, p, q, 0.008);
      }
  }
  function batch(name: string, b: MeshBuilder, color: number) {
    const mesh = new T.Mesh(
      b.build(),
      new T.MeshStandardMaterial({
        color,
        vertexColors: b === leaves,
        side: T.DoubleSide,
        roughness: b === glass ? 0.32 : 0.86,
      }),
    );
    mesh.name = "arcade-" + name;
    mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
  }
  batch("planters-and-trim", walls, 0xfffef9);
  batch("clay-sills", clay, 0x985036);
  batch("reveal-backs", shade, 0x65564c);
  batch("soil", soil, 0x392820);
  batch("vine-wood", wood, 0x674631);
  batch("leaves", leaves, 0xffffff);
  batch("pendant-frame", iron, 0x232323);
  batch("pendant-panes", glass, 0xe3e1cf);
  return group;
}
