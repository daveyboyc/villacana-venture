// The Note button in the real Afterlight: typing must not walk, crouch or pause, and the note must say where it was taken.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");

(async () => {
  const { createServer } = await import("vite");
  const server = await createServer({ server: { host: "127.0.0.1", port: 0, strictPort: false, hmr: false, watch: null }, logLevel: "error" });
  await server.listen();
  const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
    args: ["--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  try {
    const phone = process.argv.includes("--phone");
    const evidence = process.env.NOTE_EVIDENCE;
    const shortcut = process.argv.includes("--keyboard");
    const viewport = phone ? { width: 420, height: 722 } :
      shortcut ? { width: 640, height: 420 } : { width: 1024, height: 680 };
    const page = await browser.newPage({ viewport, isMobile: phone, hasTouch: phone, deviceScaleFactor: phone ? 2 : 1 });
    const cam = phone ? "H1" : "H11";
    const pose = phone ? "-137.721,85.122,160.99,-29.29" : "-153.55,58.01,148,-7";
    page.setDefaultTimeout(240000);
    const errors = [];
    page.on("pageerror", e => { errors.push(e.message); console.error(e.message); });
    await page.goto(`http://127.0.0.1:${server.httpServer.address().port}/afterlight?cam=${cam}&t=midday&q=performance&pose=${pose}`);
    await page.waitForFunction(() => window.__pilot?.frames > 0);
    if (await page.locator("#explore").isVisible()) {
      assert.equal(await page.locator("#pn-capture").isVisible(), false, "Note button over the title");
      await page.locator("#explore").click();
    }
    await page.locator("#pn-capture").waitFor({ state: "visible" });
    const spot = () => page.evaluate(() => { const { x, z, yaw, pitch } = window.__pilot.player; return [x, z, yaw, pitch]; });
    const before = await spot(), torch = await page.evaluate(() => window.__pilot.store.value.flashlight);

    // SwiftShader can take seconds to draw each frame. Keep the real shutter render,
    // then skip only the fully obscured 3D background while editing the still.
    await page.evaluate(() => {
      const { pipeline } = window.__pilot;
      const render = pipeline.render.bind(pipeline);
      pipeline.render = (...args) => {
        if (document.querySelector("#play-notes-overlay").hidden) return render(...args);
      };
    });
    console.log("Ready", cam, before);
    if (phone) await page.locator("#pn-capture").tap();
    else if (shortcut) await page.keyboard.press("KeyN");
    else await page.locator("#pn-capture").click();
    console.log("Capture requested", await page.locator("body").getAttribute("data-play-notes-busy"));
    await page.locator("#play-notes-overlay").waitFor({ state: "visible" });
    assert.equal(await page.locator("#panel").isVisible(), false, "Taking a note opened the settings");
    const box = await page.locator("#pn-canvas").boundingBox();
    // Original #768 mark, relative to the letterboxed image.
    const w = Math.min(box.width, box.height * viewport.width / viewport.height);
    const h = w * viewport.height / viewport.width;
    const x = u => box.x + box.width / 2 + w * (u - .5);
    const y = v => box.y + box.height / 2 + h * (v - .5);
    await page.mouse.move(x(phone ? .4645 : .35), y(phone ? .3683 : .4));
    await page.mouse.down();
    await page.mouse.move(x(phone ? .7763 : .6), y(phone ? .6391 : .7), { steps: 5 });
    await page.mouse.up();
    await page.locator("#pn-comment").waitFor({ state: "visible" });
    const tags = page.locator(".pn-categories button");
    if (phone) {
      await tags.nth(1).tap();
      await tags.nth(4).tap();
    } else await tags.first().click();
    const comment = phone ? "Check where the stone path meets the lawn." : "Check the wall beside the lane.";
    await page.locator("#pn-comment").fill(comment);
    if (evidence) await page.screenshot({ path: evidence + (phone ? "/phone.png" : "/desktop.png"), scale: "css" });
    if (!phone) {
      await page.locator("#pn-comment").fill("");
      await page.locator("#pn-comment").pressSequentially("wall fades GFC");
    } else {
      // Reproduce the 420×372 save-time keyboard viewport from #768.
      await page.setViewportSize({ width: 420, height: 372 });
    }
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
    if (phone && evidence) require("node:fs").writeFileSync(evidence + "/after.note.json", JSON.stringify(meta, null, 2) + "\n");
    for (const image of [note.cleanDataUrl, note.annotatedDataUrl]) {
      const png = Buffer.from(image.split(",")[1], "base64");
      assert.equal(meta.capture.width, png.readUInt32BE(16));
      assert.equal(meta.capture.height, png.readUInt32BE(20));
    }
    assert.equal(meta.viewport.height, viewport.height);
    assert.equal(meta.capture.orientation, phone ? "portrait" : "landscape");
    assert.deepEqual(meta.categories, phone ? ["Wrong shape/position", "Material/texture"] : ["Missing object"]);
    if (phone) {
      assert.equal(meta.area.id, "elena-south");
      assert.equal(meta.target.ownerArea, "middle-pool");
      assert.equal(meta.target.featureId, "middle-pool-north-lawn");
    }
    assert.equal(meta.camera.eyeHeightM, meta.camera.position[1] - meta.player.position[1]);
    assert.ok(meta.camera.focalLengthMm > 0);
    assert.ok(Math.abs(meta.camera.fov - (phone ? 78 : 62)) < 1e-6);
    assert.equal(meta.target.meshName, meta.raycast.hits[0].meshName);
    assert.ok(meta.target.ownerFile, JSON.stringify(meta.target));
    assert.match(meta.build, /^[0-9a-f]{7}$/);
    assert.equal(meta.comment, phone ? comment : "wall fades GFC");
    assert.ok(meta.raycast.hits.length > 0, "Nothing found under the mark");
    const open = new URL(meta.links.openUrl), base = new URL(meta.links.inspectUrl);
    assert.equal(open.pathname, "/afterlight");
    assert.equal(open.searchParams.get("cam"), cam);
    assert.equal(open.searchParams.get("t"), "midday");
    assert.equal(open.searchParams.get("q"), "performance");
    assert.equal(base.pathname, "/base");
    const [east, south] = open.searchParams.get("pose").split(",").map(Number);
    assert.ok(Math.hypot(east - before[0], south - before[1]) < 0.01);
    assert.deepEqual(errors, []);
    console.log("PASS notes in Afterlight", meta.id, meta.raycast.meshNames.slice(0, 3), open.href);
  } finally { await browser.close(); await server.close(); }
})().catch((e) => { console.error(e); process.exitCode = 1; });
