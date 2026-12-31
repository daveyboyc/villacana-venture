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
      find("gregorio-luz-margin"), find("north-lanes-ground"), find("ground")]);
    const drawn = [], x3 = find("X3");
    group.traverseVisible(m => {
      if (m.isMesh && (floors.has(m) || (m.parent === x3 && !m.castShadow))) drawn.push(m);
    });
    const visible = m => !m || (m.visible && visible(m.parent));
    function probe(x, z) {
      update(world, x, z);
      scene.updateMatrixWorld(true);
      const y = world.groundY(x,z);
      // X3 batches by material. Start below overhangs and include the
      // separately mounted aerial only when its ancestors are visible.
      ray.ray.origin.set(x, y + .5, z);
      const meshes = drawn.filter(visible);
      scene.traverseVisible(m => { if (m.isMesh) meshes.push(m); });
      const hit = ray.intersectObjects(meshes, false)[0];
      assert(hit && world.walkable(x,z), "unsupported " + [x,z]);
      return { surface: hit.object.name, y, hit: hit.point.y, gap: Math.abs(y - hit.point.y) };
    }
    const exact = [
      [-113.3,-71.4,1.3085,"base-walk-ground"], [-119,-70,1.355,"base-walk-ground"],
      [-120,-70,1.37,"gregorio-driveway-forecourt"], [-112.4,-75.3,1.2825,"calle-de-la-luz-road"],
      [-113.338,-71.347,1.31,"base-walk-ground"], [-109,-73,.73,"gregorio-luz-margin"]
    ].map(([x,z,y,surface]) => {
      const p = probe(x,z);
      assert(p.gap < .045 && Math.abs(p.y - y) < .002 && p.surface === surface, "ground " + [x,z,p.surface,p.gap]);
      return p.hit;
    });

    const route = [[-117,-68],[-120,-70],[-119,-70],[-115,-69],[-113.338,-71.347],
      [-112.4,-75.3],[-113.3,-71.4],[-115,-69],[-113,-70],[-110,-70],[-111.8,-63.5],
      [-111.8,-61.4],[-107.8,-61.9],[-111.8,-61.4],[-111.8,-63.5],[-107,-69],[-106,-74.5]];
    const player = new Player(world);
    player.teleport(...route[0],310,4);
    const input = { move: new T.Vector2(), lookDX: 0, lookDY: 0, run: false, crouch: false };
    let worst = 0;
    for (const [x,z] of [...route, ...route.slice(0,-1).reverse()]) {
      const distance = () => Math.hypot(player.x - x, player.z - z);
      for (let i = 0; i < 400 && distance() > .01; i++) {
        player.yaw = Math.atan2(x - player.x, player.z - z);
        input.move.y = Math.min(1, distance() * 1.5);
        player.update(1/30, input, 0);
        if (i % 3 === 0) {
          const { gap } = probe(player.x, player.z);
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
    return { exact, worst, overlaps, min };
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
    console.log(await page.evaluate(check));
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
