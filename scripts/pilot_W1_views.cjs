// Usage: PILOT_BASE=http://localhost:4731 node scripts/pilot_W1_views.cjs out midday [before]
const { chromium } = require("playwright");
const fs = require("node:fs");
const [out, light = "midday", stage] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const views = {
  planterEast: [24.1, -0.43, 30, -43],
  planterWest: [26.8, -0.43, 268, -41],
  planterStart: [24.95, -0.52, 329, -67],
  planterMiddle: [25.4, -0.52, 329, -67],
  planterHandoff: [26.75, -0.52, 329, -67],
  hedgeEast: [27.8, -0.43, 30, -43],
  hedgeWest: [30.55, -0.43, 268, -41],
  hedgeEnd: [29.2, -0.52, 329, -67],
  hedgeCrown: [29.65, -0.52, 329, -67],
  planterEnd: [25.9, -0.52, 329, -67],
  eave: [20,-.42,123,59],
  rim: [11.3,.44,296,-24],
  returnSouth: [6, -0.46, 92, 3],
  returnNorth: [6, 0.46, 26, 3],
  lids: [29.85, -0.1, 219, -56],
  2275: [16.05, 0, 239, -13],
  3090: [11.76, -0.12, 60, -10],
  2471: [12.5, 0, 239, -19],
  2468: [28.9, 0.5, 236, -11],
  2274: [16.7, 0.18, 59, -8],
  3091: [11.38, -0.51, 107, -2],
  join: [18.6, -0.3, 231, -45, 1.08],
  drain: [11.25, 0.43, 250, -37, 1.02],
};
if (process.env.SWEEP) {
  for (let i = 0; i < 8; i++) views["approach" + i] = [47.3 - i * 1.85, 0, 239, -58];
  // Adult eye, both directions. Adjacent downward frusta overlap.
  for (let i = 0; i <= 16; i++) {
    const s = 32.4 - i * 1.85;
    views["floor" + String(i).padStart(2, "0")] = [s, 0, 239, -58];
  }
  for (const offset of [-1, 1])
    for (const direction of [-1, 1]) {
      for (const s of [6, 10.7, 14, 18, 22, 25.5, 29]) {
        const yaw = (direction === 1 ? 59 : 239) + direction * offset * 33;
        views[(offset > 0 ? "south" : "north") + (direction > 0 ? "E" : "W") + s] = [s, -0.46 * offset, yaw, 3];
      }
    }
  Object.assign(views, {
    eave: [20, -0.42, 123, 59],
    ledge: [15.1, -0.37, 184, 18],
    rim: [11.3, 0.44, 296, -24],
    portal: [27.4, -0.4, 149, -49],
    reverse: [3, 0, 59, -28],
  });
}
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/chromium",
    args: [
      "--no-sandbox",
      "--use-gl=angle",
      "--use-angle=gl-egl",
      "--ignore-gpu-blocklist",
      "--enable-gpu",
      "--ozone-platform=headless",
    ],
    env: { ...process.env, EGL_PLATFORM: "surfaceless", LIBGL_ALWAYS_SOFTWARE: "1", LP_NUM_THREADS: "3" },
  });
  try {
    const page = await browser.newPage({
      viewport: { width: process.env.SWEEP ? 360 : 480, height: process.env.SWEEP ? 360 : 640 },
    });
    page.on("pageerror", (e) => console.error(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") console.error(m.text().slice(0, 500));
    });
    await page.addInitScript(() => {
      const raf = window.requestAnimationFrame.bind(window);
      window.requestAnimationFrame = (cb) =>
        raf((t) => {
          if (window.__pilot?.frames >= 1 && cb.name === "loop") return;
          cb(t);
        });
    });
    await page.goto(
      (process.env.PILOT_BASE || "http://localhost:4731") +
        "/pilot.html?cam=" +
        (stage === "before" ? "H11" : "W1") +
        "&hud=0&q=performance&t=" +
        light,
      { timeout: 120000 },
    );
    await page.waitForFunction(() => window.__pilot?.frames > 0, null, { timeout: 480000, polling: 800 });
    if (stage !== "before")
      console.log(
        await page.evaluate(async () => {
          const { player, world, camera, scene } = window.__pilot;
          const T = await import("/node_modules/three/build/three.module.js");
          const yaw = Math.atan2(0.859, 0.512),
            a = Math.sin(yaw),
            b = Math.cos(yaw);
          const pos = (s, o = 0) => [-194.62 + a * s + b * o, 82.22 - b * s + a * o];
          const floor = scene.getObjectByName("W1-paving");
          // Probe the rendered soil from wall to inner rim, including the
          // previously exposed paving just beyond the 25.78 m return.
          const soil = scene.getObjectByName("W1-soil");
          for (let i = 0; i < 97; i++) {
            const s = 24.923 + i * 0.049;
            const edge = -0.99 + 0.112 * Math.max(0, Math.min(1, (s - 24.95) / 0.83));
            for (const o of [-1.88, -1.38, edge - 0.01]) {
              const [x, z] = pos(s, o);
              const hits = new T.Raycaster(new T.Vector3(x, 1, z), new T.Vector3(0, -1, 0)).intersectObject(soil);
              if (hits.length !== 1 || Math.abs(hits[0].point.y - 0.69) > 0.001)
                throw Error("planter soil gap or overlap " + [s, o, hits.length]);
            }
          }
          // Sweep both sides of the oblique junction, including the shared edge.
          const upper = scene.getObjectByName("cervantes-upper-lane");
          for (let i = 0; i < 21; i++)
            for (let j = 0; j < 18; j++) {
              const [x, z] = pos(26.81 + i * 0.079, -0.62 + j * 0.129);
              const hits = new T.Raycaster(new T.Vector3(x, 1, z), new T.Vector3(0, -1, 0)).intersectObject(
                upper,
              );
              if (hits.length !== 1) throw Error("Miguel gap/overlap " + [i, j, hits.length]);
            }
          // Cast upward from the lane to the exposed undersides.
          for (const [s, o, y, key, height] of [
            [18.0, 0.955, 2.1, "painted", 2.86],
            [20, 0.94, 4, "stucco", 6.23],
            [17.48, 0.943, 0.83, "painted", 0.94],
          ]) {
            const [x, z] = pos(s, o);
            const underside = scene.getObjectByName("W1-" + key);
            const hits = new T.Raycaster(new T.Vector3(x, y, z), new T.Vector3(0, 1, 0)).intersectObject(
              underside,
            );
            if (!hits.length || Math.abs(hits[0].point.y - height) > 0.003)
              throw Error("missing soffit " + [s, o, hits[0]?.point.y]);
          }
          const walk = new player.constructor(world);
          // Exercise the published spawn before the centred round trips.
          // The previous off-axis W1 camera ran straight into the first grille.
          walk.teleport(player.x, player.z, player.yaw * 180 / Math.PI, 0);
          for (let i = 0; i < 1550; i++) {
            walk.update(1 / 60, { move: { x: 0, y: 1 }, lookDX: 0, lookDY: 0, run: false, crouch: false }, 0);
          }
          const stop = (walk.x + 194.62) * a - (walk.z - 82.22) * b;
          if (!(stop >= -2.05 && stop <= -1.65)) throw Error("W1 spawn blocked or overrun at " + stop);
          let worst = 0;
          for (let repeat = 0; repeat < 3; repeat++) {
            walk.teleport(...pos(32), (yaw * 180) / Math.PI + 180, 0);
            for (const dir of [-1, 1]) {
              walk.yaw = yaw + (dir < 0 ? Math.PI : 0);
              for (let i = 0; i < 1550; i++) {
                walk.update(
                  1 / 60,
                  { move: { x: 0, y: 1 }, lookDX: 0, lookDY: 0, run: false, crouch: false },
                  0,
                );
                const s = (walk.x + 194.62) * a - (walk.z - 82.22) * b;
                if (dir === 1 && s >= 32) break;
              }
              const s = (walk.x + 194.62) * a - (walk.z - 82.22) * b;
              if (dir < 0 ? s < -2.05 || s > -1.65 : s < 31.99) throw Error("blocked or overrun " + s);
            }
          }
          for (let i = 0; i <= 144; i++)
            for (const o of [-0.48, 0, 0.48]) {
              const s = 2.22 + i * 0.1,
                [x, z] = pos(s, o);
              if (!world.walkable(x, z)) throw Error("blocked " + [s, o]);
              const ray = new T.Raycaster(new T.Vector3(x, 2, z), new T.Vector3(0, -1, 0));
              const hit = ray.intersectObject(floor, true)[0];
              if (!hit) throw Error("floor gap " + s);
              worst = Math.max(worst, Math.abs(hit.point.y - world.groundY(x, z)));
            }
          if (world.walkable(...pos(22.83, 0.63)) || !world.walkable(...pos(22.83, 0.51)))
            throw Error("south grille clearance");
          if (worst > 0.012 || world.walkable(...pos(12, 1)) || !world.walkable(...pos(1.95)) || world.walkable(...pos(-2.2)))
            throw Error("floor or boundary " + worst);
          return {
            stop, worst,
            eye: player.eye,
            fov: camera.fov,
            objects: scene.getObjectByName("W1").children.length,
          };
        }),
      );
    for (const [name, pose] of Object.entries(views)) {
      if (process.env.ONLY && !process.env.ONLY.split(",").includes(name)) continue;
      const start = Date.now();
      const bytes = await page.evaluate(
        ([s, o, yaw, pitch, eye, poseFloor]) => {
          const p = window.__pilot,
            k = Math.hypot(0.859, 0.512);
          const x = -194.62 + (0.859 * s + 0.512 * o) / k,
            z = 82.22 + (-0.512 * s + 0.859 * o) / k;
          p.player.teleport(x, z, yaw, pitch, (poseFloor ? p.world.groundY(x, z) : 0.6) + (eye ?? 1.62));
          p.player.apply(p.camera, 0, 1);
          p.pipeline.exposure.reset();
          p.pipeline.render(p.scene, p.camera, { time: 1, dt: 1 / 60 });
          return p.pipeline.renderer.domElement.toDataURL("image/jpeg", 0.95).split(",")[1];
        },
        [...pose.slice(0, 4), pose[4], !!process.env.SWEEP || name.startsWith("return")],
      );
      fs.writeFileSync(out + "/" + name + ".jpg", Buffer.from(bytes, "base64"));
      console.log(
        name,
        Date.now() - start,
        await page.evaluate(() => {
          const r = window.__pilot.pipeline.renderer;
          return [r.info.memory.geometries, r.info.memory.textures, r.info.render.calls];
        }),
      );
    }
    if (stage !== "before") {
      const download = page.waitForEvent("download", { timeout: 180000 });
      await page.evaluate(() => {
        const sound = document.getElementById("t-sound"),
          s = window.__pilot.store.value;
        const value = s.sound;
        sound.click();
        if (s.sound === value) throw Error("sound toggle");
        sound.click();
        if (s.sound !== value) throw Error("sound restore");
        document.getElementById("btn-save").click();
      });
      await (await download).saveAs(out + "/saved.jpg");
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
