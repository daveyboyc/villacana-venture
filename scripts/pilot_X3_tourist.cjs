// Extended X3 robot tourist runner (Cervantes E1 -> Main Car Park -> Calle Pintor Picasso -> Beach Lane -> return).
// Usage: REVISION=$(git rev-parse HEAD) LIGHT=midday FPS=1 node scripts/pilot_X3_tourist.cjs ../x3-midday [--movement-only] [--junction-only]
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");
const { X3_WAYPOINTS, x3TouristRoute } = require("./pilot_X3_route.cjs");

const args = process.argv.slice(2);
const movementOnly = args.includes("--movement-only");
const junctionOnly = args.includes("--junction-only");
const outDir = args.find((a) => !a.startsWith("-")) || "../x3-tourist-run";
const base = process.env.PILOT_BASE || "http://localhost:4731";
const light = process.env.LIGHT || "midday";
const fps = Number(process.env.FPS || 1);
const offset = Number(process.env.OFFSET || 0);
const speed = Number(process.env.SPEED || 1);
const revision = process.env.REVISION || "working-tree";

async function main() {
  fs.mkdirSync(outDir, { recursive: true });
  const framesDir = path.join(outDir, "frames");
  if (!movementOnly) fs.mkdirSync(framesDir, { recursive: true });

  const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined;
  const browser = await chromium.launch({
    executablePath,
    args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
  });
  const page = await browser.newPage({ viewport: { width: 640, height: 480 } });
  const errors = [];
  page.on("pageerror", (err) => errors.push(String(err)));
  if (movementOnly) {
    // The route advances the real player at 60 Hz. Suppress only the scene
    // loop so slow rendering cannot interleave player updates with this run.
    await page.addInitScript(() => {
      const raf = window.requestAnimationFrame.bind(window);
      window.requestAnimationFrame = fn => fn.name === "loop" ? 0 : raf(fn);
    });
  }
  const url = `${base}/pilot.html?cam=E1&t=${light}&hud=0&q=low&w=640&h=480`;
  await page.goto(url, { waitUntil: "domcontentloaded" });
  await page.waitForFunction(
    skipRender => Boolean(window.__pilot?.world && (skipRender || window.__pilot.frames > 1)),
    movementOnly, { timeout: Number(process.env.PILOT_READY_TIMEOUT_MS || 240000), polling: 250 },
  );
  // Playwright serializes the function without its Node module scope.
  const waypoints = junctionOnly ? X3_WAYPOINTS.slice(3, 6) : X3_WAYPOINTS;
  await page.evaluate(x3TouristRoute, { waypoints, fps, offset, speed });

  const frames = [];
  while (true) {
    const row = await page.evaluate(() => window.__x3Tourist.next());
    if (!movementOnly) {
      const file = path.join(framesDir, `frame-${String(row.frame).padStart(4, "0")}.jpg`);
      await page.screenshot({ path: file, type: "jpeg", quality: 88 });
      row.image = path.relative(outDir, file);
    }
    frames.push(row);
    if (row.done) break;
  }
  await browser.close();

  const last = frames[frames.length - 1];
  const snags = [...errors, ...(last ? last.snags : ["No frames recorded"])];
  const summary = {
    revision,
    light,
    fps,
    offset,
    speed,
    movementOnly,
    junctionOnly,
    frameCount: frames.length,
    distanceM: last ? Number(last.distance.toFixed(2)) : 0,
    maxStepYM: last ? Number(last.maxStepY.toFixed(4)) : 0,
    endXZ: last ? last.playerXZ : null,
    snags,
    pass: snags.length === 0,
  };
  fs.writeFileSync(path.join(outDir, "summary.json"), JSON.stringify(summary, null, 2));
  fs.writeFileSync(
    path.join(outDir, "frames.jsonl"),
    frames.map((f) => JSON.stringify(f)).join("\n") + "\n",
  );
  console.log(JSON.stringify(summary, null, 2));
  if (!summary.pass) process.exitCode = 1;
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
