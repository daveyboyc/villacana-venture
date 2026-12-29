// Run against the repo's Vite server. No rendering, no camera or collision mocks.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");

async function exercise() {
  const { measureWorld } = await import("/scripts/boundary_world.ts");
  const { Player } = await import("/src/pilot/camera/player.ts");
  const { groundRegion } = await import("/src/pilot/groundRegions.ts");
  const { insideBoundary } = await import("/src/pilot/baseGround.ts");
  const { MAX_GROUND_STEP } = await import("/src/base-walk.ts");
  const { at } = await import("/src/pilot/areas/J2/views.ts");
  const { poolAccess, accessSection, poolLevelPoint } = await import("/src/pool-levels.ts");
  const { beachGate } = await import("/src/seafront-fence.ts");
  const { streets } = await import("/data/street_layout.json");
  const { surfaces } = await import("/data/ground_plan_main_pool.json");
  const worlds = {};
  for (const id of ["jorge", "coast", "elena"]) worlds[id] = (await measureWorld(id)).world;
  const flight = poolAccess.find(a => a.id === "main-pool-ramp");
  const path = id => surfaces.find(a => a.id === id).lines[0];
  const lower = streets.find(s => s.id === "guillermo").points.slice(1);
  const stair = flight.points.map(p => p.slice());
  // Follow the open side of the flight beside the J2 planter return.
  // Its centre line and the projected planter overlap near the bottom.
  stair.splice(-1, 1, at(138.14, -25.1), at(138.14, -23.35));
  const pink = path("lawn-pink-paths");
  const routes = {
    lower: [at(136.16, -6), ...lower, ...path("lawn-inner-path").slice(1),
      [-6.1, 132.7], ...pink.slice(1)],
    terrace: [at(135.72, -33.15), at(137.85, -33.15), [-35.7, 96.2], [-34.85, 92]],
    lawn: [pink[1], [-5, 128], [4, 112]],
    enrique: [at(136.16, -20), at(135.72, -24), at(135.72, -33.15),
      at(137.85, -33.15), ...stair, at(138.25, -22.4), at(141, -21), pink.at(-1)],
  };
  const sides = [0, 0.25, 0.5, 0.75, 1].flatMap(t => {
    const { l, r } = accessSection(flight, t);
    return [l, r];
  });
  const { rampWall } = await import("/data/seafront_fence.json");
  const blocked = {
    fence: rampWall.points.map(poolLevelPoint),
    planter: [at(137.55, 4.9), at(137.55, -24), at(137.55, 0)],
    west: [at(135, 4.9), at(135, -24.95)],
    stairs: sides,
    rail: [at(136.3, -35), [-34, 92]],
    gate: [beachGate.at],
    water: [[-20, 90], [-9.66, 83]],
  };
  const failures = [], trips = [];
  for (const [name, points] of Object.entries(routes)) {
    for (const line of [points, points.slice().reverse()]) {
      let region = groundRegion(...line[0]);
      let world = worlds[region];
      let player = new Player(world);
      const trace = [region];
      player.teleport(...line[0], 0, 0);
      let h = world.groundY(...line[0]), max = 0, steps = 0;
      for (const [bx, bz] of line.slice(1)) {
        const distance = () => Math.hypot(player.x - bx, player.z - bz);
        let ticks = 0;
        while (distance() > 0.06 && ticks++ < 400) {
          player.yaw = Math.atan2(bx - player.x, player.z - bz);
          player.update(.025, { move: { x: 0, y: 1 }, run: false, crouch: false, lookDX: 0, lookDY: 0 }, 0);
          const { x, z } = player;
          const to = world.transfer(x, z);
          if (to) {
            const target = worlds[to];
            if (!target.walkable(x, z) || Math.abs(target.groundY(x, z) - world.groundY(x, z)) > MAX_GROUND_STEP)
              throw Error("Unsupported transfer " + [region, to, x, z]);
            world = target;
            region = to;
            trace.push(to);
            player = new Player(world);
            player.teleport(x, z, 0, 0);
          }
          const y = world.groundY(x, z);
          if (!world.walkable(x, z) || !insideBoundary(x, z) || !Number.isFinite(y) || Math.abs(y - h) > MAX_GROUND_STEP)
            throw Error("Unsafe step " + [name, region, x, z, h, y]);
          max = Math.max(max, Math.abs(y - h));
          h = y;
          steps++;
        }
        if (distance() > .06) {
          failures.push(["stopped", name, region, player.x, player.z, bx, bz]);
          break;
        }
      }
      trips.push([name, trace, steps, +max.toFixed(3)]);
    }
  }
  for (const [name, points] of Object.entries(blocked)) {
    for (const p of points) for (const [id, world] of Object.entries(worlds)) {
      if (!world.walkable(...p)) continue;
      // At the west toe the projected wall lies UNDER the upper J2 lane.
      // Require that exact separate support and reject a step across levels.
      if (name === "stairs" && p === sides.at(-1) && id === "jorge") {
        const toe = stair.at(-1);
        if (!world.onBase(...p) && world.groundY(...p) - world.groundY(...toe) > 2 &&
            !world.canStep(...p, ...toe) && !world.canStep(...toe, ...p)) continue;
      }
      failures.push(["leak", name, id, ...p]);
    }
  }
  // Approach the actual leaf transversely from both sides, then retreat.
  const { at: [gx, gz], along: [ax, az] } = beachGate;
  for (const sign of [-1, 1]) {
    const p = new Player(worlds.coast);
    const nx = -sign * az, nz = sign * ax;
    p.teleport(gx + nx, gz + nz, Math.atan2(-nx, nz) * 180 / Math.PI, 0);
    const offset = () => (p.x - gx) * nx + (p.z - gz) * nz;
    for (const direction of [1, -1]) {
      for (let i = 0; i < 30; i++) {
        p.update(.025, { move: { x: 0, y: direction }, run: false, crouch: false, lookDX: 0, lookDY: 0 }, 0);
        if (offset() < .44 || !worlds.coast.walkable(p.x, p.z)) throw Error("Gate bypass");
      }
      if (direction === 1 ? offset() > .55 : offset() < 1) failures.push(["gate", sign, direction, offset()]);
    }
  }
  return { trips, failures };
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE });
  try {
    const page = await browser.newPage();
    await page.route("**/pool-test", r => r.fulfill({ contentType: "text/html", body: "<!doctype html><body></body>" }));
    await page.goto((process.argv[2] || process.env.PILOT_BASE || "http://127.0.0.1:4792") + "/pool-test");
    const { trips, failures } = await page.evaluate(exercise);
    console.log(JSON.stringify({ trips, failures }));
    assert.deepEqual(failures, []);
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
