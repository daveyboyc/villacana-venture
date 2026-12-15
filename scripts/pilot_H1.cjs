// Compare the same passage poses on two Vite revisions. Output stays outside Git.
// PILOT_BASE=http://localhost:3000 node scripts/pilot_H1.cjs /tmp/h1
const { chromium } = require("playwright");
const fs = require("node:fs");
const assert = require("node:assert/strict");
const out = process.argv[2] || "/tmp/h1";
const base = process.env.PILOT_BASE || "http://localhost:4731";
const quality = process.env.QUALITY || "performance";
const viewport = { width: 360, height: 480 };
// Distance along the passage, lateral offset, compass yaw, pitch, optional eye height.
const views = {
  H1: null,
  H2: null, H3: null, H6: null, H7: null, H10: null, H12: null,
  westLeft: [7, -.48, 240.29, 0],
  westRight: [7, .48, 240.29, 0],
  H9: null, // IMG_2537 from the opposing recess at its native 62 degrees.
  reverse: [8.65, 0, 60.29, -10],
  threshold: [1.9, 0.36, 301, -19],
  paving: [1.68, 0, 240.29, -54],
  archStanding: [6, 0, 240.29, 4], // IMG_2202, compare at walking height too.
  arch: [6, 0, 240.29, 4, 0.95],
  ceiling: [1.75, 0, 240.29, 40],
  approach: [-1.35, 0, 240.29, -6],
  return: [10.2, 0, 60.29, -5],
};
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/chromium",
    args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
  });
  const frames = [], errors = [];
  try {
    for (const time of (process.env.TIMES || "midday,golden").split(",")) {
      const page = await browser.newPage({ viewport });
      page.on("pageerror", e => errors.push(e.message));
      page.on("console", m => { if (/Shader Error|CONTEXT_LOST/.test(m.text())) errors.push(m.text()); });
      await page.addInitScript(() => {
        const raf = window.requestAnimationFrame.bind(window);
        window.requestAnimationFrame = fn => window.__pilot?.frames && fn.name === "loop" ? 0 : raf(fn);
      });
      await page.goto(base + "/pilot.html?cam=H1&hud=0&q=" + quality + "&t=" + time);
      await page.waitForFunction(() => window.__pilot?.frames > 0, undefined, { timeout: 240000 });
      for (const id of (process.env.VIEWS || Object.keys(views).join(",")).split(",")) {
        assert(Object.hasOwn(views, id));
        const { jpeg, ...row } = await page.evaluate(async ({ id, pose }) => {
          const { findHero } = await import("/src/pilot/area.ts");
          const { G } = await import("/src/pilot/render/globals.ts");
          const { WALK } = await import("/src/pilot/scene/site.ts");
          const { toWorld } = await import("/src/pilot/util/geom.ts");
          const { goHero, player, camera, pipeline, scene, store, world } = window.__pilot;
          const h = findHero(pose ? "H1" : id);
          camera.fov = h.fov;
          camera.updateProjectionMatrix();
          goHero(h);
          if (pose) {
            const [a, c, yaw, pitch, eye = 1.62] = pose;
            const [x, z] = toWorld(WALK, a, c);
            if (!world.walkable(x, z)) throw Error(id + " outside walkable space");
            player.teleport(x, z, yaw, pitch, world.groundY(x, z) + eye);
          }
          player.apply(camera, 0, 0);
          scene.children.find(o => o.renderOrder === -1000).position.copy(camera.position);
          G.uTime.value = 5;
          pipeline.exposure.reset();
          const gl = pipeline.renderer.getContext();
          pipeline.render(scene, camera, { time: 5, dt: 1 / 60 });
          gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
          if (gl.isContextLost()) throw Error("WebGL context lost");
          return { id, time: store.value.time, quality: store.value.quality,
            xyz: camera.position.toArray(), yaw: player.yaw * 180 / Math.PI,
            pitch: player.pitch * 180 / Math.PI, fov: camera.fov,
            jpeg: gl.canvas.toDataURL("image/jpeg", 0.94).split(",")[1] };
        }, { id, pose: views[id] });
        assert.equal(row.time, time);
        assert.equal(row.quality, quality);
        assert.deepEqual(errors, []);
        const bytes = Buffer.from(jpeg, "base64");
        assert(bytes.length > 4000, "empty capture " + id);
        fs.writeFileSync(out + "/" + id + "-" + time + ".jpg", bytes);
        frames.push(row);
        console.log(id, time);
      }
      await page.close();
    }
    fs.writeFileSync(out + "/frames.json", JSON.stringify({ browser: browser.version(), viewport, frames }, null, 2) + "\n");
  } finally {
    await browser.close();
  }
})();
