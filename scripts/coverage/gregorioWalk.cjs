// Run against Vite with PILOT_BASE set to its origin.
const { chromium } = require("playwright");

async function walk() {
  const { measureWorld } = await import("/scripts/boundary_world.ts");
  const { Player } = await import("/src/pilot/camera/player.ts");
  const { insideBoundary } = await import("/src/pilot/baseGround.ts");
  const T = await import("/node_modules/.vite/deps/three.js");
  const { world } = await measureWorld("elena");
  const routes = {
    luz: [[-112.4,-75.3],[-113.3,-71.4],[-115,-69],[-118,-70]],
    loira: [[-117,-68],[-120,-70]],
    bolivia: [[-106,-74.5],[-107,-69],[-110,-70],[-115,-69],[-118.8,-70]],
    x3: [[-107.8,-61.9],[-111.8,-61.4],[-111.8,-63.5],[-110,-70],[-115,-69],[-119.4,-70]],
  };
  const { groundPatch } = await import("/src/pilot/groundPatch.ts");
  const assert = (ok,why) => { if (!ok) throw Error(why); };
  const at = (u,v) => {
    const w = Math.hypot(10.56,5.45);
    return [-142.02+(10.56*u-5.45*v)/w, -78.9-(5.45*u+10.56*v)/w];
  };
  const results = [];
  for (const mounted of [true,false,true]) {
    if (mounted) await world.base.mount();
    else world.base.leave();
    world.group.updateMatrixWorld(true);
    const site = world.group.getObjectByName("gregorio-exterior");
    const ray = new T.Raycaster();
    ray.ray.direction.set(0,-1,0);
    const floors = site ? ["gregorio-driveway-forecourt","gregorio-terrace-slab","gregorio-terrace-ramp"]
      .flatMap(name => site.getObjectsByProperty("name",name)) : [];
    assert(Boolean(site) === mounted, "unexpected mount");
    for (const point of [[-142,-94],[-112.9,-78.55],[-152,-106],
      [-138,-80],[-134,-82],at(4.6,2.5),at(4.6,3.24),at(5.75,0.22),at(8,-1.3)]) {
      assert(!world.walkable(...point), "entered solid " + point);
    }
    // The inherited island tip and camper arrow are temporary family
    // solids on the December side of the limit. Check both transitions.
    for (const point of [[-116.1,-74],[-125.785,-69.082]]) {
      assert(world.base.blocked(...point) === mounted, "stale or missing solid " + point);
      assert(world.walkable(...point) === !mounted, "unexpected family clearance " + point);
    }
    if (site) {
      const tables = site.getObjectsByProperty("name","gregorio-terrace-table");
      assert(tables.length === 9, "dining groups");
      for (const table of tables) {
        const {x,y,z} = table.getWorldPosition(new T.Vector3());
        ray.ray.origin.set(x,y+.25,z);
        const hit = ray.intersectObjects(floors,false)[0];
        assert(hit && Math.abs(hit.point.y-y)<.001 && !world.walkable(x,z), "table " + [x,z]);
        for (const chair of table.children.filter(part => part.isGroup)) {
          const q = chair.getWorldPosition(new T.Vector3());
          assert(!world.walkable(q.x,q.z), "chair " + [q.x,q.z]);
        }
      }
    }
    const scene = new T.Scene(), update = groundPatch(scene);
    const stops = {};
    for (const [i,[street,path]] of Object.entries(routes).entries()) {
      const offset = [-.16,0,.16,.09][i];
      const a = 2.475+offset, b = 6.65+offset;
      // Out via one opening, through the aisle to the door and back down
      // the other. Reverse the entire loop without a reset.
      const loop = [at(b,-2.6),at(b,.9),at(6,.97),at(6,7.95),at(6,.97),
        at(a,.97),at(a,-2.6),at(b,-2.6)];
      const sides = i===0 ? [at(14,-2.7),at(14,10),at(14,-2.7),at(10,-3)] :
        i===1 ? [at(-2,-2.7),at(-2,7.5),at(-2,-2.7),at(10,-3)] : [];
      const route = [...path,[-121,-73],[-125,-76],[-130,-76],at(10,-3),...sides,
        ...(i%2 ? loop.reverse() : loop)];
      const p = new Player(world);
      p.teleport(...route[0],0,0);
      let samples = 0, worst = 0, jump = 0;
      for (const [x,z] of [...route.slice(1), ...route.slice(0,-1).reverse()]) {
        const distance = () => Math.hypot(x-p.x,z-p.z);

        for (let j=0; j<240 && distance()>.018; j++) {
          const last = world.groundY(p.x,p.z);
          const yaw = Math.atan2(x-p.x,p.z-z);
          p.update(1/30,{move:{x:0,y:Math.min(1,1.6*distance())},lookDX:yaw-p.yaw,lookDY:0,crouch:false,run:false},0);
          if (!insideBoundary(p.x,p.z)) {
            assert(mounted, "walked beyond unloaded setts");
            update(world,p.x,p.z);
            scene.updateMatrixWorld(true);
            const y = world.groundY(p.x,p.z);
            jump = Math.max(jump,Math.abs(y-last));
            ray.ray.origin.set(p.x,y+.5,p.z);
            const hit = ray.intersectObjects(floors,false)[0];
            assert(hit, "unsupported " + [p.x,p.z]);
            const back = ray.intersectObject(scene.getObjectByName("base-walk-ground"),false)[0];
            assert(!back || back.point.y < hit.point.y, "backing above paving " + [p.x,p.z]);
            worst = Math.max(worst,Math.abs(p.y-hit.point.y));
            samples++;
          }
        }
        if (distance()>.03) {
          assert(!mounted && x===-121 && z===-73, street+" blocked "+[p.x,p.z]+" toward "+[x,z]);
          break;
        }
      }
      if (mounted) {
        assert(samples > 500 && worst < .06 && jump < .09, street+" support "+[samples,worst,jump]);
        assert(Math.hypot(p.x-route[0][0],p.z-route[0][1]) < .03, street+" return");
      }
      stops[street] = {x:p.x,z:p.z,samples,worst,jump};
      console.log(street, JSON.stringify(stops[street]));
    }
    results.push({mounted,stops});
  }
  assert(JSON.stringify(results[0]) === JSON.stringify(results[2]), "remount changed the walk");
  return results;
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE });
  try {
    const page = await browser.newPage();
    page.on("console", m => { if (m.type() === "log") console.log(m.text()); });
    await page.route("**/gregorio-walk", r => r.fulfill({ contentType: "text/html", body: "<html></html>" }));
    await page.goto(process.env.PILOT_BASE + "/gregorio-walk");
    console.log(JSON.stringify(await page.evaluate(walk)));
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
