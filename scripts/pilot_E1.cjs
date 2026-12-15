// PILOT_BASE=http://localhost:4811 node scripts/pilot_E1_views.cjs out midday [before|after]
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
      "--use-angle=swiftshader",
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
      (process.env.PILOT_BASE || "http://localhost:4811") +
        "/pilot.html?cam=W1&hud=0&q=performance&t=" +
        light,
    );
    await p.waitForFunction(() => window.__pilot?.frames > 0, null, {
      timeout: 300000,
    });
    if (
      stage !== "before" &&
      !(await p.evaluate(
        () => !!window.__pilot.world.group.getObjectByName("E1"),
      ))
    )
      throw Error("E1 missing from world");
    for (let [id, station, offset, yaw, pitch, h] of [
      ["approach",89,0,59,-22,0],
      ["reverse",97,0,239,-20,-.27],
      ["low",94.8,.35,254,-31,-1.14],
      ["seat",122,.48,259,-21,-.27],
      ["join",69,0,59,-25,0],
      ["lawn",97,.25,39,-12,-.27],
    ]) {
      const len=Math.hypot(.859,.512);
      const x=-194.62+(.859*station+.512*offset)/len;
      const z=82.22+(-.512*station+.859*offset)/len;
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
