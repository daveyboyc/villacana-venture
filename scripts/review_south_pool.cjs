// node scripts/review_south_pool.cjs <before checkout> [output]
// Both checkouts need npm ci. Leave the comparisons outside version control.
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");
const current = path.resolve(__dirname, "..");
const output = path.resolve(process.argv[3] || "layout-checks.local/south-pool");
const photos = { L3W: 2645, L3G: 2642, L3H: 3033, L3E: 3034, L3N: 2349, J2A: 2188,
  "Turret west": 2644, "Turret east": 3034, "Gate steps": 2977 };
// Oblique checks from the lawn. These are diagnostic views, not photo poses.
const oblique = {
  "Turret west": { x: -73.5, z: 196, yaw: 35, pitch: 13 },
  "Turret east": { x: -68.2, z: 191.8, yaw: 22, pitch: 15 },
  "Gate steps": { x: -88.2, z: 196, yaw: 211, pitch: -26 },
};
const name = (tag, id) => path.join(output, tag + "-" + id + ".jpg");
const encode = file => "data:image/jpeg;base64," + fs.readFileSync(file).toString("base64");
const write = (file, url) => fs.writeFileSync(file, Buffer.from(url.split(",")[1], "base64"));

async function capture(browser, root, tag) {
  const { createServer } = await import("vite");
  const server = await createServer({ root, server: { host: "127.0.0.1", port: 4566, hmr: false, watch: null }, logLevel: "error" });
  await server.listen();
  try {
    for (const start of ["L3W", "J2A"]) {
      const page = await browser.newPage({ viewport: { width: 600, height: 800 } });
      page.on("pageerror", e => console.error(e));
      const pose = start === "J2A" ? "&pose=-104.65949,174.46767,150,-15" : "";
      await page.goto("http://127.0.0.1:" + server.httpServer.address().port +
        "/afterlight?cam=" + start + "&q=performance&t=midday&hud=0" + pose, { timeout: 180000 });
      await page.waitForFunction(() => window.__pilot?.frames >= 1, null, { timeout: 240000 });
      const ids = start === "J2A" ? [start] : Object.keys(photos).filter(id => id !== "J2A");
      for (const id of ids) {
        // Read the completed WebGL frame before the browser clears the buffer.
        const url = await page.evaluate(async ({ id, view }) => {
          const pilot = window.__pilot;
          if (id !== "J2A") {
            const { southViews } = await import("/src/pilot/areas/L3/views.ts");
            pilot.goHero(view ? { ...southViews[0], id, ...view, y: 1.6 } : southViews.find(v => v.id === id), false);
          }
          return new Promise(resolve => requestAnimationFrame(() => {
            resolve(document.getElementById("view").toDataURL("image/jpeg", 0.95));
          }));
        }, { id, view: oblique[id] });
        write(name(tag, id), url);
        console.log(tag, id, fs.statSync(name(tag, id)).size);
      }
      await page.close();
    }
  } finally {
    await server.close();
  }
}

(async () => {
  fs.mkdirSync(output, {recursive: true});
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
    args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox"],
  });
  try {
    for (const [root, tag] of [[path.resolve(process.argv[2]), "before"], [current, "after"]])
      await capture(browser, root, tag);
    const page = await browser.newPage();
    for (const [id, photo] of Object.entries(photos)) {
      const images = [name("before", id), name("after", id), path.join(current, "public/photos-ref/IMG_" + photo + ".jpg")];
      const sheet = await page.evaluate(async ({ id, photo, urls }) => {
        const canvas = document.createElement("canvas");
        canvas.width = 1800;
        canvas.height = 864;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#142826";
        ctx.fillRect(0, 0, 1800, 864);
        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 25px sans-serif";
        const labels = [id + "   /   Before", id + "   /   After", "IMG_" + photo + (id === "J2A" ? "   /   Lawn context" : id.includes(" ") ? "   /   Different angle" : "")];
        for (const [i, url] of urls.entries()) {
          const image = new Image();
          image.src = url;
          await image.decode();
          ctx.fillText(labels[i], i * 600 + 20, 40);
          ctx.drawImage(image, i * 600, 64, 600, 800);
        }
        return canvas.toDataURL("image/jpeg", 0.94);
      }, { id, photo, urls: images.map(encode) });
      write(name("compare", id), sheet);
    }
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
