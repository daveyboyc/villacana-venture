// Run after npm run build. Only synthetic records in an isolated browser context.
const { chromium } = require("playwright");
const { unzipSync, strFromU8 } = require("fflate");
const assert = require("node:assert/strict");
const fs = require("node:fs");

(async () => {
  const { preview } = await import("vite");
  const server = await preview({ preview: { host: "127.0.0.1", port: 0, strictPort: false } });
  let browser;
  try {
    browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
    const page = await browser.newPage({ viewport: { width: 375, height: 720 }, isMobile: true });
    const url = "http://127.0.0.1:" + server.httpServer.address().port + "/notes-export.html";
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    page.on("request", r => {
      if (r.method() !== "GET" || !r.url().startsWith(new URL(url).origin + "/")) errors.push(r.url());
    });
    await page.goto(url);
    await page.getByText(/No notes found/).waitFor();
    const button = page.getByRole("button", { name: "Download ZIP" });
    assert(await button.isDisabled());
    const pictures = await page.evaluate(async () => {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 10;
      const clean = canvas.toDataURL();
      canvas.getContext("2d").fillRect(0, 0, 3, 3);
      const marked = canvas.toDataURL();
      const db = await new Promise((resolve, reject) => {
        const request = indexedDB.open("villacana-play-notes", 1);
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      });
      const tx = db.transaction("notes", "readwrite");
      for (const [i, id] of ["one", "../two"].entries()) {
        tx.objectStore("notes").put({
          id, syncState: i ? "synced" : "local", syncError: "private-value",
          cleanDataUrl: clean, annotatedDataUrl: marked,
          meta: {
            id, createdAt: new Date().toISOString(), comment: "Elena café " + i,
            area: { name: "Elena", id: "elena", distanceM: 0 },
            camera: { position: [1,2,3], lookAt: [2,3,4], yawDeg: 2, pitchDeg: 3 },
            player: { position: [1,2,3] }, highlights: [], raycast: { meshNames: [] },
            links: { inspectUrl: "./base?inspect=2&passcode=private-value", openUrl: "./afterlight?pose=1#notesKey=private-value" }
          }
        });
      }
      await new Promise((resolve, reject) => { tx.oncomplete = resolve; tx.onerror = reject; });
      db.close();
      return [clean, marked].map(v => v.split(",")[1]);
    });
    await page.reload();
    await page.getByText(/2 saved notes/).waitFor();
    const promise = page.waitForEvent("download");
    await button.click();
    const download = await promise;
    const files = unzipSync(fs.readFileSync(await download.path()));
    assert.equal(Object.keys(files).length, 9);
    assert(strFromU8(files["Notes.txt"]).includes("Elena café"));
    for (const [name, bytes] of Object.entries(files)) {
      assert(!name.includes(".."));
      if (name.endsWith(".png")) {
        assert.equal(Buffer.from(bytes).toString("base64"), pictures[Number(name.endsWith("annotated.png"))]);
      } else {
        assert(!strFromU8(bytes).includes("private-value"));
        if (name.endsWith(".json")) assert(JSON.parse(strFromU8(bytes)).links.inspectUrl.includes("inspect=2"));
      }
    }
    await page.reload();
    await page.getByText(/2 saved notes/).waitFor();
    assert.deepEqual(errors, []);
    console.log("Mobile ZIP passed with two retained notes, matching PNGs and no credentials.");
  } finally {
    await browser?.close();
    server.httpServer.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
