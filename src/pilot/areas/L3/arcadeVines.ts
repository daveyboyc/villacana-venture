import * as T from "three";
import passage from "../../../../data/south_pool_passage.json";
import { MeshBuilder } from "../../util/mesh";
import { mulberry32 } from "../../util/rng";
import { rod, xyz } from "../W1/forms";

const V = T.Vector3;

// The thick, bent scaffolds in 2640 / 2980 carry clusters at their tips.
// Keep the older trained stems. These forks start on them rather than
// scattering blossom over the white wall or across the private openings.
export function arcadeVines(floor: (s: number) => number, datum: number, lane: T.Matrix4) {
  const wood = new MeshBuilder(), tips = new MeshBuilder();
  tips.addAttr("color", 3);
  const random = mulberry32(22952640);
  const green = [0x305126, 0x4e682b, 0x426027, 0x718139, 0x29451e];
  const bloom = [0xab1e61, 0xe73586, 0xf173aa, 0xc52a77];
  function spray(root: T.Vector3, size: number, flowering: boolean) {
    const turn = random() * 6.28;
    for (let i = 0; i < (flowering ? 9 : 7); i++) {
      const a = turn + i * 2.4;
      const petal = flowering && i > 4;
      const r = size * (0.58 + 0.45 * random()) * (petal ? 0.57 : 1);
      const palette = petal ? bloom : green;
      const color = new T.Color(palette[Math.floor(random() * palette.length)]).toArray();
      const out = new V(Math.cos(a), petal ? 1.2 : random() - 0.55, Math.sin(a)).multiplyScalar(r);
      const wing = new V(-out.z, 0, out.x).multiplyScalar(petal ? 0.48 : 0.31);
      const mid = root.clone().addScaledVector(out, 0.52);
      mid.y += r * 0.24;
      tips.quad(xyz(root), xyz(mid.clone().sub(wing)), xyz(root.clone().add(out)),
        xyz(mid.add(wing)), 0, 0, { color });
    }
  }
  function fork(points: T.Vector3[], radius: number, colour: number) {
    for (let i = 1; i < points.length; i++) {
      const p = points[i - 1], q = points[i];
      const step = radius / points.length;
      rod(wood, p, q, radius - (i - 1) * step, radius - i * step, 6);
      if (i === 1) continue;
      for (let j = 0; j < 4; j++) {
        const start = p.clone().lerp(q, (j + 0.4) / 4);
        const end = start.clone().add(new V(0.19 * random() - 0.095,
          0.31 * random() - 0.075, 0.22 * random() - 0.11));
        rod(wood, start, end, 0.007, 0.002, 4);
        spray(start.clone().lerp(end, 0.6), 0.109, false);
        spray(end, 0.118, random() < colour);
      }
    }
  }

  for (const dir of [-1, 1]) {
    const x = dir > 0 ? passage.length / 3 + passage.arch.thickness : 2 * passage.length / 3;
    const at = (y: number, q: number, out: number) => new V(x + dir * out, datum + y, q);
    const blossom = dir < 0 ? 0.83 : 0.26;
    fork([at(1.43, -0.91, 0.155), at(1.66, -0.985, 0.21), at(2.02, -1.06, 0.17),
      at(2.32, -1.21, 0.16), at(2.57, -1.13, 0.15), at(2.85, -1.38, 0.24),
      at(3.13, -1.32, 0.31)], 0.032, blossom);
    fork([at(2.23, -0.8, 0.12), at(2.44, -0.78, 0.18), at(2.74, -0.55, 0.2),
      at(2.86, -0.61, 0.16), at(3.06, -0.33, 0.12), at(3.04, 0.06, 0.15),
      at(3.14, 0.37, 0.17)], 0.033, blossom);
    fork([at(2.56, -0.14, 0.1), at(2.73, 0.07, 0.175), at(2.77, 0.39, 0.16),
      at(2.96, 0.67, 0.19), at(2.9, 0.93, 0.17), at(3.04, 1.04, 0.2)], 0.022, blossom);
    fork([at(2.48, -0.52, 0.1), at(2.69, -0.7, 0.19),
      at(2.79, -0.96, 0.22), at(3.03, -0.95, 0.29)], 0.021, blossom);

    // Dalí. The outside canes turn back in above the lamp heads.
    const side = dir;
    const stem = (h: number) => new V(-0.13, floor(-0.13) + h, side * (1.09 - 0.08 * (h + 0.17) / 2.62));
    const tip = (y: number, q: number, s: number) => new V(s, floor(-0.13) + y, side * q);
    fork([stem(2.03), tip(2.18, 1.025, -0.1),
      tip(2.47, 0.94, -0.14), tip(2.66, 0.87, -0.17), tip(2.87, 0.98, -0.18),
      tip(2.98, 0.72, -0.13)], 0.022, 0.19);
    fork([stem(2.45), tip(2.58, 0.75, -0.16), tip(2.74, 0.52, -0.2),
      tip(2.91, 0.37, -0.18), tip(2.88, 0.06, -0.14)], 0.019, 0.17);
  }
  // Local left fork over the remote arch in 2982. Leave the backing closed.
  const at = (x: number, y: number, d: number) => new V(x, y, d).applyMatrix4(lane);
  // Seat the shoots on the outer skin of the existing trained stem
  // midway along segments 6 and 11, and clear the timber before turning upwards.
  fork([at(0.79345, 2.5902, 0.63), at(0.79345, 2.5902, 0.75), at(0.63, 2.98, 0.78),
    at(0.55, 3.32, 0.72),
    at(0.78, 3.7, 0.6), at(0.63, 3.99, 0.55), at(0.94, 4.18, 0.54)], 0.022, 0.63);
  fork([at(2.3309, 3.082, 0.63), at(2.3309, 3.082, 0.75), at(2.68, 3.28, 0.76),
    at(3.08, 3.48, 0.69), at(3.24, 3.86, 0.64), at(3.15, 4.08, 0.62),
    at(3.39, 4.47, 0.64)], 0.021, 0.81);
  return { wood: wood.build().deleteAttribute("aSeed"), tips: tips.build().deleteAttribute("aSeed") };
}
