// Which ground in Afterlight joins up, issue #749. Pure analysis of a survey taken in the browser.
//
// A survey holds, per build ("elena", "eva", "jorge", "coast"), a grid of the spots where the visitor's own
// collision test lets them stand, whether each step to the next spot is open, the ground height, and the spots
// where joins.ts takes them into another build. Steps inside a build work both ways. A join does not have to:
// the spot it lands on and the way back are separate facts, so traps are found by asking "can I get here" and
// "can I get back" separately.

const LEDGE = 0.25; // a height change over one grid step that no visitor could take on foot

/**
 * survey = { step, regions: { [id]: { x0, z0, w, h, walk, right, down, y, cross: [[cell, to, x, z]] } } }
 * walk/right/down are 0/1 per cell. right and down say the step to the neighbour is open. y is metres.
 */
function analyse(survey, entry, { ledges = true, throughWalls = true } = {}) {
  const { step, regions } = survey;
  const comps = []; // { id, region, cells, bounds, sample, out: Map(component -> crossing count) }
  const label = {};
  for (const [region, g] of Object.entries(regions)) {
    const mark = (label[region] = new Int32Array(g.w * g.h).fill(-1));
    const crossing = new Map(g.cross.map((c) => [c[0], c]));
    g.crossing = crossing;
    const open = (a, b, gate) => gate && g.walk[b] && (throughWalls || !inWall(g, a, b)) && (ledges || Math.abs(g.y[a] - g.y[b]) <= LEDGE);
    for (let start = 0; start < mark.length; start++) {
      if (!g.walk[start] || mark[start] >= 0 || crossing.has(start)) continue;
      const id = comps.length, cells = [start], exits = new Set();
      mark[start] = id;
      let steepest = 0;
      for (let i = 0; i < cells.length; i++) {
        const c = cells[i];
        for (const n of neighbours(g, c, open)) {
          steepest = Math.max(steepest, Math.abs(g.y[c] - g.y[n]));
          // Reaching a join cell always hands the visitor over, so nothing beyond it is reached on foot here.
          if (crossing.has(n)) exits.add(n);
          else if (mark[n] < 0) { mark[n] = id; cells.push(n); }
        }
      }
      comps.push({ id, region, cells, exits, steepest });
    }
  }

  // Land each join on the ground of the next build.
  const bad = [];
  const land = (region, x, z) => {
    const g = regions[region];
    if (!g) return -1;
    const i0 = (x - g.x0) / step, k0 = (z - g.z0) / step;
    let best = -1, reach = 1.5;
    for (let i = Math.floor(i0) - 1; i <= i0 + 2; i++) for (let k = Math.floor(k0) - 1; k <= k0 + 2; k++) {
      if (i < 0 || k < 0 || i >= g.w || k >= g.h) continue;
      const c = k * g.w + i, d = Math.hypot(i - i0, k - k0);
      if (label[region][c] >= 0 && d < reach) { best = c; reach = d; }
    }
    return best;
  };
  for (const comp of comps) {
    comp.out = new Map();
    for (const cell of comp.exits) {
      const [, to, x, z] = regions[comp.region].crossing.get(cell);
      const c = land(to, x, z);
      if (c < 0) bad.push({ from: comp.region, to, at: spot(regions[comp.region], cell, step), lands: [x, z] });
      else {
        const target = label[to][c];
        comp.out.set(target, (comp.out.get(target) || 0) + 1);
      }
    }
  }

  const first = land(entry.region, ...entry.point);
  if (first < 0) throw Error("The normal entry is not on walkable ground");
  const root = label[entry.region][first];
  const reach = (next) => {
    const seen = new Set([root]), queue = [root];
    while (queue.length) for (const n of next(queue.pop())) if (!seen.has(n)) { seen.add(n); queue.push(n); }
    return seen;
  };
  const into = comps.map(() => []);
  for (const c of comps) for (const n of c.out.keys()) into[n].push(c.id);
  const there = reach((id) => comps[id].out.keys());
  const back = reach((id) => into[id]);
  for (const c of comps)
    c.status = there.has(c.id) ? (back.has(c.id) ? "connected" : "one-way-trap") : back.has(c.id) ? "exit-only" : "island";
  return { step, regions, label, comps, root, bad, land, entry };
}

/** Does the step between two neighbouring cells pass through a drawn wall? */
function inWall(g, a, b) {
  const [low, high] = a < b ? [a, b] : [b, a];
  return (high === low + 1 ? g.wallRight : g.wallDown)?.[low];
}

