// Read-only Afterlight travel observations, issues #552 and #749. Run from the repository root.
// --connectivity surveys every build and says which ground, routes and places normal walking joins up.
const fs = require("node:fs");
const { execFileSync } = require("node:child_process");
const { parseArgs } = require("node:util");
const { createHash } = require("node:crypto");
const { chromium } = require("playwright");
const { sites, attempt, openBuilds, surveyBuild, driveRoutes } = require("./walk-browser.cjs");
const graph = require("./walk-graph.cjs");

const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();
const network = "public/path-network.json";
const skeleton = "public/map/skeleton.json";
const dependencies = ["src", "data", "pilot.html", "vite.config.ts", "package-lock.json", network, skeleton,
  "scripts/coverage/walk.cjs", "scripts/coverage/walk-browser.cjs", "scripts/coverage/walk-graph.cjs", "public/scorecard.json"];
function fingerprint() {
  const hash = createHash("sha256");
  const files = git("ls-files", "-z", "--cached", "--others", "--exclude-standard", "--", ...dependencies);
  for (const file of files.split("\0").filter(Boolean).sort()) {
    hash.update(file).update("\0").update(createHash("sha256").update(fs.readFileSync(file)).digest());
  }
  return hash.digest("hex");
}

function bounds(points) {
  if (!points.every(p => p?.length === 2 && p.every(Number.isFinite))) return null;
  const xs = points.map(p => p[0]), zs = points.map(p => p[1]);
  return [Math.min(...xs), Math.min(...zs), Math.max(...xs), Math.max(...zs)];
}

