#!/usr/bin/env node
/* Measures where a visitor can walk in Afterlight today, against David's outline (issue #783).
 *   npm run dev -- --port 4792 --strictPort
 *   node scripts/probe_walkable_boundary.cjs [--url http://127.0.0.1:4792] [--step 0.25] [--geometry]
 * Asks each build's own walkable() on a grid, joins the builds at their real crossings and floods from the
 * normal entry. Read only: it never moves the visitor. It finds ground that is cut off. It does not prove a
 * route is comfortable or one-way free: scripts/coverage/walk.cjs (#749) walks routes with the keyboard. */
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const { parseArgs } = require("node:util");
const { chromium } = require("playwright");

const { values } = parseArgs({ options: { geometry: { type: "boolean" }, url: { type: "string", default: "http://127.0.0.1:4792" }, step: { type: "string", default: "0.25" } } });
const root = path.resolve(__dirname, "..");
const step = Number(values.step);
const { ring } = JSON.parse(fs.readFileSync(path.join(root, "data/walkable_boundary.json")));
const xs = ring.map(p => p[0]), zs = ring.map(p => p[1]);
const box = { x0: Math.floor(Math.min(...xs)) - 4, z0: Math.floor(Math.min(...zs)) - 4 };
box.nx = Math.ceil((Math.max(...xs) + 4 - box.x0) / step);
box.nz = Math.ceil((Math.max(...zs) + 4 - box.z0) / step);
const starts = { elena: "H1", eva: "E2", jorge: "J2", coast: "P2B" };
const ids = Object.keys(starts);

