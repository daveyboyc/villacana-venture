const { chromium } = require("playwright");
const fs = require("node:fs");
async function capture() {
  const b = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
  });
  const data = {
    version: 1,
    browser: b.version(),
    viewport: { width: 800, height: 450 },
    errors: [],
    views: {},
  };
  if (process.argv.length > 2) Object.assign(data, require("./base.json"));
  const { views } = require("./travel.json");
  try {
    for (const mode of process.argv.slice(2).length
      ? process.argv.slice(2)
      : ["layout", "details"]) {
      const p = await b.newPage({ viewport: data.viewport });
      p.setDefaultTimeout(600000);
      p.on("pageerror", (e) => data.errors.push(String(e)));
      await p.goto(
        (process.env.PILOT_BASE || "http://localhost:4556") +
          "/slice.html?view=overview&ao=0&inspect=-17,93,54,63,22&debugScene=1&details=" +
          Number(mode === "details") +
          (mode === "details" ? "&export=kit" : ""),
        { waitUntil: "domcontentloaded" },
      );
      await p.waitForFunction(
        () =>
          document.querySelector("#scene")?.dataset.ready === "true" &&
          !!window.villacanaScene,
      );
      console.log(mode, "ready");
      if (mode === "details") {
        await p.waitForFunction(() => !!window.villacanaKit);
        await p.evaluate(async () => {
          history.replaceState(null, "", "/slice.html?view=overview&details=1");
          const { finishSwitch } = await import("/src/finish/finish-switch.ts");
          finishSwitch(window.villacanaScene);
        });
      }
      await p.waitForFunction(
        () => document.querySelector("#scene").dataset.finish === "none",
      );
      console.log(mode, "switch ready");
      await p.addStyleTag({
        content:
          "body > :not(#scene){visibility:hidden!important} #scene{visibility:visible!important}",
      });
      await p.evaluate(() => {
        const scene = window.villacanaScene;
        const before = scene.onBeforeRender;
        window.counter = 0;
        scene.onBeforeRender = function (...args) {
          before.apply(this, args);
          const c = args[2],
            v = window.matchPose;
          if (!c.isPerspectiveCamera || c.fov === 50) return;
          if (v) {
            c.position.fromArray(v.xyz);
            c.rotation.set(
              (v.pitch * Math.PI) / 180,
              (-v.yaw * Math.PI) / 180,
              0,
              "YXZ",
            );
            c.fov = v.fov;
            c.updateProjectionMatrix();
            c.updateMatrixWorld();
          }
          window.actual = {
            xyz: c.position.toArray(),
            quaternion: c.quaternion.toArray(),
            fov: c.fov,
            finish: document.querySelector("#scene").dataset.finish,
          };
          window.counter++;
        };
      });
      for (const id of mode === "layout"
        ? ["lawn"]
        : [
            "overview",
            "lawn",
            "deck",
            "stairs",
            "reverse",
            "fallback",
            "P2D",
            "low",
            "golden",
          ]) {
        if (id === "golden") {
          await p.evaluate((v) => {
            window.matchPose = v;
          }, views["golden-lawn"]);
          await p.evaluate(() =>
            document
              .querySelector('[data-finish="afterlight"][type="button"]')
              .click(),
          );
          await p.waitForFunction(
            () =>
              document.querySelector("#scene").dataset.finish === "afterlight",
          );
        }
        const name = mode + "-" + id;
        const frame = await p.evaluate(
          (v) => {
            window.matchPose = v;
            const n = window.counter;
            return new Promise((resolve) => {
              function read() {
                if (window.counter <= n) return requestAnimationFrame(read);
                resolve({
                  view: window.actual,
                  image: document
                    .querySelector("#scene")
                    .toDataURL("image/jpeg", 0.87),
                });
              }
              requestAnimationFrame(read);
            });
          },
          views[id === "golden" ? "golden-lawn" : "midday-" + id],
        );
        data.views[name] = frame.view;
        fs.writeFileSync(
          __dirname + "/" + name + ".jpg",
          Buffer.from(frame.image.split(",")[1], "base64"),
        );
        console.log(name, data.views[name]);
        fs.writeFileSync(
          __dirname + "/base.json",
          JSON.stringify(data, null, 2) + "\n",
        );
      }
      await p.close();
    }
  } finally {
    await b.close();
  }
}
capture();
