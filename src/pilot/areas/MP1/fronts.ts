import { ShapeUtils, Vector2, Vector3 } from "three";
import type { Builders, LanternSpot } from "../../scene/architecture";
import type { P2 } from "../../util/geom";
import type { MeshBuilder, V3 } from "../../util/mesh";
import { rod } from "../W1/forms";
import type { Front, Opening } from "./frontPlan";

interface Face { p: P2; d: P2; n: P2; len: number; H: number }

const REVEAL = 0.17;

/** One wall face with its photographed openings cut into it: real recesses, shutters, mouldings, balcony and lanterns. */
export function photographedFront(B: Builders, e: Face, front: Front, lanterns: LanternSpot[]) {
  // u runs along the face from e.p. The plan may measure from its other end.
  const l = Math.hypot(front.to[0] - front.from[0], front.to[1] - front.from[1]);
  const along = [(front.to[0] - front.from[0]) / l, (front.to[1] - front.from[1]) / l];
  const same = along[0] * e.d[0] + along[1] * e.d[1] > 0;
  const start = (front.from[0] - e.p[0]) * e.d[0] + (front.from[1] - e.p[1]) * e.d[1];
  const at = (u: number) => start + (same ? u : -u);
  /** How far out the face being worked on stands. */
  let set = 0;
  const p = (u: number, o: number, y: number): V3 => [e.p[0] + e.d[0] * u + e.n[0] * (o + set), y, e.p[1] + e.d[1] * u + e.n[1] * (o + set)];
  const box = (b: MeshBuilder, u0: number, u1: number, o0: number, o1: number, y0: number, y1: number) => {
    const [x, , z] = p((u0 + u1) / 2, (o0 + o1) / 2, 0);
    b.obox(x, z, e.d[0], e.d[1], Math.abs(u1 - u0), Math.abs(o1 - o0), y0, y1);
  };
  /** Underside of something that overhangs: boxes have none. */
  const under = (b: MeshBuilder, u0: number, u1: number, o0: number, o1: number, y: number) =>
    b.horizontal([[u0, o0], [u1, o0], [u1, o1], [u0, o1]].map(([u, o]): [number, number] => { const [x, , z] = p(u, o, 0); return [x, z]; }), y, false);
  /** A flat shape in the plane of the wall, facing out. */
  const plate = (b: MeshBuilder, outer: number[][], o: number, holes: number[][][] = []) => {
    const base = b.vertexCount, all = [outer, ...holes].flat();
    const n: V3 = [e.n[0], 0, e.n[1]];
    for (const [u, y] of all) b.vertex(p(u, o, y), n, u, y);
    const v = (r: number[][]) => r.map(([u, y]) => new Vector2(u, y));
    for (const [i, j, k] of ShapeUtils.triangulateShape(v(outer), holes.map(v))) {
      const [a, c, d] = [all[i], all[j], all[k]];
      // e.d runs clockwise about the outward side, so a triangle that winds positively in (u, y) faces inwards.
      if ((c[0] - a[0]) * (d[1] - a[1]) - (c[1] - a[1]) * (d[0] - a[0]) > 0) b.tri(base + i, base + k, base + j);
      else b.tri(base + i, base + j, base + k);
    }
  };
  const rise = (w: number) => Math.min(0.24, w * 0.16);
  /** Outline of an opening grown by `m` at the sides and head. */
  const outline = (o: Opening, m = 0): number[][] => {
    const c = at(o.u), w = o.width / 2 + m, r = rise(o.width), out = [[c - w, o.y], [c + w, o.y]];
    for (let i = 0; i <= 14; i++) { const t = 1 - i / 7; out.push([c + t * w, o.top + m - r * t * t]); }
    return out;
  };

  // The balcony cut splits the south front into two faces. Every planned opening fits
  // wholly on one face. Passing holes outside its contour can triangulate over the glass.
  const onFace = (u: number) => at(u) >= 0 && at(u) < e.len;
  const openings = front.openings.filter(o => at(o.u) - o.width / 2 > 0 && at(o.u) + o.width / 2 < e.len);
  // A deep bay carries its own openings, recessed from its face. A shallow one is only a skin on the wall.
  const proud = (o: Opening) => front.bays?.find((b) => b.out > 0.3 && o.u > b.from && o.u < b.to)?.out ?? 0;
  plate(B.stucco, [[0, -0.02], [e.len, -0.02], [e.len, e.H], [0, e.H]], 0, openings.filter((o) => !proud(o)).map((o) => outline(o)));

  for (const o of openings) {
    set = proud(o);
    const ring = outline(o), c = at(o.u), hw = o.width / 2, r = rise(o.width);
    ring.forEach(([u, y], i) => {
      const [v, h] = ring[(i + 1) % ring.length];
      const q = [p(u, 0, y), p(v, 0, h), p(v, -REVEAL, h), p(u, -REVEAL, y)] as const;
      B.painted.quad(q[0], q[1], q[2], q[3]);
      B.painted.quad(q[3], q[2], q[1], q[0]);
    });
    plate(o.kind === "window" ? B.glass : B.timberDark, ring, -REVEAL + 0.01);
    const head = (u: number) => o.top - r * ((u - c) / hw) ** 2;
    const front0 = -REVEAL + 0.02;
    if (o.kind === "patio-louvres") {
      // IMG_2332 / 2715. Four narrow leaves below a dark segmental head.
      // The blade faces slope out towards their feet, with a shaded lower edge.
      const foot = o.y + 0.004, top = o.top - r - 0.012;
      const mid = foot + (top - foot) * 0.48;
      const pitch = o.width / 4;
      for (let i = 0; i < 4; i++) {
        const left = c - hw + i * pitch + 0.006, right = left + pitch - 0.012;
        const a = left + 0.052, b = right - 0.052;
        for (const [lo, hi] of [[left, a], [b, right]])
          box(B.timberDark, lo, hi, front0, front0 + 0.05, foot, top);
        for (const [lo, hi] of [[foot, foot + 0.1], [mid, mid + 0.075], [top - 0.08, top]])
          box(B.timberDark, a, b, front0, front0 + 0.046, lo, hi);
        for (const [lo, hi] of [[foot + 0.1, mid], [mid + 0.075, top - 0.08]]) {
          const count = Math.round((hi - lo) / 0.055), step = (hi - lo) / count;
          for (let j = 0; j < count; j++) {
            const y = lo + j * step, lip = front0 + 0.042, back = front0 + 0.012;
            B.timberDark.quad(p(b, lip, y), p(a, lip, y), p(a, lip, y + 0.01), p(b, lip, y + 0.01));
            B.timber.quad(p(b, lip, y + 0.01), p(a, lip, y + 0.01), p(a, back, y + step), p(b, back, y + step));
          }
        }
      }
      box(B.timberDark, c - hw, c + hw, front0, front0 + 0.04, top, top + 0.012);
      box(B.ironB, c + 0.02, c + 0.046, front0 + 0.05, front0 + 0.085, mid, mid + 0.12);
      // The rear tile edge is 36 mm forward of the registry face. Carry
      // the clay lip onto it, with a white riser down to the paving.
      box(B.painted, c - hw, c + hw, -REVEAL, 0.065, 0, o.y - 0.022);
      box(B.terra, c - hw, c + hw, -REVEAL, 0.08, o.y - 0.022, foot);
    } else if (o.kind === "window") {
      box(B.timberDark, c - 0.03, c + 0.03, front0, front0 + 0.03, o.y, o.top - 0.01);
      for (const k of [0.28, 0.54, 0.8]) box(B.timberDark, c - hw, c + hw, front0, front0 + 0.025, o.y + (o.top - o.y) * k, o.y + (o.top - o.y) * k + 0.03);
      for (const s of [-1, 1]) { // leaves folded back almost square to the wall
        box(B.timberDark, c + s * (hw + 0.02) - 0.02, c + s * (hw + 0.02) + 0.02, 0, 0.42, o.y + 0.02, o.top - r);
        box(B.timberDark, c + s * (hw - 0.03) - 0.03, c + s * (hw - 0.03) + 0.03, front0, front0 + 0.04, o.y, o.top - r);
      }
      box(B.timberDark, c - hw - 0.05, c + hw + 0.05, 0, 0.09, o.y - 0.06, o.y);
    } else {
      const leaves = o.width > 1.4 ? 4 : 2, lw = o.width / leaves;
      for (let i = 0; i < leaves; i++) {
        const u0 = c - hw + i * lw + 0.012, u1 = u0 + lw - 0.024, top = Math.min(head(u0), head(u1)) - 0.03;
        for (const [a, b] of [[u0, u0 + 0.055], [u1 - 0.055, u1]]) box(B.timber, a, b, front0, front0 + 0.04, o.y + 0.02, top);
        for (const y of [o.y + 0.02, o.y + (top - o.y) * 0.46, top - 0.08]) box(B.timber, u0, u1, front0, front0 + 0.038, y, y + 0.08);
        if (o.kind === "door") for (const [a, b] of [[0.12, 0.44], [0.55, 0.94]])
          box(B.timber, u0 + 0.1, u1 - 0.1, front0, front0 + 0.03, o.y + (top - o.y) * a, o.y + (top - o.y) * b);
        else for (let y = o.y + 0.13; y < top - 0.09; y += 0.058) box(B.timber, u0 + 0.05, u1 - 0.05, front0 + 0.004, front0 + 0.03, y, y + 0.036);
      }
      if (o.y < 0.3) box(B.timberDark, c + 0.03, c + 0.06, front0 + 0.04, front0 + 0.08, 1.02, 1.12);
      if (o.y < 0.3) box(B.terra, c - hw, c + hw, -REVEAL, 0.02, 0, o.y + 0.005);
      else box(o.clay ? B.terra : B.painted, c - hw - 0.08, c + hw + 0.08, 0, 0.09, o.y - 0.07, o.y);
    }
    if (o.hood) { // moulding that follows the arch, turned up at the ends
      const n = 16, w = hw + 0.3, line = Array.from({ length: n + 1 }, (_, i) => { const t = (2 * i) / n - 1; return [c + t * w, o.top + 0.36 - r * 1.1 * t * t]; });
      for (let i = 0; i < n; i++) for (const [o1, y0, y1] of [[0.06, -0.12, -0.02], [0.11, -0.02, 0.05]]) {
        const [a, ya] = line[i], [b, yb] = line[i + 1];
        const quad = (q: V3[]) => { B.painted.quad(q[0], q[1], q[2], q[3]); B.painted.quad(q[3], q[2], q[1], q[0]); };
        quad([p(a, o1, ya + y0), p(b, o1, yb + y0), p(b, o1, yb + y1), p(a, o1, ya + y1)]);
        quad([p(a, 0, ya + y1), p(b, 0, yb + y1), p(b, o1, yb + y1), p(a, o1, ya + y1)]);
        quad([p(a, 0, ya + y0), p(b, 0, yb + y0), p(b, o1, yb + y0), p(a, o1, ya + y0)]);
      }
    }
    if (o.rail) {
      const y = o.y, w = hw + 0.12;
      box(B.painted, c - w, c + w, 0, 0.24, y - 0.09, o.clay ? y - 0.04 : y);
      if (o.clay) {
        box(B.terra, c - w - 0.01, c + w + 0.01, 0, 0.255, y - 0.04, y);
        under(B.painted, c - w, c + w, 0, 0.24, y - 0.09);
      }
      box(B.ironB, c - w, c + w, 0.2, 0.23, y + 0.93, y + 0.96);
      for (let u = c - w; u <= c + w + 0.01; u += 0.115) box(B.ironB, u - 0.007, u + 0.007, 0.208, 0.222, y, y + 0.93);
      for (const s of [-1, 1]) box(B.ironB, c + s * w - 0.01, c + s * w + 0.01, 0, 0.23, y + 0.93, y + 0.96);
      if (set) for (const s of [-1, 1]) for (const d of [0.05, 0.13]) box(B.ironB, c + s * w - 0.007, c + s * w + 0.007, d, d + 0.014, y, y + 0.93);
    }
  }
  set = 0;

  if (front.bay && onFace((front.bay.from + front.bay.to) / 2)) {
    // The pier strips either side of the doors, and the panel over them, stand 90 mm proud under a stepped cornice.
    const { from, to, top } = front.bay, [a, b] = [at(from), at(to)].sort((m, n) => m - n);
    const door = front.openings.find((o) => o.y < 0.3 && o.u > from && o.u < to)!;
    const shape = [[a, 0], [a, top], [b, top], [b, 0]], arch = outline(door, 0.02).slice(2);
    plate(B.stucco, [...shape, ...[[at(door.u) + door.width / 2 + 0.02, 0], ...arch, [at(door.u) - door.width / 2 - 0.02, 0]]], 0.09);
    for (const u of [a, b]) for (const flip of [false, true]) {
      const q = [p(u, 0, 0), p(u, 0.09, 0), p(u, 0.09, top), p(u, 0, top)];
      if (flip) q.reverse();
      B.stucco.quad(q[0], q[1], q[2], q[3]);
    }
    for (const [out, y0, y1] of [[0.13, -0.62, -0.56], [0.16, -0.3, -0.2], [0.22, -0.09, 0]]) box(B.painted, a - out + 0.09, b + out - 0.09, 0, out, top + y0, top + y1);
  }

  for (const { from, to, out, low, high, cap } of front.bays ?? []) {
    if (!onFace((from + to) / 2)) continue;
    const [a, b] = [Math.max(0, Math.min(at(from), at(to))), Math.min(e.len, Math.max(at(from), at(to)))];
    const both = (m: MeshBuilder, q: V3[]) => { m.quad(q[0], q[1], q[2], q[3]); m.quad(q[3], q[2], q[1], q[0]); };
    const within = openings.filter((o) => at(o.u) > a && at(o.u) < b).map((o) => outline(o));
    plate(B.stucco, [[a, -0.02], [b, -0.02], [b, high], [a, high]], out, within);
    for (const u of [a, b]) both(B.stucco, [p(u, 0, -0.02), p(u, out, -0.02), p(u, out, high), p(u, 0, high)]);
    // Carry each opening's sides out through the bay.
    if (out <= 0.3) for (const ring of within) ring.forEach(([u, y], i) => { const [v, h] = ring[(i + 1) % ring.length]; both(B.painted, [p(u, 0, y), p(v, 0, h), p(v, out, h), p(u, out, y)]); });
    // Two mouldings, each a small step under a larger one.
    for (const [y, deep] of [[low, 0.05], [high, 0.09]]) for (const [y0, y1, o] of [[-0.05, 0.02, deep * 0.55], [0.02, 0.09, deep]]) {
      box(B.painted, a - o, b + o, 0, out + o, y + y0, y + y1);
      under(B.painted, a - o, b + o, 0, out + o, y + y0);
    }
    // The cap leans back to the wall and in from both ends.
    const y = high + 0.09, k = 0.3, foot = [p(a, 0, y), p(a, out + 0.05, y), p(b, out + 0.05, y), p(b, 0, y)], head = [p(a + k, 0, cap), p(a + k, 0.02, cap), p(b - k, 0.02, cap), p(b - k, 0, cap)];
    // One outward face each: a second face behind it catches its own shadow in streaks.
    const inside = new Vector3(...p((a + b) / 2, 0, y));
    for (let i = 0; i < 3; i++) {
      const q = [foot[i], foot[i + 1], head[i + 1], head[i]], v = q.map((c) => new Vector3(...c));
      if (v[1].clone().sub(v[0]).cross(v[3].clone().sub(v[0])).dot(v[0].clone().sub(inside)) < 0) q.reverse();
      B.stucco.quad(q[0], q[1], q[2], q[3]);
    }
  }

  for (const [u0, u1, y0, y1, out] of front.strips ?? []) box(B.stucco, at(u0), at(u1), 0, out, y0, y1 || e.H);

  if (front.porch && onFace((front.porch.from + front.porch.to) / 2)) {
    const { from, to, beam, top, depth } = front.porch, [a, b] = [at(from), at(to)].sort((m, n) => m - n);
    for (const u of [a + 0.24, b - 0.24]) {
      const o = depth - 0.24;
      box(B.painted, u - 0.24, u + 0.24, o - 0.24, o + 0.24, 0, 0.42);
      box(B.painted, u - 0.2, u + 0.2, o - 0.2, o + 0.2, 0.42, 0.5);
      const n = 16, ring = (r: number, y: number) => Array.from({ length: n + 1 }, (_, i): V3 => { const t = (i / n) * Math.PI * 2; return p(u + Math.cos(t) * r, o + Math.sin(t) * r, y); });
      const low = ring(0.17, 0.5), high = ring(0.15, beam);
      for (let i = 0; i < n; i++) B.painted.quad(low[i + 1], low[i], high[i], high[i + 1]);
      for (let i = 0; i < n; i++) B.painted.quad(low[i], low[i + 1], high[i + 1], high[i]);
      box(B.painted, u - 0.22, u + 0.22, o - 0.22, o + 0.22, beam - 0.12, beam);
      under(B.painted, u - 0.22, u + 0.22, o - 0.22, o + 0.22, beam - 0.12);
    }
    box(B.painted, a, b, 0, depth, beam, top);
    under(B.painted, a, b, 0, depth, beam);
    for (const [y0, y1, out] of [[beam + 0.1, beam + 0.17, 0.05], [beam + 0.42, beam + 0.5, 0.07], [top - 0.2, top - 0.1, 0.07], [top - 0.1, top, 0.14]]) {
      box(B.painted, a - out, b + out, 0, depth + out, y0, y1);
      under(B.painted, a - out, b + out, 0, depth + out, y0);
    }
  }

  if (front.balcony && onFace((front.balcony.from + front.balcony.to) / 2)) {
    const { from, to, floor, depth, tiled } = front.balcony, [a, b] = [at(from), at(to)].sort((m, n) => m - n);
    box(B.timberDark, a, b, 0, depth, floor - 0.1, floor);
    box(B.painted, a - 0.04, b + 0.04, 0, depth + 0.05, floor - 0.2, floor - 0.1);
    under(B.painted, a - 0.04, b + 0.04, 0, depth + 0.05, floor - 0.2);
    const beam = e.H - 0.42;
    for (const u of [a + 0.07, b - 0.07]) {
      box(B.timberDark, u - 0.055, u + 0.055, depth - 0.13, depth - 0.02, floor, beam);
      rod(B.timberDark, new Vector3(...p(u, 0.01, floor - 0.95)), new Vector3(...p(u, depth * 0.62, floor - 0.15)), 0.05); // brace under the floor
      box(B.timberDark, u - 0.03, u + 0.03, 0, depth - 0.1, floor + 0.88, floor + 0.94);
      for (let o = 0.1; o < depth - 0.15; o += 0.125) box(B.timberDark, u - 0.016, u + 0.016, o, o + 0.032, floor, floor + 0.88);
    }
    box(B.timberDark, a, b, depth - 0.11, depth - 0.04, floor + 0.88, floor + 0.94);
    for (let u = a + 0.17; u < b - 0.12; u += 0.125) box(B.timberDark, u - 0.016, u + 0.016, depth - 0.09, depth - 0.058, floor, floor + 0.88);
    // The main roof runs on over it.
    box(B.timberDark, a, b, depth - 0.14, depth, beam, beam + 0.14);
    const over = depth + 0.3, y0 = beam + 0.16, y1 = e.H + 0.02;
    const slope = Math.hypot(over, y1 - y0), w = b - a + 0.3;
    const lo = [p(a - 0.15, over, y0), p(b + 0.15, over, y0)], hi = [p(b + 0.15, 0, y1), p(a - 0.15, 0, y1)];
    // Wind the roof so that it faces up, whichever way the face runs.
    B.roof.quadUV(lo[1], lo[0], hi[1], hi[0], [w, 0], [0, 0], [0, slope], [w, slope]);
    B.roof.quadUV(lo[0], lo[1], hi[0], hi[1], [0, 0], [w, 0], [w, slope], [0, slope]);
    const lower = (q: V3): V3 => [q[0], q[1] - 0.05, q[2]];
    B.soffit.quad(lower(lo[0]), lower(lo[1]), lower(hi[0]), lower(hi[1]));
    B.soffit.quad(lower(hi[1]), lower(hi[0]), lower(lo[1]), lower(lo[0]));
    if (tiled) {
      // IMG_3168: open round tile ends, bedded in white mortar, and a post between each pair of doors.
      const ups = front.openings.filter((o) => o.y > floor - 0.3 && o.u > from && o.u < to).map((o) => at(o.u)).sort((m, n) => m - n);
      ups.slice(1).forEach((u, i) => box(B.timberDark, (u + ups[i]) / 2 - 0.05, (u + ups[i]) / 2 + 0.05, depth - 0.12, depth - 0.03, floor, beam));
      box(B.painted, a - 0.15, b + 0.15, over - 0.08, over - 0.02, y0 - 0.09, y0 + 0.02);
      under(B.painted, a - 0.15, b + 0.15, over - 0.08, over - 0.02, y0 - 0.09);
      const pitch = (y1 - y0) / over, count = Math.round((b - a + 0.3) / 0.21), step = (b - a + 0.3) / count;
      for (let i = 0; i < count; i++) {
        const mid = a - 0.15 + (i + 0.5) * step, r = step * 0.47;
        const tile = (k: number, o: number, wall = 0) => { const t = (Math.PI * k) / 8; return p(mid - (r - wall) * Math.cos(t), o, y0 + (over - o) * pitch - 0.02 + (r - wall) * Math.sin(t)); };
        const lip = over + 0.06, back = over - 0.4;
        for (let k = 0; k < 8; k++) for (const q of [
          [tile(k, back), tile(k + 1, back), tile(k + 1, lip), tile(k, lip)],
          [tile(k, back, 0.02), tile(k + 1, back, 0.02), tile(k + 1, lip, 0.02), tile(k, lip, 0.02)],
          [tile(k, lip), tile(k + 1, lip), tile(k + 1, lip, 0.02), tile(k, lip, 0.02)],
        ]) { B.eaveClay.quad(q[0], q[1], q[2], q[3]); B.eaveClay.quad(q[3], q[2], q[1], q[0]); }
      }
    } else box(B.eaveClay, a - 0.15, b + 0.15, over - 0.05, over + 0.03, y0 - 0.07, y0 + 0.05);
  }

  for (const [u, y] of front.lamps) {
    if (!onFace(u)) continue;
    const c = at(u);
    box(B.painted, c - 0.07, c + 0.07, 0, 0.03, y - 0.02, y + 0.34);
    box(B.lantern, c - 0.055, c + 0.055, 0.04, 0.15, y + 0.03, y + 0.27);
    for (const s of [-1, 1]) for (const o of [0.035, 0.145]) box(B.painted, c + s * 0.06 - 0.01, c + s * 0.06 + 0.01, o, o + 0.018, y, y + 0.3);
    box(B.painted, c - 0.085, c + 0.085, 0.02, 0.18, y + 0.29, y + 0.33);
    box(B.painted, c - 0.075, c + 0.075, 0.025, 0.17, y - 0.02, y + 0.02);
    const [x, , z] = p(c, 0.1, 0);
    lanterns.push({ x, y: y + 0.15, z, hanging: false });
  }
}
