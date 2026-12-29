import { Vector3 as Vec } from "three";
import type { MeshBuilder, V3 } from "../../util/mesh";
import { point } from "./plan";

export function at(s: number, o: number, y: number) {
  const [x, z] = point(s, o);
  return new Vec(x, y, z);
}
export const xyz = (p: Vec): V3 => [p.x, p.y, p.z];

// Taper between actual junctions. Also used for grille scrolls and lantern arms.
export function rod(b: MeshBuilder, p: Vec, q: Vec, r: number, end = r, n = 6) {
  const d = q.clone().sub(p).normalize();
  const u = d
    .clone()
    .cross(Math.abs(d.y) > 0.9 ? new Vec(1, 0, 0) : new Vec(0, 1, 0))
    .normalize();
  const v = d.clone().cross(u);
  const offset = (i: number) =>
    u
      .clone()
      .multiplyScalar(Math.cos((i * 2 * Math.PI) / n))
      .addScaledVector(v, Math.sin((i * 2 * Math.PI) / n));
  for (let i = 0; i < n; i++) {
    const a = offset(i),
      c = offset(i + 1);
    // Close both ends of hard fittings. Tiny twigs terminate inside leaves.
    if (n >= 6 && r >= 0.01) {
      for (const [centre, radius, sign] of [
        [p, r, -1],
        [q, end, 1],
      ] as const) {
        const normal = xyz(d.clone().multiplyScalar(sign));
        const centreIndex = b.vertex(xyz(centre), normal, 0, 0);
        const rim = (dir: Vec) =>
          b.vertex(
            xyz(centre.clone().addScaledVector(dir, radius)),
            normal,
            dir.dot(u) * radius,
            dir.dot(v) * radius,
          );
        b.tri(centreIndex, rim(sign > 0 ? a : c), rim(sign > 0 ? c : a));
      }
    }
    b.quad(
      xyz(p.clone().addScaledVector(a, r)),
      xyz(p.clone().addScaledVector(c, r)),
      xyz(q.clone().addScaledVector(c, end)),
      xyz(q.clone().addScaledVector(a, end)),
    );
  }
}
