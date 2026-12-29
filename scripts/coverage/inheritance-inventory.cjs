const assert = require("node:assert/strict");
const {
  createReadStream,
  readFileSync,
  writeFileSync,
  mkdirSync,
} = require("node:fs");
const { createInterface } = require("node:readline");
const { createGunzip, gunzipSync, gzipSync } = require("node:zlib");
const { createHash } = require("node:crypto");
const { execFileSync } = require("node:child_process");
const { isDeepStrictEqual } = require("node:util");
const { fingerprint } = require("./base-inventory.cjs");
const { cameras, grid } = require("./inheritance-production.cjs");

const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");
const modes = { layout: 1, details: 2, small: 4 };
const read = (path) => JSON.parse(gunzipSync(readFileSync(path)));
const archive = "docs/coverage/base-v2/inventory.json.gz";
const controls = "docs/coverage/views-v2/baseline.json";

// Dashboard code and reports cannot make the measurements invalidate themselves.
function sceneDigest() {
  const files = execFileSync(
    "git",
    [
      "ls-files",
      "-z",
      "--",
      "src",
      "data",
      "public/map",
      "public/models",
      "public/reference-index.json",
      "public/confidence.json",
      "refs/graph.json",
      "package-lock.json",
      "scripts/coverage/base*.cjs",
      "scripts/coverage/base-runtime.js",
      archive,
      controls,
      ":(exclude)src/coverage-geometry",
    ],
    { encoding: "utf8" },
  )
    .split("\0")
    .filter(Boolean);
  assert(files.length);
  return hash(JSON.stringify(files.map((f) => [f, hash(readFileSync(f))])));
}

// The four regional datums differ. Compare the available vertical span within
// each world separately. Even a hidden object expands the envelope. An overlap
// means "unknown", never "inherited". Use a margin for mm-rounded bounds.
function envelope([x, y, z, u, v, w], regions, evidence = {}) {
  const l = Math.floor(x - grid.x - 0.002),
    r = Math.floor(u - grid.x + 0.002);
  const t = Math.floor(z - grid.z - 0.002),
    b = Math.floor(w - grid.z + 0.002);
  if (l < 0 || t < 0 || r >= grid.width || b >= grid.depth) return "outside";
  let any = false,
    span = 0;
  for (const { cells } of regions) {
    let lo = Infinity,
      hi = -Infinity;
    for (let j = t; j <= b; j++)
      for (let i = l; i <= r; i++) {
        const pair = cells[j * grid.width + i];
        if (!pair) continue;
        any = true;
        lo = Math.min(lo, pair[0]);
        hi = Math.max(hi, pair[1]);
        span = Math.max(span, hi - lo);
        if (hi - lo + 0.005 >= v - y) return "unknown";
      }
  }
  evidence.base = +(v - y).toFixed(3);
  evidence.available = +span.toFixed(3);
  return any ? "short" : "empty";
}

const sameBox = (a, b) =>
  b?.length === 6 && a.every((n, i) => Math.abs(n - b[i]) <= 0.0011);
function tagged(expected, observations) {
  if (!observations.length) return "missing";
  if (observations.length !== 1) return "duplicate";
  const o = observations[0];
  if (!o.visible) return "hidden";
  if (expected.hash !== o.hash || !o.hash) return "stale";
  if (
    o.owner !== expected.owner ||
    o.sourceId !== expected.sourceId ||
    o.source !== expected.source ||
    o.region !== expected.region
  )
    return "owner";
  if (!sameBox(expected.bounds, o.bounds)) return "bounds";
  if (!expected.support || !o.support) return "support";
  if (!o.collision) return "collision";
  return "inherited";
}

function supportedPost(o) {
  return Number.isFinite(o.supportGap) && Math.abs(o.supportGap) < 0.003;
}

