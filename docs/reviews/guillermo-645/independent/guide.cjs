const { chromium } = require(process.cwd() + "/node_modules/playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const dir =
  process.env.GUILLERMO_OUTPUT ||
  fs.mkdtempSync(require("node:path").join(require("node:os").tmpdir(), "guillermo-guide-"));
const root = process.env.ROOT || "http://localhost:4647/";
fs.mkdirSync(dir, { recursive: true });
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME || process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
    args: ["--no-sandbox"],
  });
  try {
    const results = [];
    for (const width of [320, 390, 1280]) {
      const errors = [];
      const p = await browser.newPage({
        viewport: { width, height: 780 },
        hasTouch: width < 500,
        isMobile: width < 500,
      });
      p.on("pageerror", (e) => errors.push(String(e)));
      p.on("response", (r) => {
        if (r.status() >= 400) errors.push(r.url());
      });
      await p.goto(root + "guillermo-645.html");
      await p.evaluate(async () => {
        await Promise.all(
          Array.from(document.images, (i) => {
            i.loading = "eager";
            return i.decode();
          }),
        );
      });
      const info = await p.evaluate(() => ({
        title: document.title,
        overflow: document.documentElement.scrollWidth - window.innerWidth,
        photos: Array.from(document.images, (i) => [i.getAttribute("src"), i.naturalWidth, i.alt]),
        links: Array.from(document.links, (a) => [a.textContent.trim(), a.getAttribute("href")]),
        fields: Array.from(document.querySelectorAll("input"), (e) => [e.type, e.id, e.checked]),
      }));
      console.log(width, info.overflow, errors);
      if (width === 390) console.log(info);
      await p.screenshot({ path: dir + "/guide-" + width + ".jpg", quality: 80, fullPage: true });
      if (width === 1280)
        await p.pdf({ path: dir + "/guide.pdf", format: "A4", printBackground: true });
      results.push({ width, ...info, errors });
      await p.close();
    }
    fs.writeFileSync(dir + "/guide.json", JSON.stringify(results, null, 2));
    for (const result of results) {
      assert.equal(result.overflow, 0);
      assert.deepEqual(result.errors, []);
      assert.deepEqual(
        result.photos.map(([src]) => src),
        [2823, 2822, 2599, 2600, 2601, 2602].map((n) => "photos-ref/IMG_" + n + ".jpg"),
      );
      assert(
        result.photos.every(
          ([src, width, alt]) => width > 0 && alt && result.links.some(([, href]) => href === src),
        ),
      );
      for (const camera of ["J2D", "P2D"])
        assert(result.links.some(([, href]) => new URL(href, root).searchParams.get("cam") === camera));
    }
  } finally {
    await browser.close();
  }
})();
