#!/usr/bin/env node
/* Headless screenshot of the Villacana pilot (dev-time helper, not part of prebuild).
 * node scripts/pilot_shot.cjs "<query>" out.png [width height settleMs]
 * Needs a running server on :4731 (npm run dev or npm run preview) and PLAYWRIGHT_CHROMIUM_EXECUTABLE (default /usr/bin/google-chrome). */
const { chromium } = require("playwright");
(async () => {
  const query = process.argv[2] || "cam=H1";
  const out = process.argv[3] || "/tmp/pilot.png";
  const w = Number(process.argv[4] || 1280);
  const h = Number(process.argv[5] || 720);
  const settle = Number(process.argv[6] || 12000);
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/google-chrome",
    args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--enable-webgl", "--no-sandbox", "--enable-features=Vulkan"],
  });
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  const logs = [];
  page.on("console", (m) => logs.push(`[${m.type()}] ${m.text()}`));
  page.on("pageerror", (e) => logs.push(`[pageerror] ${e.message}`));
  await page.goto(`http://localhost:4731/pilot.html?${query}`, { waitUntil: "load" });
  await page.waitForTimeout(settle);
  await page.screenshot({ path: out });
  const info = await page.evaluate(() => {
    const p = window.__pilot;
    return p ? { frames: p.frames || 0, fps: p.fps || 0 } : null;
  });
  console.log(JSON.stringify(info));
  console.log(logs.slice(0, 40).join("\n"));
  await browser.close();
})();
