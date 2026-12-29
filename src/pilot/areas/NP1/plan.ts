import kit from "../../../../data/facade_kit.json";
import fronts from "../../../../data/north_pool_frontages.json";
import grounds from "../../../../data/ground_plan_north_pool.json";
import { raisedTerraces, terraceEdge, terraceStairs, type RaisedTerrace } from "../../../raised-terraces";
import { distToSeg, frameFrom, pointInPoly, signedArea, toLocal, toWorld, type Frame, type P2 } from "../../util/geom";
import { REGISTRY } from "../../data/registry";

/**
 * The enclosed patio by Calle Elena's north gateway (north-pool-gateway-patio). Every shape comes from the data the
 * 3D model draws. The lane and lawn are flat at 0 here, so the floor stands at the terrace's own rise.
 */
const terrace = (id: string) => raisedTerraces.find((t) => t.id === id)!;
export const patio = terrace("north-pool-gateway-patio");
export const planter = terrace("north-pool-gateway-planter");
export const westBed = terrace("north-pool-gateway-west-bed");
export const floor = patio.rise;
export const thickness = patio.face.thickness;
export const wallTop = (t: RaisedTerrace) => (t.face.height ?? t.rise) + t.face.coping.height;
export const apron = grounds.surfaces.find((s) => s.id === "north-pool-patio-front-paving")!.outline as P2[];

/** +1 when the left of a ring's direction of travel, (-dz, dx), points into it. */
export const inward = (t: RaisedTerrace) => (signedArea(t.outline) > 0 ? 1 : -1);
const edge = (t: RaisedTerrace, i: number) => terraceEdge(t, i);

/** The main flight, cut into the floor: `up` runs from the bottom riser, across is the climber's right. */
export const stair = terraceStairs(patio)[0];
export const stairFrame = frameFrom(stair.foot, stair.up);
/** The rounded pier at the climber's right, as the model draws it. */
export const pier = { r: 0.14, across: stair.width / 2 + 0.14, front: -0.06, back: stair.run + 0.05 };

/** The narrow second opening: plain treads in front of the edge, its frame running in from the foot. */
const inset = patio.insetSteps![0];
const back = edge(patio, inset.edge);
export const notch = { ...inset, run: (inset.risers - 1) * inset.tread, width: back.length };
export const notchFrame: Frame = frameFrom(
  [(back.a[0] + back.b[0]) / 2 - back.n[0] * notch.run, (back.a[1] + back.b[1]) / 2 - back.n[1] * notch.run], back.n);

/** Lines along the outer edge of each planted run, broken where the edge numbers break. */
export function plantedRuns(t: RaisedTerrace): P2[][] {
  const runs: P2[][] = [];
  let last = -2;
  for (const i of [...t.planting!.edges].sort((a, b) => a - b)) {
    const e = edge(t, i);
    if (i !== last + 1) runs.push([e.a]);
    runs[runs.length - 1].push(e.b);
    last = i;
  }
  return runs;
}

/** A line moved `d` metres to its left (negative: right), mitred at the bends. */
export function moved(line: P2[], d: number): P2[] {
  const normal = (i: number): P2 => {
    const [ax, az] = line[i], [bx, bz] = line[i + 1], l = Math.hypot(bx - ax, bz - az);
    return [-(bz - az) / l, (bx - ax) / l];
  };
  return line.map(([x, z], i) => {
    const a = normal(Math.max(0, i - 1)), b = normal(Math.min(line.length - 2, i));
    const m = [a[0] + b[0], a[1] + b[1]], k = (d * 2) / Math.max(m[0] ** 2 + m[1] ** 2, 0.8);
    return [x + m[0] * k, z + m[1] * k];
  });
}

/** Plan of the hedge behind the low wall: a band inside each planted run. */
export const hedgeRings: P2[][] = plantedRuns(patio).map((run) => {
  const { inset: middle, depth } = patio.planting!, side = inward(patio), end = 0.1;
  const trim = (p: P2, q: P2): P2 => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [p[0] + ((q[0] - p[0]) * end) / l, p[1] + ((q[1] - p[1]) * end) / l]; };
  // The last photographed stretch continues beyond the second stair. Keep it one clipped mass.
  const endPoint = run[run.length - 1];
  if (Math.hypot(endPoint[0] - westBed.outline[0][0], endPoint[1] - westBed.outline[0][1]) < 0.002)
    run = [...run, westBed.outline[1]];
  const n = run.length, line = [trim(run[0], run[1]), ...run.slice(1, -1), trim(run[n - 1], run[n - 2])];
  return [...moved(line, side * (middle - depth! / 2)), ...moved(line, side * (middle + depth! / 2)).reverse()];
});

