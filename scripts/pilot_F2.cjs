// Check actual loaded surfaces separately from the player height function.
const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/chromium",
    args: ["--no-sandbox"],
  });
  try {
    const page = await browser.newPage();
    await page.route("**/eva-test", (r) =>
      r.fulfill({ contentType: "text/html", body: "<!doctype html>" }),
    );
    await page.goto((process.env.PILOT_BASE || "http://localhost:4731") + "/eva-test");
    console.log(
      await page.evaluate(async () => {
        const { Scene, Raycaster, Vector3 } = await import(
          "/node_modules/three/build/three.module.js"
        );
        const { buildWorld } = await import("/src/pilot/scene/world.ts");
        const { PRESETS } = await import("/src/pilot/config.ts");
        const { toWorld } = await import("/src/pilot/util/geom.ts");
        const { EVA } = await import("/src/pilot/scene/site.ts");
        const { floor, offset } = await import("/src/pilot/areas/W2/plan.ts");
        const w = await buildWorld(new Scene(), () => {}, PRESETS.performance);
        w.group.updateMatrixWorld(true);
        const find = (name) => w.group.getObjectByName(name);
        const split = ["Eva-steps", "cervantes-upper-lane", "W2-clay", "ground"].map(find);
        let worst = 0,
          count = 0;
        for (const c of [-0.47, 0.017, 0.023, 0.27, 0.401]) {
          const samples = Array.from({ length: 130 }, (_, i) => 0.007 + 0.02 * i);
          for (const s of [0.05, 0.101, 0.5, 0.551, 0.95, 1.001, 2.6])
            samples.push(s - 0.002, s + 0.002);
          for (const a of samples) {
            const [x, z] = toWorld(EVA, a, c);
            const y =
              a >= 2.6
                ? 0.5 + ((a - 2.6) * 0.1) / 13.2
                : c < 0.02
                  ? (a * 0.5) / 2.6
                  : [0.05, 0.5, 0.95].filter((t) => a >= t).length / 6;
            const ray = new Raycaster(new Vector3(x, y + 0.1, z), new Vector3(0, -1, 0), 0, 0.12);
            const hits = ray.intersectObjects(split, true);
            const delta = Math.max(
              Math.abs(y - w.groundY(x, z)),
              Math.abs(y - (hits[0]?.point.y ?? -1)),
            );
            if (
              !w.walkable(x, z) ||
              delta > 0.0001 ||
              hits.filter((h) => Math.abs(h.point.y - y) < 0.0001).length !== 1
            )
              throw Error(
                JSON.stringify({
                  a,
                  c,
                  y,
                  delta,
                  hits: hits.map((h) => [h.object.name, h.point.y]),
                }),
              );
            worst = Math.max(worst, delta);
            count++;
          }
        }
        const area = find("W2");
        function check(s, c, y, key) {
          const ray = new Raycaster(
            new Vector3(s, 1, c).applyMatrix4(area.matrixWorld),
            new Vector3(0, -1, 0),
          );
          const hit = ray.intersectObject(area, true)[0];
          if (
            hit?.object.material.customProgramCacheKey() !== key ||
            Math.abs(hit.point.y - y) > 0.0002
          )
            throw Error(
              JSON.stringify({
                s,
                c,
                y,
                key,
                found: hit?.point.y,
                material: hit?.object.material.customProgramCacheKey(),
              }),
            );
        }
        for (const s of [30.825, 31.29, 31.995]) {
          check(s, offset(s) - 1.0001, floor(s) + 0.015, "eva-mat");
          check(s, offset(s) - 0.9999, floor(s), "eva-pressed-clay");
        }
        check(30.031, -0.652, floor(30.031) + 0.004, "eva-cover");
        return { count, worst };
      }),
    );
  } finally {
    await browser.close();
  }
})();
