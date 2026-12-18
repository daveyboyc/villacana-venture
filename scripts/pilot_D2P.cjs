// Against Vite. Trial attaches the group in memory while D2 wiring is reserved.
// PILOT_BASE=http://localhost:4731 node scripts/pilot_D2P.cjs out midday before|trial|after
const { chromium } = require("playwright");
const fs = require("node:fs");
const assert = require("node:assert/strict");
const [out, light, stage] = process.argv.slice(2);
assert(out && ["midday", "golden"].includes(light) && ["before", "trial", "after"].includes(stage));
fs.mkdirSync(out, { recursive: true });

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/chromium",
    args: ["--no-sandbox", "--use-gl=angle", "--use-angle=gl-egl", "--ignore-gpu-blocklist",
      "--enable-gpu", "--ozone-platform=headless"],
    env: { ...process.env, EGL_PLATFORM: "surfaceless", LIBGL_ALWAYS_SOFTWARE: "1", LP_NUM_THREADS: "3" },
  });
  try {
    const page = await browser.newPage({ viewport: { width: 640, height: 480 } });
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
    await page.addInitScript(() => {
      const raf = window.requestAnimationFrame.bind(window);
      window.requestAnimationFrame = cb => raf(t => {
        if (window.__pilot?.frames && cb.name === "loop") return;
        cb(t);
      });
    });
    await page.goto((process.env.PILOT_BASE || "http://localhost:4731") +
      "/pilot.html?cam=D2&hud=0&q=performance&t=" + light, { timeout: 120000 });
    await page.waitForFunction(() => window.__pilot?.frames > 0, null, { timeout: 300000 });
    console.log(await page.evaluate(async stage => {
      const { local, street } = await import("/src/pilot/areas/D2/plan.ts");
      const { Raycaster, Vector3 } = await import("/node_modules/three/build/three.module.js");
      const { world } = window.__pilot;
      const host = world.group.getObjectByName("D2");
      if (stage === "trial") {
        if (host.getObjectByName("D2P")) throw Error("Already integrated");
        const { buildParking } = await import("/src/pilot/areas/D2P/index.ts");
        host.add(buildParking(world.mats, host));
      }
      host.updateMatrixWorld(true);
      const parking = host.getObjectByName("D2P");
      if (!!parking !== (stage !== "before")) throw Error("Wrong scene for " + stage);
      if (!parking) return "Baseline";
      const asphalt = host.getObjectByName("D2-asphalt");
      const bays = [2, 5, 9, 13];
      let worst = 0;
      for (const bay of bays) {
        const mesh = parking.getObjectByName("D2P-car-" + bay);
        const pos = mesh.geometry.getAttribute("position");
        const centre = 2 + (bay + .5) * 2.48;
        const { start, count } = mesh.userData.tyres;
        const low = new Map();
        for (let i = 0; i < pos.count; i++) {
          const p = mesh.localToWorld(new Vector3().fromBufferAttribute(pos, i));
          const [s, r] = local(p.x, p.z);
          if (Math.abs(s - centre) > 1.19 || r < 2.04 || r > 6.44 || world.walkable(p.x, p.z))
            throw Error("Vehicle outside stall " + [bay, p.x, p.y, p.z, s, r]);
          if (i < start || i >= start + count) continue;
          const corner = [s < centre, r < 4.29].join();
          if (!low.has(corner) || p.y < low.get(corner).y) low.set(corner, p);
        }
        if (low.size !== 4) throw Error("Missing tyre contacts " + bay);
        for (const p of low.values()) {
          const ray = new Raycaster(p.clone().add(new Vector3(0, .08, 0)), new Vector3(0,-1,0), 0, .16);
          const hit = ray.intersectObject(asphalt, false)[0];
          if (!hit || Math.abs(hit.point.y - p.y) > .002)
            throw Error("Tyre contact " + [bay, p.x, p.y, p.z, hit?.point.y]);
          worst = Math.max(worst, Math.abs(hit.point.y - p.y));
        }
      }
      if (parking.children.filter(o => o.name.startsWith("D2P-car-")).length !== bays.length)
        throw Error("Unexpected vehicle count");
      for (let s = 0; s < 47; s += .2) for (const r of [-1.5, 0, 1.5]) {
        const [x, z] = street(s, r);
        const ray = new Raycaster(new Vector3(x, 3, z), new Vector3(0,-1,0), 0, 2.3);
        if (!world.walkable(x,z) || ray.intersectObject(parking,true).length)
          throw Error("Aisle blocked " + [x,z]);
      }
      return { bays, worst };
    }, stage));

    const poses = [
      ["south", 0, 0, 153.53, -8, 1.55],
      ["north", 46.1, 0, 333.53, -9, 1.55],
      ["beside", 11.6, .8, 19, -18, 1.45],
      ["tyre", 6, 1.4, 105, -6, .33],
      ["verge", 11.9, 1.5, 47, -3, .65],
      ["fence", 13, -.95, 211, 1, .82],
      ["fence-south", 35.5, -.95, 211, 1, .82],
      ["eva", 45, 0, 46, -13, 1.55],
    ];
    for (const [id, ...pose] of poses) {
      const { bytes, ms, calls } = await page.evaluate(async ([s,r,yaw,pitch,eye]) => {
        const { street, grade } = await import("/src/pilot/areas/D2/plan.ts");
        const p = window.__pilot, renderer = p.pipeline.renderer;
        const gl = renderer.getContext();
        p.player.teleport(...street(s,r), yaw, pitch, grade(s) + eye);
        p.camera.fov = 62;
        p.camera.updateProjectionMatrix();
        p.player.apply(p.camera,0,1);
        p.pipeline.exposure.reset();
        renderer.info.autoReset = false;
        p.pipeline.render(p.scene,p.camera,{time:1,dt:1/60});
        gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));
        const ms = [];
        const pixel = new Uint8Array(4);
        for (let sample = 0; sample < 5; sample++) {
          renderer.info.reset();
          const start = performance.now();
          p.pipeline.render(p.scene,p.camera,{time:1,dt:1/60});
          gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);
          ms.push(Math.round(performance.now() - start));
        }
        return { ms, calls: renderer.info.render.calls,
          bytes: renderer.domElement.toDataURL("image/jpeg", .92).split(",")[1] };
      }, pose);
      fs.writeFileSync(out + "/" + [stage,light,id].join("-") + ".jpg", Buffer.from(bytes,"base64"));
      console.log({stage, light, id, calls, ms, median: [...ms].sort((a,b) => a-b)[2]});
    }
    assert.deepEqual(errors, []);
  } finally { await browser.close(); }
})().then(() => {
  // Exercise the real player across both openings and back through the Eva fork.
  if (stage === "after") require("node:child_process").execFileSync(
    process.execPath, [require.resolve("./pilot_D2.cjs")], { stdio: "inherit" });
}).catch(e => { console.error(e); process.exitCode = 1; });
