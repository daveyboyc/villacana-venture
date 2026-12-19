const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const http = require("node:http");
const os = require("node:os");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const ts = require("typescript");

(async () => {
  // Boot the real Deno Deploy relay handler on a local HTTP port backed by a mocked GitHub API.
  const relaySrc = fs.readFileSync(path.resolve("integrations/play-notes-relay/relay.ts"), "utf8");
  const relayJs = ts.transpileModule(relaySrc, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const tmpRelay = path.join(os.tmpdir(), `play-notes-relay-e2e-${process.pid}.mjs`);
  fs.writeFileSync(tmpRelay, relayJs, "utf8");
  const { createRelayHandler } = await import(pathToFileURL(tmpRelay).href);

  const blobs = new Map();
  let blobSeq = 0;
  let lastTree = null;
  let lastCommit = null;
  let patchedRef = null;

  const mockGitHubFetch = async (url, init = {}) => {
    const u = new URL(String(url));
    const method = (init.method || "GET").toUpperCase();
    const pathname = u.pathname.replace("/repos/daveyboyc/villacana-venture", "");
    assert.equal(init.headers?.Authorization, "Bearer server_side_gh_pat");

    if (method === "GET" && pathname === "/git/ref/heads/main") {
      return new Response(JSON.stringify({ object: { sha: "head0001" } }), { status: 200 });
    }
    if (method === "GET" && pathname === "/git/commits/head0001") {
      return new Response(JSON.stringify({ tree: { sha: "basetree0001" } }), { status: 200 });
    }
    if (method === "POST" && pathname === "/git/blobs") {
      const sha = `blob_${++blobSeq}`;
      blobs.set(sha, JSON.parse(String(init.body)));
      return new Response(JSON.stringify({ sha }), { status: 201 });
    }
    if (method === "POST" && pathname === "/git/trees") {
      lastTree = JSON.parse(String(init.body));
      return new Response(JSON.stringify({ sha: "newtree0001" }), { status: 201 });
    }
    if (method === "POST" && pathname === "/git/commits") {
      lastCommit = JSON.parse(String(init.body));
      return new Response(JSON.stringify({ sha: "newcommit0001" }), { status: 201 });
    }
    if (method === "PATCH" && pathname === "/git/refs/heads/main") {
      patchedRef = JSON.parse(String(init.body));
      return new Response(JSON.stringify({ object: { sha: patchedRef.sha } }), { status: 200 });
    }
    return new Response(JSON.stringify({ message: `Unhandled ${method} ${pathname}` }), { status: 404 });
  };

  const relayHandler = createRelayHandler(
    { GITHUB_TOKEN: "server_side_gh_pat", PLAY_NOTES_PASSCODE: "pin-42" },
    mockGitHubFetch
  );

  const relayServer = http.createServer(async (req, res) => {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const body = chunks.length ? Buffer.concat(chunks) : undefined;
    const fullUrl = `http://127.0.0.1:${relayServer.address().port}${req.url}`;
    const webReq = new Request(fullUrl, {
      method: req.method,
      headers: req.headers,
      body: req.method === "GET" || req.method === "HEAD" || req.method === "OPTIONS" ? undefined : body,
    });
    const webRes = await relayHandler(webReq);
    res.writeHead(webRes.status, Object.fromEntries(webRes.headers.entries()));
    const ab = await webRes.arrayBuffer();
    res.end(Buffer.from(ab));
  });
  await new Promise((resolve) => relayServer.listen(0, "127.0.0.1", resolve));
  const relayUrl = `http://127.0.0.1:${relayServer.address().port}`;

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
      viewport: { width: 1280, height: 800 },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();
    const errors = [];
    page.setDefaultTimeout(120000);
    page.on("pageerror", (e) => errors.push(e.message));

    // 1) Verify canonical app routing forwards ?mode=notes&relay=... into Play iframe and strips passcode from top URL.
    await page.goto(`${url}/?view=fps&mode=notes&relay=${encodeURIComponent(relayUrl)}&passcode=pin-42`);
    const iframeSrc = new URL(await page.locator("#resort-scene").getAttribute("src"));
    assert.equal(iframeSrc.searchParams.get("weapon"), "shotgun");
    assert.equal(iframeSrc.searchParams.get("mode"), "notes");
    assert.equal(iframeSrc.searchParams.get("relay"), relayUrl);
    assert.equal(iframeSrc.searchParams.get("passcode"), "pin-42");
    assert.equal(new URL(page.url()).searchParams.has("passcode"), false, "Expected passcode scrubbed from top URL");

    // 2) Load real 3D Play scene on desktop with zero GitHub token in browser — only the Deno Deploy relay!
    await page.goto(url + "/slice.html?pool=north&view=walk&camera=first&weapon=shotgun&details=0");
    const hud = page.locator("#shotgun-hud");
    await page.locator("#scene[data-ready=true]").waitFor();
    await page.locator("#sg-start").click();
    assert.equal(await hud.getAttribute("data-play-tool"), "shotgun");
    assert.equal(await page.locator("#sg-weapon").isVisible(), true);

    // Toggle to Notes mode via HUD button: gun disappears, Notes HUD appears.
    await page.locator("#sg-mode").click();
    assert.equal(await hud.getAttribute("data-play-tool"), "notes");
    assert.equal(await page.locator("#sg-weapon").isVisible(), false);
    assert.equal(await page.locator("#sg-fire").isVisible(), false);
    assert.equal(await page.locator("#sg-crosshair").isVisible(), false);
    assert.equal(await page.locator("#pn-capture").isVisible(), true);
    assert.equal(await page.locator("#pn-open-drawer").isVisible(), true);
    assert.equal(new URL(page.url()).searchParams.get("mode"), "notes");

    // Firing key must do nothing in Notes mode.
    await page.keyboard.press("KeyF");
    assert.equal(await hud.getAttribute("data-shots"), "0");

    // Connect Deno Deploy relay inside Auto-Sync tab (zero GitHub token in browser!).
    await page.locator("#pn-open-drawer").click();
    await page.locator("#pn-tab-github").click();
    await page.locator("#pn-relay-url").fill(relayUrl);
    await page.locator("#pn-relay-passcode").fill("pin-42");
    await page.locator("#pn-relay-save").click();
    await page.locator("#pn-relay-status[data-kind=ok]").waitFor();
    assert.match(await page.locator("#pn-relay-status").textContent(), /Connected ✓/);
    await page.locator("#pn-drawer-close").click();

    // Capture screenshot with C hotkey, draw a Box highlight, toggle to Draw and add a freehand highlight.
    await page.keyboard.press("KeyC");
    const overlay = page.locator("#play-notes-overlay");
    await overlay.waitFor({ state: "visible" });

    const canvasBox = await page.locator("#pn-canvas").boundingBox();
    assert.ok(canvasBox && canvasBox.width > 400 && canvasBox.height > 300);

    // 1) Drag a box highlight
    await page.mouse.move(canvasBox.x + canvasBox.width * 0.35, canvasBox.y + canvasBox.height * 0.35);
    await page.mouse.down();
    await page.mouse.move(canvasBox.x + canvasBox.width * 0.58, canvasBox.y + canvasBox.height * 0.58, { steps: 6 });
    await page.mouse.up();

    // Comment composer opens and focuses right after highlight finishes.
    await page.locator("#pn-composer").waitFor({ state: "visible" });
    assert.equal(await page.locator("#pn-undo").isDisabled(), false);

    // 2) Switch highlight tool to Draw (freehand) and draw a loop
    await page.locator("#pn-tool-freehand").click();
    assert.equal(await page.locator("#pn-tool-freehand").getAttribute("aria-pressed"), "true");
    assert.equal(await page.locator("#pn-tool-box").getAttribute("aria-pressed"), "false");

    await page.mouse.move(canvasBox.x + canvasBox.width * 0.62, canvasBox.y + canvasBox.height * 0.42);
    await page.mouse.down();
    await page.mouse.move(canvasBox.x + canvasBox.width * 0.72, canvasBox.y + canvasBox.height * 0.44, { steps: 4 });
    await page.mouse.move(canvasBox.x + canvasBox.width * 0.70, canvasBox.y + canvasBox.height * 0.55, { steps: 4 });
    await page.mouse.move(canvasBox.x + canvasBox.width * 0.62, canvasBox.y + canvasBox.height * 0.43, { steps: 4 });
    await page.mouse.up();

    // Type note and press Enter -> autosaves locally and pushes automatically through relay to GitHub!
    const commentText = "Pool wall edge is misaligned with the paving";
    await page.locator("#pn-comment").fill(commentText);
    await page.locator("#pn-comment").press("Enter");

    // Overlay closes immediately so user returns to walking.
    await overlay.waitFor({ state: "hidden" });

    // Wait for real relay -> mocked GitHub commit to complete.
    await page.locator("#pn-toast[data-kind=ok]").waitFor({ state: "visible" });

    assert.ok(lastTree && lastCommit && patchedRef, "Expected full relay -> GitHub Git Data API commit sequence");
    assert.equal(patchedRef.sha, "newcommit0001");
    assert.equal(lastTree.tree.length, 4);
    const paths = lastTree.tree.map((e) => e.path).sort();
    assert.ok(paths.every((p) => p.startsWith("feedback/play-notes/")), `Unexpected paths: ${paths.join(", ")}`);
    assert.ok(paths.some((p) => p.endsWith("/annotated.png")));
    assert.ok(paths.some((p) => p.endsWith("/clean.png")));
    assert.ok(paths.some((p) => p.endsWith("/note.json")));
    assert.ok(paths.some((p) => p.endsWith("/README.md")));

    const noteEntry = lastTree.tree.find((e) => e.path.endsWith("/note.json"));
    const noteBlob = blobs.get(noteEntry.sha);
    const meta = JSON.parse(noteBlob.content);
    assert.equal(meta.comment, commentText);
    assert.equal(meta.highlights.length, 2);
    assert.equal(meta.highlights[0].kind, "box");
    assert.equal(meta.highlights[1].kind, "freehand");
    assert.ok(meta.highlights[1].points.length >= 2);
    assert.equal(meta.viewport.mobile, false);
    assert.ok(meta.camera.position.length === 3);
    assert.ok(meta.player.position.length === 3);
    assert.ok(meta.area.id && meta.area.name);
    assert.ok(meta.raycast.hits.length > 0, "Expected 3D raycast hits under highlighted area");
    assert.ok(meta.links.inspectUrl.includes("?view=overview"));

    const annotatedEntry = lastTree.tree.find((e) => e.path.endsWith("/annotated.png"));
    const annotatedBlob = blobs.get(annotatedEntry.sha);
    assert.equal(annotatedBlob.encoding, "base64");
    assert.ok(annotatedBlob.content.length > 500, "Annotated PNG blob looks too small");

    // Verify Saved Notes drawer shows synced note with link to GitHub folder.
    await page.locator("#pn-open-drawer").click();
    assert.equal(await page.locator("#pn-count").textContent(), "1");
    assert.match(await page.locator(".pn-note-card").first().textContent(), /Saved to GitHub ✓/);
    const ghHref = await page.locator(".pn-note-link").first().getAttribute("href");
    assert.ok(ghHref.startsWith("https://github.com/daveyboyc/villacana-venture/tree/main/feedback/play-notes/"));
    await page.locator("#pn-drawer-close").click();

    // Verify switching back to Shotgun via N key restores weapon HUD.
    await page.keyboard.press("KeyN");
    assert.equal(await hud.getAttribute("data-play-tool"), "shotgun");
    assert.equal(await page.locator("#sg-weapon").isVisible(), true);

    assert.deepEqual(errors, []);
    console.log("Desktop Play Notes mode (Deno relay E2E + box + freehand + raycast + Enter autosave) passed.");
  } finally {
    await browser.close();
    await server.close();
    relayServer.close();
    fs.rmSync(tmpRelay, { force: true });
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
