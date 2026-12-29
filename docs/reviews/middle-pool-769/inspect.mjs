// Run from the repository root with a local origin/main. Compares indexed
// triangles so orphan vertices from rolled-back fittings cannot count.
import { createServer } from "vite";
import { chromium } from "playwright";
import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";

const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();
const baseline = git("rev-parse", process.argv[2] ?? "origin/main");
const sources = ["src/pilot/scene/architecture.ts", "src/pilot/areas/MP1/frontPlan.ts", "src/pilot/areas/MP1/fronts.ts"];
const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE });
async function inspect(before) {
  const server = await createServer({
    logLevel: "error",
    plugins: before ? [{
      name: "baseline-front", enforce: "pre",
      load(id) {
        const path = sources.find(s => id === process.cwd() + "/" + s);
        if (path) return git("show", baseline + ":" + path);
      },
    }] : [],
    server: { host: "127.0.0.1", port: 4769, strictPort: true, hmr: false, watch: null },
  });
  await server.listen();
  const page = await browser.newPage();
  try {
    await page.route("**/probe", r => r.fulfill({ contentType: "text/html", body: "<!doctype html>" }));
    await page.goto(server.resolvedUrls.local[0] + "probe");
    const result = await page.evaluate(async () => {
      const { Scene, Vector3, Raycaster } = await import("/node_modules/three/build/three.module.js");
      const { buildWorld } = await import("/src/pilot/scene/world.ts");
      const { PRESETS } = await import("/src/pilot/config.ts");
      const { onJoin } = await import("/src/pilot/joins.ts");
      const { northPatio } = await import("/src/pilot/areas/MP1/northGarden.ts");
      const { pointInPoly } = await import("/src/pilot/util/geom.ts");
      const world = await buildWorld(new Scene(), () => {}, PRESETS.performance);
      world.group.updateMatrixWorld(true);
      const wall = world.group.getObjectByName("architecture");
      const centre = new Vector3(-136.18, 0, 79.675);
      const n = new Vector3(2.35, 0, 4.02).normalize();
      const d = new Vector3(-n.z, 0, n.x);
      const at = (u, y, v) => centre.clone().addScaledVector(d, u).addScaledVector(n, v).setY(y);
      const hits = (mesh, from, dir, far) => new Raycaster(from, dir, 0, far).intersectObject(mesh, true)
        .map(h => [h.object.name, +h.distance.toFixed(5)]);
      const front = (u, y) => hits(wall, at(u, y, 0.5), n.clone().negate(), 0.75);
      const leaves = [-0.69, -0.23, 0.23, 0.69].flatMap(u =>
        [0.1, 0.65, 1.33, 2.05, 2.19].map(y => ({ u, y, hits: front(u, y) })));
      const tile = world.group.getObjectByName("MP1-patio-tiles");
      const sill = [-0.91, 0, 0.91].map(u => {
        const down = new Vector3(0, -1, 0);
        return { u, lip: hits(wall, at(u, 0.25, 0.05), down, 0.26),
          tile: hits(tile, at(u, 0.25, 0.05), down, 0.26) };
      });
      const upper = [];
      for (const name of ["timber", "timberDark", "glass", "terra"]) {
        const geo = wall.getObjectByName(name).geometry;
        const p = new Vector3();
        for (const i of geo.index.array) {
          p.fromBufferAttribute(geo.attributes.position, i).sub(centre);
          if (p.y > 3.3 && p.y < 5.1 && Math.abs(p.dot(d)) < 1.4 && Math.abs(p.dot(n)) < 0.6)
            upper.push([name, p.x, p.y, p.z]);
        }
      }
      let samples = 0, allowed = 0;
      for (let i = -1374; i <= -1221; i++) for (let j = 719; j <= 828; j++) {
        const x = i / 10, z = j / 10;
        if (!pointInPoly(x, z, northPatio)) continue;
        samples++;
        if (world.walkable(x, z) || onJoin("elena", x, z)) allowed++;
      }
      return { leaves, sill, upper, samples, allowed, marked: front(-0.087, 1.33),
        jambs: [-0.96, 0.96].map(u => front(u, 1.03)), lamps: [-1.292, 1.292].map(u => front(u, 1.72)) };
    });
    const counts = {};
    for (const [name] of result.upper) counts[name] = (counts[name] ?? 0) + 1;
    result.upper = { counts, sha256: createHash("sha256").update(JSON.stringify(result.upper)).digest("hex") };
    return result;
  } finally {
    await page.close();
    await server.close();
  }
}
try {
  const before = await inspect(true), after = await inspect(false);
  console.log(JSON.stringify({ baseline, head: git("rev-parse", "HEAD"), before: before.marked, ...after }, null, 2));
  assert.ok(before.marked.some(([name]) => name === "glass"));
  assert.ok(before.upper.counts.glass && before.upper.counts.timberDark);
  assert.deepEqual(after.upper, before.upper);
  for (const { hits } of after.leaves) {
    assert.ok(hits.length && hits.every(([name, distance]) => name.startsWith("timber") && distance > 0.59));
  }
  for (const { lip, tile } of after.sill) {
    assert.equal(lip[0][0], "terra");
    assert.equal(tile[0][1], 0.228);
    assert.ok(lip[0][1] < tile[0][1]);
  }
  for (const jamb of after.jambs) assert.equal(jamb[0][0], "stucco");
  for (const lamp of after.lamps) assert.equal(lamp[0][0], "lantern");
  assert.equal(after.samples, 4284);
  assert.equal(after.allowed, 0);
} finally {
  await browser.close();
}