function inventory(s) {
  const { records } = JSON.parse(fs.readFileSync(network));
  const base = JSON.parse(fs.readFileSync(skeleton));
  const { areas } = JSON.parse(fs.readFileSync("data/areas.json"));
  const owner = (field, id) => areas.find(a => a.match[field]?.includes(id))?.id || "whole-resort";
  const nodes = new Map(), edges = [], destinations = [];
  function node(id, point) {
    if (nodes.has(id) && JSON.stringify(nodes.get(id).point) !== JSON.stringify(point))
      throw Error("Inconsistent junction " + id);
    nodes.set(id, { id, point });
    return id;
  }
  function edge(id, kind, source, sourceId, [area = "whole-resort", ...neighbours], points,
                access = "unknown", regions, photos = [], ends = [id + ":a", id + ":b"]) {
    const box = bounds(points);
    const untested = { outcome: "untested", reason: box ? "not-probed" : "unplaced" };
    edges.push({ id, kind, source, sourceId, area, neighbours, access, points, bounds: box,
      ...(!box && { unplacedReason: "unregistered portal coordinates" }), regions, photos,
      from: node(ends[0], points[0]), to: node(ends[1], points[1]),
      forward: untested, reverse: untested });
  }
  const routes = records.filter(r => r.kind === "path-route");
  for (const r of records) {
    if (r.kind === "path-segment") {
      const route = routes.find(t => t.segments.includes(r.id));
      edge("walk:" + r.id, r.kind, network, r.id, route?.areas || [], r.axis,
        route?.access, undefined, [], r.junctions);
    } else if (r.kind === "path-tunnel") {
      edge("walk:" + r.id, r.kind, network, r.id, r.areas || [], r.portals.map(p => p.point),
        r.access, undefined, r.sources, r.portals.map(p => "walk:" + p.id));
    }
  }
  // Base is an independent seed. Preserve streets not shared with path-network and
  // keep destination footprints separate from traversable geometry (especially water).
  for (const street of base.streets) {
    const shared = routes.find(r => r.id === "path-route:" + street.id &&
      JSON.stringify(r.axis) === JSON.stringify(street.points));
    if (shared) {
      for (const e of edges) if (shared.segments.includes(e.sourceId)) e.baseStreet = street.id;
    } else for (let i = 1; i < street.points.length; i++) {
      const key = "walk:street:" + street.id;
      edge(key + ":" + i, "base-street", skeleton, street.id, [owner("streets", street.id)],
        street.points.slice(i - 1, i + 1), "unknown", undefined, [], [key + ":v" + (i - 1), key + ":v" + i]);
    }
  }
  function destination(kind, sourceId, area, points) {
    destinations.push({ id: "walk:" + kind + ":" + sourceId, kind, source: skeleton, sourceId,
      area, access: "unknown", bounds: bounds(points), outcome: "untested" });
  }
  for (const pool of base.pools) destination("pool-surround", pool.id, owner("pools", pool.id), pool.ring);
  for (const a of base.areas.filter(a => a.kind === "car_park"))
    destination("parking", a.name, owner("parking", a.name), a.ring);
  for (const place of base.places) destination("place", place.name, "whole-resort", [place.at]);
  for (const g of base.gardenGates) destination("garden-gate", g.join(","), "whole-resort", [g]);
  for (const name of ["beach", "restaurant", "paseo"]) {
    const feature = base.seafront[name];
    destination("seafront", name, owner("seafront", name), feature.points || feature.ring);
  }

  const joins = [
    ["eva-gate", "middle-pool", "eva", "elena", "eva", ["IMG_2340"]],
    ["picasso", "picasso", "eva", "elena", "eva"],
    ["teodoro", "seaward-lanes", "eva", "eva", "jorge"],
    ["lawn", "south-pool", "seaward-lanes", "jorge", "coast"],
    ["promenade", "picasso", "paseo", "elena", "coast"],
  ];
  if (s.joins.length !== joins.length) throw Error("Reconcile crossing count with joins.ts");
  joins.forEach(([name, area, neighbour, a, b, photos], i) => {
    const j = s.joins[i];
    if (j.regions[0] !== a || j.regions[1] !== b) throw Error("Reconcile crossing " + name);
    edge("walk:" + name, "join", "src/pilot/joins.ts", "joins[" + i + "]",
      [area, neighbour], j.points, "public", j.regions, photos);
  });
  edge("walk:silvia-patricia", "lead", skeleton, "patricia", ["seaward-lanes", "middle-pool"],
    s.silvia, "unknown", ["elena", "elena"], ["IMG_2664"]);
  edge("walk:mp2-threshold", "threshold", "data/middle_pool_lane_frontages.json", "doorway",
    ["middle-pool"], s.threshold, "restricted", ["elena", "elena"], ["IMG_2334", "IMG_2664"]);
  edge("walk:dali-gate", "closed-gate", "data/coastal_gate.json", "dali-coastal-gate",
    ["dali", "paseo"], s.dali, "unknown", ["coast", "coast"], ["IMG_2297"]);
  if (s.guillermo) edge("walk:guillermo-lower", "lead", skeleton, "guillermo", ["seaward-lanes", "main-pool", "paseo"],
    s.guillermo, "unknown", ["jorge", "jorge"], ["IMG_2822", "IMG_2599", "IMG_2600"]);
  const ids = [...edges, ...destinations].map(r => r.id);
  if (new Set(ids).size !== ids.length) throw Error("Duplicate travel ID");
  return { nodes: [...nodes.values()], edges, destinations };
}

function demonstratedStop({ reason, trace }) {
  return reason === "stalled" && trace.some(s => Math.hypot(s.x - trace[0].x, s.z - trace[0].z) > 0.01);
}

