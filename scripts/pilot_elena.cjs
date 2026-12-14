/** Exercise the actual pilot world and player. Run against the Vite dev server. */
const assert = require("node:assert/strict");
const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/google-chrome",
    args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox"],
  });
  try {
    const page = await browser.newPage({ viewport: { width: 320, height: 240 } });
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    page.on("console", m => { if (m.text().includes("Shader Error")) errors.push(m.text()); });
    const base = process.env.PILOT_BASE || "http://localhost:4731";
    await page.goto(base + "/pilot.html?cam=H1&hud=0&q=performance");
    await page.waitForFunction(() => window.__pilot?.frames > 0, undefined, { timeout: 180000 });
    const result = await page.evaluate(async () => {
      const { world, player } = window.__pilot;
      const { WALK, WALK_COURT, WALK_HW, ELENA_SIDES } = await import("/src/pilot/scene/site.ts");
      const { toWorld, toLocal } = await import("/src/pilot/util/geom.ts");
      const at = (a, c) => toWorld(WALK, a, c);
      // Raycast the rendered bays, catching a flat registry wall covering
      // a doorway even when collision and ground height are correct.
      const { Raycaster, Vector3 } = await import("/node_modules/three/build/three.module.js");
      const entrances = [];
      for (const { side, bays } of ELENA_SIDES) for (const mid of bays) {
        const [x,z] = at(mid,0);
        const ray = new Raycaster(new Vector3(x,1.52,z), new Vector3(side * WALK.cx,0,side * WALK.cz));
        const hit = ray.intersectObject(world.arch.group,true)[0];
        const inside = at(mid,side * (WALK_HW + 0.42));
        entrances.push({
          depth: hit?.distance - WALK_HW, clear: world.walkable(...inside),
          height: world.groundY(...inside), closed: !world.walkable(...at(mid, side * (WALK_HW + 1))),
        });
      }
      const blocked = [];
      for (const c of [-0.6, 0.6, 0]) {
        for (let i = -11; i <= (c === 0 ? 125 : 70); i++) {
          if (!world.walkable(...at(i / 10, c))) blocked.push([i / 10, c]);
        }
      }
      const stops = [];
      player.teleport(...at(-1, 0), Math.atan2(WALK.ax, -WALK.az) * 180 / Math.PI, 0);
      for (const y of [1, -1]) {
        for (let i = 0; i < 625; i++) {
          player.update(1 / 60, { move: { x: 0, y }, lookDX: 0, lookDY: 0, run: false, crouch: false }, 0);
        }
        stops.push(toLocal(WALK, player.x, player.z)[0]);
      }
      const gate = WALK_COURT.a1;
      return {
        entrances, blocked, stops, gate, closed: !world.walkable(...at(gate, 0)),
        ramp: [0.5, 1, 1.25, 1.65].map(a => world.groundY(...at(a, 0.65))),
        steps: [0.25, 0.75, 1.25].map(a => world.groundY(...at(a, -0.65))),
        mat: world.surfaceAt(...at(2.85, 0)),
      };
    });
    assert.deepEqual(errors, []);
    assert.deepEqual(result.blocked, []);
    assert.equal(result.mat, "pebble");
    assert.equal(result.entrances.length, 4);
    for (const bay of result.entrances) {
      assert.ok(bay.depth > 0.8 && bay.depth < 1.05 && bay.clear && bay.closed && Math.abs(bay.height - 0.487) < 0.001, JSON.stringify(bay));
    }
    assert.ok(result.closed && result.stops[0] > result.gate - 0.5 && result.stops[0] < result.gate);
    assert.ok(result.stops[1] < -1);
    result.ramp.forEach((y, i) => assert.ok(Math.abs(y - 0.4 * [0.5, 1, 1.25, 1.65][i] / 1.65) < 0.001));
    result.steps.forEach((y, i) => assert.ok(Math.abs(y - 0.4 * (i + 1) / 3) < 0.001));
    console.log("Calle Elena route passed", result);
  } finally {
    await browser.close();
  }
})();
