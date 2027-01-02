import { IcosahedronGeometry, Color, Group, Mesh, Vector3 } from "three";
import fronts from "../../../../data/dali_frontages.json";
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
  function mound(p: Vector3, size: Vector3, bloom = false) {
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
      v.y *= 0.8;
      leaves.vertex(xyz(v.add(p)), xyz(n), 0, 0, { color });
      if (i % 3 === 2) leaves.tri(first + i - 2, first + i - 1, first + i);
    }
    if (!bloom) return;
    // Loose umbels along the sunny face. Group bracts of the same
    // colour along a spray, with a few brighter tips.
    const tint = red.clone().lerp(pink, rng() * 0.68);
    for (let j = 0; j < 7; j++) {
      const a = rng() * Math.PI,
        b = rng() * 1.65 - 0.58;
      const bud = new Vector3(
        Math.cos(a) * Math.cos(b),
        Math.sin(b),
        Math.sin(a) * Math.cos(b),
      )
        .multiply(size)
        .multiplyScalar(0.9)
        .add(p);
      for (let i = 0; i < 11; i++) {
        const t = i * 2.4,
          radius = 0.046 + 0.06 * rng();
        const mid = bud
          .clone()
          .add(
            new Vector3(
              radius * Math.cos(t),
              radius * Math.sin(t),
              rng() * 0.065,
            ),
          );
        const u = new Vector3(0.027 * Math.cos(t), 0.027 * Math.sin(t), 0.012);
        const v = new Vector3(-u.y, u.x, 0.014);
        leaves.quad(
          xyz(mid.clone().sub(u)),
          xyz(mid.clone().sub(v)),
          xyz(mid.clone().add(u)),
          xyz(mid.add(v)),
          0,
          0,
          {
            color: tint
              .clone()
              .multiplyScalar(0.65 + rng() * 0.55)
              .toArray(),
          },
        );
      }
    }
  }
  for (const { x, z } of vines) {
    const h = ground(x, z);
    const crown = 1.93 + rng() * 0.32;
    for (let i = -2; i <= 2; i++) {
      const c = x + 0.395 * i;
      mound(
        new Vector3(
          c,
          h + crown + 0.21 * Math.cos(i * 1.6) + rng() * 0.18,
          z + 0.16,
        ),
        new Vector3(
          0.39 + rng() * 0.23,
          0.34 + rng() * 0.24,
          0.24 + rng() * 0.22,
        ),
        true,
      );
    }
    // Weave the lower growth around the original canes. Keep each
    // cascade on its own wall, clear of the door and wall light.
    const side = x < 11 || x > 34 ? 1 : -1;
    for (let i = 0; i < 5; i++) {
      mound(
        new Vector3(
          x + side * (0.08 + 0.12 * Math.sin(i * 1.75)),
          h + 0.45 + i * 0.34,
          z + 0.17,
        ),
        new Vector3(0.225 + rng() * 0.13, 0.34, 0.19),
        i === 2 || i === 4,
      );
    }
    for (let i = -1; i <= 1; i++) {
      const c = x + 0.24 * i;
      mound(
        new Vector3(c, ground(c, z) + 0.16, z + 0.32),
        new Vector3(0.29, 0.2 + rng() * 0.22, 0.225),
      );
    }
  }

  // Shallow pockets along the inner kerb. Vary their widths and
  // leave the full width of the tiled thresholds open (IMG_3085).
  function tuft(x: number, z: number, height: number) {
    const root = new Vector3(x, ground(x, z) - 0.018, z);
    for (let i = 0; i < 17; i++) {
      const a = i * 2.4,
        v = new Vector3(Math.cos(a), 0, Math.sin(a));
      const mid = root.clone().addScaledVector(v, 0.06 + 0.11 * rng());
      mid.y += height * (0.5 + 0.4 * rng());
      const tip = mid.clone().addScaledVector(v, 0.05 + 0.07 * rng());
      tip.y += height * (rng() * 0.67 - 0.22);
      const w = new Vector3(-v.z, 0, v.x).multiplyScalar(0.032);
      const color = dark.clone().lerp(light, rng()).toArray();
      leaves.quad(
        xyz(root),
        xyz(mid.clone().add(w)),
        xyz(tip),
        xyz(mid.sub(w)),
        0,
        0,
        { color },
      );
    }
  }
  for (const [a, b, z] of [
    [4.4, 7.8, -11.93],
    [10.1, 12.64, -11.96],
    [16.1, 16.92, -13.56],
    [19.22, 21.3, -13.5],
    [23.86, 25.95, -13.55],
    [28.52, 31.2, -13.48],
    [36.22, 38.48, -13.57],
  ]) {
    for (let x = a; x < b; x += 0.28) {
      const t = z - 0.22 * Math.sin(((x - a) * Math.PI) / (b - a));
      const h = ground(x, t);
      mound(
        new Vector3(x, h + 0.087, t),
        new Vector3(0.26, 0.16 + rng() * 0.16, 0.226),
        rng() < 0.23,
      );
      tuft(x, t - 0.21, 0.25 + rng() * 0.34);
    }
  }
  // Broken drifts of soft planting on the broad bank. Keep the
  // parking pads, drive aisle, fittings and junction sightlines clear.
  for (const [a, b] of [
    [4.2, 5.6],
    [9, 11],
    [14.3, 17.6],
    [22, 24],
    [29, 32.5],
    [34, 36],
    [38.4, 40.2],
  ]) {
    for (let s = a; s < b; s += 0.245) {
      const r = 7.35 + 0.5 * Math.sin((Math.PI * (s - a)) / (b - a));
      const [u, x] = station(...street(s, r));
      const h = ground(x, -u);
      mound(
        new Vector3(x, h + 0.081, -u),
        new Vector3(0.36, 0.15 + rng() * 0.18, 0.32),
      );
      tuft(x, -u - 0.17, 0.24 + rng() * 0.37);
    }
  }
  // IMG_2269–70, 2554. The straight part of the mapped wire is at
  // r = -2.40. Train a deep hedge through it down to the plinth.
  for (let s = 0.8; s < 47; s += 0.46) {
    const [u, c] = station(...street(s, -2.69 + 0.034 * Math.sin(s * 3.4)));
    const y = grade(s);
    // A single tall core keeps the side continuous. Stagger leading
    // sprays and clip the crown above the line of the fence.
    mound(
      new Vector3(c, y + 1.01, -u),
      new Vector3(0.596, 1.05 + 0.16 * rng(), 0.596),
    );
    const [a, b] = station(...street(s + 0.22, -2.52));
    const t = 0.58 + 0.87 * rng();
    mound(
      new Vector3(b, y + t, -a),
      new Vector3(0.338, 0.31 + 0.18 * rng(), 0.329),
    );
  }

  // IMG_2473 and 3082–84. At the two inherited roots, continue the
  // peeling leaf bases up through the bank into a fan of folded blades.
  // Only the woody core obstructs movement. Batch the soft sheaths,
  // midribs and leaves with the rest of the colour geometry.
  const trunks = new MeshBuilder();
  for (const site of fronts.details.strelitzia) {
    const [u, x] = station(site.at[0], site.at[1]),
      z = -u;
    const base = ground(x, z),
      root = new Vector3(x, base - 0.12, z);
    const axis = new Vector3(Math.cos(site.yaw), 0, Math.sin(site.yaw));
    const cross = new Vector3(-axis.z, 0, axis.x);
    const origin = root.clone().add(new Vector3(0, 1.13 * site.scale, 0));
    rod(trunks, root, origin, 0.144, 0.109, 10);
    for (let i = 0; i < 24; i++) {
      const a = i * 2.4,
        dir = new Vector3(Math.cos(a), 0, Math.sin(a));
      const start = root.clone().addScaledVector(dir, 0.093);
      start.y += i * 0.039;
      const end = start.clone().addScaledVector(dir, 0.107 + rng() * 0.16);
      end.y += 0.53 + rng() * 0.49;
      const w = new Vector3(-dir.z, 0, dir.x).multiplyScalar(0.112);
      const mid = start.clone().lerp(end, 0.54).addScaledVector(dir, 0.055);
      const color = new Color(i < 15 ? 0xa1784c : 0xb8b35c)
        .multiplyScalar(0.53 + 0.7 * rng())
        .toArray();
      leaves.quad(
        xyz(start),
        xyz(mid.clone().add(w)),
        xyz(end),
        xyz(mid.sub(w)),
        0,
        0,
        { color },
      );
    }
    for (let i = -6; i <= 6; i++) {
      const side = i % 2 === 0 ? 0.24 : -0.24;
      const a = i * 0.175;
      const reach = new Vector3(0, Math.cos(a), 0)
        .addScaledVector(axis, Math.sin(a))
        .addScaledVector(cross, side);
      const blade = origin.clone().addScaledVector(reach, 0.86 * site.scale);
      rod(wood, origin, blade, 0.051, 0.025, 5);
      const tint = dark.clone().lerp(light, rng() * 0.64);
      const point = (j: number, k: number) => {
        const t = j / 9,
          w = 0.235 * Math.pow(Math.sin(Math.PI * t), 0.56);
        const p = blade
          .clone()
          .addScaledVector(reach, t * 1.77 * site.scale)
          .addScaledVector(cross, k * w);
        p.y -= t * t * (0.32 + Math.abs(a) * 0.4) + Math.abs(k) * w * 0.34;
        return xyz(p);
      };
      for (let j = 0; j < 9; j++)
        for (const k of [-1, 1]) {
          leaves.quad(
            point(j, 0),
            point(j, k),
            point(j + 1, k),
            point(j + 1, 0),
            0,
            0,
            {
              color: tint
                .clone()
                .multiplyScalar(k < 0 ? 0.73 : 1)
                .toArray(),
            },
          );
        }
    }
  }
  const stemsBase = new Mesh(trunks.build(), mats.bark);
  stemsBase.name = "D2-strelitzia-bases";
  // The two woody footings share a batch. Each has its own 144 mm
  // base radius, distinct from the soft leaf spread above it.
  stemsBase.userData.footprintRadius = 0.144;
  stemsBase.userData.walkSolid = true;
  stemsBase.castShadow = stemsBase.receiveShadow = true;
  group.add(stemsBase);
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
