import assert from "node:assert/strict";
import { chromium } from "playwright";

const url = new URL(
  "coverage.html",
  process.argv[2] || "http://localhost:4731/",
);
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM });
try {
  for (const [width, height] of [
    [390, 844],
    [1280, 900],
  ]) {
    const p = await browser.newPage({ viewport: { width, height } });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.goto(url.href);
    await p.waitForSelector("#map a");
    const areas = await p
      .locator("#area option")
      .evaluateAll((els) => els.map((e) => e.value));
    assert.equal(areas.length, 13);
    let tickets = 0;
    for (const area of areas) {
      const marker = p.locator(`#map a[href="#${area}"]`);
      await marker.click();
      await p.waitForSelector(`#map a[href="#${area}"][aria-current=true]`);
      assert.equal(await p.locator("#area").inputValue(), area);
      assert.equal(await p.locator("dt").count(), 6);
      assert.equal(await p.locator('#report a[href$=".jpg"]').count(), 2);
      assert.ok(
        (await p.evaluate(() => document.documentElement.scrollWidth)) <= width,
      );
      tickets += await p.locator("#report ol li").count();
    }
    assert.equal(tickets, 85);
    await p.selectOption("#layer", "finish");
    assert.equal(await p.locator('#map a[data-symbol="?"]').count(), 13);
    await p.selectOption("#layer", "sources");
    await p.waitForSelector("#map circle");
    await p.selectOption("#area", "main-pool");
    await p.waitForSelector('a[href="./afterlight?cam=P2M&review=clay"]');
    assert.deepEqual(errors, []);
    await p.close();
    console.log(width, height, "passed");
  }
} finally {
  await browser.close();
}
