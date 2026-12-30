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
  const { accessSection, poolLevelPoint } = await import("/src/pool-levels.ts");
  const { beachGate } = await import("/src/seafront-fence.ts");
  const { streets } = await import("/data/street_layout.json");
  const { surfaces } = await import("/data/ground_plan_main_pool.json");
  const worlds = {};
  for (const id of ["jorge", "coast", "elena"]) worlds[id] = (await measureWorld(id)).world;
  const { flight } = await import("/src/pilot/areas/P2/flight.ts");
  const path = id => surfaces.find(a => a.id === id).lines[0];
  const lower = streets.find(s => s.id === "guillermo").points.slice(1);
  // Follow the whole rendered centreline, including its final bend.
  const stair = flight.points;
  const toe = [-30.5643, 104.583];
  const pink = path("lawn-pink-paths");
  const routes = {
    lower: [at(136.16, -6), ...lower, ...path("lawn-inner-path").slice(1),
      [-6.1, 132.7], ...pink.slice(1)],
    terrace: [at(135.72, -33.15), at(137.85, -33.15), [-35.7, 96.2], [-34.85, 92]],
    lawn: [pink[1], [-5, 128], [4, 112]],
    enrique: [at(136.16, -20), at(135.72, -24), at(135.72, -33.15),
      at(137.85, -33.15), ...stair, toe, at(138.25, -22.4), at(141, -21), pink.at(-1)],
  };
  // Walk across the former radial cliff along the normal to the first
  // paseo segment. The farthest crossing starts just inside the dune line.
  const { seafront } = await (await fetch("/map/skeleton.json")).json();
  const [[x0, z0], [x1, z1]] = seafront.paseo.points;
  const span = Math.hypot(x1 - x0, z1 - z0), dx = (x1 - x0) / span, dz = (z1 - z0) / span;
  for (const s of [13, 32, 55, 84, 112, 116]) {
    routes["west-" + s] = [-2, 6].map(t => [x0 - dx * s - dz * t, z0 - dz * s + dx * t]);
  }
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
  // Cross the deck next to the lower cheek in actual player increments.
  // The overlap must take a step into Elena without a gap or a second
  // disconnected row of Jorge ground beyond the transfer.
  for (const d of [-27.53, -26.63, -25.19, -24.30, -22.86]) {
    let from = at(141.1, d);
    let world = worlds.jorge;
    if (!world.walkable(...from) || world.transfer(...from)) throw Error("Jorge deck start " + d);
    for (let k = 1; k <= 10; ++k) {
      const p = at(141.1 + 0.08 * k, d);
      if (!world.walkable(...p) || !world.canStep(...from, ...p)) throw Error("Deck crossing " + p);
      const to = world.transfer(...p);
      if (to) {
        if (to !== "elena" || !worlds.elena.walkable(...p) ||
            Math.abs(world.groundY(...p) - worlds.elena.groundY(...p)) > MAX_GROUND_STEP)
          throw Error("Deck transfer " + p);
        world = worlds.elena;
      }
      from = p;
    }
    if (world !== worlds.elena || worlds.jorge.walkable(...at(141.6, d)))
      throw Error("Deck ownership " + d);
  }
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
  // Sampled in world coordinates from the rendered triangles on
  // 14e67c4c. Aim across each face, including the reverse approaches that
  // crossed the gateway and white front. Start on accessible fallback.
  const faces = [
    // region, target, face point, approach normal, distances on either side
    ["jorge", "jorge-gateway-wall", -116.594, 176.058, -.865, .501, 1, 1.5],
    ["jorge", "jorge-gateway-hedge", -115.36, 178.814, .874, -.485, 1.5, 1.5],
    ["coast", "6263501UF1366S_part1:white", -98.975, 194.357, -.852, .523, 1, .75],
    ["coast", "west-north-hedge", -101.452, 188.071, .859, -.512, 1],
    ["elena", "D2 hedge", -175.099, 128.355, .895, -.446, 1.5, 1.5],
    ["elena", "D2 post", -173.568, 136.895, -.446, -.895, 1, 1],
    ["elena", "W1-stucco", -182.959, 79.088, .859, -.512, 1, 1],
    ["elena", "NP2-patio-white", -183.509, 32.484, .866, -.5, 1, 1],
    // The former 1 m start hits the sandstone fence. Approach the plaster
    // from beyond the fence and directly from the gap on its opposite side.
    ["elena", "X3-x3-plaster-clean", 24.509, 97.638, -.69, -.724, 1.5, .4],
    ["elena", "X3 sandstone and green iron", 25.199, 98.362, -.69, -.724, .8],
    // The reported gate coordinate is on its pier. Also aim at the leaf
    // centre, well beyond the collision radius of either pier.
    ["elena", "X3 gate pier", -51.5, -16.5, .855, -.519, 1, 1],
    ["elena", "X3 timber gate", -50.88, -16.02, .855, -.519, 1, 1],
    ["elena", "X3 cypress hedge", -69.8, -47.9, .855, -.519, 1.5, 1.5],
    ["elena", "X3 slatted service gate", -25.885, 42.275, .927, -.376, 1, 1],
    ["elena", "Elena iron and timber", -178.5, 53.5, .868, -.496, 1, 1],
    ["elena", "Elena painted return", -178.487, 53.769, .868, -.496, 1, 1],
  ];
  for (const [id, name, x, z, nx, nz, minus, plus] of faces) {
    const world = worlds[id];
    if (world.walkable(x, z)) failures.push(["open face", name]);
    for (const d of [-minus, plus].filter(Boolean)) {
      const p = new Player(world);
      p.teleport(x + d * nx, z + d * nz, Math.atan2(-d * nx, d * nz) * 180 / Math.PI, 0);
      if (!world.onBase(p.x, p.z)) failures.push(["start", name, d]);
      for (let i = 0; i < 40; i++) {
        p.update(.025, { move: { x: 0, y: 1 }, run: true, crouch: false, lookDX: 0, lookDY: 0 }, 0);
        const offset = Math.sign(d) * ((p.x - x) * nx + (p.z - z) * nz);
        if (offset < .14 || !world.walkable(p.x, p.z)) {
          failures.push(["crossed", name, d, p.x, p.z]);
          break;
        }
      }
    }
  }
  const elena = worlds.elena;
  if (elena.walkable(-28.64, 36.295)) failures.push(["open grey service gate"]);
  if (elena.walkable(-92.8, 18.8)) failures.push(["open cactus trunk"]);
  // Sweep across both hedge runs, piers and the closed leaf. Detect
  // through-gaps without assuming the interior of a thick hedge is filled.
  const { servicePt } = await import("/src/pilot/areas/X3/plan.ts");
  for (let i = -980; i <= -112; i++) {
    let blocked = false;
    for (let j = -7; j <= 7; j++) {
      if (!elena.walkable(...servicePt(i / 10, 7.75 + j / 10))) {
        blocked = true;
        break;
      }
    }
    if (!blocked) failures.push(["open cypress line", i / 10]);
  }
  // Independent sweep of X3 geometry, including batches with no name or tag.
  // Check tall, nearly vertical faces whose centre is at body height on
  // fallback. Live Base families own separate collision outside this index.
  const x3 = elena.group.getObjectByName("X3");
  const a = x3.position.clone(), b = a.clone(), c = a.clone(), normal = a.clone();
  let checked = 0;
  for (const mesh of x3.children) {
    if (!mesh.isMesh) continue;
    const { index, attributes: { position } } = mesh.geometry;
    const vertex = (v, i) => v.fromBufferAttribute(position, index ? index.getX(i) : i).applyMatrix4(mesh.matrixWorld);
    for (let i = 0; i < (index || position).count; i += 3) {
      vertex(a, i);
      vertex(b, i + 1);
      vertex(c, i + 2);
      if (Math.max(a.y, b.y, c.y) - Math.min(a.y, b.y, c.y) < .5) continue;
      const x = (a.x + b.x + c.x) / 3, y = (a.y + b.y + c.y) / 3, z = (a.z + b.z + c.z) / 3;
      normal.crossVectors(b.sub(a), c.sub(a));
      if (normal.lengthSq() < .0001 || Math.abs(normal.normalize().y) > .1) continue;
      checked++;
      if (!elena.onBase(x, z)) continue;
      const h = y - elena.groundY(x, z);
      if (h > .12 && h < 1.75) failures.push(["open X3 face", x, z, h]);
    }
  }
  if (!checked) failures.push(["empty X3 sweep"]);
  return { trips, failures, checked };
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE });
  try {
    const page = await browser.newPage();
    await page.route("**/pool-test", r => r.fulfill({ contentType: "text/html", body: "<!doctype html><body></body>" }));
    await page.goto((process.argv[2] || process.env.PILOT_BASE || "http://127.0.0.1:4792") + "/pool-test");
    const { trips, failures, checked } = await page.evaluate(exercise);
    console.log(JSON.stringify({ trips, failures, checked }));
    assert.deepEqual(failures, []);
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
