const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

(async () => {
  const { createServer } = await import("vite");
  const server = await createServer({
    cacheDir: `node_modules/.vite-assets-${process.pid}`,
    server: { host: "127.0.0.1", port: 0, strictPort: false },
    logLevel: "error",
  });
  await server.listen();
  const site = `http://127.0.0.1:${server.httpServer.address().port}`;
  const outDir = path.join(process.cwd(), "docs", "reviews", "reusable-assets-batch-2026-12");
  fs.mkdirSync(outDir, { recursive: true });

  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
    args: ["--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
  });

  const errors = [];
  try {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: true,
      deviceScaleFactor: 2,
      permissions: ["clipboard-read", "clipboard-write"],
    });
    const page = await context.newPage();
    page.setDefaultTimeout(60000);
    page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(`console.error: ${m.text()}`);
    });

    // 1. Open gallery on phone viewport (390x844)
    await page.goto(`${site}/?view=assets&asset=bougainvillea&variant=wall-climber`);
    await page.waitForFunction(() => document.querySelector("#assets-page")?.dataset.loading === "false");
    await page.waitForFunction(() => document.querySelector("#ag-inline-photo-img")?.complete && document.querySelector("#ag-inline-photo-img")?.naturalWidth > 0);
    await page.waitForTimeout(400);

    // Check nav fits inside 390px phone viewport
    const navRight = await page.locator("#app-nav button:visible").evaluateAll((btns) => Math.max(...btns.map((b) => b.getBoundingClientRect().right)));
    assert.ok(navRight <= 390, `nav buttons overflow 390px: ${navRight}`);

    // Test touch/pointer drag rotation on canvas
    const canvasBox = await page.locator("#ag-canvas").boundingBox();
    assert.ok(canvasBox && canvasBox.width > 120 && canvasBox.height > 120);
    await page.mouse.move(canvasBox.x + canvasBox.width * 0.5, canvasBox.y + canvasBox.height * 0.5);
    await page.mouse.down();
    await page.mouse.move(canvasBox.x + canvasBox.width * 0.68, canvasBox.y + canvasBox.height * 0.48, { steps: 6 });
    await page.mouse.up();
    await page.waitForTimeout(250);
    await page.click("#ag-reset-btn");
    await page.waitForTimeout(250);

    // Screenshot 1: Gallery + Bougainvillea beside IMG_2462
    await page.screenshot({ path: path.join(outDir, "01-gallery-bougainvillea-390x844.png") });

    // Verify phone fallback toggle works & lowers triangles
    const desktopTris = Number(await page.locator("#assets-page").getAttribute("data-triangles"));
    assert.ok(desktopTris > 500, `expected >500 tris for 3D bougainvillea, got ${desktopTris}`);
    await page.click("#ag-fallback-btn");
    await page.waitForFunction(() => document.querySelector("#assets-page")?.dataset.loading === "false");
    const fallbackTris = Number(await page.locator("#assets-page").getAttribute("data-triangles"));
    assert.ok(fallbackTris < desktopTris, `expected fallback tris (${fallbackTris}) < desktop (${desktopTris})`);
    await page.click("#ag-fallback-btn");
    await page.waitForFunction(() => document.querySelector("#assets-page")?.dataset.loading === "false");

    // Verify copy config button writes valid JSON
    await page.click("#ag-copy-btn");
    const copied = JSON.parse(await page.evaluate(() => navigator.clipboard.readText()));
    assert.equal(copied.assetId, "bougainvillea");
    assert.equal(copied.variantId, "wall-climber");

    // 2. Capture all other 5 new assets on 390x844 beside their reference photos
    const shots = [
      { asset: "parasol", variant: "pool-cream", file: "02-parasol-cream-390x844.png" },
      { asset: "parasol", variant: "beach-thatch", file: "02b-parasol-thatch-390x844.png", photoIdx: 4 },
      { asset: "sun-lounger", variant: "cobalt-blue", file: "03-sun-lounger-blue-390x844.png" },
      { asset: "terracotta-pot", variant: "classic-schefflera", file: "04-terracotta-pot-390x844.png" },
      { asset: "terracotta-pot", variant: "banded-strelitzia", file: "04b-terracotta-banded-390x844.png", photoIdx: 2 },
      { asset: "street-lamp", variant: "paseo-solar", file: "05-street-lamp-solar-390x844.png" },
      { asset: "parked-car", variant: "hatchback-slate", file: "06-parked-car-hatchback-390x844.png" },
      { asset: "parked-car", variant: "suv-charcoal", file: "06b-parked-car-suv-390x844.png", photoIdx: 2 },
    ];

    for (const s of shots) {
      await page.goto(`${site}/?view=assets&asset=${s.asset}&variant=${s.variant}`);
      await page.waitForFunction(
        ({ a, v }) => {
          const el = document.querySelector("#assets-page");
          return el && el.dataset.assetId === a && el.dataset.variantId === v && el.dataset.loading === "false";
        },
        { a: s.asset, v: s.variant },
      );
      if (typeof s.photoIdx === "number") {
        const thumbs = page.locator("#ag-inline-thumbs button");
        if ((await thumbs.count()) > s.photoIdx) {
          await thumbs.nth(s.photoIdx).click();
        }
      }
      await page.waitForFunction(() => {
        const img = document.querySelector("#ag-inline-photo-img");
        return img && img.complete && img.naturalWidth > 0;
      });
      await page.waitForTimeout(350);
      const tris = Number(await page.locator("#assets-page").getAttribute("data-triangles"));
      assert.ok(tris > 20, `expected rendered triangles for ${s.asset}/${s.variant}, got ${tris}`);
      await page.screenshot({ path: path.join(outDir, s.file) });
    }

    // 3. Also test a couple of existing catalogue assets (lantern-post, candelabra-cactus, banana)
    for (const existing of ["candelabra-cactus", "banana", "pool-ladder"]) {
      await page.locator(`.ag-item[data-asset-option="${existing}"]`).click();
      await page.waitForFunction(
        (id) => document.querySelector("#assets-page")?.dataset.assetId === id && document.querySelector("#assets-page")?.dataset.loading === "false",
        existing,
      );
      const tris = Number(await page.locator("#assets-page").getAttribute("data-triangles"));
      assert.ok(tris > 20, `expected existing catalog asset ${existing} to render, got ${tris} tris`);
    }

    // 4. Filter by "New (6)" and verify exact count
    await page.click('.ag-chip[data-cat="new"]');
    assert.equal(await page.locator(".ag-item").count(), 6);

    // 5. Also capture a desktop overview (1280x800) of the gallery
    const desktop = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    desktop.on("pageerror", (e) => errors.push(`desktop pageerror: ${e.message}`));
    await desktop.goto(`${site}/?view=assets&asset=parked-car&variant=hatchback-slate`);
    await desktop.waitForFunction(() => document.querySelector("#assets-page")?.dataset.loading === "false");
    await desktop.waitForTimeout(400);
    await desktop.screenshot({ path: path.join(outDir, "00-gallery-desktop-1280x800.png") });
    await desktop.close();

    assert.deepEqual(errors, []);
    console.log("Assets gallery mobile + desktop checks PASS");
  } finally {
    await browser.close();
    await server.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
