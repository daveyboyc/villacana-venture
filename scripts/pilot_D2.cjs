// PILOT_BASE=http://localhost:4731 node scripts/pilot_D2.cjs
const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch({
    executablePath:
      process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/chromium",
    args: ["--no-sandbox"],
  });
  try {
    const page = await browser.newPage();
    await page.route("**/d2-test", (r) =>
      r.fulfill({ contentType: "text/html", body: "<!doctype html>" }),
    );
    await page.goto(
      (process.env.PILOT_BASE || "http://localhost:4731") + "/d2-test",
    );
    console.log(
      await page.evaluate(async () => {
        const { Scene, Vector2, Vector3, Raycaster } =
          await import("/node_modules/three/build/three.module.js");
        const { buildWorld } = await import("/src/pilot/scene/world.ts");
        const { PRESETS } = await import("/src/pilot/config.ts");
        const { Player } = await import("/src/pilot/camera/player.ts");
        const { RAMP, EVA, SOUTH_LANE } =
          await import("/src/pilot/scene/site.ts");
        const { toWorld } = await import("/src/pilot/util/geom.ts");
        const { street } = await import("/src/pilot/areas/D2/plan.ts");
        const { point } = await import("/src/pilot/areas/W1/plan.ts");
        const { at, end } = await import("/src/pilot/areas/W2/plan.ts");
        const world = await buildWorld(
          new Scene(),
          () => {},
          PRESETS.performance,
        );
        world.group.updateMatrixWorld(true);
        const areas = ["W1", "D2", "W2"].map((name) =>
          world.group.getObjectByName(name),
        );
        let samples = 0,
          worst = 0;
        function check([x, z], expected = true) {
          if (world.walkable(x, z) !== expected)
            throw Error("access " + [x, z, expected]);
          if (!expected) return;
          const y = world.groundY(x, z);
          const ray = new Raycaster(
            new Vector3(x, y + 0.23, z),
            new Vector3(0, -1, 0),
            0,
            0.45,
          );
          const hit = ray.intersectObjects(areas, true)[0];
          const gap = Math.abs(y - (hit?.point.y ?? -1));
          if (gap > 0.012)
            throw Error("floor " + [x, z, y, hit?.point.y, hit?.object.name]);
          samples++;
          worst = Math.max(worst, gap);
        }
        for (let i = 0; i <= 465; i++) {
          for (const r of [-1.45, 0, 1.45]) check(street(i / 10 + 0.013, r));
          check(street(i / 10, -2.28), false);
          if (i > 24 && i < 437) check(street(i / 10, 2.4), false);
        }
        for (const c of [-0.52, 0, 0.52]) {
          for (let i = -12; i < 31; i++) check(point(i * 0.1 + 0.009, c));
          for (let i = -73; i < 4; i++) check(at(i * 0.1 + 0.009, c));
        }
        for (const a of [1.59, 2.1, 2.56])
          for (let i = 0; i < 49; i++) check(at(a, i * 0.1 + 0.015));
        check(at(1.28, 1.02));
        check(at(1.28, 1.6), false);
        // A collision pass alone can walk straight through a rendered wall.
        for (const [from, to] of [
          [point(8, 0), point(-1, 0)],
          [street(0), street(46.1)],
          [street(46.1), at(5)],
          [at(2.1, 0), at(2.1, 5)],
        ]) {
          for (const [p, q] of [
            [from, to],
            [to, from],
          ]) {
            const dir = new Vector3(q[0] - p[0], 0, q[1] - p[1]);
            const length = dir.length();
            const ray = new Raycaster(
              new Vector3(p[0], 1.7, p[1]),
              dir.normalize(),
              0,
              length,
            );
            const hit = ray.intersectObject(world.group, true)[0];
            if (hit)
              throw Error(
                "obstruction " + [hit.object.name, ...hit.point.toArray()],
              );
          }
        }
        check(at(2.1, 5.2), false);
        if (world.groundY(...at(2.1, 1)) - world.groundY(...at(2.1, 5)) < 0.35)
          throw Error("fork grade");
        const { HEROES } = await import("/src/pilot/area.ts");
        for (const id of ["D2", "D2R", "D2E"]) {
          const camera = HEROES.find((h) => h.id === id);
          const walker = new Player(world);
          walker.teleport(camera.x, camera.z, camera.yaw, camera.pitch);
          const distance = id === "D2E" ? 8 : 45;
          for (let i = 0; i < distance * 18 + 8; i++) {
            walker.update(
              0.04,
              {
                move: new Vector2(0, 1),
                lookDX: 0,
                lookDY: 0,
                run: false,
                crouch: false,
              },
              0,
            );
          }
          if (Math.hypot(walker.x - camera.x, walker.z - camera.z) < distance)
            throw Error("blocked camera " + [id, walker.x, walker.z]);
        }
        const route = [
          SOUTH_LANE.pts[0],
          toWorld(RAMP, 0, 0),
          toWorld(RAMP, 30, 0),
          point(14, 0),
          point(0, 0),
          street(46.1),
          at(0),
          at(29.5),
          at(end),
          toWorld(EVA, 2.8, 0),
          toWorld(EVA, 0, 0),
          ...SOUTH_LANE.pts.slice().reverse(),
        ];
        const player = new Player(world);
        player.teleport(...route[0], 0, 0);
        let steps = 0;
        for (const loop of [route, route.slice().reverse()]) {
          for (const [x, z] of loop) {
            let n = 0;
            while (Math.hypot(x - player.x, z - player.z) > 0.09) {
              if (++n > 1100)
                throw Error(
                  "blocked " + [player.x, player.z] + " toward " + [x, z],
                );
              player.yaw = Math.atan2(x - player.x, player.z - z);
              player.update(
                0.04,
                {
                  move: new Vector2(0, 1),
                  lookDX: 0,
                  lookDY: 0,
                  run: false,
                  crouch: false,
                },
                0,
              );
              steps++;
            }
          }
        }
        return { samples, worst, loops: 2, steps };
      }),
    );
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
