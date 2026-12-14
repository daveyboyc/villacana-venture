// Run against a Vite checkout of pilot/W2-eva-west.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/chromium",
    args: ["--no-sandbox"],
  });
  try {
    const p = await browser.newPage();
    const base = process.env.PILOT_BASE || "http://localhost:4731";
    await p.route("**/w2-test", (r) => r.fulfill({ contentType: "text/html", body: "<!doctype html>" }));
    await p.goto(base + "/w2-test");
    const result = await p.evaluate(async () => {
      const { Scene, Vector2, Vector3, Raycaster } =
        await import("/node_modules/three/build/three.module.js");
      const { buildWorld } = await import("/src/pilot/scene/world.ts");
      const { Player } = await import("/src/pilot/camera/player.ts");
      const { PRESETS } = await import("/src/pilot/config.ts");
      const { at, locate, end, stations } = await import("/src/pilot/areas/W2/plan.ts");
      const { LANES, RECTS, EVA, INNER, INNER_LENGTH } = await import("/src/pilot/scene/site.ts");
      const { toWorld } = await import("/src/pilot/util/geom.ts");
      const world = await buildWorld(new Scene(), () => {}, PRESETS.performance);
      world.group.updateMatrixWorld(true);
      const area = world.group.getObjectByName("W2");
      if (!area) throw Error("Coordinator patch missing");
      const errors = [],
        trips = [];
      let triangles = 0,
        bytes = 0,
        worst = 0;
      for (const mesh of area.children) {
        triangles += mesh.geometry.index.count / 3;
        bytes += mesh.geometry.index.array.byteLength;
        for (const a of Object.values(mesh.geometry.attributes)) bytes += a.array.byteLength;
      }
      const count = () =>
        [area.children.length, world.emitters.length, world.group.children.length].join("/");
      const start = count();
      for (const c of [-0.51, 0, 0.51]) {
        for (let i = 0; i <= 240; i++) {
          const s = 0.01 + ((end - 0.02) * i) / 240;
          const [x, z] = at(s, c);
          if (!world.walkable(x, z)) errors.push(["blocked", s, c]);
          const y = world.groundY(x, z);
          const ray = new Raycaster(new Vector3(x, y + 0.35, z), new Vector3(0, -1, 0), 0, 0.5);
          const hit = ray.intersectObject(area, true)[0];
          const dy = Math.abs((hit?.point.y ?? -5) - y);
          worst = Math.max(worst, dy);
          if (dy > 0.018) errors.push(["floor", s, c, dy]);
        }
        for (let i = 1; i < stations.length; i++) {
          const [x, z] = at(stations[i - 1], c),
            [tx, tz] = at(stations[i], c);
          const vec = new Vector3(tx - x, 0, tz - z),
            len = vec.length();
          const ray = new Raycaster(new Vector3(x, 2.06, z), vec.normalize(), 0, len);
          const hit = ray.intersectObjects([world.arch.group, area], true)[0];
          if (hit) errors.push(["obstructed", c, hit.object.name, locate(hit.point.x, hit.point.z)]);
        }
      }
      // Extra checks on the replacement B0 landing and its split ramp edge.
      for (const c of [-0.45, 0, 0.45])
        for (let j = 0; j < 17; j++) {
          const [x, z] = toWorld(EVA, 2.602 + j * 0.05, c);
          const y = world.groundY(x, z);
          const ray = new Raycaster(new Vector3(x, y + 0.2, z), new Vector3(0, -1, 0), 0, 0.4);
          const hit = ray.intersectObject(area.getObjectByName("W2-clay"))[0];
          if (!hit || Math.abs(hit.point.y - y) > 0.002)
            errors.push(["gate floor", j, c, hit?.point.y, y]);
        }
      const player = new Player(world);
      function walk(targets) {
        for (const [x, z] of targets) {
          let n = 0;
          while (Math.hypot(player.x - x, player.z - z) > 0.09 && n++ < 900) {
            player.yaw = Math.atan2(x - player.x, player.z - z);
            player.update(
              0.04,
              { move: new Vector2(0, 1), lookDX: 0, lookDY: 0, run: false, crouch: false },
              0,
            );
          }
          if (n >= 900) errors.push(["walk", x, z, player.x, player.z]);
        }
      }
      // The longitudinal lane test alone misses a collision gap across Miguel.
      const inside = toWorld(INNER, INNER_LENGTH - 1.5, 0);
      player.teleport(...inside, 149, 0);
      walk([at(22.212226), inside]);
      for (let i = 0; i <= 30; i++) {
        const point = at(22.212226, -i * 0.05);
        if (!world.walkable(...point) || Math.abs(world.groundY(...point) - 0.6) > 0.001)
          errors.push(["Miguel", i, point]);
      }
      const crossingSurfaces = [
        area.getObjectByName("W2-clay"),
        world.group.getObjectByName("cervantes-upper-lane"),
      ];
      let crossingChecks = 0;
      for (const delta of [-0.74, -0.65, -0.45, 0, 0.45, 0.65, 0.74]) {
        const s = 22.212226 + delta;
        for (const reverse of [false, true]) {
          const ends = [at(s, -2.1), at(s)];
          if (reverse) ends.reverse();
          player.teleport(...ends[0], 149, 0);
          walk([ends[1]]);
        }
        // Offset samples from the common edge. Exact boundary hits can
        // legitimately belong to both triangles in a closed mesh.
        for (let i = 0; i < 105; i++) {
          const [x, z] = at(s, -2.09 + 0.02 * i);
          const ray = new Raycaster(new Vector3(x, 0.72, z), new Vector3(0, -1, 0), 0, 0.22);
          const hits = ray.intersectObjects(crossingSurfaces);
          if (
            !world.walkable(x, z) ||
            hits.length !== 1 ||
            Math.abs(hits[0].point.y - world.groundY(x, z)) > 0.003
          )
            errors.push(["crossing", delta, i, hits.map((h) => [h.object.name, h.point.y])]);
          crossingChecks++;
        }
      }
      player.teleport(...toWorld(EVA, 2.88, 0), 239, 0);
      for (let loop = 0; loop < 3; loop++)
        for (const dir of [-1, 1]) {
          const targets = dir === -1 ? [at(29.5), at(0.16)] : [at(29.5), at(end), toWorld(EVA, 2.88, 0)];
          walk(targets);
          trips.push(locate(player.x, player.z)[0]);
        }
      for (const s of [2, 12, 17, 25, 30, 33.4])
        for (const c of [-1.06, 1.06]) if (world.walkable(...at(s, c))) errors.push(["private", s, c]);
      if (world.walkable(...at(-0.1))) errors.push(["D2"]);
      const { buildW2 } = await import("/src/pilot/areas/W2/index.ts");
      const budgets = [];
      for (const density of [0.5, 0.8, 1]) {
        const t = performance.now();
        const group = buildW2(world.mats, density);
        let faces = 0,
          storage = 0;
        for (const mesh of group.children) {
          faces += mesh.geometry.index.count / 3;
          storage += mesh.geometry.index.array.byteLength;
          for (const a of Object.values(mesh.geometry.attributes)) storage += a.array.byteLength;
          mesh.geometry.dispose();
          if (!Object.values(world.mats).includes(mesh.material)) mesh.material.dispose();
        }
        budgets.push({
          density,
          faces,
          storage,
          meshes: group.children.length,
          buildMs: Math.round(performance.now() - t),
        });
      }
      return {
        crossingChecks,
        budgets,
        errors: errors.slice(0, 10),
        trips,
        worst,
        triangles,
        bytes,
        start,
        finish: count(),
        lanes: LANES.reduce((a, l) => a + l.pts.length - 1, 0),
        rects: RECTS.length,
      };
    });
    console.log(result);
    assert.deepEqual(result.errors, []);
    assert.equal(result.start, result.finish);
    const checkSlots = (lanes, rects) =>
      assert(lanes <= 16 && rects <= 8, "pilot ground uniform capacity");
    checkSlots(result.lanes, result.rects);
    assert.throws(() => checkSlots(17, result.rects), /uniform capacity/);
    assert.throws(() => checkSlots(result.lanes, 9), /uniform capacity/);
  } finally {
    await browser.close();
  }
})();
