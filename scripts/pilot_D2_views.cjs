// PILOT_BASE=http://localhost:4731 node scripts/pilot_D2_views.cjs out midday [before|after]
const { chromium } = require("playwright"),
  fs = require("fs");
(async () => {
  const [out, light = "midday", stage = "after"] = process.argv.slice(2);
  if (!out)
    throw Error("Pass the output directory and optional light and stage");
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({
    executablePath:
      process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/chromium",
    args: [
      "--no-sandbox",
      "--use-gl=angle",
      "--use-angle=gl-egl",
      "--ignore-gpu-blocklist",
      "--enable-gpu",
      "--ozone-platform=headless",
    ],
  });
  try {
    const p = await b.newPage({ viewport: { width: 640, height: 480 } });
    p.on("pageerror", console.error);
    p.on("console", (m) => {
      if (m.type() === "error") console.error(m.text().slice(0, 500));
    });
    await p.addInitScript(() => {
      let raf = window.requestAnimationFrame.bind(window);
      window.requestAnimationFrame = (cb) =>
        raf((t) => {
          if (window.__pilot?.frames >= 1 && cb.name === "loop") return;
          cb(t);
        });
    });
    await p.goto(
      (process.env.PILOT_BASE || "http://localhost:4731") +
        "/pilot.html?cam=W1&hud=0&q=performance&t=" +
        light,
    );
    await p.waitForFunction(() => window.__pilot?.frames > 0, null, {
      timeout: 300000,
    });
    if (
      stage !== "before" &&
      !(await p.evaluate(
        () => !!window.__pilot.world.group.getObjectByName("D2"),
      ))
    )
      throw Error("D2 missing from world");
    for (let [id, x, z, yaw, pitch, h] of [
      ["low", -163.578, 123.604, 332, -14, 0.47],
      ["south", -194.62, 82.22, 153.5, -8, 0.85],
      ["north", -173.84, 123.96, 333.5, -9, 0.81],
      ["W1", -194.62, 82.22, 59, -17, 0.85],
      ["W2", -171.9, 123.35, 59, -16, 0.81],
      ["fork", -167.2, 120.55, 145, -34, 0.81],
      ["inset", -191.18, 80.17, 239, -33, 0.895],
      ["return", -164.27, 118.79, 239, -22, 0.806],
    ]) {
      const bytes = await p.evaluate(
        ([x, z, yaw, pitch, h]) => {
          const p = window.__pilot;
          p.player.teleport(x, z, yaw, pitch, h + 1.55);
          p.camera.fov = 62;
          p.camera.updateProjectionMatrix();
          p.player.apply(p.camera, 0, 1);
          p.pipeline.exposure.reset();
          p.pipeline.render(p.scene, p.camera, { time: 1, dt: 1 / 60 });
          return p.pipeline.renderer.domElement
            .toDataURL("image/jpeg", 0.91)
            .split(",")[1];
        },
        [x, z, yaw, pitch, h],
      );
      fs.writeFileSync(
        out + "/" + stage + "-" + id + ".jpg",
        Buffer.from(bytes, "base64"),
      );
      console.log(id);
    }
  } finally {
    await b.close();
  }
})();
