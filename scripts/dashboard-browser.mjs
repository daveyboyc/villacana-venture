import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { browserFixture } from "./dashboard-test.mjs";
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
    const phone = width < 500;
    const p = await browser.newPage({ viewport: { width, height }, hasTouch: phone, isMobile: phone });
    const shot = async name => {
      if (process.env.SHOTS) await p.screenshot({path: process.env.SHOTS + "/" + name + "-" + width + ".jpg", quality: 86});
    };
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
      if (phone) await marker.tap();
      else await marker.press("Enter");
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
    const select = async id => {
      await p.selectOption("#route", id);
      assert.ok((await p.innerText("#finding")).includes(id));
    };
    await select("walk:silvia-patricia");
    assert.match(await p.innerText("#finding"), /Forward · blocked/);
    assert.ok(await p.locator('#finding a[href*="coverageView=1"][href*="pose="]').count());
    assert.ok(await p.locator('#finding a[href*="photo=IMG_2664"]').count());
    if ((await p.innerText("#audit")).includes("Stale")) {
      assert.equal(await p.locator('#map a[data-symbol="?"]').count(), 13);
      assert.match(await p.innerText("#finding .past"), /Blocked/);
    }
    await p.evaluate(() => scrollTo(0,0));
    await shot("access");
    await p.selectOption("#layer", "finish");
    await p.selectOption("#area", "elena");
    await p.reload();
    await p.waitForSelector("#map a");
    assert.equal(await p.inputValue("#area"), "elena");
    assert.equal(await p.inputValue("#layer"), "finish");
    await shot("finish");
    await p.selectOption("#layer", "sources");
    await p.waitForSelector("#map circle");
    await p.selectOption("#layer", "off");
    assert.equal(await p.locator("#map a, #map [data-route], #map circle").count(), 0);
    assert.ok(await p.locator("#map path").count());

    // Only the local development server exposes individual modules for the synthetic cases.
    if (await p.locator('script[src*="/@vite/client"]').count()) {
      const sample = browserFixture(JSON.parse(readFileSync("src/coverage-dashboard/snapshot.json")));
      await p.route("**/src/coverage-dashboard/snapshot.json*", route => route.fulfill({
        contentType: "text/javascript",
        body: Object.entries(sample).map(([k,v]) => "export const " + k + "=" + JSON.stringify(v) + ";").join("\n")
      }));
      await p.route("**/src/coverage-dashboard/status.ts*", async route => {
        const response = await route.fetch();
        await route.fulfill({response, body: (await response.text()).replace("__COVERAGE_CURRENT__", "true")});
      });
      await p.goto(url.href + "?layer=access#elena");
      await p.waitForSelector("#map a");
      for (const [id, status] of [[sample.gardens[0].id, "lock"], ["walk:silvia-patricia", "red"],
        ["walk:path-segment:elena-north:1", "green"]]) {
        await select(id);
        assert.ok(await p.locator("#finding .ratings ." + status).count(), id);
      }
      await p.selectOption("#layer", "finish");
      assert.equal(await p.locator("#map a.yellow, #map a.blue, #map a.green").count(), 3);
    }
    assert.deepEqual(errors, []);
    await p.close();
    console.log(width, height, "passed");
  }
} finally {
  await browser.close();
}
