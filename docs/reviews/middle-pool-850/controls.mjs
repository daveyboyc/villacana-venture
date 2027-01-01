// Pass the production preview root, e.g. http://127.0.0.1:4793/
import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/chromium",
  args: ["--use-gl=angle", "--use-angle=gl-egl", "--ignore-gpu-blocklist", "--disable-gpu-watchdog"],
});
try {
  for (const phone of [true, false]) {
    const page = await browser.newPage({
      viewport: phone ? { width: 420, height: 722 } : { width: 720, height: 420 },
      hasTouch: phone,
      isMobile: phone,
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    await page.goto(
      new URL(
        "afterlight.html?cam=H1&pose=-133.605,86.681,270.14,-5.23&autostart=1&q=performance&t=midday",
        process.argv[2],
      ).href,
      { waitUntil: "domcontentloaded", timeout: 90000 },
    );
    await page.waitForFunction(() => window.__pilot?.frames > 3, null, { timeout: 600000 });
    const results = await page.evaluate(async (phone) => {
      const a = window.__pilot,
        p = a.player;
      // Skip GPU draws between input samples. Keep the live event handlers, game loop and collisions.
      a.pipeline.render = () => {};
      const stick = document.getElementById("stick"),
        r = stick.getBoundingClientRect();
      if (phone && !r.width) throw Error("mobile control hidden");
      function press(down) {
        if (phone) {
          const t = new Touch({
            identifier: 17,
            target: stick,
            clientX: r.x + r.width * 0.5,
            clientY: r.y + r.height * 0.1,
          });
          stick.dispatchEvent(
            new TouchEvent(down ? "touchstart" : "touchend", {
              bubbles: true,
              cancelable: true,
              changedTouches: [t],
              touches: down ? [t] : [],
            }),
          );
        } else
          window.dispatchEvent(
            new KeyboardEvent(down ? "keydown" : "keyup", { code: "KeyW", key: "w", bubbles: true }),
          );
      }
      const frame = () => new Promise(requestAnimationFrame),
        results = [];
      const path = [
        [-133.605, 86.681],
        [-135.8, 86.98],
        [-137.2, 87],
        [-137.721, 85.122],
        [-138.05, 84.9],
        [-139.15, 81.9],
      ];
      for (const [x, z] of [
        ...path.slice(1),
        ...path.slice(0, -1).reverse(),
        [-135.8, 86.98],
        [-137.2, 87],
        [-136.75, 89.2],
        [-136.72, 91.73],
        [-136.75, 89.2],
        [-137.2, 87],
        [-135.8, 86.98],
        path[0],
      ]) {
        press(true);
        let frames = 0;
        while (Math.hypot(x - p.x, z - p.z) > 0.18) {
          p.yaw = Math.atan2(x - p.x, p.z - z);
          await frame();
          if (++frames > 400 || !a.world.walkable(p.x, p.z)) throw Error(JSON.stringify([p.x, p.z, x, z]));
        }
        press(false);
        results.push([p.x, p.z, ...a.camera.position.toArray()]);
      }
      return results;
    }, phone);
    console.log(phone, results, errors);
    assert.deepEqual(errors, []);
    await page.close();
  }
} finally {
  await browser.close();
}
