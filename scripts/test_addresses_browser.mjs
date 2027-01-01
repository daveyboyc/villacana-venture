// The two addresses, /afterlight and /base, and the way between them, on the built site. Loads the real Afterlight.
import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

assert.equal(readFileSync("dist/afterlight.html", "utf8"), readFileSync("dist/pilot.html", "utf8"));
const server = await preview({ preview: { host: "127.0.0.1", port: 0, strictPort: false }, logLevel: "error" });
const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
  args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
try {
  const site = "http://127.0.0.1:" + server.httpServer.address().port + "/";
  const page = await browser.newPage({ viewport: { width: 480, height: 320 } });
  page.setDefaultTimeout(240000);
  const errors = [];
  page.on("pageerror", e => { console.error(e.message); errors.push(e.message); });
  const standing = () => page.evaluate(() => { const { x, z, yaw, pitch } = window.__pilot.player; return [x, z, yaw * 180 / Math.PI, pitch * 180 / Math.PI]; });
  const near = (a, b, by, what) => a.forEach((v, i) => assert.ok(Math.abs(v - b[i]) < by, `${what}: ${a} is not ${b}`));

  const asked = [-153.55, 58.01, 148, -7];
  await page.goto(`${site}afterlight?cam=H11&q=performance&pose=${asked}`);
  await page.waitForFunction(() => window.__pilot);
  near(await standing(), asked, 0.01, "Afterlight did not open at the asked spot");
  assert.equal(await page.locator("#preview-label").count(), 0);

  const link = page.locator(".hud-top .to-base");
  await link.dispatchEvent("pointerdown");
  const href = await link.evaluate(a => a.href);
  assert.ok(href.startsWith(site + "base?view=overview"), href);
  near(new URL(href).searchParams.get("inspect").split(",").map(Number).filter((_, i) => i !== 2 && i !== 3), [asked[0], asked[1], -asked[2]], 0.01, "Base would look elsewhere");

  // The model itself is tested elsewhere; an empty scene is enough to read the links around it.
  await page.route("**/slice.html*", r => r.fulfill({ contentType: "text/html", body: "<canvas id=scene></canvas>" }));
  await page.goto(href);
  const back = page.locator("#view-roam");
  await back.waitFor();
  const returned = new URL(await back.evaluate(a => a.href));
  assert.equal(returned.pathname, "/afterlight");
  near(returned.searchParams.get("pose").split(",").map(Number), asked, 0.01, "Afterlight would open elsewhere");
  assert.equal(new URL(page.url()).pathname, "/base");

  // The default map and inspection links share the same renderer.
  const details = () => page.waitForFunction(() => document.querySelector("#resort-scene").src).then(() => page.evaluate(() => new URL(document.querySelector("#resort-scene").src).searchParams.get("details")));
  assert.equal(await details(), "0");
  // A camera outside the short bookmark list must round-trip too.
  await page.goto(site + "base?view=overview&inspect=-105.6,207.1,28,65,-328&roam=L3W&tilt=-10");
  await page.waitForFunction(() => document.querySelector("#view-roam")?.search.includes("L3W"));
  const resumed = new URL(await back.evaluate(a => a.href));
  assert.equal(resumed.searchParams.get("cam"), "L3W");
  near(resumed.searchParams.get("pose").split(",").map(Number), [-105.6, 207.1, 328, -10], 0.01, "Lost L3W pose");
  await page.goto(site + "base");
  assert.equal(await details(), "0");
  assert.equal(await page.locator("#resort-scene").evaluate(el => new URL(el.src).searchParams.get("plainMap")), "1");
  await page.goto(site + "base?details=1");
  assert.equal(await details(), "1");
  await page.goto(site + "base?view=overview&details=0");
  assert.equal(await details(), "0");
  // The old shared page goes to Afterlight.
  await page.route("**/afterlight?cam=E2A", r => r.fulfill({ contentType: "text/html", body: "" }));
  await page.goto(site + "shared.html?cam=E2A");
  await page.waitForURL("**/afterlight?cam=E2A");

  // On the live site every old page goes to one of the two addresses. The rule skips 127.0.0.1, so ask through another name.
  const live = "https://villacana.example/villacana-venture/";
  const visitor = await browser.newPage();
  await visitor.route(live + "**", async r => {
    const { pathname } = new URL(r.request().url());
    if (/\/(base|afterlight)$/.test(pathname)) return r.fulfill({ contentType: "text/html", body: "" });
    return r.fulfill({ response: await fetchLocal(pathname.replace(/^\/villacana-venture\/(?:pr-123\/)?/, "")) });
  });
  const fetchLocal = path => visitor.request.get(site + path);
  const pose = "?cam=L3W&pose=-105.6,207.1,328,-10&t=midday&q=performance&zoom=1#spot";
  for (const [old, now] of [
    ["", "afterlight"], [pose, "afterlight" + pose], ["?zoom=1", "afterlight?zoom=1"],
    ["?area=north-pool#spot", "base?area=north-pool#spot"], ["?wallGuides=0", "base?wallGuides=0"],
    ["index.html", "base"], ["index.html?inspect=-150,60", "base?inspect=-150,60"],
    ["pr-123/", "pr-123/afterlight"], ["pr-123/" + pose, "pr-123/afterlight" + pose],
    ["pr-123/?view=map#test", "pr-123/base?view=map#test"],
    ["pilot.html?cam=H1", "afterlight?cam=H1"], ["pilot.html", "afterlight"], ["roam.html?cam=H8&compare=1&mode=model", "afterlight?cam=H8"],
    ["shared.html?cam=E2A&compare=1", "afterlight?cam=E2A"], ["slice.html", "base?view=overview"],
    ["slice.html?pool=north&view=overview&inspect=-150,60,30,50,0", "base?view=overview&inspect=-150%2C60%2C30%2C50%2C0"],
    ["slice.html?view=walk", "base?view=walk"], ["silvia-ramp.html?variant=2-20", "base?view=overview"],
    ["blueprint.html?photo=IMG_2223.jpg", "base?photo=IMG_2223.jpg&view=map"], ["photos.html#test", "base?view=map#test"],
  ]) {
    await visitor.goto(live + old, { waitUntil: "commit" });
    await visitor.waitForURL(live + now, { timeout: 15000 });
  }
  await visitor.close();

  await page.goto(`${site}?view=map&area=north-pool`);
  await page.waitForFunction(() => document.querySelector("#view-roam").href.endsWith("/afterlight?cam=H8"));

  // A spot Afterlight has no ground for: stay at the named view.
  await page.goto(`${site}afterlight?cam=H11&q=performance&pose=390,390,0,0`);
  await page.waitForFunction(() => window.__pilot);
  near((await standing()).slice(0, 2), [-151.8, 56.7], 0.01, "Afterlight did not fall back to the view");
  assert.deepEqual(errors, []);
  console.log("PASS both addresses, the way between them and the fallback");
} finally { await browser.close(); await server.close(); }
