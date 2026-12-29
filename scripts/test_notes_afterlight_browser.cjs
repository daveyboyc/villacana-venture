// The Note button in the real Afterlight: typing must not walk, crouch or pause, and the note must say where it was taken.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");

(async () => {
  const { createServer } = await import("vite");
  const server = await createServer({ server: { host: "127.0.0.1", port: 0, strictPort: false }, logLevel: "error" });
  await server.listen();
  const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
    args: ["--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  try {
    const page = await browser.newPage({ viewport: { width: 640, height: 420 } });
    page.setDefaultTimeout(240000);
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(`http://127.0.0.1:${server.httpServer.address().port}/afterlight?cam=H11&t=midday&q=performance&pose=-153.55,58.01,148,-7`);
    await page.waitForFunction(() => window.__pilot?.frames > 0);
    if (await page.locator("#explore").isVisible()) {
      assert.equal(await page.locator("#pn-capture").isVisible(), false, "Note button over the title");
      await page.locator("#explore").click();
    }
    await page.locator("#pn-capture").waitFor({ state: "visible" });
    const spot = () => page.evaluate(() => { const { x, z, yaw, pitch } = window.__pilot.player; return [x, z, yaw, pitch]; });
    const before = await spot(), torch = await page.evaluate(() => window.__pilot.store.value.flashlight);

    await page.keyboard.press("KeyN");
    await page.locator("#play-notes-overlay").waitFor({ state: "visible" });
    assert.equal(await page.locator("#panel").isVisible(), false, "Taking a note opened the settings");
    const box = await page.locator("#pn-canvas").boundingBox();
    await page.mouse.move(box.x + box.width * 0.35, box.y + box.height * 0.4);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width * 0.6, box.y + box.height * 0.7, { steps: 5 });
    await page.mouse.up();
    await page.locator("#pn-comment").waitFor({ state: "visible" });
    await page.locator("#pn-comment").pressSequentially("wall fades GFC");
    assert.deepEqual(await spot(), before, "Typing moved the walker");
    assert.equal(await page.evaluate(() => window.__pilot.store.value.flashlight), torch, "Typing switched the torch");
    await page.locator("#pn-comment").press("Enter");
    await page.waitForFunction(() => document.querySelector("#pn-count").textContent === "1");
    assert.equal(await page.locator("#panel").isVisible(), false);

    const note = await page.evaluate(() => new Promise((done, fail) => {
      const open = indexedDB.open("villacana-play-notes");
      open.onerror = () => fail(open.error);
      open.onsuccess = () => {
        const all = open.result.transaction(open.result.objectStoreNames[0]).objectStore(open.result.objectStoreNames[0]).getAll();
        all.onsuccess = () => done(all.result[0]);
      };
    }));
    // The picture shows the scene, not a cleared canvas.
    const spread = await page.evaluate(async (src) => {
      const image = new Image();
      image.src = src;
      await image.decode();
      const canvas = Object.assign(document.createElement("canvas"), { width: 32, height: 32 }), g = canvas.getContext("2d");
      g.drawImage(image, 0, 0, 32, 32);
      const light = [...g.getImageData(0, 0, 32, 32).data].filter((_, i) => i % 4 === 1);
      return Math.max(...light) - Math.min(...light);
    }, note.cleanDataUrl);
    assert.ok(spread > 40, `The picture is blank (${spread})`);

    const { meta } = note;
    assert.equal(meta.source, "afterlight");
    assert.equal(meta.capture.timeOfDay, "midday");
    assert.equal(meta.capture.quality, "performance");
    assert.equal(meta.capture.orientation, "landscape");
    assert.equal(meta.camera.eyeHeightM, meta.camera.position[1] - meta.player.position[1]);
    assert.ok(meta.camera.focalLengthMm > 0);
    assert.equal(meta.camera.fov, 62);
    assert.equal(meta.target.meshName, meta.raycast.hits[0].meshName);
    assert.ok(meta.target.ownerFile, JSON.stringify(meta.target));
    assert.match(meta.build, /^[0-9a-f]{7}$/);
    assert.equal(meta.comment, "wall fades GFC");
    assert.ok(meta.raycast.hits.length > 0, "Nothing found under the mark");
    const open = new URL(meta.links.openUrl), base = new URL(meta.links.inspectUrl);
    assert.equal(open.pathname, "/afterlight");
    assert.equal(open.searchParams.get("cam"), "H11");
    assert.equal(base.pathname, "/base");
    const [x, z] = open.searchParams.get("pose").split(",").map(Number);
    assert.ok(Math.hypot(x - before[0], z - before[1]) < 0.01);
    assert.deepEqual(errors, []);
    console.log("PASS notes in Afterlight", meta.id, meta.raycast.meshNames.slice(0, 3), open.href);
  } finally { await browser.close(); await server.close(); }
})().catch((e) => { console.error(e); process.exitCode = 1; });
