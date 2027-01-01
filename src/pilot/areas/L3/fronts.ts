import passage from "../../../../data/south_pool_passage.json";
import { passageAt } from "../../../south-pool-passage";
import { courtPlanting } from "./frontPlanting";
import { streetTiles } from "./westFinish";
import * as T from "three";
import clipping from "polygon-clipping";
import { shutters } from "../../../../data/south_pool_garden.json";
import plan from "../../../../data/south_pool_fronts.json";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { pointInRing } from "../../../geom";
import type { Skeleton, SkeletonBuilding, Vec2 } from "../../../types";
import * as K from "./frontKit";
import { axes, edge, type Axes, type FrontKit, type Opening, type Range } from "./frontKit";

/**
 * The houses round the south pool as photographed (data/south_pool_fronts.json): walls with real
 * openings, joinery set back in them, and roofs, terraces and balconies at their photographed
 * heights. The registry footprint stays; the face of each wall is on its footprint edge.
 */
type Hood = { s: Range; y: number; h?: number; out?: number };
type Rail = { finish?: "iron" | "timber"; s: Range; out: number; y: Range; ends?: string[]; slab?: number };
type Lamp = { s: number; out: number; y: number; style: string };
type Block = {
  id: string; s: Range; out: number; top: number; openings: Opening[]; parapet?: boolean; band?: number; columns?: number[];
  finials?: number[]; hoods?: Hood[]; side?: { at: string; openings: Opening[] }; step?: { s: Range; out: number; h: number };
};
type Wall = {
  id: string; building: string; edge: number; ground?: number; top: number; from?: number; to?: number; setback?: number; blockDepth?: number;
  terrace?: boolean; parapet?: boolean; openings: Opening[]; blocks?: Block[]; hoods?: Hood[]; railings?: Rail[]; lanterns?: Lamp[];
  columns?: { s: number; out: number; y: Range; r: number }[]; bands?: { s: Range; y: Range; out: number }[]; cornices?: Hood[];
  slabs?: { s: Range; out: number; y: Range }[]; finials?: { s: number; out: number; y: number }[]; awnings?: { s: Range; out: number; y: number }[];
  roofs?: { s: Range; eave: Range; ridge: Range }[]; niche?: { s: Range; foot: number; spring: number; crown: number };
  grilles?: { s: Range; y: Range; out: number }[]; bays?: { s: Range; out: number; top: number }[]; gate?: { s: Range; top: number };
  chimney?: { s: Range; depth: number; top: number }; timber?: { posts: number[]; out: number; y: Range; rail: number };
  beam?: { s: Range; out: number; y: Range }; archHoods?: { s: Range; spring: number; crown: number }[];
  penthouse?: { s: Range; depth: Range; top: number };
};
const walls = plan.walls as unknown as Wall[];
const levels: Record<string, number> = { ...plan.ground };
for (const wall of walls) if (wall.ground !== undefined) levels[wall.building] = wall.ground;
const { terrace, turret } = plan;
export const FRONT_BUILDINGS = Object.keys(levels);

const SKIN = 0.24; // thickness of the wall in front of the solid block: the openings are cut through it
const RECESS = 0.17;
const FIRST = 2.85; // first floor above the ground outside
const DEPTH = 5; // how far back a block of roof runs from its wall: estimated, no photo from above
const FOOT = -0.75; // walls run on below the lawn

const rect = (f: Axes, s: Range, out: Range): Vec2[] => [f.at(s[0], out[0]), f.at(s[1], out[0]), f.at(s[1], out[1]), f.at(s[0], out[1])];
const span = (w: Wall, f: Axes): Range => [w.from ?? 0, w.to ?? f.length];

/** The corner terrace's two walls meet at footprint corner 74; the main block's side wall is parallel, from corner 0. */
function terraceAxes(b: SkeletonBuilding) {
  const sea = axes(b.ring[74], b.ring[73], b.ring), a = sea.at(0, 0), c = b.ring[0], e = sea.at(1, 0);
  const side = axes(c, [c[0] + (e[0] - a[0]) * 4, c[1] + (e[1] - a[1]) * 4], b.ring);
  // Point the side wall's axis out over the terrace, whichever side the footprint test chose.
  const over = sea.at(0, 0.5), s = side.at(0, 1), dot = (over[0] - a[0]) * (s[0] - c[0]) + (over[1] - a[1]) * (s[1] - c[1]);
  return { sea, side: dot > 0 ? side : { ...side, at: (x: number, o: number) => side.at(x, -o), matrix: (y: number) => side.matrix(y).multiply(new T.Matrix4().makeScale(1, 1, -1)) } };
}
const circle = (r: number): Vec2[] => Array.from({ length: 48 }, (_, i) => {
  const a = (i / 48) * Math.PI * 2;
  return [turret.centre[0] + Math.sin(a) * r, turret.centre[1] - Math.cos(a) * r];
});

