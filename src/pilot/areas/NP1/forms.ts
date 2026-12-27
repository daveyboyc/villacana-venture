import { Vector3 } from "three";
import { toWorld, type Frame, type P2 } from "../../util/geom";
import type { MeshBuilder, V3 } from "../../util/mesh";

/** A triangle turned to face the way its corners' normals point. */
const e1 = new Vector3(), e2 = new Vector3(), n = new Vector3();
function face(b: MeshBuilder, i: number, j: number, k: number) {
  const p = (v: number, out: Vector3) => out.set(b.pos[v * 3], b.pos[v * 3 + 1], b.pos[v * 3 + 2]);
  const o = p(i, new Vector3());
  p(j, e1).sub(o); p(k, e2).sub(o);
  n.set(b.nor[i * 3] + b.nor[j * 3] + b.nor[k * 3], b.nor[i * 3 + 1] + b.nor[j * 3 + 1] + b.nor[k * 3 + 1], b.nor[i * 3 + 2] + b.nor[j * 3 + 2] + b.nor[k * 3 + 2]);
  if (e1.cross(e2).dot(n) < 0) b.tri(i, k, j); else b.tri(i, j, k);
}

/** Turn a profile of [radius, height] about a point, with smooth sides. */
export function lathe(b: MeshBuilder, [x, z]: P2, y: number, profile: [number, number][], sides = 14, from = 0, to = Math.PI * 2) {
  const start = b.vertexCount;
  let run = 0;
  profile.forEach(([r, h], i) => {
    const [r0, h0] = profile[Math.max(0, i - 1)], [r1, h1] = profile[Math.min(profile.length - 1, i + 1)];
    const l = Math.hypot(r1 - r0, h1 - h0) || 1, out = (h1 - h0) / l, up = -(r1 - r0) / l;
    if (i) run += Math.hypot(r - r0, h - h0);
    for (let k = 0; k <= sides; k++) {
      const a = from + ((to - from) * k) / sides;
      b.vertex([x + Math.cos(a) * r, y + h, z + Math.sin(a) * r], [Math.cos(a) * out, up, Math.sin(a) * out], (r || 0.01) * a, run);
    }
  });
  const w = sides + 1;
  for (let i = 1; i < profile.length; i++) for (let k = 0; k < sides; k++) {
    const a = start + (i - 1) * w + k, c = start + i * w + k;
    if (profile[i - 1][0] > 0) face(b, a, a + 1, c);
    if (profile[i][0] > 0) face(b, a + 1, c + 1, c);
  }
}

/** Low plaster wall along a plan line: its outer face on the line, `thick` metres to the inside, the top edge rounded. */
export function plasterWall(b: MeshBuilder, line: P2[], thick: number, bottom: number, top: number, side: number) {
  const r = 0.03, bend: [number, number][] = [0, 1, 2, 3].map((k) => { const a = (k * Math.PI) / 6; return [r - Math.cos(a) * r, top - r + Math.sin(a) * r]; });
  const profile = [[0, bottom] as [number, number], ...bend, ...bend.map(([d, y]): [number, number] => [thick - d, y]).reverse(), [thick, bottom] as [number, number]];
  const dirs = line.slice(1).map((q, i): P2 => { const p = line[i], l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; });
  const into = ([dx, dz]: P2): P2 => [-dz * side, dx * side];
  let run = 0;
  const caps: V3[][] = [];
  dirs.forEach((d, i) => {
    const l = Math.hypot(line[i + 1][0] - line[i][0], line[i + 1][1] - line[i][1]);
    const ends = [i, i + 1].map((v, end) => {
      const other = end ? dirs[i + 1] : dirs[i - 1], own = into(d), m = other ? into(other) : own;
      // A gentle bend is one smooth surface; a corner stays a corner.
      const soft = other && d[0] * other[0] + d[1] * other[1] > 0.8, sum: P2 = [own[0] + m[0], own[1] + m[1]];
      const k = 2 / Math.max(sum[0] ** 2 + sum[1] ** 2, 0.8), mitre: P2 = [sum[0] * k, sum[1] * k], sl = Math.hypot(...sum);
      const shade: P2 = soft ? [sum[0] / sl, sum[1] / sl] : own;
      return profile.map(([o, y], j) => {
        const [o0, y0] = profile[Math.max(0, j - 1)], [o1, y1] = profile[Math.min(profile.length - 1, j + 1)], q = Math.hypot(o1 - o0, y1 - y0);
        const nIn = -(y1 - y0) / q, nUp = (o1 - o0) / q;
        const at: V3 = [line[v][0] + mitre[0] * o, y, line[v][1] + mitre[1] * o];
        return { at, id: b.vertex(at, [shade[0] * nIn, nUp, shade[1] * nIn], run + end * l, y) };
      });
    });
    if (!i) caps.push(ends[0].map((p) => p.at));
    if (i === dirs.length - 1) caps.push(ends[1].map((p) => p.at));
    for (let j = 1; j < profile.length; j++) {
      const [a, c, e, f] = [ends[0][j - 1].id, ends[1][j - 1].id, ends[1][j].id, ends[0][j].id];
      face(b, a, c, e); face(b, a, e, f);
    }
    run += l;
  });
  caps.forEach((ring, end) => {
    const d = end ? dirs[dirs.length - 1] : ([-dirs[0][0], -dirs[0][1]] as P2);
    const ids = ring.map((p) => b.vertex(p, [d[0], 0, d[1]], 0, p[1]));
    for (let i = 1; i < ids.length - 1; i++) face(b, ids[0], ids[i], ids[i + 1]);
  });
}

