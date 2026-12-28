// PILOT_BASE=http://localhost:4731 node scripts/pilot_joins.cjs [folder for stills]
// Walk the real player, with the real keys, over every join between the four builds, both ways. Then
// check on a grid that the builds and their joins make one connected walk.
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const out = process.argv[2];
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined,
    args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
  });
  try {
    const page = await browser.newPage({ viewport: { width: 240, height: 150 }, deviceScaleFactor: 1 });
    // Without a graphics card the first frames of an area can take 20 s each. The walk needs frames, not seconds.
    page.setDefaultTimeout(240000);
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && !/404/.test(m.text()) && errors.push(m.text().slice(0, 600)));
    await page.addInitScript(() =>
      localStorage.setItem("villacana-pilot-settings-v2", JSON.stringify({ quality: "performance", sound: false })),
    );
    await page.goto((process.env.PILOT_BASE || "http://localhost:4731") + "/pilot.html?cam=" + (process.env.CAM || "H16"));
    await page.waitForFunction(() => window.__pilot?.frames > 1);
    const joins = await page.evaluate(async () => {
      const m = await import("/src/pilot/joins.ts");
      window.__joins = m;
      const { toWorld } = await import("/src/pilot/util/geom.ts");
      return m.joins.map((j) => ({
        a: j.a, b: j.b,
        before: toWorld(j.frame, j.cross - 0.6, 0),
        after: toWorld(j.frame, j.cross + 0.6, 0),
        yaw: (Math.atan2(j.frame.ax, -j.frame.az) * 180) / Math.PI,
      }));
    });
    const state = () =>
      page.evaluate(() => {
        const { player: p, region, world: w } = window.__pilot;
        return { region, x: p.x, z: p.z, yaw: (p.yaw * 180) / Math.PI, ok: w.walkable(p.x, p.z) };
      });
    const walk = async (label, from, to, [x, z], yaw) => {
      await page.evaluate(([x, z, yaw]) => window.__pilot.player.teleport(x, z, yaw, -6), [x, z, yaw]);
      const start = await state();
      assert.equal(start.region, from, label);
      assert.ok(start.ok, label + ": cannot stand before the crossing");
      await page.keyboard.down("KeyW");
      const t = Date.now();
      const frames = await page.evaluate(() => window.__pilot.frames);
      await page.waitForFunction((r) => window.__pilot.region === r && !window.__pilot.moving, to).catch(async (e) => {
        const now = await page.evaluate(() => [window.__pilot.frames, window.__pilot.moving, window.__pilot.region]);
        console.error(label, "stuck", { start, now: await state(), drawn: now[0] - frames, crossing: now[1], errors });
        throw e;
      });
      const landed = await state();
      const ms = Date.now() - t;
      await page.waitForFunction(([x, z]) => Math.hypot(window.__pilot.player.x - x, window.__pilot.player.z - z) > 0.5, [landed.x, landed.z]);
      await page.keyboard.up("KeyW");
      const end = await state();
      assert.ok(landed.ok && end.ok, label + ": lands off the ground");
      assert.ok(Math.hypot(landed.x - x, landed.z - z) < 2.2, label + ": jumps");
      assert.ok(Math.abs(landed.yaw - start.yaw) < 1, label + ": turns the walker");
      assert.equal(end.region, to, label + ": flickers back");
      if (out) await page.screenshot({ path: `${out}/${label}.png` });
      console.log(label, "ok", ms + " ms");
    };
    const [gate, picasso, teodoro, lawn, beach] = joins;
    const over = (n, j) => walk(n, j.a, j.b, j.before, j.yaw);
    const back = (n, j) => walk(n, j.b, j.a, j.after, j.yaw + 180);
    await over("1-pool-to-eva", gate);
    await over("2-eva-to-jorge", teodoro);
    await over("3-jorge-to-south-pool", lawn);
    // #675: approach the closed Dalí leaf head-on from 1.55 m away on each side.
    // The player must reach the leaf, stop without a transfer and be able to back away.
    for (const [label, x, z, yaw] of [
      ["4-gate-out", -122.60561, 232.18811, -115.89365],
      ["5-gate-in", -125.39439, 233.54189, 64.10635],
    ]) {
      await page.evaluate(([x, z, yaw]) => window.__pilot.player.teleport(x, z, yaw, -12), [x, z, yaw]);
      assert.ok((await state()).ok, label + ": cannot stand there");
      for (const key of ["KeyW", "KeyS"]) {
        await page.keyboard.down(key);
        await page.waitForFunction(([x, z, key]) => {
          const { player: p, moving, region, world } = window.__pilot;
          if (moving || region !== "coast" || !world.walkable(p.x, p.z)) throw Error("unexpected Dalí gate transfer or gap");
          const progress = (p.x - x) * Math.sin(p.yaw) - (p.z - z) * Math.cos(p.yaw);
          if (progress >= 1.55) throw Error("crossed the closed Dalí gate");
          return key === "KeyW" ? progress > 0.8 && p.speed < 0.01 : progress < 0.2;
        }, [x, z, key]);
        await page.keyboard.up(key);
      }
      console.log(label, "stopped and returned");
    }
    await back("6-paseo-to-picasso", beach);
    await over("7-picasso-to-eva", picasso);
    await back("8-eva-to-pool", gate);
    await over("9-picasso-to-paseo", beach);
    await back("10-south-pool-to-jorge", lawn);
    await back("11-jorge-to-eva", teodoro);
    await back("12-eva-to-picasso", picasso);

    // Every build is loaded now. Flood the whole resort from the tunnel, through public joins only.
    const flood = await page.evaluate(async () => {
      const { crossing } = window.__joins;
      const all = window.__pilot.builds();
      const step = 0.25, key = (r, i, k) => r + ":" + i + ":" + k;
      const seen = new Set(), queue = [], push = (r, x, z) => {
        const i = Math.round(x / step), k = Math.round(z / step), id = key(r, i, k);
        if (!seen.has(id) && all[r].walkable(i * step, k * step)) { seen.add(id); queue.push([r, i, k]); }
      };
      const { HEROES } = await import("/src/pilot/area.ts");
      push("elena", HEROES[0].x, HEROES[0].z);
      while (queue.length) {
        const [r, i, k] = queue.pop(), x = i * step, z = k * step;
        const c = crossing(r, x, z);
        if (c) { for (const a of [-0.25, 0, 0.25]) for (const b of [-0.25, 0, 0.25]) push(c.to, c.spot[0] + a, c.spot[1] + b); continue; }
        for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) push(r, (i + a) * step, (k + b) * step);
      }
      const count = {};
      for (const id of seen) count[id.split(":")[0]] = (count[id.split(":")[0]] || 0) + 1;
      // No named view may start on the far side of a crossing.
      const views = { elena: HEROES };
      for (const [r, f, n] of [["eva", "E2", "evaViews"], ["jorge", "J2", "jorgeViews"], ["coast", "P2", "coastViews"]])
        views[r] = (await import(`/src/pilot/areas/${f}/views.ts`))[n];
      const stray = [], cut = [];
      for (const r in views) for (const h of views[r]) {
        if (crossing(r, h.x, h.z)) stray.push(h.id);
        let near = false;
        for (let a = -4; a <= 4; a++) for (let b = -4; b <= 4; b++) near ||= seen.has(key(r, Math.round(h.x / step) + a, Math.round(h.z / step) + b));
        if (!near) cut.push(h.id);
      }
      return { count, stray, cut };
    });
    console.log(JSON.stringify(flood));
    assert.deepEqual(flood.stray, []);
    assert.deepEqual(flood.cut.filter((id) => id !== "P2E"), [], "views cut off from the walk"); // P2E: behind the private Guillermo gate
    assert.equal(Object.keys(flood.count).length, 4);
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
})().catch((e) => { console.error(e); process.exit(1); });
