import { IcosahedronGeometry, Color, Group, Mesh, Vector3 } from "three";
import { Planting } from "../../kit/planting";
import { grade, street } from "./plan";
import { station } from "../W1/plan";
import { MeshBuilder } from "../../util/mesh";
import { plantSprays } from "../../util/planting";
import { mulberry32 } from "../../util/rng";
import { rod, xyz } from "../W1/forms";
import type { Mats } from "../../scene/materials";

// IMG_3085, 2555. Fan flowering leaders along the coping from the same
// ground roots as the kit vines. Keep the lane side of each cane shallow.
export function climbers(
  group: Group,
  mats: Mats,
  vines: { x: number; z: number }[],
  ground: (x: number, z: number) => number,
) {
  const rng = mulberry32(3085);
  const wood = new MeshBuilder(),
    leaves = new MeshBuilder();
  const red = new Color(0xe71f52),
    pink = new Color(0xff7fb6);
  const dark = new Color(0x477025),
    light = new Color(0x94bc4b);
  leaves.addAttr("color", 3);
  const { climber } = plantSprays(
    rng,
    0.5,
    (p, q, a, b) => rod(wood, p, q, a, b, 3),
    (p, a, length, width, rise, sag, tint) => {
      const dx = Math.cos(a),
        dz = Math.sin(a);
      const flower = tint > 0.7;
      const color = (
        flower ? red.clone().lerp(pink, rng()) : dark.clone().lerp(light, tint)
      ).toArray();
      const l = length * 1.44,
        w = width * 1.75;
      const tip = p.clone().add(new Vector3(dx * l, rise, dz * l));
      const mid = p.clone().lerp(tip, 0.5);
      mid.y += sag * 0.5;
      const wing = new Vector3(-dz * w, 0, dx * w);
      leaves.quad(
        xyz(p),
        xyz(mid.clone().sub(wing)),
        xyz(tip),
        xyz(mid.add(wing)),
        0,
        0,
        { color },
      );
    },
  );
  for (const { x, z } of vines) {
    const h = ground(x, z);
    const root = new Vector3(x, h - 0.04, z + 0.1);
    for (const side of [-1, 1]) {
      const fork = new Vector3(x + 0.18 * side, h + 1.8, z + 0.08);
      const tip = new Vector3(
        x + side * (0.57 + rng() * 0.56),
        h + 2.12 + rng() * 0.24,
        z + 0.1,
      );
      climber(root, fork, tip, 1);
    }
  }
  const cover = new Planting(2473);
  const core = new IcosahedronGeometry(1, 1);
  function mound(p: Vector3, size: Vector3) {
    cover.cover(p, size);
    const positions = core.attributes.position;
    const first = leaves.vertexCount;
    const color = dark
      .clone()
      .lerp(light, rng() * 0.32)
      .multiplyScalar(0.58)
      .toArray();
    for (let i = 0; i < positions.count; i++) {
      const n = new Vector3().fromBufferAttribute(positions, i);
      const v = n.clone().multiply(size).multiplyScalar(0.9);
      v.y = Math.max(v.y, -0.12);
      leaves.vertex(xyz(v.add(p)), xyz(n), 0, 0, { color });
      if (i % 3 === 2) leaves.tri(first + i - 2, first + i - 1, first + i);
    }
  }
  for (const { x, z } of vines) {
    const h = ground(x, z);
    // Denser growth where the canes spill over the coping. Leafy
    // ground cover sits in the narrow pockets, never across a door.
    for (let i = -1; i <= 1; i++) {
      const c = x + 0.44 * i;
      mound(
        new Vector3(c, h + 1.89, z + 0.11),
        new Vector3(0.53, 0.36 + rng() * 0.4, 0.29),
      );
      if (x > 5 && x < 39)
        mound(
          new Vector3(x + 0.18 * i, h + 0.07, z + 0.13),
          new Vector3(0.22, 0.13 + rng() * 0.17, 0.15),
        );
    }
  }
  // IMG_2269–70, 2554. The mapped wire turns outside this straight
  // stretch. Dress the existing hedge top, keeping the plinth and posts
  // visible and leaving the fence, hard boundary and tree screen intact.
  for (let s = 2.5; s < 46; s += 0.56) {
    const [u, c] = station(...street(s, -3.21));
    const h = grade(s) + 1.14;
    mound(new Vector3(c, h, -u), new Vector3(0.52, 0.42 + 0.4 * rng(), 0.44));
  }
  core.dispose();
  const foliage = group.getObjectByName("street-kit:dali:plant") as Mesh;
  const foliageTips = new Mesh(cover.takeGeometry(), foliage.material);
  foliageTips.name = "D2-garden-foliage";
  foliageTips.receiveShadow = true;
  group.add(foliageTips);
  const flowers = new Mesh(leaves.build(), foliage.material);
  const stems = new Mesh(wood.build(), mats.bark);
  flowers.name = "D2-bougainvillea";
  stems.name = "D2-canes";
  flowers.castShadow =
    flowers.receiveShadow =
    stems.castShadow =
    stems.receiveShadow =
      true;
  group.add(flowers, stems);
}
