// Run against Vite or production. Use a new context so the visitor's settings and notes never change.
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { writeFileSync } from "node:fs";

const root = process.argv[2] ?? "http://127.0.0.1:4572/";
const touch = process.argv[3] === "touch";
const cam = "H15";
const url = new URL("afterlight?cam=" + cam + "&t=midday&q=performance", root);
const viewport = touch ? { width: 390, height: 754 } : { width: 768, height: 432 };
// Use the game's explicit render dimensions on software renderers. CSS and input stay at full size.
if (process.env.HALF_RES) {
  url.searchParams.set("w", String(viewport.width / 2));
  url.searchParams.set("h", String(viewport.height / 2));
}
const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE });
try {
  const page = await browser.newPage({ viewport, hasTouch: touch, isMobile: touch });
  page.setDefaultTimeout(600000);
  const cdp = await page.context().newCDPSession(page);
  const errors = [];
  page.on("pageerror", e => { console.error(e.message); errors.push(e.message); });
  const prefix = (touch ? "touch-" : "keys-") + cam;
  const evidence = { viewport, browser: browser.version(), path: url.search, errors, shots: {} };
  const wait = () => page.waitForFunction(() => window.__pilot?.frames >= 3);
  const pose = () => page.evaluate(() => {
    const { player, camera, store } = window.__pilot;
    return [player.x, player.z, player.yaw, player.pitch, camera.fov, store.value.quality, store.value.time];
  });
  const shot = async label => {
    const state = { pose: await pose(), status: await page.locator("#area-status").isVisible() ? await page.innerText("#area-status") : null };
    console.log(label, state);
    evidence.shots[label] = state;
    if (process.env.SHOTS) {
      const file = process.env.SHOTS + "/" + prefix;
      await page.screenshot({path: file + "-" + label + ".jpg", quality: 84});
      writeFileSync(file + ".json", JSON.stringify(evidence,null,2) + "\n");
    }
  };
  const activate = async locator => touch ? locator.tap() : locator.press("Enter");
  const badge = page.locator("#area-status");
  const clear = () => page.evaluate(() => {
    const a = document.querySelector("#area-status").getBoundingClientRect();
    const overlap = Array.from(document.querySelectorAll(".hud-top,#stick,#btn-crouch,#btn-run,#pn-capture,#pn-open-drawer")).filter(e => {
      const b = e.getBoundingClientRect();
      return b.width && b.height && b.left < a.right && a.left < b.right && a.top < b.bottom && a.bottom > b.top;
    });
    return a.width > 0 && a.top >= 0 && a.left >= 0 && a.right <= innerWidth && a.bottom <= innerHeight && !overlap.length;
  });
  await page.goto(url.href, {waitUntil:"domcontentloaded"});
  await wait();
  assert.equal(await badge.isVisible(), false);
  await shot("default");
  await activate(page.locator("#btn-pause"));
  await page.locator("#t-coverage").check();
  await activate(page.locator("#panel-close"));
  await badge.waitFor();
  await page.waitForFunction(() => document.querySelector("#area-access")?.getAttribute("href")?.includes("#"));
  await shot("enabled");
  assert.ok(await clear(), "Area display overlaps a control");
  for (const layer of ["access","finish"]) {
    const before = await pose();
    const link = page.locator("#area-" + layer);
    const target = new URL(await link.getAttribute("href"),url);
    assert.equal(target.searchParams.get("layer"),layer);
    assert.equal(target.hash, "#elena");
    await activate(link);
    const frame = page.frameLocator("#area-map iframe");
    await frame.locator("#map a").first().waitFor();
    assert.equal(await frame.locator("#layer").inputValue(),layer);
    assert.equal(await frame.locator("#area").inputValue(),target.hash.slice(1));
    await shot(layer);
    if (layer === "access") await activate(frame.locator("#return"));
    else await page.keyboard.press("Escape");
    await page.locator("#area-map").waitFor({state:"hidden",timeout:30000});
    await page.locator("#area-map iframe").waitFor({state:"detached",timeout:30000});
    await page.waitForFunction(id => document.activeElement?.id === id, "area-" + layer,{timeout:30000});
    console.log("Resumed from",layer);
    assert.deepEqual(await pose(),before);
  }
  console.log("Note control",await page.locator("#pn-capture").isVisible());
  await activate(page.locator("#pn-capture"));
  await page.locator("#pn-cancel").waitFor();
  assert.equal(await badge.isVisible(),false);
  console.log("Note opened");
  await activate(page.locator("#pn-cancel"));
  await badge.waitFor();
  console.log("Reloading");
  await page.reload({waitUntil:"domcontentloaded"});
  await wait();
  await badge.waitFor();
  await page.waitForFunction(() => document.querySelector("#area-access")?.hash);
  await shot("reload");
  const start = await pose();
  for (const forward of [true,false]) {
    const key = forward ? "w" : "s";
    const r = await page.locator("#stick").boundingBox();
    if (touch) await cdp.send("Input.dispatchTouchEvent",{type:"touchStart", touchPoints:[{x:r.x+r.width*.5,y:r.y+r.height*(forward?.08:.92)}]});
    else await page.keyboard.down(key);
    const samples = await page.evaluate(async ([start,forward]) => {
      const trace = [];
      for (let i=0;i<65;i++) {
        await new Promise(requestAnimationFrame);
        const { player:p, world, frames } = window.__pilot;
        const d = Math.hypot(p.x-start[0],p.z-start[1]);
        trace.push({frames,x:p.x,z:p.z,d,area:document.querySelector("#area-access").hash,valid:world.walkable(p.x,p.z)});
        // H15 slides around the gatepost. Stop on returning to the start line,
        // even if sliding leaves the walker a few centimetres to one side.
        const along = (p.x-start[0])*Math.sin(start[2]) - (p.z-start[1])*Math.cos(start[2]);
        if (forward ? along >= 3.3 : along <= .2) break;
      }
      return trace;
    },[start,forward]);
    if (touch) await cdp.send("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[]});
    else await page.keyboard.up(key);
    const label = forward ? "out" : "back";
    evidence[label] = samples;
    await page.waitForFunction(() => window.__pilot.player.speed < .01);
    await shot(label);
    assert.ok(samples.every(s=>s.valid));
    const areas = [...new Set(samples.map(s=>s.area))];
    assert.equal(areas.length,2);
    assert.equal(areas.at(-1), forward ? "#middle-pool" : "#elena");
    if (!forward) assert.ok(samples.at(-1).d < .6);
  }
  await page.goto(url.href + "&hud=0",{waitUntil:"domcontentloaded"});
  await wait();
  await shot("clean");
  assert.equal(await badge.isVisible(),false);
  assert.equal(await page.locator("#pn-capture").isVisible(),false);
  assert.deepEqual(await pose(),start);
  assert.deepEqual(errors,[]);
  console.log("PASS",prefix);
} finally {
  await browser.close();
}