function neighbours(g, c, open) {
  const x = c % g.w, out = [];
  if (x + 1 < g.w && open(c, c + 1, g.right[c])) out.push(c + 1);
  if (x > 0 && open(c, c - 1, g.right[c - 1])) out.push(c - 1);
  if (c + g.w < g.walk.length && open(c, c + g.w, g.down[c])) out.push(c + g.w);
  if (c >= g.w && open(c, c - g.w, g.down[c - g.w])) out.push(c - g.w);
  return out;
}

const cm = (n) => Math.round(n * 100) / 100;
function spot(g, cell, step) {
  return [cm(g.x0 + (cell % g.w) * step), cm(g.z0 + Math.floor(cell / g.w) * step)];
}

/** Status of the ground at a point in one build: a component status, "join" on a handover cell, or null. */
function statusAt(a, region, x, z) {
  const g = a.regions[region];
  const i = Math.round((x - g.x0) / a.step), k = Math.round((z - g.z0) / a.step);
  if (i < 0 || k < 0 || i >= g.w || k >= g.h) return null;
  const c = k * g.w + i;
  if (a.label[region][c] >= 0) return a.comps[a.label[region][c]].status;
  return g.walk[c] ? "join" : null;
}

/** Nearest ground of the wanted status within r metres, across all builds. */
function nearest(a, [x, z], r, ok = (c) => c.status === "connected", only) {
  let best = null;
  for (const region of only ? [only] : Object.keys(a.regions)) {
    const g = a.regions[region];
    const i0 = (x - g.x0) / a.step, k0 = (z - g.z0) / a.step, n = r / a.step;
    for (let k = Math.max(0, Math.ceil(k0 - n)); k <= Math.min(g.h - 1, k0 + n); k++)
      for (let i = Math.max(0, Math.ceil(i0 - n)); i <= Math.min(g.w - 1, i0 + n); i++) {
        const c = k * g.w + i, id = a.label[region][c];
        if (id < 0 || !ok(a.comps[id])) continue;
        const d = Math.hypot(i - i0, k - k0) * a.step;
        if (d <= r && (!best || d < best.distance)) best = { distance: d, region, component: id, cell: c, at: spot(g, c, a.step) };
      }
  }
  if (best) best.distance = cm(best.distance);
  return best;
}

/** Every patch of ground that normal walking does not reach and return from. */
function islands(a, { minArea = 0.1 } = {}) {
  const out = [];
  let specks = 0;
  for (const c of a.comps) {
    if (c.status === "connected") continue;
    const g = a.regions[c.region];
    const area = c.cells.length * a.step * a.step;
    if (area < minArea) { specks++; continue; }
    const pts = c.cells.map((n) => spot(g, n, a.step));
    // The four builds overlap. Ground unreachable here can still be reached at the same spot in another build.
    let shared = 0;
    for (const p of pts) if (Object.keys(a.regions).some((r) => r !== c.region && statusAt(a, r, ...p) === "connected")) shared++;
    const mean = pts.reduce((s, p) => [s[0] + p[0] / pts.length, s[1] + p[1] / pts.length], [0, 0]);
    const centre = pts.reduce((b, p) => (dist(p, mean) < dist(b, mean) ? p : b));
    // Closest approach of connected ground, from a thinned outline.
    const stride = Math.max(1, Math.floor(pts.length / 400));
    let gap = null;
    for (const r of [2, 8, 30]) {
      for (let i = 0; i < pts.length; i += stride) {
        const n = nearest(a, pts[i], gap ? gap.distance : r);
        if (n && (!gap || n.distance < gap.distance)) gap = { from: pts[i], to: n.at, region: n.region, distance: n.distance };
      }
      if (gap) break;
    }
    out.push({
      region: c.region, status: c.status,
      // Ground past a join is left behind on purpose: the visitor is handed to the next build before reaching it.
      kind: c.status === "exit-only" ? "past-a-join" : c.status === "one-way-trap" ? "trap" : "isolated",
      area: cm(area), reachedInAnotherBuild: cm(shared * a.step * a.step), centre, component: c.id,
      bounds: [Math.min(...pts.map((p) => p[0])), Math.min(...pts.map((p) => p[1])), Math.max(...pts.map((p) => p[0])), Math.max(...pts.map((p) => p[1]))],
      nearestConnected: gap,
    });
  }
  return { list: out.sort((p, q) => q.area - p.area), specks };
}

