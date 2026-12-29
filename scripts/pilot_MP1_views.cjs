const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch({
    executablePath:
      process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/chromium",
    env: {
      ...process.env,
      EGL_PLATFORM: "surfaceless",
      LIBGL_ALWAYS_SOFTWARE: "1",
      LP_NUM_THREADS: "3",
    },
    args: [
      "--use-gl=angle",
      "--use-angle=gl-egl",
      "--ignore-gpu-blocklist",
      "--enable-gpu",
      "--ozone-platform=headless",
      "--no-sandbox",
    ],
  });
  try {
    const p = await b.newPage({ viewport: { width: 560, height: 315 } });
    p.on("pageerror", console.error);
    p.on("console", (m) => {
      if (m.type() === "error") console.error(m.text());
    });
    await p.addInitScript(() => {
      const raf = requestAnimationFrame.bind(window);
      window.requestAnimationFrame = (fn) =>
        window.__pilot?.frames && fn.name === "loop" ? 0 : raf(fn);
    });
    await p.goto(
      (process.env.PILOT_BASE || "http://localhost:4731") +
        "/pilot.html?cam=W2-2710&hud=0&q=performance&t=midday",
    );
    await p.waitForFunction(() => window.__pilot?.frames > 0, null, {
      timeout: 180000,
    });
    for (const [name, ...pose] of [
      ["nw", -138, 88.48, 249, -17],
      ["reverse", -142.64, 90.2, 70, -19],
      ["low", -140.8, 89.52, 249, -10, 0.6],
      ["bank", -142.5, 90.6, 145, -25, 2.8],
      ["sw", -134.65, 99.8, 239, -24],
      ["down", -138.33, 102.05, 59, -32],
      ["edge", -137.63, 101.36, 275, -58, 1.36],
      ["face", -133.59, 98.9, 336, -13],
    ]) {
      console.log(
        name,
        await p.evaluate((pose) => {
          const a = window.__pilot;
          a.player.teleport(...pose);
          return [a.world.groundY(...pose), a.world.walkable(...pose)];
        }, pose),
      );
      const jpeg = await p.evaluate(() => {
        const { player, camera, scene, pipeline } = window.__pilot;
        player.apply(camera, 0, 0);
        camera.fov = 62;
        camera.updateProjectionMatrix();
        scene.children
          .find((o) => o.renderOrder === -1000)
          .position.copy(camera.position);
        pipeline.exposure.reset();
        pipeline.render(scene, camera, { time: 5, dt: 1 / 60 });
        return pipeline.renderer.domElement
          .toDataURL("image/jpeg", 0.94)
          .split(",")[1];
      });
      require("fs").writeFileSync(
        "/tmp/" + process.argv[2] + "-" + name + ".jpg",
        Buffer.from(jpeg, "base64"),
      );
    }
  } finally {
    await b.close();
  }
})();
