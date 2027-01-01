import * as T from "three";
import passage from "../../../../data/south_pool_passage.json";
import fronts from "../../../../data/south_pool_fronts.json";
import { MeshBuilder, type V3 } from "../../util/mesh";
import { headAt, type Opening } from "./frontKit";

const { arch, length, halfWidth, arcadeFinish } = passage;
const bay = length / 3;
type Profile = [offset: number, depth: number, shade: number][];

// Estimated plaster returns, in the same frame as arcadeReturns. A section
// follows each existing opening. The light falloff is confined to the recess.
export function arcadePlaster(
  datum: number, floor: (s: number) => number,
  lawn: T.Matrix4, lane: T.Matrix4, balcony: T.Matrix4,
) {
  const plaster = new MeshBuilder();
  plaster.addAttr("color", 3);
  function sweep(count: number, profile: Profile, point: (i: number, r: number, d: number) => V3) {
    for (let i = 0; i < count; i++) {
      for (let j = 1; j < profile.length; j++) {
        const [a, b] = profile[j - 1];
        const [c, d, light] = profile[j];
        plaster.quad(point(i, a, b), point(i + 1, a, b), point(i + 1, c, d), point(i, c, d),
          0, 0, { color: [light, light, light] });
      }
    }
  }

  // IMG_2639, 2983, 2979. Extend only the covered faces. The centre
  // third stays open and both runs keep the original flat 2.62 m ceiling.
  const span = halfWidth - arch.pier;
  const lining: Profile = [
    [0, 0, 1], [0, 0.087, 0.74], [0.012, 0.102, 0.92],
    [0.082, 0.102, 1], [0.099, 0.085, 0.96], [0.099, 0, 0.84],
  ];
  for (const [s, sign] of [[arch.thickness, 1], [bay, -1], [2 * bay + arch.thickness, 1]]) {
    // Same eighteen chords as archWall. Continue each lining onto
    // the jamb and terminate it on the actual incline at each corner.
    sweep(20, lining, (i, r, d) => {
      const angle = (Math.max(1, Math.min(19, i)) - 1) * Math.PI / 18;
      const x = s + sign * d;
      const y = i === 0 || i === 20 ? floor(x) - 0.002 :
        datum + arch.spring + (arch.crown - arch.spring + r) * Math.sin(angle);
      return [x, y, (span + r) * Math.cos(angle)];
    });
  }

  // A small cove closes each wall-to-ceiling junction. No beams or
  // invented vaulting in the two long, uninterrupted plaster soffits.
  for (const [from, to] of [[arch.thickness, bay], [2 * bay + arch.thickness, length - 0.24]]) {
    for (const side of [-1, 1])
      sweep(1, [[0, 0.061, 1], [0.012, 0.059, 0.97], [0.019, 0.029, 0.87],
        [0.036, 0.013, 0.81], [0.065, 0.008, 0.89], [0.065, 0, 0.97]],
      (i, r, d) => [i ? to : from, datum + 2.62 - d, side * (halfWidth - r)]);
  }

  // Repeat the kit panel's chord spacing on each face, including the
  // wide grille head in 2978 and the private lane's last arch in 2982.
  const front = fronts.walls.find(w => w.id === "west-arcade")!;
  const gate = front.openings.find(o => o.kind === "open")! as Opening;
  const face = front.bays![0].out;
  const [left, right] = gate.s;
  const chords = Math.ceil((right - left) / 0.09);
  // Terminate at the two chord joints above the open leaves. The lower
  // quadrants already contain the existing spring blocks and top rails.
  const skip = 4;
  const edge = chords - 2 * skip;
  sweep(edge, [[0, face, 1], [0, face + 0.054, 0.74], [0.014, face + 0.068, 0.94],
    [0.092, face + 0.068, 1], [0.11, face + 0.05, 0.96], [0.11, face, 0.85]],
    (i, r, d) => {
      const t = (i + skip) / chords;
      const x = left + t * (right - left);
      const depth = i === 0 || i === edge ? face : d;
      return new T.Vector3(x + (2 * t - 1) * r, headAt(gate, x) + r * Math.sqrt(4 * t * (1 - t)),
        depth).applyMatrix4(lawn).toArray();
    });

  // A secondary lining set against the blind back wall, clear of the
  // existing arch, its hood and the lantern bracket on the front face.
  const count = 20;
  sweep(count + 2, [[0.035, 0, 1], [0.035, 0.21, 0.81], [0.052, 0.234, 0.97],
    [0.113, 0.234, 0.94], [0.127, 0.21, 0.85], [0.127, 0, 0.71]], (i, inset, d) => {
    const angle = Math.PI * (Math.max(1, Math.min(count + 1, i)) - 1) / count;
    const x = 1.9 + (0.86 - inset) * Math.cos(angle);
    const y = 1.76 + (0.82 - inset) * Math.sin(angle);
    const p = new T.Vector3(x, y, d).applyMatrix4(lane);
    if (i === 0 || i === count + 2) p.y = floor(p.x) - 0.002;
    return p.toArray();
  });

  // IMG_2640. A narrow drip and recessed bed moulding on the balcony
  // over 63. Return both ends to the wall instead of an open strip.
  const corners = [[1.29, 0.006], [1.29, 0.52], [3.98, 0.52], [3.98, 0.006]];
  sweep(3, [[0.025, 0, 1], [0.025, 0.025, 0.96], [0.06, 0.025, 0.82],
    [0.094, 0.058, 0.92], [0.105, 0.058, 0.79], [0.105, 0, 0.77]], (i, r, d) => {
    const [x, z] = corners[i];
    return new T.Vector3(x + (i < 2 ? r : -r), 2.58 - d, z > 0.1 ? z - r : z)
      .applyMatrix4(balcony).toArray();
  });

  // Both small side reveals have clay sills. Round the leading arris
  // into the existing jamb and arched top, without changing the backing.
  for (const { station, side, sill } of arcadeFinish.reveals) {
    const foot = floor(station) + sill;
    sweep(14, [[0, 0.09, 1], [0.007, 0.1, 0.85], [0.032, 0.1, 1], [0.042, 0.09, 0.93]],
      (i, r, d) => {
        const a = (Math.min(13, Math.max(1, i)) - 1) * Math.PI / 12;
        return [station + (0.19 + r) * Math.cos(a),
          i === 0 || i === 14 ? foot : foot + 0.65 + (0.137 + r) * Math.sin(a),
          side * (halfWidth - d)];
      });
  }
  return plaster.build().deleteAttribute("aSeed");
}
