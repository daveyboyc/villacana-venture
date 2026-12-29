/**
 * The walkable boundary: one closed outline in Base world metres (+X east, +Z south).
 * Plain geometry with no imports, so the page, Afterlight and scripts/walkable_boundary.mjs all read it the same way.
 */
export type Point = [number, number];
export type Boundary = {
  version: 1;
  /** Counts up each time the outline is saved. 0 means nobody has drawn it yet. */
  revision: number;
  /** The Play Note that carried it. */
  id: string | null;
  author: string | null;
  date: string | null;
  points: Point[];
};
export type Placement = "inside" | "outside" | "across";
export type Place = { id: string; kind: string; name: string; points: Point[]; closed?: boolean; access?: string };
export type Finding = {
  placement: Placement;
  /** Where the outline cuts it: the player has to be stopped or let through here. */
  crossings: Point[];
  /** Shortest distance to the line. A small one is worth a second look, because a finger is not a survey. */
  lineM: number;
  /** For lanes and joins only. */
  lengthM?: number;
  insideM?: number;
};

/** The coverage map's own extent. Points cannot be placed outside it. */
export const EXTENT = { left: -260, top: -100, width: 435, height: 365 };
export const MOST_POINTS = 400;

export const round = (v: number) => Math.round(v * 100) / 100 || 0;
export const distance = (a: Point, b: Point) => Math.hypot(a[0] - b[0], a[1] - b[1]);
export const keepOnMap = ([x, z]: Point): Point => [
  round(Math.min(EXTENT.left + EXTENT.width, Math.max(EXTENT.left, x))),
  round(Math.min(EXTENT.top + EXTENT.height, Math.max(EXTENT.top, z))),
];

export function toSegment(p: Point, a: Point, b: Point): number {
  const dx = b[0] - a[0], dz = b[1] - a[1], length = dx * dx + dz * dz;
  const t = length ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / length)) : 0;
  return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dz);
}

export function inside(outline: Point[], [x, z]: Point): boolean {
  let hit = false;
  for (let i = 0, j = outline.length - 1; i < outline.length; j = i++) {
    const [ax, az] = outline[i], [bx, bz] = outline[j];
    if (az > z !== bz > z && x < ((bx - ax) * (z - az)) / (bz - az) + ax) hit = !hit;
  }
  return hit;
}

export function areaOf(outline: Point[]): number {
  return Math.abs(outline.reduce((sum, [x, z], i) => {
    const [nx, nz] = outline[(i + 1) % outline.length];
    return sum + x * nz - nx * z;
  }, 0) / 2);
}

/** How far along a→b (0 to 1) it meets c→d, or null. */
function meet(a: Point, b: Point, c: Point, d: Point): number | null {
  const rx = b[0] - a[0], rz = b[1] - a[1], sx = d[0] - c[0], sz = d[1] - c[1];
  const cross = rx * sz - rz * sx;
  if (Math.abs(cross) < 1e-12) return null;
  const t = ((c[0] - a[0]) * sz - (c[1] - a[1]) * sx) / cross;
  const u = ((c[0] - a[0]) * rz - (c[1] - a[1]) * rx) / cross;
  return t >= 0 && t <= 1 && u >= 0 && u <= 1 ? t : null;
}

/** Spots where the line runs over itself. "closed" also counts the side that joins the last point to the first. */
export function selfCrossings(points: Point[], closed = true): Point[] {
  const found: Point[] = [], n = points.length, sides = closed ? n : n - 1;
  for (let i = 0; i < sides; i++) {
    const a = points[i], b = points[(i + 1) % n];
    for (let j = i + 1; j < sides; j++) {
      const c = points[j], d = points[(j + 1) % n];
      if (j === i + 1 || (closed && i === 0 && j === n - 1)) {
        // Neighbours share a corner. They only clash when one folds straight back over the other.
        const [corner, p, q] = j === i + 1 ? [b, a, d] : [a, b, c];
        const px = p[0] - corner[0], pz = p[1] - corner[1], qx = q[0] - corner[0], qz = q[1] - corner[1];
        if (n > 2 && Math.abs(px * qz - pz * qx) < 1e-9 && px * qx + pz * qz > 0) found.push(corner);
        continue;
      }
      const t = meet(a, b, c, d);
      if (t !== null) found.push([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]);
      // Parallel sides lying on top of each other never "meet" but still overlap.
      else if ([c, d].some((p) => toSegment(p, a, b) < 1e-9)) found.push(c);
      else if ([a, b].some((p) => toSegment(p, c, d) < 1e-9)) found.push(a);
    }
  }
  return found;
}

