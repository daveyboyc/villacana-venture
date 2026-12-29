// Run against a local Vite server on the baseline and the candidate, with the same Chromium.
const { chromium } = require("playwright");
const fs = require("node:fs");
const assert = require("node:assert/strict");
const out = process.argv[2];
const base = process.env.PILOT_BASE || "http://localhost:4749";
const sets = [
  ["H1", "midday", "performance", {
    west: [-162.558,117.754,270,2],
    cervantes: [-115.163,34.861,45,3],
    dali: [-191.5,88.486,67,2],
    lane: [-190.067,79.506,36,6],
    elena: [-149.472,65.071,340,2],
    picasso: [-115.75,-62,220,12],
  }],
  ["E2", "midday", "performance", { eva: [-105.636,77.594,44,2] }],
  ["J2", "midday", "performance", { jorge: [-27.639,129.871,41,5] }],
  ["E2D", "golden", "performance", { phone: [-90.538,68.745,74,3] }],
  ["E2", "golden", "balanced", { reverse: [-100.46,74.56,279,22] }],
];
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/chromium",
    args: ["--no-sandbox", "--enable-unsafe-swiftshader", "--use-angle=swiftshader"],
  });
  const errors = [];
  try {
    for (const [cam, t, q, views] of sets) {
      if (process.argv[3] && !process.argv.slice(3).includes(cam)) continue;
      const phone = cam === "E2D";
      const page = await browser.newPage({ viewport: phone ? {width:390,height:844} : {width:900,height:610},
        isMobile: phone, hasTouch: phone });
      page.on("pageerror", e => errors.push(e.message));
      page.on("console", m => { if (m.type() === "error") errors.push(m.text().slice(0, 240)); });
      await page.addInitScript(() => {
        const raf = window.requestAnimationFrame.bind(window);
        window.requestAnimationFrame = f => window.__pilot?.frames && f.name === "loop" ? 0 : raf(f);
      });
      await page.goto(base + "/afterlight?cam=" + cam + "&hud=0&t=" + t + "&q=" + q, {timeout:180000});
      await page.waitForFunction(() => window.__pilot?.frames, null, {timeout:300000});
      for (const [id, pose] of Object.entries(views)) {
        const { jpeg, ...meta } = await page.evaluate(async pose => {
          const { camera, player, world, pipeline, scene, store, updateSections } = window.__pilot;
          const { G } = await import("/src/pilot/render/globals.ts");
          player.teleport(...pose);
          updateSections();
          player.apply(camera, 0, 0);
          scene.children.find(o => o.renderOrder === -1000).position.copy(camera.position);
          G.uTime.value = 5;
          pipeline.exposure.reset();
          const r = pipeline.renderer, gl = r.getContext();
          r.shadowMap.needsUpdate = true;
          pipeline.render(scene, camera, {time:5, dt:1/60});
          if (gl.isContextLost()) throw Error("WebGL lost");
          return { xyz: camera.position.toArray(), fov: camera.fov, light: store.value.time, tier: store.value.quality,
            walkable: world.walkable(pose[0],pose[1]), jpeg:gl.canvas.toDataURL("image/jpeg",0.93).split(",")[1] };
        }, pose);
        console.log(JSON.stringify({ id, cam, pose, ...meta }));
        fs.writeFileSync(out + "/" + id + ".jpg", Buffer.from(jpeg,"base64"));
        if (!meta.walkable) errors.push(id + " off route");
      }
      await page.close();
    }
    assert.deepEqual(errors, []);
  } finally { await browser.close(); }
})();
