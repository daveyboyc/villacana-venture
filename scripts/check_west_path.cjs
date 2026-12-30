/** The north pool's west path (src/pilot/areas/NP5): it joins the pool walk, sits on the drawn floor, and its wall, stair and sign hold together.
 * PILOT_BASE=http://127.0.0.1:4731 node scripts/check_west_path.cjs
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
      const [{ measureWorld }, plan, { curvedWall }, { MeshBuilder }, geom, { Player }, { insideBoundary }, { MAX_GROUND_STEP }, T, { default: terraces }, { default: fronts }] = await Promise.all([
        import("/scripts/boundary_world.ts"), import("/src/pilot/areas/NP5/plan.ts"), import("/src/pilot/areas/NP5/index.ts"), import("/src/pilot/util/mesh.ts"), import("/src/pilot/util/geom.ts"),
        import("/src/pilot/camera/player.ts"), import("/src/pilot/baseGround.ts"), import("/src/base-walk.ts"), import("/node_modules/three/build/three.module.js"), import("/data/raised_terraces.json"), import("/data/north_pool_frontages.json")]);
      const { world } = await measureWorld("elena");
      world.group.updateMatrixWorld(true);
      const faults = [], counts = {}, near = (n) => +n.toFixed(2), { curves, wall, sign, edge } = plan;

      // 1. Walk from the alley apron along the wall to the south end and back over the lawn, with the visitor's controller.
      const path = [[-183.4, 13.2], [-184.8, 14.8], [-187.2, 18.4], [-187.9, 21.5], [-187.6, 24.2], [-186.2, 26], [-184, 27.9], [-181.5, 28.2]];
      const player = new Player(world);
      for (const route of [path, path.slice().reverse(), [[-183.8, 20], [-188.5, 20.4], [-183.9, 24]]]) {
        player.teleport(...route[0], 0, 0);
        let last = world.groundY(...route[0]);
        for (const [x, z] of route.slice(1)) {
          let i = 0;
          for (; i < 300 && Math.hypot(player.x - x, player.z - z) > 0.12; i++) {
            player.yaw = Math.atan2(x - player.x, player.z - z);
            player.update(0.05, { move: { x: 0, y: 1 }, run: false, crouch: false, lookDX: 0, lookDY: 0 }, 0);
            const y = world.groundY(player.x, player.z);
            if (Math.abs(y - last) > MAX_GROUND_STEP) faults.push(["step", near(player.x), near(player.z), near(y - last)]);
            if (world.onBase(player.x, player.z)) faults.push(["on the aerial sheet", near(player.x), near(player.z)]);
            last = y;
          }
          if (i === 300) { faults.push(["stuck", near(player.x), near(player.z), "before", near(x), near(z)]); break; }
        }
      }

      // 2. Every open cell is inside the boundary and stands on something drawn at the walked height.
      const meshes = [];
      world.group.traverse((o) => { if (o.isMesh && !o.isInstancedMesh && !/leaves|leaf|foliage|blade/i.test(o.name)) meshes.push(o); });
      const ray = new T.Raycaster();
      ray.far = 1.5;
      counts.cells = 0;
      for (let x = -190.5; x < -184.5; x += 0.25) for (let z = 13; z < 29.4; z += 0.25) {
        if (!plan.westOnly(x, z)) continue;
        if (world.onBase(x, z)) faults.push(["on the aerial sheet", x, z]);
        if (!world.walkable(x, z)) continue;
        counts.cells++;
        if (!insideBoundary(x, z)) faults.push(["open outside the walkable boundary", x, z]);
        ray.set(new T.Vector3(x, 0.9, z), new T.Vector3(0, -1, 0));
        const hit = ray.intersectObjects(meshes, false)[0];
        if (!hit || Math.abs(hit.point.y - world.groundY(x, z)) > 0.05) faults.push(["floor", x, z, hit && hit.object.name, hit && near(hit.point.y), near(world.groundY(x, z))]);
      }
      if (counts.cells < 500) faults.push(["west path mostly closed", counts.cells]);
      // Narrowest part of the paved line, wall to pool side.
      const clear = path.slice(1, 6).map(([x, z]) => { let n = 0; for (let a = 0; a < Math.PI; a += Math.PI / 12) { let w = 0; for (const k of [-1, 1]) for (let d = 0.05; d < 4 && world.walkable(x + Math.cos(a) * d * k, z + Math.sin(a) * d * k); d += 0.05) w += 0.05; n = n ? Math.min(n, w) : w; } return n; });
      counts.narrowest = near(Math.min(...clear));
      if (counts.narrowest < 0.9) faults.push(["narrow", ...clear.map(near)]);
      // Still closed: the raised terrace, its stair, the west house's garden and the walled patio.
      const reach = new Set(), step = 0.2, key = (i, j) => i + "," + j, queue = [[-920, 100]];
      reach.add(key(...queue[0]));
      while (queue.length) {
        const [i, j] = queue.pop();
        for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const p = [(i + a) * step, (j + b) * step], id = key(i + a, j + b);
          if (reach.has(id) || p[0] < -200 || p[0] > -178 || p[1] < 12 || p[1] > 36 || !world.walkable(...p) || !world.canStep(i * step, j * step, ...p)) continue;
          reach.add(id); queue.push([i + a, j + b]);
        }
      }
      counts.reached = reach.size;
      const ring = terraces.terraces.find((t) => t.id === "north-pool-west-terrace").outline;
      // The reach above starts on the path. The terrace must also be shut from its untraced west end, so test every cell.
      const open = (r) => { const out = []; for (let x = -195; x < -181; x += 0.2) for (let z = 9; z < 25; z += 0.2) if (geom.pointInPoly(x, z, r) && world.walkable(x, z)) out.push([near(x), near(z)]); return out; };
      counts.terraceOpen = open(ring).length;
      if (counts.terraceOpen) faults.push(["terrace opened", counts.terraceOpen, ...open(ring)[0]]);
      if (!open([[-187, 18], [-185, 18], [-185, 24], [-187, 24]]).length) faults.push(["negative control: the lawn reads as closed"]);
      for (const [name, x, z] of [["west house garden", -190.6, 26.6], ["walled patio", -185.4, 31]]) if (reach.has(key(Math.round(x / step), Math.round(z / step)))) faults.push(["opened", name]);

      // 3. The curved wall: true to its mapped points, on the ground, facing outwards, and as high as the planted floor it holds.
      const b = new MeshBuilder();
      curvedWall(b);
      const g = b.build(), pos = g.getAttribute("position"), nor = g.getAttribute("normal"), ix = g.index.array;
      const at = (a, i) => new T.Vector3().fromBufferAttribute(a, i);
      let inside = 0;
      for (let i = 0; i < ix.length; i += 3) {
        const [p, q, r] = [0, 1, 2].map((j) => at(pos, ix[i + j]));
        if (q.sub(p).cross(r.sub(p)).dot(at(nor, ix[i])) < 0) inside++;
      }
      if (inside) faults.push(["wall faces inside out", inside]);
      g.computeBoundingBox();
      if (g.boundingBox.min.y > 0 || Math.abs(g.boundingBox.max.y - wall.top) > 0.005) faults.push(["wall height", near(g.boundingBox.min.y), near(g.boundingBox.max.y)]);
      ring.slice(0, 10).forEach((p) => { const d = Math.min(...curves.map((c) => geom.distToPolyline(...p, c))); if (d > 0.01) faults.push(["curve leaves a mapped point", ...p, near(d)]); });
      const bulge = Math.max(...curves.flat().map(([x, z]) => geom.distToPolyline(x, z, ring.slice(0, 10))));
      counts.bulge = near(bulge);
      if (bulge > 0.12) faults.push(["curve strays from the mapped wall", near(bulge)]);

      // The terrace paving behind it stops inside the wall, so no edge shows through the face.
      const flat = [], tri = new T.Triangle(), v0 = new T.Vector3(), slabs = (seen) => curves.reduce((n, line) => { for (let i = 2; i < line.length - 2; i++) {
        const [dx, dz] = [line[i + 1][0] - line[i - 1][0], line[i + 1][1] - line[i - 1][1]], l = Math.hypot(dx, dz);
        v0.set(line[i][0] - (dz / l) * 0.004, wall.rise, line[i][1] + (dx / l) * 0.004);
        if (seen.some((s) => s.containsPoint(v0))) n++;
      } return n; }, 0);
      for (const o of meshes) {
        if (o.name === "stucco") continue;
        const p = o.geometry.getAttribute("position"), ix = o.geometry.index, n = (ix || p).count;
        for (let i = 0; i < n; i += 3) {
          const [e, f, h] = [0, 1, 2].map((k) => (ix ? ix.getX(i + k) : i + k));
          if ([e, f, h].every((k) => Math.abs(p.getY(k) - wall.rise) < 0.006) && [e, f, h].some((k) => p.getX(k) < -178 && p.getX(k) > -200 && p.getZ(k) > 5 && p.getZ(k) < 30)) flat.push(tri.clone().setFromAttributeAndIndices(p, e, f, h));
        }
      }
      counts.terrace = flat.length;
      if (flat.length < 10) faults.push(["terrace floor not found", flat.length]);
      if (slabs(flat)) faults.push(["terrace shows through the wall", slabs(flat)]);

      // What the terrace is laid with: each thing the photos show stands on the finish they show it on.
      const { finishAt } = plan, stair = terraces.terraces.find((t) => t.id === "north-pool-west-terrace").openings[0], inset = (s, d) => {
        const [a, b] = [ring[stair.edge], ring[stair.edge + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), [u, w] = [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
        return [a[0] + u * s + w * d, a[1] + w * s - u * d];
      };
      const seat = (id, u, v) => { const { at, turn = 0 } = fronts.furniture.find((f) => f.id === id), c = Math.cos((turn * Math.PI) / 180), s = Math.sin((turn * Math.PI) / 180); return [at[0] + c * u + s * v, at[1] - s * u + c * v]; };
      const run = (stair.stair.risers - 1) * stair.stair.tread;
      const laid = [
        ...[[0.4, -0.75], [1.32, -0.75], [0.4, 1.17], [1.32, 1.17]].map(([u, v]) => ["dining chair", "terracotta", ...seat("nw-terrace-dining", u, v)]),
        ...[[-0.33, -0.13], [0.33, -0.13], [-0.33, 0.53], [0.33, 0.53]].map(([u, v]) => ["small table", "stone", ...seat("nw-terrace-table", u, v)]),
        ["parasol", "stone", ...seat("nw-terrace-folded-parasol", 0, 0)], ["bistro set", "stone", ...seat("nw-terrace-bistro", 0, 0)],
        ["tree", "lawn", -193.2, 20.6], ["south end", "lawn", -192.5, 24], ["behind the hedge", "lawn", -191.6, 21],
        ...[0.1, 0.66, 1.2].map((s) => ["stair head", "lawn", ...inset(s, run + 0.2)]),
      ];
      counts.laid = laid.length;
      for (const [name, want, x, z] of laid) {
        if (!geom.pointInPoly(x, z, ring)) faults.push(["off the terrace", name, near(x), near(z)]);
        if (finishAt(x, z) !== want) faults.push(["wrong floor", name, want, finishAt(x, z)]);
      }

      // 4. The sign lies flat on the wall, clear of the stair and the top, and nothing else passes through it.
      const group = world.group.getObjectByName("NP5-west-path"), box = new T.Box3().setFromObject(group), off = [];
      const plate = group.getObjectByName("NP5-sign").geometry.getAttribute("position");
      for (let i = 0; i < plate.count; i++) off.push(geom.distToPolyline(plate.getX(i), plate.getZ(i), curves[1]));
      counts.signGap = near(Math.max(...off));
      if (Math.max(...off) > 0.03) faults.push(["sign off the wall", near(Math.max(...off))]);
      if (box.min.y < 0.2 || box.max.y > wall.top - wall.round || Math.abs(box.max.y - box.min.y - 2 * sign.r) > 0.01) faults.push(["sign height", near(box.min.y), near(box.max.y)]);
      const v = new T.Vector3(), front = box.clone().expandByScalar(-0.01), w = new T.Matrix4();
      world.group.traverse((o) => {
        if (!o.isMesh || o.parent === group || !/^(terra|iron|painted|timber|glass|leaves|foliage)/i.test(o.name)) return;
        const p = o.geometry.getAttribute("position");
        for (let k = 0; k < (o.isInstancedMesh ? o.count : 1); k++) {
          if (o.isInstancedMesh) { o.getMatrixAt(k, w); w.premultiply(o.matrixWorld); } else w.copy(o.matrixWorld);
          for (let i = 0; i < p.count; i += o.isInstancedMesh ? p.count : 1) if (front.containsPoint(v.fromBufferAttribute(p, i).applyMatrix4(w))) { faults.push(["through the sign", o.name]); return; }
        }
      });
      group.traverse((o) => { if (o.isMesh && !Object.hasOwn(o.material, "onBeforeCompile")) faults.push(["not drawn: use pilotMaterial", o.name]); });

      // 5. The checks can fail: beyond the wall and hedge there is no path, and a flipped triangle is seen.
      const c = curves[0][10], flip = new T.Vector3(1, 0, 0).cross(new T.Vector3(0, 1, 0)).dot(new T.Vector3(0, 0, -1));
      if (plan.westPath(c[0] - 0.5, c[1]) || plan.westPath(-190, 27) || flip >= 0 || edge.length < 10) faults.push(["negative control"]);
      return { counts, faults };
    });
    console.log(JSON.stringify(result.counts));
    for (const f of result.faults.slice(0, 30)) console.log("  ", ...f);
    assert.equal(result.faults.length, 0, `${result.faults.length} faults on the west path`);
    console.log("North pool west path: PASS");
  } finally { await browser.close(); }
})().catch((e) => { console.error(e.message.slice(0, 800)); process.exit(1); });
