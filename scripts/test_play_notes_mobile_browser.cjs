const { chromium } = require("playwright");
const assert = require("node:assert/strict");

function rectsOverlap(a, b, pad = 0) {
  return !(
    a.x + a.width <= b.x + pad ||
    b.x + b.width <= a.x + pad ||
    a.y + a.height <= b.y + pad ||
    b.y + b.height <= a.y + pad
  );
}

function assertInsideFrame(label, box, frameBox) {
  assert.ok(box && box.width > 0 && box.height > 0, `${label}: missing or zero-size bounding box`);
  assert.ok(
    box.x >= frameBox.x - 1 &&
      box.y >= frameBox.y - 1 &&
      box.x + box.width <= frameBox.x + frameBox.width + 1 &&
      box.y + box.height <= frameBox.y + frameBox.height + 1,
    `${label} clipped outside iframe: ${JSON.stringify(box)} vs frame ${JSON.stringify(frameBox)}`
  );
}

function assertNoOverlaps(entries) {
  for (let i = 0; i < entries.length; i++) {
    for (let j = i + 1; j < entries.length; j++) {
      const [nameA, boxA] = entries[i];
      const [nameB, boxB] = entries[j];
      assert.equal(
        rectsOverlap(boxA, boxB, 1),
        false,
        `Overlap detected between ${nameA} (${JSON.stringify(boxA)}) and ${nameB} (${JSON.stringify(boxB)})`
      );
    }
  }
}

