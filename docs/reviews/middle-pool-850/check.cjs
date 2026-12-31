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
    const base = process.env.PILOT_BASE || "http://127.0.0.1:4792";
    await p.route("**/mp850-test", (r) => r.fulfill({ contentType: "text/html", body: "<!doctype html>" }));
    await p.goto(base + "/mp850-test");
    const result = await p.evaluate(async () => {
      const { Scene, Vector2, Vector3, Raycaster } = await import("/node_modules/three/build/three.module.js");
      const { buildWorld } = await import("/src/pilot/scene/world.ts");
      const { Player } = await import("/src/pilot/camera/player.ts");
      const { PRESETS } = await import("/src/pilot/config.ts");
      const world = await buildWorld(new Scene(), () => {}, PRESETS.performance);
      const { extendGround } = await import("/src/pilot/baseGround.ts");
      const { groundPatch } = await import("/src/pilot/groundPatch.ts");
      await extendGround("elena", world);
      const scene = new Scene();
      // Force the alternate sheet at the same location for a stress test.
      // Only the test copy switches backing. All grades and mask queries use world.
      groundPatch(scene)({ ...world, onBase: () => true }, -137, 88.24);
      const sheet = scene.getObjectByName("base-walk-ground");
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
      // Probe the rendered seam independently of navigation. First locate
      // the painted stair side and the opposite bed cut from outside each
      // solid, then sample the full contact patch with both backing meshes.
      const { SIDE_STAIR: frame } = await import("/src/pilot/scene/site.ts");
      const { toLocal, toWorld } = await import("/src/pilot/util/geom.ts");
      const { steps: stair } = (await import("/data/middle_pool_north.json")).default;
      const half = stair.width / 2;
      const { offsetLine } = await import("/src/smooth-path.ts");
      const inner = offsetLine(front, -bed.face.thickness);
      const [first, bend, last] = [front.at(-1), inner.at(-1), bed.outline[4]].map((p) => toLocal(frame, ...p));
      const start = first[0], end = last[0];
      const lane = find("cervantes-upper-lane");
      const paint = find("painted");
      const ground = world.group.children.find(o => o.name === "ground");
      const states = [ground, sheet].map((backing) => [walls, soil, lane, backing]);
      let margins = 0, toeSamples = 0;
      const overlap = [];
      // Stone fills the margin to the first riser, including the
      // narrow strip between the step and the start of the render.
      for (let u = -0.1; u < start; u += 0.005) {
        for (let c = u < stair.risers[0] ? 0.001 : half + 0.001; c < first[1]; c += 0.005) {
          const [x, z] = toWorld(frame, u, c);
          const y = height(x, z, [stone]);
          if (!(Math.abs(y - (gateHeight(x, z) ?? 0) - 0.024) < 0.001)) errors.push({ u, c, y });
          toeSamples++;
        }
      }
      for (let i = 0; i < bed.outline.length; i++) {
        const [x, z] = bed.outline[i], [u, v] = bed.outline[(i + 1) % bed.outline.length];
        const length = Math.hypot(u - x, v - z);
        const count = Math.ceil(length / 0.02);
        for (let j = 0; j < count; j++) {
          const t = (j + 0.5) / count;
          const sx = x + t * (u - x) - 0.001 * (v - z) / length;
          const sz = z + t * (v - z) + 0.001 * (u - x) / length;
          for (const meshes of states) {
            const y = height(sx, sz, meshes);
            const surface = height(sx, sz, [walls, soil]);
            if (!(surface >= top - 0.001 && surface <= top + bed.face.coping.height + 0.001)) errors.push({ sx, sz, surface });
            // ef46a45 already has survey intrusion on the remote private side only.
            if (y > surface + 0.001) {
              if (i < 5 || meshes.at(-1) !== sheet) errors.push({ sx, sz, y });
              overlap.push([i, j, y, surface]);
            }
            margins++;
          }
        }
      }
      let seam = 0, maxGap = 0, blocked = 0;
      function edgeAt(u, c, y, sign, mesh) {
        const [x, z] = toWorld(frame, u, c);
        const probe = new Raycaster(new Vector3(x, y, z), new Vector3(sign * frame.cx, 0, sign * frame.cz));
        return c + sign * probe.intersectObject(mesh, false)[0]?.distance;
      }
      for (const u of [0.6, ...Array.from({ length: 90 }, (_, i) => start + (end - start) * (i + 0.5) / 90)]) {
        const side = edgeAt(u, 0.5, 0.12, -1, paint);
        const cut = edgeAt(u, 0.3, 0.12, 1, walls);
        maxGap = Math.max(maxGap, Math.abs(side - cut));
        if (!(Math.abs(side - half) < 0.001 && Math.abs(cut - side) < 0.001)) errors.push({ u, side, cut });
        // Interpolate the original oblique cut, including its kink at the inner edge.
        const [a, b] = u < bend[0] ? [first, bend] : [bend, last];
        const limit = a[1] + (b[1] - a[1]) * (u - a[0]) / (b[0] - a[0]);
        const samples = Array.from({ length: 26 }, (_, i) => half + (limit - half) * (i + 1) / 26);
        for (const c of [half + 0.0001, ...samples, ...(u === 0.6 ? [0.5] : [])]) {
          const p = toWorld(frame, u, c);
          if (!world.walkable(...p)) blocked++;
          for (const meshes of states) {
            const y = height(...p, meshes);
            if (!(y >= top - 0.001 && y <= top + bed.face.coping.height + 0.001)) errors.push({ u, c, y });
            seam++;
          }
        }
      }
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
        seam, maxGap, blocked, margins, toeSamples,
        rearOverlap: overlap.length,
        peak: Math.max(...overlap.map((entry) => entry[2])),
        privateSamples,
        parts: hedge?.children.length,
        errors: errors.slice(0, 5),
      };
    });
    console.log(result);
    assert.deepEqual(result.errors, []);
    assert.equal(result.blocked * 2, result.seam);
    assert.ok(result.rearOverlap <= 239 && result.peak <= 0.86766);
    assert.ok(result.roots > 0 && result.parts && result.minClear > 0.1);
  } finally {
    await browser.close();
  }
})();
