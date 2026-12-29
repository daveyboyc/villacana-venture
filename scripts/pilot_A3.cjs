// PILOT_BASE=http://localhost:4741 node scripts/pilot_A3.cjs out performance [before]
const { chromium } = require("playwright");
const fs = require("node:fs");
const assert = require("node:assert/strict");
const [out, q = "performance", stage] = process.argv.slice(2);
const views = {
  approach: [11.76, -0.12, 55, 3],
  fruit: [16.7, 0, 49, 7],
  near: [23.4, 0.32, 34, 12],
  hands: [27, 0.25, 16, 18],
  under: [28.4, 0.32, 356, 34],
  reverse: [35, 0.23, 267, 10],
  hedge: [24.8, -0.2, 284, -28],
  tree: [16.3, -0.32, 210, 32],
  base: [28.7, -3.38, 60, -25, 1.35],
};
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/chromium",
    args: ["--no-sandbox", "--use-angle=gl-egl", "--ignore-gpu-blocklist"],
    env: { ...process.env, EGL_PLATFORM: "surfaceless", LIBGL_ALWAYS_SOFTWARE: "1", LP_NUM_THREADS: "3" },
  });
  try {
    const page = await browser.newPage({ viewport: { width: 480, height: 640 } });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 300));
    });
    await page.addInitScript(() => {
      const raf = requestAnimationFrame.bind(window);
      window.requestAnimationFrame = (cb) =>
        raf((t) => {
          if (window.__pilot?.frames && cb.name === "loop") return;
          cb(t);
        });
    });
    await page.goto(
      (process.env.PILOT_BASE || "http://localhost:4731") + "/pilot.html?cam=W1&hud=0&t=midday&q=" + q,
      { timeout: 120000 },
    );
    await page.waitForFunction(() => window.__pilot?.frames > 0, null, { timeout: 360000, polling: 500 });
    const stats = await page.evaluate(async () => {
      const { scene, world, camera } = window.__pilot;
      const { point } = await import("/src/pilot/areas/W1/plan.ts");
      const T = await import("/node_modules/three/build/three.module.js");
      const w = scene.getObjectByName("W1");
      const triangles = {};
      for (const root of [w, scene.getObjectByName("W1-planting")].filter(Boolean))
        root.traverse((m) => {
          if (m.isMesh)
            triangles[m.name] = (m.geometry.index?.count ?? m.geometry.attributes.position.count) / 3;
        });
      const [x, z] = point(30.08, -3.295);
      const ray = new T.Raycaster(new T.Vector3(x, 10, z), new T.Vector3(0, -1, 0));
      const below = ray
        .intersectObjects(
          world.group.children.filter((c) => !["W1", "foliage"].includes(c.name)),
          true,
        )
        .map((h) => [h.object.name, h.point.y])
        .slice(0, 8);
      return { triangles, below, fov: camera.fov, ground: world.groundY(x, z) };
    });
    console.log(stats);
    for (const [name, pose] of Object.entries(views)) {
      if (process.env.ONLY && !process.env.ONLY.split(",").includes(name)) continue;
      const jpg = await page.evaluate(async ([s, o, yaw, pitch, y]) => {
        const { point } = await import("/src/pilot/areas/W1/plan.ts");
        const [x, z] = point(s, o);
        const p = window.__pilot;
        p.player.teleport(x, z, yaw, pitch, y ?? p.world.groundY(x, z) + 1.62);
        p.player.apply(p.camera, 0, 1);
        p.pipeline.exposure.reset();
        p.pipeline.render(p.scene, p.camera, { time: 1, dt: 1 / 60 });
        return p.pipeline.renderer.domElement.toDataURL("image/jpeg", 0.94).split(",")[1];
      }, pose);
      fs.writeFileSync(out + "/" + name + ".jpg", Buffer.from(jpg, "base64"));
    }
    if (stage !== "before") {
      const anchor = require("../data/objects.json").find((o) => o.id === "miguel-banana-1");
      const measurements = await page.evaluate(
        async ([anchor, quality]) => {
          const T = await import("/node_modules/three/build/three.module.js");
          const { point, station } = await import("/src/pilot/areas/W1/plan.ts");
          const { scene, world } = window.__pilot;
          const plants = scene.getObjectsByProperty("name", anchor.id);
          if (plants.length !== 1) throw Error("Expected one Miguel banana");
          const plant = plants[0];
          const { x, y, z } = plant.position;
          if (
            Math.hypot(x - anchor.x, z - anchor.z) > 0.001 ||
            Math.abs(plant.rotation.y - (anchor.turn * Math.PI) / 180) > 1e-5
          )
            throw Error("banana map mismatch");
          const bed = scene.getObjectByName("W1-Musa-bed");
          const soil = new T.Raycaster(new T.Vector3(x, 2, z), new T.Vector3(0, -1, 0)).intersectObject(bed)[0]
            .point.y;
          const stem = new T.Box3().setFromObject(plant.getObjectByName("banana-banana-stem"));
          if (
            stem.min.y > soil ||
            soil - stem.min.y > 0.03 ||
            Math.abs(new T.Box3().setFromObject(bed).min.y) > 0.001
          )
            throw Error("root does not meet soil or garden plane");
          const bunch = plant.getObjectByName("banana-banana-bunch");
          const fruit = new T.Box3().setFromObject(bunch);
          if (fruit.min.y <= 2.365 || fruit.max.y < 3.7) throw Error("fruit below wall coping");
          let overhang = Infinity;
          const v = new T.Vector3();
          plant.traverse((m) => {
            if (!m.isMesh) return;
            const a = m.geometry.attributes.position;
            for (let i = 0; i < a.count; i++) {
              v.fromBufferAttribute(a, i).applyMatrix4(m.matrixWorld);
              // The W1 north kerb is at .91 m. Exclude the raised planting strip.
              if (Math.abs(station(v.x, v.z)[1]) < 0.9) overhang = Math.min(overhang, v.y);
            }
          });
          if (overhang < 3 || !Number.isFinite(overhang))
            throw Error("missing or low canopy overhang " + overhang);
          let probes = 0;
          for (const side of [1, -1])
            for (let i = 0; i <= 100; i++) {
              const [px, pz] = point(20 + (side > 0 ? i : 100 - i) * 0.15, side * 0.29);
              if (!world.walkable(px, pz) || Math.abs(world.groundY(px, pz) - 0.6) > 0.015)
                throw Error("lane obstruction " + [px, pz]);
              probes++;
            }
          // Recreate the beds at the opposite detail. Wood vertices must match exactly.
          const { garden } = await import("/src/pilot/areas/W1/garden.ts");
          const original = scene.getObjectByName("W1-planting");
          const positions = (g, name) => g.getObjectByName(name).geometry.attributes.position.array;
          const other = garden(world.mats, quality === "performance" ? 0.8 : 0.5);
          for (const name of ["W1-bark", "W1-palmBark"]) {
            const a = positions(original, name),
              b = positions(other, name);
            if (a.length !== b.length || !a.every((v, i) => v === b[i]))
              throw Error("reshuffled stems " + name);
          }
          if (positions(original, "W1-garden").length === positions(other, "W1-garden").length)
            throw Error("detail ignored");
          other.userData.dispose();
          // Replace the lower layer. The independently seeded tree must be
          // identical and every new stem and blade rooted on a parent segment.
          const { plantSprays } = await import("/src/pilot/util/planting.ts");
          const { mulberry32 } = await import("/src/pilot/util/rng.ts");
          function specimen(replace) {
            const root = new T.Vector3(),
              segments = [],
              leaves = [];
            function supported(p) {
              if (p.equals(root)) return true;
              return segments.some((l) => l.closestPointToPoint(p, true, v).distanceTo(p) < 1e-6);
            }
            const stem = (a, b) => {
              if (!supported(a)) throw Error("floating stem");
              segments.push(new T.Line3(a, b));
            };
            const blade = (p) => {
              if (!supported(p)) throw Error("floating leaf");
              leaves.push(p);
            };
            const bed = plantSprays(mulberry32(42), 0.5, stem, blade);
            if (replace) bed.climber(root, new T.Vector3(0, 1, 0), new T.Vector3(0.3, 2, 0), 0.91);
            else bed.shrub(root, 0.1, 0.6, 0.22);
            leaves.length = segments.length = 0;
            plantSprays(mulberry32(987), 0.5, stem, blade).tree(root, new T.Vector3(0, 2, 0), [
              new T.Vector3(0.5, 2.4, 0),
              new T.Vector3(-0.4, 2.3, 0),
            ]);
            return JSON.stringify([segments, leaves]);
          }
          if (specimen(false) !== specimen(true)) throw Error("bed changed adjoining tree");
          return { station: station(x, z), soil, stem: stem.min.y, bud: fruit.min.y, overhang, probes };
        },
        [anchor, q],
      );
      console.log(measurements);
    }
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
