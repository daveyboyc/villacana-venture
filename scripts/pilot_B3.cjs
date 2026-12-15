// Run against PILOT_BASE. Test the actual player through P2, B3 and back without resets.
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
    args: [
      "--use-angle=swiftshader",
      "--enable-unsafe-swiftshader",
      "--no-sandbox",
    ],
  });
  try {
    const p = await browser.newPage({ viewport: { width: 360, height: 240 } });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    await p.goto(
      (process.env.PILOT_BASE || "http://localhost:4731") +
        "/pilot.html?cam=B3B&t=midday&q=performance&hud=0",
    );
    await p.waitForFunction(() => window.__pilot?.frames >= 2, null, {
      timeout: 180000,
    });
    const report = await p.evaluate(async () => {
      const { world: w, player: r } = window.__pilot;
      const { beachViews } = await import("/src/pilot/areas/B3/views.ts");
      const { Raycaster, Vector3 } = await import(
        "/node_modules/three/build/three.module.js"
      );
      const ray = new Raycaster(new Vector3(), new Vector3(0, -1, 0));
      const failures = [];
      const check = (ok, ...why) => {
        if (!ok && failures.length < 10) failures.push(why);
      };
      const obj = (name) => w.group.getObjectByName(name);
      const floor = ["aisle-header", "paseo-stamped-walk", "barraka-beach-sand"]
        .map(obj)
        .concat(
          w.group.getObjectsByProperty("name", "aisle-support"),
          w.group.getObjectsByProperty("name", "barraka-apron"),
          obj("barraka-boardwalk").children.filter((o) => o.isMesh),
        );
      const points = [
        [28.87, 96.28],
        [31, 101],
        [36, 107],
        [43, 115],
        [45, 117.25],
      ];
      const walk = ([x, z]) => {
        for (let i = 0; i < 250; i++) {
          if (Math.hypot(x - r.x, z - r.z) < 0.09) return;
          r.yaw = Math.atan2(x - r.x, r.z - z);
          r.update(
            0.05,
            {
              move: { x: 0, y: 1 },
              lookDX: 0,
              lookDY: 0,
              run: false,
              crouch: false,
            },
            0,
          );
        }
        check(false, "stuck", x, z, r.x, r.z);
      };
      check(Math.hypot(r.x - 45, r.z - 117.25) < 0.01, "direct beach start");
      for (const path of [points.slice().reverse(), points])
        for (const pt of path) walk(pt);
      for (const { id, x, z, yaw } of beachViews) {
        check(w.walkable(x, z), "start", id);
        r.teleport(x, z, yaw, 0);
        for (let i = 0; i < 15; i++)
          r.update(
            0.05,
            {
              move: { x: 0, y: 1 },
              lookDX: 0,
              lookDY: 0,
              run: false,
              crouch: false,
            },
            0,
          );
        check(Math.hypot(r.x - x, r.z - z) > 0.75, "forward", id, r.x, r.z);
      }
      // Scan every 2 mm across the bend. A coarse stride can jump over
      // a triangular gap between the differently oriented plank runs.
      for (let i = -7; i <= 7; i++) {
        let prev;
        for (let j = -25; j <= 25; j++) {
          const x = 36 + (-0.1 * i * 6 + 0.002 * j * 5) / Math.sqrt(61),
            z = 107 + (0.1 * i * 5 + 0.002 * j * 6) / Math.sqrt(61),
            y = w.groundY(x, z);
          check(w.surfaceAt(x, z) === "deck" && w.walkable(x, z), "bend", x, z);
          if (prev !== undefined) check(Math.abs(y - prev) < 0.03, "bend step", x, z);
          prev = y;
        }
      }
      let maxStep = 0,
        samples = 0;
      const sounds = new Set();
      for (let j = 1; j < points.length; j++) {
        const [x, z] = points[j - 1],
          [u, v] = points[j],
          len = Math.hypot(u - x, v - z),
          n = Math.ceil(len / 0.065);
        for (const d of [-0.48, 0, 0.48]) {
          let prev;
          for (let i = 0; i <= n; i++) {
            const a = x + ((u - x) * i) / n - (d * (v - z)) / len,
              b = z + ((v - z) * i) / n + (d * (u - x)) / len;
            const y = w.groundY(a, b),
              sound = w.surfaceAt(a, b);
            samples++;
            sounds.add(sound);
            check(w.walkable(a, b), "blocked", a, b);
            if (prev !== undefined) {
              maxStep = Math.max(maxStep, Math.abs(y - prev));
              check(Math.abs(y - prev) < 0.06, "step", a, b, y, prev);
            }
            prev = y;
            if (i % 7 === 0) {
              ray.ray.origin.set(a, 10, b);
              const hit = ray.intersectObjects(floor, false)[0];
              check(
                hit && Math.abs(y - hit.point.y) < 0.001,
                "floor",
                a,
                b,
                y,
                hit?.point.y,
              );
            }
            if (j === 1 && i < n - 5)
              check(sound === "tile", "apron", a, b, sound);
            // Exact outside edges can hit either triangle after float conversion.
            if ((j === 2 || j === 3) && i < n)
              check(sound === "deck" || i === 0, "missing board", a, b, sound);
          }
        }
      }
      check(
        !w.walkable(36, 102) && !w.walkable(39, 105.7) && !w.walkable(30, 109),
        "solid boundaries",
      );
      check(
        w.group.getObjectsByProperty("name", "barraka-ne-window").length === 9,
        "IMG_2618",
      );
      return {
        failures,
        sounds: [...sounds],
        maxStep,
        samples,
        levels: points.map((pt) => w.groundY(...pt)),
      };
    });
    console.log(report);
    assert.deepEqual(errors, []);
    assert.deepEqual(report.failures, []);
    assert.deepEqual(report.sounds, ["tile", "deck", "pebble"]);
    assert(report.maxStep < 0.076);
  } finally {
    await browser.close();
  }
})();
