import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";

const dir = process.env.CAPTURES || "/tmp/villacana-review";
await mkdir(dir, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ["--enable-unsafe-swiftshader"] });
try {
  for (const cam of process.argv.slice(2).length ? process.argv.slice(2) : ["H1","NP6","P2E"]) {
    const page = await browser.newPage({ viewport: cam === "NP6" ? { width: 360, height: 640 } : { width: 600, height: 340 } });
    page.setDefaultTimeout(180000);
    // Freeze simulation after its first rendered frame, including on slow software GPUs.
    await page.addInitScript(() => {
      const next = window.requestAnimationFrame.bind(window);
      window.requestAnimationFrame = fn => window.__pilot?.frames ? 0 : next(fn);
    });
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    page.on("console", m => { if (m.type() === "error") { console.error(m.text().slice(0,600)); errors.push(m.text()); } });
    await page.goto((process.env.BASE_URL || "http://localhost:4731") + "/afterlight?review=clay&hud=0&cam=" + cam + "&q=performance");
    await page.waitForFunction(() => window.__pilot?.frames > 0, undefined, { polling: 300, timeout: 900000 });
    let pose;
    const frames = new Set();
    for (const view of ["clay","material","finished"]) {
      const frame = await page.evaluate(mode => {
        const select = document.querySelector("#s-view");
        if (mode !== "clay") {
          select.value = mode;
          select.dispatchEvent(new Event("change", { bubbles: true }));
        }
        const { pipeline, camera, scene, region } = window.__pilot;
        pipeline.render(scene, camera, { time: 0, dt: 1/60 });
        return {
          view: select.value, mode: pipeline.view,
          pose: [region, ...camera.matrixWorld.elements, camera.fov],
          pixels: document.querySelector("#view").toDataURL().split(",")[1],
        };
      }, view);
      pose ??= frame.pose;
      assert.deepEqual(frame.pose, pose);
      assert.equal(frame.view, view);
      assert.equal(frame.mode, view);
      assert.equal(new URL(page.url()).searchParams.get("review") ?? "finished", view);
      assert.equal(await page.isVisible("#fatal"), false);
      const image = Buffer.from(frame.pixels, "base64");
      await writeFile(dir+"/"+cam+"-"+view+".png", image);
      assert.ok(image.length > 5000, "flat frame");
      frames.add(image.toString("base64"));
      console.log(cam,view,image.length);
    }
    assert.equal(frames.size,3);
    assert.deepEqual(errors,[]);
    await page.close();
  }
} finally { await browser.close(); }