(async () => {
  const { createServer } = await import("vite");
  const server = await createServer({
    server: { host: "127.0.0.1", port: 0, strictPort: false },
    logLevel: "error",
  });
  await server.listen();
  const url = "http://127.0.0.1:" + server.httpServer.address().port;
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
    args: [
      "--no-sandbox",
      "--use-gl=angle",
      "--use-angle=swiftshader",
      "--enable-unsafe-swiftshader",
    ],
  });

  try {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 1,
      isMobile: true,
      hasTouch: true,
    });
    const page = await context.newPage();
    const errors = [];
    page.setDefaultTimeout(240000);
    page.on("pageerror", (e) => errors.push(e.message));

    // Mock GitHub Git Data API calls across multiple atomic commits.
    const blobs = new Map();
    const commits = [];
    let blobSeq = 0;
    let commitSeq = 0;
    let currentHead = "head0001";
    const commitTrees = new Map([["head0001", "basetree0001"]]);

    await page.route("https://api.github.com/repos/daveyboyc/villacana-venture**", async (route) => {
      const req = route.request();
      const method = req.method();
      const pathname = new URL(req.url()).pathname.replace("/repos/daveyboyc/villacana-venture", "");
      const auth = req.headers()["authorization"];
      assert.equal(auth, "Bearer test_mobile_pat_999", "Expected Authorization header with configured PAT");

      if (method === "GET" && pathname === "") {
        return route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({ permissions: { push: true } }),
        });
      }
      if (method === "GET" && pathname === "/git/ref/heads/main") {
        return route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({ object: { sha: currentHead } }),
        });
      }
      if (method === "GET" && pathname.startsWith("/git/commits/")) {
        const sha = pathname.slice("/git/commits/".length);
        const treeSha = commitTrees.get(sha) || "basetree0001";
        return route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({ tree: { sha: treeSha } }),
        });
      }
      if (method === "POST" && pathname === "/git/blobs") {
        const body = req.postDataJSON();
        const sha = `blob_${++blobSeq}`;
        blobs.set(sha, body);
        return route.fulfill({
          status: 201,
          contentType: "application/json",
          body: JSON.stringify({ sha }),
        });
      }
      if (method === "POST" && pathname === "/git/trees") {
        const treePayload = req.postDataJSON();
        const sha = `tree_${commitSeq + 1}`;
        commits.push({ tree: treePayload, treeSha: sha, commit: null, ref: null });
        return route.fulfill({
          status: 201,
          contentType: "application/json",
          body: JSON.stringify({ sha }),
        });
      }
      if (method === "POST" && pathname === "/git/commits") {
        const commitPayload = req.postDataJSON();
        const sha = `commit_${++commitSeq}`;
        commitTrees.set(sha, commitPayload.tree);
        commits[commits.length - 1].commit = commitPayload;
        commits[commits.length - 1].commitSha = sha;
        return route.fulfill({
          status: 201,
          contentType: "application/json",
          body: JSON.stringify({ sha }),
        });
      }
      if (method === "PATCH" && pathname === "/git/refs/heads/main") {
        const refPayload = req.postDataJSON();
        currentHead = refPayload.sha;
        commits[commits.length - 1].ref = refPayload;
        return route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({ object: { sha: currentHead } }),
        });
      }
      return route.fulfill({
        status: 404,
        contentType: "application/json",
        body: JSON.stringify({ message: `Unhandled ${method} ${pathname}` }),
      });
    });

    const cdp = await context.newCDPSession(page);
    const touch = (type, points) =>
      cdp.send("Input.dispatchTouchEvent", {
        type,
        touchPoints: points.map(([id, x, y]) => ({
          id,
          x: Math.round(x),
          y: Math.round(y),
          radiusX: 4,
          radiusY: 4,
          force: 1,
        })),
      });

    async function touchDrag(startX, startY, waypoints, { palmId = null } = {}) {
      await touch("touchStart", [[1, startX, startY]]);
      let curX = startX;
      let curY = startY;
      for (let w = 0; w < waypoints.length; w++) {
        const [tx, ty] = waypoints[w];
        const steps = 4;
        for (let s = 1; s <= steps; s++) {
          curX = curX + (tx - curX) * (s / steps);
          curY = curY + (ty - curY) * (s / steps);
          const pts = [[1, curX, curY]];
          // Optionally exercise palm/secondary-finger safety mid-stroke.
          if (palmId && w === 0 && s === 2) {
            await touch("touchStart", [[1, curX, curY], [palmId, startX + 80, startY + 90]]);
            await touch("touchMove", [[1, curX, curY], [palmId, startX + 100, startY + 110]]);
            await touch("touchEnd", [[palmId, startX + 100, startY + 110]]);
          } else {
            await touch("touchMove", pts);
          }
        }
      }
      await touch("touchEnd", []);
    }

    async function checkTopBarLayout(frame, frameBox, mode, minTapH) {
      const brand = await frame.locator(".sg-top > span").boundingBox();
      const selectors =
        mode === "shotgun"
          ? ["#sg-mode", "#sg-camera", "#sg-mute", "#sg-pause"]
          : ["#sg-mode", "#sg-camera", "#sg-pause"];
      const entries = [["brand", brand]];
      assertInsideFrame(`${mode} .sg-top brand`, brand, frameBox);
      for (const sel of selectors) {
        const box = await frame.locator(sel).boundingBox();
        assertInsideFrame(`${mode} ${sel}`, box, frameBox);
        assert.ok(
          box.height >= minTapH - 1,
          `${mode} ${sel} tap target height ${box.height}px < ${minTapH}px`
        );
        entries.push([sel, box]);
      }
      assertNoOverlaps(entries);
    }

    async function checkNotesHudLayout(frame, frameBox, label, minTapH) {
      await checkTopBarLayout(frame, frameBox, "notes", minTapH);
      const hudIds = ["#pn-area-chip", "#pn-open-drawer", "#pn-capture", "#walk-pad", "#jump"];
      const entries = [];
      for (const sel of hudIds) {
        const box = await frame.locator(sel).boundingBox();
        assertInsideFrame(`${label} ${sel}`, box, frameBox);
        entries.push([sel, box]);
      }
      const topBarBox = await frame.locator(".sg-top").boundingBox();
      entries.push([".sg-top", topBarBox]);
      assertNoOverlaps(entries);

      // Verify #gate-control also fits with zero overlaps when unhidden near the coastal gate.
      const gateBox = await frame.locator("#gate-control").evaluate((el) => {
        const wasHidden = el.hidden;
        el.hidden = false;
        const r = el.getBoundingClientRect();
        el.hidden = wasHidden;
        return { x: r.x, y: r.y, width: r.width, height: r.height };
      });
      const gatePageBox = {
        x: frameBox.x + gateBox.x,
        y: frameBox.y + gateBox.y,
        width: gateBox.width,
        height: gateBox.height,
      };
      assertInsideFrame(`${label} #gate-control`, gatePageBox, frameBox);
      assertNoOverlaps([...entries, ["#gate-control", gatePageBox]]);

      // Tap target check on Notes HUD buttons.
      const drawerBtn = await frame.locator("#pn-open-drawer").boundingBox();
      const captureBtn = await frame.locator("#pn-capture").boundingBox();
      assert.ok(drawerBtn.height >= minTapH - 1, `${label} #pn-open-drawer height ${drawerBtn.height}px < ${minTapH}px`);
      assert.ok(captureBtn.height >= 70 && captureBtn.width >= 70, `${label} #pn-capture size too small`);
    }

    function assertValidCommit(record, expectedComment) {
      assert.ok(record && record.tree && record.commit && record.ref, "Incomplete GitHub commit record");
      assert.equal(record.tree.tree.length, 4, "Expected 4 files in atomic commit tree");
      const paths = record.tree.tree.map((e) => e.path).sort();
      assert.ok(paths.every((p) => p.startsWith("feedback/play-notes/")), `Unexpected paths: ${paths.join(", ")}`);
      assert.ok(paths.some((p) => p.endsWith("/annotated.png")));
      assert.ok(paths.some((p) => p.endsWith("/clean.png")));
      assert.ok(paths.some((p) => p.endsWith("/note.json")));
      assert.ok(paths.some((p) => p.endsWith("/README.md")));

      const noteEntry = record.tree.tree.find((e) => e.path.endsWith("/note.json"));
      const noteBlob = blobs.get(noteEntry.sha);
      assert.equal(noteBlob.encoding, "utf-8");
      const meta = JSON.parse(noteBlob.content);
      assert.equal(meta.comment, expectedComment);
      assert.equal(meta.viewport.mobile, true, "Expected viewport.mobile === true on mobile capture");
      assert.equal(meta.highlights.length, 2, `Expected 2 highlights, got ${meta.highlights.length}`);
      assert.equal(meta.highlights[0].kind, "box");
      assert.equal(meta.highlights[1].kind, "freehand");
      assert.ok(meta.highlights[1].points.length >= 2, "Expected freehand highlight to have >= 2 points");

      const annotatedEntry = record.tree.tree.find((e) => e.path.endsWith("/annotated.png"));
      const cleanEntry = record.tree.tree.find((e) => e.path.endsWith("/clean.png"));
      const readmeEntry = record.tree.tree.find((e) => e.path.endsWith("/README.md"));
      const annotatedBlob = blobs.get(annotatedEntry.sha);
      const cleanBlob = blobs.get(cleanEntry.sha);
      const readmeBlob = blobs.get(readmeEntry.sha);
      assert.equal(annotatedBlob.encoding, "base64");
      assert.equal(cleanBlob.encoding, "base64");
      assert.ok(annotatedBlob.content.length > 500, "Annotated PNG blob too small");
      assert.ok(cleanBlob.content.length > 500, "Clean PNG blob too small");
      assert.ok(Buffer.from(annotatedBlob.content, "base64").subarray(0, 4).toString("hex") === "89504e47", "Annotated blob is not valid PNG");
      assert.ok(Buffer.from(cleanBlob.content, "base64").subarray(0, 4).toString("hex") === "89504e47", "Clean blob is not valid PNG");
      assert.ok(readmeBlob.content.includes(expectedComment), "README.md missing note comment");
      return meta;
    }

    // ==================== PORTRAIT (390x844) ====================
    await page.goto(url + "/?view=fps");
    const frame = page.frameLocator("#resort-scene");
    const hud = frame.locator("#shotgun-hud");
    await frame.locator("#scene[data-ready=true]").waitFor();
    console.log("Mobile scene ready");
    page.setDefaultTimeout(45000);
    await frame.locator("#sg-start").tap();
    assert.equal(await hud.getAttribute("data-play-tool"), "shotgun");
    assert.equal(await frame.locator("#sg-weapon").isVisible(), true);

    let frameBox = await page.locator("#resort-scene").boundingBox();
    assert.ok(frameBox && frameBox.width === 390, `Expected 390px iframe width, got ${JSON.stringify(frameBox)}`);

    // Check .sg-top in Shotgun mode at 390x844 (4 buttons + brand must fit without overflow/overlap).
    await checkTopBarLayout(frame, frameBox, "shotgun", 44);
    console.log("Portrait shotgun top bar OK");

    // Switch into Notes mode via tap (#sg-mode): shotgun HUD hidden, Notes HUD visible.
    await frame.locator("#sg-mode").tap();
    assert.equal(await hud.getAttribute("data-play-tool"), "notes");
    assert.equal(await frame.locator("#sg-weapon").isVisible(), false);
    assert.equal(await frame.locator("#sg-fire").isVisible(), false);
    assert.equal(await frame.locator("#sg-reload").isVisible(), false);
    assert.equal(await frame.locator("#sg-crosshair").isVisible(), false);
    assert.equal(await frame.locator(".sg-bottom").isVisible(), false);
    assert.equal(await frame.locator("#sg-mute").isVisible(), false);
    assert.equal(await frame.locator("#pn-capture").isVisible(), true);
    assert.equal(await frame.locator("#pn-open-drawer").isVisible(), true);
    assert.equal(await frame.locator("#pn-area-chip").isVisible(), true);

    // Hotkey badge <small>C</small> must be hidden on coarse-pointer touch devices.
    assert.equal(await frame.locator("#pn-capture small").isVisible(), false, "Keyboard shortcut badge C should be hidden on touch devices");

    // Check all Notes HUD elements in portrait 390x844.
    await checkNotesHudLayout(frame, frameBox, "portrait-390x844", 44);
    console.log("Portrait notes HUD OK");

    // Check primary Deno Deploy relay inputs + advanced direct PAT fallback inside mobile drawer (16px font-size + stacked layout).
    await frame.locator("#pn-open-drawer").tap();
    await frame.locator("#pn-tab-github").tap();
    const relayFontPx = await frame.locator("#pn-relay-url").evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
    assert.ok(relayFontPx >= 16, `Expected #pn-relay-url font-size >= 16px on mobile to prevent iOS zoom, got ${relayFontPx}px`);
    await frame.locator("#pn-direct-details > summary").tap();
    const ghFontPx = await frame.locator("#pn-gh-token").evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
    assert.ok(ghFontPx >= 16, `Expected #pn-gh-token font-size >= 16px on mobile to prevent iOS zoom, got ${ghFontPx}px`);
    const ownerBox = await frame.locator("#pn-gh-owner").boundingBox();
    const repoBox = await frame.locator("#pn-gh-repo").boundingBox();
    assert.ok(repoBox.y >= ownerBox.y + ownerBox.height - 1, "Expected single-column stacked GitHub owner/repo inputs on narrow portrait");

    await frame.locator("#pn-gh-token").fill("test_mobile_pat_999");
    await frame.locator("#pn-gh-save").tap();
    await frame.locator("#pn-gh-status[data-kind=ok]").waitFor();
    await frame.locator("#pn-drawer-close").tap();
    console.log("Mobile Auto-Sync + direct PAT fallback config OK");

    // Capture screenshot in portrait via tap on #pn-capture.
    await frame.locator("#pn-capture").tap();
    const overlay = frame.locator("#play-notes-overlay");
    await overlay.waitFor({ state: "visible" });
    console.log("Portrait capture overlay visible");

    // Verify portrait overlay toolbar buttons fit within 390px with >=44px tap targets and no overlap.
    const toolBtnEntries = [];
    for (const sel of ["#pn-tool-box", "#pn-tool-freehand", "#pn-undo", "#pn-clear", "#pn-cancel"]) {
      const b = await frame.locator(sel).boundingBox();
      assertInsideFrame(`portrait overlay ${sel}`, b, frameBox);
      assert.ok(b.height >= 44 - 1, `portrait overlay ${sel} height ${b.height}px < 44px`);
      toolBtnEntries.push([sel, b]);
    }
    assertNoOverlaps(toolBtnEntries);

    // 1) Draw a Box highlight using real CDP touch events (with secondary palm touch ignored mid-stroke).
    const canvasBox = await frame.locator("#pn-canvas").boundingBox();
    assert.ok(canvasBox && canvasBox.width > 200 && canvasBox.height > 200);
    await touchDrag(
      canvasBox.x + canvasBox.width * 0.25,
      canvasBox.y + canvasBox.height * 0.28,
      [[canvasBox.x + canvasBox.width * 0.62, canvasBox.y + canvasBox.height * 0.56]],
      { palmId: 2 }
    );

    // Composer must open and remain strictly inside viewport with 16px textarea font and touch-adapted helper text.
    await frame.locator("#pn-composer").waitFor({ state: "visible" });
    const composerBox = await frame.locator("#pn-composer").boundingBox();
    assertInsideFrame("portrait #pn-composer", composerBox, frameBox);
    const commentFontPx = await frame.locator("#pn-comment").evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
    assert.ok(commentFontPx >= 16, `Expected #pn-comment font-size >= 16px on mobile, got ${commentFontPx}px`);
    const metaText = await frame.locator("#pn-composer-meta").textContent();
    assert.match(metaText, /Tap Save or press Enter/i, `Expected touch-adapted helper copy, got "${metaText}"`);
    assert.equal(await frame.locator("#pn-undo").isDisabled(), false);

    // 2) Tap Draw (#pn-tool-freehand) and draw a freehand stroke using real CDP touch events.
    await frame.locator("#pn-tool-freehand").tap();
    assert.equal(await frame.locator("#pn-tool-freehand").getAttribute("aria-pressed"), "true");
    const canvasBox2 = await frame.locator("#pn-canvas").boundingBox();
    await touchDrag(
      canvasBox2.x + canvasBox2.width * 0.30,
      canvasBox2.y + canvasBox2.height * 0.65,
      [
        [canvasBox2.x + canvasBox2.width * 0.55, canvasBox2.y + canvasBox2.height * 0.68],
        [canvasBox2.x + canvasBox2.width * 0.52, canvasBox2.y + canvasBox2.height * 0.80],
        [canvasBox2.x + canvasBox2.width * 0.32, canvasBox2.y + canvasBox2.height * 0.72],
      ]
    );

    // Type note and tap #pn-save to autosave & push atomically to mocked GitHub.
    const portraitComment = "Portrait mobile note: pergola beam slightly offset from patio wall";
    await frame.locator("#pn-comment").fill(portraitComment);
    await frame.locator("#pn-save").tap();
    await overlay.waitFor({ state: "hidden" });

    await page.waitForFunction(() => {
      const toast = document.querySelector("#resort-scene")?.contentDocument?.querySelector("#pn-toast");
      return Boolean(toast && !toast.hidden && toast.dataset.kind === "ok");
    });

    assert.equal(commits.length, 1, "Expected 1 mocked GitHub commit after portrait save");
    const portraitMeta = assertValidCommit(commits[0], portraitComment);
    console.log("Portrait 390x844 capture + box/draw + GitHub commit verified:", portraitMeta.id);

    // Open Saved Notes drawer on 390px portrait and verify zero horizontal overflow & card bounds.
    await frame.locator("#pn-open-drawer").tap();
    assert.equal(await frame.locator("#pn-count").textContent(), "1");
    const card = frame.locator(".pn-note-card").first();
    await card.waitFor({ state: "visible" });
    assert.match(await card.textContent(), /Saved to GitHub ✓/);
    const cardBox = await card.boundingBox();
    assertInsideFrame("portrait .pn-note-card", cardBox, frameBox);
    const overflowInfo = await frame.locator("#pn-panel-notes").evaluate((el) => ({
      scrollWidth: el.scrollWidth,
      clientWidth: el.clientWidth,
      panelScrollWidth: el.closest(".pn-drawer-panel").scrollWidth,
      panelClientWidth: el.closest(".pn-drawer-panel").clientWidth,
    }));
    assert.ok(
      overflowInfo.scrollWidth <= overflowInfo.clientWidth + 1 &&
        overflowInfo.panelScrollWidth <= overflowInfo.panelClientWidth + 1,
      `Horizontal overflow in portrait Saved Notes drawer: ${JSON.stringify(overflowInfo)}`
    );
    await frame.locator("#pn-drawer-close").tap();

    // ==================== LANDSCAPE (844x390) ====================
    await page.setViewportSize({ width: 844, height: 390 });
    await page.waitForFunction(() => {
      const f = document.querySelector("#resort-scene");
      return f && Math.round(f.getBoundingClientRect().width) === 844;
    });
    frameBox = await page.locator("#resort-scene").boundingBox();
    assert.ok(frameBox && frameBox.width === 844, `Expected 844px landscape iframe width, got ${JSON.stringify(frameBox)}`);

    // Verify all Notes HUD elements in landscape 844x390 fit inside viewport with zero overlaps.
    await checkNotesHudLayout(frame, frameBox, "landscape-844x390", 40);

    // Also briefly check Shotgun top bar in landscape doesn't overflow/overlap, then return to Notes.
    await frame.locator("#sg-mode").tap();
    assert.equal(await hud.getAttribute("data-play-tool"), "shotgun");
    await checkTopBarLayout(frame, frameBox, "shotgun", 40);
    await frame.locator("#sg-mode").tap();
    assert.equal(await hud.getAttribute("data-play-tool"), "notes");

    // Capture a second note in landscape, draw Box + Freehand via touch, and submit via Enter key.
    await frame.locator("#pn-capture").tap();
    await overlay.waitFor({ state: "visible" });

    // Switch back to Box tool first (preferred tool was left on freehand from portrait).
    await frame.locator("#pn-tool-box").tap();
    assert.equal(await frame.locator("#pn-tool-box").getAttribute("aria-pressed"), "true");

    // Verify single-row landscape toolbar buttons stay aligned on one row and inside viewport.
    const lsToolBoxes = [];
    for (const sel of ["#pn-tool-box", "#pn-tool-freehand", "#pn-undo", "#pn-clear", "#pn-cancel"]) {
      const b = await frame.locator(sel).boundingBox();
      assertInsideFrame(`landscape overlay ${sel}`, b, frameBox);
      assert.ok(b.height >= 40 - 1, `landscape overlay ${sel} height ${b.height}px < 40px`);
      lsToolBoxes.push([sel, b]);
    }
    assertNoOverlaps(lsToolBoxes);
    const minRowY = Math.min(...lsToolBoxes.map(([, b]) => b.y));
    const maxRowY = Math.max(...lsToolBoxes.map(([, b]) => b.y));
    assert.ok(maxRowY - minRowY <= 6, `Expected single-row landscape toolbar, got y spread ${maxRowY - minRowY}px`);

    const lsCanvasBox = await frame.locator("#pn-canvas").boundingBox();
    assert.ok(lsCanvasBox.height >= 180, `Expected generous landscape stage height, got ${lsCanvasBox.height}px`);

    // 1) Landscape Box highlight via CDP touch.
    await touchDrag(
      lsCanvasBox.x + lsCanvasBox.width * 0.22,
      lsCanvasBox.y + lsCanvasBox.height * 0.25,
      [[lsCanvasBox.x + lsCanvasBox.width * 0.45, lsCanvasBox.y + lsCanvasBox.height * 0.68]]
    );
    await frame.locator("#pn-composer").waitFor({ state: "visible" });

    // Verify single-row horizontal composer (textarea + Save side-by-side) in landscape.
    const lsComposerBox = await frame.locator("#pn-composer").boundingBox();
    const lsTextareaBox = await frame.locator("#pn-comment").boundingBox();
    const lsSaveBox = await frame.locator("#pn-save").boundingBox();
    assertInsideFrame("landscape #pn-composer", lsComposerBox, frameBox);
    assert.ok(
      lsSaveBox.x >= lsTextareaBox.x + lsTextareaBox.width - 1 &&
        Math.abs((lsSaveBox.y + lsSaveBox.height / 2) - (lsTextareaBox.y + lsTextareaBox.height / 2)) <= 8,
      `Expected horizontal side-by-side composer in landscape: textarea=${JSON.stringify(lsTextareaBox)}, save=${JSON.stringify(lsSaveBox)}`
    );

    // 2) Landscape Freehand highlight via CDP touch.
    await frame.locator("#pn-tool-freehand").tap();
    const lsCanvasBox2 = await frame.locator("#pn-canvas").boundingBox();
    assert.ok(lsCanvasBox2.height >= 150, `Expected >=150px drawing canvas height with landscape composer open, got ${lsCanvasBox2.height}px`);
    await touchDrag(
      lsCanvasBox2.x + lsCanvasBox2.width * 0.56,
      lsCanvasBox2.y + lsCanvasBox2.height * 0.28,
      [
        [lsCanvasBox2.x + lsCanvasBox2.width * 0.72, lsCanvasBox2.y + lsCanvasBox2.height * 0.34],
        [lsCanvasBox2.x + lsCanvasBox2.width * 0.68, lsCanvasBox2.y + lsCanvasBox2.height * 0.66],
      ]
    );

    const landscapeComment = "Landscape mobile note: pool coping step height check";
    await frame.locator("#pn-comment").fill(landscapeComment);
    await frame.locator("#pn-comment").press("Enter");
    await overlay.waitFor({ state: "hidden" });

    await page.waitForFunction(() => {
      const count = document.querySelector("#resort-scene")?.contentDocument?.querySelector("#pn-count")?.textContent;
      const dot = document.querySelector("#resort-scene")?.contentDocument?.querySelector(".pn-sync-dot")?.dataset?.state;
      return count === "2" && dot === "synced";
    });

    assert.equal(commits.length, 2, "Expected 2 mocked GitHub commits after landscape Enter save");
    const landscapeMeta = assertValidCommit(commits[1], landscapeComment);
    console.log("Landscape 844x390 capture + box/draw + Enter GitHub commit verified:", landscapeMeta.id);

    assert.deepEqual(errors, [], `Unexpected pageerror(s): ${errors.join("; ")}`);
    console.log("Mobile Play Notes mode (portrait 390x844 + landscape 844x390 + touch box/draw + GitHub sync) passed.");
  } finally {
    await browser.close();
    await server.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
