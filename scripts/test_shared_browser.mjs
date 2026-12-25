import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
import { mkdirSync, readFileSync } from "node:fs";

// Fail if a future renderer adds a wall source unseen by the free camera.
const model = readFileSync("src/slice.ts","utf8"), areas = readFileSync("src/slice-areas.ts","utf8");
const camera = readFileSync("src/roam-camera.ts","utf8");
const factories = model.slice(model.indexOf("const buildingParts ="),model.indexOf("const start = centroid(pool.ring)")) + areas.slice(areas.indexOf("AREA_MODULES"),areas.indexOf("\n];"));
const rings = [...new Set(factories.match(/\b\w+(?:Rings|GroundParts)(?=\()/g))].filter((name)=>name!=="registeredAreaSolidRings");
assert.ok(rings.length>35);
for (const name of rings) assert.ok(camera.includes(name+"("),"Missing camera source "+name);

const server = await preview({preview:{host:"127.0.0.1",port:0,strictPort:false},logLevel:"error"});
const browser = await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
  args:["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]});
try {
  const base = "http://127.0.0.1:"+server.httpServer.address().port+"/";
  const page = await browser.newPage({viewport:{width:900,height:544},deviceScaleFactor:.85});
  const errors = [];
  page.on("pageerror",e=>{console.error(e.message);errors.push(e.message);});
  page.on("console",m=>{if (m.type()==="error" && m.text().includes("Shader")) errors.push(m.text());});
  await page.route(/\/(pilot\.html|afterlight)(\?|$)/,r=>{ errors.push("Roam tried to load a pilot resource");return r.abort(); });
  page.setDefaultTimeout(300000);
  const out = "layout-checks.local/shared/";
  mkdirSync(out,{recursive:true});
  await page.goto(base+"?view=map&area=elena-north");
  const roam = page.locator("#view-roam");
  await page.waitForFunction(()=>document.querySelector("#view-roam").href.endsWith("cam=H1"));
  await page.goto((await roam.evaluate(el=>el.href)).replace("/afterlight","/shared.html"));
  await page.waitForURL("**/shared.html?cam=H1");
  const ready = light=>page.waitForFunction(light=>{
    const state = document.querySelector("#resort")?.contentDocument?.querySelector("#scene")?.dataset;
    return state?.ready==="true" && state?.roamPose && state.light===light && state.finish===(light==="afterlight" ? light : "none");
  },light);
  const pose = ()=>page.evaluate(()=>{
    const {x,z,yaw,pitch,eye} = window.readRoamCamera();
    return [x,z,yaw,pitch,eye];
  });
  await ready("afterlight");
  assert.equal(await page.locator("iframe").count(),1);
  assert.ok(await page.evaluate(()=>!window.roamQA));
  const initial = await pose();
  assert.deepEqual(initial.slice(0,2),[-155.33,38.82]);
  await page.evaluate(()=>window.originalCanvas=document.querySelector("#resort").contentDocument.querySelector("#scene"));
  console.log("Loaded shared Calle Elena",initial);
  await page.screenshot({path:out+"afterlight.png"});
  await page.keyboard.press("v");
  await ready("daylight");
  assert.deepEqual(await pose(),initial);
  assert.equal(new URL(page.url()).searchParams.get("mode"),"model");
  await page.screenshot({path:out+"model.png"});
  console.log("Captured both lights");
  await page.keyboard.down("w");
  await page.waitForFunction(x=>window.readRoamCamera().x < x-.05,initial[0]);
  await page.keyboard.up("w");
  const moved = await pose();
  await page.locator("#afterlight").click();
  await ready("afterlight");
  assert.deepEqual((await pose()).slice(0,4),moved.slice(0,4));
  assert.equal(new URL(page.url()).searchParams.get("mode"),null);
  await page.mouse.move(464,225);
  await page.mouse.down();
  await page.mouse.move(510,279);
  await page.mouse.up();
  assert.notEqual((await pose())[2],moved[2]);
  await page.locator("#sound").click();
  assert.equal(await page.locator("#sound").getAttribute("aria-pressed"),"true");
  await page.locator("#sound").click();
  await page.locator("#reset").click();
  assert.deepEqual(await pose(),initial);
  await page.selectOption("#start","J2");
  assert.deepEqual((await pose()).slice(0,2),[-37.16,135.38]);
  await page.selectOption("#start","H14");
  assert.deepEqual((await pose()).slice(0,2),[-153.55,58.01]);
  assert.ok(await page.evaluate(()=>window.originalCanvas===document.querySelector("#resort").contentDocument.querySelector("#scene")));
  console.log("Movement, look, sound, reset and start changes passed");
  for (const width of [320,390,561,760,901,960]) {
    await page.setViewportSize({width,height:680});
    assert.ok(await page.locator("nav").evaluate(el=>el.scrollWidth<=el.clientWidth),"nav overflow at "+width);
    for (const name of ["3D map","Game"]) {
      await page.getByRole("link",{name,exact:true}).click({trial:true});
    }
  }
  await page.locator("#toggle").click();
  assert.ok(await page.locator("figure").isHidden());
  const coords = new URL(await page.locator("#inspect").evaluate(el=>el.href)).searchParams.get("inspect");
  await page.locator("#inspect").click();
  await page.waitForFunction(()=>document.querySelector("#resort-scene")?.src.includes("inspect="));
  const scene = page.frameLocator("#resort-scene");
  await scene.locator('#scene[data-ready="true"]').waitFor();
  assert.equal(await scene.locator("#layout-details:visible").count(),0);
  assert.equal(await scene.locator("#scene").getAttribute("data-details"),"done");
  const [x,z,,,bearing] = coords.split(",").map(Number);
  const [cx,cz] = (await scene.locator("#overview-controls").getAttribute("data-centre")).split(",").map(Number);
  assert.ok(Math.hypot(x-cx,z-cz)<.1);
  await roam.dispatchEvent("pointerdown");
  const url = new URL(await roam.evaluate(el=>el.href));
  assert.equal(url.searchParams.get("cam"),"H14");
  const [rx,rz,heading,pitch] = url.searchParams.get("pose").split(",").map(Number);
  assert.deepEqual([rx,rz,pitch],[x,z,-7]);
  assert.ok(Math.abs(heading+bearing)<.02);
  await page.goto((await roam.evaluate(el=>el.href)).replace("/afterlight","/shared.html"));
  await ready("afterlight");
  const resumed = await pose();
  assert.deepEqual(resumed.slice(0,2),[rx,rz]);
  assert.ok(Math.abs(resumed[2]*180/Math.PI-heading)<.001 && Math.abs(resumed[3]*180/Math.PI-pitch)<.001);
  await page.keyboard.down("w");
  await page.waitForFunction(([x,z])=>{
    const p=window.readRoamCamera();
    return Math.hypot(p.x-x,p.z-z)>.05;
  },[rx,rz]);
  await page.keyboard.up("w");
  const [gx,gz,yaw] = await pose();
  await page.getByRole("link",{name:"Game",exact:true}).click();
  await page.waitForURL(base+"?view=fps&roamPose=*");
  await page.waitForFunction(()=>document.querySelector("#resort-scene")?.src.includes("camera=first"));
  assert.equal(await page.locator("#view-fps").getAttribute("aria-pressed"),"true");
  const game = scene.locator('#scene[data-ready="true"]');
  await game.waitFor();
  const [px,pz] = (await game.getAttribute("data-player")).split(",").map(Number);
  assert.ok(Math.hypot(gx-px,gz-pz)<.001,"Game starts where Roam stopped");
  assert.ok(Math.abs(Math.sin((Number(await game.getAttribute("data-yaw"))-yaw)/2))<.001);
  console.log("Game position and heading matched",px,pz,yaw);
  // With "compare", areas marked "map" leave roam.html for this page without loading the pilot; the others go back to it.
  await page.goto(base+"roam.html?cam=E2A&compare=1");
  await page.waitForURL("**/shared.html?cam=E2A");
  assert.deepEqual(errors,[]);
  await page.unroute(/\/(pilot\.html|afterlight)(\?|$)/);
  await page.route("**/pilot.html*",r=>r.fulfill({contentType:"text/html",body:"<canvas id=view></canvas>"}));
  await page.selectOption("#start","H8");
  await page.waitForURL("**/roam.html?cam=H8&compare=1");
  console.log("PASS single model, both lights, movement, narrow screens and Inspect return",coords);
} finally {
  await browser.close();
  await server.close();
}