/** Why this cannot be used as a boundary, or null if it can. */
export function problem(points: Point[]): string | null {
  if (points.length < 3) return "Place at least three points";
  if (points.length > MOST_POINTS) return `Use at most ${MOST_POINTS} points`;
  if (points.some((p, i) => distance(p, points[(i + 1) % points.length]) < 0.01)) return "Two points sit on top of each other";
  if (selfCrossings(points).length) return "The line crosses itself";
  if (areaOf(points) < 1) return "The outline has no space inside it";
  return null;
}

/** Reads an outline from a file or an upload. Uploads are public and untrusted, so only known, checked fields come back. */
export function readBoundary(value: unknown): Boundary | null {
  const v = value as Partial<Boundary> | null;
  if (!v || typeof v !== "object" || v.version !== 1 || !Array.isArray(v.points) || v.points.length > MOST_POINTS) return null;
  const { left, top, width, height } = EXTENT;
  const points: Point[] = [];
  for (const p of v.points as unknown[]) {
    if (!Array.isArray(p) || p.length !== 2 || !p.every((n) => typeof n === "number" && Number.isFinite(n))) return null;
    const [x, z] = p as Point;
    if (x < left || x > left + width || z < top || z > top + height) return null;
    points.push([round(x), round(z)]);
  }
  if (problem(points)) return null;
  if (!Number.isSafeInteger(v.revision) || v.revision! < 1) return null;
  if (typeof v.date !== "string" || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(\.\d+)?Z$/.test(v.date) || Number.isNaN(Date.parse(v.date))) return null;
  if (typeof v.author !== "string" || !v.author.trim() || v.author.length > 60 || /[\p{C}<>`]/u.test(v.author)) return null;
  if (typeof v.id !== "string" || !/^[a-zA-Z0-9_-]{4,100}$/.test(v.id)) return null;
  return { version: 1, revision: v.revision!, id: v.id, author: v.author.trim(), date: v.date, points };
}

/** Drops points that a drawn stroke does not need, keeping it within "slack" metres of what was drawn. */
export function simplify(points: Point[], slack: number): Point[] {
  if (points.length < 3) return points;
  const a = points[0], b = points[points.length - 1];
  let worst = 0, at = 0;
  for (let i = 1; i < points.length - 1; i++) {
    const d = toSegment(points[i], a, b);
    if (d > worst) { worst = d; at = i; }
  }
  if (worst <= slack) return [a, b];
  return [...simplify(points.slice(0, at + 1), slack).slice(0, -1), ...simplify(points.slice(at), slack)];
}

/** Where one lane, gate or destination lies against the outline. */
export function locate(outline: Point[], place: Pick<Place, "points" | "closed">): Finding {
  const { points } = place;
  const path = place.closed && points.length > 2 ? [...points, points[0]] : points;
  const sides = outline.map((p, i) => [p, outline[(i + 1) % outline.length]] as const);
  let lineM = Infinity;
  for (const p of path) for (const [a, b] of sides) lineM = Math.min(lineM, toSegment(p, a, b));
  if (path.length === 1) return { placement: inside(outline, path[0]) ? "inside" : "outside", crossings: [], lineM: round(lineM) };

  const crossings: Point[] = [];
  let lengthM = 0, insideM = 0, was: boolean | null = null;
  for (let i = 1; i < path.length; i++) {
    const a = path[i - 1], b = path[i], length = distance(a, b);
    if (!length) continue;
    for (const [c] of sides) lineM = Math.min(lineM, toSegment(c, a, b));
    const cuts = [0, 1];
    for (const [c, d] of sides) {
      const t = meet(a, b, c, d);
      if (t !== null) { cuts.push(t); lineM = 0; }
    }
    cuts.sort((p, q) => p - q);
    for (let k = 1; k < cuts.length; k++) {
      const from = cuts[k - 1], to = cuts[k];
      if ((to - from) * length < 1e-6) continue;
      const at = (t: number): Point => [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])];
      const now = inside(outline, at((from + to) / 2));
      if (was !== null && now !== was) crossings.push(at(from).map(round) as Point);
      was = now;
      lengthM += (to - from) * length;
      if (now) insideM += (to - from) * length;
    }
  }
  // A footprint can also surround the whole outline without touching it.
  const around = !!place.closed && !crossings.length && inside(points, outline[0]);
  const finding: Finding = {
    placement: crossings.length || around ? "across" : was ? "inside" : "outside",
    crossings,
    lineM: round(lineM),
  };
  if (!place.closed) Object.assign(finding, { lengthM: round(lengthM), insideM: round(insideM) });
  return finding;
}
