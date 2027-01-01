import { Color, Group, Mesh, type Material } from "three";
import { CURVED_SEED, cloth } from "../../render/materials/surfaces";
import type { Mats } from "../../scene/materials";
import { MeshBuilder, type V3 } from "../../util/mesh";
import type { P2 } from "../../util/geom";
import { curves, sign, wall } from "./plan";
import { westVerge } from "./verge";

/** One smooth white wall with a softly rounded top, in place of a box for each mapped point (IMG_2204, IMG_2206). */
export function curvedWall(b: MeshBuilder) {
  const { top, thick, round: r } = wall, arc = [0, 1, 2, 3, 4].map((i) => (i * Math.PI) / 8);
  // Depth into the terrace, height, and the outward direction at each point across the wall.
  const profile: [number, number, number, number][] = [[0, -0.06, -1, 0], ...arc.map((a): [number, number, number, number] => [r - r * Math.cos(a), top - r + r * Math.sin(a), -Math.cos(a), Math.sin(a)]),
    ...arc.slice().reverse().map((a): [number, number, number, number] => [thick - r + r * Math.cos(a), top - r + r * Math.sin(a), Math.cos(a), Math.sin(a)]), [thick, -0.06, 1, 0]];
  const seed = b.seed;
  b.seed = CURVED_SEED;
  for (const line of curves) {
    const inward = line.map((_, i): P2 => {
      const p = line[Math.max(0, i - 1)], q = line[Math.min(line.length - 1, i + 1)], l = Math.hypot(q[0] - p[0], q[1] - p[1]);
      return [(q[1] - p[1]) / l, -(q[0] - p[0]) / l];
    });
    let along = 0;
    const rows = line.map(([x, z], i) => {
      if (i) along += Math.hypot(x - line[i - 1][0], z - line[i - 1][1]);
      const [u, w] = inward[i];
      let across = 0;
      return profile.map(([d, y, n, up], j) => {
        if (j) across += Math.hypot(d - profile[j - 1][0], y - profile[j - 1][1]);
        return b.vertex([x + u * d, y, z + w * d], [u * n, up, w * n], along, across);
      });
    });
    for (let i = 1; i < rows.length; i++) for (let j = 1; j < profile.length; j++) {
      const [p, q, s, t] = [rows[i - 1][j - 1], rows[i][j - 1], rows[i][j], rows[i - 1][j]];
      b.tri(p, q, s);
      b.tri(p, s, t);
    }
    for (const [i, k] of [[0, 1], [line.length - 1, -1]]) {
      const [x, z] = line[i], [u, w] = inward[i], n: V3 = [w * k, 0, -u * k];
      const ids = profile.map(([d, y]) => b.vertex([x + u * d, y, z + w * d], n, d, y));
      for (let j = 1; j + 1 < ids.length; j++) k > 0 ? b.tri(ids[0], ids[j], ids[j + 1]) : b.tri(ids[0], ids[j + 1], ids[j]);
    }
  }
  b.seed = seed;
}

/** The round no-dogs sign on the wall between the stair and the alley. */
export function buildWestPath(M: Mats): Group {
  const group = new Group();
  group.name = "NP5-west-path";
  group.userData.confidence = "estimated";
  const line = curves[1], i = line.reduce((best, p, k) => (Math.hypot(p[0] - sign.at[0], p[1] - sign.at[1]) < Math.hypot(line[best][0] - sign.at[0], line[best][1] - sign.at[1]) ? k : best), 1);
  const [a, c] = [line[i - 1], line[i + 1]], l = Math.hypot(c[0] - a[0], c[1] - a[1]), t: P2 = [(c[0] - a[0]) / l, (c[1] - a[1]) / l], out: P2 = [-t[1], t[0]];
  const at = (u: number, v: number, d: number): V3 => [line[i][0] + t[0] * u + out[0] * d, sign.y + v, line[i][1] + t[1] * u + out[1] * d];
  const plate = new MeshBuilder(), ink = new MeshBuilder(), n: V3 = [out[0], 0, out[1]];
  /** A flat shape facing the pool, fanned from its first point. */
  const shape = (b: MeshBuilder, pts: P2[], d: number) => {
    const ids = pts.map(([u, v]) => b.vertex(at(u, v, d), n, u, v));
    for (let j = 1; j + 1 < ids.length; j++) b.tri(ids[0], ids[j + 1], ids[j]);
  };
  const steps = 40, circle = (r: number) => Array.from({ length: steps }, (_, k): P2 => [r * Math.cos((2 * Math.PI * k) / steps), r * Math.sin((2 * Math.PI * k) / steps)]).reverse();
  const outer = circle(sign.r), inner = circle(sign.r * 0.86);
  shape(plate, outer, 0.01);
  outer.forEach((p, k) => {
    const q = outer[(k + 1) % steps], e = plate.vertexCount, side = (o: P2, d: number) => plate.vertex(at(o[0], o[1], d), [(t[0] * o[0]) / sign.r, o[1] / sign.r, (t[1] * o[0]) / sign.r], 0, d);
    side(p, -0.012); side(q, -0.012); side(q, 0.01); side(p, 0.01);
    plate.tri(e, e + 2, e + 1); plate.tri(e, e + 3, e + 2);
    shape(ink, [p, q, inner[(k + 1) % steps], inner[k]], 0.012);
  });
  // A standing dog facing the stair: body, neck, head, tail and four legs. Only the silhouette is legible.
  for (const part of [
    [[-0.044, 0.018], [0.036, 0.02], [0.038, -0.01], [-0.042, -0.008]], [[-0.044, 0.018], [-0.03, 0.018], [-0.044, 0.042], [-0.058, 0.036]],
    [[-0.078, 0.026], [-0.05, 0.022], [-0.044, 0.044], [-0.066, 0.044]], [[0.03, 0.02], [0.038, 0.012], [0.07, 0.042], [0.064, 0.046]],
    ...[-0.042, -0.026, 0.02, 0.034].map((u) => [[u, 0], [u + 0.009, 0], [u + 0.007, -0.05], [u - 0.002, -0.05]]),
  ] as P2[][]) {
    const area = part.reduce((s, p, k) => { const q = part[(k + 1) % part.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0);
    shape(ink, area > 0 ? part.slice().reverse() : part, 0.012);
  }
  const add = (name: string, b: MeshBuilder, m: Material) => {
    const mesh = new Mesh(b.build(), m);
    mesh.name = "NP5-" + name;
    mesh.receiveShadow = true;
    group.add(mesh);
  };
  add("sign", plate, M.painted);
  add("ink", ink, cloth(new Color(0.03, 0.03, 0.032), "np-west-sign"));
  return westVerge().add(group);
}
