import { Color, Vector3 } from "three";
import { toWorld } from "../../util/geom";
import type { MeshBuilder, V3 } from "../../util/mesh";
import { mulberry32 } from "../../util/rng";
import { rod } from "../W1/forms";
import { alley, beds, level, walls } from "./plan";

type Put = (p: Vector3, tilt: number, yaw: number, roll: number, size: number, colour: Color) => void;

/** Reuse the alley blade, leaf and flower batches. The pale outer blades
 * turn over the lips in IMG_3164. The inner blades stand nearly upright. */
export function layerBeds(bark: MeshBuilder, blade: Put, leaf: Put, flower: Put) {
  const rand = mulberry32(31593165);
  const at = (s: number, c: number, y: number) => {
    const [x, z] = toWorld(alley, s, c);
    return new Vector3(x, y, z);
  };
  for (const { s: [a,b], west, plant, high, deep } of beds) {
    const dirt = level(b) + high - 0.05;
    const dir = west ? -1 : 1;
    const centre = walls(a)[west ? 1 : 0] + dir * deep * 0.5;
    const yaw = Math.atan2(dir * alley.cx, dir * alley.cz);
    if (plant === "jade") {
      // Short fleshy pairs spread along the top of the small gate bed.
      const root = at((a+b)/2, centre, dirt - 0.025);
      for (let i = 0; i < 8; i++) {
        const end = at(a + 0.1 + rand() * 0.3, centre - rand() * 0.13, dirt + 0.12 + rand() * 0.14);
        rod(bark, root, end, 0.012, 0.005, 5);
        for (let j = 0; j < 7; j++) for (const k of [-1, 1]) {
          const p = root.clone().lerp(end, 0.32 + j * 0.11);
          leaf(p, k * (0.8 + rand() * 0.7), j * 1.6, 0.1, 0.068 + 0.03 * rand(),
            new Color(0.16, 0.24, 0.06).multiplyScalar(0.48 + 0.65 * rand()));
        }
      }
      continue;
    }
    const count = plant === "vine" ? 2 : Math.floor((b - a) / 0.22);
    for (let i = 0; i < count; i++) {
      const s = a + (b - a) * (i + 0.5) / count;
      const root = at(s, centre + dir * (0.015 + rand() * 0.04), dirt - 0.012);
      for (let j = 0; j < 13; j++) {
        const outer = j < 8;
        const bend = outer ? 0.32 + 0.59 * rand() : rand() * 0.45 - 0.26;
        const size = (plant === "vine" ? 0.28 : 0.37) * (0.66 + rand() * 0.51);
        const colour = new Color(0.19, 0.32, 0.045).multiplyScalar(0.42 + rand() * 0.93);
        blade(root, bend, yaw + (rand() - 0.5) * 2.85, (rand() - 0.5) * 0.24, size, colour);
      }
    }
  }

  // IMG_3159 and 3165. Graft side shoots to the two existing forks above
  // the landing. Keep the hanging stems beside the cage, clear of the door.
  const sprays: V3[][] = [
    [[-2.36,2.52,2.35], [-2.13,2.34,2.54], [-2.04,2.26,2.18], [-2.08,2.29,1.63]],
    [[-2.28,2.56,2.8], [-1.79,2.34,3.22], [-1.37,2.28,3.39], [-0.91,2.22,3.23]],
    [[-2.28,2.56,2.8], [-2.73,2.42,3.03], [-3.01,2.47,3.34], [-3.34,2.54,3.26]],
    [[-1.7,2.42,2.85], [-1.06,2.18,2.95], [-0.54,1.87,2.78], [-0.34,1.39,2.66], [-0.38,1.06,2.51]],
    [[-2.28,2.56,2.8], [-2.08,2.38,3.33], [-2.29,2.21,3.75], [-1.99,2.01,3.99]],
  ];
  for (const path of sprays) {
    let from = at(...path[0]);
    for (const [s,c,y] of path.slice(1)) {
      const to = at(s,c,y);
      rod(bark, from, to, 0.012, 0.007, 5);
      for (let k = 0; k < 6; k++) {
        const p = from.clone().lerp(to, (k + 0.5) / 6);
        const tip = p.clone().add(new Vector3((rand()-0.5)*0.29, (rand()-0.58)*0.39, (rand()-0.5)*0.24));
        rod(bark, p, tip, 0.004, 0.001, 4);
        for (let j = 0; j < 12; j++) {
          const base = p.clone().lerp(tip, rand());
          const bloom = y > 2.8 && rand() < 0.115;
          const tint = bloom ? new Color(0.69, 0.045, 0.32) : new Color(0.075, 0.177, 0.035);
          (bloom ? flower : leaf)(base, 0.6 + rand()*2.2, rand()*6.28, rand()*2-1,
            bloom ? 0.056 : 0.064 + rand()*0.045, tint.multiplyScalar(0.6 + rand()*0.86));
        }
      }
      from = to;
    }
  }
}
