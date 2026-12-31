import * as T from "three";
import notice from "../../../../data/south_pool_arcade_notice.json";
import { arcadeBed } from "../../../../data/south_pool.json";
import { passageAt } from "../../../south-pool-passage";
import { smoothLine } from "../../../smooth-path";
import type { Vec2 } from "../../../types";
import { MeshBuilder } from "../../util/mesh";
import { plantSprays } from "../../util/planting";
import { mulberry32 } from "../../util/rng";
import { rod, xyz } from "../W1/forms";

// IMG_3033, 2294, 2980 and 2978. Folded leaves share the stem positions.
export function borders(
  group: T.Scene,
  lines: Vec2[][],
  inland: (x: number, z: number) => number,
  arcade: (s: number) => number,
  garden: (x: number, z: number) => number,
) {
  const rng = mulberry32(3033);
  const wood = new MeshBuilder(),
    green = new MeshBuilder(),
    bloom = new MeshBuilder(),
    gold = new MeshBuilder();
  // The low border in IMG_2645 and 3033 is silver foliage with small
  // yellow daisies. Keep the existing stem tips, lamp gap and RNG order.
  const greenLeaf = new T.Color(0x43702a).toArray();
  const silver = new T.Color(0x75826b), pale = new T.Color(0xc2c6ab);
  green.addAttr("color", 3);
  let lowBorder = false, besideNotice = false;
  const growth = plantSprays(
    rng,
    0.62,
    (a, b, r, t, n) => rod(wood, a, b, r, t, n),
    (root, a, len, w, rise, sag, tint) => {
      const blade = tint > 1.5 ? bloom : tint > 1 ? gold : green;
      const daisy = lowBorder && blade === gold;
      if (daisy) {
        len *= 0.84;
        w *= 0.62;
        rise = 0.052;
        sag = 0.018;
      }
      if (besideNotice) {
        len *= 0.52;
        w *= 0.65;
      }
      const color = lowBorder && blade === green
        ? silver.clone().lerp(pale, tint).toArray() : greenLeaf;
      const dir = new T.Vector3(Math.cos(a), 0, Math.sin(a));
      const tip = root.clone().addScaledVector(dir, len);
      tip.y += rise - sag;
      const mid = root.clone().lerp(tip, 0.5);
      mid.y += sag * 0.25;
      const side = new T.Vector3(-dir.z, daisy ? 0 : -0.23, dir.x);
      blade.quad(
        xyz(root),
        xyz(mid.clone().addScaledVector(side, w)),
        xyz(tip),
        xyz(mid.clone().addScaledVector(side, -w)),
        0, 0, blade === green ? { color } : undefined,
      );
    },
  );
  // The sloping wall cap spans terrain samples. Seat roots on its actual triangles.
  const walls = group.children.filter(mesh => mesh.name === "rounded-return");
  const ray = new T.Raycaster(new T.Vector3(), new T.Vector3(0, -1, 0));
  const wallTop = (x: number, z: number) => {
    ray.ray.origin.set(x, 10, z);
    return ray.intersectObjects(walls, false)[0].point.y;
  };
  // Consume the same random draws in the L3H lamp gap so other planting stays put.
  const gap = plantSprays(rng, 0.62, () => {}, () => {});
  for (const [i, line] of lines.entries()) {
    // IMG_2645 shows grass behind the bare pool return. Only the opposite
    // curve carries the low flowers seen between the lamps in IMG_3033.
    if (i === arcadeBed.poolReturn) continue;
    const low = i === arcadeBed.wall;
    lowBorder = low;
    for (const [x, z] of smoothLine(line, 0.29)) {
      const inGap = low && Math.hypot(x + 87.9, z - 199.7) < 0.6;
      // IMG_2645 leaves the whole notice clear. Trim the sprays behind
      // it without moving the roots or changing the neighbouring shrubs.
      besideNotice = low && Math.hypot(x - notice.at[0], z - notice.at[1]) < 0.71;
      (inGap ? gap : growth).shrub(
        new T.Vector3(x, low ? wallTop(x, z) : inland(x, z) + 0.25, z),
        rng() * 6,
        low ? 0.105 + rng() * 0.03 : 0.28 + rng() * 0.12,
        besideNotice ? 0.09 : 0.22,
        1.2,
      );
    }
  }
  lowBorder = besideNotice = false;
  const at = (s: number, q: number, h: number) => {
    const [x, z] = passageAt(s, q);
    return new T.Vector3(x, arcade(s) + h, z);
  };
  for (const side of [-1, 1]) {
    for (let i = 0; i < 12; i++) {
      // Rooted in the garden beside the kerb, which lies lower than the ramp next to the house wall.
      const root = at(-0.32 - i * 0.46, side * 1.63, -0.3);
      root.y = Math.min(root.y, garden(root.x, root.z) - 0.1);
      growth.shrub(
        root,
        i,
        1.27 + rng() * 0.43,
        0.47,
        2,
      );
    }
    for (const s of [-0.13, 13.52])
      growth.climber(
        at(s, side * 1.09, -0.17),
        at(s, side * 1.01, 2.45),
        at(s, side * 0.09, 2.72),
        2,
      );
  }
  for (const [mesh, color] of [
    [wood, 0x67482c],
    [green, 0xffffff],
    [bloom, 0xda3583],
    [gold, 0xffc635],
  ] as const) {
    const o = new T.Mesh(
      mesh.build(),
      new T.MeshStandardMaterial({ color, vertexColors: mesh === green, side: T.DoubleSide, roughness: 0.9 }),
    );
    o.castShadow = o.receiveShadow = true;
    group.add(o);
  }
}
