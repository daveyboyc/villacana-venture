import { DoubleSide, Vector3, type Material } from "three";
import { pilotMaterial } from "../../render/materials/common";
import { mulberry32 } from "../../util/rng";
import { plantSprays } from "../../util/planting";
import type { MeshBuilder } from "../../util/mesh";
import type { Mats } from "../../scene/materials";
import { at, rod, xyz } from "../W1/forms";
import details from "../../../../data/cervantes_east_details.json";
import { lower } from "./plan";

export function garden(m: Mats, batch: (mat: Material) => MeshBuilder) {
  const rng = mulberry32(2446);
  const bark = batch(m.bark);
  const leaf = batch(
    pilotMaterial({
      key: "e1-garden",
      params: { side: DoubleSide },
      translucency: true,
      surface: `PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`,
    }),
  );
  const plants = plantSprays(
    rng,
    0.65,
    (a, b, r, end, n) => rod(bark, a, b, r, end, n),
    (root, angle, length, width, rise, sag, tint) => {
      const side = new Vector3(
        -Math.sin(angle),
        0,
        Math.cos(angle),
      ).multiplyScalar(width * 0.5);
      const tip = root
        .clone()
        .add(
          new Vector3(
            Math.cos(angle) * length,
            rise - sag,
            Math.sin(angle) * length,
          ),
        );
      const mid = root.clone().lerp(tip, 0.48);
      mid.y += sag * 0.26;
      leaf.seed = tint;
      leaf.quad(
        xyz(root),
        xyz(mid.clone().add(side)),
        xyz(tip),
        xyz(mid.sub(side)),
      );
    },
  );
  // IMG_2446, pollarded tree, climbing bougainvillea and a single lawn shrub.
  const {
    pollardedTree: t,
    floweringShrub: f,
    lantern: l,
  } = details.furtherNorthLawn;
  const crown = at(t.s, t.o, lower + 1.78);
  rod(bark, at(t.s, t.o, lower), crown, 0.21, 0.16, 9);
  for (let i = 0; i < 7; i++) {
    const tip = at(
      t.s + 0.48 * Math.cos(i * 2.4),
      t.o + 0.46 * Math.sin(i * 2.4),
      lower + 2.25 + rng() * 0.44,
    );
    rod(bark, crown, tip, 0.11, 0.064, 8);
    plants.shrub(tip, i, 0.42, 0.21);
  }
  plants.shrub(at(f.s, f.o, lower), f.s, f.height, f.radius, 1.2);
  for (const sign of [-1, 1])
    plants.climber(
      at(104.2 + sign * 0.83, -4.35, lower),
      at(104.2 + sign * 0.76, -4.38, 1.43),
      at(104.2 + sign * 1.63, -4.39, 1.83),
      1.25,
    );
  const post = batch(m.ironGreen);
  rod(
    post,
    at(l.s, l.o, lower),
    at(l.s, l.o, l.height + lower),
    0.048,
    0.033,
    10,
  );
  rod(
    post,
    at(l.s, l.o, l.height + lower),
    at(l.s, l.o, l.height + lower + 0.08),
    0.09,
    0.2,
    8,
  );
  rod(
    batch(m.ceramicWhite),
    at(l.s, l.o, l.height + lower + 0.08),
    at(l.s, l.o, l.height + lower + 0.35),
    0.15,
    0.21,
    8,
  );
  rod(
    post,
    at(l.s, l.o, l.height + lower + 0.35),
    at(l.s, l.o, l.height + lower + 0.55),
    0.26,
    0.017,
    8,
  );

  // IMG_2442, rooted trunks with forked candelabra arms.
  const green = batch(m.timberGreen);
  for (const c of details.candelabraCacti.items) {
    const joint = at(c.s, c.o, 0.88);
    rod(
      bark,
      at(c.s, c.o, -0.36),
      joint,
      c.trunkRadius,
      c.trunkRadius * 0.68,
      9,
    );
    for (let j = 0; j < 22; j++) {
      const a = j * 2.4,
        spread = (0.12 + 0.32 * rng()) * c.spread;
      const s = c.s + Math.cos(a) * spread,
        o = c.o + Math.sin(a) * spread * 0.68;
      const elbow = at(s, o, 1.5 + rng() * 0.61);
      const top = at(s, o, c.height - 0.9 * rng());
      rod(green, joint, elbow, 0.105, 0.086, 6);
      rod(green, elbow, top, 0.091, 0.045, 6);
      const fork = at(
        s + 0.19 * Math.cos(a),
        o + 0.19 * Math.sin(a),
        elbow.y + 0.35,
      );
      rod(green, elbow, fork, 0.071, 0.056, 6);
      rod(
        green,
        fork,
        at(s + 0.19 * Math.cos(a), o + 0.19 * Math.sin(a), top.y - 0.26),
        0.055,
        0.027,
        6,
      );
    }
  }
  return plants;
}
