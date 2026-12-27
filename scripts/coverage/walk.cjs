// Read-only Afterlight travel observations, issue #552. Run from the repository root.
const fs = require("node:fs");
const { execFileSync } = require("node:child_process");
const { parseArgs } = require("node:util");
const { createHash } = require("node:crypto");
const { chromium } = require("playwright");
const { sites, attempt } = require("./walk-browser.cjs");

const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();
const network = "public/path-network.json";
const skeleton = "public/map/skeleton.json";
const dependencies = ["src", "data", "pilot.html", "vite.config.ts", "package-lock.json", network, skeleton,
  "scripts/coverage/walk.cjs", "scripts/coverage/walk-browser.cjs"];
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

async function run({ url, out, captures, edge, region }) {
  const inputDigest = fingerprint();
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined,
    args: process.env.WALK_MESA ? ["--use-gl=angle", "--use-angle=gl-egl", "--ignore-gpu-blocklist",
      "--disable-software-rasterizer"] : ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
  });
  const errors = [];
  try {
    if (captures) fs.mkdirSync(captures, { recursive: true });
    const viewport = captures ? { width: 450, height: 600 } : { width: 240, height: 180 };
    const page = await browser.newPage({ viewport });
    page.setDefaultTimeout(480000);
    page.on("pageerror", e => errors.push(e.message));
    page.on("response", r => { if (r.status() >= 400 && !r.url().endsWith("/favicon.ico"))
      errors.push(r.status() + " " + new URL(r.url()).pathname); });
    await page.goto(url + "/photos-ref/IMG_2340.jpg");
    const report = { version: 1, revision: git("rev-parse", "HEAD"), base: git("rev-parse", "origin/main"),
      timestamp: new Date().toISOString(), inputDigest, dependencies, viewport,
      browser: browser.version(), mode: "Afterlight keyboard performance midday",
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
      const forward = await attempt(page, url, e, false, captures);
      const { retreat, ...leg } = forward;
      e.forward = classify(leg, e.access);
      if (retreat && forward.reason === "arrived") {
        e.reverse = classify({ ...retreat, replay: forward.replay, continuedFromForward: true }, e.access);
      } else {
        if (retreat) e.forward.retreat = classify(retreat, "unknown");
        // Do not step onto a forbidden start or accept a camera fallback as a reverse test.
        if (e.regions[0] === e.regions[1] && forward.canStandAtTarget === false)
          e.reverse = classify({ reason: "entry-unavailable", trace: [], rejectedPoint: e.points[1] }, e.access);
        else e.reverse = classify(await attempt(page, url, e, true, captures), e.access);
      }
      e.oneWayTrap = oneWay(e.forward, e.reverse);
      console.log(e.id, e.forward.outcome, e.reverse.outcome, e.oneWayTrap ? "ONE-WAY" : "");
    }
    if (errors.length) throw Error(errors.join("\n"));
    if (fingerprint() !== inputDigest) throw Error("Inputs changed during capture");
    fs.writeFileSync(out, JSON.stringify(report) + "\n");
  } finally { await browser.close(); }
}

module.exports = { fingerprint, inventory, classify, oneWay };
if (require.main === module) {
  const { values } = parseArgs({ options: {
    url: { type: "string", default: "http://localhost:4552" },
    out: { type: "string", default: "walk.json" },
    captures: { type: "string" }, edge: { type: "string", multiple: true }, region: { type: "string" },
  } });
  run(values).catch(e => { console.error(e); process.exitCode = 1; });
}
