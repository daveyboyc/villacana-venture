// Run with a Vite dev server, e.g. node scripts/check_main_deck.mjs http://localhost:4731
import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
});
try {
  const page = await browser.newPage();
  await page.goto(new URL("/map/ground.json", process.argv[2] ?? process.env.PILOT_BASE ?? "http://localhost:4731").href);
  const result = await page.evaluate(async () => {
    const { mainPools } = await import("/src/pilot/areas/P2/mainPools.ts");
    const { poolSource } = await import("/src/pool-source.ts");
    const { siteY } = await import("/src/terrain.ts");
    const { poolGroundY } = await import("/src/pool-levels.ts");
    const map = await (await fetch("/map/skeleton.json")).json();
    const inland = (x,z) => siteY(x,z) + poolGroundY(x,z);
    const pair = await mainPools(map,inland);
    // Reconcile actual authored and inherited surfaces against the registry.
    // A new pool must have a builder, and a replacement must retire the fallback.
    const { southGarden } = await import("/src/pilot/areas/L3/index.ts");
    const { buildPool } = await import("/src/pilot/scene/pool.ts");
    const { makeMats } = await import("/src/pilot/scene/materials.ts");
    const all = buildPool(makeMats()).group;
    southGarden(map,inland).basin(all);
    all.add(pair.basins);
    const surfaces = [];
    all.traverseVisible(o => {
      if (o.isMesh && o.name.endsWith("-water") && o.geometry.attributes.position.count)
        surfaces.push(o.name.slice(0,-6));
    });
    const waters = ["main","toddler"].map(id => poolSource(map.pools).require(id));
    const circuit = [[-4.85,87.3],[-5,81],[-7,78],[-11,77.5],[-15,77.4],[-17,77],[-20,78],[-23,78.6],[-26.5,80.1],[-28.4,81.5],[-29.22,82.2],[-29.7,83.1],[-30,85],[-32,91],[-31,96],[-29,98],[-25,100],[-21,102],[-17,103.6],[-13,103],[-8,100],[-5,97],[-5,92]];
    // The old direct leg crosses the Base east ladder's 53 cm socket.
    // Reproduce that stop, then skirt both rails between the SAME endpoints.
    const blockedSocket = !pair.walk(-6.604651162790698, 98.6046511627907);
    circuit.splice(21,0,[-6,98.6]);
    const failed = [];
    for (const route of [circuit, [...circuit].reverse()]) for (const [i,[x,z]] of route.entries()) {
      const [a,b] = route[(i+1)%route.length];
      const n = Math.ceil(Math.hypot(a-x,b-z)/0.1);
      for (let k=0;k<n;k++) {
        const u = x+(a-x)*k/n,v = z+(b-z)*k/n;
        if (!pair.walk(u,v)) { failed.push([i,u,v]); break; }
      }
    }
    const source = poolSource(map.pools);
    const ring = source.require("main");
    const before = pair.basins.getObjectByName("main-water").geometry.getAttribute("position");
    const hasVertex = (pos,[x,z]) => Array.from({length:pos.count},(_,i)=>i).some(i =>
      Math.abs(pos.getX(i)-x)<1e-5 && Math.abs(pos.getZ(i)-z)<1e-5);
    const old = [...ring[3]];
    ring[3][0] += 0.01;
    const changed = await mainPools(map,inland);
    const after = changed.basins.getObjectByName("main-water").geometry.getAttribute("position");
    return {
      blockedSocket,
      fittings: pair.loaded.every(Boolean) && pair.obstacles.length === 9 &&
        new Set(pair.obstacles.map(({x,z})=>[x,z].join(","))).size === 9 &&
        pair.obstacles.every(o=>!pair.walk(o.x,o.z)),
      finish: ["main-pool-deck-tiles","main-pool-edge-mat","main-deck-surround"].every(name =>
        pair.mesh.getObjectByName(name)?.geometry.attributes.position.count > 0) && !!pair.mesh.material.map,
      datumError: Math.max(...waters.flat().map(([x,z])=>Math.abs(pair.groundY(x,z)-pair.floor))),
      floor: pair.floor, failed, surfaces: surfaces.sort(), registry: map.pools.map(p=>p.id).sort(),
      guards: waters.every(r=>r.every(([x,z])=>!pair.walk(x,z))),
      changed: hasVertex(before,old) && !hasVertex(after,old) && hasVertex(after,ring[3]) && source.rings.includes(ring),
      outside: pair.walk(-7.3,131.3),
      water: pair.basins.children.filter(mesh=>mesh.name.endsWith("-water")).length,
    };
  });
  console.log(result);
  assert.deepEqual(result.surfaces,result.registry);
  assert.equal(result.water,2);
  assert.equal(result.blockedSocket,true);
  assert.equal(result.fittings,true);
  assert.equal(result.finish,true);
  assert.ok(result.datumError < 1e-5);
  assert.equal(result.changed,true);
  assert.equal(result.guards,true);
  assert.equal(result.outside,false);
  assert.deepEqual(result.failed,[]);
} finally {
  await browser.close();
}
