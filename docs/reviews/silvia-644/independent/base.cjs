const output =
  process.env.SILVIA_OUTPUT ||
  require("node:fs").mkdtempSync(
    require("node:path").join(require("node:os").tmpdir(), "silvia-review-"),
  );
require("node:fs").mkdirSync(output, { recursive: true });
console.log(output);
const { chromium } = require(process.cwd() + "/node_modules/playwright"),
  fs = require("fs");
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROME || process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
    args: ["--no-sandbox"],
  });
  const p = await b.newPage({ viewport: { width: 700, height: 480 } });
  p.setDefaultTimeout(550000);
  let errors = [];
  p.on("pageerror", (e) => errors.push(String(e)));
  p.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  try {
    let file = output + "/base.jsonl";
    fs.writeFileSync(file, "");
    for (let [tag, pose] of [
      ["offset", [-112.8, 131, 27, 75, 32]],
      ["branch", [-95, 166, 24, 75, 30]],
      ["gate", [-122.4, 110.9, 25, 70, 30]],
    ])
      for (let d of [0, 1]) {
        let addr =
          (process.env.ROOT || "http://localhost:4645/") +
          "base?view=overview&details=" +
          d +
          "&inspect=" +
          pose.join(",");
        console.log(addr);
        await p.goto(addr);
        let frame = p.frameLocator("#resort-scene");
        for (let tier of d ? ["details", "afterlight"] : ["layout"]) {
          if (tier === "afterlight") await frame.locator("button[data-finish=afterlight]").click();
          let canvas = frame.locator(
            "#scene[data-ready=true][data-details=" +
              (d ? "done" : "off") +
              "]" +
              (tier === "afterlight" ? "[data-finish=afterlight]" : ""),
          );
          await canvas.waitFor().catch(async (e) => {
            console.log(errors, await frame.locator("#scene").evaluate((e) => ({ ...e.dataset })));
            throw e;
          });
          await p.waitForTimeout(1200);
          let result = {
            tag,
            addr,
            tier,
            canvas: await canvas.evaluate((e) => ({ ...e.dataset })),
            actual: await frame.locator("#overview-controls").evaluate((e) => ({ ...e.dataset })),
            errors,
          };
          console.log(result.actual);
          fs.appendFileSync(file, JSON.stringify(result) + "\n");
          await p.screenshot({ path: output + "/base-" + tag + "-" + tier + ".jpg", quality: 81 });
        }
      }
  } finally {
    await b.close();
  }
})();
