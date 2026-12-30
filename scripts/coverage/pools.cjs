// Run against Vite with the same #791 world and collision maps as the player.
const { chromium } = require("playwright");
const url = process.env.PILOT_BASE || "http://127.0.0.1:4858";

async function check(region) {
  const { measureWorld } = await import("/scripts/boundary_world.ts");
  const { world } = await measureWorld(region);
  const { group, base, walkable } = world;
  const { Box3, Raycaster, Scene, Vector3 } = await import("/node_modules/.vite/deps/three.js");
  const { nearestWall } = await import("/src/water.ts");
  const { default: map } = await import("/public/map/skeleton.json");
  const assert = (ok, label) => { if (!ok) throw Error(region + " " + label); };
  const named = name => group.getObjectsByProperty("name", name);
  const one = name => {
    const items = named(name);
    assert(items.length === 1, name + " count " + items.length);
    return items[0];
  };
  const blocked = name => {
    const { x, z } = one(name).getWorldPosition(new Vector3());
    assert(base.blocked(x, z) && !walkable(x, z), name + " solid");
    return [x, z];
  };
  if (region === "elena") {
    const { middleSouthAt } = await import("/src/middle-pool-south-gate.ts");
    const { gateHedges } = await import("/src/pilot/areas/MP1/patios.ts");
    const { distToSeg } = await import("/src/pilot/util/geom.ts");
    const { default: gate } = await import("/data/middle_pool_south_gate.json");
    // Exercise the actual walking patch at the west ladder. Its grid
    // must follow the lower wall foot without changing the walk heights.
    const { groundPatch } = await import("/src/pilot/groundPatch.ts");
    const { poolTerraceRing, LOWER_POOL_Y } = await import("/src/pool-levels.ts");
    const { pointInRing } = await import("/src/geom.ts");

    const scene = new Scene();
    groundPatch(scene)(world, -26, 79);
    const p = scene.getObjectByName("base-walk-ground").geometry.attributes.position;
    let covered = 0;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i);
      if (!pointInRing(x, z, poolTerraceRing)) continue;
      assert(p.getY(i) <= LOWER_POOL_Y, "ground above terrace foot");
      if (world.terrainY(x, z) > LOWER_POOL_Y + 1) covered++;
    }
    assert(covered > 0, "upper walk preserved");

    // #806. A single high neighbour lifted a triangle between grid
    // vertices. Compare actual surfaces across the walkable western rim.
    const patch = scene.getObjectByName("base-walk-ground");
    const slabs = one("main-toddler-deck");
    const ray = new Raycaster(new Vector3(), new Vector3(0,-1,0));
    const gap = (x, z) => {
      ray.ray.origin.set(x, 3, z);
      const deck = ray.intersectObject(slabs)[0];
      if (!deck || !walkable(x,z)) return false;
      const hit = ray.intersectObject(patch)[0];
      assert(hit && hit.point.y < deck.point.y, "terrain through deck " + [x,z,hit?.point.y,deck.point.y]);
      return true;
    };
    for (const z of [93.43,93.63]) assert(gap(-32.37,z), "missing west deck sample " + z);
    let samples = 0;
    for (let j = 0; j <= 20; j++) for (let k = 0; k <= 30; k++)
      if (gap(-34.37+j/5, 89.43+k/5)) samples++;
    assert(samples > 100, "west deck samples " + samples);
    // #803. No curved flight in the shader, pair of rail sockets or ghost
    // collision on the disputed shoulder. Keep the basin itself excluded.
    const { middle } = await import("/src/pilot/scene/poolPlan.ts");
    assert(!middle.steps && !walkable(-124.665,88.039), "east shoulder");
    assert(walkable(-126.88,86.799) && walkable(-130.444,97.02), "play note cameras");
    // The old sockets straddle the permanent 38 cm water exclusion.
    // Probe their landward clearance just outside that band.
    for (const x of [-125.59,-124.92]) {
      assert(walkable(x,86.89) && !walkable(x,87.15), "rail clearance and wet edge " + x);
    }

    // #804. The highlight is across the water. Check both actual stone
    // branches to the pergola, not the mosaic selected by the centre ray.
    const { smoothLine } = await import("/src/smooth-path.ts");
    const stone = one("MP1-patio-stone");
    for (const points of [
      [[-136.95,88.5],[-137.2,87],[-138.05,84.9]],
      [[-132.5,85.55],[-133.9,85.3],[-135.2,84.7],[-136.85,83.55],[-138.75,82.35]],
    ]) {
      const path = smoothLine([...points, [-139.1,82.04]], 0.1);
      let last = world.groundY(...path[0]);
      assert(last < 0.09, "fork foot " + last);
      for (const [x,z] of path) {
        const y = world.groundY(x,z);
        const hit = new Raycaster(new Vector3(x,1,z), new Vector3(0,-1,0)).intersectObject(stone)[0];
        assert(walkable(x,z) && y >= last - 0.001 && y < last + 0.035, "gate rise " + [x,z,last,y]);
        assert(hit && Math.abs(hit.point.y - y - 0.024) < 0.002, "floating paving " + [x,z]);
        last = y;
      }
      assert(last > 0.54 && last < 0.59, "gate crest " + last);
    }
    one("MP2-south-gate");
    for (const part of ["white", "iron", "tiles", "soil", "cover"]) one("MP2-gate-" + part);
    for (let i = -30; i <= 10; i++) assert(walkable(...middleSouthAt(i / 10)), "gate approach " + i);
    for (const side of [-1, 1]) {
      assert(!walkable(...middleSouthAt(0, side * (gate.opening + gate.pier) / 2)), "pier");
      assert(!walkable(...middleSouthAt(-0.4, side * gate.opening / 2)), "open leaf");
    }
    const h = gate.hedge;
    for (let a = h.along[0]; a <= h.along[1] + 0.001; a += h.spacing) {
      const p = middleSouthAt(a, h.across);
      assert(gateHedges.some(b => distToSeg(...p, ...b.from, ...b.to) < b.depth / 2), "hedge " + a);
      assert(!walkable(...p), "hedge collision " + a);
    }
    assert(!walkable(-163.6, -13.6), "excluded palm inside registry house");
    assert(walkable(-4, 99) && walkable(-26, 79) && walkable(-43, 95), "pool and shop approaches");
  }

  for (let i = 0; i < 2; i++) {
    await base.mount();
    group.updateMatrixWorld(true);
    if (region === "elena") {
      const { middleGatewayFrame } = await import("/src/middle-pool.ts");
      const { at } = middleGatewayFrame();
      for (const part of ["notice", "dog-rules", "scrolls"]) {
        const { x, z } = one("middle-gate-" + part).position;
        assert(!walkable(x, z), "gate fitting on solid " + part);
      }
      assert(base.blocked(...at(0.73, 0.8)), "folded leaf");
      for (let j = -1; j <= 5; j++) assert(walkable(...at(0, j / 4)), "east gate " + j);
      blocked("north-pool-palm");
      const [x, z] = blocked("np-porch-dining-d");
      const dining = one("np-porch-dining-d");
      assert(dining.children.filter(o => o.isGroup).length === 7, "table and six chairs");
      assert(Math.abs(new Box3().setFromObject(dining).min.y) < 0.001, "porch feet");
      for (const dx of [-1.2, 0, 1.2]) for (const dz of [-1.2, 0, 1.2]) {
        assert(Math.abs(world.terrainY(x + dx, z + dz) - 0.035) < 0.001, "porch ground");
      }
      // #802 closes the private plinth containing the old bypass sample.
      // Check the same point and the public route below the hedge.
      const { isabelClosed } = await import("/src/pilot/areas/NP4/plan.ts");
      assert(isabelClosed(x,z+4) && !walkable(x,z+4), "private porch");
      assert(walkable(-166.5,11) && walkable(-171,11.6), "public porch bypass");
    }
    if (region === "eva" || region === "elena") {
      const a = blocked("eva-tree-0"), b = blocked("eva-tree-1");
      assert(Math.abs(a[0] + 73.779) < 0.001 && Math.abs(b[1] - 64.762) < 0.001, "Eva world transform");
    }
    if (region !== "eva") {
      for (const n of [6, 7, 8, 12, 13, 14]) blocked("main-pool-" + n);
      if (region !== "jorge") blocked("main-pool-pine"); // distant backdrop at (34.2, 32.1)
      const ring = map.pools.find(p => p.id === "main").ring;
      const toddler = map.pools.find(p => p.id === "toddler").ring;
      const water = one("main-pool-water");
      const dry = ["main-toddler-deck", "main-pool-deck-tiles", "main-pool-edge-mat", "main-deck-surround"].map(one);
      const down = (x, z, meshes) => new Raycaster(new Vector3(x, 1, z), new Vector3(0, -1, 0))
        .intersectObjects(meshes, false)[0];
      const supports = [];
      const foot = (x, y, z, radius) => {
        const hit = down(x, z, dry);
        assert(hit && Math.abs(hit.point.y - y) < 0.004, "unsupported fitting " + [x,y,z]);
        assert(!walkable(x, z) && base.blocked(x,z), "clear through fitting " + [x,z]);
        for (const other of supports) {
          assert(Math.hypot(x-other.x, z-other.z) > radius + other.radius, "overlapping feet");
        }
        supports.push({x,z,radius});
      };
      for (const n of [6,7,8,12,13,14]) {
        const { x,y,z } = one("main-pool-" + n).position;
        foot(x, y, z, 0.36);
      }
      for (const [id, outline, x, z] of [["main", ring, -20,90], ["toddler", toddler, -9.66,83]]) {
        const top = one(id + "-pool-water");
        one(id + "-pool-coping");
        one(id + "-pool-mosaic");
        assert(!walkable(x,z) && outline.every(p => !walkable(...p)), id + " water exclusion");
        assert(down(x,z,[top]) && !down(x,z,dry), id + " wet centre");
        // Look inside the edge, where triangulation across an inlet is easiest to miss.
        for (let j = 0; j < outline.length; j += 11) {
          const [a,b] = outline[j], { n } = nearestWall(a,b,[outline]);
          const px = a + n[0]*0.15, pz = b + n[1]*0.15;
          assert(down(px,pz,[top]) && !down(px,pz,dry), id + " dry overlap at " + j);
        }
      }
      const neck = nearestWall(...toddler.reduce((best, p) =>
        nearestWall(...p, [ring]).d < nearestWall(...best, [ring]).d ? p : best), [ring]);
      const [u,v] = nearestWall(...neck.q, [toddler]).q;
      assert(down((u+neck.q[0])/2, (v+neck.q[1])/2, [dry[0]]), "dry neck");
      const mat = dry[2].geometry.attributes.position;
      let gap = Infinity;
      for (let j = 0; j < mat.count; j++) gap = Math.min(gap, nearestWall(mat.getX(j), mat.getZ(j), [ring]).d);
      assert(gap < 0.004, "turf between runner and coping");
      assert(named("clubhouse-glazing").length && named("clubhouse-blue-awning").length === 3, "clubhouse front");
      let calls = 0;
      group.traverse(o => {
        if (o.userData.baseFamily === "main-pool-clubhouse")
          o.traverseVisible(child => { if (child.isMesh) calls++; });
      });
      assert(calls > 0 && calls <= 20, "clubhouse draw batches " + calls);
      for (const pane of named("clubhouse-glazing")) {
        const {x,z} = pane.getWorldPosition(new Vector3());
        assert(!walkable(x,z), "walk through glazing");
      }
      if (region === "elena") {
        for (const [x,z] of [[-4,99], [-5,83], [-16,76], [-30,91], [-20,104]]) {
          const hit = down(x,z,dry);
          assert(walkable(x,z) && hit && Math.abs(hit.point.y - world.groundY(x,z)) < 0.02, "deck access " + [x,z]);
        }
      }
      for (const n of [15, 16, 17]) {
        const name = "main-pool-" + n;
        const [x, z] = blocked(name);
        const hit = nearestWall(x, z, [ring]);
        assert(hit.d < 0.001 && one(name).position.y > new Box3().setFromObject(water).min.y, name + " on coping");
        // Socket offsets from scripts/build_pool_kit.py, ladder().
        for (const side of [-0.25, 0.25]) {
          const p = one(name).localToWorld(new Vector3(side, 0, -0.53));
          foot(p.x, p.y, p.z, 0.09);
        }
        const forward = one(name).getWorldDirection(new Vector3());
        assert(forward.x * hit.n[0] + forward.z * hit.n[1] > 0.98, name + " faces water");
      }
      const { flight } = await import("/src/pilot/areas/P2/flight.ts");
      const { accessSection, LOWER_POOL_Y } = await import("/src/pool-levels.ts");
      const { siteY } = await import("/src/terrain.ts");
      const steps = one("enrique-treads");
      one("enrique-cheeks");
      one("enrique-risers");
      for (let j = 0; j < flight.count; j++) {
        const { c, l, r } = accessSection(flight, (j + 0.5) / flight.count);
        const hit = new Raycaster(new Vector3(c[0], 2, c[1]), new Vector3(0,-1,0)).intersectObject(steps)[0];
        const y = siteY(...c) + 0.06 + LOWER_POOL_Y * j / flight.count;
        assert(hit && Math.abs(hit.point.y-y) < 0.001, "tread height " + j);
        assert(!walkable(...l), "east stair wall " + j);
        assert(!walkable(...r), "west stair wall " + j);
      }
      if (region === "elena") {
        const { at } = await import("/src/pilot/areas/J2/views.ts");
        for (const [x,z] of [at(135.72,-33.15), at(137.85,-33.15), at(135.72,-30)]) {
          const hit = down(x,z,[steps]);
          assert(walkable(x,z) && hit && Math.abs(hit.point.y-world.groundY(x,z)) < 0.005,
            "upper landing " + [x,z,hit?.point.y,world.groundY(x,z)]);
        }
      }
      if (region === "jorge") {
        // IMG_2777 and IMG_2765. Include both review cameras and the
        // reported open toe. No planter, exposed aerial or rail in the way.
        const { groundPatch } = await import("/src/pilot/groundPatch.ts");
        const scene = new Scene();
        groundPatch(scene)(world, -31.441, 103.069);
        const patch = scene.getObjectByName("base-walk-ground");
        const obstacles = [one("jorge-guillermo-planter"), one("enrique-cheeks"), one("enrique-rail")];
        function support(x, z, mesh) {
          const hit = down(x,z,[mesh]);
          const y = world.groundY(x,z);
          assert(walkable(x,z) && hit && Math.abs(hit.point.y-y) < 0.005,
            "walking gap " + [x,z,mesh.name,hit?.point.y,y]);
          const backing = down(x,z,[patch]);
          assert(backing && backing.point.y < y, "aerial through steps " + [x,z,backing?.point.y,y]);
          const obstruction = new Raycaster(new Vector3(x,3,z), new Vector3(0,-1,0)).intersectObjects(obstacles,false)[0];
          assert(!obstruction, "blocked descent " + [x,z,obstruction?.object.name]);
        }
        // Guillermo's last octagon meets the upper landing at lane
        // height. The deck route round the opposite cheek stays in Jorge.
        assert(walkable(-32.4,104) && world.canStep(-32.4,104,-32.4,104.4) &&
          Math.abs(world.groundY(-32.4,104)-world.groundY(-32.4,104.4)) < 0.02, "lane end");
        for (const [x,z] of [[-30,101.2],[-29.6,101.2],[-29.6,101.6],[-29.2,101.6],[-29.2,102],
          [-29.2,102.4],[-28.8,102.4],[-28.8,102.8],[-28.4,102.8],[-28.4,103.2],[-28.4,103.6],[-28.4,104]])
          assert(walkable(x,z) && !world.transfer(x,z), "deck beside flight " + [x,z]);
        support(-32.8,101.22,steps);
        support(-31.441,103.069,steps);
        support(-30.5643,104.583,one("main-pool-deck-tiles"));
        for (let j = 10; j < flight.count; j++) {
          const { c, l, r } = accessSection(flight,(j+0.5)/flight.count);
          for (const side of [l,r]) for (const t of [0,0.32])
            support(c[0]+(side[0]-c[0])*t,c[1]+(side[1]-c[1])*t,steps);
        }
      }
      assert(named("enrique-menu").length === 2, "two menus");
      one("enrique-lantern");
      const { wing, openings } = (await import("/src/restaurant-interiors.ts")).restaurantLayout();
      if (region !== "elena") assert(named(wing.id).length, "shop support");
      const [a, b] = openings.at(-1);
      assert(!base.blocked((a[0] + b[0]) / 2, (a[1] + b[1]) / 2), "passage");
    }
    base.leave();
    assert(!named("main-toddler-basins").length && !named("main-toddler-deck").length &&
      !named("clubhouse-glazing").length && !named("middle-gate-scrolls").length, "basin unload");
    assert(!base.blocked(-30.06,100.33) && !base.blocked(-17.34,102.75), "ring unload");
    assert(!named("north-pool-palm").length && !named("eva-tree-0").length &&
      !named("main-pool-16").length && !named("enrique-menu").length, "cleanup");
    if (region === "elena") assert(world.terrainY(-167.4, 2.1) > 1, "porch datum cleanup");
    assert(!base.blocked(-167.4, 2.1) && !base.blocked(1.73, 97.07), "collision cleanup");
  }
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE });
  try {
    for (const region of ["elena", "eva", "coast", "jorge"]) {
      const page = await browser.newPage();
      await page.route("**/pool-test", r => r.fulfill({ contentType: "text/html", body: "<!doctype html>" }));
      await page.goto(url + "/pool-test");
      await page.evaluate(check, region);
      console.log(region, "passed");
      await page.close();
    }
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
