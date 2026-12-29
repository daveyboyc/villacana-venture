// Fast regression for the 420×372 keyboard viewport and an inherited part.
// No GPU, network uploads or resort construction required.
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const { buildSync } = require("esbuild");

(async () => {
  const bundle = buildSync({
    stdin: { contents: 'export * as THREE from "three"; export { mountNotes } from "./src/notes-tool";',
      resolveDir: process.cwd() },
    define: { "import.meta.env": '{"BASE_URL":"/"}', __BUILD__: '"fixture"' },
    bundle: true, write: false, globalName: "fixture", loader: { ".css": "empty" },
  });
  const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE });
  try {
    const page = await browser.newPage({ viewport: { width: 420, height: 722 }, hasTouch: true });
    await page.route("**/*", r => r.fulfill({ contentType: "text/html", body: "<body></body>" }));
    await page.goto("http://localhost/fixture");
    await page.addScriptTag({ content: bundle.outputFiles[0].text });
    await page.evaluate(() => {
      const { THREE, mountNotes } = fixture;
      const scene = new THREE.Scene(), group = new THREE.Group();
      group.name = "inherited-juan-gris";
      group.userData = { sourceId: "juan-gris-pergola-west", source: "data/juan_gris_pergolas.json" };
      scene.add(group);
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(), new THREE.MeshBasicMaterial());
      mesh.name = "post";
      mesh.userData.partId = "juan-gris-pergola-west:post-0";
      group.add(mesh);
      const hidden = mesh.clone();
      hidden.name = "hidden";
      hidden.position.z = 1;
      hidden.visible = false;
      scene.add(hidden);
      const camera = new THREE.PerspectiveCamera(78, 753 / 1295);
      camera.position.z = 3;
      const canvas = Object.assign(document.createElement("canvas"), { width: 753, height: 1295 });
      window.__pilot = { store: { value: { time: "golden", quality: "balanced" } } };
      mountNotes({
        source: "afterlight", scene, camera, canvas, ignoreObject: new THREE.Group(),
        standing: () => ({ position: [0, -1.62, 3], view: "first" }),
        resetInput() {},
        links: () => ({ openUrl: location.href, inspectUrl: location.href }),
      });
    });
    await page.keyboard.press("KeyN");
    await page.waitForSelector("#play-notes-overlay:not([hidden])");
    await page.evaluate(() => Object.assign(window.__pilot.store.value, { time: "midday", quality: "performance" }));
    await page.setViewportSize({ width: 420, height: 372 });
    await page.locator("#pn-skip-highlight").click();
    await page.locator("#pn-comment").fill("Test");
    await page.locator("#pn-save").click();
    await page.waitForFunction(() => document.querySelector("#pn-count").textContent === "1");
    const meta = await page.evaluate(() => new Promise(resolve => {
      const open = indexedDB.open("villacana-play-notes");
      open.onsuccess = () => {
        const name = open.result.objectStoreNames[0];
        const all = open.result.transaction(name).objectStore(name).getAll();
        all.onsuccess = () => resolve(all.result[0].meta);
      };
    }));
    assert.deepEqual(meta.capture, { width: 753, height: 1295, orientation: "portrait", timeOfDay: "golden", quality: "balanced" });
    assert.equal(meta.viewport.height, 722);
    assert.equal(meta.camera.eyeHeightM, 1.62);
    assert.equal(meta.target.meshName, "post");
    assert.equal(meta.target.featureId, "juan-gris-pergola-west");
    assert.equal(meta.target.partId, "juan-gris-pergola-west:post-0");
    assert.equal(meta.target.ownerFile, "src/pilot/coverage/juanGris.ts");
    assert.deepEqual(meta.target.sample, [0.5, 0.5]);
    console.log("PASS shutter settings, portrait PNG, hidden mesh, inherited source and part");
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
