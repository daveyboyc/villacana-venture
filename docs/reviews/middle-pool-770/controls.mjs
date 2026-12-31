// Pass the production preview root, e.g. http://127.0.0.1:4771/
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
        "afterlight.html?cam=H1&pose=-134.610,86.510,117.08,-19.03&autostart=1&q=performance&t=golden",
        process.argv[2],
      ).href,
      { waitUntil: "domcontentloaded", timeout: 90000 },
    );
    await page.waitForFunction(() => window.__pilot?.frames > 0, null, { timeout: 600000 });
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
      for (const [x, z] of [
        [-132.207, 88.27],
        [-130.96, 87.55],
        [-132.207, 88.27],
        [-134.61, 86.51],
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