type Poly = Vec2[][];
type Solid = { polys: Poly[]; y: Range };
/** The solid blocks behind the fronts, heights above the ground at the wall. `ground` is left out for the arcade house, whose ground floor is cut elsewhere. */
export function frontMassing(b: SkeletonBuilding): { solids: Solid[]; skins: Vec2[][]; } {
  const whole: Poly = [b.ring, ...(b.holes ?? [])];
  const own = walls.filter((w) => w.building === b.id), skins: Vec2[][] = [], regions: { area: Vec2[]; top: number }[] = [];
  for (const w of own) {
    const f = edge(b, w.edge), s = span(w, f), face = -(w.setback ?? 0);
    // The block keeps the last 8 cm at each end and laps 1 cm into the panel's back, so the building's own corners stay
    // whole. Panel and block met edge to edge there, and showed as dashed lines of light; 2 cm still did from 14 m away.
    skins.push(rect(f, s, [face, 0.05]), rect(f, [s[0] + 0.08, s[1] - 0.08], [face - SKIN + 0.01, 0.05]));
    if (!w.terrace) regions.push({ area: rect(f, s, [-(w.blockDepth ?? DEPTH), 0.05]), top: w.roofs ? w.roofs[0].eave[1] - 0.08 : w.top });
  }
  const solids: Solid[] = [];
  const cut = (area: Poly, away: Vec2[][]) => clipping.difference([area], ...away.map((r) => [[r]] as Poly[])) as Poly[];
  let upper: Vec2[][] = [...regions.map((r) => r.area), ...skins];
  const extra: Vec2[][] = [];
  if (b.id === turret.building) {
    const { sea, side } = terraceAxes(b), stair = terrace.stair;
    const deck = rect(sea, [-0.2, terrace.width], [-terrace.depth, 0.2]);
    const well = rect(side, [terrace.sideWall.to, terrace.width], [stair.out[1], 0.05]);
    const sideSkin = rect(side, [0, terrace.sideWall.to], [-SKIN, 0.05]);
    const back = rect(sea, [terrace.width, terrace.backBlock.to], [-terrace.backBlock.depth, 1.2]);
    extra.push(deck, well, sideSkin, circle(turret.radius + 0.06));
    regions.push({ area: back, top: terrace.backBlock.top });
    upper = [...upper, back, ...extra];
  }
  const round = b.id === turret.building ? [circle(turret.radius + 0.06)] : [];
  solids.push({ polys: cut(whole, [...skins, ...round]), y: [-2, FIRST] });
  solids.push({ polys: cut(whole, upper), y: [FIRST, 6] });
  for (const r of regions) {
    const area = clipping.intersection([whole], [[r.area]]) as Poly[];
    solids.push({ polys: area.flatMap((p) => cut(p, [...skins, ...extra])), y: [FIRST, r.top] });
  }
  for (const w of own) if (w.penthouse) {
    const f = edge(b, w.edge), p = w.penthouse;
    solids.push({ polys: [[rect(f, p.s, [-p.depth[1], -p.depth[0]])]], y: [5.9, p.top] });
  }
  if (round.length) solids.push({ polys: [[circle(turret.radius - 0.34)]], y: [-2, turret.wallTop] });
  return { solids, skins };
}
export function massingGeometry(solids: Solid[], lift: number): T.BufferGeometry {
  const v = (r: Vec2[]) => r.map(([x, z]) => new T.Vector2(x, -z));
  return mergeGeometries(solids.flatMap(({ polys, y }) => polys.map((poly) => {
    const shape = new T.Shape(v(poly[0]));
    shape.holes = poly.slice(1).map((h) => new T.Path(v(h)));
    return new T.ExtrudeGeometry(shape, { depth: y[1] - y[0], bevelEnabled: false }).rotateX(-Math.PI / 2).translate(0, y[0] + lift, 0);
  })))!;
}

