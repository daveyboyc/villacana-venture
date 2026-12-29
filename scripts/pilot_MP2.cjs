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
        "/pilot.html?cam=" +
        (process.argv[3] === "before" ? "MP1" : "MP2") +
        "&hud=0&q=performance&t=" +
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
      ["approach", -1.45, 0, 148.56, -12],
      ["lane", 0.65, 0.09, 152, -14],
      ["right", 3.1, -0.23, 191, -16],
      ["left", 2.62, 0.52, 39, -34],
      ["gap", 6.45, -0.14, 191, -33],
      ["reverse", 12, 0.14, 329, -11],
      ["down", 8.05, 0.13, 238, -61],
      ["low", 10.32, 0.7, 298, -5, 0.69],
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
  const { at, local, fronts, beds, sections } = await import("/src/pilot/areas/MP2/plan.ts");
  const { toWorld } = await import("/src/pilot/util/geom.ts");
  const { Player } = await import("/src/pilot/camera/player.ts");
  const { world } = window.__pilot;
  world.group.updateMatrixWorld(true);
  const group = world.group.getObjectByName("MP2");
  const mesh = (k) => group.getObjectByName("MP2-" + k);
  const shell = ["stucco", "coping", "soilMound"].map(mesh);
  const ground = world.group.getObjectByName("ground");
  const architecture = world.group.getObjectByName("architecture");
  const down = (a, c, objects, y = 2) => {
    const [x, z] = at(a, c);
    return new T.Raycaster(new T.Vector3(x, y, z), new T.Vector3(0, -1, 0), 0, y + 0.01).intersectObjects(
      objects,
      false,
    );
  };
  let samples = 0,
    roots = 0,
    legs = 0;
  const errors = [];
  function test(ok, ...info) {
    if (!ok && errors.length < 16) errors.push(info);
  }
  for (const dir of [-1, 1])
    for (const side of [-0.35, 0, 0.35]) {
      const player = new Player(world);
      const start = dir === 1 ? -7.4 : 15.8;
      player.teleport(...at(start, side), 148.56 + (dir === 1 ? 0 : 180), 0);
      for (let i = 0; i < 510; i++)
        player.update(
          1 / 30,
          { move: new T.Vector2(0, 1), lookDX: 0, lookDY: 0, run: false, crouch: false },
          0,
        );
      const [a, c] = local(player.x, player.z);
      test((a - start) * dir > 23 && Math.abs(c - side) < 0.025, "travel", dir, side, a, c);
      legs++;
    }
  for (let i = 0; i <= 232; i++) {
    const a = -7.39 + i * 0.1;
    const span = sections.find((s) => a <= s.b);
    const f = (a - span.a) / (span.b - span.a);
    const l = a < 0.35 ? -0.925 : span.l + (span.r - span.l) * f,
      r = a < 0.35 ? 0.925 : span.t + (span.s - span.t) * f;
    for (const c of [l + 0.25, 0, r - 0.25]) {
      const pos = at(a, c);
      const hits = down(a, c, [ground, ...shell], 0.8);
      test(
        hits.length === 1 &&
          Math.abs(hits[0].point.y - world.groundY(...pos)) < 0.001 &&
          world.walkable(...pos),
        "surface",
        a,
        c,
        hits.length,
        world.walkable(...pos),
      );
      samples++;
    }
  }
  for (const bed of beds) {
    const p = bed.planting;
    for (let a = p.along[0]; a <= p.along[1] + 1e-6; a += p.spacing) {
      const hits = down(a, p.across, shell);
      test(
        hits.length === 1 &&
          Math.abs(hits[0].point.y - bed.height + 0.052) < 0.001 &&
          !world.walkable(...at(a, p.across)),
        "soil",
        a,
        p.across,
      );
      roots++;
    }
    for (let i = 0; i < bed.outline.length; i++) {
      const [a, c] = bed.outline[i],
        [b, d] = bed.outline[(i + 1) % bed.outline.length];
      const hits = down((a + b) / 2 - 0.02 * Math.sign(d - c), (c + d) / 2 + 0.02 * Math.sign(b - a), shell);
      test(
        hits.length === 1 && Math.abs(hits[0].point.y - bed.height) < 0.001,
        "return",
        bed.id,
        i,
        hits.length,
      );
    }
  }
  for (const a of [7.56, 7.8, 8, 8.2, 8.59]) {
    for (const c of [1.62, 1.83, 2.05]) test(!down(a, c, group.children).length, "blocked break", a, c);
    test(!world.walkable(...at(a, 2.16)), "private", a);
  }
  for (const o of fronts) {
    const f = o.frame;
    const [x, z] = toWorld(f, o.mid, -1);
    const ray = new T.Raycaster(new T.Vector3(x, o.bottom + 0.61, z), new T.Vector3(f.cx, 0, f.cz), 0, 1.1);
    const dist = (objects) => ray.intersectObjects(objects, false)[0]?.distance;
    const wall = dist(architecture.children.filter((m) => m.name === "stucco"));
    // An old window can clear the centre but project through the new
    // shutter on either side. Probe the jambs as well as the sill.
    const bars = dist([mesh("ironBlack")]),
      shutter = dist([mesh("timberDark")]);
    test(
      Math.abs(wall - 1) < 0.001 &&
        Math.abs(bars - (1 - o.projection - 0.012)) < 0.001 &&
        Math.abs(shutter - 0.927) < 0.001,
      "front",
      o.id,
      wall,
      bars,
      shutter,
    );
    for (const u of [-0.48, 0, 0.48]) {
      const [px, pz] = toWorld(f, o.mid + u, -1);
      for (const y of [0.97, 1.3, 2.04]) {
        ray.ray.origin.set(px, y, pz);
        const hit = ray.intersectObjects(architecture.children, false)[0];
        test(hit?.distance >= 0.999, "duplicate bay", o.id, u, y, hit?.object.name, hit?.distance);
      }
    }
  }
  return {
    samples,
    legs,
    roots,
    triangles: group.children.reduce((n, m) => n + m.geometry.index.count / 3, 0),
    errors,
  };
}
