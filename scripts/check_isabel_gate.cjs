/** Calle Isabel's gate at the north pool (src/pilot/areas/NP4): things rest on something, do not run through each other, and leave the way open.
 * PILOT_BASE=http://127.0.0.1:4731 node scripts/check_isabel_gate.cjs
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
      const [{ measureWorld }, plan, { toWorld, toLocal }, { Player }, { insideBoundary }, { MAX_GROUND_STEP }, T] = await Promise.all([
        import("/scripts/boundary_world.ts"), import("/src/pilot/areas/NP4/plan.ts"), import("/src/pilot/util/geom.ts"),
        import("/src/pilot/camera/player.ts"), import("/src/pilot/baseGround.ts"), import("/src/base-walk.ts"), import("/node_modules/three/build/three.module.js")]);
      const { world } = await measureWorld("elena");
      const { gate, wall, opening, bed, steps, patioY, low, LANE } = plan, faults = [], counts = {};
      const G = (s, c) => toWorld(gate, s, c), W = (s, c) => toWorld(wall, s, c), near = (n) => +n.toFixed(2);
      const group = world.group.getObjectByName("NP4-isabel-gate");
      const part = (name) => { const mesh = world.group.getObjectByName("NP4-" + name); mesh.updateWorldMatrix(true, false); return mesh; };

      // 1. Walk from the pool path through the gate into the lane and back, then round by the lawn, with the visitor's controller.
      const mid = opening.width / 2;
      const line = [[-171, 11.6], [-166.5, 10.8], G(mid, 1.6), G(mid, 0), G(mid, -2), G(1, -5), G(0.9, -9.4), G(0.8, -20), G(0.8, -28)];
      const side = [[-171, 11.6], [-166.5, 11], [-165, 14], [-165, 16.3]];
      const player = new Player(world);
      for (const route of [line, line.slice().reverse(), side]) {
        player.teleport(...route[0], 0, 0);
        let last = world.groundY(...route[0]);
        for (const [x, z] of route.slice(1)) {
          let i = 0;
          for (; i < 300 && Math.hypot(player.x - x, player.z - z) > 0.12; i++) {
            player.yaw = Math.atan2(x - player.x, player.z - z);
            player.update(0.05, { move: { x: 0, y: 1 }, run: false, crouch: false, lookDX: 0, lookDY: 0 }, 0);
            const y = world.groundY(player.x, player.z);
            if (Math.abs(y - last) > MAX_GROUND_STEP) faults.push(["step", near(player.x), near(player.z), near(y - last)]);
            if (!insideBoundary(player.x, player.z)) faults.push(["outside the walkable boundary", near(player.x), near(player.z)]);
            if (world.onBase(player.x, player.z)) faults.push(["on the aerial sheet", near(player.x), near(player.z)]);
            last = y;
          }
          if (i === 300) { faults.push(["stuck", near(player.x), near(player.z), "before", near(x), near(z)]); break; }
        }
      }
      // Clear width through the gate. A visitor's centre keeps `radius` from each side, measured on a plain wall.
      const free = (c) => { let n = 0; for (let s = -0.3; s < 2.2; s += 0.02) if (world.walkable(...G(s, c))) n += 0.02; return n; };
      let radius = 0;
      while (radius < 1 && !world.walkable(...G(-0.0 + radius, -2.2))) radius += 0.01;
      counts.radius = near(radius);
      counts.narrowest = near(Math.min(...[0.1, 0, -0.1, -0.3, -0.5, -0.7, -1.5].map(free)) + 2 * radius);
      if (counts.narrowest < 0.9) faults.push(["narrow", counts.narrowest]);
      // The garden is one floor at one level, and every open cell in it is inside the boundary.
      counts.cells = 0;
      for (let x = -178; x < -151; x += 0.25) for (let z = -1; z < 29.5; z += 0.25) {
        if (!plan.gardenFloor(x, z) || !world.walkable(x, z)) continue;
        counts.cells++;
        if (!insideBoundary(x, z)) faults.push(["open outside the walkable boundary", x, z]);
        if (world.onBase(x, z)) faults.push(["on the aerial sheet", x, z]);
        if (Math.abs(world.groundY(x, z)) > 0.02 && z < 21) faults.push(["floor height", x, z, near(world.groundY(x, z))]);
      }
      // The north row's raised patios and the court behind the side door are private: closed on purpose, all of them.
      const { pointInPoly } = await import("/src/pilot/util/geom.ts");
      let shut = 0;
      for (let x = -182; x < -152; x += 0.2) for (let z = -2; z < 10.4; z += 0.2) if (plan.closed.some((r) => pointInPoly(x, z, r))) {
        shut++;
        if (world.walkable(x, z)) faults.push(["private ground is open", near(x), near(z)]);
      }
      counts.privateSquareMetres = Math.round(shut * 0.04);
      if (counts.privateSquareMetres < 100) faults.push(["private ground not found", shut]);
      // Everything else stays joined up. No open ground may be sealed off behind the new work, and the lane still leads
      // out both ways along the cross passage.
      const st = 0.2, key = (i, j) => i + "," + j, seen = new Set([key(-833, 57)]), queue = [[-833, 57]];
      while (queue.length) {
        const [i, j] = queue.pop();
        for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const [x, z] = [(i + a) * st, (j + b) * st], k = key(i + a, j + b);
          if (x < -215 || x > -120 || z < -40 || z > 50 || seen.has(k) || !world.walkable(x, z) || !world.canStep(i * st, j * st, x, z)) continue;
          seen.add(k); queue.push([i + a, j + b]);
        }
      }
      const reached = (x, z) => seen.has(key(Math.round(x / st), Math.round(z / st)));
      counts.sealed = 0; // South of z 16, 0.6 m2 of slivers under the east house's porch are older than this work.
      for (let i = -910; i < -660; i++) for (let j = -60; j < 80; j++) if (!seen.has(key(i, j)) && world.walkable(i * st, j * st)) { if (!counts.sealed++) faults.push(["sealed-off ground", near(i * st), near(j * st)]); }
      for (const [name, p] of Object.entries({ "passage, north": G(-6, -29), "passage, south": G(7, -29) })) if (!reached(...p)) faults.push(["cut off", name, ...p.map(near)]);
      // Walls, leaves, bed, steps and the private patio are closed.
      const solid = { "left pier": G(-0.1, 0), "right pier": G(opening.width + 0.1, 0), "left leaf": G(0.04, -0.35), "right leaf": G(opening.width - 0.04, -0.35),
        "lane wall": G(-0.1, -1.6), "low wall": G(2.1, 0), bed: W(3.3, 0.2), steps: W(3.8, 0.8), patio: W(2.4, 1.2), door: W(1.8, 0.1), "garden wall": W(2.9, -0.1) };
      for (const [name, p] of Object.entries(solid)) if (world.walkable(...p)) faults.push(["leak", name]);

      // 2. Paving drawn where it is walked, at the walked height.
      const ray = new T.Raycaster(), floors = ["stone", "margin"].map(part);
      floors.forEach((m) => { m.material.side = T.DoubleSide; });
      for (let s = -0.6; s < 2; s += 0.2) for (let c = -31; c < 1.6; c += 0.2) {
        const [x, z] = G(s, c);
        if (!world.walkable(x, z) || (c > 0 && s > 1.4)) continue; // the older path stone takes over beside the east house
        ray.set(new T.Vector3(x, 1.5, z), new T.Vector3(0, -1, 0));
        const hit = ray.intersectObjects(floors, false)[0];
        if (!hit || Math.abs(hit.point.y - world.groundY(x, z)) > 0.03 || hit.face.normal.y < 0.9) faults.push(["floor", near(s), near(c), hit && near(hit.point.y)]);
      }

      // What the gate shows: finished floor, walls or planting. Never the bare outer ground or the aerial sheet.
      const drawn = [], bare = /^ground$/, both = new T.MeshBasicMaterial({ side: T.DoubleSide });
      /** Only the triangles about the gate and lane, in blocks of a few metres: the resort's meshes are too big to cast at. */
      const nearby = (o) => {
        o.updateWorldMatrix(true, false);
        const pos = o.geometry.getAttribute("position"), ix = o.geometry.index, blocks = new Map(), p = [0, 1, 2].map(() => new T.Vector3());
        for (let i = 0; i < ix.count; i += 3) {
          p.forEach((q, j) => q.fromBufferAttribute(pos, ix.getX(i + j)).applyMatrix4(o.matrixWorld));
          const [x0, x1, z0, z1] = [Math.min(...p.map((q) => q.x)), Math.max(...p.map((q) => q.x)), Math.min(...p.map((q) => q.z)), Math.max(...p.map((q) => q.z))];
          if (x1 < -172 || x0 > -125 || z1 < -25 || z0 > 14) continue;
          const k = x1 - x0 > 8 || z1 - z0 > 8 ? "wide" : Math.floor(x0 / 3) + "," + Math.floor(z0 / 3);
          if (!blocks.has(k)) blocks.set(k, []);
          for (const q of p) blocks.get(k).push(q.x, q.y, q.z);
        }
        return [...blocks.values()].map((list) => { const m = new T.Mesh(new T.BufferGeometry().setAttribute("position", new T.Float32BufferAttribute(list, 3)), both); m.name = o.name; return m; });
      };
      world.group.traverse((o) => { if (o.isMesh && !o.isInstancedMesh && o.geometry.index) drawn.push(...nearby(o)); });
      const sight = (eye, floor = plan.gardenFloor) => {
        let bad = 0, n = 0;
        for (let s = 0.08; s < opening.width; s += 0.12) for (let y = 0.1; y < 2; y += 0.12) {
          const [x, z] = G(s, 0), from = new T.Vector3(eye[0], eye[1], eye[2]), d = new T.Vector3(x, y, z).sub(from).normalize();
          ray.set(from, d);
          const hit = ray.intersectObjects(drawn, false)[0];
          n++;
          if (!hit) { if (d.y < 0) bad++; continue; }
          if (bare.test(hit.object.name)) { bad++; continue; }
          for (let t = 0.5; t < hit.distance - 0.1; t += 0.2) {
            const q = from.clone().addScaledVector(d, t);
            if (!floor(q.x, q.z) && world.onBase(q.x, q.z) && q.y < world.groundY(q.x, q.z)) { bad++; break; }
          }
        }
        return [bad, n];
      };
      const eyes = { NP10: [-166.2, 1.62, 12.4], "2 m in front": [...G(mid, 2)].toSpliced(1, 0, 1.62), "left of the gate": [...G(0.2, 1.3)].toSpliced(1, 0, 1.62), "right of the gate": [...G(1.4, 1.3)].toSpliced(1, 0, 1.62) };
      counts.sightlines = 0;
      for (const [name, eye] of Object.entries(eyes)) { const [bad, n] = sight(eye); counts.sightlines += n; if (bad) faults.push(["unfinished ground seen through the gate from", name, bad, "of", n]); }

      // The corner house: brown shutters where IMG_2205 has them, and nothing generated on either face.
      const { northFront } = await import("/src/pilot/areas/NP2/plan.ts");
      counts.openings = 0;
      for (const [a, b] of [[[-166.83, -0.9], [-164.15, 3.54]], [[-164.15, 3.54], [-156.41, -1.14]]]) {
        const side = northFront(a, b), l = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], out = [-d[1], d[0]];
        if (!side?.front) { faults.push(["corner house front missing"]); continue; }
        const shot = (u, y) => { ray.set(new T.Vector3(a[0] + d[0] * u + out[0] * 2, y, a[1] + d[1] * u + out[1] * 2), new T.Vector3(-out[0], 0, -out[1])); return ray.intersectObjects(drawn, false)[0]; };
        for (const o of side.front.openings) { const hit = shot(o.u + 0.1, o.top - 0.6); if (hit && /^timber/.test(hit.object.name)) counts.openings++; else faults.push(["no shutter", side.front.id, o.u, hit?.object.name]); }
        for (let u = 0.45; u < l; u += 0.12) for (let y = 2.8; y < 5.8; y += 0.12) {
          const hit = shot(u, y), inside = side.front.openings.some((o) => Math.abs(u - o.u) < o.width / 2 + 0.2 && y > o.y - 0.15 && y < o.top + 0.1);
          if (!inside && hit && !/^(stucco|painted|NP4)/.test(hit.object.name)) { faults.push(["generated detail on the corner house", hit.object.name, near(u), near(y)]); y = 9; }
        }
      }

      // 3. Grounding. Each connected piece touches the ground or another grounded piece, and the creeper runs from soil to wall top.
      const pieces = [];
      for (const name of ["white", "iron", "clay", "door", "trunks"]) {
        const g = part(name).geometry, pos = g.getAttribute("position"), index = g.index.array, ids = new Map(), parent = [];
        const find = (i) => { while (parent[i] !== i) i = parent[i] = parent[parent[i]]; return i; };
        const key = (i) => [pos.getX(i), pos.getY(i), pos.getZ(i)].map((v) => Math.round(v * 500)).join();
        const id = Array.from({ length: pos.count }, (_, i) => { const k = key(i); if (!ids.has(k)) { ids.set(k, parent.length); parent.push(parent.length); } return ids.get(k); });
        for (let i = 0; i < index.length; i += 3) for (const j of [1, 2]) parent[find(id[index[i]])] = find(id[index[i + j]]);
        const boxes = new Map();
        for (let i = 0; i < pos.count; i++) {
          const root = find(id[i]), [s, c] = toLocal(name === "trunks" || name === "door" ? wall : gate, pos.getX(i), pos.getZ(i));
          if (!boxes.has(root)) boxes.set(root, { name, box: new T.Box3(), world: new T.Box3() });
          const b = boxes.get(root);
          b.box.expandByPoint(new T.Vector3(s, pos.getY(i), c));
          b.world.expandByPoint(new T.Vector3(pos.getX(i), pos.getY(i), pos.getZ(i)));
        }
        pieces.push(...boxes.values());
      }
      counts.pieces = pieces.length;
      const grounded = new Set(pieces.filter((p) => p.box.min.y <= 0.03));
      const soil = part("soil"), dirt = soil.geometry.getAttribute("position").getY(0);
      for (const p of pieces) if (p.name === "trunks" && p.box.min.y < dirt && p.box.min.x > bed.s[0] && p.box.max.x < bed.s[1] && p.box.min.z > 0 && p.box.max.z < bed.deep) grounded.add(p);
      counts.roots = [...grounded].filter((p) => p.name === "trunks").length;
      if (counts.roots < 2) faults.push(["creeper has no root in the bed", counts.roots]);
      const touches = (a, b) => a.clone().expandByScalar(0.012).intersectsBox(b);
      for (let queue = [...grounded]; queue.length;) {
        const q = queue.pop();
        // Two pieces in one frame compare there, where their boxes are tight. A stem only counts on another stem.
        for (const p of pieces) if (!grounded.has(p) && (p.name !== "trunks" || q.name === "trunks")) {
          const same = (p.name === "trunks" || p.name === "door") === (q.name === "trunks" || q.name === "door");
          if (same ? touches(p.box, q.box) : touches(p.world, q.world)) { grounded.add(p); queue.push(p); }
        }
      }
      for (const p of pieces) if (!grounded.has(p)) faults.push(["floating", p.name, ...p.world.getCenter(new T.Vector3()).toArray().map(near)]);
      const stems = pieces.filter((p) => p.name === "trunks").map((p) => p.box);
      if (Math.max(...stems.map((b) => b.max.y)) < plan.wallTop + 0.3) faults.push(["creeper stops short of the wall top"]);
      const leaves = part("leaves"), m = new T.Matrix4(), v = new T.Vector3();
      counts.leaves = leaves.count;
      for (let i = 0; i < leaves.count; i += 7) {
        leaves.getMatrixAt(i, m); v.setFromMatrixPosition(m);
        const [s, c] = toLocal(wall, v.x, v.z), q = new T.Vector3(s, v.y, c);
        if (!stems.some((b) => b.distanceToPoint(q) < 0.12)) { faults.push(["leaf off its branch", near(s), near(v.y), near(c)]); break; }
      }

      // 4. Overlap between separately placed things, as plan rings; and older props inside the new masonry.
      const box = (f, s, c) => [[s[0], c[0]], [s[1], c[0]], [s[1], c[1]], [s[0], c[1]]].map((p) => toWorld(f, ...p));
      const W0 = opening.width, D = opening.deep;
      const placed = { bed: box(wall, bed.s, [0, bed.deep]), steps: box(wall, steps.s, [steps.c[0] + 0.01, steps.c[1]]), "left pier": box(gate, [-0.2, 0], D), "right pier": box(gate, [W0, W0 + 0.2], D),
        "left leaf": box(gate, [0.02, 0.06], [-opening.leaf, -0.02]), "right leaf": box(gate, [W0 - 0.06, W0 - 0.02], [-opening.leaf, -0.02]),
        "low wall": box(gate, [W0 + 0.2, low.to], [-0.08, 0.08]), hedge: (() => { const { from: a, to: b, depth } = plan.hedge, l = Math.hypot(b[0] - a[0], b[1] - a[1]), x = ((b[1] - a[1]) / l) * depth / 2, z = (-(b[0] - a[0]) / l) * depth / 2; return [[a[0] + x, a[1] + z], [b[0] + x, b[1] + z], [b[0] - x, b[1] - z], [a[0] - x, a[1] - z]]; })(),
        cover: Array.from({ length: 12 }, (_, i) => [plan.cover.at[0] + plan.cover.r * Math.cos(i * Math.PI / 6), plan.cover.at[1] + plan.cover.r * Math.sin(i * Math.PI / 6)]) };
      const apart = (a, b) => [a, b].some((r) => r.some((p, i) => { const q = r[(i + 1) % r.length], n = [p[1] - q[1], q[0] - p[0]], l = Math.hypot(...n), d = (o) => o.map((e) => (e[0] * n[0] + e[1] * n[1]) / l); const x = d(a), y = d(b); return Math.max(...x) < Math.min(...y) + 0.005 || Math.max(...y) < Math.min(...x) + 0.005; }));
      const clash = (list) => list.flatMap(([n, a], i) => list.slice(i + 1).filter(([, b]) => !apart(a, b)).map(([k]) => ["overlap", n, k]));
      faults.push(...clash(Object.entries(placed)));
      const shapes = pieces.filter((p) => ["white", "iron"].includes(p.name)), strangers = {};
      const own = (o) => o && (o === group || own(o.parent)), w = new T.Matrix4();
      world.group.traverse((o) => {
        if (!o.isMesh || !o.geometry || own(o) || !/tree|palm|trunk|pot|chair|table|lounger|lamp|yucca|NP2|awning/i.test(o.name)) return;
        o.updateWorldMatrix(true, false);
        const pos = o.geometry.getAttribute("position");
        for (let k = 0; k < (o.isInstancedMesh ? o.count : 1); k++) {
          if (o.isInstancedMesh) { o.getMatrixAt(k, w); w.premultiply(o.matrixWorld); } else w.copy(o.matrixWorld);
          for (let i = 0; i < pos.count; i += o.isInstancedMesh ? pos.count : 1) {
            v.fromBufferAttribute(pos, i).applyMatrix4(w);
            if (v.x < -166 || v.x > -151 || v.z < -2 || v.z > 11) continue;
            const [s, c] = toLocal(gate, v.x, v.z), q = new T.Vector3(s, v.y, c);
            if (shapes.some((p) => p.box.max.x - p.box.min.x < 3 && p.box.clone().expandByScalar(-0.03).containsPoint(q))) strangers[o.name] = (strangers[o.name] || 0) + 1;
          }
        }
      });
      for (const [name, n] of Object.entries(strangers)) faults.push(["runs through the masonry", name, n]);

      // Generated house detail (sills, frames, shutters, pipes) must not cut through what was built here.
      const old = [];
      world.group.traverse((o) => {
        if (!o.isMesh || o.isInstancedMesh || own(o) || !o.geometry.index || !/^(stucco|painted|glass|timber|terra|iron|shutters|ceramic|lantern|coir|awning)/i.test(o.name)) return;
        const pos = o.geometry.getAttribute("position"), ix = o.geometry.index, ids = new Map(), parent = new Map(), boxes = new Map();
        const close = (i) => pos.getX(i) > -167 && pos.getX(i) < -156 && pos.getZ(i) > 1 && pos.getZ(i) < 13;
        const id = (i) => { const k = [pos.getX(i), pos.getY(i), pos.getZ(i)].map((n) => Math.round(n * 500)).join(); if (!ids.has(k)) { ids.set(k, i); parent.set(i, i); } return ids.get(k); };
        const root = (i) => { while (parent.get(i) !== i) i = parent.get(i); return i; };
        const kept = [];
        for (let i = 0; i < ix.count; i += 3) if (close(ix.getX(i))) { const t = [0, 1, 2].map((j) => id(ix.getX(i + j))); kept.push(t); for (const j of [1, 2]) parent.set(root(t[0]), root(t[j])); }
        for (const t of kept) for (const i of t) { const p = new T.Vector3(pos.getX(i), pos.getY(i), pos.getZ(i)), r = root(i); if (!boxes.has(r)) boxes.set(r, { name: o.name, points: [] }); boxes.get(r).points.push(p); }
        old.push(...boxes.values());
      });
      // Compared in each frame of the new work, where its boxes are tight. House walls and the plinth it joins are meant to touch.
      const inFrame = (points, f) => new T.Box3().setFromPoints(points.map((p) => { const [s, c] = toLocal(f, p.x, p.z); return new T.Vector3(s, p.y, c); }));
      const built = [gate, wall].map((f) => [f, pieces.filter((p) => (f === wall) === (p.name === "door" || p.name === "trunks")).filter((p) => p.name !== "trunks").map((p) => p.box.clone().expandByScalar(-0.01)).filter((b) => !b.isEmpty() && b.max.x - b.min.x < 3)]);
      const cuts = (list) => list.filter(({ name, points }) => { const b = inFrame(points, gate); return b.max.y - b.min.y < 3 && !(/^(stucco|painted)/.test(name) && b.max.y < 0.45); })
        .filter(({ points }) => built.some(([f, list]) => { const b = inFrame(points, f); return list.some((q) => q.intersectsBox(b)); }));
      counts.houseDetail = old.length;
      if (old.length < 20) faults.push(["house geometry not found", old.length]);
      for (const { name, points } of cuts(old)) { const b = new T.Box3().setFromPoints(points); faults.push(["older house detail in the new work", name, ...b.min.toArray().map(near), "to", ...b.max.toArray().map(near)]); }

      // This world's renderer skips plain three.js materials without a word.
      group.traverse((o) => { if (o.isMesh && !Object.hasOwn(o.material, "onBeforeCompile")) faults.push(["not drawn: use pilotMaterial", o.name]); });

      const [px, pz] = G(-0.1, 0);
      if (cuts([{ name: "terra", points: [new T.Vector3(px - 0.05, 1, pz - 0.05), new T.Vector3(px + 0.05, 1.06, pz + 0.05)] }]).length !== 1) faults.push(["negative control: old sill"]);

      // 5. The checks can fail: a lifted piece floats, a shifted bed overlaps, a shut gate is not wide enough.
      const lifted = new T.Box3(new T.Vector3(0, 5, 0), new T.Vector3(0.1, 5.1, 0.1));
      const moved = box(wall, [bed.s[0], bed.s[1]], [0.3, 0.3 + bed.deep]);
      if (pieces.some((p) => touches(lifted, p.box)) || !clash([...Object.entries(placed), ["shifted bed", moved]]).some((c) => c[1] === "steps") || LANE.width < W0) faults.push(["negative control"]);
      return { counts, faults };
    });
    console.log(JSON.stringify(result.counts));
    for (const f of result.faults.slice(0, 40)) console.log("  ", ...f);
    assert.equal(result.faults.length, 0, `${result.faults.length} faults at the Isabel gate`);
    console.log("Calle Isabel gate: PASS");
  } finally { await browser.close(); }
})().catch((e) => { console.error(e.message.slice(0, 800)); process.exit(1); });