function buildBlock(kit: FrontKit, b: Block) {
  const thick = 0.2, face = b.columns ? b.out - 0.1 : b.out, [s0, s1] = b.s;
  K.panel(kit, b.s, [FOOT, b.top], face, thick, b.openings);
  for (const o of b.openings) K.joinery(kit, o, face, RECESS);
  // Side walls, with an opening where a photo shows one, and the flat top.
  const sideOpenings = b.side?.openings ?? [];
  const side = (s: number, inward: 1 | -1, openings: Opening[]) => {
    if (!openings.length) return kit.box("white", inward > 0 ? [s, s + thick] : [s - thick, s], [FOOT, b.top], [-0.02, face - thick]);
    const saved = (kit as unknown as { frame: T.Matrix4 }).frame;
    // The side's own axes: along runs out from the house wall, z faces away from the block.
    const turn = new T.Matrix4().makeBasis(new T.Vector3(0, 0, 1), new T.Vector3(0, 1, 0), new T.Vector3(-inward, 0, 0)).setPosition(s, 0, 0);
    kit.on(saved.clone().multiply(turn));
    K.panel(kit, [-0.02, face - thick], [FOOT, b.top], 0, thick, openings);
    for (const o of openings) K.joinery(kit, o, 0, RECESS);
    kit.on(saved);
  };
  side(s0, 1, b.side?.at === "start" ? sideOpenings : []);
  side(s1, -1, b.side?.at === "end" ? sideOpenings : []);
  kit.box("white", [s0 + 0.01, s1 - 0.01], [b.top - 0.12, b.top - 0.01], [-0.02, b.out - 0.02]);
  if (b.parapet) {
    K.band(kit, b.s, [b.top - 0.1, b.top + 0.02], b.out, 0.09);
    const low = b.band ?? b.top - 0.42;
    K.band(kit, b.s, [low, low + 0.08], b.out, 0.06);
    for (const [s, inward] of [[s0, -1], [s1, 1]] as const) for (const [y0, y1, k] of [[b.top - 0.06, b.top + 0.02, 0.09], [low + 0.02, low + 0.08, 0.06]])
      kit.box("white", inward < 0 ? [s - k, s] : [s, s + k], [y0, y1], [0, b.out]);
  }
  for (const s of b.finials ?? []) K.finial(kit, s, b.top + 0.02, b.out - 0.16);
  // Corner strips and the thicker foot of the wall (IMG_2645, left).
  if (b.finials) for (const s of [[s0, s0 + 0.36], [s1 - 0.36, s1]] as Range[]) {
    kit.box("white", s, [FOOT, b.top - 0.42], [b.out, b.out + 0.05]);
    kit.box("white", [s[0] - 0.05, s[1] + 0.05], [FOOT, 0.5], [b.out - 0.3, b.out + 0.1]);
  }
  for (const h of b.hoods ?? []) K.hood(kit, h.s, h.y, h.h ?? 0.35, b.out, h.out);
  for (const s of b.columns ?? []) K.column(kit, s, b.out + 0.01, [0.05, 1.98], 0.085);
  if (b.step) kit.box("white", b.step.s, [FOOT, b.step.h], [0, b.step.out]);
}

function railRun(r: Rail, back: number): Range[] {
  const run: Range[] = [[r.s[0], r.out], [r.s[1], r.out]];
  if (r.ends?.includes("start")) run.unshift([r.s[0], back]);
  if (r.ends?.includes("end")) run.push([r.s[1], back]);
  return run;
}