/** The dining set, chiminea and wrapped parasol. */
export const furniture = fronts.furniture.filter((f) => f.id.startsWith("station-")) as unknown as { id: string; kind: string; at: P2; turn?: number; seats?: number }[];
export const climber = fronts.climbers.find((c) => c.id === "gateway-patio-climber")!;
/** Thickness of the render laid over the house wall behind the patio: it covers the end of the side roof. */
export const skin = 0.14;
export const table = { length: 1.8, width: 0.9 };

export interface Door { at: P2; width: number; height: number; rise: number; leaves: string; surround?: number; hood?: number; step?: number; lanterns: number[] }
export const doors = fronts.frontDoors.filter((d) => d.id.startsWith("gateway-patio-door")) as unknown as Door[];

export interface Bay { p: P2; q: P2; frame: Frame; length: number; windows: { at: number; width: number }[]; door?: Door }
/** The two bays of the house front, each along its registry edge as data/facade_kit.json counts it. */
export const bays: Bay[] = kit.walls.filter((w) => w.building === "6265201UF1366N_part3").map((w) => {
  const ring = REGISTRY.find((b) => b.id === w.building)!.ring as P2[];
  const p = ring[w.edge], q = ring[(w.edge + 1) % ring.length], frame = frameFrom(p, [q[0] - p[0], q[1] - p[1]]);
  const length = Math.hypot(q[0] - p[0], q[1] - p[1]);
  return { p, q, frame, length, windows: w.parts.map((k) => ({ at: k.along, width: k.width ?? 0.95 })),
    door: doors.find((d) => { const [s, c] = toLocal(frame, ...d.at); return Math.abs(c) < 0.1 && s > 0 && s < length; }) };
});

// IMG_3167. Part 1 supports the balcony, with the two-storey part 3 set behind.
const galleryRing = REGISTRY.find((b) => b.id === "6265201UF1366N_part1")!.ring as P2[];
const [, lipStart, lipEnd] = galleryRing;
const galleryFrame = frameFrom(lipStart, [lipEnd[0] - lipStart[0], lipEnd[1] - lipStart[1]]);
export const gallery = {
  frame: galleryFrame,
  width: toLocal(galleryFrame, ...lipEnd)[0],
  depth: (toLocal(galleryFrame, ...galleryRing[5])[1] + toLocal(galleryFrame, ...galleryRing[6])[1]) / 2,
};
export const galleryFront = (p: P2, q: P2) =>
  Math.hypot(p[0] - lipStart[0], p[1] - lipStart[1]) < 0.001 &&
  Math.hypot(q[0] - lipEnd[0], q[1] - lipEnd[1]) < 0.001;

const houseEdges = patio.edges.flatMap((e, i) => (e.kind === "house" ? [edge(patio, i)] : []));
/** Does a wall of the house stand along the patio? Its generated face gives way to the photographed one. */
export const patioFront = (p: P2, q: P2) =>
  galleryFront(p, q) || houseEdges.some((e) => distToSeg(...p, ...e.a, ...e.b) < 0.05 && distToSeg(...q, ...e.a, ...e.b) < 0.05);

const box = [...patio.outline, ...planter.outline, ...westBed.outline, ...apron].reduce((b, [x, z]) =>
  [Math.min(b[0], x), Math.min(b[1], z), Math.max(b[2], x), Math.max(b[3], z)], [Infinity, Infinity, -Infinity, -Infinity]);
const near = (x: number, z: number) => x > box[0] - 0.5 && x < box[2] + 0.5 && z > box[1] - 0.5 && z < box[3] + 0.5;

/** Where the lawn west of the patio begins. */
export const patioWest = Math.min(...apron.map((p) => p[0])) - 0.3;

