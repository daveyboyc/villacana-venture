// Run from the checkout root with a fresh output directory.
import { createServer } from "vite";
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";

const out = process.argv[2];
mkdirSync(out);
const server = await createServer({ server: { host: "127.0.0.1", port: 4768, strictPort: true, hmr: false, watch: null } });
await server.listen();
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
  env: { ...process.env, EGL_PLATFORM: "surfaceless", LIBGL_ALWAYS_SOFTWARE: "1", LP_NUM_THREADS: "3" },
  args: ["--use-gl=angle","--use-angle=gl-egl","--ignore-gpu-blocklist","--enable-gpu","--ozone-platform=headless","--no-sandbox"],
});
const report = { sha: execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim(), views: [], errors: [] };
const pose = [-134.610, 86.510, -8.70, -16.28];
const eye = 1.622984;
const site = "http://127.0.0.1:4768";
const portrait = { width: 753, height: 1295 };
const landscape = { width: 1200, height: 750 };
async function open(viewport, touch = false) {
  const page = await browser.newPage({ viewport, hasTouch: touch, isMobile: touch, deviceScaleFactor: 1 });
  page.setDefaultTimeout(900000);
  page.on("pageerror", e => { report.errors.push(e.message); console.error(e.message); });
  // Software Mesa spends minutes warming each world. Keep one page per
  // quality tier and advance one frozen frame per pose, as in independent/mesa.cjs.
  await page.addInitScript(() => {
    const next = window.requestAnimationFrame.bind(window);
    window.requestAnimationFrame = cb => {
      if (window.__pilot && cb.name === "loop") { window.runFrame = cb; return 0; }
      return next(cb);
    };
  });
  return page;
}
async function save(page, name, camera) {
  const data = await page.evaluate(() => {
    window.__pilot.pipeline.exposure.reset();
    window.runFrame(performance.now());
    return document.querySelector("#view").toDataURL("image/jpeg",.93);
  });
  writeFileSync(out + "/" + name + ".jpg", Buffer.from(data.split(",")[1],"base64"));
  report.views.push({ name, ...page.viewportSize(), ...camera });
  console.log(name, camera.position);
}
async function pilot(tier) {
  let light = "golden";
  const page = await open(portrait, tier === "performance");
  console.log(tier, light);
  await page.goto(site + "/afterlight?cam=H1&pose=" + pose + "&autostart=1&hud=0&q=" + tier + "&t=" + light);
  await page.waitForFunction(() => !!window.runFrame);
  async function view(name, target, height) {
    await page.evaluate(({ target, height }) => {
      const p = window.__pilot;
      const [x, z] = target;
      if (!p.world.walkable(x, z)) throw Error("Blocked " + target);
      if (height && (x !== p.player.x || z !== p.player.z)) throw Error("Fallback");
      // hud=0 freezes breathing. Restore the recorded eye Y on the saved views.
      p.player.teleport(...target, height);
      p.updateSections(true);
      p.player.apply(p.camera,0,0);
    }, { target, height });

    const actual = await page.evaluate(() => {
      const { camera, store } = window.__pilot;
      return { position: camera.position.toArray(), yaw: -camera.rotation.y * 180 / Math.PI,
        pitch: camera.rotation.x * 180 / Math.PI, fov: camera.fov, tier: store.value.quality, light: store.value.time };
    });
    const [x,y,z] = actual.position;
    assert(Math.hypot(x-target[0], z-target[1], actual.yaw-target[2], actual.pitch-target[3]) < 1e-5);
    if (height) assert(Math.abs(y-height) < 1e-6);
    assert.equal(actual.fov, page.viewportSize().width === portrait.width ? 78 : 62);
    assert.equal(actual.tier, tier);
    assert.equal(actual.light, light);
    await save(page, name, actual);
  }
  await view("note-" + tier + "-" + light, pose, eye);
  await view("control-" + tier + "-" + light, [...pose.slice(0,2),117.08,-19.03], eye);
  light = "midday";
  await page.evaluate(() => {
    const t = document.querySelector("#s-time");
    t.value = "midday";
    t.dispatchEvent(new Event("change"));
  });
  await view("note-" + tier + "-" + light, pose, eye);
  await view("control-" + tier + "-" + light, [...pose.slice(0,2),117.08,-19.03], eye);
  if (tier === "balanced") {
    report.probes = await page.evaluate(async () => {
      const { Raycaster, Vector3 } = await import("/node_modules/three/build/three.module.js");
      const { world } = window.__pilot;
      const wall = world.group.getObjectByName("architecture");
      const normal = new Vector3(2.35,0,4.02).normalize();
      const centre = new Vector3(-136.18,0,79.675);
      const at = (u,y,v) => centre.clone().add(new Vector3(-normal.z*u,y,normal.x*u)).addScaledVector(normal,v);
      const hits = (obj, from, dir, far) => new Raycaster(from,dir,0,far).intersectObject(obj,true)
        .map(h => [h.object.name, +h.distance.toFixed(5)]);
      const normalRays = [0.10,0.65,1.33,2.05,3.84].map(y => [y,hits(wall,at(-0.087,y,0.5),normal.clone().negate(),0.8)]);
      const from = new Vector3(-134.61,1.622984,86.51);
      const sightlines = [0.10,1.33].map(y => [y,hits(world.group,from,at(-0.087,y,0).sub(from).normalize(),7.5).slice(0,8)]);
      const privateSamples = [];
      for (const u of [-0.7,0,0.7]) for (const v of [0.2,0.8,1.4,2.0]) {
        const {x,z} = at(u,0,v);
        privateSamples.push([x,z,world.walkable(x,z)]);
      }
      return { normalRays, sightlines, privateSamples };
    });
    await page.setViewportSize(landscape);
    await page.evaluate(() => window.dispatchEvent(new Event("resize")));
    await view("west", [-138.05,84.9,19.7,2]);
    await view("east", [-131.9,86.55,-31.9,2]);
    await view("across", [-129.61,98.73,-19.04,2]);
    for (const [name, target] of [["H15",[-138.37,82.54,145,-6]],["H16",[-136.5,93,78,-11]]]) {
      await view(name,target);
    }
  }
  await page.close();
}
try {
  for (const tier of ["performance","balanced"]) await pilot(tier);
  assert.deepEqual(report.errors, []);
} finally {
  writeFileSync(out + "/observations.json", JSON.stringify(report,null,2) + "\n");
  await browser.close();
  await server.close();
}
