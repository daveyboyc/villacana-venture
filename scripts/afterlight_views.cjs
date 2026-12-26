#!/usr/bin/env node
/* Pictures of Afterlight from any spot, to put beside the photos. Starts its own server.
 *
 *   node scripts/afterlight_views.cjs --out=<folder> pool="cam=H16&t=midday&pose=-133.8,86.6,248,8" lane="cam=H1"
 *
 * Each view is name="query", with the query as in an /afterlight address: cam is a named view, t the time of day, and
 * pose is x,z,compass bearing,pitch. A pose where nobody can stand falls back to the named view: compare the "stood at"
 * line with what you asked for. Default size 960x640, --size=1280x720 to change it. Without a graphics card a view takes
 * about two minutes; --settle=<ms> sets how long it is left to sharpen.
 * Browser: `npx playwright install chromium`, or set PLAYWRIGHT_CHROMIUM_EXECUTABLE. */
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");

(async () => {
  const options = {}, views = [];
  for (const a of process.argv.slice(2)) {
    const flag = a.match(/^--(\w+)=(.*)$/), view = a.match(/^([\w-]+)=(.+)$/);
    if (flag) options[flag[1]] = flag[2];
    else if (view) views.push([view[1], view[2]]);
    else throw Error(`Not a view or an option: ${a}`);
  }
  if (!views.length || !options.out) throw Error('Usage: node scripts/afterlight_views.cjs --out=<folder> name="cam=H1&t=midday" ...');
  const [width, height] = (options.size || "960x640").split("x").map(Number);
  const settle = Number(options.settle || 90_000);
  fs.mkdirSync(options.out, { recursive: true });

  const { createServer } = await import("vite");
  const server = await createServer({ root: path.join(__dirname, ".."), logLevel: "error", server: { host: "127.0.0.1", port: 4790, strictPort: false } });
  let browser, failed = false;
  try {
    await server.listen();
    const base = `http://127.0.0.1:${server.httpServer.address().port}`;
    browser = await chromium.launch({
      executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined,
      args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--no-sandbox"],
    });
    for (const [name, query] of views) {
      const page = await browser.newPage({ viewport: { width, height } });
      page.on("pageerror", (e) => { failed = true; console.error(`${name}: page error: ${e.message}`); });
      await page.goto(`${base}/pilot.html?${query}&hud=0&q=performance`, { waitUntil: "load" });
      await page.waitForFunction(() => window.__pilot && window.__pilot.frames > 0, null, { timeout: 240_000 });
      await page.waitForTimeout(settle);
      const file = path.join(options.out, `${name}.png`);
      await page.screenshot({ path: file, timeout: 180_000 });
      const at = await page.evaluate(() => window.__pilot.camera.position.toArray().map((v) => +v.toFixed(2)));
      console.log(`${file}  stood at x ${at[0]}, z ${at[2]}, eye height ${at[1]}`);
      await page.close();
    }
  } finally {
    await browser?.close();
    await server.close();
  }
  if (failed) process.exitCode = 1;
})().catch((e) => { console.error(e.message || e); process.exit(1); });
