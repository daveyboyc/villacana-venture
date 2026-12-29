// Read-only projection of the comparison and the pinned, unapproved #749 draft.
const fs = require("node:fs");
const assert = require("node:assert/strict");
const { gunzipSync, gzipSync } = require("node:zlib");
const { isGap, sceneDigest } = require("./inheritance-inventory.cjs");
const output = "docs/coverage/geometry/";
const unpack = (file) =>
  JSON.parse(gunzipSync(fs.readFileSync(output + file + ".json.gz")));
const areas = require("../../src/coverage-dashboard/snapshot.json").areas;
const destinations =
  require("../../docs/coverage/walk/report.json").destinations;

function family(c) {
  const key = c.producers.join(" ") + " " + c.id;
  if (key.includes("jg-west-patio")) return 756;
  if (/addBuildings|addPorches|addFacadeKit|base:building:/.test(key))
    return 757;
  if (
    c.producers.some((p) => /plant|trees|addProps/i.test(p)) ||
    c.label.startsWith("plant:")
  )
    return 762;
  if (/wall|fence|gate|boundary/i.test(key)) return 758;
  if (/paving|path|ground|steps|ramp/i.test(key)) return 759;
  if (/pool/i.test(key)) return 761;
  if (/plant|trees|garden|props/i.test(key)) return 762;
  return 754;
}
// Mirror the regional camera lists in src/pilot/main.ts. The protected
// reference set contains only a subset of the named visitor viewpoints.
async function pilotCameras() {
  const { createServer } = await import("vite");
  const server = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  });
  try {
    const cameras = [];
    for (const [region, path, key] of [
      ["elena", "area", "HEROES"],
      ["elena", "areas/X3/views", "x3Views"],
      ["eva", "areas/E2/views", "evaViews"],
      ["jorge", "areas/J2/views", "jorgeViews"],
      ["coast", "areas/P2/views", "coastViews"],
    ]) {
      const module = await server.ssrLoadModule("/src/pilot/" + path + ".ts");
      for (const { id, x, z } of module[key]) {
        assert(
          id && Number.isFinite(x) && Number.isFinite(z),
          "Invalid camera " + id,
        );
        cameras.push({ region, id, pose: [x, z] });
      }
    }
    assert.equal(
      new Set(cameras.map((c) => c.id)).size,
      cameras.length,
      "Duplicate camera",
    );
    return cameras;
  } finally {
    await server.close();
  }
}

// A named camera is a viewing lead, never evidence of access. Prefer the
// measured world over area ownership, which often disagrees at a seam.
const localMetres = 50;
function nearest([x, z], region, cameras) {
  const sameWorld = region && cameras.filter((v) => v.region === region);
  const options = sameWorld?.length ? sameWorld : cameras;
  let best,
    distance = Infinity;
  for (const view of options) {
    const metres = Math.hypot(view.pose[0] - x, view.pose[1] - z);
    if (metres < distance) {
      best = view;
      distance = metres;
    }
  }
  if (!best) return { cameraKind: "unavailable" };
  return {
    cam: best.id,
    cameraRegion: best.region,
    cameraDistance: +distance.toFixed(2),
    cameraKind:
      distance <= localMetres && (!region || best.region === region)
        ? "local"
        : "fallback",
  };
}

