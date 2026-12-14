/** Run against Vite. Sample both directions, the apron join and the two closed leaves. */
const { chromium } = require("playwright");
const assert = require("node:assert/strict");

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
    args: [
      "--use-angle=swiftshader",
      "--enable-unsafe-swiftshader",
      "--no-sandbox",
    ],
  });
  try {
    const page = await browser.newPage();
    await page.goto(
      (process.env.PILOT_BASE || "http://localhost:4731") +
        "/map/skeleton.json",
    );
    const result = await page.evaluate(async () => {
      const { Scene } = await import(
        "/node_modules/three/build/three.module.js"
      );
      const { buildCoast } = await import("/src/pilot/areas/P2/index.ts");
      const { coastViews } = await import("/src/pilot/areas/P2/views.ts");
      const { beachGate } = await import("/src/seafront-fence.ts");
      const world = await buildCoast(new Scene());
      const map = await (await fetch("/map/skeleton.json")).json();
      const route = [
        [-125.1, 233.5],
        [-122, 236.6],
        ...map.seafront.paseo.points.slice(1, 65),
      ];
      const failures = [];
      let samples = 0,
        maxStep = 0;
      for (const path of [route, [...route].reverse()]) {
        let y = world.groundY(...path[0]);
        for (let i = 1; i < path.length; i++) {
          const [a, b] = path[i - 1],
            [c, d] = path[i];
          const n = Math.ceil(Math.hypot(c - a, d - b) / 0.1);
          for (let j = 1; j <= n; j++) {
            const x = a + ((c - a) * j) / n,
              z = b + ((d - b) * j) / n;
            const h = world.groundY(x, z);
            if (
              !world.walkable(x, z) ||
              !Number.isFinite(h) ||
              Math.abs(h - y) > 0.055
            )
              failures.push([x, z, y, h, world.walkable(x, z)]);
            maxStep = Math.max(maxStep, Math.abs(h - y));
            y = h;
            samples++;
          }
        }
      }
      for (const h of coastViews)
        if (!world.walkable(h.x, h.z)) failures.push(h.id);
      for (const point of [[-124, 232.865], beachGate.at])
        if (world.walkable(...point)) failures.push(point);
      return { samples, maxStep, failures: failures.slice(0, 12) };
    });
    console.log(result);
    assert.deepEqual(result.failures, []);
  } finally {
    await browser.close();
  }
})();
