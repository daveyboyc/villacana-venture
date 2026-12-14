// Usage: PILOT_BASE=http://localhost:4731 node scripts/pilot_W1_views.cjs out midday [before]
const { chromium } = require("playwright");
const fs = require("node:fs");
const [out, light = "midday", stage] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const views = {
  2275: [16.05, 0, 239, -13],
  3090: [11.76, -0.12, 60, -10],
  2471: [12.5, 0, 239, -19],
  2468: [28.9, 0.5, 236, -11],
  2274: [16.7, 0.18, 59, -8],
  3091: [11.38, -0.51, 107, -2],
  join: [18.6, -0.3, 231, -45, 1.08],
  drain: [11.25, 0.43, 250, -37, 1.02],
};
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
    const page = await browser.newPage({ viewport: { width: 480, height: 640 } });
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
        "/pilot.html?cam=H11&hud=0&q=performance&t=" +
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
          const walk = new player.constructor(world);
          let worst = 0;
          for (let repeat = 0; repeat < 3; repeat++) {
            walk.teleport(...pos(32), (yaw * 180) / Math.PI + 180, 0);
            for (const dir of [-1, 1]) {
              walk.yaw = yaw + (dir < 0 ? Math.PI : 0);
              for (let i = 0; i < 1330; i++) {
                walk.update(
                  1 / 60,
                  { move: { x: 0, y: 1 }, lookDX: 0, lookDY: 0, run: false, crouch: false },
                  0,
                );
                const s = (walk.x + 194.62) * a - (walk.z - 82.22) * b;
                if (dir === 1 && s >= 32) break;
              }
              const s = (walk.x + 194.62) * a - (walk.z - 82.22) * b;
              if (dir < 0 ? s < 2 || s > 2.5 : s < 31.99) throw Error("blocked or overrun " + s);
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
          if (worst > 0.012 || world.walkable(...pos(12, 1)) || world.walkable(...pos(1.95)))
            throw Error("floor or boundary " + worst);
          return {
            worst,
            eye: player.eye,
            fov: camera.fov,
            objects: scene.getObjectByName("W1").children.length,
          };
        }),
      );
    for (const [name, pose] of Object.entries(views)) {
      if (process.env.ONLY && !process.env.ONLY.split(",").includes(name)) continue;
      const start = Date.now();
      const bytes = await page.evaluate(([s, o, yaw, pitch, eye]) => {
        const p = window.__pilot,
          k = Math.hypot(0.859, 0.512);
        const x = -194.62 + (0.859 * s + 0.512 * o) / k,
          z = 82.22 + (-0.512 * s + 0.859 * o) / k;
        p.player.teleport(x, z, yaw, pitch, 0.6 + (eye ?? 1.62));
        p.player.apply(p.camera, 0, 1);
        p.pipeline.exposure.reset();
        p.pipeline.render(p.scene, p.camera, { time: 1, dt: 1 / 60 });
        return p.pipeline.renderer.domElement.toDataURL("image/jpeg", 0.95).split(",")[1];
      }, pose);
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
