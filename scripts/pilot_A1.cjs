// Run against Vite. Optional argument is a directory for matched stills.
// Copy this runner into the base checkout to reproduce the before views.
const { chromium } = require("playwright");
const fs = require("node:fs");
const assert = require("node:assert/strict");
const out = process.argv[2];
const views = {
  seam: ["W1", 17.0, 0, 59, -87, 1.62],
  seamLow: ["W1", 15.8, 0, 59, -13, 0.38],
  miguel: ["W1", 27.5, 0, 59, -52, 1.62],
  slot: ["W1", 11.85, 0, 239, -55, 1.62],
  threshold: ["W2", 30.7, -0.32, 329, -48, 1.62],
  drain: ["W2", 26.5, 0, 239, -78, 1.62],
  landing: ["EVA", 2.65, 0, 239, -80, 1.62],
  rampLow: ["EVA", 3.25, -0.3, 59, -21, 0.46],
  ramp: ["EVA", 1.1, 0, 239, -78, 1.62],
};
(async () => {
  if (out) fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/chromium",
    args: ["--no-sandbox", "--use-gl=angle", "--use-angle=gl-egl", "--ignore-gpu-blocklist",
      "--enable-gpu", "--ozone-platform=headless"],
    env: { ...process.env, EGL_PLATFORM: "surfaceless", LIBGL_ALWAYS_SOFTWARE: "1", LP_NUM_THREADS: "3" },
  });
  try {
    const page = await browser.newPage({ viewport: { width: 540, height: 480 } });
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    page.on("console", m => { if (m.text().includes("Shader Error")) errors.push(m.text()); });
    await page.addInitScript(() => {
      const raf = window.requestAnimationFrame.bind(window);
      window.requestAnimationFrame = fn => raf(t => {
        if (!window.__pilot?.frames || fn.name !== "loop") fn(t);
      });
    });
    await page.goto((process.env.PILOT_BASE || "http://localhost:4731") +
      "/pilot.html?cam=W1&hud=0&q=performance&t=" + (process.env.TIME || "midday"));
    await page.waitForFunction(() => window.__pilot?.frames > 0, null, { timeout: 240000 });
    const result = await page.evaluate(async (before) => {
      const { world } = window.__pilot;
      const { Raycaster, Vector3 } = await import("/node_modules/three/build/three.module.js");
      const { EVA, RAMP, MIGUEL } = await import("/src/pilot/scene/site.ts");
      const { toWorld, toLocal } = await import("/src/pilot/util/geom.ts");
      const w1 = await import("/src/pilot/areas/W1/plan.ts");
      const w2 = await import("/src/pilot/areas/W2/plan.ts");
      const names = ["W1-paving", "cervantes-upper-lane", "W2-clay", "W2-ironBlack"];
      const meshes = names.map(n => world.group.getObjectByName(n));
      if (meshes[0].material !== meshes[1].material) throw Error("W1 grid material split");
      let probes = 0, worst = 0;
      function probe([x, z], owner) {
        const y = world.groundY(x, z);
        const hits = new Raycaster(new Vector3(x, y + 0.12, z), new Vector3(0, -1, 0), 0, 0.24)
          .intersectObjects(meshes);
        if (hits.length !== 1 || hits[0].object !== meshes[owner] || !world.walkable(x, z))
          throw Error(JSON.stringify({ x, z, owner, hits: hits.map(h => h.object.name) }));
        worst = Math.max(worst, Math.abs(hits[0].point.y - y));
        probes++;
        return hits[0];
      }
      // Both sides, off the shared triangle edge. B0 stations run in reverse.
      for (const c of [-0.39, -0.18, 0.13, 0.35]) {
        for (const d of [-0.12, -0.01, -0.003, 0.003, 0.01, 0.12]) {
          probe(toWorld(RAMP, w1.b0Run + d, c), d > 0 ? 0 : 1);
          probe(toWorld(EVA, 2.6 + d, c), d > 0 ? 2 : 1);
          probe(toWorld(EVA, 3.45 + d, c), 2);
          for (const s of [0.45, 26.08]) for (const sign of [-1, 1])
            probe(w2.at(s + sign * (0.066 + d), c), Math.abs(0.066 + d) < 0.066 ? 3 : 2);
        }
        for (const a of [0.18, 0.73, 1.29, 2.46]) probe(toWorld(EVA, a, c), 1);
        for (const s of [10.01, 10.19, 11.43, 11.57]) probe(w1.point(s, c), 0);
      }
      // Miguel is a separate, oblique join beyond the W1/B0 mesh seam.
      for (const c of [-0.31, 0, 0.31]) {
        const cross = a => toLocal(RAMP, ...toWorld(MIGUEL, a, c))[1];
        const mouth = (-1.12 - cross(0)) / (cross(1) - cross(0));
        for (const d of [-0.12, -0.005, 0.005, 0.12]) probe(toWorld(MIGUEL, mouth + d, c), 1);
      }
      if (before) return { probes, worst };
      const { cervantes, eva, landingPhase } = await import("/src/pilot/render/materials/paving.ts");
      // Independent fixture dimensions catch a changed pitch or shifted datum.
      if (cervantes.lane.pitch !== 0.36 || cervantes.lane.crossPhase !== 0.72 ||
          cervantes.crossing !== 11.5 || cervantes.apron.pitch !== 0.4 ||
          eva.clay.pitch !== 0.43 || eva.porch.pitch !== 0.225 || eva.ramp.pitch !== 0.42)
        throw Error("Unexpected paving module");
      // Read interpolated mesh UVs just above the ramp. Both local axes
      // reverse, so their phases must sum to whole courses at the join.
      let phaseError = 0;
      for (const c of [-0.52, -0.29, -0.11]) {
        const a = 2.601;
        const { uv } = probe(toWorld(EVA, a, c), 2);
        const along = uv.x - w2.end + landingPhase.along + a;
        const across = uv.y + landingPhase.across + c + eva.ramp.crossPhase + 1.5 * eva.ramp.pitch;
        for (const value of [along, across])
          phaseError = Math.max(phaseError, Math.abs(value - Math.round(value / 0.42) * 0.42));
      }
      if (phaseError > 0.0001) throw Error("Eva phase drift " + phaseError);
      // A face label may never interpolate between plain tread and inlay.
      const { index, attributes } = meshes[2].geometry;
      const labels = new Set();
      for (let i = 0; i < index.count; i += 3) {
        const seed = j => attributes.aSeed.getX(index.getX(i + j));
        if (seed(0) !== seed(1) || seed(0) !== seed(2)) throw Error("Mixed paving triangle");
        labels.add(seed(0));
      }
      if (labels.size !== 3 || Object.values(eva.face).some(label => !labels.has(label)))
        throw Error("Missing paving finish");
      return { probes, worst, phaseError };
    }, process.argv.includes("--before"));
    console.log(result);
    assert(result.worst < 0.003);
    if (out) for (const [id, pose] of Object.entries(views)) {
      const bytes = await page.evaluate(async ([axis, s, c, yaw, pitch, eye]) => {
        const { player, world, camera, pipeline, scene } = window.__pilot;
        const { EVA } = await import("/src/pilot/scene/site.ts");
        const { toWorld } = await import("/src/pilot/util/geom.ts");
        const { point } = await import("/src/pilot/areas/W1/plan.ts");
        const { at } = await import("/src/pilot/areas/W2/plan.ts");
        const [x, z] = axis === "EVA" ? toWorld(EVA, s, c) : axis === "W1" ? point(s, c) : at(s, c);
        player.teleport(x, z, yaw, pitch, world.groundY(x, z) + eye);
        camera.fov = 68;
        camera.updateProjectionMatrix();
        player.apply(camera, 0, 0);
        scene.children.find(o => o.renderOrder === -1000).position.copy(camera.position);
        pipeline.exposure.reset();
        pipeline.render(scene, camera, { time: 5, dt: 1 / 60 });
        return pipeline.renderer.domElement.toDataURL("image/jpeg", 0.94).split(",")[1];
      }, pose);
      fs.writeFileSync(out + "/" + id + ".jpg", Buffer.from(bytes, "base64"));
    }
    assert.deepEqual(errors, []);
  } finally { await browser.close(); }
})();
