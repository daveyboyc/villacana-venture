// Diagnostic for play-notes j5q0. Run against Vite. No assertion about real-world access.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const out = process.argv[2];
const pose = [-145.313, 72.647, 48.33, -12.20];
const base = process.env.PILOT_BASE || "http://127.0.0.1:4722";

async function replay(browser, touch) {
  // Match the portrait image and its 78° lens. The note's 420×372 viewport
  // field describes a landscape crop and would load the 62° lens.
  const viewport = touch ? { width: 420, height: 722 } : { width: 720, height: 405 };
  const page = await browser.newPage({ viewport, hasTouch: touch, isMobile: touch });
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("console", m => { if (m.text().includes("Shader Error")) errors.push(m.text()); });
  page.setDefaultTimeout(180000);
  await page.goto(base + "/afterlight?cam=X3C&pose=" + pose.join(",") + "&q=performance&autostart=1&t=midday");
  await page.waitForFunction(() => window.__pilot?.frames >= 2, undefined, { timeout: 420000 });
  const frames = n => page.evaluate(n => new Promise(resolve => {
    const tick = () => --n > 0 ? requestAnimationFrame(tick) : resolve();
    requestAnimationFrame(tick);
  }), n);
  const inspect = () => page.evaluate(async () => {
    const { camera, player, world, store } = window.__pilot;
    const { Raycaster, Vector3 } = await import("/node_modules/three/build/three.module.js");
    const ray = new Raycaster(camera.position, camera.getWorldDirection(new Vector3()));
    const hit = ray.intersectObject(world.arch.group, true)[0];
    const xyz = v => v.toArray().map(n => +n.toFixed(4));
    return {
      position: xyz(camera.position), direction: xyz(ray.ray.direction),
      fov: camera.fov, time: store.value.time, tier: store.value.quality,
      onPath: world.walkable(player.x, player.z), ground: world.groundY(player.x, player.z),
      architecture: hit && { name: hit.object.name, point: xyz(hit.point),
        walkable: world.walkable(hit.point.x, hit.point.z) }
    };
  });
  const start = await inspect();
  console.error(touch ? "touch" : "desktop", start);
  const [x,,z] = start.position;
  assert(Math.hypot(x-pose[0], z-pose[1]) < .02 && start.onPath, "Fallback camera");
  assert.equal(start.fov, touch ? 78 : 62);
  const hit = start.architecture;
  assert(hit && !hit.walkable, "The private hall must stay closed");
  const [hx,,hz] = hit.point;
  assert(Math.hypot(hx-x,hz-z) > 4.55, "Original portrait ray stops before the doors");

  // Each original ray should now enter the recess, while the house stays closed.
  const reveal = await page.evaluate(async () => {
    const {world} = window.__pilot;
    const {Raycaster,Vector3} = await import("/node_modules/three/build/three.module.js");
    const {lanePoint,SOUTH_LANE} = await import("/src/pilot/scene/site.ts");
    const {p,d} = lanePoint(SOUTH_LANE,16.46);
    const at = (s,o) => [p[0]+d[0]*s+d[1]*o,p[1]+d[1]*s-d[0]*o];
    const ray = (s,o,y,v) => {
      const [x,z] = at(s,o);
      const h = new Raycaster(new Vector3(x,y,z),new Vector3(...v))
        .intersectObject(world.arch.group,true)[0];
      return h && {distance:h.distance, name:h.object.name};
    };
    return {
      faces: [-1.35,-1,0,1,1.35].map(s=>ray(s,0,1.2,[d[1],0,-d[0]])?.distance),
      floor: [.76,1,1.35,1.85,2.5,4.7,5.9,6.75].map(o=>ray(0,o,.5,[0,-1,0])),
      returns: [-1,1].map(sign=>ray(0,1.24,1.2,[sign*d[0],0,sign*d[1]])?.distance),
      ceiling: [1.35,2.5,3.7,5.9,6.75].map(o=>ray(0,o,1,[0,1,0])?.distance),
      doors: [-1,1].map(sign=>ray(0,3.7,1.2,[sign*d[0],0,sign*d[1]])),
      lintels: [-1,1].map(sign=>ray(1.4*sign,3.7,1,[0,1,0])),
      mat: ray(0,3.7,.5,[0,-1,0]),
      private: !world.walkable(-143.6,71.2) && [.76,1,1.35,1.85,2.5,4.7,5.9,6.75].every(o=>!world.walkable(...at(0,o)))
    };
  });
  assert(reveal.faces.every((v,i)=>i===0 || i===4 ? Math.abs(v-.88)<.01 : Math.abs(v-6.8)<.01));
  assert(reveal.floor.every(h=>h?.name==="elena-25-hall" && Math.abs(h.distance-.494)<.001));
  assert(reveal.returns.every(v=>Math.abs(v-1.35)<.01));
  assert(reveal.ceiling.every(v=>Math.abs(v-1.65)<.01) && reveal.private);
  assert(reveal.doors.every(h=>h?.distance>1.45 && h.distance<1.61));
  assert(reveal.lintels.every(h=>h?.name==="elena-25-hall" && Math.abs(h.distance-1.266)<.001));
  assert(reveal.mat?.name==="doormats" && Math.abs(reveal.mat.distance-.482)<.001);
  const views = {};
  if (touch && out) {
    await page.evaluate(() => document.body.classList.add("nohud"));
    for (const light of ["midday", "golden"]) {
      await page.evaluate(t => {
        const select = document.getElementById("s-time");
        select.value = t;
        select.dispatchEvent(new Event("change"));
      }, light);
      await frames(3);
      views[light] = await inspect();
      await page.screenshot({ path: path.join(out, light+".jpg"), quality: 90 });
    }
    await page.evaluate(() => document.body.classList.remove("nohud"));
  }
  const cdp = await page.context().newCDPSession(page);
  const stick = touch && await page.locator("#stick").boundingBox();
  // Turn once from the saved spot to follow the open lane toward H15.
  await page.evaluate(() => { window.__pilot.player.yaw = 148.27 * Math.PI / 180; });
  const legs = [];
  for (const forward of [true, false]) {
    const key = forward ? "w" : "s";
    if (touch) await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [
      { x: stick.x + stick.width/2, y: stick.y + stick.height * (forward ? .18 : .82) }
    ] });
    else await page.keyboard.down(key);
    await page.waitForFunction(({ forward, z }) => {
      const dz = window.__pilot.player.z - z;
      return forward ? dz > 1.5 : dz < .15;
    }, { forward, z });
    if (touch) await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    else await page.keyboard.up(key);
    await frames(4);
    const end = await inspect();
    assert(end.onPath && Math.abs(end.ground) < .01);
    legs.push(end.position);
  }
  assert(Math.hypot(legs[1][0]-x, legs[1][2]-z) < 1, "Failed to return along lane");
  if (out && !touch) {
    await page.evaluate(() => document.body.classList.add("nohud"));
    for (const [name, sign] of [["from-junction", -1], ["from-pool", 1]]) {
      await page.evaluate(({ x, z, sign, hx, hz }) => {
        const { player, world } = window.__pilot;
        const a = x + sign * 3 * .5261, b = z + sign * 3 * .8504;
        if (!world.walkable(a, b)) throw Error("Approach blocked");
        player.teleport(a, b, Math.atan2(hx-a, b-hz) * 180 / Math.PI, -10);
      }, { x, z, sign, hx, hz });
      await frames(3);
      views[name] = await inspect();
      await page.screenshot({ path: path.join(out, name+".jpg"), quality: 90 });
    }
  }
  assert.deepEqual(errors, []);
  await page.close();
  return { viewport, start, reveal, views, legs, errors };
}

(async () => {
  if (out) fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/chromium",
    args: process.env.MESA === "1"
      ? ["--use-gl=angle", "--use-angle=gl-egl", "--ignore-gpu-blocklist", "--disable-software-rasterizer", "--no-sandbox"]
      : ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox"]
  });
  try {
    for (const touch of [true, false]) {
      const result = await replay(browser, touch);
      console.log(JSON.stringify(result));
    }
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
