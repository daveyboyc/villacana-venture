import { Matrix4, Mesh, Vector3 } from "three";
import plan from "../../../../data/middle_pool_garden.json";
import gate from "../../../../data/middle_pool_south_gate.json";
import { FrontKit, hood, lantern } from "../../kit/frontKit";
import type { Mats } from "../../scene/materials";
import {
  frameFrom,
  toLocal,
  toWorld,
  type Frame,
  type P2,
} from "../../util/geom";
import type { MeshBuilder, V3 } from "../../util/mesh";
import { rod } from "../W1/forms";
import { balconyCut, fronts as houses } from "../MP1/frontPlan";
import { at, fronts, gateAxis } from "./plan";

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

// The registry has a kink behind the south balcony. Like photographedFront,
// project u onto the actual face, not the straight garden planning line.
function face(house: (typeof houses)[number], frame: Frame, u: number) {
  if (!house.balcony) return frame;
  const corner = balconyCut[0];
  const [a, b] =
    u < house.balcony.from ? [house.from, corner] : [corner, house.to];
  const f = frameFrom(a, [b[0] - a[0], b[1] - a[1]]);
  const origin = toWorld(f, toLocal(f, ...house.from)[0], 0);
  return { ...f, ox: origin[0], oz: origin[1] };
}

function mount(kit: FrontKit, f: Frame, side: number, [x, z]: P2) {
  kit.on(
    new Matrix4()
      .makeRotationY(Math.atan2(side * f.cx, side * f.cz))
      .setPosition(x, 0, z),
  );
}

// Keep the kit's normals and winding but use MP2's existing materials,
// shadow batches and disposal path for the small fittings.
function bake(kit: FrontKit, batch: Batch) {
  for (const part of kit.meshes("MP2").children) {
    if (!(part instanceof Mesh)) continue;
    const b = batch(
      part.name.endsWith(":iron")
        ? "ironBlack"
        : part.name.endsWith(":lamp")
          ? "coping"
          : "painted",
    );
    const { position: p, normal: n, uv } = part.geometry.attributes;
    for (let i = 0; i < p.count; i++) {
      const k = b.vertex(
        [p.getX(i), p.getY(i), p.getZ(i)],
        [n.getX(i), n.getY(i), n.getZ(i)],
        uv.getX(i),
        uv.getY(i),
      );
      if (i % 3 === 2) b.tri(k - 2, k - 1, k);
    }
    part.geometry.dispose();
  }
}

// IMG_2666, IMG_2671. Narrow cream edging inferred against the registry
// wall on the tiled side only. Leave the pool hedge and the gate untouched.
export const border = (() => {
  const a = at(3.8, -0.761),
    b = at(11.22, -0.683);
  const dx = b[0] - a[0],
    dz = b[1] - a[1];
  return { frame: frameFrom(a, [dx, dz]), length: Math.hypot(dx, dz) };
})();

function laneReturn(batch: Batch, kit: FrontKit) {
  const { frame: f, length: l } = border;
  const strip = (
    key: keyof Mats,
    u: number,
    length: number,
    c: number,
    depth: number,
    high: number,
  ) => {
    const [x, z] = toWorld(f, u, c);
    batch(key).obox(x, z, f.ax, f.az, length, depth, 0, high);
  };
  strip("coping", l / 2, l, 0.146, 0.042, 0.105);
  strip("soilMound", l / 2, l - 0.08, 0.053, 0.146, 0.071);
  for (const u of [0.02, l - 0.02])
    strip("coping", u, 0.04, 0.052, 0.146, 0.105);
  mount(kit, f, 1, toWorld(f, 2.36, -0.022));
  lantern(kit, 0, 2.27, 0, "black");
}

