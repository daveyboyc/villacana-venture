// PILOT_BASE=http://localhost:4811 node scripts/pilot_E1_route.cjs
const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch({
    executablePath:
      process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/chromium",
    args: ["--no-sandbox"],
  });
  try {
    const page = await browser.newPage();
    await page.route("**/e1-test", (r) =>
      r.fulfill({ contentType: "text/html", body: "<!doctype html>" }),
    );
    await page.goto(
      (process.env.PILOT_BASE || "http://localhost:4811") + "/e1-test",
    );
    console.log(
      await page.evaluate(async () => {
        const { Scene, Vector2, Vector3, Raycaster } = await import(
          "/node_modules/three/build/three.module.js"
        );
        const { buildWorld } = await import("/src/pilot/scene/world.ts");
        const { PRESETS } = await import("/src/pilot/config.ts");
        const { Player } = await import("/src/pilot/camera/player.ts");
        const { point, station } = await import("/src/pilot/areas/W1/plan.ts");
        const world = await buildWorld(
          new Scene(),
          () => {},
          PRESETS.performance,
        );
        world.group.updateMatrixWorld(true);
        const areas = ["ground", "E1"].map((name) =>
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
            new Vector3(x, y + 0.4, z),
            new Vector3(0, -1, 0),
            0,
            0.6,
          );
          const hit = ray.intersectObjects(areas, true)[0];
          const gap = Math.abs(y - (hit?.point.y ?? -1));
          if (gap > 0.012)
            throw Error("floor " + [x, z, y, hit?.point.y, hit?.object.name]);
          samples++;
          worst = Math.max(worst, gap);
        }
        for (const offset of [-0.52, 0, 0.52]) {
          for (let i = 610; i < 1226; i++) check(point(i / 10 + 0.013, offset));
          for (const dir of [-1, 1]) {
            const begin = dir === 1 ? 61 : 122.4;
            const [x, z] = point(begin, offset);
            for (const h of [0.32, 1.38]) {
              const ray = new Raycaster(
                new Vector3(x, h, z),
                new Vector3(0.859 * dir, 0, -0.512 * dir).normalize(),
                0,
                61.4,
              );
              const hit = ray.intersectObject(world.group, true)[0];
              if (hit)
                throw Error(
                  "blocked line " + [hit.object.name, ...hit.point.toArray()],
                );
            }
            const walker = new Player(world);
            walker.teleport(x, z, dir === 1 ? 59.2 : 239.2, 0);
            for (let step = 0; step < 1100; step++)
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
            const [finish] = station(walker.x, walker.z);
            if (Math.abs(finish - begin) < 61)
              throw Error("blocked travel " + [offset, begin, finish]);
          }
        }
        for (let i = -17; i <= 5; i++) check(point(95.84, i / 10));
        for (const [s, o] of [
          [95.84, -2.1],
          [119.7, -1],
          [118.8, -1],
          [90, 1],
          [123, 0],
        ])
          check(point(s, o), false);
        const { HEROES } = await import("/src/pilot/area.ts");
        for (const { x, z, id } of HEROES.filter((c) =>
          c.id.startsWith("E1"),
        )) {
          check([x, z]);
          console.log(id);
        }
        for (const [s, o, y] of [
          [91, -0.45, 0],
          [92.9, -0.45, -0.135],
          [93.4, -0.45, -0.27],
          [92.4, 0.45, -0.135],
          [95, 0, -0.27],
        ]) {
          if (Math.abs(world.groundY(...point(s, o)) - y) > 0.001)
            throw Error("grade " + s);
        }
        return { samples, worst, walks: 6 };
      }),
    );
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
