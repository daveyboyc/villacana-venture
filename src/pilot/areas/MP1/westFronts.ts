import { DoubleSide, Group, Material, Mesh, ShapeUtils, Vector2, Vector3 } from "three";
import data from "../../../../data/middle_pool_west_fronts.json";
import { REGISTRY } from "../../data/registry";
import { pilotMaterial } from "../../render/materials/common";
import type { Mats } from "../../scene/materials";
import type { P2 } from "../../util/geom";
import { MeshBuilder, type V3 } from "../../util/mesh";
import { gardenFinish } from "./gardenFinish";
import { rod } from "../W1/forms";

interface Opening { kind: string; opening: number[]; sag: number; leaves?: number; ajar?: boolean }
interface Front {
  id: string; corners: number[]; top: number; from?: number; flat?: boolean; openings: Opening[];
  panels?: { u: number[]; y: number[]; out: number; bands: number[] }[];
  windowHood?: { u: number[]; y: number[]; cornice: number; top: number };
  awning?: { u: number[]; y: number; drop: number; out: number };
  column?: { u: number; y: number[] };
  sill?: { u: number[]; y: number };
  doorHoods?: { u: number[]; y: number; rise: number }[];
  railings?: { u: number[]; y: number[]; out: number }[];
  cornice?: { u: number[]; y: number; out: number };
  lanterns?: number[][];
}

const fronts = data.fronts as Front[];
const ring = REGISTRY.find((b) => b.id === data.building)!.ring as P2[];
const corner = (i: number) => ring[i];

/** Metres along a wall from its first corner, height, and distance out towards the pool. */
type Wall = { len: number; at: (u: number, y: number, o: number) => V3 };
function wall([a, b]: number[]): Wall {
  const [ax, az] = corner(a), [bx, bz] = corner(b), len = Math.hypot(bx - ax, bz - az);
  const dx = (bx - ax) / len, dz = (bz - az) / len, s = a < b ? 1 : -1; // the ring keeps the house on one side
  return { len, at: (u, y, o) => [ax + dx * u + dz * s * o, y, az + dz * u - dx * s * o] };
}

const near = (p: P2, a: number, b: number) => {
  const [ax, az] = corner(a), [bx, bz] = corner(b), l2 = (bx - ax) ** 2 + (bz - az) ** 2;
  const t = ((p[0] - ax) * (bx - ax) + (p[1] - az) * (bz - az)) / l2;
  return t > -0.02 && t < 1.02 && Math.hypot(p[0] - ax - t * (bx - ax), p[1] - az - t * (bz - az)) < 0.06;
};
const traced = [...data.fronts, ...data.steps].map((f) => f.corners);
const plainTops = [[44, 45], [53, 55]];

/** Whether a house wall is drawn here instead ("traced"), or keeps its windows under a flat white top ("flat"). */
export function poolWestFront(p: P2, q: P2): "traced" | "flat" | undefined {
  const on = (c: number[]) => near(p, c[0], c[1]) && near(q, c[0], c[1]);
  if (traced.some(on)) return "traced";
  if (plainTops.some(on)) return "flat";
  // The lane at the south gate cuts the corner house, leaving a side wall that starts on its traced front.
  return near(p, 54, 52) && !near(q, 54, 52) && Math.hypot(q[0] - p[0], q[1] - p[1]) > 3 ? "flat" : undefined;
}

/** Climbers photographed on these fronts, as lines on the wall for the shared planting (scene/foliage.ts). */
export const westVines = data.vines.map((v) => {
  const w = wall(v.corners), [x0, , z0] = w.at(0, 0, 0), [x1, , z1] = w.at(0, 0, 1);
  return { ...v, path: v.path.map(([u, y]) => w.at(u, y, 0.06)), out: [x1 - x0, z1 - z0] as P2 };
});