function buildWall(kit: FrontKit, w: Wall, f: Axes) {
  const [s0, s1] = span(w, f), trim = w.setback ? 0.004 : 0.006, s: Range = [s0 + trim, s1 - trim], face = -(w.setback ?? 0); // the block fills the ends
  const holes: Opening[] = [...w.openings];
  if (w.niche) {
    // A shallow sunk panel: the front few centimetres of the wall have the wider opening.
    const n = { ...w.niche, kind: "open", leaves: 1 } as Opening;
    const outside = holes.filter((o) => o.s[1] < n.s[0] || o.s[0] > n.s[1] || o.crown < n.foot);
    K.panel(kit, s, [FOOT, w.top], face, 0.05, [n, ...outside]);
    K.panel(kit, s, [FOOT, w.top], face - 0.05, SKIN - 0.05, holes);
  } else K.panel(kit, s, [FOOT, w.top], face, SKIN, holes);
  for (const o of holes) {
    K.joinery(kit, o, face, RECESS);
    // Clay tile sills under the windows and the arcade's shutters.
    if (o.foot > 0.3 && o.kind !== "open") {
      const sill = new T.BoxGeometry(o.s[1] - o.s[0], 0.03, RECESS + 0.05).translate((o.s[0] + o.s[1]) / 2, o.foot + 0.012, face - RECESS / 2 + 0.02).toNonIndexed();
      const n = sill.getAttribute("position").count;
      sill.setAttribute("color", new T.BufferAttribute(new Float32Array(n * 3).map((_, i) => [0.36, 0.11, 0.06][i % 3]), 3));
      kit.put("tile", sill);
    }
  }
  if (w.parapet) K.band(kit, s, [w.top - 0.26, w.top + 0.02], face, 0.08);
  for (const b of w.bays ?? []) {
    const back = w.openings.filter((o) => o.kind === "open");
    K.panel(kit, b.s, [FOOT, b.top], b.out, b.out - 0.001, back);
  }
  for (const b of w.blocks ?? []) buildBlock(kit, b);
  for (const p of w.slabs ?? []) {
    kit.box("white", p.s, [p.y[0] + 0.12, p.y[1]], [face - 0.01, p.out]);
    // The slab's moulded underside steps back to the wall.
    kit.box("white", [p.s[0] + 0.05, p.s[1] - 0.05], [p.y[0] + 0.05, p.y[0] + 0.12], [face - 0.01, p.out - 0.06]);
    kit.box("white", [p.s[0] + 0.11, p.s[1] - 0.11], [p.y[0], p.y[0] + 0.05], [face - 0.01, p.out - 0.13]);
  }
  for (const c of w.columns ?? []) K.column(kit, c.s, c.out, c.y, c.r);
  for (const b of w.bands ?? []) kit.box("white", b.s, b.y, [face - 0.01, b.out]);
  for (const c of w.cornices ?? []) {
    K.band(kit, c.s, [c.y, c.y + 0.1], face, 0.09);
    K.band(kit, c.s, [c.y + c.h! - 0.02, c.y + c.h! + 0.1], face, 0.13);
  }
  for (const h of w.hoods ?? []) K.hood(kit, h.s, h.y, h.h ?? 0.35, face, h.out);
  for (const h of w.archHoods ?? []) K.archHood(kit, h.s, h.spring, h.crown, face);
  for (const r of w.railings ?? []) {
    if (r.slab) kit.box("white", [r.s[0] - 0.05, r.s[1] + 0.05], [r.y[0] - r.slab, r.y[0]], [face, r.out + 0.05]);
    K.railing(kit, r.finish ?? "iron", railRun(r, face), r.y);
  }
  for (const n of w.finials ?? []) K.finial(kit, n.s, n.y, n.out);
  for (const l of w.lanterns ?? []) K.lantern(kit, l.s, l.y, l.out, l.style);
  for (const a of w.awnings ?? []) K.awning(kit, a.s, a.y, a.out);
  for (const r of w.roofs ?? []) K.tileRoof(kit, r.s, r.eave, r.ridge);
  for (const g of w.grilles ?? []) {
    // A window cage standing on the wall: bars to the front and sides, a rail at each window line.
    K.railing(kit, "iron", [[g.s[0], face], [g.s[0], g.out], [g.s[1], g.out], [g.s[1], face]], g.y, { spacing: 0.13, bar: 0.02 });
    for (const y of [0.3, 0.72]) kit.box("iron", g.s, [g.y[0] + (g.y[1] - g.y[0]) * y, g.y[0] + (g.y[1] - g.y[0]) * y + 0.02], [g.out - 0.01, g.out + 0.012]);
  }
  if (w.beam) kit.box("white", w.beam.s, w.beam.y, [face - 0.01, w.beam.out]);
  if (w.timber) K.timberBalcony(kit, w.timber.posts, w.timber.out, w.timber.y, w.timber.rail, face);
  if (w.chimney) {
    const c = w.chimney, mid = (c.s[0] + c.s[1]) / 2, z = -c.depth / 2 + 0.015, half = (c.s[1] - c.s[0]) / 2;
    kit.box("white", c.s, [FIRST, c.top], [-c.depth, 0.03]);
    // Vented cap: little piers, dark between them, under a hipped lid.
    kit.box("dark", [c.s[0] + 0.05, c.s[1] - 0.05], [c.top, c.top + 0.15], [-c.depth + 0.05, -0.02]);
    for (const x of [-1, -0.34, 0.34, 1]) for (const d of [-1, -0.34, 0.34, 1]) if (Math.abs(x) === 1 || Math.abs(d) === 1)
      kit.box("white", [mid + x * (half - 0.05) - 0.05, mid + x * (half - 0.05) + 0.05], [c.top, c.top + 0.15], [z + d * (c.depth / 2 - 0.05) - 0.05, z + d * (c.depth / 2 - 0.05) + 0.05]);
    kit.box("white", [mid - half - 0.12, mid + half + 0.12], [c.top + 0.15, c.top + 0.22], [z - c.depth / 2 - 0.12, z + c.depth / 2 + 0.12]);
    kit.put("white", new T.CylinderGeometry(half * 0.95, half * 1.55, 0.2, 4).rotateY(Math.PI / 4).translate(mid, c.top + 0.32, z));
  }
  if (w.gate) {
    // Green iron gate (IMG_2978, 2645): a barred head fixed in the arch, a fixed side leaf, and two leaves standing open.
    const o = w.openings.find((x) => x.kind === "open")!, z = 0.05, g = w.gate, bar = 0.03;
    kit.box("ironGreen", g.s, [g.top, g.top + 0.05], [z - 0.02, z + 0.02]);
    const n = 22, step = (g.s[1] - g.s[0]) / n;
    for (let i = 1; i < n; i++) {
      const x = g.s[0] + i * step, top = K.headAt(o, x);
      if (top > g.top + 0.06) kit.box("ironGreen", [x - 0.009, x + 0.009], [g.top, top], [z - 0.009, z + 0.009]);
    }
    for (const x of [g.s[0] + 0.33, g.s[1] - 0.33]) kit.box("ironGreen", [x - bar, x + bar], [0, g.top], [z - bar, z + bar]);
    for (const [a, c] of [[g.s[0] + 0.02, g.s[0] + 0.33], [g.s[1] - 0.33, g.s[1] - 0.02]]) K.railing(kit, "ironGreen", [[a, z], [c, z]], [0.02, 1.55], { knops: false });
    for (const [x, dir] of [[g.s[0] + 0.3, -0.1], [g.s[1] - 0.3, 0.1]]) {
      K.railing(kit, "ironGreen", [[x, z], [x + dir, z + 0.95]], [0.03, g.top], { knops: false, bar: 0.02 });
      K.railing(kit, "ironGreen", [[x, z], [x + dir, z + 0.95]], [0.75, 0.95], { knops: false, spacing: 0.9 });
    }
  }
}