const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);

/** Distance along and away from a polyline. */
function project(points, x, z) {
  let best = { d: Infinity, s: 0 }, run = 0;
  for (let i = 1; i < points.length; i++) {
    const [p, q] = [points[i - 1], points[i]];
    const len = dist(p, q);
    const t = len ? Math.max(0, Math.min(1, ((x - p[0]) * (q[0] - p[0]) + (z - p[1]) * (q[1] - p[1])) / len ** 2)) : 0;
    const d = Math.hypot(x - p[0] - t * (q[0] - p[0]), z - p[1] - t * (q[1] - p[1]));
    if (d < best.d) best = { d, s: run + t * len };
    run += len;
  }
  return { ...best, length: run };
}
function along(points, s) {
  for (let i = 1; i < points.length; i++) {
    const len = dist(points[i - 1], points[i]);
    if (s <= len || i === points.length - 1) {
      const t = len ? Math.min(1, s / len) : 0;
      return points[i - 1].map((v, n) => cm(v + t * (points[i][n] - v)));
    }
    s -= len;
  }
}

/**
 * Follow a mapped line on foot, staying within `width` of it and changing build only at the joins.
 * Starts from connected ground at the first end. Reports how far the visitor gets and where they stop.
 */
function follow(a, points, width, back = false) {
  const line = back ? [...points].reverse() : points;
  const total = project(line, ...line[0]).length;
  const near = Math.min(0.75, total / 4);
  const seen = {}, queue = [];
  const push = (region, c) => {
    seen[region] ||= new Set();
    if (seen[region].has(c)) return;
    const g = a.regions[region];
    const p = project(line, ...spot(g, c, a.step));
    if (p.d > width) return;
    seen[region].add(c);
    queue.push([region, c, p.s]);
  };
  for (const [region, g] of Object.entries(a.regions)) {
    const n = Math.ceil((width + near) / a.step);
    const i0 = Math.round((line[0][0] - g.x0) / a.step), k0 = Math.round((line[0][1] - g.z0) / a.step);
    for (let k = k0 - n; k <= k0 + n; k++) for (let i = i0 - n; i <= i0 + n; i++) {
      if (i < 0 || k < 0 || i >= g.w || k >= g.h) continue;
      const c = k * g.w + i, id = a.label[region][c];
      if (id < 0 || a.comps[id].status !== "connected") continue;
      if (project(line, ...spot(g, c, a.step)).s <= near) push(region, c);
    }
  }
  if (!queue.length) return { outcome: "start-not-reached", length: cm(total) };
  let far = { s: -1 };
  const builds = new Set();
  for (let i = 0; i < queue.length; i++) {
    const [region, c, s] = queue[i], g = a.regions[region];
    if (s > far.s) far = { s, region, at: spot(g, c, a.step), ground: cm(g.y[c]) };
    builds.add(region);
    for (const n of neighbours(g, c, (_, b, gate) => gate && g.walk[b])) {
      const cross = g.crossing.get(n);
      if (!cross) { push(region, n); continue; }
      const landed = a.land(cross[1], cross[2], cross[3]);
      if (landed >= 0) push(cross[1], landed);
    }
  }
  if (far.s >= total - near) return { outcome: "followed", length: cm(total), builds: [...builds] };
  return { outcome: "stops-short", length: cm(total), reached: cm(far.s), remaining: cm(total - far.s), stop: far.at, region: far.region,
    ground: far.ground, onLine: along(line, far.s) };
}

/** What share of a mapped line has connected, isolated or no ground beside it. */
function coverageOf(a, points, width) {
  const { length } = project(points, ...points[0]);
  const count = { connected: 0, isolated: 0, none: 0 };
  const n = Math.max(1, Math.ceil(length / 0.5));
  const spans = [];
  for (let i = 0; i <= n; i++) {
    const p = along(points, (length * i) / n);
    const state = nearest(a, p, width) ? "connected" : nearest(a, p, width, () => true) ? "isolated" : "none";
    count[state]++;
    if (spans.at(-1)?.state === state) spans.at(-1).to = p;
    else spans.push({ state, from: p, to: p });
  }
  return { samples: n + 1, ...count, spans };
}