// Runs in the page. 0 blocked, 1 walkable, 2 + n walkable and crossing into build n.
async function sample({ id, ids, box, step, geometry, controls }) {
  const { crossing } = await import("/src/pilot/joins.ts");
  const app = geometry ? await (await import("/scripts/boundary_world.ts")).measureWorld(id) : window.__pilot;
  for (const { camera: { position: [x, , z], walkable } } of controls) {
    if (app.world.walkable(x, z) !== walkable) throw Error("Protected view walkability changed at " + [id, x, z]);
  }
  console.log(id, controls.length, "protected positions agree");
  if (app.region !== id) throw Error("Opened " + app.region + " instead of " + id);
  const out = new Uint8Array(box.nx * box.nz);
  for (let j = 0; j < box.nz; j++) for (let i = 0; i < box.nx; i++) {
    const x = box.x0 + (i + 0.5) * step, z = box.z0 + (j + 0.5) * step;
    if (!app.world.walkable(x, z)) continue;
    const c = crossing(id, x, z);
    const to = c?.to ?? app.world.transfer?.(x, z);
    out[j * box.nx + i] = to ? 2 + ids.indexOf(to) : 1;
  }
  let text = "";
  for (let i = 0; i < out.length; i += 8192) text += String.fromCharCode(...out.subarray(i, i + 8192));
  return { grid: btoa(text), entry: [app.player.x, app.player.z] };
}

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined,
    args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox"],
  });
  const began = Date.now();
  const revision = execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
  const controls = require("../docs/coverage/views-v2/baseline.json").rows.filter(r => r.mode === "afterlight" && r.light === "midday");
  const measured = await Promise.all(ids.map(async id => {
    const page = await browser.newPage({ viewport: { width: 160, height: 120 } });
    page.setDefaultTimeout(600000);
    if (values.geometry) {
      await page.route("**/probe-ground", route => route.fulfill({ contentType: "text/html", body: "<!doctype html><body></body>" }));
      await page.goto(values.url + "/probe-ground");
    } else {
      await page.goto(values.url + "/pilot.html?hud=0&q=performance&cam=" + starts[id]);
      await page.waitForFunction(() => window.__pilot);
    }
    page.on("console", m => { if (m.text().includes("protected positions")) console.log(m.text()); });
    const loaded = Date.now();
    const m = await page.evaluate(sample, { id, ids, box, step, geometry: values.geometry, controls: controls.filter(r => r.camera.region === id) });
    await page.close();
    console.log(id, "loaded in", Math.round((loaded - began) / 1000) + " s, sampled in", Math.round((Date.now() - loaded) / 1000) + " s");
    return { grid: Buffer.from(m.grid, "base64"), entry: m.entry };
  }));
  await browser.close();

  const { nx, nz } = box, size = nx * nz;
  const label = new Int32Array(size * ids.length);
  const cell = (x, z) => Math.floor((z - box.z0) / step) * nx + Math.floor((x - box.x0) / step);
  const flood = (seed, n) => {
    const queue = [seed];
    label[seed] = n;
    const cells = [];
    while (queue.length) {
      const at = queue.pop(), r = Math.floor(at / size), c = at % size, i = c % nx;
      cells.push(at);
      const go = (q, k) => { const v = q * size + k; if (measured[q].grid[k] && !label[v]) { label[v] = n; queue.push(v); } };
      if (i) go(r, c - 1);
      if (i < nx - 1) go(r, c + 1);
      if (c >= nx) go(r, c - nx);
      if (c < size - nx) go(r, c + nx);
      const over = measured[r].grid[c] - 2;
      if (over >= 0) go(over, c);
      for (let q = 0; q < ids.length; q++) if (q !== r && measured[q].grid[c] - 2 === r) go(q, c);
    }
    return cells;
  };
  let home = cell(...measured[0].entry);
  if (!measured[0].grid[home]) throw Error("The entry is not walkable on this grid");
  const spot = k => [box.x0 + (k % nx + 0.5) * step, box.z0 + (Math.floor(k / nx) + 0.5) * step];
  const pieces = [];
  let n = 1;
  const describe = cells => {
    const plan = new Set(cells.map(v => v % size));
    let sx = 0, sz = 0, x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
    for (const k of plan) {
      const [x, z] = spot(k);
      sx += x; sz += z;
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z);
    }
    // A real cell nearest the middle, so the point can be stood on.
    const mx = sx / plan.size, mz = sz / plan.size;
    let at, best = 1e9;
    for (const k of plan) { const [x, z] = spot(k), d = Math.hypot(x - mx, z - mz); if (d < best) { best = d; at = [x, z]; } }
    const one = v => +v.toFixed(2);
    return { builds: [...new Set(cells.map(v => ids[Math.floor(v / size)]))], area: one(plan.size * step * step), at: at.map(one), bounds: [x0, z0, x1, z1].map(one) };
  };
  const main = describe(flood(home, n));
  for (let v = 0; v < label.length; v++) if (measured[Math.floor(v / size)].grid[v % size] && !label[v]) {
    const d = describe(flood(v, ++n));
    if (d.area >= 1) pieces.push({ label: n, ...d });
  }
  pieces.sort((a, b) => b.area - a.area);

  // One letter per cell: "." blocked, "m" joined to the entry, "i" walkable but cut off. Run-length coded rows.
  const rows = [];
  for (let j = 0; j < nz; j++) {
    let row = "", last = "", run = 0;
    for (let i = 0; i <= nx; i++) {
      let c = "";
      if (i < nx) {
        c = ".";
        for (let q = 0; q < ids.length; q++) { const l = label[q * size + j * nx + i]; if (l === 1) c = "m"; else if (l && c === ".") c = "i"; }
      }
      if (c === last) run++;
      else { if (last) row += (run > 1 ? run : "") + last; last = c; run = 1; }
    }
    rows.push(row);
  }
  const git = (...a) => execFileSync("git", a, { cwd: root, encoding: "utf8" }).trim();
  const out = { issue: 783, measuredAt: revision, runtimeBase: git("merge-base", revision, "origin/main"),
    note: "Afterlight walkable() on a grid, flooded from the normal entry. m joined to the entry, i walkable but cut off.",
    ...box, step, entry: measured[0].entry, main, pieces, rows };
  fs.writeFileSync(path.join(root, "docs/reviews/walkable-boundary/walk-probe.json"), JSON.stringify(out).replace(/("rows":\[|",)"/g, '$1\n"') + "\n");
  console.log("joined to the entry", main);
  for (const p of pieces.slice(0, 40)) console.log(p);
})().catch(e => { console.error(e); process.exit(1); });
