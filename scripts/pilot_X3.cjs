// Capture matched midday and golden stills for all 12 frozen X3 camera poses (X3A-X3L).
// Usage: PILOT_BASE=http://localhost:4731 node scripts/pilot_X3.cjs docs/reviews/pilot/X3/views midday
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");

const VIEWS = ["X3A", "X3B", "X3C", "X3D", "X3E", "X3F", "X3G", "X3H", "X3I", "X3J", "X3K", "X3L"];
const outDir = process.argv[2] || "../x3-views";
const light = process.argv[3] || "midday";
const base = process.env.PILOT_BASE || "http://localhost:4731";
const filter = process.env.VIEWS ? process.env.VIEWS.split(",") : VIEWS;

async function main() {
  fs.mkdirSync(outDir, { recursive: true });
  const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined;
  const browser = await chromium.launch({
    executablePath,
    args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
  });
  const page = await browser.newPage({ viewport: { width: 960, height: 720 } });
  const errors = [];
  page.on("pageerror", (err) => errors.push(String(err)));

  for (const id of filter) {
    const url = `${base}/pilot.html?cam=${id}&t=${light}&hud=0&w=960&h=720`;
    await page.goto(url, { waitUntil: "domcontentloaded" });
    await page.waitForFunction(() => Boolean(window.__pilot && window.__pilot.frames > 3), null, { timeout: 60000 });
    await page.waitForTimeout(350);
    const out = path.join(outDir, `${id}-${light}.jpg`);
    await page.screenshot({ path: out, type: "jpeg", quality: 92 });
    console.log("Captured", out);
  }
  await browser.close();
  if (errors.length) {
    console.error("Page errors:", errors);
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
