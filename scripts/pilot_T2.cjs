// Vite only. Pass --baseline to collect the same route before installing the loader.
const { chromium } = require("playwright");
const fs = require("node:fs");
const assert = require("node:assert/strict");
const out = process.env.T2_OUT || "/tmp/pilot-T2";
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/chromium",
    args: [
      "--no-sandbox",
      "--use-angle=swiftshader",
      "--enable-unsafe-swiftshader",
      "--autoplay-policy=no-user-gesture-required",
    ],
  });
  try {
    const page = await browser.newPage({ viewport: { width: 320, height: 240 } });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "log") console.log(m.text());
      if (/Shader Error|CONTEXT_LOST/.test(m.text())) errors.push(m.text());
    });
    await page.addInitScript(() => {
      const raf = window.requestAnimationFrame.bind(window);
      window.requestAnimationFrame = (fn) => {
        if (window.__pilot?.frames && fn.name === "loop") {
          window.stepFrame = fn;
          return 0;
        }
        return raf(fn);
      };
      window.loops = 0;
      const start = AudioBufferSourceNode.prototype.start;
      AudioBufferSourceNode.prototype.start = function (...args) {
        if (this.loop) window.loops++;
        return start.apply(this, args);
      };
    });
    await page.goto(
      (process.env.PILOT_BASE || "http://localhost:4731") + "/pilot.html?cam=W1&hud=0&q=performance&t=midday",
    );
    await page.waitForFunction(() => window.stepFrame, undefined, { timeout: 240000 });
    const result = await page.evaluate(async (baseline) => {
      const { player, pipeline, store, world, scene } = window.__pilot;
      const { renderer, sun } = pipeline;
      const gl = renderer.getContext();
      const { Vector2, Vector3, Raycaster } = await import("/node_modules/three/build/three.module.js");
      const { point } = await import("/src/pilot/areas/W1/plan.ts");
      const { at } = await import("/src/pilot/areas/W2/plan.ts");
      const { street } = await import("/src/pilot/areas/D2/plan.ts");
      store.set("sound", false);
      store.set("sound", true);
      const loopCount = window.loops;
      if (!loopCount || world.emitters.filter((e) => e.kind === "pool").length !== 2)
        throw Error("audio startup");
      const frames = [],
        shots = {};
      const detailNames = ["W1-planting", "W2-planting"];
      const membership = () => detailNames.map((name) => Number(!!scene.getObjectByName(name))).join("");
      let disposals = 0;
      if (!baseline) {
        // Force both areas out independently of walking hysteresis.
        const { findHero } = await import("/src/pilot/area.ts");
        const shared = new Set(Object.values(world.mats));
        for (const [id, mask] of [
          ["W1", "10"],
          ["W2-2709", "01"],
          ["H8", "00"],
          ["W2-2709", "01"],
          ["W1", "10"],
        ]) {
          const { x, z } = findHero(id);
          const old = detailNames.map((n) => scene.getObjectByName(n));
          let expected = 0,
            disposed = 0;
          for (const [i, root] of old.entries())
            if (root && mask[i] === "0") {
              root.traverse((o) => {
                if (!o.isMesh) return;
                const resources = shared.has(o.material) ? [o.geometry] : [o.geometry, o.material];
                for (const r of resources) {
                  expected++;
                  r.addEventListener("dispose", () => disposed++);
                }
              });
            }
          window.__pilot.goHero(findHero(id), false);
          if (membership() !== mask || expected !== disposed || world.sections.update(x, z, true))
            throw Error("detail lifecycle " + [id, mask, membership(), expected, disposed]);
          disposals += disposed;
        }
        if (disposals === 0) throw Error("no disposable resources");
      }
      const steady = [];
      const matrix = sun.shadow.matrix.clone();
      renderer.info.autoReset = false;
      function capture(id) {
        const refresh = renderer.shadowMap.needsUpdate;
        renderer.info.reset();
        const t = performance.now();
        window.stepFrame(t);
        gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
        const ms = Math.round(performance.now() - t);
        console.log(id, ms);
        if (gl.isContextLost() || !matrix.equals(sun.shadow.matrix)) throw Error("shadow refit or lost context");
        if (window.loops !== loopCount) throw Error("duplicate audio");
        const names = [];
        scene.traverse((o) => names.push(o.name));
        const detail = detailNames.map((name) => names.filter((n) => n === name).length);
        if (!baseline && (detail.some((n) => n > 1) || (id.startsWith("W") && !detail[Number(id[1]) - 1])))
          throw Error(id + " detail " + detail);
        frames.push({
          id,
          detail,
          objects: names.length,
          ...renderer.info.memory,
          refresh,
          calls: renderer.info.render.calls,
          ms,
        });
        shots[id] ??= gl.canvas.toDataURL("image/jpeg", 0.95).split(",")[1];
        // The accelerated walk batches many steps before each capture. Separate
        // the first post-transition frame from the cost at the same pose.
        if (refresh && frames.length > 8) {
          renderer.info.reset();
          const start = performance.now();
          window.stepFrame(start);
          gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
          steady.push({ id, calls: renderer.info.render.calls, ms: Math.round(performance.now() - start) });
        }
      }
      let steps = 0,
        error = 0,
        outside = 0;
      const route = [point(23, 0), point(0, 0), street(46.1), at(0), at(28)];
      const input = { move: new Vector2(0, 1), lookDX: 0, lookDY: 0, run: false, crouch: false };
      player.teleport(...route[0], 239, -15);
      const areas = ["W1", "D2", "W2", "cervantes-upper-lane"].map((id) => world.group.getObjectByName(id));
      function walk(target) {
        const [x, z] = target;
        let n = 0;
        while (Math.hypot(x - player.x, z - player.z) > 0.09) {
          if (++n > 1100) throw Error("blocked " + [player.x, player.z]);
          player.yaw = Math.atan2(x - player.x, player.z - z);
          player.update(0.04, input, 0);
          const { x: px, z: pz } = player;
          if (world.sections?.update(px, pz)) renderer.shadowMap.needsUpdate = true;
          if (!world.walkable(px, pz) || world.coverAt(px, pz) !== 0) throw Error("access/cover " + [px, pz]);
          if (++steps % 8) continue;
          const y = world.groundY(px, pz);
          const ray = new Raycaster(new Vector3(px, y + 0.23, pz), new Vector3(0, -1, 0), 0, 0.45);
          const hit = ray.intersectObjects(areas, true)[0];
          error = Math.max(error, Math.abs((hit?.point.y ?? -1) - y));
          const p = new Vector3(px, y, pz).applyMatrix4(matrix);
          if (p.toArray().some((c) => c < 0 || c > 1)) outside++;
        }
      }
      for (let i = 0; i < 3; i++) {
        for (const reverse of [false, true]) {
          const path = reverse ? route.slice().reverse() : route;
          for (let k = 0; k < 4; k++) {
            walk(path[k]);
            const [x, z] = path[k + 1];
            player.yaw = Math.atan2(x - player.x, player.z - z);
            if (k === 0) capture(reverse ? "W2" : "W1");
            if (k === (reverse ? 2 : 1)) capture(reverse ? "D2R" : "D2");
          }
          walk(path[4]);
        }
      }
      store.set("sound", false);
      if (error > 0.012 || (!baseline && outside)) throw Error("floor/shadow " + [error, outside]);
      return {
        shots,
        frames,
        steady,
        disposals,
        outside,
        error,
        steps,
        loopCount,
        emitters: world.emitters.length,
      };
    }, process.argv.includes("--baseline"));
    const { shots, ...report } = result;
    for (const [id, data] of Object.entries(shots))
      fs.writeFileSync(out + "/" + id + ".jpg", Buffer.from(data, "base64"));
    report.browser = browser.version();
    fs.writeFileSync(out + "/report.json", JSON.stringify(report, null, 2) + "\n");
    console.log(report);
    assert.deepEqual(errors, []);
    for (let i = 8; i < 12; i++) {
      const { ms, ...current } = report.frames[i];
      const { ms: previousTime, ...previous } = report.frames[i - 4];
      assert.deepEqual(current, previous);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
