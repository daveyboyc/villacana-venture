// PILOT_BASE=http://127.0.0.1:4640 node scripts/coverage/gregorio.cjs
// Probe the actual performance world without needing the phone shader warm-up.
const { chromium } = require("playwright");

async function check() {
  const T = await import("/node_modules/.vite/deps/three.js");
  const { measureWorld } = await import("/scripts/boundary_world.ts");
  const { world } = await measureWorld("elena");
  const { group, base } = world;
  const assert = (ok, message) => { if (!ok) throw Error(message); };
  await base.mount();
  await base.mount();
  group.updateMatrixWorld(true);
  const find = name => group.getObjectByName(name);
  const site = find("gregorio-exterior");
  assert(site, "missing exterior");
  for (const [name, count] of Object.entries({
    "gregorio-restaurant": 1, "gregorio-main-body": 1, "gregorio-outbuilding-part1": 1,
    "gregorio-terrace-slab": 1, "gregorio-terrace-ramp": 2, "gregorio-terrace-table": 9,
    "gregorio-monument-sign": 1, "gregorio-driveway-forecourt": 1,
    "gregorio-sw-raised-lawn": 1, "gregorio-ne-lawn-island": 1, "calle-de-la-luz-barrier": 1
  })) assert(group.getObjectsByProperty("name", name).length === count, name);

  const ray = new T.Raycaster();
  ray.ray.direction.set(0, -1, 0);
  const surfaces = find("X3").children.filter(m => m.isMesh && m.material === find("ground").material);
  surfaces.push(...["north-lanes-ground", "gregorio-sw-raised-lawn", "gregorio-ne-lawn-island",
    "gregorio-driveway-forecourt", "calle-de-la-luz-road", "gregorio-terrace-slab"].map(find));
  function support(x, z) {
    ray.ray.origin.set(x, 30, z);
    return ray.intersectObjects(surfaces, false)[0];
  }
  const roots = new Map();
  site.traverse(o => {
    if (o.name === "gregorio-terrace-table") {
      const { x, y, z } = o.getWorldPosition(new T.Vector3());
      const hit = support(x, z);
      assert(hit.object.name === "gregorio-terrace-slab" && Math.abs(y - hit.point.y) < .001, "table support");
    }
    if (!o.isInstancedMesh) return;
    o.geometry.computeBoundingBox();
    for (let i = 0; i < o.count; i++) {
      const matrix = new T.Matrix4();
      o.getMatrixAt(i, matrix);
      matrix.premultiply(o.matrixWorld);
      const { x, z } = new T.Vector3().setFromMatrixPosition(matrix);
      const key = [x.toFixed(2), z.toFixed(2)].join();
      const y = o.geometry.boundingBox.clone().applyMatrix4(matrix).min.y;
      if (!roots.has(key) || roots.get(key).y > y) roots.set(key, { x, y, z });
    }
  });
  assert(roots.size === 9, "additional plant anchors");
  const gaps = [];
  for (const { x, y, z } of roots.values()) {
    const hit = support(x,z);
    const gap = y - hit.point.y;
    assert(Math.abs(gap) < .04 && !world.walkable(x,z), "root " + [x,y,z,gap]);
    gaps.push(gap);
  }
  const publicSide = [[-96,-78.8], [-106,-74.5], [-109,-73], [-107.8,-61.9], [-117,-68], [-115,-69]];
  const restricted = [[-130,-76], [-138,-80], [-134,-82], [-142,-94], [-112.9,-78.55], [-139.07,-78.57], [-135.36,-80.49]];
  for (const [x,z] of publicSide) assert(world.walkable(x,z), "road " + [x,z]);
  for (const [x,z] of restricted) assert(!world.walkable(x,z), "private " + [x,z]);
  assert(base.blocked(-125.785,-69.082), "camper arrow");
  assert(base.blocked(-126,-69.2), "camper arrow shoulder clearance");
  assert(world.floorAbove(-130,-76) !== undefined, "missing paving cover");
  const { Player } = await import("/src/pilot/camera/player.ts");
  const { groundPatch } = await import("/src/pilot/groundPatch.ts");
  function approach() {
    group.updateMatrixWorld(true);
    assert(group.getObjectsByProperty("name", "gregorio-exterior").length === 1, "duplicate site");
    const scene = new T.Scene();
    const update = groundPatch(scene);
    const floors = new Set([find("gregorio-driveway-forecourt"), find("calle-de-la-luz-road"),
      ...group.getObjectsByProperty("name","gregorio-luz-margin"), find("gregorio-luz-shoulder"), find("gregorio-ne-lawn-island"),
      find("gregorio-sw-raised-lawn"), find("north-lanes-ground"), find("ground")]);
    const drawn = [], x3 = find("X3");
    group.traverseVisible(m => {
      if (m.isMesh && (floors.has(m) || (m.parent === x3 && !m.castShadow))) drawn.push(m);
    });
    const visible = m => !m || (m.visible && visible(m.parent));
    function probe(x, z, feet) {
      update(world, x, z);
      scene.updateMatrixWorld(true);
      const y = world.groundY(x,z);
      // X3 batches by material. Start below overhangs and include the
      // separately mounted aerial only when its ancestors are visible.
      ray.ray.origin.set(x, (feet ?? y) + .5, z);
      const meshes = drawn.filter(m => visible(m) && m.material.visible !== false);
      scene.traverseVisible(m => { if (m.isMesh) meshes.push(m); });
      const hit = ray.intersectObjects(meshes, false)[0];
      assert(hit && world.walkable(x,z), "unsupported " + [x,z]);
      return { surface: hit.object.name, y, hit: hit.point.y, gap: Math.abs(y - hit.point.y) };
    }
    const exact = [
      [-113.3,-71.4,1.3085,"base-walk-ground"], [-119,-70,1.355,"base-walk-ground"],
      [-120,-70,1.37,"gregorio-driveway-forecourt"], [-112.4,-75.3,1.2825,"calle-de-la-luz-road"],
      [-113.338,-71.347,1.31,"base-walk-ground"], [-109,-73,.73,"gregorio-luz-margin"],
      [-110.7,-73.1,.699,"calle-de-la-luz-road"], [-110.7115,-73.1273,.6983,"calle-de-la-luz-road"],
      [-110.49,-72.58,.7126,"gregorio-luz-margin"], [-109.4,-71.3,.85346,"gregorio-luz-margin"],
      [-109.375,-71.3,.85394,"gregorio-luz-margin"], [-109.365,-71.31,.854,"gregorio-luz-margin"],
      [-109.4,-71.275,.85398,"gregorio-luz-margin"],
      [-111.375,-74.325,1.04542,"calle-de-la-luz-road"], [-110.775,-74.325,.77612,"calle-de-la-luz-road"],
      [-110.375,-75.475,1.17906,"calle-de-la-luz-road"], [-110.1,-75.85,1.03717,"calle-de-la-luz-road"],
      [-110.1,-75.55,.90356,"calle-de-la-luz-road"], [-109.65,-71.275,.99037,"gregorio-luz-margin"],
      [-109.975,-71.25,1.12388,"gregorio-luz-margin"], [-110,-70.925,.85553,"gregorio-luz-margin"],
      [-110.9,-70.1,.86181,"gregorio-luz-margin"], [-110.5,-71.375,1.33812,"gregorio-luz-margin"]
    ].map(([x,z,y,surface]) => {
      const p = probe(x,z);
      assert(p.gap < .045 && Math.abs(p.y - y) < .002 && p.surface === surface, "ground " + [x,z,p.surface,p.gap]);
      return { x, z, support: p.hit, signed: p.hit - p.y };
    });

    const island = find("gregorio-ne-lawn-island");
    for (const [x,z] of [[-116.1,-74],[-116.1363,-74.0191]]) {
      ray.ray.origin.set(x,10,z);
      assert(visible(island) && ray.intersectObject(island,false).length && base.blocked(x,z) &&
        !world.walkable(x,z), "entered raised bed " + [x,z]);
    }
    const input = { move: new T.Vector2(), lookDX: 0, lookDY: 0, run: false, crouch: false };
    // Reach the narrow band from both sides through real movement.
    // Settle much closer than a normal waypoint tolerance at this join.
    const edge = new Player(world);
    const crossing = [[-110.7,-73.1],[-111.375,-74.325],[-110.775,-74.325],[-110.7,-73.1],
      [-109.65,-71.275],[-109.4,-71.3],[-108.1,-70.6]];
    const returns = [[-110.7,-73.1],[-111.385,-74.3],[-110.3625,-75.4775],[-110.3975,-75.4575],
      [-110.775,-74.325],[-110.7,-73.1],[-109.635,-71.265],[-109.63,-71.265],[-109.365,-71.3075],[-108.1,-70.6]];
    for (const path of [crossing,returns]) {
      edge.teleport(...path[0],0,0);
      for (const [x,z] of [...path.slice(1), ...path.slice(0,-1).reverse()]) {
        const remaining = () => Math.hypot(edge.x-x, edge.z-z);
        for (let i = 0; i < 400 && (remaining() > .0000005 || edge.speed > .000001); i++) {
          edge.yaw = Math.atan2(x-edge.x,edge.z-z);
          input.move.y = Math.min(1,remaining()*1.5);
          edge.update(1/30,input,0);
          if (i%6 === 0 && edge.speed > .01) {
            const p = probe(edge.x,edge.z);
            assert(p.gap < .055, "moving across Luz " + [edge.x,edge.z,p.gap]);
          }
        }
        input.move.y = 0;
        for (let i = 0; i < 40; i++) edge.update(1/30,input,0);
        const p = probe(edge.x,edge.z);
        assert(remaining() < .000001 && Math.abs(edge.y-p.hit) < .01, "Luz edge " + [edge.x,edge.z,p.gap]);
      }
    }
    // Exact return timing matters. Two approaches to a decimal point
    // on the entrance edge can settle on opposite sides in binary64.
    const straight = [[-110.7,-73.1],[-109.39999,-71.275],[-109.631,-71.26325],
      [-109.646,-71.2495],[-109.986845,-70.93712375],[-110.611845,-70.6640770833],
      [-110.901845,-70.09824375],[-111.91764,-69.76716],[-111.93264,-69.75341],
      [-111.93564,-69.75066],[-112.28088,-69.72855]];
    const margins = [];
    edge.teleport(...straight[0],0,0);
    for (const [x,z] of [...straight.slice(1), ...straight.slice(0,-1).reverse()]) {
      for (let i=0; i<280; i++) {
        edge.yaw = Math.atan2(x-edge.x,edge.z-z);
        input.move.y = Math.min(1,1.6*Math.hypot(x-edge.x,z-edge.z));
        edge.update(1/30,input,0);
      }
      input.move.y = 0;
      for (let i=0; i<40; i++) edge.update(1/30,input,0);
      const p = probe(edge.x,edge.z,edge.y);
      const mm = (p.hit-edge.y)*1000;
      assert(Math.hypot(x-edge.x,z-edge.z)<1e-9 && Math.abs(mm)<40, "straight return " + [x,z,mm]);
      margins.push({ x:edge.x, z:edge.z, mm, surface:p.surface });
    }
    // Aim for the same footprint as the review, then reverse out without
    // teleporting. A blocked waypoint alone would miss a walk-through.
    const toe = new Player(world);
    toe.teleport(-115.42,-73.04,0,0);
    input.move.y = 1;
    for (let i = 0; i < 60; i++) {
      toe.yaw = Math.atan2(-116.1-toe.x, toe.z+74);
      toe.update(1/30, input, 0);
      assert(probe(toe.x,toe.z).gap < .055, "island approach");
    }
    assert(Math.hypot(toe.x+116.1,toe.z+74) > .2, "inside island");

    for (let i = 0; i < 90; i++) {
      toe.yaw = Math.atan2(-114.9-toe.x,toe.z+72.8);
      input.move.y = Math.min(1, Math.hypot(toe.x+114.9,toe.z+72.8));
      toe.update(1/30, input, 0);
      assert(probe(toe.x,toe.z).gap < .055,"island return");
    }
    assert(Math.hypot(toe.x+114.9,toe.z+72.8) < .04, "trapped at retaining toe");

    const route = [[-117,-68],[-120,-70],[-119,-70],[-115,-69],[-114.9,-72.8],[-115.42,-73.04],
      [-115,-72.7],[-115,-69],[-113.338,-71.347],
      [-112.4,-75.3],[-110.246,-77.061],[-110.7,-73.1],[-110.49,-72.58],[-109,-73],
      [-110.49,-72.58],[-110.7,-73.1],[-112.4,-75.3],[-113.3,-71.4],[-115,-69],[-113,-70],[-110,-70],[-111.8,-63.5],
      [-111.8,-61.4],[-107.8,-61.9],[-111.8,-61.4],[-111.8,-63.5],[-107,-69],[-106,-74.5]];
    const player = new Player(world);
    player.teleport(...route[0],310,4);
    let worst = 0, lowest = Infinity, highest = -Infinity, samples = 0;
    for (const [x,z] of [...route, ...route.slice(0,-1).reverse()]) {
      const distance = () => Math.hypot(player.x - x, player.z - z);
      for (let i = 0; i < 400 && distance() > .01; i++) {
        player.yaw = Math.atan2(x - player.x, player.z - z);
        input.move.y = Math.min(1, distance() * 1.5);
        player.update(1/30, input, 0);
        if (i % 3 === 0) {
          const { gap, hit, y } = probe(player.x, player.z);
          lowest = Math.min(lowest,hit-y);
          highest = Math.max(highest,hit-y);
          samples++;
          // Beyond the apron the 1 m backing interpolates the stepped X3
          // transition. Compare that short crossing separately against main.
          const transition = player.x > -112 && player.x < -110 && Math.abs(player.z + 70) < .1;
          assert(gap < (transition ? .15 : .06), "moving " + [player.x, player.z, gap]);
          worst = Math.max(worst, gap);
        }
      }
      input.move.y = 0;
      for (let i = 0; i < 40; i++) player.update(1/30, input, 0);
      const p = probe(player.x,player.z);
      assert(distance() < .04 && Math.abs(p.hit - player.y) < .055, "walk " + [x,z,player.x,player.z,p.gap]);
    }
    update(world,-117,-68);
    const back = scene.getObjectByName("base-walk-ground");
    const setts = find("gregorio-driveway-forecourt");
    assert(visible(back) && visible(setts), "hidden ground");
    let overlaps = 0, min = Infinity;
    for (let i = -1400; i <= -1150; i++) for (let j = -880; j <= -680; j++) {
      ray.ray.origin.set(i/10, 10, j/10);
      const paving = ray.intersectObject(setts, false)[0];
      if (!paving) continue;
      const aerial = ray.intersectObject(back, false)[0];
      if (!aerial) continue;
      min = Math.min(min, paving.point.y - aerial.point.y);
      overlaps++;
    }
    assert(overlaps > 20000 && min > .01, "sett cover " + [overlaps,min]);
    return { exact, margins, worst, lowest, highest, samples, overlaps, min };
  }
  const first = approach();
  base.leave();
  assert(!find("gregorio-exterior") && world.floorAbove(-130,-76) === undefined, "stale after leaving");
  await base.mount();
  const second = approach();
  assert(JSON.stringify(first) === JSON.stringify(second), "remount changed ground");
  base.leave();
  return { publicSide, restricted, gaps, first, second };

}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE });
  try {
    const page = await browser.newPage();
    await page.route("**/gregorio-test", r => r.fulfill({ contentType: "text/html", body: "<html></html>" }));
    await page.goto(process.env.PILOT_BASE + "/gregorio-test");
    console.log(JSON.stringify(await page.evaluate(check), null, 2));
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
