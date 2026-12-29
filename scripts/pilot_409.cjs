// PILOT_BASE=http://localhost:4731 node scripts/pilot_409.cjs
// Inspect indexed geometry, including after the Dalí path cuts.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/chromium",
    args: ["--no-sandbox"],
  });
  try {
    const page = await browser.newPage();
    await page.route("**/beds", r => r.fulfill({ contentType: "text/html", body: "<!doctype html>" }));
    await page.goto((process.env.PILOT_BASE || "http://localhost:4731") + "/beds");
    const results = await page.evaluate(async () => {
      const { Triangle, Vector3 } = await import("/node_modules/three/build/three.module.js");
      const { garden } = await import("/src/pilot/areas/W1/garden.ts");
      const { station, level } = await import("/src/pilot/areas/W1/plan.ts");
      const { buildEvaGarden } = await import("/src/pilot/areas/W2/index.ts");
      const { floor, offset, end } = await import("/src/pilot/areas/W2/plan.ts");
      const { makeMats } = await import("/src/pilot/scene/materials.ts");
      const m = makeMats();
      function inspect(group, eva) {
        // Bin bark triangles by station. A blade's basal midrib must meet
        // a shoot, or start directly in a raised bed (Eva's strap leaves).
        const bins = new Map();
        const local = v => eva ? [v.x, v.z - offset(v.x)] : station(v.x, v.z);
        const bin = v => Math.floor(local(v)[0] * 10);
        let pocket = false;
        let triangles = 0, roots = 0, widest = 0, clearance = Infinity;
        const misses = [], point = new Vector3(), nearest = new Vector3();
        function checkClearance(v) {
          const [s, c] = local(v);
          if (eva && s > 26.13 && s < 28.42 && c > 0 && v.y > 0.961 && v.y <= 2.716 &&
              c >= (v.y < 2.61 ? 1.04 : 1.006)) throw Error("porch wall penetration " + v.toArray());
          if (v.y < (eva ? floor(Math.min(s, end)) : level(s)) + 1.87)
            clearance = Math.min(clearance, Math.abs(c));
        }
        for (const mesh of group.children) {
          const g = mesh.geometry;
          triangles += g.index.count / 3;
          if (!/bark/i.test(mesh.name)) continue;
          const vertex = i => new Vector3().fromBufferAttribute(g.attributes.position, g.index.getX(i));
          for (let i = 0; i < g.index.count; i += 3) {
            const t = new Triangle(vertex(i), vertex(i + 1), vertex(i + 2));
            checkClearance(t.a);
            checkClearance(t.b);
            checkClearance(t.c);
            // Check a bark edge passes through the actual porch soil top.
            if (eva && t.a.x > 27.25 && t.a.x < 27.94 && t.a.y < 0.961 && t.c.y >= 0.961) {
              const hit = t.a.clone().lerp(t.c, (0.961 - t.a.y) / (t.c.y - t.a.y));
              if (hit.z > 0.875 && hit.z < 1.035) pocket = true;
            }
            if (t.getArea() === 0) continue;
            const ends = [bin(t.a), bin(t.b), bin(t.c)];
            for (let j = Math.min(...ends) - 1; j <= Math.max(...ends) + 1; j++) {
              if (!bins.has(j)) bins.set(j, []);
              bins.get(j).push(t);
            }
          }
        }
        if (eva && !pocket) throw Error("Eva porch cane misses the planter");
        const leaves = group.getObjectByName(eva ? "W2-leaves" : "W1-garden").geometry;
        const seen = new Set();
        for (const i of leaves.index.array) {
          point.fromBufferAttribute(leaves.attributes.position, i);
          checkClearance(point);
          if (leaves.attributes.uv.getX(i) !== 0.5 || leaves.attributes.uv.getY(i) !== 0) continue;
          const key = point.toArray().join(",");
          if (seen.has(key)) continue;
          seen.add(key);
          const [s, c] = local(point);
          roots++;
          if (eva && ((s >= 32.08 && s <= 34.1 && c < -1.08 && point.y <= floor(s) + 0.19) ||
            (s >= 16.37 && s <= 20.71 && c < -1.078 && point.y <= floor(16.3) + 0.312))) continue;
          let distance = Infinity;
          for (const t of bins.get(bin(point)) || []) {
            distance = Math.min(distance, t.closestPointToPoint(point, nearest).distanceTo(point));
            if (distance < 0.008) break;
          }
          widest = Math.max(widest, distance);
          if (distance > 0.02 && misses.length < 5) misses.push([s, c, point.y, distance]);
        }
        group.userData.dispose();
        return { area: group.name, triangles, roots, widest, clearance, misses };
      }
      return [0.5, 0.8, 1].flatMap(d => [inspect(garden(m, d), false), inspect(buildEvaGarden(m, d), true)]);
    });
    console.dir(results, {depth: null});
    for (const r of results) {
      assert.ok(r.roots > 1000);
      assert.deepEqual(r.misses, []);
      assert.ok(r.clearance > 0.8);
    }
  } finally {
    await browser.close();
  }
})();
