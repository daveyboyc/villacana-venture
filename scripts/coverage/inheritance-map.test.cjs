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

test("camera selection uses the observed world and labels distant and missing views", () => {
  const { nearest } = require("./inheritance-map.cjs");
  const cameras = [
    { id: "wrong", region: "elena", pose: [0, 0] },
    { id: "far", region: "coast", pose: [110, 0] },
    { id: "near", region: "coast", pose: [3, 4] },
  ];
  assert.deepEqual(nearest([0, 0], "coast", cameras), {
    cam: "near",
    cameraRegion: "coast",
    cameraDistance: 5,
    cameraKind: "local",
  });
  assert.equal(nearest([0, 0], undefined, cameras).cam, "wrong");
  assert.equal(nearest([0, 0], "eva", cameras).cameraKind, "fallback");
  assert.equal(nearest([300, 0], "coast", cameras).cameraKind, "fallback");
  assert.equal(nearest([0, 0], "coast", []).cameraKind, "unavailable");
  const map = unpack("map");
  const gate = map.routes.find((r) => r.id === "walk:dali-gate");
  assert.equal(gate.cameraRegion, "coast");
  assert.equal(gate.cameraKind, "local");
  assert(gate.cameraDistance < 4);
  for (const r of [...map.rows, ...map.routes].filter((r) => r.at)) {
    if (r.cameraKind === "local") {
      assert(r.cameraDistance <= 50);
      if (r.region) assert.equal(r.cameraRegion, r.region);
    } else assert(["fallback", "unavailable"].includes(r.cameraKind));
  }
});

test("diagnostic keys survive reordering and remain distinct from source IDs", () => {
  const { findings } = require("./inheritance-map.cjs");
  const d = unpack("comparison"),
    map = unpack("map");
  const all = [...map.rows, ...map.routes, ...map.unresolved];
  assert(all.every((r) => r.key));
  assert.equal(new Set(all.map((r) => r.key)).size, all.length);
  assert.deepEqual(
    findings([...d.issues].reverse())
      .map((r) => r.key)
      .sort(),
    map.unresolved.map((r) => r.key).sort(),
  );
  const same = all.filter(
    (r) => r.id === "unresolved:part:bebe40922f23e10f42fb0052",
  );
  assert.equal(same.length, 4);
  assert.equal(same.filter((r) => r.state === "unlocated").length, 3);
});

for (const phone of [false, true]) {
  test(
    "boundary round-trip and duplicate reloads on " +
      (phone ? "phone" : "desktop"),
    { skip: !url },
    async (t) => {
      const b = await browser(t);
      const p = await b.newPage({
        viewport: phone
          ? { width: 375, height: 812 }
          : { width: 1366, height: 860 },
        hasTouch: phone,
      });
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      const activate = (locator) => (phone ? locator.tap() : locator.click());
      const open = async (suffix = "") => {
        await p.goto(url + "?layer=geometry" + suffix);
        await p.waitForSelector("#geometry-search");
      };
      const detail = p.locator("#geometry-detail");
      const toggle = p.locator("#boundary");
      const first = p.locator("#geometry-list button").first();
      async function roundTrip(pinCount) {
        const legend = await p.innerText("#legend");
        const selection = await detail.innerText();
        const feature = new URL(p.url()).searchParams.get("feature");
        const search = await p.inputValue("#geometry-search");
        assert.match(legend, /Gap.*Inherited/);
        for (const on of [true, false]) {
          await activate(toggle);
          const q = new URL(p.url()).searchParams;
          assert.equal(q.get("boundary"), on ? "1" : null);
          assert.equal(q.get("feature"), feature);
          assert.equal(await p.inputValue("#layer"), "geometry");
          assert.equal(await p.inputValue("#geometry-search"), search);
          assert.equal(await p.innerText("#legend"), legend);
          assert.equal(await detail.innerText(), selection);
          assert.equal(await p.locator(".geometry-pin").count(), pinCount);
          assert.equal(await p.locator("#boundary-key").isVisible(), on);
          assert.equal(await p.locator(".outline-area").count(), on ? 1 : 0);
          assert.equal(
            await p.locator("#map svg").getAttribute("viewBox"),
            on ? "-260 -142 485 492" : "-260 -100 435 365",
          );
          if (feature) {
            assert.equal(await p.locator(".geometry-pins > circle").count(), 1);
            assert.equal(
              await p.locator('#geometry-list [aria-pressed="true"]').count(),
              1,
            );
          }
        }
      }
      await open();
      assert.doesNotMatch(await p.innerText("#geometry-summary"), /Stale/);
      await roundTrip(14);
      await p.fill("#geometry-search", "walk:dali-gate");
      await activate(first);
      assert.match(await detail.innerText(), /Nearby Afterlight .*Coast/);
      await roundTrip(1);
      const fallback = unpack("map").rows.find(
        (r) => r.gaps && r.cameraKind === "fallback",
      );
      await open("&feature=" + encodeURIComponent(fallback.key));
      assert.match(await detail.innerText(), /Afterlight fallback/);
      assert.doesNotMatch(await detail.innerText(), /Nearby Afterlight/);

      const keys = new Set();
      for (const mode of ["layout", "details", "small", "ShapeGeometry"]) {
        await open();
        await p.selectOption(
          "#geometry-kind",
          mode === "ShapeGeometry" ? "Unverified" : "Unlocated",
        );
        await p.fill("#geometry-search", "bebe40922f23e10f42fb0052");
        const choice = p
          .locator("#geometry-list button")
          .filter({ hasText: mode });
        assert.equal(await choice.count(), 1);
        await activate(choice);
        const before = await detail.innerText();
        assert(before.includes(mode));
        const key = new URL(p.url()).searchParams.get("feature");
        assert(key);
        keys.add(key);
        await p.reload();
        await p.waitForSelector("#geometry-detail code");
        assert.equal(await detail.innerText(), before);
        assert.equal(new URL(p.url()).searchParams.get("feature"), key);
        assert.equal(
          await detail.locator('a[href*="inspect="]').count(),
          mode === "ShapeGeometry" ? 1 : 0,
        );
      }
      assert.equal(keys.size, 4);
      assert.deepEqual(errors, []);
    },
  );
}