async function compareInventory(streamFile, productionFile, out) {
  const production = read(productionFile);
  assert.deepEqual(production.grid, grid);
  assert.deepEqual(
    Object.keys(production.regions).sort(),
    Object.keys(cameras).sort(),
  );
  const regions = Object.values(production.regions);
  const baseline = JSON.parse(readFileSync(controls));
  const props = regions.flatMap((r) => r.props);
  const mutations = [
    ...new Set([...props, ...baseline.props].map((p) => p.path)),
  ].filter(
    (path) =>
      !isDeepStrictEqual(
        props.filter((p) => p.path === path),
        baseline.props.filter((p) => p.path === path),
      ),
  );
  const tags = Map.groupBy(
    regions.flatMap((r) => r.tags),
    (t) => t.id,
  );
  const digest = fingerprint();
  assert.equal(production.inputDigest, digest, "Stale production inputs");
  const parts = new Map(),
    observed = {},
    meta = {},
    labels = new Map(),
    explicit = new Map(),
    counts = {};
  const input = createGunzip();
  createReadStream(streamFile)
    .on("error", (e) => input.destroy(e))
    .pipe(input);
  for await (const line of createInterface({ input })) {
    const g = JSON.parse(line);
    if (!g.mode) {
      Object.assign(meta, g);
      continue;
    }
    observed[g.mode] = (observed[g.mode] || 0) + g.rows.length;
    if (g.reason) continue;
    for (const [id, part, , , box] of g.rows) {
      assert(box.length === 6 && box.every(Number.isFinite));
      if (!modes[g.mode]) {
        if (!part.startsWith("part:")) {
          const matches = tags.get(part) || [];
          const found = matches.find(
            (t) => t.region === g.mode && sameBox(box, t.bounds),
          );
          if (!found)
            (meta.batchDifferences ??= []).push({ part, region: g.mode, box });
        }
        continue;
      }
      let item = parts.get(part);
      if (!item) {
        const evidence = {};
        item = { id, mask: 0, state: envelope(box, regions, evidence) };
        if (isGap(item.state)) item.evidence = evidence;
        if (!labels.has(id) || g.mode === "layout") labels.set(id, g.name);
        parts.set(part, item);
      }
      assert.equal(item.id, id, "Ambiguous Base part " + part);
      if (item.mask & modes[g.mode]) item.state = "duplicate";
      item.mask |= modes[g.mode];
      if (g.partId) {
        const rows = explicit.get(part) ?? [];
        rows.push({
          sourceId: g.sourceId,
          source: g.source,
          box,
          visible: g.visible,
        });
        explicit.set(part, rows);
      }
    }
  }
  const { summary, candidates, features, issues, collisions } = meta;
  assert.equal(meta.version, 2);
  assert.equal(meta.inputDigest, digest, "Stale Base inputs");
  assert.equal(summary.observedIds, candidates.length);
  assert.equal(summary.distinctParts, parts.size);
  assert.equal(meta.unresolved.length, summary.unresolvedIds);
  for (const mode of [...Object.keys(modes), ...Object.keys(cameras)]) {
    const count = summary.modes[mode].observations;
    assert(count > 0 && observed[mode] === count, "Incomplete " + mode);
    if (!modes[mode]) {
      const { cells, counts } = production.regions[mode];
      assert.equal(cells.length, grid.width * grid.depth);
      assert.equal(
        counts.members,
        count,
        "Production membership drift " + mode,
      );
    }
  }
  assert(summary.changes, "Supply --previous " + archive + " to #748");
  for (const [key, delta] of Object.entries(summary.changes)) {
    assert(
      !delta.added.length && !delta.removed.length,
      "Reconcile #748 " +
        key +
        " changes before publishing sparse part results",
    );
  }
  const index = new Map(candidates.map((c) => [c.id, c]));
  const sources = new Map(features.map((f) => [f.id, f]));
  const rings = collisions.filter((c) => c.module === "juan-gris-pergolas");
  // Only this family has a reviewed datum and collision contract (#734).
  // The active walk stops before its posts. Check retained rings, not a fictional traversal.
  const checks = [],
    usedRings = new Set();
  for (const part of baseline.pergolas) {
    const item = parts.get(part);
    assert(item && explicit.has(part), "Protected Base part lost " + part);
    const rows = explicit.get(part),
      base = rows[0];
    const expected = {
      ...base,
      owner: base.sourceId,
      region: "elena",
      hash: index.get(item.id).sourceHash,
      bounds: base.box.map((n, i) => (i % 3 === 1 ? n - 0.54 : n)),
      support:
        rows.every((r) => r.visible && sameBox(base.box, r.box)) &&
        item.mask === 7,
    };
    const post = part.includes(":post-");
    const observations = (tags.get(part) || []).map((o) => {
      const ring =
        post && rings.find((c) => isDeepStrictEqual(c.ring, o.footprint));
      const free = ring && !usedRings.has(ring.id);
      if (free) usedRings.add(ring.id);
      return {
        ...o,
        hash: o.source === base.source ? hash(readFileSync(base.source)) : null,
        support: !post || supportedPost(o),
        collision: post ? free && !o.walkable && ring.id : !o.footprint,
      };
    });
    item.state =
      rows.length === 3 ? tagged(expected, observations) : "duplicate";
    checks.push({ part, state: item.state, expected, observations });
  }
  // A beam's datum is only meaningful if the supplying posts still
  // contact their strip. Keep the primary defect on the post itself.
  const unsupported = new Set(
    checks
      .filter((c) => c.part.includes(":post-") && c.state !== "inherited")
      .map((c) => c.expected.sourceId),
  );
  for (const check of checks)
    if (
      unsupported.has(check.expected.sourceId) &&
      check.state === "inherited" &&
      !check.part.includes(":post-")
    ) {
      check.state = parts.get(check.part).state = "support";
    }
  const byId = new Map(candidates.map((c) => [c.id, []]));
  for (const [part, item] of parts) {
    byId.get(item.id).push([part, item.mask, item.state]);
    counts[item.state] = (counts[item.state] || 0) + 1;
  }
  for (const c of candidates) {
    const f = sources.get(c.sourceId);
    c.label = labels.get(c.id);
    c.neighbours = c.areas;
    if (f && (f.areaBasis === "graph" || !f.areaBasis) && f.areas.length === 1)
      c.area = f.areas[0];
    c.totals = {};
    const entries = byId.get(c.id);
    for (const [, , state] of entries)
      c.totals[state] = (c.totals[state] || 0) + 1;
    c.firstGap = entries.find(([, , s]) => isGap(s))?.[0];
    if (c.firstGap) c.example = parts.get(c.firstGap).evidence;
    c.parts = entries.length;
  }
  const totals = Object.values(counts).reduce((a, b) => a + b, 0);
  assert.equal(totals, summary.distinctParts);
  mkdirSync(out, { recursive: true });
  const report = {
    revision: meta.revision,
    base: meta.base,
    inputDigest: digest,
    sceneDigest: sceneDigest(),
    archive: hash(readFileSync(archive)),
    summary,
    counts,
    checks,
    issues,
    batchDifferences: meta.batchDifferences || [],
    protectedMeshes: props.length,
    mutations,
    production: Object.fromEntries(
      Object.entries(production.regions).map(([k, { counts, tags }]) => [
        k,
        { counts, tags },
      ]),
    ),
    unresolved: meta.unresolved,
    candidates,
  };
  writeFileSync(out + "/comparison.json.gz", gzipSync(JSON.stringify(report)));
  // The unchanged #748 part table holds every membership. Store only
  // overrides to the unknown verdict so the map never loads a million IDs.
  const overrides = [...byId]
    .map(([id, rows]) => [id, rows.filter(([, , s]) => s !== "unknown")])
    .filter(([, rows]) => rows.length);
  writeFileSync(
    out + "/parts.json.gz",
    gzipSync(JSON.stringify(Object.fromEntries(overrides))),
  );
  console.log(
    counts,
    mutations,
    report.batchDifferences.length,
    "batch differences",
  );
}
function isGap(s) {
  return ["empty", "short", "missing", "hidden", "bounds"].includes(s);
}
module.exports = {
  compareInventory,
  sceneDigest,
  envelope,
  tagged,
  isGap,
  supportedPost,
};
