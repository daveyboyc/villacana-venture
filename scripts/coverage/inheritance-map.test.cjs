const test = require("node:test");
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const { readFileSync } = require("node:fs");
const { gunzipSync } = require("node:zlib");
const { sceneDigest } = require("./inheritance-inventory.cjs");
const unpack = (name) =>
  JSON.parse(
    gunzipSync(readFileSync("docs/coverage/geometry/" + name + ".json.gz")),
  );
const dev = process.env.GEOMETRY_DEV;
const url = process.env.GEOMETRY_URL;
const browser = async (t) => {
  const b = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
    args: ["--no-sandbox"],
  });
  t.after(() => b.close());
  return b;
};
test("published rows and sparse part results balance against the full inventory", () => {
  const d = unpack("comparison"),
    map = unpack("map"),
    parts = unpack("parts");
  assert.equal(d.sceneDigest, sceneDigest());
  assert.equal(d.revision, map.revision);
  assert.deepEqual(d.mutations, []);
  assert.deepEqual(d.batchDifferences, []);
  assert.equal(d.checks.filter((c) => c.state === "inherited").length, 38);
  assert.equal(map.totals.length, 14);
  assert.equal(map.rows.length, d.summary.observedIds);
  assert.equal(new Set(map.rows.map((r) => r.id)).size, map.rows.length);
  assert.equal(map.unresolved.length, d.issues.length);
  assert.equal(map.rows.filter((r) => r.issue === 756).length, 8);
  assert.equal(
    map.rows.reduce((n, r) => n + r.parts, 0),
    d.summary.distinctParts,
  );
  assert.equal(
    Object.values(parts).flat().length + d.counts.unknown,
    d.summary.distinctParts,
  );
  for (const r of map.rows.filter((r) => r.gaps)) {
    assert.equal(r.gaps, r.ids.length);
    assert(r.cam && r.at);
    assert(
      r.ids.every((id) =>
        parts[r.id].some(([part, mask]) => part === id && mask > 0),
      ),
    );
  }
});

test(
  "keyboard, phone, route breaks, unlocated records and direct links",
  { skip: !url },
  async (t) => {
    const b = await browser(t);
    for (const phone of [false, true]) {
      const p = await b.newPage({
        viewport: phone
          ? { width: 390, height: 844 }
          : { width: 1280, height: 840 },
        hasTouch: phone,
      });
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      await p.goto(url + "?layer=geometry");
      await p.waitForSelector("#geometry-search");
      assert.equal(await p.locator("[data-area]").count(), 14);
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
      if (phone)
        await p.locator('[data-area="north-lanes"] circle').first().tap();
      await p.selectOption("#geometry-kind", "Geometry gaps");
      await p.fill("#geometry-search", "jg-west-patio-1");
      const first = p.locator("#geometry-list button").first();
      if (phone) await first.tap();
      else {
        await first.focus();
        await p.keyboard.press("Enter");
      }
      const detail = p.locator("#geometry-detail");
      assert.match(await detail.innerText(), /11 \/ 32/);
      assert.match(p.url(), /feature=.*jg-west-patio-1/);
      await p.reload();
      await p.waitForSelector("#geometry-detail code");
      assert.match(await detail.innerText(), /jg-west-patio-1/);
      assert.equal(await detail.locator('a[href*="inspect="]').count(), 1);
      assert.equal(
        await detail.locator('a[href*="afterlight?cam="]').count(),
        1,
      );
      await p.selectOption("#geometry-area", "");
      await p.selectOption("#geometry-kind", "Restricted");
      await first.click();
      assert.match(await detail.innerText(), /Restricted/);
      await p.selectOption("#geometry-kind", "Route breaks");
      await p.fill("#geometry-search", "silvia-patricia");
      await first.click();
      assert.match(
        await detail.innerText(),
        /stops-short[\s\S]+start-not-reached/,
      );
      await p.fill("#geometry-search", "");
      await p.selectOption("#geometry-kind", "Unlocated");
      await first.click();
      assert.equal(await detail.locator('a[href*="inspect="]').count(), 0);
      for (const next of ["access", "finish"]) {
        await p.selectOption("#layer", next);
        assert(await p.locator("#inspector").isVisible());
        assert(await p.locator("#geometry").isHidden());
        assert.equal(await p.locator(".geometry-pin").count(), 0);
        assert.equal(new URL(p.url()).searchParams.get("feature"), null);
      }
      assert.deepEqual(errors, []);
      await p.close();
    }
  },
);

test(
  "independent access, finish and geometry, including stale inputs",
  { skip: !dev },
  async (t) => {
    const b = await browser(t);
    const p = await b.newPage();
    // Substitute synthetic approvals only in this browser context.
    await p.route("**/coverage-dashboard/status.ts*", async (route) => {
      const response = await route.fetch();
      await route.fulfill({
        response,
        body: (await response.text()).replace("__COVERAGE_CURRENT__", "true"),
      });
    });
    await p.route("**/coverage-dashboard/snapshot.json*", async (route) => {
      const snapshot = structuredClone(
        require("../../src/coverage-dashboard/snapshot.json"),
      );
      Object.assign(
        snapshot.areas.find((a) => a.area === "north-lanes"),
        { access: "green", finishStatus: "red" },
      );
      Object.assign(
        snapshot.areas.find((a) => a.area === "eva"),
        { access: "red", finishStatus: "green" },
      );
      await route.fulfill({
        contentType: "application/javascript",
        body: Object.entries(snapshot)
          .map(([k, v]) => "export const " + k + "=" + JSON.stringify(v))
          .join(";"),
      });
    });
    const map = unpack("map");
    const patio = map.rows.find((r) => r.id.endsWith("jg-west-patio-1"));
    const isolated = map.rows.find((r) => r.area === "eva");
    isolated.state = "replaced";
    isolated.gaps = 0;
    delete isolated.ids;
    delete isolated.example;
    await p.route("**/geometry/map.json.gz*", (route) =>
      route.fulfill({ body: JSON.stringify(map) }),
    );
    async function open(r) {
      await p.goto(
        dev +
          "?layer=geometry&feature=" +
          encodeURIComponent(r.id) +
          "#" +
          r.area,
      );
      await p.waitForSelector("#geometry-detail code");
      return p.locator("#geometry-detail").innerText();
    }
    assert.match(
      await open(patio),
      /Gap[\s\S]+Access · returned[\s\S]+Finish · incomplete/,
    );
    assert.match(
      await open(isolated),
      /Reviewed replacement[\s\S]+Access · blocked[\s\S]+Finish · Elena approved/,
    );
    await p.route("**/coverage-geometry/index.ts*", async (route) => {
      const response = await route.fetch();
      await route.fulfill({
        response,
        body: (await response.text()).replace("__GEOMETRY_CURRENT__", "false"),
      });
    });
    await p.goto("about:blank");
    assert.match(await open(isolated), /Unverified[\s\S]+Archived/);
  },
);