export function returnDetails(batch: Batch) {
  const kit = new FrontKit();
  laneReturn(batch, kit);
  const plaster = batch("painted"),
    iron = batch("ironBlack");
  for (const { house, frame: planFrame, side } of gardenFronts()) {
    // Upper return surrounds and clay drips are inferred from the neighbouring
    // south and east bays. Keep the photographed projecting balcony open.
    if (house.balcony) {
      const { from, to, floor, depth } = house.balcony;
      const f = face(house, planFrame, from);
      for (const u of [from + 0.07, to - 0.07]) {
        const [x, z] = toWorld(f, u, side * (depth - 0.075));
        iron.obox(x, z, f.ax, f.az, 0.128, 0.128, floor - 0.016, floor + 0.12);
        iron.obox(x, z, f.ax, f.az, 0.136, 0.136, floor + 0.095, floor + 0.129);
      }
      for (let i = 0; i <= 8; i++) {
        const [x, z] = toWorld(
          f,
          from + 0.07 + ((to - from - 0.14) * i) / 8,
          (side * depth) / 2,
        );
        batch("timberDark").obox(
          x,
          z,
          f.ax,
          f.az,
          0.082,
          depth + 0.028,
          floor - 0.295,
          floor - 0.19,
        );
      }
    }
    for (const { u, width, top, y, rail, kind } of house.openings) {
      const frame = face(house, planFrame, u);
      // Shallow pointed apron just under the glazed casement in #24.
      // It meets the existing sill. Do not repeat it on the shutter bays.
      if (house.balcony && kind === "window") {
        const relief = (a: number, h: number) => {
          const [x, z] = toWorld(frame, a, side * 0.016);
          return new Vector3(x, h, z);
        };
        for (const sign of [-1, 1]) {
          const elbow = relief(u + sign * 0.32, y - 0.16);
          rod(
            plaster,
            relief(u + sign * 0.32, y - 0.044),
            elbow,
            0.041,
            0.041,
            6,
          );
          rod(plaster, elbow, relief(u, y - 0.45), 0.041, 0.041, 6);
        }
      }
      if (y > 0.3) {
        if (!house.balcony) {
          mount(kit, frame, side, toWorld(frame, u, 0));
          hood(
            kit,
            rail ? [-1.035, 1.035] : [-width / 2 - 0.18, width / 2 + 0.18],
            // On the east return the moulding runs below the rail,
            // above the ground shutters (IMG_2193). Leave the top plain.
            rail ? y - 0.49 : top + 0.03,
            0.195,
            0,
          );
          const [x, z] = toWorld(frame, u, side * (rail ? 0.119 : 0.071));
          batch("terracotta").obox(
            x,
            z,
            frame.ax,
            frame.az,
            width + 0.24,
            rail ? 0.276 : 0.185,
            y - 0.031,
            y + 0.004,
          );
        }
        continue;
      }
      const bay =
        house.bay && u > house.bay.from && u < house.bay.to ? 0.09 : 0;
      const w = width / 2;
      const spring = top - Math.min(0.24, width * 0.16);
      const [ox, oz] = toWorld(frame, 0, side * bay);
      arch(plaster, { ...frame, ox, oz }, side, u, top, width);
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
        block(
          plaster,
          w + 0.0475,
          bay + 0.022,
          0.095,
          0.066,
          y,
          spring + 0.095,
        );
        // The wide blank ends of the south row have a narrow white
        // base course in #24. Stop at the pier on the projecting bay.
        if (side < 0) {
          const length = bay ? 0.335 : house.balcony && u > 9 ? 0.266 : 0.73;
          block(
            plaster,
            w + 0.12 + length / 2,
            bay + 0.008,
            length,
            0.042,
            0,
            0.225,
          );
          block(
            plaster,
            w + 0.12 + length / 2,
            bay + 0.017,
            length,
            0.057,
            0.225,
            0.26,
          );
        }
        block(plaster, w + 0.06, bay + 0.032, 0.12, 0.102, 0, 0.29);
        block(plaster, w + 0.062, bay + 0.034, 0.124, 0.114, 0.29, 0.328);
        block(
          plaster,
          w + 0.056,
          bay + 0.035,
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

  bake(kit, batch);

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
