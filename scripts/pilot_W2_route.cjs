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
    const base = process.env.PILOT_BASE || "http://localhost:4731";
    await p.route("**/w2-test", (r) => r.fulfill({ contentType: "text/html", body: "<!doctype html>" }));
    await p.goto(base + "/w2-test");
    const result = await p.evaluate(async () => {
      const { Scene, Vector2, Vector3, Raycaster } =
        await import("/node_modules/three/build/three.module.js");
      const { buildWorld } = await import("/src/pilot/scene/world.ts");
      const { Player } = await import("/src/pilot/camera/player.ts");
      const { PRESETS } = await import("/src/pilot/config.ts");
      const { at, locate, end, stations, axis, offset, floor } = await import("/src/pilot/areas/W2/plan.ts");
      const { LANES, RECTS, EVA, INNER, INNER_LENGTH } = await import("/src/pilot/scene/site.ts");
      const { toWorld, toLocal } = await import("/src/pilot/util/geom.ts");
      const world = await buildWorld(new Scene(), () => {}, PRESETS.performance);
      world.group.updateMatrixWorld(true);
      const area = world.group.getObjectByName("W2");
      if (!area) throw Error("Coordinator patch missing");
      const errors = [],
        trips = [];
      let triangles = 0,
        bytes = 0,
        worst = 0;
      for (const mesh of area.children) {
        triangles += mesh.geometry.index.count / 3;
        bytes += mesh.geometry.index.array.byteLength;
        for (const a of Object.values(mesh.geometry.attributes)) bytes += a.array.byteLength;
      }
      const count = () =>
        [area.children.length, world.emitters.length, world.group.children.length].join("/");
      const start = count();
      for (const c of [-0.51, 0, 0.51]) {
        for (let i = 0; i <= 240; i++) {
          const s = 0.01 + ((end - 0.02) * i) / 240;
          const [x, z] = at(s, c);
          if (!world.walkable(x, z)) errors.push(["blocked", s, c]);
          const y = world.groundY(x, z);
          const ray = new Raycaster(new Vector3(x, y + 0.35, z), new Vector3(0, -1, 0), 0, 0.5);
          const hit = ray.intersectObject(area, true)[0];
          const dy = Math.abs((hit?.point.y ?? -5) - y);
          worst = Math.max(worst, dy);
          if (dy > 0.018) errors.push(["floor", s, c, dy]);
        }
        for (let i = 1; i < stations.length; i++) {
          const [x, z] = at(stations[i - 1], c),
            [tx, tz] = at(stations[i], c);
          const vec = new Vector3(tx - x, 0, tz - z),
            len = vec.length();
          const ray = new Raycaster(new Vector3(x, 2.06, z), vec.normalize(), 0, len);
          const hit = ray.intersectObjects([world.arch.group, area], true)[0];
          if (hit) errors.push(["obstructed", c, hit.object.name, locate(hit.point.x, hit.point.z)]);
        }
      }
      // Extra checks on the replacement B0 landing and its split ramp edge.
      for (const c of [-0.45, 0, 0.45])
        for (let j = 0; j < 17; j++) {
          const [x, z] = toWorld(EVA, 2.602 + j * 0.05, c);
          const y = world.groundY(x, z);
          const ray = new Raycaster(new Vector3(x, y + 0.2, z), new Vector3(0, -1, 0), 0, 0.4);
          const hit = ray.intersectObject(area.getObjectByName("W2-clay"))[0];
          if (!hit || Math.abs(hit.point.y - y) > 0.002)
            errors.push(["gate floor", j, c, hit?.point.y, y]);
        }
      const player = new Player(world);
      function walk(targets) {
        for (const [x, z] of targets) {
          let n = 0;
          while (Math.hypot(player.x - x, player.z - z) > 0.09 && n++ < 900) {
            player.yaw = Math.atan2(x - player.x, player.z - z);
            player.update(
              0.04,
              { move: new Vector2(0, 1), lookDX: 0, lookDY: 0, run: false, crouch: false },
              0,
            );
          }
          if (n >= 900) errors.push(["walk", x, z, player.x, player.z]);
        }
      }
      // The longitudinal lane test alone misses a collision gap across Miguel.
      const inside = toWorld(INNER, INNER_LENGTH - 1.5, 0);
      player.teleport(...inside, 149, 0);
      walk([at(22.212226), inside]);
      for (let i = 0; i <= 30; i++) {
        const point = at(22.212226, -i * 0.05);
        if (!world.walkable(...point) || Math.abs(world.groundY(...point) - 0.6) > 0.001)
          errors.push(["Miguel", i, point]);
      }
      const crossingSurfaces = [
        area.getObjectByName("W2-clay"),
        world.group.getObjectByName("cervantes-upper-lane"),
      ];
      let crossingChecks = 0;
      // Compare the actual lane to the uncut registry, independently of the
      // pilot's mass suppression. Report signed gaps, not placement approval.
      const { buildings } = await (await fetch("/map/skeleton.json")).json();
      const gate = toLocal(axis, ...toWorld(EVA, 3.45, 0));
      if (Math.hypot(gate[0] - end, gate[1] - offset(end)) > 0.001)
        errors.push(["gate join", gate]);
      const gaps = {};
      for (const [id, side] of [["6265801UF1366N_part5", -1], ["6264401UF1366S_part3", 1]]) {
        const ring = buildings.find((b) => b.id === id).ring
          .map(([x, z]) => toLocal(axis, x, z));
        // The closest clearance can occur inside a face at the taper break.
        const face = ring.filter(([s, c]) => s > 16 && s < end && side * c > 0 && side * c < 2);
        for (let i = 0; i < ring.length; i++) {
          const [a, ca] = ring[i], [b, cb] = ring[(i + 1) % ring.length];
          if ((a - 29.5) * (b - 29.5) >= 0) continue;
          const c = ca + (cb - ca) * (29.5 - a) / (b - a);
          if (side * c > 0 && side * c < 2) face.push([29.5, c]);
        }
        const minimum = (shift) => Math.min(...face.map(([s, c]) => side * (c - shift(s)) - 1));
        gaps[id] = [minimum(() => 0), minimum(() => gate[1]), minimum(offset)];
        // Flag growth beyond the known NW corner conflict or a lost control.
        if (face.length < 3 || gaps[id][2] < (side < 0 ? -0.057 : 0))
          errors.push(["registry", id, gaps[id]]);
      }
      // Shoot horizontally into both lime faces above the coping.
      const lime = area.getObjectByName("W2-lime");
      for (const [s, c] of [[24.7, -1.49], [24.7, 1.04], [27.3, -1.49], [27.3, 1.04]]) {
        const [x, z] = at(s);
        const dir = new Vector3(axis.cx, 0, axis.cz).multiplyScalar(Math.sign(c));
        const hit = new Raycaster(new Vector3(x, 1.9, z), dir).intersectObject(lime)[0];
        if (!hit || Math.abs(hit.distance - Math.abs(c)) > 0.002)
          errors.push(["wall", s, c, hit?.distance]);
      }
      // Count all route surfaces together, including the drain and B0.
      // Avoid triangle boundaries and stair nosings by sampling inside spans.
      const surfaces = [...crossingSurfaces, area.getObjectByName("W2-ironBlack")];
      const samples = { edge: 0, stair: 0, ramp: 0, landing: 0 };
      function checkSurface(kind, [x, z], expected, accessible) {
        const ray = new Raycaster(new Vector3(x, expected + 0.2, z), new Vector3(0, -1, 0), 0, 0.4);
        const hits = ray.intersectObjects(surfaces);
        if (hits.length !== 1 || Math.abs(hits[0].point.y - expected) > 0.003 ||
            Math.abs(world.groundY(x, z) - expected) > 0.003 || world.walkable(x, z) !== accessible)
          errors.push([kind, x, z, expected, world.walkable(x, z), hits.map(h => [h.object.name, h.point.y])]);
        samples[kind]++;
      }
      for (const s of [24.7, 26.08, 27.3, 29.49, 29.51, 30.7, 32.1, 33.8, 34.16, end - 0.01])
        for (const c of [-0.98, -0.58, 0.58, 0.98])
          checkSurface("edge", at(s, c === 0.98 && Math.abs(s - 29.5) < 0.02 ? 0.90 : c),
            floor(s), Math.abs(c) < 0.6);
      // Beyond the clear margin, the private tread intentionally covers clay.
      for (const s of [29.49, 29.51]) {
        const [x, z] = at(s, 0.98);
        const ray = new Raycaster(new Vector3(x, 0.8, z), new Vector3(0, -1, 0), 0, 0.4);
        const hits = ray.intersectObjects(surfaces);
        if (hits.length !== 2 || Math.abs(hits[0].point.y - 0.725) > 0.001 ||
            Math.abs(hits[1].point.y - floor(s)) > 0.003 || world.walkable(x, z))
          errors.push(["private tread", s, hits.map(h => h.point.y)]);
      }
      for (const c of [0.08, 0.31, 0.54]) {
        for (const a of [0.11, 0.46, 0.56, 0.91, 1.01, 1.8, 2.59]) {
          // The west planter guard excludes the outer lower tread centres.
          const guarded = c === 0.54 && a <= 0.56;
          checkSurface("stair", toWorld(EVA, a, c), (a < 0.5 ? 1 : a < 0.95 ? 2 : 3) / 6, !guarded);
          checkSurface("ramp", toWorld(EVA, a, -c), a / 5.2, true);
        }
        for (const a of [2.61, 3.3, 3.44])
          for (const side of [-c, c])
            checkSurface("landing", toWorld(EVA, a, side), 0.5 + (a - 2.6) / 132, true);
      }
      for (const delta of [-0.74, -0.65, -0.45, 0, 0.45, 0.65, 0.74]) {
        const s = 22.212226 + delta;
        for (const reverse of [false, true]) {
          const ends = [at(s, -2.1), at(s)];
          if (reverse) ends.reverse();
          player.teleport(...ends[0], 149, 0);
          walk([ends[1]]);
        }
        // Offset samples from the common edge. Exact boundary hits can
        // legitimately belong to both triangles in a closed mesh.
        for (let i = 0; i < 105; i++) {
          const [x, z] = at(s, -2.09 + 0.02 * i);
          const ray = new Raycaster(new Vector3(x, 0.72, z), new Vector3(0, -1, 0), 0, 0.22);
          const hits = ray.intersectObjects(crossingSurfaces);
          if (
            !world.walkable(x, z) ||
            hits.length !== 1 ||
            Math.abs(hits[0].point.y - world.groundY(x, z)) > 0.003
          )
            errors.push(["crossing", delta, i, hits.map((h) => [h.object.name, h.point.y])]);
          crossingChecks++;
        }
      }
      player.teleport(...toWorld(EVA, 2.88, 0), 239, 0);
      for (let loop = 0; loop < 3; loop++)
        for (const dir of [-1, 1]) {
          const targets = dir === -1 ? [at(29.5), at(0.16)] : [at(29.5), at(end), toWorld(EVA, 2.88, 0)];
          walk(targets);
          trips.push(locate(player.x, player.z)[0]);
        }
      for (const s of [2, 12, 17, 25, 30, 33.4])
        for (const c of [-1.06, 1.06]) {
          const fork = s === 2 && c > 0;
          if (world.walkable(...at(s, c)) !== fork) errors.push(["private or fork", s, c]);
        }
      if (!world.walkable(...at(-0.1)) || world.walkable(...at(-0.1, 1.2))) errors.push(["D2"]);
      const { buildW2 } = await import("/src/pilot/areas/W2/index.ts");
      const budgets = [];
      for (const density of [0.5, 0.8, 1]) {
        const t = performance.now();
        const group = buildW2(world.mats, density);
        let faces = 0,
          storage = 0;
        for (const mesh of group.children) {
          faces += mesh.geometry.index.count / 3;
          storage += mesh.geometry.index.array.byteLength;
          for (const a of Object.values(mesh.geometry.attributes)) storage += a.array.byteLength;
          mesh.geometry.dispose();
          if (!Object.values(world.mats).includes(mesh.material)) mesh.material.dispose();
        }
        budgets.push({
          density,
          faces,
          storage,
          meshes: group.children.length,
          buildMs: Math.round(performance.now() - t),
        });
      }
      return {
        crossingChecks,
        gate, gaps, samples,
        budgets,
        errors: errors.slice(0, 10),
        trips,
        worst,
        triangles,
        bytes,
        start,
        finish: count(),
        lanes: LANES.reduce((a, l) => a + l.pts.length - 1, 0),
        rects: RECTS.length,
      };
    });
    console.log(result);
    assert.deepEqual(result.errors, []);
    assert.equal(result.start, result.finish);
    const checkSlots = (lanes, rects) =>
      assert(lanes <= 16 && rects <= 8, "pilot ground uniform capacity");
    checkSlots(result.lanes, result.rects);
    assert.throws(() => checkSlots(17, result.rects), /uniform capacity/);
    assert.throws(() => checkSlots(result.lanes, 9), /uniform capacity/);
  } finally {
    await browser.close();
  }
})();
