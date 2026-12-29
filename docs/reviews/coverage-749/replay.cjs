// Walk the findings of #749 with the visitor's own controls. Read-only. From the repository root:
//   node docs/reviews/coverage-749/replay.cjs <Vite URL> <output folder> [touch]
const fs = require("node:fs");
const { chromium } = require("playwright");
const { attempt } = require("../../../scripts/coverage/walk-browser.cjs");
const { classify } = require("../../../scripts/coverage/walk.cjs");

const places = [
  // id, build, start, target, what the survey predicts
  ["silvia-patricia", "elena", [-111.87465, 127.73899], [-110.64141, 129.75612], "stops"],
  ["guillermo-lower", "jorge", [-20.13, 126.28], [-14.33, 135.8], "stops"],
  ["silvia-lawn-island", "coast", [-103.9, 169.1], [-103.6, 176.5], "stops"],
  ["picasso-car-park-wall", "elena", [-36.5, 28.2], [-35.3, 28.9], "arrives"],
  ["south-pool-ramp-foot", "coast", [-121.6, 216.9], [-124, 218.3], "arrives"],
];

(async () => {
  const [url, out, touch] = process.argv.slice(2);
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined,
    args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  const rows = [], errors = [];
  try {
    const page = await browser.newPage({ viewport: { width: 420, height: 560 }, ...(touch && { hasTouch: true, isMobile: true }) });
    page.setDefaultTimeout(480000);
    page.on("pageerror", (e) => errors.push(e.message));
    for (const [id, region, start, target, expected] of places) {
      const { retreat, ...leg } = await attempt(page, url, { id, points: [start, target], regions: [region, region] }, false, out, !!touch);
      const go = classify(leg, "unknown"), home = classify({ ...retreat }, "unknown");
      const found = go.reason === "arrived" ? "arrives" : go.outcome === "blocked" ? "stops" : go.outcome;
      const brief = ({ outcome, reason, entry, exit, worstStep, defects }) => ({ outcome, reason, entry, exit, worstStep, defects });
      rows.push({ id, control: touch ? "touch" : "keyboard", expected, found, replay: leg.replay, forward: brief(go), back: brief(home) });
      console.log(id, found === expected ? "as predicted" : "DIFFERS", found, JSON.stringify(go.exit), "step", go.worstStep.toFixed(3), "back", home.reason);
    }
  } finally { await browser.close(); }
  fs.writeFileSync(out + "/" + (touch ? "touch" : "keyboard") + ".json", JSON.stringify({ errors, rows }, null, 1) + "\n");
  if (errors.length || rows.some((r) => r.expected !== r.found)) process.exitCode = 1;
})().catch((e) => { console.error(e); process.exit(1); });