/** Stretches of a mapped line, a metre or longer, with no connected ground beside them. */
function gaps(a, points, width) {
  const { spans } = coverageOf(a, points, width);
  const out = [];
  spans.forEach((s, i) => {
    if (s.state === "connected") return;
    const from = i ? spans[i - 1].to : s.from, to = spans[i + 1]?.from || s.to;
    const length = Math.abs(project(points, ...to).s - project(points, ...from).s);
    const last = out.at(-1);
    if (last && last.end === i) Object.assign(last, { to, length: cm(last.length + length), end: i + 1, isolated: last.isolated || s.state === "isolated" });
    else out.push({ from, to, length: cm(length), start: i, end: i + 1, isolated: s.state === "isolated" });
  });
  return out.filter((g) => g.length >= 1).map(({ start, end, ...g }) => ({
    // "between" cuts a street in two. "end" is a street that stops, with nothing connected past it.
    position: start > 0 && end < spans.length ? "between" : start > 0 || end < spans.length ? "end" : "whole", ...g }));
}

/** Drops of more than LEDGE over one grid step that the walk still lets a visitor take, grouped by place. */
function drops(a) {
  const found = [];
  for (const [region, g] of Object.entries(a.regions)) for (let c = 0; c < g.walk.length; c++) {
    if (!g.walk[c]) continue;
    for (const n of neighbours(g, c, (_, b, gate) => gate && g.walk[b])) {
      const height = Math.abs(g.y[c] - g.y[n]);
      if (n < c || height <= LEDGE) continue;
      const at = spot(g, c, a.step);
      const group = found.find((f) => f.region === region && dist(f.at, at) < 5);
      if (group) { group.steps++; group.height = Math.max(group.height, cm(height)); }
      else found.push({ region, at, steps: 1, height: cm(height) });
    }
  }
  return found;
}

/** Places where an open step passes through a drawn wall, grouped by place. */
function throughWalls(a) {
  const found = [];
  for (const [region, g] of Object.entries(a.regions)) for (const [c, n] of g.through || []) {
    const at = spot(g, c, a.step), group = found.find((f) => f.region === region && dist(f.at, at) < 5);
    if (!group) found.push({ region, at, steps: 1, objects: [g.meshes[n]] });
    else if (++group.steps && !group.objects.includes(g.meshes[n])) group.objects.push(g.meshes[n]);
  }
  return found.sort((p, q) => q.steps - p.steps);
}

/** Barriers that must hold. A leak is an open step across the line, or connected ground on the private side. */
function boundaries(a, barriers) {
  return barriers.map((b) => {
    const [p, q] = b.line, leaks = [];
    const side = ([x, z]) => (q[0] - p[0]) * (z - p[1]) - (q[1] - p[1]) * (x - p[0]);
    const cuts = (u, v) => side(u) * side(v) < 0 && (() => {
      const t = side(u) / (side(u) - side(v));
      const m = [u[0] + t * (v[0] - u[0]), u[1] + t * (v[1] - u[1])];
      return dist(m, p) <= dist(p, q) && dist(m, q) <= dist(p, q);
    })();
    for (const [region, g] of Object.entries(a.regions)) {
      const lo = [Math.min(p[0], q[0]) - 0.3, Math.min(p[1], q[1]) - 0.3], hi = [Math.max(p[0], q[0]) + 0.3, Math.max(p[1], q[1]) + 0.3];
      for (let k = Math.max(0, Math.floor((lo[1] - g.z0) / a.step)); k <= Math.min(g.h - 1, (hi[1] - g.z0) / a.step); k++)
        for (let i = Math.max(0, Math.floor((lo[0] - g.x0) / a.step)); i <= Math.min(g.w - 1, (hi[0] - g.x0) / a.step); i++) {
          const c = k * g.w + i;
          if (!g.walk[c]) continue;
          for (const n of neighbours(g, c, (_, m, gate) => gate && g.walk[m]))
            if (n > c && cuts(spot(g, c, a.step), spot(g, n, a.step))) leaks.push({ region, at: spot(g, c, a.step) });
        }
    }
    const inside = b.inside && nearest(a, b.inside, b.insideRadius ?? 0.3);
    return { id: b.id, source: b.source, access: b.access, line: b.line, inside: b.inside,
      outcome: leaks.length || inside ? "leak" : "holds", leaks: leaks.slice(0, 5), leakCount: leaks.length, reachedInside: inside || null };
  });
}

