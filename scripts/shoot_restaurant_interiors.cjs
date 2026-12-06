/** Inspect screenshots of the restaurant greybox. Phone 390×844 and a desktop window. */
const fs = require("fs");
const path = require("path");

const dir = "docs/reviews/restaurant-interiors";
const contract = JSON.parse(fs.readFileSync("data/restaurant_anchor_contract.json", "utf8"));
const anchor = (id) => contract.anchors.find((a) => a.id === id);
const at = (id) => [anchor(id).world.x, anchor(id).world.z];

/** Bearing that puts the camera toward `from`, looking at `target`. 0 looks from the south. */
function bearing(target, from) {
  const dx = from[0] - target[0], dz = from[1] - target[1];
  const yaw = Math.atan2(-dx, dz);
  return -yaw * 180 / Math.PI;
}

const milesBar = at("90miles.bar"), milesDoor = at("90miles.entrance"), milesStage = at("90miles.stage");
const enriqueBar = at("enriques.bar"), enriqueDoor = at("enriques.entrance"), enriqueTerrace = at("enriques.terrace");
const mid = [(milesBar[0] + enriqueBar[0]) / 2, (milesDoor[1] + enriqueDoor[1]) / 2];

const shots = [
  { name: "exterior-pool", details: 0, plan: 0, inspect: [-24, 78, 46, 32, 0] },
  // Pitch stays at 72°. 88° puts the camera on the vertical and Three's lookAt flips into the sky.
  { name: "topdown-plan", details: 0, plan: 1, inspect: [mid[0], (milesBar[1] + enriqueBar[1]) / 2, 38, 72, 0] },
  { name: "miles-plan", details: 0, plan: 1, inspect: [...milesBar, 18, 70, bearing(milesBar, milesDoor)] },
  { name: "enrique-plan", details: 0, plan: 1, inspect: [...enriqueBar, 20, 70, bearing(enriqueBar, enriqueDoor)] },
  { name: "miles-entrance", details: 0, plan: 0, inspect: [...milesBar, 12, 22, bearing(milesBar, milesDoor)] },
  { name: "miles-entrance-details", details: 1, plan: 0, inspect: [...milesBar, 12, 22, bearing(milesBar, milesDoor)] },
  // Overview cannot come closer than 8 m, which is larger than the room, so the piano is shown in the plan.
  { name: "miles-piano", details: 1, plan: 1, inspect: [...milesBar, 18, 70, bearing(milesBar, milesDoor)] },
  { name: "enrique-bar", details: 0, plan: 0, inspect: [...enriqueBar, 10, 14, bearing(enriqueBar, enriqueDoor)] },
  { name: "enrique-bar-details", details: 1, plan: 1, inspect: [...enriqueBar, 20, 70, bearing(enriqueBar, enriqueDoor)] },
  { name: "enrique-terrace", details: 0, plan: 0, inspect: [...enriqueTerrace, 16, 28, bearing(enriqueTerrace, [enriqueTerrace[0], enriqueTerrace[1] + 8])] },
  { name: "terrace-reentry", details: 0, plan: 0, inspect: [-20, 84, 28, 30, 180] },
  // Middle-pool view: the host is outside the building cutoff, so this edge must keep its ground.
  { name: "middle-pool-edge", pool: "middle", details: 0, plan: 0, inspect: [-46, 82, 22, 62, 90] },
];

(async () => {
  const { createServer } = await import("vite");
  const { chromium } = await import("playwright");
  fs.mkdirSync(dir, { recursive: true });
  const server = await createServer({ server: { host: "127.0.0.1", port: 0, strictPort: false }, logLevel: "error" });
  await server.listen();
  const site = "http://127.0.0.1:" + server.httpServer.address().port;
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/google-chrome",
    args: ["--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
  });
  const viewports = { desktop: { width: 1400, height: 900 }, phone: { width: 390, height: 844 } };
  try {
    const only = process.env.SHOTS ? new Set(process.env.SHOTS.split(",")) : null;
    for (const [viewport, size] of Object.entries(viewports)) {
      const page = await browser.newPage({ viewport: size });
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      for (const shot of shots) {
        if (only && !only.has(shot.name)) continue;
        if (viewport === "phone" && shot.name.endsWith("-details")) continue;
        const inspect = shot.inspect.map((n) => Number(n).toFixed(2)).join(",");
        const url = `${site}/slice.html?pool=${shot.pool || "main"}&embedded=1&details=${shot.details}&debugScene=1${shot.plan ? "&restaurantPlan=1" : ""}&inspect=${inspect}`;
        await page.goto(url, { waitUntil: "domcontentloaded" });
        try {
          if (shot.details) {
            // Show-details furniture is in the scene before the resort-wide detail queue finishes.
            await page.waitForFunction((name) => {
              const scene = window.villacanaScene;
              return !!(scene && scene.getObjectByName(name));
            }, shot.name.startsWith("enrique") ? "proxy-enriques.bar" : "proxy-90miles.piano", { timeout: 180000 });
          } else {
            await page.locator("canvas[data-ready=true]").waitFor({ timeout: 180000 });
          }
        } catch (error) {
          const state = await page.evaluate(() => ({
            ready: document.querySelector("canvas")?.dataset.ready || "",
            details: document.querySelector("canvas")?.dataset.details || "",
            names: window.villacanaScene ? window.villacanaScene.children.slice(0, 12).map((o) => o.name) : [],
          })).catch(() => ({}));
          console.error("not ready", shot.name, viewport, JSON.stringify(state));
          throw error;
        }
        await page.evaluate(() => { const el = document.getElementById("inspect-loader"); if (el) el.hidden = true; });
        await page.waitForTimeout(900);
        const file = path.join(dir, `${shot.name}-${viewport}.png`);
        await page.screenshot({ path: file, timeout: 120000, animations: "disabled" });
        console.log(file);
      }
      if (errors.length) throw new Error(errors.join("\n"));
      await page.close();
    }
  } finally {
    await browser.close();
    await server.close();
  }
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
