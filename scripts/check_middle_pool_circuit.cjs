/** Walk the stone round the middle pool, from its south-west ramp past the south gate to the east gate, in the real Afterlight world.
 * Run against a dev server: PILOT_BASE=http://localhost:4731 node scripts/check_middle_pool_circuit.cjs */
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/google-chrome",
    args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox"],
  });
  try {
    const page = await browser.newPage({ viewport: { width: 320, height: 240 } });
    await page.goto((process.env.PILOT_BASE || "http://localhost:4731") + "/pilot.html?cam=H20&hud=0&q=performance");
    await page.waitForFunction(() => window.__pilot?.frames > 0, undefined, { timeout: Number(process.env.PILOT_READY_TIMEOUT_MS || 100000) });
    const result = await page.evaluate(async () => {
      const { world } = window.__pilot;
      const { default: plan } = await import("/src/pilot/areas/MP1/patioPlan.ts");
      const { smoothLine, offsetLine } = await import("/src/smooth-path.ts");
      const south = plan.sides.find((s) => s.path);
      const lines = [south.path, ...south.links.map((l) => l.line)].map((l) => smoothLine(l, 0.1));
      // Note 12: check the actual joined mesh, since the lane was walkable
      // even when the branch ended diagonally on top of terracotta.
      const { Raycaster, Vector3 } = await import("/node_modules/three/build/three.module.js");
      const stone = world.group.getObjectByName("MP1-patio-stone");
      const lawn = world.group.getObjectByName("MP1-patio-lawns");
      const ray = new Raycaster(new Vector3(), new Vector3(0, -1, 0));
      const over = (mesh, x, z) => {
        ray.ray.origin.set(x, 1, z);
        return ray.intersectObject(mesh, false).length > 0;
      };
      const fork = [
        [[-139.1, 82.04], [-138.05, 84.9], [-137.2, 87], [-136.95, 88.5]],
        [[-139.1, 82.04], [-138.75, 82.35], [-136.85, 83.55], [-135.2, 84.7]],
        [[-136.95, 88.5], [-136.2, 88.1], [-135.1, 87.5]],
      ].map((line) => smoothLine(line, 0.1));
      const gaps = [];
      let stoneSamples = 0;
      for (const line of fork) {
        for (const off of [-0.4, 0, 0.4]) for (const [x, z] of offsetLine(line, off)) {
          stoneSamples++;
          if (!over(stone, x, z)) gaps.push([x, z]);
        }
      }
      const island = [[-137.1, 84.6], [-136.35, 85.5], [-135.6, 86.1]];
      for (const [x, z] of island) if (over(stone, x, z) || !over(lawn, x, z)) gaps.push([x, z]);
      if (over(stone, -139.26, 81.6)) gaps.push("stone across Elena tiles");
      lines.push(...fork);
      const blocked = [], steps = [];
      let samples = 0;
      for (const line of lines) {
        for (const off of [-0.2, 0, 0.2]) for (const [x, z] of off ? offsetLine(line, off) : line) {
          samples++;
          if (!world.walkable(x, z)) blocked.push([off, +x.toFixed(2), +z.toFixed(2)]);
        }
        for (let i = 1; i < line.length; i++) {
          const rise = world.groundY(...line[i]) - world.groundY(...line[i - 1]);
          if (Math.abs(rise) > 0.06) steps.push([...line[i], rise]);
        }
      }
      // the working detour and both gates must stay open
      const { gateAxis } = await import("/src/pilot/areas/MP2/plan.ts"), { toWorld } = await import("/src/pilot/util/geom.ts");
      const at = (a, c) => toWorld(gateAxis, a, c);
      const open = { "south gate": at(0, 0), "gate lane": at(2, 0), "south stone": [-126.48, 103.85], detour: [-129.61, 98.73], "south lawn": [-130.5, 97.45], "north path": [-120.3, 84.0], "east gate": [-117.2, 84.4] };
      // water, both hedges, the tree and private ground must stay closed
      const shut = { water: [-127, 90], "west hedge": [-118.75, 89], "east hedge": [-116.75, 89], "pollarded tree": [-118.45, 94.75], bin: [-120.2, 85.2], "hedge by the bin": [-119.6, 85.41], "hedge corner": [-118.95, 85.8],
        "meter box": [-119.48, 86.75], "east gate, left hedge": [-115.7, 84.91], "east gate, right hedge": [-116.94, 82.8], "south gate hedge": [-124.7, 104.9], "arch, left post": at(0, -1.03), "arch, right post": at(0, 1.03), "left leaf": at(-0.5, -0.95), "right leaf": at(-0.5, 0.95), "bench planter": at(-1, 1.5), bench: at(-2.2, 1.5), "wall beside the arch": at(0, 1.7), "west bank": [-131.5, 103.3], "south patio": [-117, 101], "east patio": [-113.5, 88] };
      return { samples, stoneSamples, blocked, steps, gaps,
        closed: Object.entries(open).filter(([, p]) => !world.walkable(...p)).map(([k]) => k),
        leaks: Object.entries(shut).filter(([, p]) => world.walkable(...p)).map(([k]) => k) };
    });
    console.log(JSON.stringify({ ...result, gaps: result.gaps.length, firstGaps: result.gaps.slice(0, 8), blocked: result.blocked.length, firstBlocked: result.blocked.slice(0, 8) }));
    assert.deepEqual([result.blocked, result.steps, result.closed, result.leaks, result.gaps], [[], [], [], [], []]);
    console.log("Middle pool circuit passes at the north-west pergola, south-west ramp, south gate and east gate");
  } finally { await browser.close(); }
})().catch((e) => { console.error(e.message.slice(0, 600)); process.exit(1); });