function classify(attempt, access) {
  const { trace, reason } = attempt;
  const entry = trace[0], exit = trace.at(-1);
  // A newly loaded scene may not yet have a raycastable ground during the veil.
  // Keep this evidence separate from missing support while the visitor can walk.
  const lacksSupport = p => !p.walkable || !Number.isFinite(p.floor) ||
    !Number.isFinite(p.support) || Math.abs(p.support - p.floor) > 0.12;
  const unsupported = trace.find(p => !p.moving && lacksSupport(p));
  const veilSupportUnavailable = trace.filter(p => p.moving && lacksSupport(p)).length;
  let worstStep = 0, longestStride = 0;
  for (let i = 1; i < trace.length; i++) {
    const a = trace[i - 1], b = trace[i];
    worstStep = Math.max(worstStep, Math.abs(b.floor - a.floor));
    longestStride = Math.max(longestStride, Math.hypot(b.x - a.x, b.z - a.z));
  }
  // W travels at most 2.1 m/s * 0.1 s per frame. Preserve the existing loading
  // veil as a finding even if the player reappears in precisely the same place.
  const defects = [];
  if (unsupported) defects.push("missing-support");
  if (longestStride > 0.25) defects.push("jump");
  if (trace.some(p => p.moving) || entry?.region !== exit?.region) defects.push("transition");
  if (worstStep > 0.25) defects.push("large-step");
  let outcome;
  if (!trace.length) outcome = "unavailable";
  else if (access === "restricted" && reason === "arrived") outcome = "boundary-breach";
  else if (unsupported) outcome = "unsupported";
  else if (reason === "arrived") outcome = defects.length ? "passable-with-defect" : "passed";
  else if (demonstratedStop(attempt)) outcome = "blocked";
  else outcome = "inconclusive";
  return { ...attempt, outcome, entry, exit, worstStep, longestStride, defects,
    veilSupportUnavailable, ...(unsupported && { unsupported }), ...(reason === "stalled" && { stall: exit }) };
}

function oneWay(a, b) {
  return (a.reason === "arrived" && demonstratedStop(b)) ||
    (b.reason === "arrived" && demonstratedStop(a));
}

const launch = () => chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined,
  args: process.env.WALK_MESA ? ["--use-gl=angle", "--use-angle=gl-egl", "--ignore-gpu-blocklist",
    "--disable-software-rasterizer"] : ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
});

// Everything the builds could cover: the mapped resort and the paseo, not the open beach beyond it.
const extent = [-262, -102, 162, 262];