/** The one-storey corner: side wall of the main block above it and the outside stair to the roof. */
function buildTerrace(kit: FrontKit, b: SkeletonBuilding, ground: number) {
  const { side } = terraceAxes(b), w = terrace.sideWall, st = terrace.stair, openings = w.openings as unknown as Opening[];
  kit.on(side.matrix(ground));
  K.panel(kit, [0, w.to], [FIRST - 0.05, w.top], 0, SKIN, openings);
  for (const o of openings) K.joinery(kit, o, 0, RECESS);
  for (const h of w.hoods) K.hood(kit, h.s as Range, h.y, h.h, 0);
  const n = 17, run = (st.out[0] - st.out[1]) / n, rise = (st.y[1] - st.y[0]) / n;
  for (let i = 0; i < n; i++)
    kit.box("white", st.s as Range, [st.y[0] - 0.05, st.y[0] + (i + 1) * rise], [st.out[0] - (i + 1) * run, st.out[0] - i * run]);
  const x = st.s[0] + 0.04, height = 0.9;
  for (let i = 0; i <= n; i++) {
    const z = st.out[0] - i * run, y = st.y[0] + i * rise;
    kit.box("timber", [x - 0.012, x + 0.012], [y, y + height], [z - 0.012, z + 0.012]);
  }
  const length = Math.hypot(st.out[0] - st.out[1], st.y[1] - st.y[0]), tilt = Math.atan2(st.y[1] - st.y[0], st.out[0] - st.out[1]);
  for (const h of [0.12, height]) kit.put("timber", new T.BoxGeometry(0.035, 0.035, length).rotateX(tilt).translate(x, (st.y[0] + st.y[1]) / 2 + h, (st.out[0] + st.out[1]) / 2));
}

