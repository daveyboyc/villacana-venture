import { Color, DoubleSide, Float32BufferAttribute, Group, Mesh, Vector3 } from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import raised from "../../../../data/raised_terraces.json";
import steps from "../../../../data/middle_pool_steps.json";
import gate from "../../../../data/middle_pool_sw_gateway.json";
import { pilotMaterial } from "../../render/materials/common";
import { Planting } from "../../kit/planting";
import type { Mats } from "../../scene/materials";
import { EVA, evaHeight } from "../../scene/site";
import { toLocal, toWorld, type P2 } from "../../util/geom";
import { MeshBuilder, type V3 } from "../../util/mesh";
import { mulberry32 } from "../../util/rng";
import { slab } from "../../util/solid";
import { rod } from "../W1/forms";
import { rise } from "./grade";

// IMG_2333 looking uphill, IMG_2711/12 looking down. The terraces use Base's
// wider path. Fit their photographed edges to the narrower B0 paving, keeping
// the deck and upper landing as separate local datums. Ends are estimates.
export function rampBeds(group: Group, m: Mats, white: MeshBuilder, soil: MeshBuilder, pebble: MeshBuilder) {
  const stems = new MeshBuilder();
  const leaves = new MeshBuilder();
  const colours: number[] = [];
  const random = mulberry32(2712);
  const point = (s: number, c: number, y: number): V3 => {
    const [x, z] = toWorld(EVA, s, c);
    return [x, y, z];
  };
  const box = (mesh: MeshBuilder, a: number, b: number, c: number, d: number, base: number, top: number) => {
    const [x, z] = toWorld(EVA, (a + b) / 2, (c + d) / 2);
    mesh.obox(x, z, EVA.ax, EVA.az, b - a, Math.abs(d - c), base, top);
  };
  const green = pilotMaterial({
    key: "MP1-ramp-planting",
    params: { vertexColors: true, side: DoubleSide },
    translucency: true,
    surface: `PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
      PS s = newPS();
      s.albedo = vec3(0.92 + 0.22 * vnoise(wp * 55.));
      s.rough = .68;
      s.trans = .5;
      return s;
    }`,
  });
  function blade(root: Vector3, angle: number, length: number, lift: number, width: number, colour: Color) {
    const tip = root.clone().add(new Vector3(length * Math.cos(angle), lift, length * Math.sin(angle)));
    const mid = root.clone().lerp(tip, 0.46);
    mid.y += length * 0.19;
    const wing = new Vector3(-Math.sin(angle) * width, 0, Math.cos(angle) * width);
    const xyz = (p: Vector3): V3 => [p.x, p.y, p.z];
    leaves.quad(xyz(root), xyz(mid.clone().add(wing)), xyz(tip), xyz(mid.sub(wing)));
    for (const shade of [0.58, 0.86, 1.12, 1]) colours.push(colour.r * shade, colour.g * shade, colour.b * shade);
  }

  for (const id of ["middle-pool-sw-hedge-bed", "middle-pool-oleander-bed"]) {
    const t = raised.terraces.find((row) => row.id === id)!;
    const hedge = t.planting!.kind === "hedge";
    const side = hedge ? -1 : 1;
    const [p, q, , back] = t.outline as P2[];
    const length = Math.hypot(q[0] - p[0], q[1] - p[1]);
    const depth = Math.hypot(back[0] - p[0], back[1] - p[1]);
    // Leave the existing planter return and both folded iron leaves clear.
    // West planter ring ends at s=0.6235, with 90 mm of render on either side.
    const start = Math.max(hedge ? 0.24 : 0.715, toLocal(EVA, ...p)[0]);
    const end = Math.min(start + length, gate.gatewayAlong - 0.99);
    const top = (hedge ? 0 : rise) + t.rise;
    const { thickness, coping } = t.face;
    const edge = side * 0.85;
    const rear = edge + side * depth;
    const inner = edge + side * thickness;
    box(white, start, end, edge, inner, -0.04, top);
    box(white, start, end, edge - side * coping.overhang, inner, top, top + coping.height);
    // Base uses plain render below the soil on untraced cut ends.
    box(white, start, end, inner, rear, -0.04, top - 0.02);
    box(soil, start, end, inner, rear, top - 0.02, top);

    // The exposed margins meet the actual tile slope and each stone tread.
    const cross = hedge ? -0.64 : steps.across[1];
    const breaks = hedge ? [0, steps.end] : [start, ...steps.risers.filter((s) => s > start), steps.end];
    for (let i = 1; i < breaks.length; i++) {
      const a = breaks[i - 1],
        b = breaks[i];
      const height = (s: number) => evaHeight(hedge ? s : (a + b) / 2, cross);
      const lo = Math.min(edge, cross),
        hi = Math.max(edge, cross);
      slab(
        pebble,
        [point(a, lo, height(a)), point(a, hi, height(a)), point(b, hi, height(b)), point(b, lo, height(b))],
        0,
        -0.02,
      );
    }

    const centre = edge + side * t.planting!.inset;
    if (hedge) {
      // The street kit's short clipped sprays in overlapping courses around
      // one continuous crown. Keep the bottom forks rooted in the soil.
      const h = t.planting!.height!,
        w = t.planting!.depth!,
        span = end - start - 0.12;
      const plants = new Planting(2333);
      const count = Math.ceil(span / 0.55),
        run = span / count;
      for (let i = 0; i < count; i++) {
        const x = (i + 0.5 - count / 2) * run;
        for (let j = 0; j < 3; j++)
          plants.hedge(new Vector3(x, 0.44 + (j * (h - 0.74)) / 2, 0), run, false, i === 0, i === count - 1);
      }
      const crown = new Mesh(new RoundedBoxGeometry(span, h - 0.14, w, 3, 0.12), m.foliageCore);
      crown.position.y = (h + 0.14) / 2;
      const sprayGeometry = plants.takeGeometry().scale(1, 1, w / 0.45);
      const n = sprayGeometry.attributes.position.count;
      sprayGeometry.setAttribute("aSeed", new Float32BufferAttribute(new Float32Array(n), 1));
      sprayGeometry.setAttribute("uv", new Float32BufferAttribute(new Float32Array(n * 2), 2));
      const sprays = new Mesh(sprayGeometry, green);
      const bush = new Group();
      bush.name = id;
      bush.position.set(...point((start + end) / 2, centre, top));
      bush.rotation.y = -Math.atan2(EVA.az, EVA.ax);
      for (const part of [crown, sprays]) {
        part.castShadow = part.receiveShadow = true;
        bush.add(part);
      }
      group.add(bush);
      // One open pink hibiscus beside the ramp in IMG_2712.
      const bud = start + 0.39,
        face = centre + w / 2,
        y = top + 0.46;
      const petal = (angle: number, r: number, lip: number) =>
        point(bud + r * Math.cos(angle), face + lip, y + r * Math.sin(angle));
      for (let j = 0; j < 5; j++) {
        const a = (j * 2 * Math.PI) / 5;
        leaves.quad(
          petal(a, 0, -0.01),
          petal(a - 0.7, 0.054, 0.042),
          petal(a, 0.078, 0.045),
          petal(a + 0.7, 0.054, 0.042),
        );
        colours.push(0.25, 0.01, 0.025, 0.86, 0.12, 0.26, 1, 0.36, 0.54, 0.94, 0.21, 0.36);
      }
    } else {
      // IMG_2246/47: separate woody fans with slender leaves in whorls.
      for (let i = 0; i < 6; i++) {
        const s = start + 0.24 + ((end - start - 0.48) * i) / 5;
        const root = new Vector3(...point(s, centre + 0.07 * (random() - 0.5), top - 0.018));
        for (let k = 0; k < 8; k++) {
          const tip = new Vector3(
            ...point(
              s + 0.34 * (random() - 0.5),
              centre - 0.12 + 0.52 * (random() - 0.5),
              top + 0.54 + 0.42 * random(),
            ),
          );
          rod(stems, root, tip, 0.009, 0.003, 5);
          for (let j = 0; j < 9; j++) {
            const node = root.clone().lerp(tip, 0.24 + 0.095 * j);
            for (let n = 0; n < 3; n++)
              blade(
                node,
                k + j * 1.4 + (n * 2 * Math.PI) / 3,
                0.08 + 0.1 * random(),
                0.025 + 0.14 * random(),
                0.012 + 0.009 * random(),
                new Color(0x65833b).multiplyScalar(0.6 + random() * 0.7),
              );
          }
        }
      }
    }
  }
  const foliage = leaves.build();
  foliage.setAttribute("color", new Float32BufferAttribute(colours, 3));
  for (const part of [new Mesh(foliage, green), new Mesh(stems.build(), m.bark)]) {
    part.name = part.geometry === foliage ? "MP1-ramp-leaves" : "MP1-oleander-stems";
    part.castShadow = part.receiveShadow = true;
    group.add(part);
  }
}
