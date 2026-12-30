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
  const restricted = [[-130,-76], [-138,-80], [-134,-82], [-142,-94]];
  for (const [x,z] of publicSide) assert(world.walkable(x,z), "road " + [x,z]);
  for (const [x,z] of restricted) assert(!world.walkable(x,z), "private " + [x,z]);
  assert(base.blocked(-125.785,-69.082), "camper arrow");
  assert(base.blocked(-126,-69.2), "camper arrow shoulder clearance");
  assert(world.floorAbove(-130,-76) !== undefined, "missing paving cover");
  base.leave();
  assert(!find("gregorio-exterior"), "stale Gregorio after leaving");
  return { publicSide, restricted, gaps };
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