/** The round tiled turret: arched bays between slim columns on both floors. */
function buildTurret(kit: FrontKit, ground: number) {
  const r = turret.radius, [cx, cz] = turret.centre, rad = Math.PI / 180;
  const from = 33, to = 237, posts = turret.columns.map((a) => (a + 360) % 360).sort((a, b) => a - b);
  const pier = 0.075 / r / rad;
  const at = (a: number, d: number, y: number) => new T.Vector3(cx + Math.sin(a * rad) * d, ground + y, cz - Math.cos(a * rad) * d);
  const bays = posts.map((p, i) => [p + pier, Math.min((posts[i + 1] ?? 999) - pier, 233)]).filter(([a, b]) => b - a > 8);
  const pos: number[] = [];
  const quad = (a: T.Vector3, b: T.Vector3, c: T.Vector3, d: T.Vector3) => { for (const p of [a, b, c, a, c, d]) pos.push(p.x, p.y, p.z); };
  // As with the straight walls, `arch` works in metres along the bay.
  const arch = ([a, b]: number[], l: { foot: number; spring: number; crown: number }): Opening => ({ s: [0, (b - a) * rad * r], foot: l.foot, spring: l.spring, crown: l.crown, leaves: 2, kind: "shutters" });
  const cuts = [from, to];
  for (const [a, b] of bays) for (let i = 0; i <= 14; i++) cuts.push(a + ((b - a) * i) / 14);
  for (let a = from; a < to; a += 4) cuts.push(a);
  cuts.sort((a, b) => a - b);
  const inner = r - 0.22;
  for (let i = 1; i < cuts.length; i++) {
    const [a, b] = [cuts[i - 1], cuts[i]];
    if (b - a < 0.01) continue;
    const bay = bays.find((q) => a >= q[0] - 0.005 && b <= q[1] + 0.005);
    const face = (y0: [number, number], y1: [number, number]) => quad(at(a, r, y0[0]), at(b, r, y0[1]), at(b, r, y1[1]), at(a, r, y1[0]));
    if (!bay) { face([FOOT, FOOT], [turret.wallTop, turret.wallTop]); continue; }
    let base: [number, number] = [FOOT, FOOT];
    for (const l of [turret.lower, turret.upper]) {
      const o = arch(bay, l), h = [a, b].map((x) => K.headAt(o, (x - bay[0]) * rad * r)) as [number, number];
      face(base, [l.foot, l.foot]);
      quad(at(a, r, l.foot), at(b, r, l.foot), at(b, inner, l.foot), at(a, inner, l.foot));
      quad(at(a, inner, h[0]), at(b, inner, h[1]), at(b, r, h[1]), at(a, r, h[0]));
      base = h;
    }
    face(base, [turret.wallTop, turret.wallTop]);
  }
  for (const bay of bays) for (const l of [turret.lower, turret.upper]) for (const a of bay) {
    const y: Range = [l.foot, l.spring], p = [at(a, r, y[0]), at(a, inner, y[0]), at(a, inner, y[1]), at(a, r, y[1])];
    if (a === bay[0]) quad(p[1], p[0], p[3], p[2]); else quad(p[0], p[1], p[2], p[3]);
  }
  const skin = new T.BufferGeometry();
  skin.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  // Outward normals whichever way the quads were wound.
  const v = skin.getAttribute("position") as T.BufferAttribute, p = [0, 1, 2].map(() => new T.Vector3());
  for (let i = 0; i < v.count; i += 3) {
    p.forEach((q, k) => q.fromBufferAttribute(v, i + k));
    const n = p[1].clone().sub(p[0]).cross(p[2].clone().sub(p[0])), out = p[0].clone().setY(0).sub(new T.Vector3(cx, 0, cz));
    // Ledges face up and arch heads face down; everything else faces out.
    const ledge = [turret.lower.foot, turret.upper.foot].some((y) => p.every((q) => Math.abs(q.y - ground - y) < 0.001));
    const wrong = Math.abs(n.y) < n.length() * 0.3 ? n.dot(out) < -1e-6 * out.length() : n.y > 0 !== ledge;
    if (wrong) for (const k of [0, 1, 2]) { const q = p[[0, 2, 1][k]]; v.setXYZ(i + k, q.x, q.y, q.z); }
  }
  skin.computeVertexNormals();
  kit.on(new T.Matrix4());
  kit.put("white", skin);
  // Solid floors behind the shutters on both storeys: no lawn inside the foot of the tower.
  for (const [low, high] of [[FOOT, turret.lower.foot], [FIRST, turret.upper.foot]])
    kit.put("white", new T.CylinderGeometry(r - 0.1, r - 0.1, high - low - 0.002, 48).translate(cx, ground + (low + high) / 2 - 0.001, cz));
  // Sill and eaves mouldings, and the top of the wall under the tiles.
  const start = (180 - to) * rad, sweep = (to - from) * rad;
  const ring = (y0: number, y1: number, d: number) => kit.put("white", new T.CylinderGeometry(r + d, r + d, y1 - y0, 60, 1, true, start, sweep).translate(cx, ground + (y0 + y1) / 2, cz));
  for (const [y0, y1, d] of [[2.93, 3.0, 0.05], [3.0, 3.07, 0.09], [3.07, 3.19, 0.13], [turret.wallTop - 0.28, turret.wallTop - 0.2, 0.05], [turret.wallTop - 0.2, turret.wallTop, 0.11]]) ring(y0, y1, d);
  for (const a of posts.filter((a) => a > from + 5 && a < to - 5)) for (const l of [turret.lower, turret.upper]) {
    const q = at(a, r - 0.06, 0);
    kit.on(new T.Matrix4().makeRotationY(-a * rad).setPosition(q.x, ground, q.z));
    K.column(kit, 0, 0, [l.foot, l.spring + 0.02], 0.085);
  }
  for (const bay of bays) for (const l of [turret.lower, turret.upper]) {
    const o = arch(bay, l), width = o.s[1];
    const openings = l === turret.upper ? shutters.upper : shutters.lower;
    if (openings.includes(Math.round(bay[0] - pier))) {
      // IMG_2644 and 3034. Recess the glazed pair across the chord.
      // Swing the louvres about their outside stiles, clear of the columns.
      const mid = (bay[0] + bay[1]) / 2;
      const half = (mid - bay[0]) * rad;
      const chord = inner * Math.sin(half);
      const frame = new T.Matrix4().makeRotationY(Math.PI - mid * rad)
        .setPosition(at(mid, inner * Math.cos(half), 0));
      K.joinery(kit.on(frame), { ...o, s: [-chord, chord], kind: "glass" }, 0, 0.01);
      for (const side of [-1, 1]) {
        const hinge = frame.clone().multiply(new T.Matrix4().makeTranslation(side * (chord - 0.04), 0, 0.06));
        hinge.multiply(new T.Matrix4().makeRotationY(side * 1.63));
        hinge.multiply(new T.Matrix4().makeTranslation(side < 0 ? 0 : -width, 0, 0));
        K.turretLeaf(kit.on(hinge), o, side < 0 ? 0 : width / 2, side < 0 ? width / 2 : width, true);
      }
      continue;
    }
    for (const i of [0, 1]) {
      const j = 1 - i, mid = bay[0] + (bay[1] - bay[0]) * (0.25 + i * 0.5), q = at(mid, inner - 0.02, 0);
      // Each leaf stands square to the wall at its own middle, so the pair follows the curve.
      kit.on(new T.Matrix4().makeRotationY(Math.PI - mid * rad).setPosition(q.x, ground, q.z).multiply(new T.Matrix4().makeTranslation(-width * (0.25 + j * 0.5), 0, 0)));
      K.turretLeaf(kit, o, (width * j) / 2, (width * (j + 1)) / 2);
    }
  }
  kit.on(new T.Matrix4());
  K.coneRoof(kit, turret.centre as Range, [(from - 6) * rad, (to + 4) * rad], turret.eave as Range, turret.apex, ground);
}