async function visitorPage(browser, url, query, errors) {
  const page = await browser.newPage({ viewport: { width: 240, height: 180 } });
  page.setDefaultTimeout(480000);
  page.on("pageerror", e => errors.push(e.message));
  await page.goto(url + "/afterlight?autostart=1&t=midday" + query, { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => window.__pilot?.frames > 1);
  return page;
}

/** Read the four builds' own collision, ground and joins. The coast is slow to test, so it gets its own page. */
async function takeSurvey(page, coast, { step, quality }) {
  // 0.3 m finds any patch at least 0.43 m across. The narrowest authored path is 0.62 m.
  const scan = async (from, id) => {
    const g = await from.evaluate(surveyBuild, [id, step, 0.3, extent]);
    console.log("Surveyed", id, g.w + "x" + g.h, g.ms + " ms");
    return [id, g];
  };
  const inland = async () => {
    const standing = await page.evaluate(() => ({ region: window.__pilot.region,
      point: [window.__pilot.player.x, window.__pilot.player.z] }));
    const opened = await page.evaluate(openBuilds);
    if (Math.hypot(standing.point[0] - opened.entry.point[0], standing.point[1] - opened.entry.point[1]) > 0.5 ||
        standing.region !== opened.entry.region) throw Error("The normal entry moved: " + JSON.stringify(standing));
    const rows = [];
    for (const id of ["elena", "eva", "jorge"]) rows.push(await scan(page, id));
    return { ...opened, sites: await page.evaluate(sites), rows };
  };
  const [{ rows, ...rest }, sea] = await Promise.all([inland(), coast.then(p => scan(p, "coast"))]);
  return { step, quality, entryUrl: "/afterlight", ...rest, regions: Object.fromEntries([...rows, sea]) };
}

function unpack(survey) {
  const regions = {};
  for (const [id, g] of Object.entries(survey.regions)) {
    const bits = Buffer.from(g.bits, "base64"), raw = Buffer.from(g.y, "base64");
    const pick = bit => Uint8Array.from(bits, b => (b & bit ? 1 : 0));
    regions[id] = { ...g, walk: pick(1), right: pick(2), down: pick(4), wallRight: pick(8), wallDown: pick(16),
      y: Float32Array.from({ length: bits.length }, (_, i) => raw.readInt16LE(i * 2) / 1000) };
  }
  return { step: survey.step, regions };
}

/** Which audit area owns a point, from the published area grid. */
function ownership() {
  const { grid: g } = JSON.parse(fs.readFileSync("public/scorecard.json"));
  return ([x, z]) => {
    const code = g.rows[Math.floor((z - g.z0) / g.step)]?.[Math.floor((x - g.x0) / g.step)];
    return code && code !== "." ? g.areas[code.charCodeAt(0) - 97] : "between areas";
  };
}

const tally = (rows, key) => rows.reduce((n, r) => ({ ...n, [r[key]]: (n[r[key]] || 0) + 1 }), {});

function connectivity(raw) {
  const survey = unpack(raw), a = graph.analyse(survey, raw.entry), owner = ownership();
  const inv = inventory(raw.sites);
  const base = JSON.parse(fs.readFileSync(skeleton));
  const { records } = JSON.parse(fs.readFileSync(network));
  const clearance = id => records.find(r => r.kind === "path-route" && r.segments.includes(id))?.nominalClearanceM || 1.2;

  // Mapped lines are good to 1 or 2 m, so ground counts as theirs within 1.5 m or half their nominal width.
  const routes = inv.edges.filter(e => !e.regions).map(e => {
    const row = { id: e.id, area: e.area, neighbours: e.neighbours, access: e.access, points: e.points };
    if (!e.bounds) return { ...row, status: "unplaced", reason: e.unplacedReason };
    const width = Math.max(1.5, clearance(e.sourceId) / 2);
    const forward = graph.follow(a, e.points, width), reverse = graph.follow(a, e.points, width, true);
    const ground = graph.coverageOf(a, e.points, width);
    const status = forward.outcome === "followed" && reverse.outcome === "followed" ? "connected"
      : forward.outcome === "followed" || reverse.outcome === "followed" ? "one-way"
      : ground.connected ? "broken" : ground.isolated ? "isolated" : "no-ground";
    return { ...row, width, status, ground, forward, reverse };
  });

  const shapes = {
    ...Object.fromEntries(base.pools.map(p => ["walk:pool-surround:" + p.id, { line: [...p.ring, p.ring[0]], r: 3 }])),
    ...Object.fromEntries(base.areas.filter(p => p.kind === "car_park").map(p => ["walk:parking:" + p.name, { line: [...p.ring, p.ring[0]], r: 1.5 }])),
    ...Object.fromEntries(["beach", "restaurant", "paseo"].map(n => ["walk:seafront:" + n,
      { line: base.seafront[n].points || [...base.seafront[n].ring, base.seafront[n].ring[0]], r: 2 }])),
  };
  // One row per street, with its missing stretches merged. The segments above are the same ground in finer rows.
  const streets = records.filter(r => r.kind === "path-route").map(r => {
    const width = Math.max(1.5, r.nominalClearanceM / 2), length = graph.project(r.axis, ...r.axis[0]).length;
    const missing = graph.gaps(a, r.axis, width).map(g => ({ ...g, areas: [...new Set([owner(g.from), owner(g.to)])] }));
    return { id: r.id, areas: r.areas, access: r.access, length: Math.round(length * 10) / 10,
      connected: Math.round((length - missing.reduce((n, g) => n + g.length, 0)) * 10) / 10, gaps: missing };
  });

  const destinations = inv.destinations.map(d => {
    const at = [d.bounds[0], d.bounds[1]], shape = shapes[d.id] || { line: [at, at], r: 3 };
    // The beach outline runs far outside the resort. Judge only the part the survey covers.
    const inside = p => p[0] > extent[0] && p[0] < extent[2] && p[1] > extent[1] && p[1] < extent[3];
    const line = shape.line.filter(inside);
    let near = null;
    for (const r of [shape.r, 60]) {
      for (let i = 0; i < line.length; i++) {
        const [p, q] = [line[i], line[i + 1] || line[i]], n = Math.max(1, Math.ceil(Math.hypot(p[0] - q[0], p[1] - q[1])));
        for (let t = 0; t < n; t++) {
          const hit = graph.nearest(a, [p[0] + (q[0] - p[0]) * t / n, p[1] + (q[1] - p[1]) * t / n], near ? near.distance : r);
          if (hit && (!near || hit.distance < near.distance)) near = hit;
        }
      }
      if (near) break;
    }
    const beside = line.length > 1 ? graph.coverageOf(a, line, shape.r) : null;
    return { id: d.id, kind: d.kind, area: d.area, access: d.access, within: shape.r,
      status: near && near.distance <= shape.r ? "reached" : "not-reached",
      nearest: near && { at: near.at, region: near.region, distance: near.distance },
      ...(beside && { edgeReached: Math.round(100 * beside.connected / beside.samples) / 100 }) };
  });

  const joins = inv.edges.filter(e => e.kind === "join").map(e => {
    // Both ends of a join stand on opposite sides of its crossing, one in each build.
    const [p, q] = e.points, [from, to] = e.regions;
    const leg = (r1, u, r2, v) => {
      const start = a.land(r1, ...u), end = a.land(r2, ...v);
      if (start < 0 || end < 0) return "no-ground";
      const c = a.comps[a.label[r1][start]], n = a.label[r2][end];
      return c.out.has(n) ? "joined" : "not-joined";
    };
    // The two builds draw the same ground. Where they disagree on its height the visitor is lifted or dropped.
    const change = (r1, r2) => {
      const g = survey.regions[r1], next = survey.regions[r2];
      const steps = g.cross.filter(c => c[1] === r2 && Math.hypot(...graph.spot(g, c[0], raw.step).map((v, n) => v - (p[n] + q[n]) / 2)) < 6)
        .map(c => [a.land(r2, c[2], c[3]), c[0]]).filter(c => c[0] >= 0).map(([n, c]) => next.y[n] - g.y[c]);
      return steps.length ? Math.round(steps.reduce((w, v) => (Math.abs(v) > Math.abs(w) ? v : w)) * 100) / 100 : null;
    };
    return { id: e.id, access: e.access, areas: [e.area, ...e.neighbours], regions: e.regions, points: e.points,
      forward: leg(from, p, to, q), reverse: leg(to, q, from, p), heightChange: [change(from, to), change(to, from)] };
  });

  const { list, specks } = graph.islands(a);
  const views = raw.views.map(v => ({ id: v.id, label: v.label, region: v.region, point: v.point,
    status: graph.nearest(a, v.point, 0.5, undefined, v.region) ? "connected" : graph.nearest(a, v.point, 0.5, () => true, v.region) ? "isolated" : "no-ground" }));
  for (const i of list) {
    i.owner = owner(i.centre);
    i.views = views.filter(v => v.region === i.region && v.status === "isolated" &&
      graph.nearest(a, v.point, 0.5, c => c.id === i.component, v.region)).map(v => v.id);
    i.routes = routes.filter(r => r.ground?.isolated && graph.nearest(a, i.centre, 0.2) === null &&
      graph.project(r.points, ...i.centre).d <= r.width).map(r => r.id);
  }
  // Drops no visitor could step down. Repeat the search without them to see what depends on one.
  const flat = graph.analyse(survey, raw.entry, { ledges: false });
  const solid = graph.analyse(survey, raw.entry, { throughWalls: false });
  const size = (x, region) => x.comps.filter(c => c.region === region && c.status === "connected").reduce((n, c) => n + c.cells.length, 0) * raw.step ** 2;
  const area = Object.keys(raw.regions).map(region => ({ region, connected: Math.round(size(a, region)),
    withoutDrops: Math.round(size(flat, region)), withoutWallSteps: Math.round(size(solid, region)),
    isolated: Math.round(list.filter(i => i.region === region && i.kind === "isolated").reduce((n, i) => n + i.area, 0) * 10) / 10,
    pastAJoin: Math.round(list.filter(i => i.region === region && i.kind === "past-a-join").reduce((n, i) => n + i.area, 0) * 10) / 10 }));
  const drops = graph.drops(a).map(d => ({ ...d, owner: owner(d.at) }));
  const walls = graph.throughWalls(a).map(d => ({ ...d, owner: owner(d.at) }));
  // Ground that is only reached over one of those drops, or through one of those walls.
  const onlyBy = other => graph.islands(other, { minArea: 1 }).list.filter(i => graph.statusAt(a, i.region, ...i.centre) === "connected")
    .map(i => ({ region: i.region, area: i.area, centre: i.centre, bounds: i.bounds, owner: owner(i.centre) }));
  const beyondDrops = onlyBy(flat), beyondWalls = onlyBy(solid);

  const probes = inv.edges.filter(e => ["lead", "threshold", "closed-gate"].includes(e.kind)).map(e => ({
    id: e.id, kind: e.kind, access: e.access, areas: [e.area, ...e.neighbours], points: e.points,
    start: graph.nearest(a, e.points[0], 0.3) ? "connected" : "not-connected",
    end: graph.nearest(a, e.points[1], 0.3) ? "connected" : "not-connected",
    forward: graph.follow(a, e.points, 1), reverse: graph.follow(a, e.points, 1, true) }));
  const barriers = graph.boundaries(a, raw.sites.barriers);
  // Ground the walk reaches although nobody has confirmed that the public may use it.
  const unconfirmed = raw.sites.unconfirmed.map(u => ({ ...u, reached: graph.nearest(a, u.point, 0.5) !== null }));
  const controls = injected(survey, raw);
  const placed = routes.filter(r => r.status !== "unplaced");
  const report = { version: 1, revision: git("rev-parse", "HEAD"), base: git("rev-parse", "origin/main"),
    timestamp: new Date().toISOString(), inputDigest: fingerprint(), browser: raw.browser,
    mode: "Afterlight " + raw.quality + " midday, collision survey every " + raw.step + " m",
    datum: "map X east, Z south, Y local scene ground in metres", entry: { url: raw.entryUrl, ...raw.entry },
    summary: { ground: area, islands: { isolated: list.filter(i => i.kind === "isolated").length,
        pastAJoin: list.filter(i => i.kind === "past-a-join").length,
        traps: list.filter(i => i.kind === "trap").length, specksUnderTenthOfSquareMetre: specks },
      joins: { directions: joins.length * 2, joined: joins.flatMap(j => [j.forward, j.reverse]).filter(x => x === "joined").length },
      streets: { total: streets.length, whole: streets.filter(s => !s.gaps.length).length,
        metres: Math.round(streets.reduce((n, s) => n + s.length, 0)), connectedMetres: Math.round(streets.reduce((n, s) => n + s.connected, 0)),
        gaps: streets.flatMap(s => s.gaps).length, gapsBetween: streets.flatMap(s => s.gaps).filter(g => g.position === "between").length },
      routes: { total: routes.length, ...tally(routes, "status"), directions: placed.length * 2,
        directionsFollowed: placed.flatMap(r => [r.forward, r.reverse]).filter(x => x.outcome === "followed").length,
        accessUnknown: routes.filter(r => r.access === "unknown").length },
      destinations: { total: destinations.length, ...tally(destinations, "status"), accessUnknown: destinations.filter(d => d.access === "unknown").length },
      barriers: tally(barriers, "outcome"), badLandings: a.bad.length,
      drops: drops.length, throughWalls: walls.length, groundBeyondWalls: Math.round(beyondWalls.reduce((n, w) => n + w.area, 0) * 10) / 10 },
    joins, streets, routes, destinations, islands: list, drops, beyondDrops, throughWalls: walls, beyondWalls, views, barriers, unconfirmed, probes, controls };
  return { report, a };
}

/** The same analysis on deliberately broken copies of the survey. Each must be noticed. */
function injected(survey, raw) {
  const run = broken => graph.analyse(broken, raw.entry);
  const { inject } = graph;
  const [promenade] = raw.sites.joins.slice(-1);
  const at = raw.entry.point, target = raw.sites.barriers.find(b => b.id === "mp2-threshold");
  const spot = raw.views.find(v => v.id === "MP2R").point;
  const island = run(inject.island(survey, { region: "elena", at: spot }));
  const trap = run(inject.oneWay(survey, { region: "coast" }));
  const middle = target.line[0].map((v, i) => (v + target.line[1][i]) / 2);
  const past = target.inside.map((v, i) => v + (v - raw.sites.threshold[0][i]) * 0.4);
  const opened = run(inject.openGate(survey, { region: "elena", from: raw.sites.threshold[0], to: past }));
  const rows = [
    { id: "island", change: "A ring closed round camera MP2R", expected: "island", found: graph.statusAt(island, "elena", ...spot) },
    { id: "one-way-trap", change: "Every join out of the coast build removed", expected: "one-way-trap", found: graph.statusAt(trap, "coast", ...promenade.points[1]) },
    { id: "private-gate", change: "Private MP2 threshold paved over", expected: "leak",
      found: graph.boundaries(opened, [target])[0].outcome, line: middle },
    { id: "untouched-entry", change: "None of the three may disturb the entry", expected: "connected",
      found: [island, trap, opened].every(x => graph.statusAt(x, raw.entry.region, ...at) === "connected") ? "connected" : "changed" },
  ];
  return rows.map(r => ({ ...r, passed: r.expected === r.found }));
}

/** Walk to every reached place, join and named view and back, through no drawn wall, with the visitor's own Player and collision. */
async function journeys(page, { report, a }) {
  const { point, region } = report.entry, entry = { region, point };
  const goals = [
    ...report.destinations.filter(d => d.status === "reached").map(d => ({ id: d.id, region: d.nearest.region, point: d.nearest.at })),
    ...report.joins.flatMap(j => j.regions.map((r, i) => ({ id: j.id + ":" + r, region: r, point: j.points[i] }))),
    ...report.views.filter(v => v.status === "connected").map(v => ({ id: "view:" + v.id, region: v.region,
      // A camera can stand a little off the ground it looks along. Start from the ground beside it.
      point: graph.nearest(a, v.point, 0.5, undefined, v.region).at })),
  ];
  const routes = goals.flatMap(g => [["out", entry, g], ["back", g, entry]].map(([way, u, v]) =>
    ({ id: g.id + ":" + way, path: graph.route(a, u, v) })));
  const missing = routes.filter(r => !r.path).map(r => ({ id: r.id, outcome: "no-route" }));
  const results = [], planned = routes.filter(r => r.path);
  for (let i = 0; i < planned.length; i += 10) results.push(...await page.evaluate(driveRoutes, planned.slice(i, i + 10)));
  return [...results, ...missing].map(r => ({ ...r, ...(r.metres && { metres: Math.round(r.metres), worstStep: Math.round(r.worstStep * 1000) / 1000 }) }));
}

async function runConnectivity({ url, out, map, survey: file, step, quality }) {
  const inputDigest = fingerprint(), errors = [], browser = await launch();
  try {
    let raw;
    const query = "&q=" + quality;
    if (file && fs.existsSync(file)) {
      raw = JSON.parse(fs.readFileSync(file));
      if (raw.inputDigest !== inputDigest || raw.quality !== quality) throw Error("The saved survey came from different inputs. Delete it and survey again.");
    }
    // The normal entry: no camera, no pose. Only the title card is skipped.
    const entry = visitorPage(browser, url, query, errors);
    const coast = raw ? null : visitorPage(browser, url, query + "&cam=P2", errors);
    const page = await entry;
    if (raw) await page.evaluate(openBuilds);
    else {
      raw = { inputDigest, browser: browser.version(), ...await takeSurvey(page, coast, { step: Number(step), quality }) };
      if (file) fs.writeFileSync(file, JSON.stringify(raw));
      await (await coast).close();
    }
    const result = connectivity(raw);
    const { report } = result;
    report.journeys = await journeys(page, result);
    report.summary.journeys = tally(report.journeys, "outcome");
    if (errors.length) throw Error(errors.join("\n"));
    if (fingerprint() !== inputDigest) throw Error("Inputs changed during capture");
    // One row per line, so a changed finding is a changed line.
    fs.writeFileSync(out, "{\n" + Object.entries(report).map(([k, v]) => JSON.stringify(k) + ": " +
      (Array.isArray(v) && v.length ? "[\n" + v.map(r => JSON.stringify(r)).join(",\n") + "\n]" : JSON.stringify(v))).join(",\n") + "\n}\n");
    if (map) fs.writeFileSync(map, require("./walk-map.cjs").draw(result));
    console.log(JSON.stringify(report.summary, null, 1));
    const failed = report.controls.filter(c => !c.passed);
    if (failed.length) throw Error("Negative controls not noticed: " + failed.map(c => c.id).join(", "));
  } finally { await browser.close(); }
}

async function run({ url, out, captures, edge, region, touch }) {
  const inputDigest = fingerprint();
  const browser = await launch();
  const errors = [];
  try {
    if (captures) fs.mkdirSync(captures, { recursive: true });
    const viewport = captures ? { width: 450, height: 600 } : { width: 240, height: 180 };
    const page = await browser.newPage({ viewport, ...(touch && { hasTouch: true, isMobile: true }) });
    page.setDefaultTimeout(480000);
    page.on("pageerror", e => errors.push(e.message));
    page.on("response", r => { if (r.status() >= 400 && !r.url().endsWith("/favicon.ico"))
      errors.push(r.status() + " " + new URL(r.url()).pathname); });
    await page.goto(url + "/photos-ref/IMG_2340.jpg");
    const report = { version: 1, revision: git("rev-parse", "HEAD"), base: git("rev-parse", "origin/main"),
      timestamp: new Date().toISOString(), inputDigest, dependencies, viewport,
      browser: browser.version(), mode: "Afterlight " + (touch ? "touch stick" : "keyboard") + " performance midday",
      datum: "map X east, Z south, Y local scene ground in metres",
      ...inventory(await page.evaluate(sites)), errors };
    const selected = report.edges.filter(e => edge ? edge.includes(e.id) : e.regions);
    if (!selected.length || edge?.some(id => !selected.find(e => e.id === id))) throw Error("Unknown edge");
    for (const e of selected) {
      if (!e.regions) {
        if (!e.bounds || !["elena", "eva", "jorge", "coast"].includes(region))
          throw Error("Network probes need placed endpoints and --region elena|eva|jorge|coast");
        e.regions = [region, region];
      }
      const forward = await attempt(page, url, e, false, captures, touch);
      const { retreat, ...leg } = forward;
      e.forward = classify(leg, e.access);
      if (retreat && forward.reason === "arrived") {
        e.reverse = classify({ ...retreat, replay: forward.replay, continuedFromForward: true }, e.access);
      } else {
        if (retreat) e.forward.retreat = classify(retreat, "unknown");
        // Do not step onto a forbidden start or accept a camera fallback as a reverse test.
        if (e.regions[0] === e.regions[1] && forward.canStandAtTarget === false)
          e.reverse = classify({ reason: "entry-unavailable", trace: [], rejectedPoint: e.points[1] }, e.access);
        else e.reverse = classify(await attempt(page, url, e, true, captures, touch), e.access);
      }
      e.oneWayTrap = oneWay(e.forward, e.reverse);
      console.log(e.id, e.forward.outcome, e.reverse.outcome, e.oneWayTrap ? "ONE-WAY" : "");
    }
    if (errors.length) throw Error(errors.join("\n"));
    if (fingerprint() !== inputDigest) throw Error("Inputs changed during capture");
    fs.writeFileSync(out, JSON.stringify(report) + "\n");
  } finally { await browser.close(); }
}

module.exports = { fingerprint, inventory, classify, oneWay, connectivity, unpack };
if (require.main === module) {
  const { values } = parseArgs({ options: {
    url: { type: "string", default: "http://localhost:4552" },
    out: { type: "string", default: "walk.json" },
    captures: { type: "string" }, edge: { type: "string", multiple: true }, region: { type: "string" },
    touch: { type: "boolean" }, connectivity: { type: "boolean" }, survey: { type: "string" }, map: { type: "string" },
    step: { type: "string", default: "0.1" }, quality: { type: "string", default: "performance" },
  } });
  (values.connectivity ? runConnectivity : run)(values).catch(e => { console.error(e); process.exitCode = 1; });
}
