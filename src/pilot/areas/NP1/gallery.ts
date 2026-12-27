import { frameFrom, toWorld, type P2 } from "../../util/geom";
import type { MeshBuilder, V3 } from "../../util/mesh";
import { wallPanel } from "../../util/solid";
import { arch, bar, louvres } from "./forms";
import { floor, gallery } from "./plan";

/**
 * IMG_3167, immediately west of the paired windows. Registry edges give the width
 * of the fascia. Balcony level, upper recess, pitch and reveals are estimates.
 */
export function buildGallery(white: MeshBuilder, wood: MeshBuilder, pieces: MeshBuilder, clay: number) {
  const { frame: f, width: w, depth } = gallery;
  // The full part 1 depth is the plinth, not the balcony recess. The three
  // doors align closely with the front posts in IMG_3167. A shallow recess
  // keeps all three visible from the western stair.
  const deck = floor + 2.72, back = 0.27;
  const roof = (c: number) => 6.09 + 0.56 * c;
  const rect = (l: number, r: number, a: number, b: number): P2[] => [[l, a], [r, a], [r, b], [l, b]];
  const point = (s: number, c: number, y: number): V3 => {
    const [x, z] = toWorld(f, s, c);
    return [x, y, z];
  };

  // Closed paired shutters sit in real reveals. The hedge obscures their lower sills.
  function storey(count: number, face: number, base: number, top: number, sill: number, h: number) {
    const width = 0.91, rise = 0.14;
    const centres = Array.from({ length: count }, (_, i) => w * (i + 0.5) / count);
    const holes = centres.map((at) => arch(at, sill, width, h, rise));
    wallPanel(white, f, face, face + 0.26, rect(0, w, base, top), holes);
    for (const at of centres) {
      wallPanel(wood, f, face + 0.14, face + 0.19, arch(at, sill, width, h, rise, 0.01));
      for (const [l, r] of [[at - width / 2, at - 0.005], [at + 0.005, at + width / 2]])
        louvres(wood, f, l, r, sill + 0.01, sill + h - rise, face + 0.10, sill + h * 0.52);
    }
  }
  storey(2, 0, -0.02, deck - 0.18, floor, 2.14);
  storey(3, back, deck - 0.02, roof(back) - 0.035, deck + 0.035, 2.60);

  // The projecting plaster fascia has a shaded soffit and a small lip under the rail.
  wallPanel(white, f, -0.22, depth + 0.12, rect(-0.025, w + 0.025, deck - 0.21, deck));
  wallPanel(white, f, -0.265, -0.205, rect(-0.06, w + 0.06, deck - 0.11, deck - 0.035));
  const cross = frameFrom(toWorld(f, w, 0), [f.cx, f.cz]);
  for (const offset of [0, w - 0.105]) {
    // Close the cut through the generated mass at both ends of the recessed gallery.
    wallPanel(white, cross, offset, offset + 0.105,
      [[0.02, deck], [back + 0.02, deck], [back + 0.02, roof(back)], [0.02, roof(0.02)]]);
  }
  // Return behind the east cheek to the adjoining patio bay (part 1 edge 2).
  // End below the roof plane so the existing gable keeps its own silhouette.
  wallPanel(white, cross, -0.08, 0.06, rect(back, 1.05, deck - 0.02, roof(back) - 0.055));
  for (const s of [0.11, w / 2, w - 0.11])
    wallPanel(wood, cross, s - 0.035, s + 0.035, [[-0.2, deck - 0.21], [0, deck - 0.77], [0, deck - 0.21]]);

  // Dark continuous handrail, two returns and four taller canopy posts.
  const front = -0.105;
  for (const y of [deck + 0.09, deck + 1.01]) {
    wallPanel(wood, f, front - 0.038, front + 0.038, rect(0.055, w - 0.055, y, y + 0.055));
    for (const s of [0.09, w - 0.09]) bar(wood, f, s - 0.032, s + 0.032, front, 0.06, y, y + 0.055);
  }
  for (let i = 0; i <= 24; i++) {
    const s = 0.09 + (w - 0.18) * i / 24, post = i % 8 === 0, r = post ? 0.043 : 0.022;
    bar(wood, f, s - r, s + r, front - r, front + r, post ? deck : deck + 0.13, post ? roof(front) - 0.12 : deck + 1.02);
  }

  // Sloping solid soffit, fascia, and timber carried on the four posts.
  const lip = -0.34;
  const plank = (a: number, b: number, l: number, r: number, thick: number, y: number) =>
    wallPanel(wood, cross, l, r, [[a, roof(a) + y - thick], [b, roof(b) + y - thick], [b, roof(b) + y], [a, roof(a) + y]]);
  plank(lip, back + 0.035, -0.09, w + 0.09, 0.085, 0);
  plank(front - 0.065, front + 0.065, 0.015, w - 0.015, 0.12, -0.08);
  wallPanel(white, f, lip - 0.025, lip + 0.02, rect(-0.1, w + 0.1, roof(lip) - 0.09, roof(lip) + 0.01));

  // The visible mouths are hollow. Overlapping courses narrow towards the wall.
  const saved = pieces.seed;
  pieces.seed = clay;
  const columns = 16, courses = 2, step = (back - lip) / courses;
  for (let i = 0; i < columns; i++) {
    const centre = (w + 0.18) * (i + 0.5) / columns - 0.09;
    for (let j = 0; j < courses; j++) {
      const end = (rear: boolean, k: number, inset: number) => {
        const angle = Math.PI * k / 8, r = (rear ? 0.088 : 0.111) - inset;
        const c = lip + j * step + (rear ? step + 0.012 : -0.053);
        return point(centre - r * Math.cos(angle), c, roof(c) + 0.003 + r * Math.sin(angle));
      };
      for (let k = 0; k < 8; k++) {
        pieces.quad(end(false, k, 0), end(true, k, 0), end(true, k + 1, 0), end(false, k + 1, 0));
        pieces.quad(end(false, k, 0), end(false, k + 1, 0), end(false, k + 1, 0.016), end(false, k, 0.016));
        if (j === 0)
          pieces.quad(end(false, k, 0.016), end(false, k + 1, 0.016), end(true, k + 1, 0.016), end(true, k, 0.016));
      }
    }
  }
  pieces.seed = saved;
}
