// With Vite running on port 4792. Check the visitor line against what the
// lookout draws. This checks implementation, not geographical accuracy.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE });
  try {
    const page = await browser.newPage();
    await page.route("**/trace-test", r => r.fulfill({ contentType: "text/html", body: "<body></body>" }));
    await page.goto((process.argv[2] || "http://127.0.0.1:4792") + "/trace-test");
    const result = await page.evaluate(async () => {
      const { mountBoundary } = await import("/src/walkable-boundary.ts");
      const { insideBoundary } = await import("/src/pilot/baseGround.ts");
      const { ring } = await import("/data/walkable_boundary.json");
      let overlay;
      mountBoundary({ add: group => { overlay = group; } }, "?boundary=1", false);
      const vertices = overlay.children[0].geometry.attributes.position;
      let worst = 0;
      const failed = [];
      for (const [i, [x, z]] of ring.entries()) {
        let nearest = Infinity;
        for (let j = 0; j < vertices.count; j++)
          nearest = Math.min(nearest, Math.hypot(vertices.getX(j) - x, vertices.getZ(j) - z));
        worst = Math.max(worst, nearest);
        const [u, v] = ring[(i + 1) % ring.length];
        const scale = .05 / Math.hypot(u - x, v - z);
        const side = sign => insideBoundary((x + u) / 2 - sign * (v - z) * scale,
          (z + v) / 2 + sign * (u - x) * scale);
        if (side(1) === side(-1) || nearest > .0001) failed.push(i);
      }
      return { edges: ring.length, worst, failed };
    });
    console.log(result);
    assert.deepEqual(result.failed, []);
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