/** On the patio, its steps, its planter or the paving at its foot: nothing generated grows here. */
export const onPatio = (x: number, z: number) => near(x, z) &&
  (pointInPoly(x, z, patio.outline) || pointInPoly(x, z, planter.outline) || pointInPoly(x, z, westBed.outline) || pointInPoly(x, z, apron));

/** Between the cheeks of the second opening, and how far in from its foot. */
const inNotch = (x: number, z: number) => {
  const [s, c] = toLocal(notchFrame, x, z);
  return s >= 0 && s < notch.run && Math.abs(c) <= notch.width / 2 ? s : undefined;
};

/** Height underfoot, or undefined off the patio. */
export function patioHeight(x: number, z: number): number | undefined {
  if (!near(x, z)) return undefined;
  const s = inNotch(x, z);
  if (s !== undefined) return (floor * (Math.floor(s / notch.tread) + 1)) / notch.risers;
  if (!pointInPoly(x, z, patio.outline)) return undefined;
  const [a, c] = toLocal(stairFrame, x, z);
  if (a >= 0 && a < stair.run && Math.abs(c) <= stair.width / 2) return stair.riser * (Math.floor(a / stair.stair.tread + 1e-9) + 1);
  for (const { frame, door } of bays) if (door?.step) {
    const [u, v] = toLocal(frame, x, z), [at] = toLocal(frame, ...door.at);
    if (v > -0.36 - skin && Math.abs(u - at) < door.width / 2 + 0.1) return floor + door.step;
  }
  return floor;
}

const BODY = 0.2;
// Walls stand just inside their edge. The west end is unphotographed: a plain face with no way through, as in the model.
const walls = patio.edges.flatMap((e, i) => {
  if (e.open || i === patio.openings[0].edge || i === inset.edge) return [];
  const { a, b, n } = edge(patio, i), d = e.kind === "house" ? 0 : thickness / 2;
  return [{ a: [a[0] + n[0] * d, a[1] + n[1] * d] as P2, b: [b[0] + n[0] * d, b[1] + n[1] * d] as P2, r: (e.kind === "house" ? 0.14 + skin : thickness / 2) + BODY }];
});
const pierLine = { a: toWorld(stairFrame, pier.front + pier.r, pier.across), b: toWorld(stairFrame, pier.back, pier.across), r: pier.r + BODY };
const solid = [...walls, pierLine];
const beside = (x: number, z: number, ring: P2[], d: number) =>
  pointInPoly(x, z, ring) || ring.some((p, i) => distToSeg(x, z, ...p, ...ring[(i + 1) % ring.length]) < d);

/** Can someone stand here? Undefined where the patio has no say and the lanes and lawn decide. */
export function patioWalk(x: number, z: number): boolean | undefined {
  if (!near(x, z)) return undefined;
  const inside = pointInPoly(x, z, patio.outline) || inNotch(x, z) !== undefined;
  if (beside(x, z, westBed.outline, BODY) || beside(x, z, planter.outline, BODY) || solid.some((w) => distToSeg(x, z, ...w.a, ...w.b) < w.r)) return false;
  if (!inside) return onFrontPaving(x, z) ? true : undefined;
  if (hedgeRings.some((ring) => beside(x, z, ring, BODY - 0.05))) return false;
  for (const f of furniture) {
    const [a, c] = toLocal(frameFrom(f.at, heading(f.turn ?? 0)), x, z);
    if (f.kind === "dining-set") { if (Math.abs(a) < table.length / 2 + 0.1 + BODY && Math.abs(c) < table.width / 2 + 0.6 + BODY) return false; }
    else if (Math.hypot(a, c) < 0.28 + BODY) return false;
  }
  return true;
}
/** Furniture turns as the model turns it: degrees anticlockwise from +x, seen from above. */
export const heading = (turn: number): P2 => [Math.cos((turn * Math.PI) / 180), -Math.sin((turn * Math.PI) / 180)];

// Keep a step clear of the gate leaves and their wall, which the gateway's own rules look after.
const gate = edge(planter, 35);
const onFrontPaving = (x: number, z: number) => pointInPoly(x, z, apron) && distToSeg(x, z, ...gate.a, ...gate.b) > 1.2;
