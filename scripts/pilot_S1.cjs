const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/chromium",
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
    const p = await b.newPage({ viewport: { width: 720, height: 540 } });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 350));
    });
    await p.addInitScript(() => {
      const raf = requestAnimationFrame.bind(window);
      window.requestAnimationFrame = (fn) => (window.__pilot?.frames && fn.name === "loop" ? 0 : raf(fn));
    });
    await p.goto(
      (process.env.PILOT_BASE || "http://localhost:4731") +
        "/pilot.html?cam=MP2R&hud=0&q=performance&t=" +
        (process.env.LIGHT || "midday"),
    );
    await p.waitForFunction(() => window.__pilot?.frames > 0, null, {
      timeout: 180000,
    });
    const gate = require("../data/middle_pool_south_gate.json");
    const [dx, dz] = gate.forward;
    const fs = require("node:fs");
    fs.mkdirSync(process.argv[2], { recursive: true });
    for (const [name, a, c, yaw, pitch, eye = 1.62] of [
      ["approach", 14, 0.4, 148.56, -14],
      ["reverse", 29, 0.4, 329, -11],
      ["mouths", 20, 0.4, 329, -15],
      ["down", 17, 0.4, 330, -58],
      ["low", 15.1, 0.4, 151, -10, 0.55],
    ]) {
      const pose = [gate.center[0] + a * dx - c * dz, gate.center[1] + a * dz + c * dx, yaw, pitch, eye];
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
        scene.children.find((o) => o.renderOrder === -1000).position.copy(camera.position);
        pipeline.exposure.reset();
        pipeline.render(scene, camera, { time: 5, dt: 1 / 60 });
        return pipeline.renderer.domElement.toDataURL("image/jpeg", 0.94).split(",")[1];
      });
      require("fs").writeFileSync(process.argv[2] + "/" + name + ".jpg", Buffer.from(jpeg, "base64"));
    }
    if (process.argv[3] !== "before") {
      const result = await p.evaluate(check);
      console.log(result);
      require("node:assert/strict").deepEqual(result.errors, []);
    }
    if (errors.length) throw Error(errors.join("\n"));
  } finally {
    await b.close();
  }
})();

async function check() {
  const T = await import("/node_modules/three/build/three.module.js");
  const { at, local } = await import("/src/pilot/areas/MP2/plan.ts");

  const { Player } = await import("/src/pilot/camera/player.ts");
  const { world } = window.__pilot;
  world.group.updateMatrixWorld(true);
  const ground = world.group.getObjectByName("ground");
  const architecture = world.group.getObjectByName("architecture");
  const down = (a, c, objects, y = 2) => {
    const [x, z] = at(a, c);
    return new T.Raycaster(new T.Vector3(x, y, z), new T.Vector3(0, -1, 0), 0, y + 0.01).intersectObjects(
      objects,
      false,
    );
  };
  const errors = [];
  let samples = 0;
  // Test both edges and the centre against the rendered world every 10 cm.
  for (let i = 0; i <= 134; i++) {
    const a = 16 + i / 10;
    for (const c of [-0.2, 0.45, 1.24]) {
      const pos = at(a, c);
      const hits = down(a, c, [ground, ...architecture.children], 1.6);
      if (hits.length !== 1 || Math.abs(hits[0].point.y) > 0.001 || !world.walkable(...pos)
        || world.groundY(...pos) !== 0 || world.surfaceAt(...pos) !== "tile")
        errors.push([a, c, hits.map(h => h.object.name), world.walkable(...pos)]);
      samples++;
    }
    for (const c of [-0.65, 1.51]) if (world.walkable(...at(a, c))) errors.push(["side", a, c]);
  }
  for (const dir of [-1, 1]) for (const c of [-0.15, 0, 0.35]) {
    const player = new Player(world);
    player.teleport(...at(dir === 1 ? -7.4 : 29.4, c), dir === 1 ? 148.56 : 328.56, 0);
    for (let i = 0; i < 820; i++)
      player.update(1 / 30, { move: new T.Vector2(0, 1), lookDX: 0, lookDY: 0, run: false, crouch: false }, 0);
    const [end, offset] = local(player.x, player.z);
    if ((dir === 1 ? end < 29.4 || end > 29.48 : end > -7.3) || Math.abs(offset - c) > 0.04)
      errors.push(["travel", dir, c, end, offset]);
  }
  if (world.walkable(...at(29.75, 0.4))) errors.push("crossing");
  return { samples, errors: errors.slice(0, 12) };
}
