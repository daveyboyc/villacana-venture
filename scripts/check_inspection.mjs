import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";

const dir = process.env.CAPTURES || "/tmp/villacana-review";
await mkdir(dir, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ["--enable-unsafe-swiftshader"] });
try {
  for (const cam of process.argv.slice(2).length ? process.argv.slice(2) : ["H1","NP6","P2E"]) {
    const page = await browser.newPage({ viewport: cam === "NP6" ? { width: 360, height: 640 } : { width: 600, height: 340 } });
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    page.on("console", m => { if (m.type() === "error") { console.error(m.text().slice(0,600)); errors.push(m.text()); } });
    await page.goto((process.env.BASE_URL || "http://localhost:4731") + "/afterlight?review=clay&hud=0&cam=" + cam + "&q=performance");
    await page.waitForSelector("#loader", { state:"hidden", timeout:1800000 });
    const frames = new Set();
    for (const view of ["clay","material","finished"]) {
      if (view !== "clay") await page.selectOption("#s-view", view, { force:true });
      assert.equal(await page.inputValue("#s-view"), view);
      assert.equal(new URL(page.url()).searchParams.get("review") ?? "finished", view);
      await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve(true)))));
      assert.equal(await page.isVisible("#fatal"), false);
      const image = await page.screenshot({ path:dir+"/"+cam+"-"+view+".png",timeout:180000 });
      assert.ok(image.length > 5000, "flat frame");
      frames.add(image.toString("base64"));
      console.log(cam,view,image.length);
    }
    assert.equal(frames.size,3);
    assert.deepEqual(errors,[]);
    await page.close();
  }
} finally { await browser.close(); }