/** An upright body on a plan ring, its top edge rounded. */
export function plasterPier(b: MeshBuilder, ring: P2[], bottom: number, top: number) {
  const cx = ring.reduce((s, p) => s + p[0], 0) / ring.length, cz = ring.reduce((s, p) => s + p[1], 0) / ring.length;
  const levels: [number, number, number][] = [[0, bottom, 0], [0, top - 0.04, 0], [0.012, top - 0.012, 0.7], [0.04, top, 1]];
  const start = b.vertexCount;
  for (const [cut, y, up] of levels) ring.forEach(([x, z], i) => {
    const [ax, az] = ring[(i + ring.length - 1) % ring.length], [bx, bz] = ring[(i + 1) % ring.length];
    let nx = bz - az, nz = -(bx - ax);
    const l = Math.hypot(nx, nz);
    if (nx * (x - cx) + nz * (z - cz) < 0) { nx = -nx; nz = -nz; }
    const s = Math.sqrt(1 - up * up);
    b.vertex([x - (nx / l) * cut, y, z - (nz / l) * cut], [(nx / l) * s, up, (nz / l) * s], i * 0.03, y);
  });
  const w = ring.length;
  for (let k = 1; k < levels.length; k++) for (let i = 0; i < w; i++) {
    const j = (i + 1) % w, a = start + (k - 1) * w, c = start + k * w;
    face(b, a + i, a + j, c + i); face(b, a + j, c + j, c + i);
  }
  const mid = b.vertex([cx, top, cz], [0, 1, 0], 0, 0), rim = start + (levels.length - 1) * w;
  for (let i = 0; i < w; i++) face(b, mid, rim + i, rim + ((i + 1) % w));
}

/** A box in a frame: metres along it, across it and up. */
export function bar(b: MeshBuilder, f: Frame, a0: number, a1: number, c0: number, c1: number, y0: number, y1: number) {
  b.obox(...toWorld(f, (a0 + a1) / 2, (c0 + c1) / 2), f.ax, f.az, a1 - a0, c1 - c0, y0, y1);
}

/** A round-topped opening, as [along, height] points: `rise` is how far the arch stands over its springing. */
export function arch(at: number, sill: number, width: number, height: number, rise: number, grow = 0): P2[] {
  const half = width / 2 + grow, top = sill + height + grow, r = (half * half + rise * rise) / (2 * rise), th = Math.asin(half / r);
  return [[at - half, sill], ...Array.from({ length: 15 }, (_, i): P2 => {
    const a = -th + (2 * th * i) / 14;
    return [at + Math.sin(a) * r, top - r + Math.cos(a) * r];
  }), [at + half, sill]];
}
/** A curved band `deep` metres high following that arch. */
export function archBand(at: number, top: number, width: number, rise: number, deep: number): P2[] {
  const half = width / 2, r = (half * half + rise * rise) / (2 * rise), th = Math.asin(half / r);
  const line = (radius: number) => Array.from({ length: 17 }, (_, i): P2 => { const a = -th + (2 * th * i) / 16; return [at + Math.sin(a) * radius, top - r + Math.cos(a) * radius]; });
  return [...line(r), ...line(r + deep).reverse()];
}

/** One louvred leaf: stiles, rails and sloping slats over a dark board. `c` is the plane of its front, outside is negative. */
export function louvres(b: MeshBuilder, f: Frame, a0: number, a1: number, y0: number, y1: number, c: number, middle?: number) {
  const stile = 0.055, rails = [[y0, y0 + 0.1], ...(middle ? [[middle - 0.045, middle + 0.045]] : []), [y1 - 0.06, y1]];
  for (const [p, q] of [[a0, a0 + stile], [a1 - stile, a1]]) bar(b, f, p, q, c, c + 0.035, y0, y1);
  for (const [p, q] of rails) bar(b, f, a0 + stile, a1 - stile, c + 0.003, c + 0.035, p, q);
  const at = (a: number, d: number, y: number): V3 => { const [x, z] = toWorld(f, a, d); return [x, y, z]; };
  for (let k = 1; k < rails.length; k++) {
    // About eleven slats per half of each upper shutter in IMG_3169.
    const from = rails[k - 1][1], to = rails[k][0], count = Math.round((to - from) / 0.046), h = (to - from) / count;
    for (let i = 0; i < count; i++) {
      const y = from + i * h, p = a0 + stile, q = a1 - stile;
      // Each slat falls towards the outside, so its face and its lower edge catch the light.
      b.quad(at(q, c + 0.006, y), at(p, c + 0.006, y), at(p, c + 0.03, y + h * 1.05), at(q, c + 0.03, y + h * 1.05));
      b.quad(at(q, c + 0.016, y - 0.011), at(p, c + 0.016, y - 0.011), at(p, c + 0.006, y), at(q, c + 0.006, y));
    }
  }
}
