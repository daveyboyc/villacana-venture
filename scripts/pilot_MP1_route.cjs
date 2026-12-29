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
      const { toWorld, distToPolyline } = await import("/src/pilot/util/geom.ts");
      const { middleDeck, middleWater } = await import(
        "/src/pilot/scene/poolRings.ts"
      );
      const { landingEnd } = await import("/src/pilot/areas/MP1/grade.ts");
      const { default: north } = await import("/data/middle_pool_north.json");
      const { default: middle } = await import("/data/middle_pool.json");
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
        "Eva-stone", // The first 51 mm of each tread belong to W2/steps.ts.
      ].map((n) => world.group.getObjectByName(n));
      const errors = [],
        sections = [];
      let samples = 0,
        worst = 0;
      function check(x, z, expected, expectedWalk = true) {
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
        const walk = world.walkable(x, z);
        if (
          gap > 0.007 ||
          Math.abs(y - expected) > 0.0001 ||
          (expectedWalk !== null && walk !== expectedWalk)
        )
          errors.push({ x, z, y, expected, gap, walk, expectedWalk });
        samples++;
      }
      for (const dir of [1, -1]) {
        for (let i = 0; i <= 98; i++) {
          const s = 0.05 * (dir === 1 ? i : 98 - i) + 0.007;
          const level = north.steps.risers.filter((t) => s >= t).length / 6;
          for (const c of [-0.23, -0.08, 0, 0.23]) {
            const [x, z] = toWorld(SIDE_STAIR, s, c);
            // The rounded planter reaches the outer track (IMG_2331/2713).
            // Require its 22 cm clearance there and a clear route just inside.
            const clear = c !== -0.23 || distToPolyline(x, z, north.cap.ring) >= 0.22;
            check(x, z, level, clear);
          }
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
          check(x, z, y, null);
        }
      }
      if (world.walkable(...toWorld(SIDE_STAIR, landingEnd + 0.1, 0)))
        errors.push("unbounded landing");
      const [rearSouth, rearNorth] = middle.planter.ring.slice(-3, -1);
      for (const t of [0, 0.25, 0.5, 0.75, 1]) {
        // Keep the original world-space ray and ground comparisons. These
        // lines now cross the crest, so test the rise on the current bank below.
        for (const r of [1.9, 0, -1, -2, -3, -4]) {
          const x = -139.29 + 3.54 * t + 0.911 * r,
            z = 90.67 + 7.83 * t - 0.412 * r;
          check(x, z, bank.height(x, z) ?? 0, null);
        }
        // From the long rear edge of the planter to the provisional crest
        // in MP1/grade.ts. Require level ground on the pool side and a
        // linear climb to +0.5 m, independently of bank.height().
        // The northern end meets the stair flank above deck level. Take
        // five sections along the straight, deck-level 80% of this edge.
        const x = rearSouth[0] + (rearNorth[0] - rearSouth[0]) * 0.8 * t;
        const z = rearSouth[1] + (rearNorth[1] - rearSouth[1]) * 0.8 * t;
        check(x + 1.9 * 0.911, z - 1.9 * 0.412, 0, null);
        const row = [];
        for (const f of [0, 0.25, 0.5, 0.75, 1]) {
          const px = x + (-139.4 - x) * f;
          const pz = z + (99.8 - z) * f;
          check(px, pz, f * 0.5, null);
          row.push(+world.groundY(px, pz).toFixed(3));
        }
        sections.push(row);
      }
      // Retain the northern junction too. The stair flank rises from
      // this corner to the same crest but starts above the deck.
      let last = 0;
      for (const f of [0, 0.25, 0.5, 0.75, 1]) {
        const x = rearNorth[0] + (-139.4 - rearNorth[0]) * f;
        const z = rearNorth[1] + (99.8 - rearNorth[1]) * f;
        const y = bank.height(x, z) ?? 0;
        check(x, z, y, null);
        if (!(y > last)) errors.push({ x, z, y, last });
        last = y;
      }
      for (const pt of [...middleDeck, ...middleWater])
        if (world.groundY(...pt) !== 0) errors.push(pt);
      return { samples, worst, sections, failures: errors.length, errors: errors.slice(0, 10) };
    });
    console.log(result);
    assert.deepEqual(result.errors, []);
  } finally {
    await browser.close();
  }
})();
