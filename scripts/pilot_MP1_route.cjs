// Run against the integrated pilot Vite server.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({
    executablePath:
      process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/chromium",
    args: ["--no-sandbox"],
  });
  try {
    const p = await browser.newPage();
    const base = process.env.PILOT_BASE || "http://localhost:4731";
    await p.route("**/mp1-test", (r) =>
      r.fulfill({ contentType: "text/html", body: "<!doctype html>" }),
    );
    await p.goto(base + "/mp1-test");
    const result = await p.evaluate(async () => {
      const { Scene, Vector3, Raycaster } = await import(
        "/node_modules/three/build/three.module.js"
      );
      const { buildWorld } = await import("/src/pilot/scene/world.ts");
      const { PRESETS } = await import("/src/pilot/config.ts");
      const { SIDE_STAIR, EVA, bank } = await import(
        "/src/pilot/scene/site.ts"
      );
      const { toWorld } = await import("/src/pilot/util/geom.ts");
      const { middleDeck, middleWater } = await import(
        "/src/pilot/scene/poolRings.ts"
      );
      const { landingEnd } = await import("/src/pilot/areas/MP1/grade.ts");
      const world = await buildWorld(
        new Scene(),
        () => {},
        PRESETS.performance,
      );
      world.group.updateMatrixWorld(true);
      const surfaces = [
        "ground",
        "cervantes-upper-lane",
        "painted",
        "terra",
        "W2-clay",
      ].map((n) => world.group.getObjectByName(n));
      const errors = [],
        sections = [];
      let samples = 0,
        worst = 0;
      function check(x, z, expected, walk = true) {
        const y = world.groundY(x, z);
        const ray = new Raycaster(
          new Vector3(x, y + 0.1, z),
          new Vector3(0, -1, 0),
          0,
          0.2,
        );
        const hit = ray.intersectObjects(surfaces, false)[0];
        const gap = hit ? Math.abs(hit.point.y - y) : 1;
        worst = Math.max(worst, gap);
        if (
          gap > 0.007 ||
          Math.abs(y - expected) > 0.0001 ||
          (walk && !world.walkable(x, z))
        )
          errors.push({ x, z, y, expected, gap, walk: world.walkable(x, z) });
        samples++;
      }
      for (const dir of [1, -1]) {
        for (let i = 0; i <= 98; i++) {
          const s = 0.05 * (dir === 1 ? i : 98 - i) + 0.007;
          for (const c of [-0.23, 0, 0.23])
            check(
              ...toWorld(SIDE_STAIR, s, c),
              [1.65, 2.45, 3.25].filter((t) => s >= t).length / 6,
            );
          if (s < 2.6) {
            check(...toWorld(EVA, s, -0.3), (s * 0.5) / 2.6);
            check(
              ...toWorld(EVA, s, 0.3),
              [0.05, 0.5, 0.95].filter((t) => s >= t).length / 6,
            );
          }
        }
      }
      // Sample both sides of the tapered W2 landing, including the thin
      // strip outside the lane and ahead of the gateway pier.
      const { at, end, floor } = await import("/src/pilot/areas/W2/plan.ts");
      const a = toWorld(EVA, 2.6, 1.05),
        b = at(end, -1);
      for (let i = 1; i < 40; i++) {
        const t = i / 40,
          expected = 0.5 + (floor(end) - 0.5) * t;
        for (const offset of [-0.005, 0.005]) {
          const x = a[0] + (b[0] - a[0]) * t + offset * EVA.cx;
          const z = a[1] + (b[1] - a[1]) * t + offset * EVA.cz;
          const y = world.groundY(x, z);
          if (Math.abs(y - expected) > 0.002)
            errors.push({ x, z, y, expected });
          check(x, z, y, false);
        }
      }
      if (world.walkable(...toWorld(SIDE_STAIR, landingEnd + 0.1, 0)))
        errors.push("unbounded landing");
      for (const t of [0, 0.25, 0.5, 0.75, 1]) {
        const row = [];
        for (const r of [1.9, 0, -1, -2, -3, -4]) {
          const x = -139.29 + 3.54 * t + 0.911 * r,
            z = 90.67 + 7.83 * t - 0.412 * r;
          const y = bank.height(x, z) ?? 0;
          row.push(+y.toFixed(3));
          if (r !== 0) check(x, z, y, false);
        }
        if (
          row[0] ||
          row[1] ||
          !(row[2] > 0 && row[3] > row[2] && row[4] > row[3])
        )
          errors.push(row);
        sections.push(row);
      }
      for (const pt of [...middleDeck, ...middleWater])
        if (world.groundY(...pt) !== 0) errors.push(pt);
      return { samples, worst, sections, errors: errors.slice(0, 10) };
    });
    console.log(result);
    assert.deepEqual(result.errors, []);
  } finally {
    await browser.close();
  }
})();
