// Run against the integrated pilot Vite server.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/chromium",
    args: ["--no-sandbox"],
  });
  try {
    const p = await browser.newPage();
    const base = process.env.PILOT_BASE || "http://localhost:4792";
    await p.route("**/mp850-test", (r) => r.fulfill({ contentType: "text/html", body: "<!doctype html>" }));
    await p.goto(base + "/mp850-test");
    const result = await p.evaluate(async () => {
      const { Scene, Vector2, Vector3, Raycaster } = await import("/node_modules/three/build/three.module.js");
      const { buildWorld } = await import("/src/pilot/scene/world.ts");
      const { Player } = await import("/src/pilot/camera/player.ts");
      const { PRESETS } = await import("/src/pilot/config.ts");
      const world = await buildWorld(new Scene(), () => {}, PRESETS.performance);
      world.group.updateMatrixWorld(true);
      const find = (name) => world.group.getObjectByName(name);
      const soil = find("MP1-patio-soil"),
        walls = find("MP1-patio-walls");
      const ray = new Raycaster(new Vector3(), new Vector3(0, -1, 0));
      function height(x, z, objects) {
        ray.ray.origin.set(x, 3, z);
        return ray.intersectObjects(objects, false)[0]?.point.y;
      }
      const bed = (await import("/data/raised_terraces.json")).default.terraces.find(
        (t) => t.id === "middle-pool-nw-hedge-bed",
      );
      const { gateHeight } = await import("/src/pilot/areas/MP1/gateGrade.ts");
      const top = gateHeight(...bed.base) + bed.rise;
      const { pointInPoly } = await import("/src/pilot/util/geom.ts");
      const errors = [];
      const stone = find("MP1-patio-stone");
      const front = bed.outline.slice(0, 4);
      let checked = 0,
        minClear = 2;
      for (let i = 0; i < 3; i++) {
        const [x, z] = front[i],
          [u, v] = front[i + 1],
          l = Math.hypot(u - x, v - z);
        const dx = (v - z) / l,
          dz = (x - u) / l;
        for (let j = 0; j < 30; j++) {
          const at = (d) => [x + ((u - x) * (j + 0.5)) / 30 + dx * d, z + ((v - z) * (j + 0.5)) / 30 + dz * d];
          const cap = height(...at(-0.06), [walls]),
            fill = height(...at(-0.5), [soil]);
          if (!(Math.abs(cap - top - bed.face.coping.height) < 0.001 && Math.abs(fill - top) < 0.001))
            errors.push({ i, j, cap, fill });
          for (let k = 0; k <= 50; k++) {
            const p = at(k * 0.02);
            if (world.walkable(...p)) {
              minClear = Math.min(minClear, k * 0.02);
              break;
            }
          }
          const [sx, sz] = at(0.005);
          if (!(Math.abs(height(sx, sz, [stone]) - gateHeight(sx, sz) - 0.024) < 0.001)) errors.push({ sx, sz });
          checked++;
        }
      }
      let privateSamples = 0;
      for (let x = -140.7; x < -138; x += 0.04)
        for (let z = 83.16; z < 88.88; z += 0.04) {
          if (!pointInPoly(x, z, bed.outline)) continue;
          privateSamples++;
          if (world.walkable(x, z)) errors.push({ x, z });
        }
      const hedge = find(bed.id);
      const sprays = hedge.children.at(-1).geometry.attributes.position;
      let roots = 0;
      for (let i = 0; i < sprays.count; i++) {
        if (sprays.getY(i) >= top) continue;
        const x = sprays.getX(i),
          z = sprays.getZ(i);
        if (!(Math.abs(height(x, z, [soil]) - top) < 0.001)) errors.push({ unsupported: [x, z] });
        roots++;
      }
      const route = [
        [-139.15, 81.9],
        [-138.05, 84.9],
        [-137.721, 85.122],
        [-137.2, 87],
        [-136.75, 89.2],
        [-136.72, 91.73],
      ];
      const player = new Player(world);
      let steps = 0;
      for (const speed of [1, 0.8]) {
        player.teleport(...route[0], 160, -10);
        for (const [x, z] of [...route.slice(1), ...route.slice(0, -1).reverse()]) {
          let count = 0;
          while (Math.hypot(x - player.x, z - player.z) > 0.08 && count++ < 240) {
            player.yaw = Math.atan2(x - player.x, player.z - z);
            player.update(
              0.025,
              { move: new Vector2(0, speed), lookDX: 0, lookDY: 0, run: false, crouch: false },
              0,
            );
            if (!world.walkable(player.x, player.z)) errors.push({ outside: [player.x, player.z] });
            steps++;
          }
          if (count >= 240) errors.push({ blocked: [x, z] });
        }
      }
      return {
        steps,
        roots,
        top,
        minClear,
        checked,
        privateSamples,
        parts: hedge?.children.length,
        errors: errors.slice(0, 5),
      };
    });
    console.log(result);
    assert.deepEqual(result.errors, []);
    assert.ok(result.roots > 0 && result.parts && result.minClear > 0.1);
  } finally {
    await browser.close();
  }
})();
