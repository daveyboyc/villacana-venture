import { Vector3 } from "three";
import plan from "../../../../data/middle_pool_garden.json";
import gate from "../../../../data/middle_pool_south_gate.json";
import type { Mats } from "../../scene/materials";
import { frameFrom, toWorld, type Frame } from "../../util/geom";
import type { MeshBuilder, V3 } from "../../util/mesh";
import { rod } from "../W1/forms";
import { fronts as houses } from "../MP1/frontPlan";
import { fronts, gateAxis } from "./plan";

type Batch = (material: keyof Mats) => MeshBuilder;

export function gardenFronts() {
  return houses
    .filter(({ id }) => /^middle-pool-(south|east)-/.test(id))
    .map((house) => {
      const { from, to } = house;
      const frame = frameFrom(from, [to[0] - from[0], to[1] - from[1]]);
      const side = house.id.startsWith("middle-pool-east-") ? 1 : -1;
      return { house, frame, side };
    });
}

// Only dress existing recesses. Follow the segmental head and 170 mm
// reveal of photographedFront. The finish of the return bays is inferred
// from IMG_2193/2195 and the upper-floor view, including the hardware.
function arch(
  b: MeshBuilder,
  frame: Frame,
  side: number,
  u: number,
  top: number,
  width: number,
) {
  const rise = Math.min(0.24, width * 0.16);
  const point = (i: number, trim: number, depth: number): V3 => {
    const t = side * (i / 7 - 1);
    const [x, z] = toWorld(frame, u + t * (width / 2 + trim), side * depth);
    return [x, top + trim - rise * t * t, z];
  };
  for (let i = 0; i < 14; i++) {
    const j = i + 1;
    b.quad(
      point(i, 0, 0.055),
      point(j, 0, 0.055),
      point(j, 0.095, 0.055),
      point(i, 0.095, 0.055),
    );
    b.quad(
      point(i, 0.095, 0.055),
      point(j, 0.095, 0.055),
      point(j, 0.095, -0.01),
      point(i, 0.095, -0.01),
    );
    b.quad(
      point(i, 0, -0.01),
      point(j, 0, -0.01),
      point(j, 0, 0.055),
      point(i, 0, 0.055),
    );
  }
}

export function returnDetails(batch: Batch) {
  const plaster = batch("painted"),
    iron = batch("ironBlack");
  for (const { house, frame, side } of gardenFronts()) {
    for (const { u, width, top, y } of house.openings) {
      if (y > 0.3) continue;
      const w = width / 2;
      const spring = top - Math.min(0.24, width * 0.16);
      arch(plaster, frame, side, u, top, width);
      for (const sign of [-1, 1]) {
        const block = (
          b: MeshBuilder,
          along: number,
          out: number,
          span: number,
          depth: number,
          low: number,
          high: number,
        ) => {
          const [x, z] = toWorld(frame, u + sign * along, side * out);
          b.obox(x, z, frame.ax, frame.az, span, depth, low, high);
        };
        block(plaster, w + 0.0475, 0.022, 0.095, 0.066, y, spring + 0.095);
        block(
          plaster,
          w + 0.056,
          0.035,
          0.112,
          0.082,
          spring - 0.055,
          spring + 0.016,
        );
        // The straps sit on the outer stiles, inside the shutter reveal.
        for (const h of [y + 0.095, spring - 0.125]) {
          block(iron, w - 0.087, -0.107, 0.135, 0.016, h, h + 0.032);
          block(iron, w - 0.03, -0.097, 0.024, 0.028, h - 0.024, h + 0.055);
        }
      }
    }
  }

  // Short plaster returns and restraints on the existing lane grilles.
  for (const { frame, mid, width, bottom, height, projection } of fronts) {
    for (const sign of [-1, 1]) {
      const s = mid + (sign * width) / 2;
      const [x, z] = toWorld(frame, s + sign * 0.043, -0.026);
      plaster.obox(
        x,
        z,
        frame.ax,
        frame.az,
        0.086,
        0.07,
        bottom,
        bottom + height,
      );
      for (const h of [bottom + 0.48, bottom + height - 0.1]) {
        const [u, v] = toWorld(frame, s, -0.076);
        iron.obox(u, v, frame.ax, frame.az, 0.068, 0.04, h - 0.044, h + 0.044);
        const [a, c] = toWorld(frame, s, -projection);
        iron.obox(a, c, frame.ax, frame.az, 0.039, 0.039, h - 0.03, h + 0.03);
      }
    }
  }

  // IMG_2334. Hinge knuckles on the folded leaves and a pull in the
  // face of the red inspection hatch. Keep its foot and the grate intact.
  for (const sign of [-1, 1]) {
    const [x, z] = toWorld(gateAxis, -0.035, (sign * gate.opening) / 2);
    for (const y of [0.26, 1.05, gate.height - 0.28])
      rod(
        iron,
        new Vector3(x, y, z),
        new Vector3(x, y + 0.116, z),
        0.029,
        0.029,
        8,
      );
  }
  const [a, c] = toWorld(gateAxis, gate.cover.along, gate.cover.across);
  iron.obox(a, c, gateAxis.ax, gateAxis.az, 0.022, 0.104, 0.029, 0.031);

  // IMG_2679. Vertical fluting follows the existing cream diffuser,
  // inside its outer band radius. The reviewed foot never moves.
  const [x, z] = plan.light;
  for (let i = 0; i < 24; i++) {
    const t = (Math.PI * i) / 12,
      dx = Math.sin(t),
      dz = Math.cos(t);
    batch("coping").obox(
      x + dx * 0.084,
      z + dz * 0.084,
      dx,
      dz,
      0.011,
      0.01,
      0.381,
      0.589,
    );
  }
}
