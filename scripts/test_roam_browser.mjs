import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";

const server = await preview({preview:{host:"127.0.0.1",port:0,strictPort:false},logLevel:"error"});
const browser = await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
  args:["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]});
try {
  const page = await browser.newPage({viewport:{width:320,height:568}});
  const local = "http://127.0.0.1:"+server.httpServer.address().port;
  const base = "https://daveyboyc.github.io/villacana-venture/pr-test/";
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  page.setDefaultTimeout(180000);
  await page.route(base+"**", async route => {
    const response = await page.request.get(route.request().url().replace(base,local+"/"));
    await route.fulfill({response});
  });
  const live = !!process.env.LIVE_PILOT;
  if (live) await page.addInitScript(() => {
    localStorage.setItem("villacana-pilot-settings-v2",JSON.stringify({quality:"performance"}));
  });
  if (!live) await page.route("**/pr-377/pilot.html*",route => route.fulfill({contentType:"text/html",
    body:'<canvas id="view"></canvas><script>window.__pilot={player:{x:-181.5,z:25.3,yaw:0}}</script>'}));
  await page.goto(base+"?view=map&area=north-pool");
  const roam = page.locator("#view-roam");
  await page.waitForFunction(()=>document.querySelector("#view-roam").href.endsWith("cam=H8"));
  for (const width of [320,390,960]) {
    await page.setViewportSize({width,height:568});
    assert.ok(await page.locator("#app-nav").evaluate(el=>el.scrollWidth<=el.clientWidth),"nav overflow at "+width);
  }
  await roam.click();
  await page.waitForURL("**/roam.html?cam=H8");
  assert.equal(await page.locator("#start").inputValue(),"H8");
  assert.ok((await page.locator("iframe").getAttribute("src")).endsWith("/pr-377/pilot.html?cam=H8"));
  await page.waitForFunction(()=>document.querySelector("#inspect").textContent==="Inspect here");
  await page.waitForFunction(()=>document.querySelector("canvas").getContext("2d").getImageData(180,180,1,1).data[3]===255);
  mkdirSync("layout-checks.local",{recursive:true});
  if (live) await page.waitForFunction(()=>document.querySelector("iframe").contentWindow.__pilot?.frames>1);
  await page.screenshot({path:live?"layout-checks.local/roam-live.png":"layout-checks.local/roam.png"});
  await page.locator("#toggle").click();
  assert.ok(await page.locator("figure").isHidden());
  if (!live) {
    await page.setViewportSize({width:320,height:568});
    assert.ok(await page.locator("nav").evaluate(el=>el.scrollWidth<=el.clientWidth));
    await page.selectOption("select","H1");
    await page.waitForURL("**/roam.html?cam=H1");
    await page.waitForFunction(()=>document.querySelector("#inspect").href.includes("-181.50"));
  }
  const coords = new URL(await page.locator("#inspect").evaluate(a=>a.href)).searchParams.get("inspect");
  await page.locator("#inspect").click();
  await page.waitForFunction(()=>document.querySelector("#resort-scene")?.src.includes("inspect="));
  assert.equal(new URL(await page.locator("#resort-scene").getAttribute("src")).searchParams.get("inspect"),coords);
  assert.match(await roam.getAttribute("href"),/cam=H8$/);
  if (live) {
    await page.frameLocator("#resort-scene").locator('#scene[data-ready="true"]').waitFor();
    const centre = await page.frameLocator("#resort-scene").locator("#overview-controls").getAttribute("data-centre");
    const [x,z] = coords.split(",").map(Number);
    const [cx,cz] = centre.split(",").map(Number);
    assert.ok(Math.hypot(x-cx,z-cz)<.1,centre+" vs "+coords);
  }
  assert.deepEqual(errors,[]);
  console.log("PASS main nav, Afterlight start, live map, toggle, return to Inspect",coords);
} finally {
  await browser.close();
  server.httpServer.close();
}