/** Shallow arch: the head of an opening from its right side to its left. */
function head([u0, u1, , crown]: number[], sag: number, inset = 0): [number, number][] {
  const n = 14, c = (u0 + u1) / 2, h = (u1 - u0) / 2;
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = 1 - (2 * i) / n;
    return [c + (h - inset) * t, crown - inset - sag * t * t];
  });
}

export function buildWestFronts(M: Mats) {
  const group = new Group();
  group.name = "MP1-west-fronts";
  const plaster = new MeshBuilder(), white = new MeshBuilder(), timber = new MeshBuilder(), glass = new MeshBuilder();
  const iron = new MeshBuilder(), roof = new MeshBuilder(), clay = new MeshBuilder(), cloth = new MeshBuilder(), pane = new MeshBuilder();

  /** Box in a wall's own metres. */
  const box = (b: MeshBuilder, w: Wall, u0: number, u1: number, o0: number, o1: number, y0: number, y1: number) => {
    const [cx, , cz] = w.at((u0 + u1) / 2, 0, (o0 + o1) / 2), [ax, , az] = w.at(0, 0, 0), [bx, , bz] = w.at(1, 0, 0);
    b.obox(cx, cz, bx - ax, bz - az, u1 - u0, Math.abs(o1 - o0), y0, y1);
    // obox leaves the underside open, and these are seen from below.
    const under = [[u0, o0], [u1, o0], [u1, o1], [u0, o1]].map(([u, o]) => w.at(u, y0, o));
    const [p, q, , r] = under, down = (q[2] - p[2]) * (r[0] - p[0]) - (q[0] - p[0]) * (r[2] - p[2]) < 0;
    if (!down) under.reverse();
    b.quad(under[0], under[1], under[2], under[3]);
  };
  /** A flat outline in the wall's plane, facing the pool. */
  const face = (b: MeshBuilder, w: Wall, outline: number[][], o: number, holes: number[][][] = []) => {
    const all = [outline, ...holes].flat();
    const v = (ps: number[][]) => ps.map(([u, y]) => new Vector2(u, y));
    const n0 = w.at(0, 0, 0), n1 = w.at(0, 0, 1), n: V3 = [n1[0] - n0[0], 0, n1[2] - n0[2]];
    const base = all.map(([u, y]) => b.vertex(w.at(u, y, o), n, u, y));
    for (const [i, j, k] of ShapeUtils.triangulateShape(v(outline), holes.map(v))) {
      const [a, c, d] = [i, j, k].map((t) => new Vector3(...w.at(all[t][0], all[t][1], o)));
      const out = c.sub(a).cross(d.sub(a)).dot(new Vector3(...n)) > 0;
      b.tri(base[i], base[out ? j : k], base[out ? k : j]);
    }
  };
  /** Two-sided strip joining two lines of points (reveals, hoods). */
  const strip = (b: MeshBuilder, one: V3[], two: V3[]) => {
    for (let i = 1; i < one.length; i++) {
      b.quad(one[i - 1], one[i], two[i], two[i - 1]);
      b.quad(two[i - 1], two[i], one[i], one[i - 1]);
    }
  };

  const outlineOf = (p: Opening) => {
    const [u0, u1, y0] = p.opening;
    return [[u0, y0], [u1, y0], ...head(p.opening, p.sag)] as number[][];
  };

  /** Louvred or plain leaves standing in the recess, cut to the arch. */
  const fill = (w: Wall, p: Opening, back: number) => {
    const [u0, u1, y0, crown] = p.opening, mid = (u0 + u1) / 2, half = (u1 - u0) / 2;
    const top = (u: number) => crown - p.sag * ((u - mid) / half) ** 2;
    face(glass, w, outlineOf(p), -back + 0.005);
    if (p.kind === "window") {
      // Small deep window: a brown frame with glass and a clay sill.
      for (const u of [u0, u1 - 0.045]) box(timber, w, u, u + 0.045, -back, -back + 0.05, y0, top(u + 0.02));
      box(timber, w, u0, u1, -back, -back + 0.05, y0, y0 + 0.05);
      box(timber, w, u0, u1, -back, -back + 0.05, crown - p.sag - 0.02, crown - 0.01);
      box(clay, w, u0 - 0.03, u1 + 0.03, -back, 0.03, y0 - 0.045, y0);
      return;
    }
    const n = p.leaves ?? 2, lw = (u1 - u0) / n;
    for (let k = 0; k < n; k++) {
      if (p.ajar && k > 0 && k < n - 1) continue; // the middle leaves stand open in the photo
      if (p.ajar && n === 2 && k === 0) continue;
      const a = u0 + k * lw + 0.008, b = a + lw - 0.016, o = -back + 0.02, t = 0.04;
      const low = Math.min(top(a), top(b));
      // Inferred strap ends on the stiles, with a pull on the inner pair.
      // Keep the hardware inside the reveal, including on the ajar leaves.
      const hinge = k % 2 === 0 ? a + 0.028 : b - 0.028;
      for (const y of [y0 + 0.19, low - 0.2])
        box(iron, w, hinge - 0.015, hinge + 0.015, o + t, o + t + 0.018, y, y + 0.084);
      if (k === n / 2 - 1 && low - y0 > 1.6) {
        const u = b - 0.033;
        box(iron, w, u - 0.017, u + 0.017, o + t, o + t + 0.012, y0 + 0.89, y0 + 1.07);
        box(iron, w, u - 0.012, u + 0.012, o + t + 0.012, o + t + 0.045, y0 + 0.96, y0 + 1);
        box(iron, w, u - 0.13, u + 0.012, o + t + 0.04, o + t + 0.062, y0 + 0.966, y0 + 0.994);
      }
      for (const u of [a, b - 0.06]) box(timber, w, u, u + 0.06, o, o + t, y0 + 0.01, Math.min(top(u), top(u + 0.06)));
      // the arched top rail follows the head
      const arch = Array.from({ length: 7 }, (_, i) => a + ((b - a) * i) / 6);
      face(timber, w, [[a, low - 0.1], [b, low - 0.1], ...arch.slice().reverse().map((u) => [u, top(u)])], o + t);
      const tall = low - y0, rails = tall > 1.6 ? [0.01, tall * 0.42, tall - 0.12] : [0.01, tall * 0.5, tall - 0.12];
      for (const r of rails) box(timber, w, a, b, o, o + t, y0 + r, y0 + r + 0.08);
      for (let y = y0 + 0.12; y < low - 0.1; y += 0.055) box(timber, w, a + 0.05, b - 0.05, o + 0.004, o + t - 0.01, y, y + 0.037);
    }
  };

  /** Moulded plaster course curving over a door. */
  const arched = (w: Wall, u: number[], y: number, rise: number) => {
    const line = (h: number, o: number, grow: number) => Array.from({ length: 17 }, (_, i): V3 => {
      const t = (2 * i) / 16 - 1;
      return w.at((u[0] + u[1]) / 2 + t * ((u[1] - u[0]) / 2 + grow), y + h + rise * (1 - t * t), o);
    });
    for (const [h0, h1, o] of [[0, 0.07, 0.07], [0.07, 0.13, 0.13], [0.13, 0.17, 0.09]]) {
      strip(white, line(h0, o, o), line(h1, o, o));
      strip(white, line(h0, 0, o), line(h0, o, o));
      strip(white, line(h1, 0, o), line(h1, o, o));
    }
  };

  const railing = (w: Wall, u: number[], y: number[], out: number) => {
    const p = (a: number, o: number, h: number) => new Vector3(...w.at(a, h, o));
    box(white, w, u[0], u[1], 0, out + 0.03, y[0] - 0.09, y[0]);
    box(clay, w, u[0] - 0.01, u[1] + 0.01, 0, out + 0.04, y[0], y[0] + 0.02);
    for (const h of [y[0] + 0.08, y[1]]) {
      rod(iron, p(u[0], out, h), p(u[1], out, h), 0.011);
      for (const a of u) rod(iron, p(a, 0, h), p(a, out, h), 0.011);
    }
    const n = Math.round((u[1] - u[0]) / 0.1);
    for (let i = 0; i <= n; i++) {
      const a = u[0] + ((u[1] - u[0]) * i) / n;
      rod(iron, p(a, out, y[0] + 0.02), p(a, out, y[1]), 0.007);
    }
  };

  const lantern = (w: Wall, u: number, y: number) => {
    box(white, w, u - 0.055, u + 0.055, 0, 0.03, y - 0.05, y + 0.42);
    box(pane, w, u - 0.06, u + 0.06, 0.06, 0.18, y + 0.04, y + 0.28);
    for (const a of [-0.065, 0.05]) for (const o of [0.055, 0.17]) box(white, w, u + a, u + a + 0.015, o, o + 0.015, y + 0.02, y + 0.3);
    box(white, w, u - 0.08, u + 0.08, 0.03, 0.2, y + 0.28, y + 0.32);
    box(white, w, u - 0.045, u + 0.045, 0.07, 0.165, y + 0.32, y + 0.38);
    box(white, w, u - 0.075, u + 0.075, 0.03, 0.195, y, y + 0.035);
  };

  for (const f of fronts) {
    const w = wall(f.corners), from = f.from ?? 0;
    const panel = f.panels?.[0];
    // A thickened panel moves the wall's face out, and its openings with it.
    const outOf = (p: Opening) => panel && p.opening[3] < panel.y[1] ? panel.out : 0;
    const bare = f.openings.filter((p) => !outOf(p));
    plaster.seed = 0.4;
    face(plaster, w, [[from, -0.02], [w.len, -0.02], [w.len, f.top], [from, f.top]], 0, bare.map(outlineOf));
    // The top of the wall: flat white, with no tiles.
    // It starts above every opening, so it never fills the head of an arch.
    box(plaster, w, from, w.len, -0.28, -0.005, Math.max(5.6, ...f.openings.map((p) => p.opening[3] + 0.04)), f.top - 0.001);
    if (panel) {
      const inside = f.openings.filter((p) => outOf(p) > 0), [a, b] = panel.u;
      face(plaster, w, [[a, panel.y[0]], [b, panel.y[0]], [b, panel.y[1]], [a, panel.y[1]]], panel.out, inside.map(outlineOf));
      strip(plaster, [w.at(b, panel.y[0], 0), w.at(b, panel.y[1], 0), w.at(a, panel.y[1], 0), w.at(a, panel.y[0], 0)],
        [w.at(b, panel.y[0], panel.out), w.at(b, panel.y[1], panel.out), w.at(a, panel.y[1], panel.out), w.at(a, panel.y[0], panel.out)]);
      for (const y of panel.bands) {
        box(white, w, a, b + 0.05, 0, panel.out + 0.05, y, y + 0.05);
        box(white, w, a, b + 0.03, 0, panel.out + 0.025, y - 0.035, y);
      }
    }
    for (const p of f.openings) {
      const o = outOf(p), back = data.recess, rim = [...outlineOf(p), outlineOf(p)[0]];
      // With a panel the recess stops just in front of the wall behind it.
      const deep = o ? o - 0.012 : back;
      strip(plaster, rim.map(([u, y]) => w.at(u, y, o)), rim.map(([u, y]) => w.at(u, y, o - deep)));
      // Finish recessed thresholds only. The projecting panel already has a foot.
      if (!o && p.opening[2] === data.patio)
        box(clay, w, p.opening[0], p.opening[1], o - deep, o, data.patio, data.patio + 0.009);
      fill({ len: w.len, at: (u, y, d) => w.at(u, y, d + o) }, p, deep);
    }
    if (f.windowHood) {
      const { u: [a, b], y, cornice, top } = f.windowHood, win = f.openings[0].opening;
      for (const [c, d] of [[a, win[0] - 0.03], [win[1] + 0.03, b]]) box(white, w, c, d, 0, 0.06, y[0], y[1]);
      box(white, w, a, b, 0, 0.06, win[3] + 0.05, y[1]);
      box(white, w, a - 0.04, b + 0.04, 0, 0.1, y[1], y[1] + 0.05);
      box(white, w, a - 0.03, b + 0.03, 0, 0.05, y[1] + 0.05, cornice);
      box(white, w, a - 0.17, b + 0.17, 0, 0.22, cornice, cornice + 0.05);
      const low = (c: number, o: number) => w.at(c, cornice + 0.05, o), up = (c: number, o: number) => w.at(c, top, o);
      strip(white, [low(a - 0.13, 0), low(a - 0.13, 0.18), low(b + 0.13, 0.18), low(b + 0.13, 0)], [up(a, 0), up(a, 0.05), up(b, 0.05), up(b, 0)]);
      box(white, w, a - 0.02, b + 0.02, 0, 0.08, top, top + 0.04);
    }
    if (f.awning) {
      const { u: [a, b], y, drop, out } = f.awning, o = panel?.out ?? 0;
      box(white, w, a, b, o, o + 0.12, y - 0.02, y + 0.08);
      const P = (c: number, d: number, h: number) => w.at(c, h, d);
      strip(cloth, [P(a, o + 0.04, y), P(b, o + 0.04, y)], [P(a, o + out, y - drop * 0.5), P(b, o + out, y - drop * 0.5)]);
      // IMG_2245/2678. Hem roller and two arms on the awning housing.
      box(white, w, a, b, o + out - 0.045, o + out, y - drop * 0.5 - 0.045, y - drop * 0.5);
      for (const u of [a + 0.1, b - 0.1])
        rod(white, new Vector3(...P(u, o + 0.06, y - 0.015)), new Vector3(...P(u, o + out - 0.025, y - drop * 0.5 - 0.025)), 0.017);
      const wave = Array.from({ length: 57 }, (_, i) => a + ((b - a) * i) / 56);
      strip(cloth, wave.map((c) => P(c, o + out, y - drop * 0.5)),
        wave.map((c, i) => P(c, o + out, y - drop * 0.82 - 0.07 * Math.abs(Math.sin((i * Math.PI) / 8)))));
    }
    if (f.column) {
      const { u, y: [y0, y1] } = f.column, p = (h: number) => new Vector3(...w.at(u, h, 0.02));
      rod(white, p(y0), p(y1 - 0.1), 0.085, 0.075, 14);
      for (const [h, r] of [[0, 0.1], [y1 - y0 - 0.16, 0.095], [y1 - y0 - 0.08, 0.115]]) rod(white, p(y0 + h), p(y0 + h + 0.05), r, r, 14);
    }
    if (f.sill) box(clay, w, f.sill.u[0], f.sill.u[1], -0.1, 0.05, f.sill.y - 0.05, f.sill.y);
    for (const h of f.doorHoods ?? []) {
      arched(w, h.u, h.y, h.rise);
      const door = f.openings[f.openings.length - 1].opening;
      for (const [c, d] of [[h.u[0] + 0.06, door[0] - 0.04], [door[1] + 0.04, h.u[1] - 0.06]]) box(white, w, c, d, 0, 0.045, data.patio, h.y + 0.02);
    }
    for (const r of f.railings ?? []) railing(w, r.u, r.y, r.out);
    if (f.cornice) {
      const { u: [a, b], y, out } = f.cornice;
      for (const [h, o] of [[0, 0.06], [0.06, 0.12], [0.34, 0.08], [0.4, 0.15]]) box(white, w, a, b, 0, out + o - 0.06, y + h, y + h + 0.06);
    }
    for (const [u, y] of f.lanterns ?? []) lantern({ len: w.len, at: (a, h, o) => w.at(a, h, o + (panel?.out ?? 0)) }, u, y);
  }

  // Where one front steps back from the next, the higher house's side carries on above the lower roof.
  for (const s of data.steps) {
    const w = wall(s.corners);
    face(plaster, w, [[0, -0.02], [w.len, -0.02], [w.len, s.top], [0, s.top]], 0);
    const deep = s.corners[0] === 50 ? [0, 2.6] : s.corners[0] === 48 ? [-1.9, w.len] : [0, 1.2];
    box(plaster, w, deep[0], deep[1], -0.26, -0.002, 5.6, s.top - 0.002);
  }

  {
    // The corner beside the gate: solid down to the ground in the gap, and raised over the lower wall behind it.
    const { u: [a, b], deep, top, over } = data.corner, w = wall([54, 52]);
    box(plaster, w, a, b, -over.from, -0.004, -0.02, top - 0.002);
    box(plaster, w, a, b, -deep, -over.from, over.y, top - 0.002);
  }

  // Timber balcony under a tiled roof.
  {
    const b = data.balcony, w = wall(b.corners), [u0, u1] = b.u, p = (u: number, y: number, o: number) => new Vector3(...w.at(u, y, o));
    const inner = -0.68;
    box(white, w, u0, u1, inner, b.out + 0.06, b.deck[0], b.deck[1]);
    box(white, w, u0 - 0.02, u1 + 0.02, 0.02, b.out + 0.1, b.deck[1] - 0.06, b.deck[1] - 0.005);
    // Timber shoes and tapered knees at the post/beam junctions.
    for (const [i, u] of b.posts.entries()) {
      box(timber, w, u - 0.067, u + 0.067, b.out - 0.118, b.out + 0.018, b.deck[1], b.deck[1] + 0.14);
      for (const sign of [-1, 1]) {
        if (i + sign < 0 || i + sign >= b.posts.length) continue;
        rod(timber, p(u, b.beam - 0.34, b.out - 0.05), p(u + sign * 0.32, b.beam + 0.015, b.out - 0.05), 0.038, 0.044, 4);
      }
      box(timber, w, u - 0.05, u + 0.05, b.out - 0.1, b.out, b.deck[1], b.beam);
      box(timber, w, u - 0.18, u + 0.18, b.out - 0.095, b.out - 0.005, b.beam - 0.09, b.beam);
      box(timber, w, u - 0.11, u + 0.11, b.out - 0.095, b.out - 0.005, b.beam - 0.17, b.beam - 0.09);
    }
    box(timber, w, u0 - 0.05, u1 + 0.05, b.out - 0.12, b.out + 0.02, b.beam, b.beam + 0.13);
    box(timber, w, u0, u1, b.out - 0.09, b.out - 0.01, b.rail - 0.06, b.rail);
    box(timber, w, u0, u1, b.out - 0.08, b.out - 0.02, b.deck[1] + 0.07, b.deck[1] + 0.12);
    for (let u = u0 + 0.13; u < u1 - 0.05; u += 0.135) box(timber, w, u - 0.02, u + 0.02, b.out - 0.07, b.out - 0.03, b.deck[1] + 0.1, b.rail - 0.04);
    for (const u of [u0 + 0.03, u1 - 0.03]) {
      box(timber, w, u - 0.03, u + 0.03, 0, b.out - 0.05, b.rail - 0.06, b.rail);
      box(timber, w, u - 0.05, u + 0.05, inner, b.out, b.beam, b.beam + 0.13);
      for (let o = 0.1; o < b.out - 0.12; o += 0.135) box(timber, w, u - 0.02, u + 0.02, o, o + 0.04, b.deck[1], b.rail - 0.04);
    }
    for (const u of b.braces) rod(timber, p(u, b.braceFoot, inner + 0.03), p(u, b.deck[0] + 0.02, 0.1), 0.05, 0.05, 6);

    const r = b.roof, [a, c] = r.u, [o1, low] = r.eave, o0 = inner - 0.02;
    const slope = Math.hypot(o1 - o0, r.ridge - low), P = (u: number, o: number, y: number): V3 => w.at(u, y, o);
    // Barrel tiles as real half-rounds, so the eave reads as tile ends from the garden.
    const pitch = 0.21, n = Math.round((c - a) / pitch), rows = 7;
    for (let i = 0; i < n; i++) {
      const u = a + ((i + 0.5) * (c - a)) / n;
      for (let k = 0; k < rows; k++) {
        const t0 = k / rows, t1 = (k + 1.12) / rows;
        const q = (t: number, lift: number) => p(u, low + (r.ridge - low) * t + lift, o1 + (o0 - o1) * t);
        roof.seed = (i * 7 + k * 13) % 17 / 17;
        rod(roof, q(t0, 0.05), q(Math.min(1, t1), 0.02), 0.088, 0.07, 10);
      }
    }
    roof.quadUV(P(a, o1, low), P(c, o1, low), P(c, o0, r.ridge), P(a, o0, r.ridge), [0, 0], [c - a, 0], [c - a, slope], [0, slope]);
    roof.quadUV(P(c, o1, low), P(a, o1, low), P(a, o0, r.ridge), P(c, o0, r.ridge), [0, 0], [c - a, 0], [c - a, slope], [0, slope]);
    strip(white, [P(a, o1 - 0.04, low - 0.03), P(c, o1 - 0.04, low - 0.03)], [P(a, inner, b.beam + 0.1), P(c, inner, b.beam + 0.1)]);
    box(white, w, a, c, o1 - 0.08, o1 - 0.02, low - 0.09, low);
    for (const u of [a, c]) strip(white, [P(u, o1 - 0.02, low - 0.09), P(u, o0, low - 0.09)], [P(u, o1 - 0.02, low), P(u, o0, r.ridge)]);
    rod(roof, p(a, r.ridge + 0.03, o0 + 0.04), p(c, r.ridge + 0.03, o0 + 0.04), 0.1, 0.1, 10);
  }

  gardenFinish(group, white, clay, timber);

  const canvas = pilotMaterial({
    key: "west-awning",
    translucency: true,
    surface: `
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  s.albedo=vec3(.80,.76,.68)*(.95+.06*vnoise(wp*120.));
  s.trans=.2; s.rough=.9;
  return s;
}`,
  });
  canvas.side = DoubleSide;
  // Old clay: each tile its own ochre, orange or lichen brown (IMG_2245, IMG_2679).
  const tiles = pilotMaterial({
    key: "west-tiles",
    surface: `
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float patchy=vnoise(wp*7.), grain=vnoise(wp*60.);
  vec3 clay=mix(vec3(.62,.37,.16),vec3(.52,.23,.10),smoothstep(.35,.75,vPSeed));
  clay=mix(clay,vec3(.70,.50,.27),smoothstep(.8,.95,vPSeed));
  s.albedo=mix(clay,vec3(.27,.20,.13),.55*smoothstep(.55,.85,patchy))*(.88+.2*grain);
  s.rough=.92; s.height=grain*.002;
  return s;
}`,
  });
  const add = (name: string, b: MeshBuilder, m: Material, casts = true) => {
    if (!b.idx.length) return;
    const mesh = new Mesh(b.build(), m);
    mesh.name = "MP1-west-" + name;
    mesh.userData.walkSolid = b === plaster;
    mesh.castShadow = casts;
    mesh.receiveShadow = true;
    group.add(mesh);
  };
  add("walls", plaster, M.stucco);
  add("mouldings", white, M.painted);
  add("shutters", timber, M.timber);
  add("glass", glass, M.glass, false);
  add("iron", iron, M.ironBlack);
  add("tiles", roof, tiles);
  add("sills", clay, M.terracotta);
  add("awning", cloth, canvas);
  add("lanterns", pane, M.glass, false);
  return group;
}