// Source IDs are shared between a spatial candidate and its diagnostic rows.
// The ordinal only separates otherwise indistinguishable observations.
function findings(issues) {
  const occurrences = new Map();
  return issues.map((i) => {
    const id = i.id || [i.mode, i.producer, i.name].join("/");
    const identity = [i.type, i.mode, id, i.partId].join("|");
    const occurrence = (occurrences.get(identity) || 0) + 1;
    occurrences.set(identity, occurrence);
    return {
      key: "finding|" + identity + "|" + occurrence,
      id,
      area: "whole-resort",
      state: "unlocated",
      label: [i.type, i.mode, i.reason, i.partId].filter(Boolean).join(" · "),
      issue: 748,
    };
  });
}
function centre([x, z, u, w]) {
  return [(x + u) / 2, (z + w) / 2];
}
function project(d, walk, parts, cameras) {
  const routes = [];
  for (const edge of [...walk.routes, ...walk.probes]) {
    const { id, access, forward, reverse } = edge;
    const area = edge.area || edge.areas[0];
    const points = edge.points.filter(Boolean);
    const at = forward?.stop || reverse?.stop || points[0];
    const state =
      access === "restricted"
        ? "lock"
        : !at
          ? "unlocated"
          : forward?.outcome === "followed" && reverse?.outcome === "followed"
            ? "sampled"
            : "break";
    routes.push({
      id,
      state,
      area,
      at,
      points,
      region: forward?.stop
        ? forward.region
        : reverse?.stop
          ? reverse.region
          : forward?.builds?.[0],
      access,
      forward,
      reverse,
      issue: 749,
    });
  }
  for (const d of walk.destinations.filter((d) => d.status === "not-reached")) {
    const box = destinations.find((t) => t.id === d.id)?.bounds;
    routes.push({
      id: d.id,
      area: d.area,
      state: "destination",
      region: d.nearest?.region,
      at: box && centre(box),
      access: d.access,
      issue: d.kind === "pool-surround" ? 569 : 749,
    });
  }
  for (const island of walk.islands)
    routes.push({
      id: "island:" + island.region + ":" + island.component,
      area: island.owner,
      state: "island",
      at: island.centre,
      region: island.region,
      access: "unknown",
      issue: 760,
    });
  for (const b of walk.barriers) {
    const known = routes.find((r) => r.id === "walk:" + b.id);
    if (known) {
      known.boundary = b.outcome;
      continue;
    }
    routes.push({
      id: "walk:" + b.id,
      state: "lock",
      area: "seaward-lanes",
      at: b.line[0],
      points: b.line,
      access: b.access,
      boundary: b.outcome,
      issue: 749,
    });
  }
  for (const r of routes) {
    r.key = r.id;
    if (r.at) Object.assign(r, nearest(r.at, r.region, cameras));
  }
  // Only explicit production part observations identify a world. The Base
  // inventory's regionCandidates are geographical suggestions.
  const regionsByPart = Map.groupBy(
    Object.values(d.production).flatMap((r) => r.tags),
    (t) => t.id,
  );

  const between = walk.streets.flatMap((s) =>
    s.gaps
      .filter((g) => g.position === "between")
      .map((g) => ({ ...g, id: s.id })),
  );
  const rows = d.candidates
    .map((c) => {
      const [x, , z, u, , w] = c.bounds,
        at = centre([x, z, u, w]);
      const gaps = Object.entries(c.totals).reduce(
        (n, [state, count]) => n + (isGap(state) ? count : 0),
        0,
      );
      const state = gaps
        ? "gap"
        : c.totals.inherited === c.parts
          ? "inherited"
          : "unknown";
      const issue = family(c);
      const near = between.find((g) =>
        [g.from, g.to].some(([a, b]) => Math.hypot(at[0] - a, at[1] - b) <= 10),
      );
      const span = Math.max(u - x, w - z);
      // Never infer an actual obstruction from proximity. Route endpoints are
      // review leads. Sort structural gaps before smaller or decorative gaps.
      const priority =
        state !== "gap"
          ? 6
          : c.area === "whole-resort" && !c.neighbours.length
            ? 5
            : near && [758, 759].includes(issue)
              ? 1
              : [756, 757, 758, 759].includes(issue)
                ? 2
                : c.sourceId
                  ? 3
                  : 4;
      const observations =
        parts[c.id]?.flatMap(([id]) => regionsByPart.get(id) ?? []) ?? [];
      const regions = new Set(observations.map((o) => o.region));
      const region = regions.size === 1 ? observations[0].region : undefined;
      return {
        key: c.id,
        id: c.id,
        label: c.label,
        area: c.area,
        neighbours: c.neighbours,
        source: c.sourceId,
        producer: c.producers[0],
        at,
        confidence: c.confidence,
        parts: c.parts,
        gaps,
        issue,
        state,
        priority,
        near: near?.id,
        span,
        region,
        ...nearest(at, region, cameras),
        example: c.example,
        photo: c.evidence[0],
        ids: parts[c.id]?.filter(([, , s]) => isGap(s)).map(([id]) => id),
      };
    })
    .sort(
      (a, b) =>
        a.priority - b.priority || b.span - a.span || a.id.localeCompare(b.id),
    );
  const unresolved = findings(d.issues);
  const all = [...rows, ...routes, ...unresolved];
  assert.equal(
    new Set(all.map((r) => r.key)).size,
    all.length,
    "Duplicate map link key",
  );
  const totals = [...areas.map((a) => a.area), "whole-resort"]
    .map((area) => {
      const list = rows.filter((r) => r.area === area);
      const breaks = routes.filter(
        (r) => r.area === area && r.state === "break",
      );
      return {
        area,
        ids: list.length,
        gaps: list.filter((r) => r.gaps).length,
        inherited: list.filter((r) => r.state === "inherited").length,
        parts: list.reduce((n, r) => n + r.parts, 0),
        missing: list.reduce((n, r) => n + r.gaps, 0),
        breaks: breaks.length,
        between: between.filter((g) => g.areas[0] === area).length,
      };
    })
    .sort(
      (a, b) => b.between - a.between || b.breaks - a.breaks || b.gaps - a.gaps,
    );
  assert.equal(
    totals.reduce((n, r) => n + r.ids, 0),
    d.summary.observedIds,
  );
  assert.equal(
    totals.reduce((n, r) => n + r.parts, 0),
    d.summary.distinctParts,
  );
  return {
    revision: d.revision,
    routeRevision: walk.revision,
    counts: d.counts,
    totals,
    rows,
    routes,
    unresolved,
    between,
  };
}

