import clipping, { type MultiPolygon } from "polygon-clipping";
import plan from "../../../../data/ground_plan_middle_pool.json";
import courtyard from "../../../../data/middle_pool_north.json";
import { SOUTH_LANE } from "../../scene/site";
import raised from "../../../../data/raised_terraces.json";
import { offsetLine, outlineRing, roundCorners, smoothLine } from "../../../smooth-path";
import { middleDeck } from "../../scene/poolRings";
import { distToPolyline, type P2 } from "../../util/geom";

/** The ground north of the middle pool, read from the 3D model's data so both views share one set of shapes. */

const surface = (id: string) => {
  const found = plan.surfaces.find((s) => s.id === id);
  if (!found) throw Error("Missing middle pool surface: " + id);
  return found;
};
const outline = (id: string): P2[] => {
  const s = surface(id), ring = s.outline as P2[];
  // Corners listed as hard stand against a house; the rest are rounded by centimetres only.
  return s.hard ? ring : roundCorners(ring, true, s.corners ?? 0.3, s.corners ?? 0.3);
};
const closed = (ring: P2[]): P2[] => [...ring, ring[0]];

const pathSurface = surface("middle-pool-north-path");
const lines = (pathSurface.lines as P2[][]).map((l) => smoothLine(l));
const half = pathSurface.width! / 2;

// IMG_2331 and IMG_2714: stone runs through the pergola and forks around
// the triangular lawn. Follow the existing walkable lane up to the cross
// path. Its registration and the post locations are provisional (±0.7 m).
const lane = smoothLine(SOUTH_LANE.pts.slice(2, 6));
const approach = outlineRing(lane, SOUTH_LANE.hw);
const [west, east] = courtyard.pergola.points;
// Ease each edge from its post back to the lane over an estimated 1.5 m.
for (const [start, step, post] of [[0, 1, east], [approach.length - 1, -1, west]] as const) {
  const dx = post[0] - approach[start][0], dz = post[1] - approach[start][1];
  for (let i = 0; i < lane.length; i++) {
    const t = Math.hypot(lane[i][0] - lane[0][0], lane[i][1] - lane[0][1]) / 1.5;
    if (t >= 1) break;
    const weight = 1 - t * t * (3 - 2 * t);
    const edge = approach[start + step * i];
    edge[0] += dx * weight;
    edge[1] += dz * weight;
  }
}

/** Its stone, piece by piece; patios.ts joins it to the rest of the circuit. */
export const northPathRings: P2[][] = [...lines.map((l) => outlineRing(l, half)), approach];
export const northLawn = (clipping.difference([closed(outline("middle-pool-north-lawn"))], [closed(middleDeck)]) as MultiPolygon)
  .map((poly) => poly.map((ring) => ring.slice(0, -1) as P2[]));
export const northGarden = outline("middle-pool-north-garden");
export const northPatio = outline("middle-pool-north-front-patio");

/** On the stone, kept a little inside its edges. */
export const onNorthPath = (x: number, z: number) => lines.some((l) => distToPolyline(x, z, l) < half - 0.12);

const terrace = raised.terraces.find((t) => t.id === "middle-pool-north-terrace")!;
/** The soil strip behind the low white wall: outline, soil level, and the wall's line and size. */
export const northBed = {
  ring: terrace.outline as P2[],
  level: terrace.rise,
  wall: terrace.outline.slice(0, terrace.planting!.edges.length + 1) as P2[],
  wallHeight: terrace.face.height!,
  wallThickness: terrace.face.thickness,
  coping: terrace.face.coping,
};

function span(line: P2[], from: number, to: number): P2[] {
  const out: P2[] = [];
  let run = 0;
  line.forEach((p, i) => {
    if (i) run += Math.hypot(p[0] - line[i - 1][0], p[1] - line[i - 1][1]);
    if (run >= from && run <= to) out.push(p);
  });
  return out;
}
/** Shift a line `d` metres to its north side. */
function north(line: P2[], d: number): P2[] {
  const a = offsetLine(line, d), b = offsetLine(line, -d);
  return a[a.length >> 1][1] < b[b.length >> 1][1] ? a : b;
}
// The clipped hedge: beside the path, then behind the white wall, its top about half a metre above the wall (IMG_2505).
const beside = pathSurface.edges.filter((e) => e.kind === "hedge")
  .map((e) => ({ line: north(span(lines[e.line], e.span[0], e.span[1]), half + e.width / 2), height: e.height, depth: e.width }));
const behind = { line: north(northBed.wall, terrace.planting!.inset), height: northBed.wallHeight + 0.45, depth: 0.8 };
/** Straight hedge pieces about a metre long, following the curves. */
export const northHedges = [...beside, behind].flatMap(({ line, height, depth }) => {
  const step = Math.max(1, Math.round(1 / Math.hypot(line[1][0] - line[0][0], line[1][1] - line[0][1])));
  const pins = line.filter((_, i) => i % step === 0 || i === line.length - 1);
  // Pieces overlap at the bends, so the clipped faces stay closed.
  return pins.slice(1).map((to, i) => {
    const from = pins[i], l = Math.hypot(to[0] - from[0], to[1] - from[1]);
    const ex = ((to[0] - from[0]) / l) * 0.15, ez = ((to[1] - from[1]) / l) * 0.15;
    const first = i === 0 ? 0 : 1, last = i === pins.length - 2 ? 0 : 1;
    return { from: [from[0] - ex * first, from[1] - ez * first] as P2, to: [to[0] + ex * last, to[1] + ez * last] as P2, height, depth };
  });
});
