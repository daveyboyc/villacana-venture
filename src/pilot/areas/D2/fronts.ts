import plan from "../../../../data/streets/dali.json";
import type { MeshBuilder } from "../../util/mesh";
import { moulding } from "../../util/solid";

// IMG_2555, 3082–85. Dress the closed face of each bay. The steps in
// depth follow the shell, including both projecting rooms. Keep the
// reviewed lower shutters visible below the connecting coping courses.
export function finishFronts(
  lime: MeshBuilder,
  metal: MeshBuilder,
  clay: MeshBuilder,
  ground: (x: number, z: number) => number,
) {
  // Segmental heads in two courses, with a projecting drip and short
  // imposts. All heights are absolute, tied to the existing joinery.
  function hood(x: number, z: number, y: number, w: number, rise: number) {
    for (const [base, depth, projection] of [
      [0, 0.085, 0.118],
      [0.085, 0.036, 0.155],
    ]) {
      const sections: Parameters<typeof moulding>[1] = [];
      for (let i = 0; i <= 16; i++) {
        const t = i / 8 - 1,
          u = x + t * w,
          h = y + base + rise * (1 - t * t);
        sections.push([
          [u, h, z - 0.05],
          [u, h + depth, z - 0.05],
          [u, h + depth, z + projection],
          [u, h, z + projection],
        ]);
      }
      moulding(lime, sections);
    }
    for (const u of [x - w, x + w])
      lime.box(u - 0.06, y - 0.07, z - 0.055, u + 0.06, y + 0.048, z + 0.15);
  }

  // Existing upper openings at 3.55–4.75. The three additional kit
  // windows already have their own arch. Leave those heads unobstructed.
  for (const [x, z] of [
    [7.62, -15.08],
    [16.4, -15.19],
    [25.45, -15.17],
    [29.16, -15.16],
    [38.47, -15.31],
  ]) {
    hood(x, z, 4.78, 0.586, 0.16);
    lime.box(x - 0.55, 3.445, z - 0.045, x + 0.55, 3.52, z + 0.136);
    clay.box(x - 0.57, 3.52, z - 0.04, x + 0.57, 3.554, z + 0.164);
  }
  // Exposed returns between the kit screens, doors and shutter bays.
  // Split the run at each actual recess rather than bridging the void.
  for (const [a, b, z, h] of [
    [5.26, 5.45, -15.48, 1.74],
    [5.45, 5.98, -15.08, 1.74],
    [6.88, 8.41, -15.08, 1.49],
    [9.53, 9.89, -15.08, 1.76],
    [10.8, 12.93, -14.3, 1.52],
    [13.85, 13.98, -14.3, 1.75],
    [13.98, 14.27, -15.2, 1.75],
    [15.41, 17.48, -15.19, 1.62],
    [18.62, 19.46, -15.19, 1.84],
    [19.94, 21.22, -15.18, 1.68],
    [24.08, 26.57, -15.17, 1.6],
    [28.22, 30, -15.16, 1.84],
    [31.88, 32.17, -15.15, 1.79],
    [32.17, 32.33, -14.26, 1.79],
    [33.18, 35.11, -14.26, 1.53],
    [35.97, 36.1, -14.25, 1.83],
    [36.1, 37, -15.27, 1.74],
    [37.605, 39.16, -15.31, 1.82],
    [40.28, 40.89, -15.36, 1.75],
  ]) {
    const y = ground((a + b) / 2, z) + h;
    lime.box(a, y - 0.106, z - 0.06, b, y - 0.025, z + 0.094);
    lime.box(a, y - 0.025, z - 0.06, b, y + 0.032, z + 0.143);
    // Window bays retain the original sill and all their shutter leaves.
    if (h < 1.65) continue;
    lime.box(a, 0.75, z - 0.05, b, y - 0.106, z + 0.063);
    lime.box(a, 0.72, z + 0.063, b, y - h + 0.16, z + 0.106);
  }

  // Private leaves stay shut. Set off the wider entrances with curved
  // lintels and finish the jambs down into their tile thresholds.
  for (const { x, z, width } of plan.pieces.filter((p) => p.kind === "door")) {
    const h = ground(x, z);
    if (x === 14.84 || x === 27.14 || x === 39.72)
      hood(x, z, h + 2.36, 0.59, 0.155);
    for (const side of [-1, 1]) {
      const u = x + side * (width! / 2 + 0.081);
      lime.box(u - 0.074, h - 0.18, z - 0.05, u + 0.074, h + 2.25, z + 0.158);
      lime.box(u - 0.094, h + 2.16, z - 0.06, u + 0.094, h + 2.25, z + 0.215);
      lime.box(u - 0.09, h - 0.15, z - 0.04, u + 0.09, h + 0.21, z + 0.17);
    }
    // Pair of hinge straps on the outside stile, clear of the knob.
    for (const y of [h + 0.37, h + 1.9]) {
      const u = x - width! / 2 + 0.04;
      metal.box(u, y, z + 0.11, u + 0.171, y + 0.029, z + 0.156);
    }
  }
}