async function publish(path) {
  const d = unpack("comparison"),
    walk = JSON.parse(fs.readFileSync(path));
  assert.equal(sceneDigest(), d.sceneDigest, "Stale geometry");
  assert.equal(
    walk.revision,
    "6dbd48f9907faa5c61fdba1dcdbd9045d397be94",
    "Review new #749 data first",
  );
  const data = project(d, walk, unpack("parts"), await pilotCameras());
  fs.writeFileSync(output + "map.json.gz", gzipSync(JSON.stringify(data)));
  const gaps = data.rows.filter((r) => r.gaps);
  const csv = (rows) =>
    rows
      .map((row) =>
        row
          .map((x) => '"' + String(x ?? "").replaceAll('"', '""') + '"')
          .join(","),
      )
      .join("\n") + "\n";
  fs.writeFileSync(
    output + "gaps.csv",
    csv([
      [
        "priority",
        "area",
        "neighbours",
        "issue lead",
        "candidate",
        "scene",
        "producer",
        "gap parts",
        "all parts",
        "east",
        "south",
        "near draft break",
        "camera",
        "camera world",
        "camera distance m",
        "camera type",
        "example part",
        "Base height",
        "available span",
      ],
      ...gaps.map((r) => [
        r.priority,
        r.area,
        r.neighbours.join(" "),
        r.issue,
        r.id,
        r.label,
        r.producer,
        r.gaps,
        r.parts,
        ...r.at.map((x) => x.toFixed(2)),
        r.near,
        r.cam,
        r.cameraRegion,
        r.cameraDistance,
        r.cameraKind,
        r.ids[0],
        r.example?.base,
        r.example?.available,
      ]),
    ]),
  );
  fs.writeFileSync(
    output + "progress.md",
    [
      "# Afterlight geometry by area",
      "",
      "[Method and limits](README.md) · [All ranked candidates with gaps](gaps.csv) · [Route draft](https://github.com/daveyboyc/villacana-venture/pull/779)",
      "",
      "Base and Afterlight at `" +
        d.revision +
        "`. Rows count candidates once. A gap means one or more parts fail the world envelope test. Zero gaps does not establish parity. Breaks are provisional segment or probe findings from #749 at `" +
        walk.revision +
        "`.",
      "",
      "| Area | Gaps / IDs | Inherited | Unverified IDs without detected gaps | Gap parts / parts | Draft breaks |",
      "|---|---:|---:|---:|---:|---:|",
      ...data.totals.map(
        (r) =>
          "| " +
          [
            r.area,
            r.gaps + " / " + r.ids,
            r.inherited,
            r.ids - r.gaps - r.inherited,
            r.missing + " / " + r.parts,
            r.breaks,
          ].join(" | ") +
          " |",
      ),
      "| Total | " +
        [
          gaps.length + " / " + data.rows.length,
          data.rows.filter((r) => r.state === "inherited").length,
          data.rows.filter((r) => r.state === "unknown").length,
          gaps.reduce((n, r) => n + r.gaps, 0) +
            " / " +
            d.summary.distinctParts,
          data.routes.filter((r) => r.state === "break").length,
        ].join(" | ") +
        " |",
      "",
      "## Construction leads",
      "",
      "Check both ends of each of these provisional internal street breaks before assigning a crossing. Access remains unknown.",
      "",
      ...data.between.map(
        (g) =>
          "- `" +
          g.id +
          "` · " +
          g.length +
          " m · " +
          g.from.join(", ") +
          " → " +
          g.to.join(", "),
      ),
      "",
      ...[756, 757, 758, 759, 754, 761, 762].flatMap((issue) => [
        "### #" + issue,
        "",
        ...data.rows
          .filter((r) => r.issue === issue && (r.gaps || issue === 756))
          .slice(0, issue === 756 ? 8 : 5)
          .map(
            (r) =>
              "- " +
              r.area +
              " · `" +
              r.id +
              "` · " +
              r.producer +
              " · " +
              r.label +
              " · " +
              r.gaps +
              " / " +
              r.parts +
              " parts flagged · " +
              r.at.map((n) => n.toFixed(1)).join(", "),
          ),
        data.rows.some((r) => r.issue === issue && r.gaps)
          ? ""
          : "No measured gap in this group. Overlaps stay unverified.",
        "",
      ]),
    ]
      .join("\n")
      .trimEnd() + "\n",
  );
  console.log(
    gaps.length,
    "candidates with gaps,",
    data.routes.length,
    "route rows",
  );
}
module.exports = { project, nearest, findings, pilotCameras };
if (require.main === module) publish(process.argv[2]);
