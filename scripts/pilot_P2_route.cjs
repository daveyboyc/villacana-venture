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
      const { Scene, Raycaster, Vector3 } = await import(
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
      // Cross the overlap laterally. The centreline alone missed a 17 cm lip.
      for (let z = 234.8; z <= 235.61; z += 0.04) {
        let y;
        for (let x = -114.8; x <= -113.45; x += 0.04) {
          const h = world.groundY(x, z);
          if (world.walkable(x, z)) {
            if (y !== undefined && Math.abs(h - y) > 0.045)
              failures.push([x, z, y, h]);
            y = h;
          } else y = undefined;
        }
      }
      const ray = new Raycaster(new Vector3(), new Vector3(0, -1, 0));
      const backing = ["paseo-inland-ground", "barraka-beach-sand"].map(
        (name) => world.group.getObjectByName(name),
      );
      for (let i = 0; i < 34; i++)
        for (let j = 0; j < 39; j++) {
          const x = -117 + i * 0.2,
            z = 231 + j * 0.2;
          if (!world.walkable(x, z)) continue;
          const y = world.groundY(x, z);
          ray.ray.origin.set(x, y + 1.5, z);
          const hit = ray.intersectObjects(backing, false)[0];
          if (hit && hit.point.y > y)
            failures.push(["buried apron", x, z, y, hit.point.y]);
        }
      const sill = world.group.getObjectByName("guillermo-sill");
      for (const u of [-0.6, 0, 0.6]) {
        let prev;
        for (let v = -0.42; v <= 0.42; v += 0.01) {
          const { x, z } = sill.localToWorld(
            sill.position.clone().set(u, 0, v),
          );
          const y = world.groundY(x, z);
          if (
            world.walkable(x, z) ||
            (prev !== undefined && Math.abs(y - prev) > 0.05)
          )
            failures.push(["sill", x, z, y]);
          prev = y;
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
