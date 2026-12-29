// With Vite running: PILOT_BASE=http://localhost:4731 node scripts/pilot_X3_barrier.cjs
const assert = require("node:assert/strict");
const { chromium } = require("playwright");

async function probe() {
  const { Vector3, Raycaster } = await import("/node_modules/three/build/three.module.js");
  const { world, player } = window.__pilot;
  const errors = [];
  const routes = [];
  world.group.updateMatrixWorld(true);

  // Measure the mesh independently of plan.ts. A ray on the pivot line misses the arm.
  function face(x, side) {
    const z = -62.65 + side;
    const ray = new Raycaster(new Vector3(x, world.groundY(x, -62.65) + 0.95, z),
      new Vector3(0, 0, -side), 0, 1.6);
    const hit = ray.intersectObject(world.group, true)[0];
    if (!hit) throw new Error(`No arm face at x=${x}, side=${side}`);
    return hit.point.z;
  }

  function walk([tx, tz]) {
    let stalls = 0;
    for (let i = 0; i < 250; i++) {
      const { x, z } = player;
      if (Math.hypot(tx - x, tz - z) < 0.11) return "reached";
      player.update(0.05, {
        move: { x: 0, y: 1 }, lookDX: Math.atan2(tx - x, z - tz) - player.yaw,
        lookDY: 0, run: false, crouch: false,
      }, 0);
      if (!world.walkable(player.x, player.z) || !Number.isFinite(world.groundY(player.x, player.z))) {
        throw new Error(`Invalid step at ${player.x}, ${player.z}`);
      }
      stalls = Math.hypot(player.x - x, player.z - z) < 0.001 ? stalls + 1 : 0;
      if (stalls >= 8) return "stopped";
    }
    return "timeout";
  }

  function trip(name, start, end, expected) {
    if (!world.walkable(...start)) throw new Error(`Blocked start for ${name}`);
    player.teleport(...start, 0, 0);
    const result = walk(end);
    const stop = [player.x, player.z];
    const back = walk(start); // Retreat from the actual endpoint without resetting.
    routes.push({ name, result, stop, back });
    if (result !== expected || back !== "reached") errors.push(name);
    return stop;
  }

  for (const [x, from, to] of [[-107.7, -60.4, -64.5], [-107.8, -66, -61.9]]) {
    const side = Math.sign(from - to);
    const front = face(x, side);
    const rear = face(x, -side);
    const [, z] = trip(`entry from ${from}`, [x, from], [x, to], "stopped");
    // Beam is 48 mm across with a 28 cm shoulder margin and <= 8 cm player substeps.
    const gap = (z - front) * side;
    if (Math.abs((front - rear) * side - 0.0486) > 0.001 || gap < 0.27 || gap > 0.37) {
      errors.push({ x, front, rear, gap });
    }
  }
  trip("raised exit", [-93, -61], [-93, -67], "reached");
  trip("gatehouse", [-107, -66], [-100, -66], "stopped");
  trip("Juan Gris brick spur", [-112, -55.5], [-115.1, -63], "reached");
  trip("X3A crossing", [-88.5, 19], [-78.21, 12.83], "reached");
  return { routes, errors };
}

async function main() {
  const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE });
  try {
    const page = await browser.newPage({ viewport: { width: 640, height: 360 } });
    const pageErrors = [];
    page.on("pageerror", error => { console.error(error); pageErrors.push(String(error)); });
    const base = process.env.PILOT_BASE || "http://localhost:4731";
    await page.goto(`${base}/afterlight?cam=X3C&hud=0&q=performance&w=320&h=180`, { waitUntil: "domcontentloaded" });
    await page.waitForFunction(() => window.__pilot?.frames >= 2, null, { timeout: 600000 });
    const { routes, errors } = await page.evaluate(probe);
    console.table(routes);
    assert.deepEqual([...pageErrors, ...errors], []);
  } finally {
    await browser.close();
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
