import * as T from "three";
import plan from "../../../../data/eva_bench_fronts.json";
import type { Skeleton } from "../../../types";
import { mulberry32 } from "../../util/rng";
import { Front } from "./fronts";
import { local } from "./views";

const [houses, flank, distant] = plan.rows;
export const gardenGate = houses.gate!;
export const lanePorch = distant.omitPorch!;
export const benchEdges = plan.rows.flatMap((row) => row.edges.map((i) => row.building + ":" + i));
const v = (x: number, y: number, z: number) => new T.Vector3(x, y, z);
const iron = 0x453c35;

class BenchFront extends Front {
  constructor() {
    super("data/eva_bench_fronts.json");
  }

  // The white hood in IMG_3006 projects above the much smaller glazed inset.
  hood(map: Skeleton) {
    const [o] = flank.openings;
    const ring = map.buildings.find((b) => b.id === flank.building)!.ring;
    const [a, b] = local(...ring[o.edge]);
    const [c, d] = local(...ring[(o.edge + 1) % ring.length]);
    this.face(a, b, Math.atan2(d - b, a - c));
    const x = -o.u,
      y = o.bottom + o.height - 0.025;
    const arch = new T.Shape();
    arch.moveTo(x - 0.55, y);
    arch.quadraticCurveTo(x, y + 0.49, x + 0.55, y);
    arch.lineTo(x + 0.55, y + 0.083);
    arch.quadraticCurveTo(x, y + 0.585, x - 0.55, y + 0.083);
    arch.closePath();
    this.add(
      new T.ExtrudeGeometry(arch, { depth: 0.167, bevelEnabled: false }),
      0xfffdf9,
      new T.Matrix4().makeTranslation(0, 0, -0.003),
    );
    this.face();
  }

  // IMG_2786/87. Two tall fans with peeling stalks and shorter leaves at the foot.
  strelitzia(group: T.Group, base: number) {
    const [s, d] = houses.clump!;
    const root = v(s, base - 0.045, d);
    const r = mulberry32(2787);
    for (const side of [-1, 1]) {
      const trunk = root.clone().add(v(side * 0.13, 0, 0));
      const crown = trunk.clone().add(v(side * 0.28, 2.32 + side * 0.15, side * 0.1));
      this.rod(trunk, crown, 0.139, 0x776044);
      for (let k = 0; k < 9; k++) {
        const a = k * 2.4;
        const offset = v(Math.sin(a) * 0.14, 0, Math.cos(a) * 0.14);
        this.rod(trunk.clone().add(offset), crown.clone().add(offset), 0.031, [0x90704a, 0x936e59, 0x79703e][k % 3]);
      }
    }
    this.finish(group, houses.id, "eva-strelitzia-bush-stems", true);
    for (let i = 0; i < 42; i++) {
      const angle = i * 2.4,
        side = i % 2 ? 1 : -1;
      const dir = v(Math.sin(angle), 0, Math.cos(angle));
      const width = v(-dir.z, 0, dir.x);
      const tall = i < 24;
      const start = root.clone().add(tall ? v(side * 0.41, 2.32 + side * 0.15, side * 0.1) : v(0, 0.08, 0));
      const reach = 0.25 + r() * 0.75;
      const joint = start.clone().addScaledVector(dir, reach * 0.66);
      joint.y += 0.44 + r() * 0.76;
      this.rod(start, joint, 0.027, i % 4 === 0 ? 0x998358 : 0x7e863c);
      const length = 0.93 + r() * 0.73;
      const rib = (t: number) =>
        joint
          .clone()
          .addScaledVector(dir, reach * t * length)
          .add(v(0, length * t * (1.24 - reach * 0.8 * t), 0));
      const blade: number[] = [];
      for (let j = 0; j < 9; j++) {
        const t = j / 9,
          u = (j + 1) / 9;
        const p = rib(t),
          q = rib(u);
        for (const sign of [-1, 1]) {
          const wing = (t: number) =>
            rib(t)
              .addScaledVector(width, sign * 0.209 * Math.sin(t * Math.PI) ** 0.6)
              .add(v(0, -0.076 * Math.sin(t * Math.PI), 0));
          const a = wing(t),
            b = wing(u);
          if (j > 3 && r() < 0.18) b.lerp(q, 0.75);
          for (const pt of [p, q, a, a, q, b]) blade.push(pt.x, pt.y, pt.z);
        }
      }
      const geo = new T.BufferGeometry();
      geo.setAttribute("position", new T.Float32BufferAttribute(blade, 3));
      geo.computeVertexNormals();
      this.add(geo, [0x577136, 0x47682d, 0x66843d, 0x3a582f][i % 4], new T.Matrix4());
    }
    this.fan(s, base - 0.05, d, 0.32);
    this.finish(group, houses.id, "eva-strelitzia-leaves");
  }

  // Four painted ceramic squares under the bench crest in IMG_2787.
  tile(group: T.Group, s: number, y: number) {
    this.face(s, 1.105, Math.PI);
    this.box(0, y, 0.009, 0.259, 0.259, 0.02, 0xd6c7a8);
    for (const dx of [-0.064, 0.064])
      for (const dy of [-0.064, 0.064]) {
        this.box(dx, y + dy, 0.021, 0.124, 0.124, 0.007, 0xfff9e8);
        for (let i = 0; i < 8; i++) {
          const a = (i * Math.PI) / 4;
          this.box(
            dx + 0.039 * Math.cos(a),
            y + dy + 0.039 * Math.sin(a),
            0.026,
            0.04,
            0.021,
            0.005,
            i % 2 ? 0xe1a73a : 0x1b4d95,
            a,
          );
        }
        this.box(dx, y + dy, 0.027, 0.027, 0.027, 0.007, 0x194072, Math.PI / 4);
      }
    this.face();
    this.finish(group, houses.id, "eva-azulejo");
  }

