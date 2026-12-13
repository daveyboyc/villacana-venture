#!/usr/bin/env node
/* Headless screenshot of the Villacana pilot (dev-time helper, not part of prebuild).
 * node scripts/pilot_shot.cjs "<query>" out.png [width height settleMs action]
 * PILOT_BASE (default http://localhost:4731) points at a running dev or preview server.
 * action: "panel" opens the Camera & light panel; "title" leaves the title screen up; "touch" emulates a phone.
 * PLAYWRIGHT_CHROMIUM_EXECUTABLE defaults to /usr/bin/google-chrome. */
const { chromium } = require("playwright");
(async () => {
  const query = process.argv[2] || "cam=H1";
  const out = process.argv[3] || "/tmp/pilot.png";
  const w = Number(process.argv[4] || 1280);
  const h = Number(process.argv[5] || 720);
  const settle = Number(process.argv[6] || 12000);
  const action = process.argv[7] || "";
  const base = process.env.PILOT_BASE || "http://localhost:4731";
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/google-chrome",
    args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--enable-webgl", "--no-sandbox"],
  });
  const touch = action === "touch";
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: touch, isMobile: touch });
  const page = await ctx.newPage();
  const logs = [];
  page.on("console", (m) => logs.push("[" + m.type() + "] " + m.text()));
  page.on("pageerror", (e) => logs.push("[pageerror] " + e.message));
  const sep = base.includes("?") ? "&" : "?";
  await page.goto(base.replace(/\/$/, "") + "/pilot.html" + sep + query, { waitUntil: "load" });
  await page.waitForTimeout(settle);
  if (action === "panel") {
    await page.evaluate(() => window.__pilot && window.__pilot.openPanel && window.__pilot.openPanel());
    await page.waitForTimeout(1500);
  }
  // software GL can take several seconds per frame: give the capture room
  await page.screenshot({ path: out, timeout: 180000 });
  const info = await page.evaluate(() => {
    const p = window.__pilot;
    return p ? { frames: p.frames || 0, fps: p.fps || 0, pos: p.camera ? p.camera.position.toArray().map((v) => +v.toFixed(2)) : null } : null;
  });
  console.log(JSON.stringify(info));
  console.log(logs.slice(0, 40).join("\n"));
  await browser.close();
})();
