// npm run dev -- --port 4792 --strictPort
// node scripts/check_boundary_ground.cjs [http://127.0.0.1:4792]
// Exercise geometry without a GPU. This does not score lighting or pixels.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const { paths, scan } = require("./coverage/protected/props.cjs");
const baseline = require("../docs/coverage/views-v2/baseline.json");

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE });
  try {
    for (const region of Object.keys(paths)) {
      const page = await browser.newPage();
      await page.route("**/ground-test", r => r.fulfill({ contentType: "text/html", body: "<!doctype html><body></body>" }));
      await page.goto((process.argv[2] || "http://127.0.0.1:4792") + "/ground-test");
      await page.evaluate(async region => {
        const { measureWorld } = await import("/scripts/boundary_world.ts");
        window.__pilot = await measureWorld(region);
      }, region);
      const observed = JSON.parse(JSON.stringify(await page.evaluate(scan, paths[region])));
      for (const name of paths[region]) {
        const named = p => p.path === name;
        assert.deepEqual(observed.filter(named), baseline.props.filter(named), name);
      }
      console.log(region, observed.length, "protected meshes match #750");
      const result = await page.evaluate(async region => {
        const { world } = window.__pilot;
        const { Player } = await import("/src/pilot/camera/player.ts");
        const { groundRegion } = await import("/src/pilot/groundRegions.ts");
        const { MAX_GROUND_STEP } = await import("/src/base-walk.ts");
        const { insideBoundary } = await import("/src/pilot/baseGround.ts");
        const failures = [];
        const player = new Player(world);
        // The Loira road and the sand have no authored paving.
        const routes = {
          elena: [[[-200, -23.4], [-186, -29.5]]],
          coast: [[[-55, 238], [-42, 238]]],
        };
        for (const ends of routes[region] || []) for (const [a, b] of [ends, ends.slice().reverse()]) {
          player.teleport(...a, Math.atan2(b[0] - a[0], a[1] - b[1]) * 180 / Math.PI, 0);
          let last = world.groundY(...a);
          for (let i = 0; i < 250; i++) {
            const { x, z } = player;
            const y = world.groundY(x, z);
            if (!Number.isFinite(y) || !insideBoundary(x, z) || !world.onBase(x, z) ||
                Math.abs(y - last) > MAX_GROUND_STEP || groundRegion(x, z) !== region) {
              failures.push(["unsupported", x, z, y, last]);
              break;
            }
            if (Math.hypot(x - b[0], z - b[1]) < .15) break;
            player.update(.05, { move: { x: 0, y: 1 }, run: false, crouch: false, lookDX: 0, lookDY: 0 }, 0);
            last = y;
          }
          if (Math.hypot(player.x - b[0], player.z - b[1]) >= .15) failures.push(["stuck", player.x, player.z, b]);
        }
        const closed = [[-131.5, 103.3], [-113.5, 88], [-124, 232.865], [36, 102], [39, 105.7],
          [30, 109], [-88, -83], [0, 300], [-128.57, 91.95], [-89.74, 188.06]];
        for (const p of closed) if (world.walkable(...p)) failures.push(["leak", ...p]);
        if (region === "elena") {
          // #789 mounts the patio family on entry and releases it on exit.
          // Missing scenery must never make these enclosures public.
          const { patios } = await import("/data/juan_gris_west_patios.json");
          const { laneWalls, laneWallRings } = await import("/src/lane-walls.ts");
          for (const mounted of [true, false, true]) {
            if (mounted) await world.base.mount();
            else world.base.leave();
            for (const patio of patios) {
              if (!!world.group.getObjectByName(patio.id) !== mounted ||
                  world.walkable(...patio.center) || world.onBase(...patio.center))
                failures.push(["patio", mounted, patio.id]);
            }
            if (!mounted) continue;
            const rings = laneWallRings(laneWalls.filter(w => world.group.getObjectByName(w.id)));
            if (!rings.length) failures.push(["missing patio walls"]);
            for (const [a, , b] of rings) {
              const x = (a[0] + b[0]) / 2, z = (a[1] + b[1]) / 2;
              if (!world.base.blocked(x, z) || world.walkable(x, z) || world.onBase(x, z))
                failures.push(["patio wall", x, z]);
            }
          }
        }
        return failures;
      }, region);
      await page.close();
      assert.deepEqual(result, []);
    }
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
