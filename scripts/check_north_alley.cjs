/** The north alley gate (src/pilot/areas/NP3): things rest on something, do not run through each other, and leave the way open.
 * PILOT_BASE=http://127.0.0.1:4731 node scripts/check_north_alley.cjs
 * Builds the real meshes and walking map without a GPU. */
const assert = require("node:assert/strict");
const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE });
  try {
    const page = await browser.newPage();
    await page.route("**/ground-test", (r) => r.fulfill({ contentType: "text/html", body: "<!doctype html><body></body>" }));
    await page.goto((process.env.PILOT_BASE || "http://127.0.0.1:4731") + "/ground-test");
    const result = await page.evaluate(async () => {
      const three = "/node_modules/three/build/three.module.js";
      const [{ measureWorld }, plan, { toWorld, toLocal }, { Player }, { insideBoundary }, { MAX_GROUND_STEP }, T] = await Promise.all([
        import("/scripts/boundary_world.ts"), import("/src/pilot/areas/NP3/plan.ts"), import("/src/pilot/util/geom.ts"),
        import("/src/pilot/camera/player.ts"), import("/src/pilot/baseGround.ts"), import("/src/base-walk.ts"), import(three)]);
      const { world } = await measureWorld("elena");
      const { alley, level, walls, beds, cages, doorSteps, gate } = plan, faults = [], counts = {};
      const at = (s, c) => toWorld(alley, s, c);
      const near = (n) => +n.toFixed(2);
      const part = (name) => {
        const mesh = world.group.getObjectByName("NP3-" + name);
        mesh.updateWorldMatrix(true, false);
        return mesh;
      };

      // 1. Walk the lane both ways with the visitor's own controller. Its line is inside David's boundary.
      const line = [[-9.6, 1.35], [-8, 1.35], [-5, 1.35], [-3, 1.2], [-0.6, 1.01], [0.9, 1.01], [2, 0.7], [3.6, 0.6], [5, 0.6]].map((p) => at(...p));
      const player = new Player(world);
      for (const route of [line, line.slice().reverse()]) {
        player.teleport(...route[0], 0, 0);
        let last = world.groundY(...route[0]);
        for (const [x, z] of route.slice(1)) {
          let i = 0;
          for (; i < 200 && Math.hypot(player.x - x, player.z - z) > 0.12; i++) {
            player.yaw = Math.atan2(x - player.x, player.z - z);
            player.update(0.05, { move: { x: 0, y: 1 }, run: false, crouch: false, lookDX: 0, lookDY: 0 }, 0);
            const y = world.groundY(player.x, player.z);
            if (Math.abs(y - last) > MAX_GROUND_STEP) faults.push(["step", near(player.x), near(player.z), near(y - last)]);
            if (!insideBoundary(player.x, player.z)) faults.push(["outside the walkable boundary", near(player.x), near(player.z)]);
            last = y;
          }
          if (i === 200) { faults.push(["stuck", near(player.x), near(player.z), "before", near(x), near(z)]); break; }
        }
      }
      // Every open cell is inside the boundary, and at least 0.9 m stays free beside each obstacle.
      const ray = new T.Raycaster();
      counts.cells = 0;
      for (let s = plan.NORTH + 0.05; s < plan.APRON_END; s += 0.1) {
        let free = 0;
        for (let c = -1.4; c < 2.8; c += 0.05) {
          const p = at(s, c);
          if (plan.alleyWalk(...p) !== true || !world.walkable(...p)) continue;
          free += 0.05; counts.cells++;
          if (!insideBoundary(...p)) faults.push(["open outside the walkable boundary", near(s), near(c)]);
        }
        // A visitor is 0.44 m wide, so 0.46 m for the centre is 0.9 m of clear way.
        if (free < 0.46) faults.push(["narrow", near(s), near(free)]);
        counts.narrowest = Math.min(counts.narrowest ?? 9, near(free));
      }
      // Beds, steps, cages, piers and open leaves are closed.
      const solid = { "east pier": [0, 0.1], "west pier": [0, 2.2], "east leaf": [0.4, gate.east], "west leaf": [0.4, gate.west] };
      const inWall = (o, west, deep) => [(o[0] + o[1]) / 2, west ? walls((o[0] + o[1]) / 2)[1] - deep / 2 : walls((o[0] + o[1]) / 2)[0] + deep / 2];
      beds.forEach((b, i) => (solid["bed " + i] = inWall(b.s, b.west, b.deep)));
      cages.forEach((b, i) => (solid["window cage " + i] = inWall(b.s, b.west, b.deep)));
      solid["door steps"] = inWall(doorSteps.s, true, 2 * doorSteps.tread);
      for (const [name, p] of Object.entries(solid)) if (world.walkable(...at(...p))) faults.push(["leak", name]);

      // 2. Floor drawn where it is walked, at the walked height.
      const floors = ["gravel", "dark-margin", "stone", "lane"].map(part);
      floors.forEach((m) => { m.material.side = T.DoubleSide; });
      for (let s = plan.NORTH + 0.05; s < plan.APRON_END - 0.05; s += 0.2) for (let c = -1.2; c < 2.7; c += 0.15) {
        const [x, z] = at(s, c);
        if (plan.alleyWalk(x, z) !== true) continue;
        ray.set(new T.Vector3(x, 1.5, z), new T.Vector3(0, -1, 0));
        const hit = ray.intersectObjects(floors, false)[0];
        if (!hit || Math.abs(hit.point.y - world.groundY(x, z)) > 0.03 || hit.face.normal.y < 0.9) faults.push(["floor", near(s), near(c), hit && hit.object.name, hit && near(hit.point.y), hit && near(hit.face.normal.y), near(world.groundY(x, z))]);
      }

      // 3. Grounding. Each connected piece touches the floor or another piece, and the trunk runs from soil to crown.
      const pieces = [];
      for (const name of ["white", "iron", "clay", "trunks", "shutters", "shutter-backs"]) {
        const g = part(name).geometry, pos = g.getAttribute("position"), index = g.index.array, ids = new Map(), parent = [];
        const find = (i) => { while (parent[i] !== i) i = parent[i] = parent[parent[i]]; return i; };
        const key = (i) => [pos.getX(i), pos.getY(i), pos.getZ(i)].map((v) => Math.round(v * 500)).join();
        const id = Array.from({ length: pos.count }, (_, i) => { const k = key(i); if (!ids.has(k)) { ids.set(k, parent.length); parent.push(parent.length); } return ids.get(k); });
        for (let i = 0; i < index.length; i += 3) for (const j of [1, 2]) parent[find(id[index[i]])] = find(id[index[i + j]]);
        const boxes = new Map();
        for (let i = 0; i < pos.count; i++) {
          const root = find(id[i]), [s, c] = toLocal(alley, pos.getX(i), pos.getZ(i));
          if (!boxes.has(root)) boxes.set(root, { name, box: new T.Box3() });
          boxes.get(root).box.expandByPoint(new T.Vector3(s, pos.getY(i), c));
        }
        pieces.push(...boxes.values());
      }
      counts.pieces = pieces.length;
      const grounded = new Set(pieces.filter((p) => p.box.min.y <= level(p.box.min.x) + 0.03));
      for (let grew = true; grew;) {
        grew = false;
        for (const p of pieces) if (!grounded.has(p)) {
          const reach = p.box.clone().expandByScalar(0.012);
          if ([...grounded].some((q) => reach.intersectsBox(q.box))) { grounded.add(p); grew = true; }
        }
      }
      for (const p of pieces) if (!grounded.has(p)) faults.push(["floating", p.name, ...p.box.getCenter(new T.Vector3()).toArray().map(near)]);
      const stems = pieces.filter((p) => p.name === "trunks").map((p) => p.box), all = stems.reduce((a, b) => a.union(b), new T.Box3());
      if (all.max.y < 3) faults.push(["trunk stops short", near(all.max.y)]);
      const m = new T.Matrix4(), v = new T.Vector3();
      for (const [name, reach] of [["leaves", 0.12], ["bracts", 0.12]]) {
        const mesh = part(name);
        counts[name] = mesh.count;
        for (let i = 0; i < mesh.count; i++) {
          mesh.getMatrixAt(i, m); v.setFromMatrixPosition(m);
          const [s, c] = toLocal(alley, v.x, v.z), y = v.y;
          if (!stems.some((b) => b.distanceToPoint(new T.Vector3(s, y, c)) < reach)) { faults.push(["leaf off its branch", name, near(s), near(y), near(c)]); break; }
        }
      }

      // 4. Overlap between separately placed things, as footprints on the lane.
      const foot = (o) => { const [a, b] = walls((o.s[0] + o.s[1]) / 2); return { s: o.s, c: o.west ? [b - o.deep, b] : [a, a + o.deep] }; };
      const placed = [...beds.map((b, i) => ["bed " + i, foot(b)]), ...cages.map((b, i) => ["cage " + i, foot({ ...b, s: [b.s[0] - 0.04, b.s[1] + 0.04] })]),
        ["door steps", foot({ s: doorSteps.s, west: true, deep: 2 * doorSteps.tread })], ["gate", { s: [-gate.half, gate.half], c: [0, 2.75] }]];
      const cross = (a, b) => Math.min(a[1], b[1]) - Math.max(a[0], b[0]) > 0.005;
      const clash = (list) => list.flatMap(([n, a], i) => list.slice(i + 1).filter(([, b]) => cross(a.s, b.s) && cross(a.c, b.c)).map(([k]) => ["overlap", n, k]));
      faults.push(...clash(placed));
      const wallFrame = plan.terraceWall;
      if (cross(plan.box.a, plan.step.a)) faults.push(["overlap", "box", "step"]);
      plan.covers.forEach(([s, c, l, w], i) => {
        for (const [n, o] of [["box", plan.box], ["step", plan.step]]) for (const ds of [-1, 1]) for (const dc of [-1, 1]) {
          const [a, b] = toLocal(wallFrame, ...at(s + (ds * l) / 2, c + (dc * w) / 2));
          if (a > o.a[0] && a < o.a[1] && b > -o.out && b < 0) faults.push(["overlap", "cover " + i, n]);
        }
        plan.covers.slice(i + 1).forEach(([s2, c2, l2, w2], j) => { if (Math.abs(s - s2) < (l + l2) / 2 && Math.abs(c - c2) < (w + w2) / 2) faults.push(["overlap", "cover " + i, "cover " + (i + 1 + j)]); });
      });
      // Older plants and props must not stand inside the new masonry.
      const shapes = pieces.filter((p) => ["white", "iron"].includes(p.name));
      const strangers = new Map();
      world.group.traverse((o) => {
        if (!o.isMesh || !o.geometry || (function own(q) { return q && (q.name === "NP3-alley-gate" || own(q.parent)); })(o)) return;
        if (!/tree|palm|trunk|bark|pot|chair|table|lamp|leaves|yucca/i.test(o.name)) return;
        o.updateWorldMatrix(true, false);
        const pos = o.geometry.getAttribute("position"), w = new T.Matrix4();
        for (let k = 0; k < (o.isInstancedMesh ? o.count : 1); k++) {
          if (o.isInstancedMesh) { o.getMatrixAt(k, w); w.premultiply(o.matrixWorld); } else w.copy(o.matrixWorld);
          const step = o.isInstancedMesh ? pos.count : 1;
          for (let i = 0; i < pos.count; i += step) {
            v.fromBufferAttribute(pos, i).applyMatrix4(w);
            if (v.x < -188 || v.x > -179 || v.z < 0 || v.z > 12) continue;
            const [s, c] = toLocal(alley, v.x, v.z), q = new T.Vector3(s, v.y, c);
            if (shapes.some((p) => p.box.clone().expandByScalar(-0.03).containsPoint(q))) strangers.set(o.name, (strangers.get(o.name) || 0) + 1);
          }
        }
      });
      counts.strangers = Object.fromEntries(strangers);
      // Generated house detail: nothing older than this piece may show on the lane's walls below 3 m, or cut through what was built there.
      const old = [];
      world.group.traverse((o) => {
        if (!o.isMesh || o.isInstancedMesh || !o.geometry.index || !/^(stucco|painted|glass|timber|terra|iron|shutters|ceramic|lantern|coir|awning)/i.test(o.name)) return;
        const pos = o.geometry.getAttribute("position"), ix = o.geometry.index, ids = new Map(), parent = new Map(), boxes = new Map();
        const close = (i) => pos.getX(i) > -190 && pos.getX(i) < -179 && pos.getZ(i) > -6 && pos.getZ(i) < 10;
        const id = (i) => { const k = [pos.getX(i), pos.getY(i), pos.getZ(i)].map((n) => Math.round(n * 500)).join(); if (!ids.has(k)) { ids.set(k, i); parent.set(i, i); } return ids.get(k); };
        const root = (i) => { while (parent.get(i) !== i) i = parent.get(i); return i; };
        const kept = [];
        for (let i = 0; i < ix.count; i += 3) if (close(ix.getX(i))) { const t = [0, 1, 2].map((j) => id(ix.getX(i + j))); kept.push(t); for (const j of [1, 2]) parent.set(root(t[0]), root(t[j])); }
        for (const t of kept) for (const i of t) { const [s, c] = toLocal(alley, pos.getX(i), pos.getZ(i)), r = root(i); if (!boxes.has(r)) boxes.set(r, { name: o.name, box: new T.Box3() }); boxes.get(r).box.expandByPoint(new T.Vector3(s, pos.getY(i), c)); }
        old.push(...boxes.values());
      });
      // House walls, and the rendered garden walls the gate piers are built against (data/raised_terraces.json).
      const isWall = ({ name, box: b }) => (b.max.y - b.min.y > 3 && b.max.x - b.min.x > 1) || (name === "stucco" && b.min.y < 0 && b.max.y <= 1.01);
      const built = pieces.filter((p) => p.name !== "trunks").map((p) => p.box.clone().expandByScalar(-0.004)).filter((b) => !b.isEmpty());
      const filler = ({ name, box: b }) => /^(glass|terra|shutters|timber)/i.test(name) && b.min.y < 3 && b.max.x > plan.NORTH && b.min.x < 0 && b.max.z > -0.1 && b.min.z < 2.85;
      const judge = (list) => list.filter((p) => !isWall(p)).flatMap((p) => filler(p) ? [["generated opening", p]] : built.some((b) => b.intersectsBox(p.box)) ? [["older house detail in the new work", p]] : []);
      counts.houseDetail = old.length;
      if (old.length < 20) faults.push(["house geometry not found", old.length]);
      for (const [what, p] of judge(old)) faults.push([what, p.name, ...p.box.min.toArray().map(near), "to", ...p.box.max.toArray().map(near)]);

      // This world's renderer skips plain three.js materials without a word.
      world.group.getObjectByName("NP3-alley-gate").traverse((o) => {
        if (o.isMesh && !Object.hasOwn(o.material, "onBeforeCompile")) faults.push(["not drawn: use pilotMaterial", o.name]);
      });

      // 5. The checks can fail: a lifted piece floats, a shifted bed overlaps.
      const caught = clash([...placed, ["shifted bed", { ...foot(beds[1]), s: [-3.5, -2.7] }]]).length > 0;
      const lifted = new T.Box3(new T.Vector3(-1, 5, 1), new T.Vector3(-0.9, 5.1, 1.1)).expandByScalar(0.012);
      // The sill that showed through the west cage before review.
      const sill = { name: "terra", box: new T.Box3(new T.Vector3(-2.07, 1.39, 2.52), new T.Vector3(-1.29, 1.45, 2.76)) };
      if (judge([sill]).length !== 1 || judge([{ ...sill, name: "painted" }]).length !== 1) faults.push(["negative control: old sill"]);
      if (!caught || [...grounded].some((q) => lifted.intersectsBox(q.box))) faults.push(["negative control"]);
      return { counts, faults };
    });
    console.log(JSON.stringify(result.counts));
    for (const f of result.faults.slice(0, 40)) console.log("  ", ...f);
    assert.equal(result.faults.length, 0, `${result.faults.length} faults in the north alley`);
    console.log("North alley gate: PASS");
  } finally { await browser.close(); }
})().catch((e) => { console.error(e.message.slice(0, 800)); process.exit(1); });
