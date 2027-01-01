import { Color, Vector3 } from "three";
import { terraceEdge } from "../../../raised-terraces";
import type { Planting } from "../../kit/planting";
import { frameFrom, toWorld, type P2 } from "../../util/geom";
import type { MeshBuilder } from "../../util/mesh";
import { mulberry32 } from "../../util/rng";
import { rod } from "../W1/forms";
import { lathe } from "./forms";
import { floor, inward, moved, notch, patio, plantedRuns, planter, westBed } from "./plan";

// Inferred low planting on the patio side only. 3169 and 3170 show a
// clipped silhouette. 2207 supports occasional red colour, not a border
// of flowers. Use the existing soil faces and leave the hedge untouched.
export function plantReturns(
  leaves: Planting, pieces: MeshBuilder, clay: number, iron: number,
  positions: number[], colours: number[], flower: (p: Vector3, a: number) => void,
) {
  const rng = mulberry32(2207);
  // A crown of tapered, arching leaves. An upright heart with lower
  // outer blades gives a different profile from the rounded kit cover.
  function crown(root: Vector3, height: number, spread: number, count: number) {
    for (let j = 0; j < count; j++) {
      const turn = j * 2.4 + rng() * .42;
      const tier = j / count;
      const h = height * (1 - .48 * tier) * (.82 + rng() * .18);
      const length = spread * (.22 + tier * .77);
      const colour = new Color([0x71883a, 0x557636, 0x416636, 0x66884a][j % 4]);
      const reach = new Vector3(Math.cos(turn), 0, Math.sin(turn));
      const across = new Vector3(-reach.z, 0, reach.x);
      const width = (.013 + .012 * rng()) * (height > .4 ? 1.4 : 1);
      function blade(u: number, side: number) {
        const p = root.clone().addScaledVector(reach, length * u * (.3 + .7 * u));
        p.y += h * u * (1 + 1.45 * tier * (1 - u));
        return p.addScaledVector(across, side * width * (1 - u) * (.65 + 2.3 * u));
      }
      const emit = (u: number, side: number) => {
        const p = blade(u, side), light = .55 + .58 * u;
        positions.push(p.x, p.y, p.z);
        colours.push(colour.r * light, colour.g * light, colour.b * light);
      };
      for (let k = 0; k < 3; k++) {
        const u = k / 3, v = (k + 1) / 3;
        emit(u, -1); emit(u, 1); emit(v, -1);
        if (k < 2) { emit(v, -1); emit(u, 1); emit(v, 1); }
      }
    }
  }

  // One taller jar tucked into the gallery cheek, on the stone inside
  // its existing exclusion strip. Positions of all pots are inferred.
  const cheek = terraceEdge(patio, notch.edge + 4);
  const jar = toWorld(frameFrom(cheek.a, cheek.u), .34, -.25);
  pieces.seed = clay;
  lathe(pieces, jar, floor, [
    [.09, 0], [.097, .016], [.09, .038], [.138, .14], [.166, .27],
    [.164, .321], [.135, .392], [.122, .408], [.127, .42],
    [.144, .425], [.145, .447], [.135, .459], [.112, .456], [.106, .415],
  ], 20);
  pieces.seed = iron;
  lathe(pieces, jar, floor + .426, [[.11, 0], [0, 0]], 20);
  const root = new Vector3(jar[0], floor + .424, jar[1]);
  crown(root, .72, .215, 34);

  // Irregular pockets just behind the bed edges. Cross the seam into the
  // short continuation only where the registered soil extends beyond it.
  function fringe(line: P2[], spacing: number, size: number, flowers: number[]) {
    let d = .17, index = 0;
    for (let j = 1; j < line.length; j++) {
      const [x, z] = line[j - 1], dx = line[j][0] - x, dz = line[j][1] - z;
      const len = Math.hypot(dx, dz);
      for (; d < len; d += spacing * (.8 + .4 * rng())) {
        const p = new Vector3(x + dx * d / len, floor + .009, z + dz * d / len);
        const scale = size * (.71 + .3 * rng());
        crown(p, .25 * scale, .16 * scale, 12);
        if (index % 2 === 0) {
          const mound = p.clone().add(new Vector3(0, .065, 0));
          leaves.cover(mound, new Vector3(.155, .087, .145).multiplyScalar(scale));
        }
        if (flowers.includes(index)) {
          pieces.seed = 7;
          for (const sign of [-1, 1]) {
            const tip = p.clone().add(new Vector3(.041 * sign, .24 + rng() * .08, -.03 * sign));
            rod(pieces, p, tip, .004, .002, 4);
            flower(tip, rng() * 6);
          }
        }
        index++;
      }
      d -= len;
    }
  }
  const [long, short] = plantedRuns(patio);
  const inset = inward(patio);
  fringe(moved(long.slice(5), inset * .95), .31, 1, [4, 13]);
  fringe(moved([...short, westBed.outline[1]], inset * .96), .29, 1.08, [5]);
  fringe(moved(planter.outline.slice(31, 35), inward(planter) * .11), .24, .68, []);
}
