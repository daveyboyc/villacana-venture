import { readFileSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";

const read = (path) => JSON.parse(readFileSync(path, "utf8"));
const root = "docs/coverage/whole-resort/";
const report = read(root + "register.json");
const repairs = read(root + "repairs.json");
const site = read("public/map/skeleton.json");
const anchors = {
  "north-pool": [-177, 20, "H10"],
  "middle-pool": [-129, 92, "H16"],
  "south-pool": [-90, 188, "L3"],
  "main-pool": [-18, 91, "deck"],
  elena: [-150, 47, "H1"],
  cervantes: [-110, 32, "E1"],
  dali: [-198, 74, "D2"],
  picasso: [-55, -28, "X3A"],
  "north-lanes": [-158, -36, "X3C"],
  eva: [-81, 64, "E2"],
  "seaward-lanes": [-87, 126, "J2"],
  "barraka-beach": [30, 111, "B3"],
  paseo: [-40, 171, "P2E"],
};
const [global, ...rest] = report.summaries;
assert.equal(global.area, "global");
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
    const [x, y, view] = anchors[area];
    const files = Object.keys(report.inventories[area].evidence);
    const pair = ["details", "midday"].map((mode) =>
      files.find(
        (f) =>
          f.endsWith("/" + view + "-" + mode + ".jpg") ||
          f === mode + "-" + view + ".jpg",
      ),
    );
    assert.ok(pair.every(Boolean), area + " needs a comparison");
    const tasks = repairs
      .filter((t) => t.area === area)
      .map(({ issue, title, brief }) => ({
        issue,
        title,
        cam: brief.match(/afterlight\?cam=([a-zA-Z0-9]+)/)?.[1] || "",
      }));
    return {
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
      blocked: findings.blocked || 0,
      defects: findings["passable-with-defect"] || 0,
      tasks,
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
    date: report.baseline.base.timestamp.slice(0, 10),
    revision: report.main,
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
if (process.argv.includes("--check"))
  assert.ok(
    readFileSync(target, "utf8") === output,
    "Run node scripts/dashboard.mjs",
  );
else writeFileSync(target, output);
