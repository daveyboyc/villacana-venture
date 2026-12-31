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
    const base = process.env.PILOT_BASE || "http://localhost:4618";
    await p.route("**/mp618-test", (r) => r.fulfill({ contentType: "text/html", body: "<!doctype html>" }));
    await p.goto(base + "/mp618-test");
    const result = await p.evaluate(async () => {
      const { Scene, Vector2, Vector3, Raycaster } = await import("/node_modules/three/build/three.module.js");
      const { buildWorld } = await import("/src/pilot/scene/world.ts");
      const { Player } = await import("/src/pilot/camera/player.ts");
      const { PRESETS } = await import("/src/pilot/config.ts");
      const { at, end } = await import("/src/pilot/areas/W2/plan.ts");
      const { EVA } = await import("/src/pilot/scene/site.ts");
      const { toWorld } = await import("/src/pilot/util/geom.ts");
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
      const errors = [],
        trips = [];
      const floor = [
        "cervantes-upper-lane",
        "Eva-stone",
        "W2-clay",
        "MP1-patio-pebble",
        "MP1-patio-walls",
        "MP1-patio-soil",
      ].map(find);
      let worst = 0,
        samples = 0,
        blocked = 0;
      for (let i = 0; i < 122; i++) {
        const s = 0.164 + 0.02 * i;
        for (const c of [-0.55, -0.3, -0.05, 0.1, 0.3, 0.48]) {
          const [x, z] = toWorld(EVA, s, c);
          const gap = Math.abs(height(x, z, floor) - world.groundY(x, z));
          if (!(gap < 0.007) || !world.walkable(x, z)) errors.push(["floor", s, c, gap]);
          worst = Math.max(worst, gap);
          samples++;
        }
        if (s < 0.65 || s > 2.3) continue;
        for (const side of [-1, 1]) {
          const where = toWorld(EVA, s, side * 0.94);
          const cap = height(...where, [walls]);
          if (side > 0 && s < 0.715) {
            if (cap !== undefined) errors.push(["west planter overlap", s, side, cap]);
          } else if (!(Math.abs(cap - (side < 0 ? 0.585 : 0.735)) < 0.001)) errors.push(["coping", s, side, cap]);
          for (const c of [0.87, 1.12, 1.38, 1.64, 1.78]) {
            if (world.walkable(...toWorld(EVA, s, c * side))) errors.push(["access", s, c * side]);
            blocked++;
          }
        }
      }
      const roots = [];
      // Each stem starts slightly below the mulch. Compare its actual transformed
      // vertices with the visible horizontal soil face, not the terrain datum.
      for (const id of ["middle-pool-sw-hedge-bed", "MP1-oleander-stems"]) {
        const mesh = id === "middle-pool-sw-hedge-bed" ? find(id).children[1] : find(id);
        const pos = mesh.geometry.attributes.position;
        mesh.geometry.computeBoundingBox();
        const minY = mesh.geometry.boundingBox;
        let count = 0,
          min = Infinity,
          max = -Infinity;
        for (let i = 0; i < pos.count; i++) {
          const v = new Vector3().fromBufferAttribute(pos, i);
          if (v.y > minY.min.y + 0.009) continue;
          mesh.localToWorld(v);
          const depth = height(v.x, v.z, [soil]) - v.y;
          if (!(depth >= 0 && depth < 0.04)) errors.push(["root", id, v.x, v.z, depth]);
          count++;
          min = Math.min(min, depth);
          max = Math.max(max, depth);
        }
        if (!count) errors.push(["no roots", id]);
        roots.push({ id, count, min, max });
      }
      for (const c of [-0.3, 0.3]) {
        const player = new Player(world);
        const start = [-133.55, 99.15];
        player.teleport(...start, 239, 0);
        const path = [
          toWorld(EVA, -0.45, c),
          toWorld(EVA, 1, c),
          toWorld(EVA, 2.7, c),
          at(end - 0.45),
          at(end - 2.95),
        ];
        let frames = 0;
        for (const goal of [...path, ...path.slice(0, -1).reverse(), start]) {
          let n = 0;
          while (Math.hypot(goal[0] - player.x, goal[1] - player.z) > 0.08 && n++ < 300) {
            player.yaw = Math.atan2(goal[0] - player.x, player.z - goal[1]);
            player.update(0.025, { move: new Vector2(0, 1), lookDX: 0, lookDY: 0, run: false, crouch: false }, 0);
            frames++;
          }
          if (n >= 300) {
            errors.push(["walk", goal, player.x, player.z]);
            break;
          }
        }
        trips.push({ c, frames, finish: [player.x, player.z] });
      }
      return { samples, worst, blocked, roots, trips, failures: errors.length, errors: errors.slice(0, 6) };
    });
    console.log(JSON.stringify(result, null, 2));
    assert.equal(result.failures, 0);
  } finally {
    await browser.close();
  }
})();
