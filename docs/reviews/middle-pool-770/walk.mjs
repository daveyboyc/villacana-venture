import { createServer } from "vite";
import { chromium } from "playwright";
import assert from "node:assert/strict";
const server = await createServer({
  server: { host: "127.0.0.1", port: 0, watch: null, hmr: false },
  logLevel: "error",
});
await server.listen();
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
try {
  const page = await browser.newPage();
  await page.route("**/walk770", (r) => r.fulfill({ contentType: "text/html", body: "<!doctype html>" }));
  await page.goto(server.resolvedUrls.local[0] + "walk770");
  const result = await page.evaluate(async () => {
    const { Scene, Vector2 } = await import("/node_modules/three/build/three.module.js");
    const { buildWorld } = await import("/src/pilot/scene/world.ts");
    const { Player } = await import("/src/pilot/camera/player.ts");
    const { PRESETS } = await import("/src/pilot/config.ts");
    const world = await buildWorld(new Scene(), () => {}, PRESETS.performance);
    const player = new Player(world);
    const note = [-134.61, 86.51],
      mark = [-132.207, 88.27],
      end = [-130.96, 87.55];
    const bad = [],
      trips = [];
    for (const speed of [1, 0.8]) {
      player.teleport(...note, 117.08, -19.03);
      for (const goal of [mark, end, mark, note]) {
        let count = 0;
        while (Math.hypot(goal[0] - player.x, goal[1] - player.z) > 0.08 && count++ < 220) {
          player.yaw = Math.atan2(goal[0] - player.x, player.z - goal[1]);
          player.update(
            0.025,
            { move: new Vector2(0, speed), lookDX: 0, lookDY: 0, run: false, crouch: false },
            0,
          );
          if (!world.walkable(player.x, player.z)) bad.push([player.x, player.z]);
        }
        trips.push({ speed, goal, count });
        if (count >= 220) bad.push(["blocked", player.x, player.z]);
      }
    }
    for (const xy of [
      [-128, 91],
      [-117, 101],
      [-113.5, 88],
      [-133.33, 89.4],
    ])
      if (world.walkable(...xy)) bad.push(["leak", xy]);
    return { bad, trips };
  });
  console.log(JSON.stringify(result));
  assert.deepEqual(result.bad, []);
} finally {
  await browser.close();
  await server.close();
}