/** Plan outlines of everything these fronts put in front of the footprints, for the walk test. */
export function frontObstacles(map: Skeleton): Vec2[][] {
  return walls.flatMap((w) => {
    const f = edge(map.buildings.find((b) => b.id === w.building)!, w.edge);
    return (w.blocks ?? []).map((b) => rect(f, b.step ? b.step.s : b.s, [-0.1, b.step?.out ?? b.out]));
  });
}
export const frontWalls = new Set(walls.map((w) => `${w.building}:${w.edge}`));


// Facing skins only. The first courtyard hole in the retained west block
// gives each face its actual direction, including the skew at 55 and 57.
function courtFronts(kit: FrontKit, host: SkeletonBuilding, floor: (s: number) => number) {
  const { court } = passage.arcadeFinish, ring = host.holes![0];
  // Keep the protected lawn-facing lamps intact. The new lanterns
  // form a separate batch confined to the enclosed court.
  const lights = new K.FrontKit();
  const tiles = streetTiles();
  const base = floor(10.2);
  function wall([i, j]: number[]) {
    const a = ring[i], b = ring[j], mid = axes(a, b, host.ring);
    // In a courtyard the normal faces into the hole. Test against that
    // polygon, independent of which end the estimate is measured from.
    const [x, z] = mid.at(mid.length / 2, 0.1);
    const frame = mid.matrix(base);
    if (!pointInRing(x, z, ring)) frame.scale(new T.Vector3(1, 1, -1));
    kit.on(frame);
    return frame;
  }
  function shutters(x: number, w: number, y: number, h: number, leaves: number, arch = 0) {
    const s: Range = [x - w / 2, x + w / 2];
    K.joinery(kit, { s, foot: y, spring: y + h, crown: y + h + arch, leaves, kind: "shutters" }, 0.17, 0.09);
    kit.box("timber", [s[0] - 0.04, s[1] + 0.04], [y - 0.03, y + 0.01], [0, 0.15]);
    return s;
  }
  function bars(s: Range, low: number, high: number, depth: number) {
    const [a, b] = s;
    K.railing(kit, "iron", [[a, 0], [a, depth], [b, depth], [b, 0]], [low, high], { knops: false });
  }
  function doorway(x: number) {
    const s: Range = [x - 0.45, x + 0.45];
    const o: Opening = { s, foot: 0.09, spring: 2.04, crown: 2.18, kind: "open", leaves: 1 };
    K.panel(kit, [x - 0.63, x + 0.63], [-0.08, 2.34], 0.19, 0.205, [o]);
    kit.box("timber", s, [0.04, 2.2], [0.008, 0.036]);
    for (const [a, b] of [[0.24, 0.8], [0.96, 1.96]]) {
      kit.box("dark", [x - 0.35, x + 0.35], [a, b], [0.036, 0.045]);
      kit.box("timber", [x - 0.34, x + 0.34], [a + 0.01, b - 0.01], [0.045, 0.063]);
    }
    kit.box("iron", [x + 0.36, x + 0.4], [0.88, 1.05], [0.036, 0.099]);
    kit.box("white", s, [-0.045, 0.075], [0, 0.28]);
    kit.box("timber", s, [0.075, 0.09], [0, 0.28]);
    K.band(kit, [x - 0.6, x + 0.6], [2.31, 2.43], 0.19, 0.087);
  }

  // IMG_2640/2980. Broad rows of louvres and a stepped sill above
  // the flowering lintels. The two arch returns have different widths.
  for (const edge of court.galleries) {
    wall(edge);
    const width = axes(ring[edge[0]], ring[edge[1]], ring).length;
    // The stepped sill bears on a plaster architrave running down to
    // both existing piers. Keep the full passage width beneath it.
    const s = shutters(width / 2, width - 0.4, 3.39, 1.24, 6);
    K.panel(kit, [0, width], [-0.15, 4.97], 0.095, 0.12, [
      { s: [width / 2 - 1.12, width / 2 + 1.12], foot: -0.08, spring: 2.95, crown: 2.95, kind: "open", leaves: 1 },
      { s, foot: 3.39, spring: 4.63, crown: 4.63, kind: "open", leaves: 1 },
    ]);
    K.band(kit, s, [3.21, 3.36], 0.09, 0.105);
    K.hood(kit, s, 4.65, 0.19, 0.09);
  }
  // Door on the right looking lawnwards, with a short balcony above.
  const opposite = wall(court.return);
  kit.box("white", [0.1, 4.01], [-0.135, 5.08], [-0.018, 0.006]);
  doorway(3.15);
  tiles.plate(opposite, "63", 3.15, 2.248, 0.198);
  kit.box("iron", [3.618, 3.706], [1.24, 1.47], [0.19, 0.219]);
  kit.box("canvas", [3.629, 3.695], [1.25, 1.408], [0.219, 0.223]);
  const bay = shutters(1.98, 1.04, 0.87, 1.18, 2, 0.09);
  bars(bay, 0.79, 2.21, 0.22);
  kit.box("white", [0.1, 1.02], [-0.09, 0.19], [0, 0.39]);
  kit.box("white", [1.29, 3.98], [2.58, 2.79], [-0.02, 0.52]);
  shutters(2.99, 1.09, 2.8, 1.94, 2, 0.13);
  bars([1.36, 3.93], 2.79, 3.68, 0.48);

  // IMG_2981 and 2982. Paired house fronts flank the private side lane.
  // The quieter second pair of upper leaves is inferred from the returns.
  const bedFrames: T.Matrix4[] = [];
  for (const { edge, door, window, lamp, number } of court.sideFronts) {
    const frame = wall(edge);
    bedFrames.push(frame);
    // Carry the upper sill, iron bracket and window hood on the same
    // continuous plaster facing, with a recess around the louvres.
    K.panel(kit, [0.04, 3.95], [-0.14, 5.08], 0.109, 0.13, [
      { s: [door - 0.45, door + 0.45], foot: 0.09, spring: 2.04, crown: 2.18, kind: "open", leaves: 1 },
      { s: [door - 0.5, door + 0.5], foot: 2.78, spring: 4.69, crown: 4.81, kind: "open", leaves: 1 },
      { s: [window - 0.59, window + 0.59], foot: 0.86, spring: 2.11, crown: 2.23, kind: "open", leaves: 1 },
    ]);
    doorway(door);
    tiles.plate(frame, number, door - 0.745, 1.93, 0.116);
    const upper = shutters(door, 1.0, 2.78, 1.91, 2, 0.12);
    bars(upper, 2.75, 3.58, 0.25);
    K.band(kit, upper, [2.58, 2.74], 0.09, 0.2);
    const lower = shutters(window, 1.18, 0.86, 1.25, 2, 0.12);
    bars(lower, 0.69, 2.38, 0.265);
    K.hood(kit, lower, 2.36, 0.21, 0.12, 0.19);
    K.lantern(lights.on(frame), lamp, 2.12, 0.108, "black");
    shutters(4.72, 1.46, 3.11, 1.46, 3);
    kit.box("white", [1.85, 6.18], [-0.08, 0.18], [-0.03, 0.55]);
    kit.box("dark", [1.91, 6.12], [0.18, 0.185], [0, 0.49]);
  }
  // The far arch is visible in 2982, but its continuation is unknown.
  // Keep the registry wall behind the reveal, with no new opening.
  const endFrame = wall(court.end);
  const arch: Opening = { s: [1.04, 2.76], foot: -0.03, spring: 1.76, crown: 2.58, kind: "open", leaves: 1 };
  K.panel(kit, [0, 3.8], [-0.12, 2.85], 0.48, 0.5, [arch]);
  K.archHood(kit, [0.94, 2.86], 1.76, 2.72, 0.47);
  kit.box("white", [0.04, 3.76], [2.82, 5.21], [-0.02, 0.03]);
  shutters(1.9, 2.72, 3.16, 1.64, 6);
  K.tileRoof(kit, [0.06, 3.74], [0.45, 5.16], [-0.24, 5.48]);
  K.lantern(lights.on(endFrame), 1.9, 2.72, 0.478, "black");
  K.band(kit, [0.34, 3.46], [2.97, 3.12], 0.04, 0.13);

  // IMG_2641. Right-hand wall, read from inside the passage.
  const s = court.streetTile, q = passage.halfWidth;
  const plaque = axes(passageAt(s, q), passageAt(s + 1, q), []).matrix(floor(s));
  tiles.plate(plaque, "67", 0.115, 2.12, 0.015);
  tiles.plate(plaque, "39", -0.115, 2.12, 0.015);
  ["CALLE", "DE", "JORGE"].forEach((label, i) => tiles.plate(plaque, label, 0, 1.94 - i * 0.18, 0.015));
  kit.on(plaque).box("white", [-0.18, 0.18], [-0.06, 0.61], [0, 0.027]);
  const courtDetails = new T.Group();
  courtDetails.name = "jorge-court";
  return courtDetails.add(tiles.mesh(), courtPlanting(bedFrames, endFrame, kit), lights.meshes(`front:${host.id}`));
}

export function southFronts(map: Skeleton, floor: (s: number) => number): T.Group {
  const all = new T.Group();
  all.name = "south-pool-fronts";
  for (const id of FRONT_BUILDINGS) {
    const b = map.buildings.find((x) => x.id === id)!, kit = new K.FrontKit(), ground = levels[id];
    for (const w of walls.filter((x) => x.building === id)) {
      const f = edge(b, w.edge);
      buildWall(kit.on(f.matrix(ground)), w, f);
    }
    if (id === passage.hostBuilding) all.add(courtFronts(kit, b, floor));
    if (id === terrace.building) buildTerrace(kit, b, ground);
    if (id === turret.building) buildTurret(kit, ground);
    all.add(kit.meshes(`front:${id}`));
  }
  return all;
}
export const frontGround = (id: string) => levels[id];
