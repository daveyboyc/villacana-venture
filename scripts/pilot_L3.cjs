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
      const { default: layout } = await import("/data/south_pool.json");
      const { length } = (await import("/src/south-pool-passage.ts")).SOUTH_POOL_PASSAGE;
      const { kerb } = layout.arcadeBed;
      const path = [
        passageAt(-12.5, 0), // on the asphalt, so the walk crosses the ramp foot
        passageAt(length + kerb.throatLength, 0),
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
      const { extendGround } = await import("/src/pilot/baseGround.ts");
      const { pointInRing } = await import("/src/geom.ts");
      const { default: boundary } = await import("/data/walkable_boundary.json");
      const { garden } = await import("/data/south_pool_garden.json");
      const { gardenFootprints } = await import("/src/pilot/areas/L3/garden.ts");
      const { poolLevelPoint } = await import("/src/pool-levels.ts");
      const { passageLocal } = await import("/src/south-pool-passage.ts");
      const { plantObstacles } = await import("/src/pilot/areas/L3/frontPlanting.ts");
      const { frontObstacles } = await import("/src/pilot/areas/L3/fronts.ts");
      const { default: polygons } = await import("/node_modules/polygon-clipping/dist/polygon-clipping.esm.js");
      const { Box3 } = await import("/node_modules/three/build/three.module.js");
      await extendGround("coast", w);
      const objects = w.group.getObjectByName("south-garden-objects");
      const { smoothLine, outlineRing } = await import("/src/smooth-path.ts");
      const beds = layout.walls.map((r, i) => outlineRing(smoothLine(r.map(poolLevelPoint)),
        (i === layout.arcadeBed.wall ? 0.22 : 0.315) + 0.024, [true, true]));
      const obstacles = [...plantObstacles(map), ...frontObstacles(map), pool.deck, ...beds,
        ...map.buildings.filter(b => b.floors && b.ring.some(([x,z]) => x < -55 && z > 150)).map(b => b.ring)];
      const ground = ["south-lawn", "north-row-terrace", "paseo-inland-ground", "south-hinterland"]
        .map(n => w.group.getObjectByName(n));
      const support = (x, z) => {
        ray.ray.origin.set(x, 10, z);
        return ray.intersectObjects(ground, false)[0]?.point.y ?? -99;
      };
      // Test the rendered parts, not the object origin or the requested height.
      for (const [i, { id, at, kind }] of garden.entries()) {
        const o = objects.getObjectByName(id);
        const footprint = gardenFootprints[i];
        if (w.walkable(...at) || footprint.some(p => w.walkable(...p))) failures.push(["collision", id]);
        if (obstacles.some(r => polygons.intersection([r], [footprint]).length))
          failures.push(["overlap", id]);
        obstacles.push(footprint);
        if (kind === "bench" || kind === "chair") {
          const frame = o.children[0], v = frame.geometry.attributes.position;
          const feet = new Set();
          for (let j = 0; j < v.count; j++) {
            if (v.getY(j) > 0.2) continue;
            const foot = frame.localToWorld(new Vector3().fromBufferAttribute(v, j));
            const depth = support(foot.x, foot.z) - foot.y;
            if (depth < 0 || depth > 0.03) failures.push(["foot contact", id, j, depth]);
            feet.add([Math.sign(v.getX(j)), Math.sign(v.getZ(j))].join());
          }
          if (feet.size !== 4) failures.push(["feet", id, feet.size]);
          continue;
        }
        const box = new Box3().setFromObject(o, true);
        const sink = support(...at) - box.min.y;
        if (sink < -0.005 || sink > 0.25) failures.push(["ground", id, sink]);
        if (kind !== "yucca") continue;
        for (const stem of o.children) {
          const [base, branch, tip, crown] = stem.children;
          const end = (mesh, sign) => mesh.localToWorld(new Vector3(0, sign * mesh.geometry.parameters.height / 2, 0));
          const root = end(base, -1);
          if (root.y > support(root.x, root.z) || end(base, 1).distanceTo(end(branch, -1)) > 0.001 ||
              end(branch, 1).distanceTo(end(tip, -1)) > 0.001) failures.push(["stem", id]);
          // The first pair of blade vertices straddles the centre of each head.
          const v = crown.geometry.attributes.position;
          const centre = new Vector3().fromBufferAttribute(v, 0).lerp(new Vector3().fromBufferAttribute(v, 1), 0.5);
          if (end(tip, 1).distanceTo(crown.localToWorld(centre)) > 0.001) failures.push(["crown", id]);
        }
      }
      // Project the actual leaf tips, not just the root. The well-controlled
      // IMG_3034 shows the full right-hand bay and no yucca anywhere in frame.
      const { Euler, MathUtils, Quaternion } = await import("/node_modules/three/build/three.module.js");
      const { default: poses } = await import("/data/photo_poses.json");
      const photo = poses.photos["IMG_3034.jpg"], camera = photo.solved.pose;
      const rad = MathUtils.degToRad;
      const rotation = new Euler(rad(camera.pitch), -rad(camera.yaw), rad(camera.roll), "YXZ");
      const inverse = new Quaternion().setFromEuler(rotation).invert();
      let leftmost = Infinity;
      for (const stem of objects.getObjectByName("paseo-yucca").children) {
        const crown = stem.getObjectByName("dragon-tree-leaves");
        const v = crown.geometry.attributes.position;
        for (let j = 0; j < v.count; j++) {
          const c = crown.localToWorld(new Vector3().fromBufferAttribute(v, j))
            .sub(new Vector3(camera.x, camera.y, camera.z)).applyQuaternion(inverse);
          if (c.z < 0) leftmost = Math.min(leftmost, photo.image[0] / 2 - camera.f * c.x / c.z);
        }
      }
      if (!Number.isFinite(leftmost) || leftmost <= photo.image[0]) failures.push(["yucca in IMG_3034", leftmost]);

      // Every swung leaf has two panes. Cast from just behind each front
      // face towards its reverse, so a one-sided plane cannot pass.
      const { default: fronts } = await import("/data/south_pool_fronts.json");
      const { turret } = fronts;
      const louvres = w.group.getObjectByName("front:" + turret.building + ":louvre");
      const { position, normal } = louvres.geometry.attributes;
      const panes = { lower: 0, upper: 0 };
      for (let j = 0; j < position.count; j += 6) {
        const centre = new Vector3().fromBufferAttribute(position, j)
          .lerp(new Vector3().fromBufferAttribute(position, j + 4), 0.5);
        if (Math.hypot(centre.x - turret.centre[0], centre.z - turret.centre[1]) > turret.radius + 1) continue;
        const direction = new Vector3().fromBufferAttribute(normal, j);
        const probe = new Raycaster(centre.clone().addScaledVector(direction, -0.03), direction, 0, 0.02);
        if (probe.intersectObject(louvres).length) panes[centre.y > 3 ? "upper" : "lower"]++;
      }
      // Two lower bays and one upper, each with two leaves, two panes and two faces.
      if (panes.lower !== 16 || panes.upper !== 8) failures.push(["open louvre faces", panes]);

      const northHedge = w.group.getObjectByName("front-plant:west-gate-hedge-north");
      const lamp = objects.getObjectByName("arcade-light-pool");
      const [post, cap] = lamp.children;
      const visibleMeshes = [];
      w.group.traverseVisible(o => {
        if (o.isMesh && o.material.visible !== false && o.material.opacity !== 0) visibleMeshes.push(o);
      });
      // The hedge screens the lamp only when looking out from the arcade.
      // In the two reverse views the first surface must be the post or cap
      // itself, including any occlusion by planting, the wall or the other lamp.
      for (const id of ["L3G", "L3W", "L3H"]) {
        const view = southViews.find(v => v.id === id);
        const eye = new Vector3(view.x, view.y, view.z);
        const orientation = new Euler(rad(view.pitch), -rad(view.yaw), 0, "YXZ");
        const inv = new Quaternion().setFromEuler(orientation).invert();
        const samples = [[0.15, post], [0.16, post], [0.25, post], [0.35, cap], [0.46, cap]];
        if (id === "L3G") samples.push([0.51, cap]); // include the very top of the dome
        for (const [y, part] of samples) {
          const d = lamp.localToWorld(new Vector3(0, y, 0)).sub(eye);
          const probe = new Raycaster(eye, d.clone().normalize(), 0, d.length());
          if (id === "L3G") {
            if (!probe.intersectObject(northHedge, true).length) failures.push(["lamp visible from gate", y]);
            continue;
          }
          const local = d.applyQuaternion(inv);
          const half = -local.z * Math.tan(rad(78 / 2)); // 3:4 portrait, as in pilot/main.ts
          const first = probe.intersectObjects(visibleMeshes, false)[0];
          if (Math.abs(local.x) > half * 0.75 || Math.abs(local.y) > half || first?.object !== part)
            failures.push(["pool lamp obscured", id, y, first?.object.name, first?.object.parent?.name]);
        }
      }
      const apron = w.group.getObjectByName("gate-apron");
      for (const p of gardenFootprints[garden.findIndex(o => o.id === lamp.name)]) {
        ray.ray.origin.set(p[0], 10, p[1]);
        if (ray.intersectObject(apron).length) failures.push(["pool lamp on paving", p]);
      }

      // Step down the two broad flags at three places across the opening.
      const { steps } = layout.arcadeBed;
      const edges = [steps.upperEdge, steps.lowerEdge, steps.toe];
      for (const t of [0.32, 0.5, 0.75]) {
        const line = edges.map(([a, b]) => a.map((v, i) => v + (b[i] - v) * t));
        for (let i = 0; i < 2; i++) {
          const [s, q] = line[i];
          const [ds, dq] = line[i+1].map((v, j) => v - line[i][j]);
          const probe = (offset) => passageAt(length + s + offset * ds, q + offset * dq);
          const drop = w.groundY(...probe(-0.02)) - w.groundY(...probe(0.02));
          if (Math.abs(drop - steps.rise) > 0.01) failures.push(["riser", t, i, drop]);
          for (let j = 0; j < 10; j++) {
            const p = probe((j + 0.5) / 10), seen = hit(...p);
            if (seen?.object.name !== "gate-apron" || !w.walkable(...p) ||
                Math.abs(seen.point.y - w.groundY(...p)) > 0.012) failures.push(["tread", t, i, j, seen?.object.name]);
          }
        }
      }
      const returns = w.group.children.filter(o => o.name === "rounded-return");
      for (const side of [-1, 1]) {
        const hedge = w.group.getObjectByName("front-plant:west-gate-hedge-" + (side < 0 ? "north" : "sea"));
        for (let d = 0.1; d < kerb.throatLength - 0.25; d += 0.1) {
          const [x, z] = passageAt(length + d, side * 1.19);
          ray.ray.origin.set(x, 10, z);
          if (!ray.intersectObjects(returns, false).length || w.walkable(x, z) ||
              !w.walkable(...passageAt(length + d, side * 0.75))) failures.push(["gate kerb", side, d]);
          if (d > 2.5 && d < 3.6) {
            const [a, b] = passageAt(length + d, side * 1.55);
            ray.ray.origin.set(a, 10, b);
            if (!ray.intersectObject(hedge, true).length) failures.push(["gate hedge", side, d]);
          }
        }
      }
      const curve = layout.walls[layout.arcadeBed.wall].map(poolLevelPoint);
      for (const p of curve) {
        if (passageLocal(...p)[1] <= 1.25 || w.walkable(...p)) failures.push(["sea return", p]);
      }
      // Follow the editor's actual boundary. An inside point can still be
      // occupied by a plant, a private terrace or the clover.
      for (const p of [...path, ...southViews.map(v => [v.x, v.z])]) {
        if (!pointInRing(...p, boundary.ring) || !w.walkable(...p)) failures.push(["public", p]);
      }
      for (const p of [pool.centre, [-73, 185], [-94, 206], [-109.4, 173.3]])
        if (w.walkable(...p)) failures.push(["private or wet", p]);
      let outside = 0;
      // Sample from the garden to beyond the seaward edge of the resort.
      for (let x = -123; x <= -65; x += 1) for (let z = 160; z <= 345; z += 1) {
        if (pointInRing(x, z, boundary.ring)) continue;
        outside++;
        if (w.walkable(x, z)) failures.push(["outside", x, z]);
      }
      if (!outside) failures.push("no exterior control");
      const { buildJorge } = await import("/src/pilot/areas/J2/index.ts");
      const { at } = await import("/src/pilot/areas/J2/views.ts");
      const jorge = await buildJorge(new Scene());
      await extendGround("jorge", jorge);
      jorge.group.updateMatrixWorld();
      const visible = ["south-water", "south-deck", "lawn"].map(n => jorge.group.getObjectByName(n));
      for (const n of ["south-water", "south-deck"]) {
        const obj = jorge.group.getObjectByName(n);
        if (!obj?.visible || !obj.parent.visible) failures.push(["Jorge missing", n]);
      }
      ray.ray.origin.set(pool.centre[0], 10, pool.centre[1]);
      if (ray.intersectObjects(visible, false)[0]?.object.name !== "south-water") failures.push("Jorge buried water");
      const [jx, jz] = at(39, 0);
      const eye = new Vector3(jx, jorge.groundY(jx, jz) + 1.62, jz);
      const target = new Vector3(pool.centre[0], ray.intersectObjects(visible, false)[0].point.y, pool.centre[1]);
      const sightline = new Raycaster(eye, target.sub(eye).normalize());
      const first = sightline.intersectObject(jorge.group, true).find(h => h.object.isMesh && h.object.visible &&
        !h.object.material?.transparent);
      if (first?.object.name !== "south-water") failures.push(["Jorge sightline", first?.object.name, first?.point]);
      let transfer = 0;
      for (let i = 0; i <= 60; i++) {
        const p = at(39, i / 10);
        if (!pointInRing(...p, boundary.ring) || !(i < 24 ? jorge : w).walkable(...p))
          failures.push(["Jorge approach", i]);
        if (i >= 19 && i <= 30) transfer = Math.max(transfer, Math.abs(w.groundY(...p) - jorge.groundY(...p)));
      }
      if (transfer > 0.025) failures.push(["Jorge step", transfer]);
      return {
        samples, outside, transfer, objects: garden.length, leftmost, panes,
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
