// Dev only. Re-meter each view at constant time to compare without the previous iris history.
// PREFIX=gold- TIME=golden node scripts/pilot_W2_views.cjs 2706 2549
const { chromium } = require("playwright"),
  fs = require("fs");
(async () => {
  let b = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/chromium",
    args: ["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
  });
  try {
    let p = await b.newPage({ viewport: { width: 480, height: 640 } });
    p.on("pageerror", console.error);
    p.on("console", (m) => {
      if (m.type() === "error") console.error(m.text().slice(-1400));
    });
    await p.addInitScript(() => {
      const raf = window.requestAnimationFrame.bind(window);
      window.requestAnimationFrame = (fn) =>
        window.__pilot?.frames > 0 && fn.name === "loop" ? 0 : raf(fn);
    });
    await p.goto(
      (process.env.PILOT_BASE || "http://localhost:4731") +
        "/pilot.html?cam=H20&hud=0&q=performance&t=" +
        (process.env.TIME || "midday"),
    );
    await p.waitForFunction(() => window.__pilot?.frames > 0, undefined, { timeout: 240000 });
    // Overlap by >0.5 m at 1.62 m eye height. Continue through B0 down to the flagstones.
    const sweep = Array.from({ length: 26 }, (_, i) => [100 + i, i * 1.55, i < 19 ? 59 : 49, -90]);
    for (let v of process.env.SWEEP
      ? sweep
      : [
          [80, 30.05, 7, -51],
          [81, 32.7, 294, -30],
          [82, 23.5, 302, -46],
          [83, 16.07, 17, -33],
          [84, 28.72, 127, -38],
          [85, 34.02, 228, -26],
          [86, 4.7, 99, -25],
          [87, 11.02, 3, -24],
          [88, 20.9, 241, -33],
          [2706, 4.2, 59, -13],
          [2708, 21.7, 62, -10],
          [2549, 21, 239, -11],
          [2710, 31.6, 49, -12],
          [2552, 6.7, 244, -17],
          [2709, 28.6, 17, -23],
          [2705, 2, 29, -6],
          [2248, 33.8, 233, -10],
          [2333, 0, 239, -11],
          [91, 14, 239, -88],
          [92, 31, 55, -87],
          [93, 34.45, 51, -72],
          [94, 25.3, 59, -76],
          [95, 6, 109, -12],
          [96, 22.2, 240, -88],
          [97, 0.94, 239, -73],
          [98, 28, 58, -59],
          [2551, 13.2, 244, -11],
          [2553, 1.8, 59, -8],
        ]) {
      if (process.argv.length > 2 && !process.argv.slice(2).includes("" + v[0])) continue;
      let data = await p.evaluate(async ([id, s, yaw, pitch]) => {
        let { at } = await import("/src/pilot/areas/W2/plan.ts");
        const { EVA } = await import("/src/pilot/scene/site.ts");
        const { toWorld } = await import("/src/pilot/util/geom.ts");
        let a = window.__pilot;
        let [x, z] = id === 2333 ? [-133.55, 99.15] : s > 34.562 ? toWorld(EVA, 38.012 - s, 0) : at(s);
        a.player.teleport(x, z, yaw, pitch);
        a.camera.fov = 68;
        a.camera.updateProjectionMatrix();
        a.player.apply(a.camera, 0, 0);
        a.pipeline.viewEV = id === 2333 ? 0 : 0.64;
        a.pipeline.exposure.reset();
        a.pipeline.render(a.scene, a.camera, { time: 5, dt: 0.016 });
        return document.querySelector("canvas").toDataURL("image/jpeg", 0.94).split(",")[1];
      }, v);
      fs.writeFileSync(
        "/tmp/" + (process.env.PREFIX || "W2-") + v[0] + ".jpg",
        Buffer.from(data, "base64"),
      );
      console.log(v[0]);
    }
  } finally {
    await b.close();
  }
})();
