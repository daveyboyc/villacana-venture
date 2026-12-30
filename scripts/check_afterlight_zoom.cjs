// Run with a local Afterlight server, e.g. PILOT_BASE=http://localhost:4759 node scripts/check_afterlight_zoom.cjs
const { chromium } = require("playwright");
const assert = require("node:assert/strict");

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/chromium",
    args: process.env.MESA === "1"
      ? ["--use-gl=angle", "--use-angle=gl-egl", "--ignore-gpu-blocklist", "--disable-software-rasterizer"]
      : ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
  });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    page.setDefaultTimeout(420000); // Shader compilation on software renderers can take minutes.
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("console", m => {
      if (m.type() === "error" || m.text().includes("Overview unavailable")) {
        console.log(m.text().slice(0, 400));
        if (!m.text().includes("404")) errors.push(m.text());
      }
    });
    const url = (process.env.PILOT_BASE || "http://localhost:4731") + "/afterlight?q=performance&cam=";
    const pose = () => page.evaluate(() => {
      const { player: p, region, builds } = window.__pilot;
      return [region, p.x, p.z, p.yaw, p.pitch, Object.keys(builds())];
    });
    const button = page.locator("#zoom-trial button");
    const stats = page.locator("#zoom-trial output");
    const shots = process.env.ZOOM_SHOTS;
    const counts = text => text.match(/(\d+) calls · (\d+) tris/).slice(1).map(Number);
    let overviewCounts;
    for (const [cam, region] of [["E2", "eva"], ["J2", "jorge"], ["P2", "coast"], ["H1", "elena"], ["E2", null]]) {
      await page.goto(url + cam + (region ? "&zoom=1" : ""));
      await page.waitForFunction(() => window.__pilot?.frames >= 3);
      if (!region) {
        assert.equal(await button.count(), 0);
        assert.equal(await page.evaluate(() => window.__pilot.pipeline.renderer.info.autoReset), true);
        continue;
      }
      const before = await pose();
      assert.equal(before[0], region);
      assert.deepEqual(before.at(-1), [region]);
      const walk = await stats.innerText();
      console.log(cam, "walk", walk);
      if (shots) await page.screenshot({ path: shots + "/" + cam + "-walk.png" });
      for (let i = 0; i < (cam === "E2" ? 2 : 1); i++) {
        await button.tap();
        await page.waitForFunction(() => document.querySelector("#zoom-position:not([hidden])") &&
          !document.querySelector("#zoom-trial button").disabled);
        await page.keyboard.press("w");
        await page.waitForFunction(() => document.querySelector("#zoom-trial output").textContent.includes("ms/frame"));
        await page.waitForTimeout(1100);
        const sample = await stats.innerText();
        console.log(cam, "overview", sample);
        assert.match(sample, /Load \d+ ms · Map \d+ ms/);
        assert.match(sample, /ms\/frame.*fps/);
        const drawn = counts(sample);
        assert.ok(drawn.every((n, j) => n > 0 && n < counts(walk)[j]));
        overviewCounts ??= drawn;
        assert.deepEqual(drawn, overviewCounts, "Overview workload should be independent of the walking build");
        assert.match(sample, /JS heap (\d+ MiB|n\/a)/);
        if (shots) await page.screenshot({ path: shots + "/" + cam + "-map.png" });
        if (!i && cam === "E2") {
          await page.setViewportSize({ width: 844, height: 390 });
          await page.waitForTimeout(500);
          if (shots) await page.screenshot({ path: shots + "/landscape.png" });
          await page.setViewportSize({ width: 390, height: 844 });
        }
        assert.deepEqual(await pose(), before);
        const frames = await page.evaluate(() => window.__pilot.frames);
        await button.tap();
        await page.waitForFunction(n => window.__pilot.frames >= n + 2, frames);
        assert.deepEqual(await pose(), before);
        assert.equal(await page.locator("#stick").isVisible(), true);
      }
    }
    assert.deepEqual(errors, []);
    console.log("Afterlight zoom PASS");
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e); process.exitCode = 1; });
