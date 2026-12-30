// Render the actual Afterlight canvas with a fixed animation clock.
// Usage: node scripts/coverage/tunnel-views.cjs http://localhost:5173 layout-checks.local/before
const { chromium } = require("playwright");
const fs = require("node:fs");
const [, , url, dir] = process.argv;
async function captures() {
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
    args: process.env.VIEWS_MESA ? ["--use-gl=angle", "--use-angle=gl-egl", "--ignore-gpu-blocklist", "--disable-software-rasterizer"] :
      ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
  });
  try {
    fs.mkdirSync(dir, { recursive: true });
    const page = await browser.newPage({ viewport: { width: 800, height: 450 } });
    page.setDefaultTimeout(240000);
    page.on("pageerror", e => console.error(e.message));
    await page.routeWebSocket("**/*", () => {});
    await page.addInitScript(() => {
      const schedule = window.requestAnimationFrame.bind(window);
      window.requestAnimationFrame = f => schedule(t => f(window.__pilot ? 120000 : t));
    });
    await page.goto(url + "/afterlight?cam=H1&q=performance&t=midday&hud=0");
    await page.waitForFunction(() => window.__pilot?.frames >= 5);
    // Dust uses Math.random at construction. Give only the dust particles
    // the same positions in each run, independent of Three's UUID calls.
    await page.evaluate(() => {
      // ShaftPass reads performance.now() independently of the RAF clock.
      performance.now = () => 120000;
      let seed = 123456;
      window.__pilot.world.motes.group.traverse(o => {
        const attr = o.geometry?.attributes.aSeed;
        if (!attr) return;
        for (let i = 0; i < attr.array.length; i++) {
          seed = Math.imul(1664525, seed) + 1013904223 >>> 0;
          attr.array[i] = seed / 4294967296;
        }
        attr.needsUpdate = true;
      });
    });
    for (const light of ["midday", "golden"]) {
      await page.selectOption("#s-time", { value: light }, { force: true });
      await page.waitForTimeout(1200);
      for (const id of ["H1", "H2", "H9"]) {
        const data = await page.evaluate(async id => {
          const { HEROES } = await import("/src/pilot/area.ts");
          const hero = HEROES.find(h => h.id === id);
          const pilot = window.__pilot;
          pilot.goHero(hero);
          // Align the 32-frame volumetric sampling sequence without
          // disabling the sunlight or changing its strength.
          if (pilot.pipeline.shafts) pilot.pipeline.shafts.frame = 0;
          await new Promise(resolve => requestAnimationFrame(resolve));
          return new Promise(resolve => requestAnimationFrame(() => {
            const { x, z } = pilot.camera.position;
            if (Math.hypot(x-hero.x, z-hero.z) > 0.02 || !pilot.world.walkable(x,z)) return resolve(null);
            resolve(document.querySelector("#view").toDataURL());
          }));
        }, id);
        if (!data) throw Error("Unreachable camera " + id);
        fs.writeFileSync(dir + "/" + id + "-" + light + ".png", Buffer.from(data.split(",")[1], "base64"));
        console.log(dir, id, light);
      }
    }
  } finally { await browser.close(); }
}
captures().catch(e => { console.error(e); process.exitCode = 1; });
