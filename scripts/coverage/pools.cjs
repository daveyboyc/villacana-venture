// Run against Vite with the same #791 world and collision maps as the player.
const { chromium } = require("playwright");
const url = process.env.PILOT_BASE || "http://127.0.0.1:4858";

async function check(region) {
  const { measureWorld } = await import("/scripts/boundary_world.ts");
  const { world } = await measureWorld(region);
  const { group, base, walkable } = world;
  const { Box3, Scene, Vector3 } = await import("/node_modules/.vite/deps/three.js");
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
      blocked("north-pool-palm");
      const [x, z] = blocked("np-porch-dining-d");
      const dining = one("np-porch-dining-d");
      assert(dining.children.filter(o => o.isGroup).length === 7, "table and six chairs");
      assert(Math.abs(new Box3().setFromObject(dining).min.y) < 0.001, "porch feet");
      for (const dx of [-1.2, 0, 1.2]) for (const dz of [-1.2, 0, 1.2]) {
        assert(Math.abs(world.terrainY(x + dx, z + dz) - 0.035) < 0.001, "porch ground");
      }
      assert(walkable(x, z + 4), "porch bypass");
    }
    if (region === "eva" || region === "elena") {
      const a = blocked("eva-tree-0"), b = blocked("eva-tree-1");
      assert(Math.abs(a[0] + 73.779) < 0.001 && Math.abs(b[1] - 64.762) < 0.001, "Eva world transform");
    }
    if (region === "coast" || region === "elena") {
      for (const n of [6, 7, 8, 12, 13, 14]) blocked("main-pool-" + n);
      blocked("main-pool-pine");
      const ring = map.pools.find(p => p.id === "main").ring;
      const water = one("main-pool-water");
      for (const n of [15, 16, 17]) {
        const name = "main-pool-" + n;
        const [x, z] = blocked(name);
        const hit = nearestWall(x, z, [ring]);
        assert(hit.d < 0.001 && one(name).position.y > new Box3().setFromObject(water).min.y, name + " on coping");
        const forward = one(name).getWorldDirection(new Vector3());
        assert(forward.x * hit.n[0] + forward.z * hit.n[1] > 0.98, name + " faces water");
      }
    }
    if (region !== "eva") {
      assert(named("enrique-menu").length === 2, "two menus");
      one("enrique-lantern");
      const { wing, openings } = (await import("/src/restaurant-interiors.ts")).restaurantLayout();
      if (region !== "elena") assert(named(wing.id).length, "shop support");
      const [a, b] = openings.at(-1);
      assert(!base.blocked((a[0] + b[0]) / 2, (a[1] + b[1]) / 2), "passage");
    }
    base.leave();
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
