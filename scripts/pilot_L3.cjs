const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
    args: [
      "--use-angle=swiftshader",
      "--enable-unsafe-swiftshader",
      "--no-sandbox",
    ],
  });
  try {
    const p = await b.newPage();
    await p.goto(
      (process.env.PILOT_BASE || "http://localhost:4731") +
        "/map/skeleton.json",
    );
    const result = await p.evaluate(async () => {
      const { Scene, Vector3, Raycaster } = await import(
        "/node_modules/three/build/three.module.js"
      );
      const { buildCoast } = await import("/src/pilot/areas/P2/index.ts");
      const { passageAt } = await import("/src/south-pool-passage.ts");
      const { southViews } = await import("/src/pilot/areas/L3/views.ts");
      const w = await buildCoast(new Scene());
      const map = await (await fetch("/map/skeleton.json")).json();
      const pool = map.pools.find((p) => p.id === "south");
      const ring = pool.ring;
      const failures = [];
      const ray = new Raycaster(new Vector3(), new Vector3(0, -1, 0));
      w.group.updateMatrixWorld();
      const surfaces = [
        "south-deck",
        "south-lawn",
        "dali-ramp",
        "dali-ramp-strip",
        "dali-coastal-parking-end",
        "arcade-tiles",
        "gate-apron",
        "garden-path",
        "paseo-inland-ground",
        "south-water",
      ].map((name) => w.group.getObjectByName(name)).filter(Boolean);
      const hit = (x, z) => {
        ray.ray.origin.set(x, 10, z);
        return ray.intersectObjects(surfaces, false)[0];
      };
      let samples = 0,
        maxStep = 0,
        maxError = 0;
      for (const { x, z, id } of southViews)
        if (!w.walkable(x, z)) failures.push(id);
      // The reference regression still sees 16 cm. Test this pilot ramp directly.
      const foot = passageAt(-10.2, 0), arch = passageAt(0, 0);
      const rise = w.groundY(...arch) - w.groundY(...foot);
      if (!w.walkable(...foot) || Math.abs(rise - 0.08) > 0.001) failures.push(["rise", rise]);
      const path = [
        passageAt(-12.5, 0), // on the asphalt, so the walk crosses the ramp foot
        passageAt(23.6, 0),
        [-91.3, 199.5],
        [-91, 197],
        [-89, 196],
        [-85, 196],
        [-83, 192],
        [-83, 189],
      ];
      for (const route of [path, [...path].reverse()]) {
        let y = w.groundY(...route[0]);
        for (let i = 1; i < route.length; i++) {
          const [u, v] = route[i - 1],
            [a, b] = route[i];
          const n = Math.ceil(Math.hypot(a - u, b - v) * 10);
          for (let j = 1; j <= n; j++) {
            const x = u + ((a - u) * j) / n,
              z = v + ((b - v) * j) / n,
              h = w.groundY(x, z);
            const err = Math.abs((hit(x, z)?.point.y ?? -99) - h);
            if (!w.walkable(x, z) || Math.abs(h - y) > 0.05 || err > 0.05)
              failures.push([x, z, h, err]);
            maxStep = Math.max(maxStep, Math.abs(h - y));
            maxError = Math.max(maxError, err);
            y = h;
            samples++;
          }
        }
      }
      // The foot meets the road level right across, with paving under every step (IMG_2985-86).
      let footStep = 0;
      const paving = ["dali-ramp", "dali-ramp-strip", "dali-coastal-parking-end"];
      for (const q of [-0.4, -0.2, 0, 0.2, 0.4]) {
        let last;
        // Half-millimetre steps at the joint itself: a 7 mm slot in the floor once hid between centimetre samples.
        for (let s = -9.5; s >= -11; s -= s < -10.15 && s > -10.3 ? 0.0005 : 0.01) {
          const [x, z] = passageAt(s, q), h = w.groundY(x, z), seen = hit(x, z);
          if (last !== undefined) footStep = Math.max(footStep, Math.abs(h - last));
          if (!w.walkable(x, z) || !paving.includes(seen?.object.name) || Math.abs(seen.point.y - h) > 0.02) failures.push(["foot", s, q, seen?.object.name, h]);
          last = h;
        }
      }
      if (footStep > 0.02) failures.push(["foot step", footStep]);
      for (let i = 0; i < ring.length; i++) {
        const [x, z] = ring[i],
          [a, b] = ring[(i + 1) % ring.length];
        if (w.walkable((x + a) / 2, (z + b) / 2)) failures.push(["wet", i]);
      }
      for (const [x, z] of pool.deck)
        if (
          !w.walkable(x, z) &&
          !map.props.some(
            (o) =>
              o.kind === "life_ring" && Math.hypot(x - o.x, z - o.z) < 0.33,
          )
        )
          failures.push(["deck", x, z]);
      if (hit(...pool.centre)?.object.name !== "south-water")
        failures.push("buried water");
      return {
        samples,
        maxStep,
        maxError,
        footStep,
        edges: ring.length,
        deck: pool.deck.length,
        failures: failures.slice(0, 12),
        last: failures.at(-1),
      };
    });
    console.log(result);
    assert.deepEqual(result.failures, []);
  } finally {
    await b.close();
  }
})();
