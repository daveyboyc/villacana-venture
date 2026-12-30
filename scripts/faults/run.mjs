import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { parseArgs } from "node:util";
import { createServer } from "vite";
import { chromium } from "playwright";
import { connected, reachFaults } from "./reach.mjs";
import { compare, diagnostics } from "./report.mjs";

const dir = "layout-checks.local/faults";
const {
  values: { base, head, region },
} = parseArgs({
  options: {
    base: { type: "string", default: "origin/main" },
    head: { type: "string" },
    region: { type: "string" },
  },
});
const builds = ["elena", "coast", "eva", "jorge"];
if (region && !builds.includes(region)) throw Error("Unknown region " + region);
mkdirSync(dir, { recursive: true });

// Always use the candidate probes, including when main has no checker.
// Export only runtime inputs, not the large photo library or generated indexes.
function unpack(ref, root) {
  const sha = execFileSync("git", ["rev-parse", "--verify", "--end-of-options", ref + "^{commit}"], {
    encoding: "utf8",
  }).trim();
  const archive = execFileSync(
    "git",
    [
      "archive",
      sha,
      "src",
      "data",
      "public/map",
      "public/models",
      "public/textures",
      "public/art",
      "scripts",
      "package.json",
    ],
    { maxBuffer: 128 << 20 },
  );
  execFileSync("tar", ["xf", "-", "-C", root], { input: archive });
  return sha;
}

async function measure(browser, url, id, modern) {
  const page = await browser.newPage();
  try {
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.text().includes("Afterlight kept authored")) errors.push(m.text());
      if (m.type() === "log") console.log(m.text());
    });
    await page.route("**/fault-test*", (r) => r.fulfill({ contentType: "text/html", body: "<!doctype html><body>" }));
    await page.route("**/scripts/faults/*.mjs", (r) =>
      r.fulfill({
        path: resolve("scripts/faults", new URL(r.request().url()).pathname.split("/").pop()),
        contentType: "text/javascript",
      }),
    );
    await page.goto(url + "fault-test");
    const result = await page.evaluate(
      async (args) => (await import("/scripts/faults/inspect.mjs")).inspect(...args),
      [id, modern, !region],
    );
    // A blocked spot after leave is valid if the permanent scene also
    // blocks it. Compare with a cold load, including the fallback ground.
    if (modern && result.checks.length) {
      await page.goto(url + "fault-test?inheritance=off");
      const stale = await page.evaluate(
        async ([region, checks]) => {
          const { measureWorld } = await import("/scripts/boundary_world.ts");
          const { world } = await measureWorld(region);
          return checks.filter((p) => p.leftOpen !== world.walkable(p.x, p.z));
        },
        [id, result.checks],
      );
      for (const { id: name, x, z } of stale)
        result.faults[id + " unload " + name] = "walkability differs from cold load at " + [x, z];
    }
    if (errors.length) throw Error(errors.join("\n"));
    if (result.grid) {
      const g = result.grid;
      g.bits = Buffer.from(g.bits, "base64");
      const heights = Buffer.from(g.y, "base64");
      g.y = new Int16Array(heights.buffer, heights.byteOffset, heights.length / 2);
    }
    return result;
  } finally {
    await page.close();
  }
}

async function snapshot(browser, ref) {
  const root = ref ? mkdtempSync(resolve(dir, "scene-")) : process.cwd();
  let server;
  try {
    const sha = ref ? unpack(ref, root) : "worktree";
    const modern = existsSync(resolve(root, "scripts/boundary_world.ts"));
    server = await createServer({
      root,
      configFile: false,
      logLevel: "error",
      server: { host: "127.0.0.1", port: 0, watch: null, hmr: false, fs: { allow: [process.cwd()] } },
      optimizeDeps: { noDiscovery: true, include: ["three", "polygon-clipping", "fflate"] },
    });
    await server.listen();
    const uncovered = new Set(),
      faults = {},
      grids = {},
      stats = {};
    async function scan(id) {
      const start = Date.now();
      const result = await measure(browser, server.resolvedUrls.local[0], id, modern);
      Object.assign(faults, result.faults);
      for (const name of result.uncovered) uncovered.add(id + " " + name);
      stats[id] = result.stats;
      grids[id] = result.grid;
      console.log(sha, id, (Date.now() - start) / 1000 + "s");
    }
    // Bound memory to two worlds per revision. The two large surveys
    // start together, the smaller inland regions reuse the coast slot.
    if (region) await scan(region);
    else {
      await Promise.all([
        scan("elena"),
        (async () => {
          for (const id of builds.slice(1)) await scan(id);
        })(),
      ]);
      connected(grids);
      for (const [id, g] of Object.entries(grids)) {
        stats[id].reachable = g.seen.reduce((a, b) => a + b, 0);
        stats[id].isolated = g.bits.reduce((a, b, i) => a + Number(b && !g.seen[i]), 0);
      }
    }
    return { sha, faults, stats, grids, uncovered };
  } finally {
    await server?.close();
    if (ref) rmSync(root, { recursive: true, force: true });
  }
}

const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE });
try {
  if (region) console.log("Object-only diagnostic, no reachability comparison");
  const [a, b] = await Promise.all([snapshot(browser, base), snapshot(browser, head)]);
  if (!region) Object.assign(b.faults, reachFaults(a.grids, b.grids));
  const exceptions = JSON.parse(readFileSync("scripts/faults/exceptions.json", "utf8"));
  const report = compare(a.faults, b.faults, exceptions);
  report.uncovered = [...b.uncovered].filter((id) => !a.uncovered.has(id)).sort();
  if (report.uncovered.length) {
    console.log("New unclassified meshes (non-blocking)", report.uncovered.length, dir + "/uncovered.json");
    for (const id of report.uncovered.slice(0, 10)) console.log(id);
  }
  const stats = { base: a.sha, head: b.sha, before: a.stats, after: b.stats };
  console.log(JSON.stringify(stats, null, 2));
  for (const [name, data] of Object.entries({ stats, ...report })) {
    writeFileSync(dir + "/" + name + ".json", JSON.stringify(data, null, 2) + "\n");
  }
  console.log("Pre-existing (non-blocking)", Object.keys(report.existing).length, dir + "/existing.json");
  for (const [id, e] of Object.entries(report.allowed)) console.log("Exception", id, e.name, e.reason);
  const failures = Object.entries(report.current);
  console.log("New faults", failures.length, dir + "/current.json");
  for (const line of diagnostics(report.current).slice(0, 60)) console.error(line);
  if (failures.length) process.exitCode = 1;
} finally {
  await browser.close();
}
