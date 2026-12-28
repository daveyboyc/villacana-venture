import { pathToFileURL } from "node:url";
import { readFileSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";

const read = (path) => JSON.parse(readFileSync(path, "utf8"));
const root = "docs/coverage/whole-resort/";
const report = read(root + "register.json");
const repairs = read(root + "repairs.json");
const site = read("public/map/skeleton.json");
// Approximate area labels, comparison views and visitor reference photos from pilot cameras.
const anchors = {
  "north-pool": [-177, 20, "H10", "IMG_3165"],
  "middle-pool": [-129, 92, "H16", "IMG_2195"],
  "south-pool": [-90, 188, "L3", "IMG_2294"],
  "main-pool": [-18, 91, "deck", "IMG_2602"],
  elena: [-150, 47, "H1", "IMG_2520"],
  cervantes: [-110, 32, "E1", "IMG_2449"],
  dali: [-198, 74, "D2", "IMG_2269"],
  picasso: [-55, -28, "X3A", "IMG_2444"],
  "north-lanes": [-158, -36, "X3C", "IMG_3131"],
  eva: [-81, 64, "E2", "IMG_2336"],
  "seaward-lanes": [-87, 126, "J2", "IMG_2182"],
  "barraka-beach": [30, 111, "B3", "IMG_2616"],
  paseo: [-40, 171, "P2E", "IMG_2602"],
};
const [global, ...rest] = report.summaries;
assert.equal(global.area, "global");
const walks = read("docs/coverage/walk/report.json");
const photoIds = new Set(read("public/photo-map.json").photos.map((p) => p.id));
function photos(text) {
  return [...new Set(text.match(/IMG_\d+/g))].filter((id) => photoIds.has(id));
}

// Derive observed severity independently of permission to use a path.
// A blocked private threshold is the expected negative control.
export function walking({ access, forward, reverse, reviewedBoundary }) {
  const travel = [forward, reverse];
  if (travel.includes("boundary-breach")) return "red";
  if (access === "restricted") {
    return reviewedBoundary &&
      forward === "blocked" &&
      ["blocked", "unavailable"].includes(reverse)
      ? "lock"
      : "unknown";
  }
  if (
    travel.some((t) =>
      ["blocked", "one-way-trap", "missing", "disconnected"].includes(t),
    )
  )
    return "red";
  if (travel.includes("passable-with-defect")) return "orange";
  return access === "public" && travel.every((t) => t === "passed")
    ? "green"
    : "unknown";
}

export function finishing({ parity, finish }, defect) {
  if (defect) return "red";
  if (
    parity.state !== "complete" ||
    !parity.required ||
    parity.passed !== parity.required
  )
    return "unknown";
  if (finish === "complete") return "green";
  if (finish === "richer") return "blue";
  if (finish === "base") return "yellow";
  return "unknown";
}

// Explicit observed losses in the area audits. An unmatched inventory row,
// incomplete fraction or provisional camera alone never establishes a loss.
const lossIssues = {
  "north-pool": 626,
  "main-pool": 569,
  "middle-pool": 617,
  "south-pool": 621,
  "barraka-beach": 629,
};

function taskEvidence({ issue, title, brief }) {
  const scope = brief.match(/\*\*Scope\*\* · (.*?)\. /)?.[1];
  const ids = scope
    ? scope.split(", ")
    : [...brief.split("**Replay**")[0].matchAll(/`([^`]+)`/g)].map((m) => m[1]);
  const replay =
    brief.match(/\/afterlight\?cam=[a-zA-Z0-9-]+(?:&[^) ]*)?(?=\))/)?.[0] ?? "";
  const cam = replay.match(/cam=([a-zA-Z0-9-]+)/)?.[1] ?? "";
  return {
    issue,
    title,
    ids,
    photos: photos(brief),
    cam,
    replay,
    cause:
      brief.match(/\*\*Replay\*\*[^\n]*?\)\. ([^\n]+)/)?.[1] ??
      brief.split("\n")[0],
  };
}
const tasks = repairs.map(taskEvidence);
function route(edge) {
  const { id } = edge;
  const record = report.records[id];
  const {
    owner: area,
    access: classification,
    forward = "untested",
    reverse = "untested",
  } = record;
  const garden = edge.kind === "garden-gate";
  const issue =
    id === "walk:mp2-threshold"
      ? 562
      : id.startsWith("walk:path-segment:picasso-beach-lane:")
        ? 641
        : tasks.find((t) => t.ids.includes(id))?.issue;
  const task = tasks.find((t) => t.issue === issue);
  const access = walking(record);
  const defects = [
    ...new Set([
      ...(edge.forward?.defects ?? []),
      ...(edge.reverse?.defects ?? []),
    ]),
  ];
  const cause =
    record.unplaced ??
    (garden
      ? "Garden pin only. Access and connections unverified."
      : classification === "restricted"
        ? "Private doorway. Entry correctly rejected, reverse unavailable."
        : forward === "blocked"
          ? "Movement stalled before the crossing. Access remains unclassified."
          : defects.length
            ? "Recorded movement defects · " + defects.join(", ")
            : forward === "untested"
              ? "No directional probe recorded."
              : forward + " / " + reverse);
  const replay = edge.forward?.actual?.start.walkable
    ? edge.forward.replay
    : "";
  const returnReplay =
    edge.reverse?.actual?.start.walkable && edge.reverse.replay !== replay
      ? edge.reverse.replay
      : "";
  const points = garden
    ? [edge.bounds.slice(0, 2)]
    : record.unplaced
      ? []
      : record.points;
  const sources = photos((edge.photos ?? []).join(" "));
  return {
    id,
    area,
    classification,
    forward,
    reverse,
    points,
    access,
    finish: "unknown",
    cause,
    view: area === "main-pool" ? "P2E" : anchors[area]?.[2] || task?.cam || "",
    replay,
    returnReplay,
    photos: sources.length
      ? sources
      : issue === 572 && id !== "walk:promenade"
        ? []
        : (task?.photos ?? []),
    confidence: record.confidence ?? "unknown",
    issue: issue ?? report.inventories[area]?.issue ?? report.issue,
  };
}
const paths = walks.edges.map(route);
const gardens = walks.destinations
  .filter((d) => d.kind === "garden-gate")
  .map(route);
const unplaced = paths.filter((p) => !p.points.length);
assert.deepEqual(unplaced.map((p) => p.id).sort(), [...global.unplaced].sort());
assert.equal(
  paths.length,
  Object.values(report.records).filter((r) => r.category === "edge").length,
);
const areas = rest
  .filter((s) => s.area !== "whole-resort")
  .map((s) => {
    const {
      area,
      parity,
      directed,
      reachable,
      finish,
      confidence,
      findings,
      unplaced,
    } = s;
    const [x, y, view, photo] = anchors[area];
    const files = Object.keys(report.inventories[area].evidence);
    const pair = ["details", "midday"].map((mode) =>
      files.find(
        (f) =>
          f.endsWith("/" + view + "-" + mode + ".jpg") ||
          f === mode + "-" + view + ".jpg",
      ),
    );
    assert.ok(pair.every(Boolean), area + " needs a comparison");
    const local = paths.filter((p) =>
      report.records[p.id].areas.includes(area),
    );
    const worst =
      local.find((p) => p.access === "red") ??
      local.find((p) => p.access === "orange");
    const areaTasks = tasks.filter((_, i) => repairs[i].area === area);
    const loss = areaTasks.find((t) => t.issue === lossIssues[area]);
    const evidence = readFileSync(
      "docs/coverage/areas/" + area + "/README.md",
      "utf8",
    );
    return {
      access: worst?.access ?? (s.access === "complete" ? "green" : "unknown"),
      finishStatus: finishing(s, loss),
      cause: worst
        ? worst.id + " · " + worst.cause
        : "Public access and return remain unverified.",
      finishCause: loss
        ? loss.cause + " (#" + loss.issue + ")"
        : "Base parity and Elena finish remain unverified.",
      issue: report.inventories[area].issue,
      ids: [
        ...new Set([...areaTasks.flatMap((t) => t.ids), ...s.unknownAccess]),
      ],
      photos: photos(photo + " " + evidence).slice(0, 4),
      visitor: view === "deck" ? "P2E" : view,
      area,
      x,
      y,
      view,
      pair,
      parity,
      directed,
      reachable,
      finish,
      confidence,
      unplaced,
      unknown: s.unknownAccess.length,
      untested: s.untested.length,
      blocked: local.filter((p) => p.access === "red").length,
      defects: findings["passable-with-defect"] || 0,
      tasks: areaTasks,
    };
  });
assert.equal(areas.length, Object.keys(anchors).length);
assert.equal(areas.flatMap((a) => a.tasks).length, repairs.length);
const path = (points) =>
  "M" + points.map(([x, y]) => Math.round(x) + "," + Math.round(y)).join(" ");
const map = {
  houses: site.buildings.map((b) => path(b.ring) + "Z").join(""),
  pools: site.pools.map((p) => path(p.ring) + "Z").join(""),
  lanes: [...site.streets, site.seafront.paseo]
    .map((s) => path(s.points))
    .join(""),
};
const output =
  JSON.stringify({
    map,
    areas,
    paths,
    gardens,
    unplaced,
    global: {
      unknown: global.unknownAccess.length,
      blocked: global.findings.blocked || 0,
      untested: global.untested.length,
      unplaced: global.unplaced,
      parity: global.parity,
      directed: global.directed,
    },
  }) + "\n";
const target = "src/coverage-dashboard/snapshot.json";
if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  if (process.argv.includes("--check"))
    assert.ok(
      readFileSync(target, "utf8") === output,
      "Run node scripts/dashboard.mjs",
    );
  else writeFileSync(target, output);
}
