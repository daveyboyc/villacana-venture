// Draw, adjust, save, reload and view the walkable area on an emulated phone, then a mouse. The relay is replaced, so
// nothing is published, but each upload must pass the real Worker's own validation and import cleanly.
// node scripts/test_walkable_boundary_browser.cjs [--shots DIR] [--port N] [--afterlight]
const { chromium, devices } = require("playwright");
const assert = require("node:assert/strict");
const path = require("node:path");
const arg = (name) => { const i = process.argv.indexOf(name); return i < 0 ? null : process.argv[i + 1]; };
const RELAY = "https://villacana-play-notes.daveyboyc.workers.dev";
const shots = arg("--shots"), port = Number(arg("--port") ?? 4790);

(async () => {
  process.env.VITE_PLAY_NOTES_RELAY_URL = RELAY;
  const { createServer } = await import("vite");
  const { validNote, noteId } = await import("../integrations/play-notes-relay/intake.js");
  const { fromNote } = await import("./walkable_boundary.mjs");
  const server = await createServer({ server: { host: "127.0.0.1", port, strictPort: true, hmr: false, watch: null }, logLevel: "error" });
  await server.listen();
  const site = `http://127.0.0.1:${port}`;
  const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE, args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const errors = [], uploads = [];
  let offline = true;
  const prepare = async (context) => {
    await context.route(RELAY + "/**", async (route) => {
      const request = route.request(), id = new URL(request.url()).searchParams.get("id");
      if (offline) return route.abort("failed");
      if (request.method() === "POST") {
        const data = request.postDataJSON();
        assert.ok(noteId.test(id) && validNote(data, id), "the Worker must accept the upload");
        assert.equal(request.headers()["x-play-notes-passcode"], undefined, "no pairing key");
        uploads.push(data);
      }
      const githubPath = "feedback/play-notes/" + id;
      return route.fulfill({ json: { ok: true, githubPath, commitSha: "f".repeat(40), githubUrl: "https://github.com/daveyboyc/villacana-venture/tree/play-notes/" + githubPath } });
    });
    const page = await context.newPage();
    page.on("pageerror", (e) => errors.push(e.message));
    page.setDefaultTimeout(20000);
    return page;
  };
  const shot = async (page, name) => { if (shots) await page.screenshot({ path: path.join(shots, name + ".png") }); };
  try {
    // ---------- phone ----------
    const context = await browser.newContext({ ...devices["iPhone 13"] });
    const page = await prepare(context);
    const cdp = await context.newCDPSession(page);
    const touch = (type, ...points) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: points.map(([x, y], id) => ({ x, y, id })) });
    const drag = async (from, to, steps = 8) => {
      await touch("touchStart", from);
      for (let i = 1; i <= steps; i++) await touch("touchMove", [from[0] + ((to[0] - from[0]) * i) / steps, from[1] + ((to[1] - from[1]) * i) / steps]);
      await touch("touchEnd");
    };
    const pinch = async (a, b, c, d) => {
      await touch("touchStart", a); await touch("touchStart", a, b);
      for (let i = 1; i <= 6; i++) { const m = (p, q) => [p[0] + ((q[0] - p[0]) * i) / 6, p[1] + ((q[1] - p[1]) * i) / 6]; await touch("touchMove", m(a, c), m(b, d)); }
      await touch("touchEnd");
    };
    const screen = (x, z) => page.evaluate(([x, z]) => { const r = document.querySelector("#map svg").getBoundingClientRect(); return [r.left + ((x + 260) / 435) * r.width, r.top + ((z + 100) / 365) * r.height]; }, [x, z]);
    const line = () => page.evaluate(() => { const o = document.querySelector("#boundary-layer .outline"); return o ? { closed: o.tagName === "polygon", points: o.getAttribute("points").split(" ").map((p) => p.split(",").map(Number)) } : { closed: false, points: [] }; });
    const width = () => page.evaluate(() => document.querySelector("#map svg").getBoundingClientRect().width);
    const near = (a, b, m) => assert.ok(Math.hypot(a[0] - b[0], a[1] - b[1]) <= m, `${a} should be within ${m} m of ${b}`);
    const tap = async (x, z) => page.touchscreen.tap(...(await screen(x, z)));

    await page.goto(site + "/coverage.html?layer=access");
    await page.getByText("No walkable area drawn yet.").waitFor();
    await page.locator("#draw-boundary").scrollIntoViewIfNeeded();
    await shot(page, "1-start");
    await page.tap("#draw-boundary");
    await page.waitForSelector('[data-place="walk:eva-gate"]', { state: "attached" });
    for (const kind of ["route", "join", "gate", "stairs", "destination"]) assert.ok(await page.locator(`#boundary-layer .place.${kind}`).count(), kind + " shown underneath");
    assert.ok(await page.isDisabled("#boundary-save") && await page.isDisabled("#boundary-close"));

    // Tap points round Calle Elena and the pools, then finish the west side with a dragged stroke.
    const corners = [[-205, -10], [-120, -60], [20, 60], [35, 110]];
    for (const c of corners) await tap(...c);
    let now = await line();
    assert.equal(now.points.length, 4);
    now.points.forEach((p, i) => near(p, corners[i], 1.5));
    await drag(await screen(-40, 190), await screen(-110, 225), 14);
    assert.ok((await line()).points.length >= 6, "a drag adds a stroke");
    await shot(page, "2-drawing");

    // Undo takes back one step. Clear empties it and can be undone.
    const before = await line();
    await page.tap("#boundary-undo");
    assert.equal((await line()).points.length, 4);
    await page.tap("#boundary-clear");
    assert.equal((await line()).points.length, 0);
    await page.tap("#boundary-undo");
    assert.equal((await line()).points.length, 4);
    for (const c of [[-40, 190], [-110, 225]]) await tap(...c);

    // Two fingers zoom about the spot between them and add nothing.
    const wide = await width(), count = (await line()).points.length;
    const middle = await screen(-100, 60);
    await pinch([middle[0] - 40, middle[1]], [middle[0] + 40, middle[1]], [middle[0] - 140, middle[1]], [middle[0] + 140, middle[1]]);
    assert.ok((await width()) > wide * 2.5, "pinch zooms in");
    near(await screen(-100, 60), middle, 12);
    assert.equal((await line()).points.length, count, "a pinch places no points");
    assert.equal(await page.evaluate(() => visualViewport.scale), 1, "the page itself does not zoom");
    // Two fingers together pan. Move map lets one finger pan while the line is still open.
    let spot = await screen(-100, 60);
    await pinch([150, 350], [230, 350], [190, 400], [270, 400]);
    near(await screen(-100, 60), [spot[0] + 40, spot[1] + 50], 12);
    await page.tap("#boundary-move");
    spot = await screen(-100, 60);
    await drag([200, 420], [150, 380]);
    near(await screen(-100, 60), [spot[0] - 50, spot[1] - 40], 3);
    assert.equal((await line()).points.length, count);
    await page.tap("#boundary-move");
    await shot(page, "3-zoomed");
    while (await page.isEnabled("#out")) await page.tap("#out");

    // A line across itself is ringed and cannot be saved.
    await tap(-60, -80);
    await page.tap("#boundary-close");
    await page.getByText("The line crosses itself").waitFor();
    assert.ok(await page.isDisabled("#boundary-save"));
    await shot(page, "4-crossed");
    await page.tap("#boundary-undo"); await page.tap("#boundary-undo");

    // Close by tapping the first point. Drag a point, add one on the line, delete it.
    await tap(...corners[0]);
    now = await line();
    assert.ok(now.closed && now.points.length === count, "tapping the first point closes the loop");
    await drag(await screen(...now.points[2]), await screen(45, 40));
    near((await line()).points[2], [45, 40], 2);
    const [a, b] = (await line()).points;
    await tap((a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
    assert.equal((await line()).points.length, count + 1);
    await page.tap("#boundary-remove");
    assert.equal((await line()).points.length, count);
    // One finger on empty map pans once the loop is closed.
    await drag([200, 300], [200, 340]);
    assert.equal((await line()).points.length, count);

    // An unsaved line survives a reload.
    const draft = await line();
    await page.reload();
    await page.getByText("Unsaved changes are kept").waitFor();
    await page.tap("#draw-boundary");
    assert.deepEqual(await line(), draft);
    await shot(page, "5-closed");

    // Save with no signal: kept here, and sent on the next visit.
    await page.tap("#boundary-save");
    assert.equal(await page.inputValue("#boundary-author"), "David");
    await shot(page, "6-save");
    await page.tap("#boundary-confirm");
    await page.getByText("Not sent yet.").waitFor();
    assert.equal(uploads.length, 0);
    offline = false;
    await page.reload();
    await page.getByText("Sent to Villacana.").waitFor();
    assert.equal(uploads.length, 1);
    assert.deepEqual((await line()).points, draft.points, "reload shows the saved outline");
    await page.locator("#viewport").scrollIntoViewIfNeeded();
    await shot(page, "7-reloaded");
    const first = uploads[0];
    assert.equal(first.meta.boundary.author, "David");
    assert.equal(first.meta.boundary.revision, 1);
    const none = { about: "x", revision: 0, points: [] };
    assert.deepEqual(fromNote(first.id, first.meta, none).points, draft.points, "the import reads what the phone sent");
    if (shots) require("node:fs").writeFileSync(path.join(shots, "upload-marked.png"), Buffer.from(first.annotatedBase64, "base64"));

    // Edit the saved line, and go back to it.
    await page.tap("#draw-boundary");
    await drag(await screen(...draft.points[3]), await screen(60, 120));
    await page.tap("#boundary-revert");
    assert.deepEqual((await line()).points, draft.points);
    await drag(await screen(...draft.points[3]), await screen(60, 120));
    await page.tap("#boundary-save"); await page.tap("#boundary-confirm");
    await page.waitForSelector("#boundary-tools", { state: "hidden" }); // drawing closes once it is sent
    await page.getByText("Sent to Villacana.").waitFor();
    assert.equal(uploads.at(-1).meta.boundary.revision, 2);
    await page.reload();
    await page.getByText("revision 2").waitFor();
    near((await line()).points[3], [60, 120], 2);
    // Leaving drawing mode gives the ordinary map back.
    assert.ok(await page.locator("#map a").first().isVisible());
    await page.selectOption("#layer", "finish");
    assert.ok(await page.locator("#boundary").isHidden() && !(await page.locator("#boundary-layer").count()), "only on the access layer");
    console.log("Phone passed");

    if (process.argv.includes("--afterlight")) {
      page.setDefaultTimeout(240000);
      await page.goto(site + "/afterlight?cam=H1&boundary=1&q=performance&t=midday&autostart=1");
      await page.waitForFunction(() => window.__pilot?.frames > 1 && /inside|outside/.test(document.getElementById("boundary-label")?.textContent ?? ""));
      const seen = await page.evaluate(() => {
        const { scene, player, world } = window.__pilot, mesh = scene.getObjectByName("walkable-boundary");
        return { text: document.getElementById("boundary-label").textContent, vertices: mesh.geometry.attributes.position.count, at: [player.x, player.z], walkable: world.walkable(player.x, player.z) };
      });
      assert.match(seen.text, /revision 2.*You are inside/);
      assert.ok(seen.vertices > 1000 && seen.walkable);
      // Stand on the lane just inside the line and look at it.
      await page.evaluate(() => {
        const { scene, player, world } = window.__pilot, line = scene.getObjectByName("walkable-boundary").userData.boundary.points;
        let best = null;
        for (let i = 0; i < line.length; i++) for (let t = 0; t < 1; t += 0.005) {
          const a = line[i], b = line[(i + 1) % line.length], x = a[0] + (b[0] - a[0]) * t, z = a[1] + (b[1] - a[1]) * t;
          for (let k = 0; k < 16; k++) {
            const turn = (k * Math.PI) / 8, clear = [0, 1, 2, 3, 4].every((d) => world.walkable(x + Math.sin(turn) * d, z + Math.cos(turn) * d));
            const d = Math.hypot(x - player.x, z - player.z);
            if (clear && (!best || d < best.d)) best = { d, x: x + Math.sin(turn) * 4, z: z + Math.cos(turn) * 4, yaw: (((-turn * 180) / Math.PI) % 360) };
          }
        }
        if (!best) throw new Error("The line never crosses walkable ground in this build");
        player.teleport(best.x, best.z, best.yaw, -14);
        window.__from = window.__pilot.frames;
      });
      await page.waitForFunction(() => window.__pilot.frames > window.__from + 3);
      assert.match(await page.textContent("#boundary-label"), /, [0-4]\.\d m from the line/);
      await shot(page, "8-afterlight");
      console.log("Afterlight passed", seen.text);
    }
    await context.close();

    // ---------- mouse ----------
    const desk = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const wideScreen = await prepare(desk);
    await wideScreen.goto(site + "/coverage.html?layer=finish&draw=1");
    await wideScreen.waitForSelector("section.drawing [data-place]", { state: "attached" });
    assert.equal(await wideScreen.inputValue("#layer"), "access", "drawing opens the access layer");
    const v = await wideScreen.locator("#viewport").boundingBox();
    for (const [x, y] of [[0.4, 0.4], [0.6, 0.4], [0.6, 0.6]]) await wideScreen.mouse.click(v.x + v.width * x, v.y + v.height * y);
    await wideScreen.click("#boundary-close");
    assert.equal(await wideScreen.locator("#boundary-layer polygon.outline").count(), 1);
    await wideScreen.keyboard.press("Control+z");
    assert.equal(await wideScreen.locator("#boundary-layer polyline.outline").count(), 1);
    await wideScreen.click("#boundary-done");
    assert.equal(await wideScreen.locator("section.drawing").count(), 0);
    await desk.close();
    console.log("Mouse passed");
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
    await server.close();
  }
  console.log("Walkable boundary browser checks passed");
  process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