  // Only the visible southwest elevation in the distance. Same endpoints,
  // roof and three projecting gallery levels as X3/architecture.ts §5C.
  hotel(group: T.Group, map: Skeleton) {
    const ring = map.buildings.find((b) => b.id === distant.building)!.ring;
    const [x, z] = local(...ring[14]),
      [a, b] = local(...ring[11]);
    const len = Math.hypot(a - x, b - z),
      w = (len - 1.6) / 11;
    this.face(x, z, Math.atan2(z - b, a - x));
    this.box(len / 2, 6.43, -0.24, len, 12.76, 0.48);
    for (const y of [3.56, 6.41, 9.26]) {
      this.box(len / 2, y - 0.12, 0.825, len, 0.24, 1.65);
      this.box(len / 2, y + 0.96, 1.59, len, 0.072, 0.063, iron);
      for (let j = 0; j <= 11; j++) {
        const u = 0.8 + j * w;
        this.box(u, y + 1.4, 0.82, 0.16, 2.8, 1.64);
        if (j === 11) break;
        this.box(u + w / 2, y + 1.13, 0.04, w - 0.62, 2.26, 0.082, 0x81746d);
        this.box(u + w / 2, y + 1.13, 0.095, 0.084, 2.26, 0.04, iron);
        this.box(u + w / 2, y + 2.16, 0.095, w - 0.62, 0.12, 0.04, 0xa48c74);
        for (let k = 1; k < 10; k++) this.box(u + (w * k) / 10, y + 0.48, 1.59, 0.043, 0.96, 0.041, iron);
      }
    }
    this.box(len / 2, 12.13, 0.85, len, 0.26, 1.77);
    this.finish(group, distant.id, `front:${distant.building}:balcony`);
  }
}

export function benchFronts(group: T.Group, map: Skeleton, grade: (s: number, d: number) => number) {
  const f = new BenchFront();
  f.windows(houses, map);
  f.finish(group, houses.id, `front:${houses.building}:window`);
  f.windows(flank, map);
  f.hood(map);
  f.finish(group, flank.id, `front:${flank.building}:window`);

  // Bowed climber turns the corner above two openings. Keep the lower door readable.
  f.face(7.56, 6.38, Math.PI / 2);
  f.vine(0, -0.21, 0, 3.13, 1.98, 0x973284);
  f.face(0, 0, Math.PI);
  f.vine(-5.91, -0.23, -4.27, 3.38, 1.52, 0x982670);
  f.vine(-2.6, -0.22, -4.31, 2.93, 1.38, 0x723f82);
  f.vine(-9.22, -0.2, -7.51, 2.38, 1.28, 0);
  f.vine(-14.34, -0.2, -7.44, 2.28, 1.18, 0x892e73);
  f.vine(-16.94, -0.18, -7.47, 2.8, 1.52, 0);
  f.vine(-21.04, -0.18, -7.47, 3.23, 1.66, 0xb72a69);
  f.vine(-25.01, -0.18, -7.47, 3.75, 1.9, 0x982765);
  // IMG_3005/6: flowering growth carries on beyond the trimmed hedge.
  f.vine(-33.05, -0.2, -7.22, 3.48, 1.82, 0x992876);
  f.vine(-35.83, -0.2, -3.94, 2.65, 1.35, 0x84236a);
  // Train against the return of part18, clear of the lane below the canopy.
  f.face(39.85, -2.72, -Math.PI / 2);
  f.vine(0, -0.17, 0, 3.33, 1.15, 0xbd3779);
  f.finish(group, houses.id, "eva-garden-climbers");
  f.face();
  const [s, d] = houses.clump!;
  f.strelitzia(group, grade(s, d));
  // IMG_2732. Dark boards close the private spur immediately beside the seat.
  const { start, end, d: line, height } = gardenGate;
  const doorY = grade(start, line) + (height - 0.04) / 2;
  const pitch = (end - start) / 9;
  for (let i = 0; i < 9; i++) {
    // Seat the 40 mm boards against the face of the 660 mm white beds.
    // Leave the ground behind the gate clear of the door swing.
    f.box(
      start + (i + 0.5) * pitch, doorY, line - 0.34,
      pitch, height + 0.04, 0.04, [0x513123, 0x41271d, 0x482b22][i % 3],
    );
  }
  f.finish(group, houses.id, "eva-garden-door", true);
  f.tile(group, 17.57, grade(17.57, 1.1) + 0.8);
  const [x, z] = flank.cover!;
  f.cover(x, grade(x, z) + 0.005, z);
  for (const [p, q] of [
    [18.54, -0.43],
    [20.25, 0.52],
    [21.84, -0.38],
  ]) {
    const y = grade(p, q);
    f.box(p, y + 0.002, q, 0.319, 0.006, 0.134, 0x584c46);
    for (let k = -5; k <= 5; k++) f.box(p + k * 0.026, y + 0.006, q, 0.013, 0.004, 0.104, 0x292629);
  }
  f.finish(group, flank.id, "eva-drain-paving");
  f.hotel(group, map);
}
