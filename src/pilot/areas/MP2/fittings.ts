import { Mesh, Vector3 } from "three";
import { lane } from "../../../../data/middle_pool.json";
import plan from "../../../../data/middle_pool_garden.json";
import { pilotMaterial } from "../../render/materials/common";
import type { Mats } from "../../scene/materials";
import { frameFrom, toWorld, type P2 } from "../../util/geom";
import { MeshBuilder } from "../../util/mesh";
import patios from "../MP1/patioPlan";
import { rod } from "../W1/forms";
import { fronts } from "./plan";

// Use the same anchors and turns as MP1's furniture. IMG_2678 and the
// upstairs photograph constrain the silhouettes, not individual fasteners.
export function patioFixtures() {
  return patios.sides
    .filter((s) => /^middle-pool-(east|south)-/.test(s.id))
    .flatMap((side) => {
      const [p, q] = side.front;
      const f = frameFrom(p as P2, [q[0] - p[0], q[1] - p[1]]);
      const sign = "mirror" in side && side.mirror ? -1 : 1;
      return side.furniture.flatMap((piece) => {
        if (!["bin", "light", "meter-box", "covered"].includes(piece.kind))
          return [];
        const [u, v] = piece.at;
        const pos = toWorld(f, u, sign * v);
        const yaw =
          Math.atan2(f.az, f.ax) + ("turn" in piece ? (piece.turn ?? 0) : 0);
        const frame = frameFrom(pos, [Math.cos(yaw), Math.sin(yaw)]);
        return [{ frame, piece, y: side.level }];
      });
    });
}

export function fittings(batch: (key: keyof Mats) => MeshBuilder) {
  const iron = batch("ironBlack"),
    white = batch("painted");
  for (const { frame: f, piece, y } of patioFixtures()) {
    const box = (
      b: MeshBuilder,
      u: number,
      c: number,
      w: number,
      d: number,
      a: number,
      h: number,
    ) => {
      b.obox(...toWorld(f, u, c), f.ax, f.az, w, d, y + a, y + h);
    };
    if (piece.kind === "bin") {
      // Seat the slatted drum under its reviewed lattice. Keep both hoops
      // behind the rim and inside the existing 270 mm collision radius.
      for (const [r, a, b] of [
        [0.206, -y, 0.106],
        [0.256, 0.115, 0.145],
        [0.256, 0.77, 0.797],
      ])
        rod(
          iron,
          new Vector3(f.ox, y + a, f.oz),
          new Vector3(f.ox, y + b, f.oz),
          r,
          r,
          16,
        );
    } else if (piece.kind === "meter-box") {
      for (const sign of [-1, 1]) {
        box(white, sign * 0.211, 0.217, 0.024, 0.018, 0.48, 0.74);
        box(white, 0, 0.217, 0.4, 0.018, 0.6 + sign * 0.12, 0.62 + sign * 0.12);
        box(
          iron,
          -0.197,
          0.23,
          0.025,
          0.024,
          0.59 + sign * 0.064,
          0.63 + sign * 0.064,
        );
      }
      for (let i = 0; i < 5; i++)
        box(
          white,
          -0.018,
          0.222,
          0.22,
          0.009,
          0.55 + i * 0.026,
          0.556 + i * 0.026,
        );
      box(iron, 0.146, 0.228, 0.021, 0.028, 0.578, 0.641);
    } else if (piece.kind === "light") {
      box(white, 0, 0, 0.137, 0.137, -y, 0.07);
      for (const h of [0.28, 0.43]) box(iron, 0, 0, 0.146, 0.146, h, h + 0.018);
      for (const u of [-0.062, 0.062])
        for (const c of [-0.062, 0.062])
          box(iron, u, c, 0.012, 0.012, 0.296, 0.431);
    } else if ("size" in piece && piece.size) {
      // Follow the three changes of taper on the cloth, including the
      // rounded shoulder. Leave the covered objects closed.
      const [w, d, h] = piece.size;
      for (const u of [-w / 2, w / 2])
        for (const c of [-d / 2, d / 2]) {
          const pt = (k: number, dy: number) => {
            const [x, z] = toWorld(f, k * u, k * c);
            return new Vector3(x, y + dy, z);
          };
          const line = [
            pt(0.97, 0.02),
            pt(1.03, h * 0.45),
            pt(1, h - 0.04),
            pt(0.9, h),
          ];
          for (let i = 1; i < line.length; i++)
            rod(iron, line[i - 1], line[i], 0.008, 0.008, 5);
        }
      for (const sign of [-1, 1]) {
        box(iron, 0, sign * d * 0.49, 0.98 * w, 0.014, 0.052, 0.064);
        box(iron, sign * w * 0.49, 0, 0.014, 0.98 * d, 0.052, 0.064);
      }
    }
  }
  // Mortar joints through the clay ledges in IMG_2671/2666.
  for (const { mid, frame: f, bottom, width, projection } of fronts) {
    const n = Math.round((width + 0.14) / 0.23);
    for (let i = 1; i < n; i++) {
      const u = mid + (i / n - 0.5) * (width + 0.14);
      white.obox(
        ...toWorld(f, u, -(projection + 0.038) / 2),
        f.ax,
        f.az,
        0.007,
        projection + 0.038,
        bottom - 0.053,
        bottom + 0.002,
      );
    }
  }
}

// Flush cast bosses on the large east lids (IMG_2678, IMG_2340).
// Keep the original tread and pickup holes. Use polygon offset exactly
// on their planes, so the added finish cannot introduce a walking lip.
export function lidInserts() {
  const b = new MeshBuilder();
  const f = frameFrom(lane.to as P2, [
    lane.from[0] - lane.to[0],
    lane.from[1] - lane.to[1],
  ]);
  for (const { a, c, width, kind } of plan.eastCovers) {
    if (width < 0.3) continue;
    const n = kind === "round" ? 32 : 4;
    const point = (i: number, r: number) => {
      const t = (i * 2 * Math.PI) / n + (n === 4 ? Math.PI / 4 : 0);
      const u = r * Math.cos(t),
        v = r * Math.sin(t);
      const [x, z] = toWorld(f, a + width * u, c + width * v);
      return b.vertex([x, a < 0.3 ? 0.024 : 0, z], [0, 1, 0], u, v);
    };
    for (const [r, s, tone] of [
      [0, 0.067, 0.48],
      [0.067, 0.08, 0.12],
      [0.08, 0.093, 0.75],
      [0.13, 0.142, 0.26],
    ]) {
      b.seed = tone;
      for (let i = 0; i < n; i++) {
        const l = point(i, r),
          k = point(i, s),
          m = point(i + 1, s);
        b.tri(l, m, k);
        if (r) b.tri(l, point(i + 1, r), m);
      }
    }
  }
  const mat = pilotMaterial({
    key: "MP2-lid-inserts",
    surface: `
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  s.albedo=vec3(.22,.21,.19)*vPSeed*(.74+.39*vnoise(wp*145.));
  s.rough=.61;
  return s;
}`,
  });
  mat.polygonOffset = true;
  mat.polygonOffsetFactor = mat.polygonOffsetUnits = -2;
  const mesh = new Mesh(b.build(), mat);
  mesh.receiveShadow = true;
  mesh.name = "MP2-lid-inserts";
  return mesh;
}