/** Every open step as flat cell numbers, once per analysis. Steps through a drawn wall are kept apart. */
function mesh(a) {
  if (a.mesh) return a.mesh;
  const base = {}, names = Object.keys(a.regions);
  let size = 0;
  for (const r of names) { base[r] = size; size += a.regions[r].walk.length; }
  const links = new Int32Array(size * 4).fill(-1), walled = new Uint8Array(size * 4), snug = new Uint8Array(size);
  for (const r of names) {
    const g = a.regions[r];
    for (let c = 0; c < g.walk.length; c++) {
      if (!g.walk[c]) continue;
      const near = neighbours(g, c, (_, b, gate) => gate && g.walk[b]);
      snug[base[r] + c] = near.length < 4 ? 1 : 0;
      near.forEach((n, i) => {
        const cross = g.crossing.get(n), at = cross ? a.land(cross[1], cross[2], cross[3]) : n;
        if (at < 0) return;
        links[(base[r] + c) * 4 + i] = base[cross ? cross[1] : r] + at;
        walled[(base[r] + c) * 4 + i] = inWall(g, c, n) ? 1 : 0;
      });
    }
  }
  return (a.mesh = { base, names, size, links, walled, snug });
}

/** Shortest open path between two spots that passes through no drawn wall, as [region, x, z] points. */
function route(a, from, to) {
  const start = a.land(from.region, ...from.point), goal = a.land(to.region, ...to.point);
  if (start < 0 || goal < 0) return null;
  const { base, names, size, links, walled, snug } = mesh(a);
  const prev = new Int32Array(size).fill(-1), first = base[from.region] + start, end = base[to.region] + goal;
  prev[first] = first;
  // Keep off the edges where possible: skim cells beside a blocked one only when there is no other way.
  let now = [first], later = [];
  while (now.length || later.length) {
    if (!now.length) { now = later; later = []; }
    const next = [];
    for (const c of now) {
      if (c === end) {
        const path = [];
        for (let k = c; ; k = prev[k]) {
          const r = names.findLast((n) => base[n] <= k);
          path.push([r, ...spot(a.regions[r], k - base[r], a.step)]);
          if (k === first) return path.reverse();
        }
      }
      for (let i = c * 4; i < c * 4 + 4; i++) {
        const n = links[i];
        if (n < 0 || walled[i] || prev[n] >= 0) continue;
        prev[n] = c;
        (snug[n] ? later : next).push(n);
      }
    }
    now = next;
  }
  return null;
}

/** Deliberate faults for the negative controls. Each returns a changed copy and never touches the scene. */
const inject = {
  /** Wall a disc of ground off from everything around it. */
  island(survey, { region, at, inner = 1, outer = 1.5 }) {
    return edit(survey, region, (g, c, p) => { const d = dist(p, at); if (d >= inner && d <= outer) g.walk[c] = 0; });
  },
  /** Drop every join out of a build, so it can be entered and never left. */
  oneWay(survey, { region }) {
    const copy = edit(survey, region, () => {});
    copy.regions[region].cross = [];
    copy.regions[region].walk = copy.regions[region].walk.map((w, c) => (survey.regions[region].cross.some((x) => x[0] === c) ? 0 : w));
    return copy;
  },
  /** Open a private threshold by paving a strip across its line. */
  openGate(survey, { region, from, to, half = 0.3 }) {
    const copy = edit(survey, region, (g, c, p) => { if (project([from, to], ...p).d <= half) g.walk[c] = 2; });
    const g = copy.regions[region];
    for (let c = 0; c < g.walk.length; c++) if (g.walk[c]) {
      if (c + 1 < g.walk.length && (g.walk[c] === 2 || g.walk[c + 1] === 2) && g.walk[c + 1]) g.right[c] = 1;
      if (c + g.w < g.walk.length && (g.walk[c] === 2 || g.walk[c + g.w] === 2) && g.walk[c + g.w]) g.down[c] = 1;
    }
    return copy;
  },
};
function edit(survey, region, change) {
  const g = survey.regions[region];
  const next = { ...g, walk: g.walk.slice(), right: g.right.slice(), down: g.down.slice() };
  delete next.crossing;
  for (let c = 0; c < next.walk.length; c++) change(next, c, spot(g, c, survey.step));
  return { ...survey, regions: { ...survey.regions, [region]: next } };
}

module.exports = { analyse, islands, nearest, statusAt, follow, coverageOf, gaps, drops, throughWalls, boundaries, route, inject, project, spot, LEDGE };
