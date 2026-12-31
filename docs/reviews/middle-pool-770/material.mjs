// From the repository root. Render both ground materials in the same GL
// context, without moving water, foliage, sky exposure or temporal effects.
import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { createServer } from "vite";

const base = "3ae7d8bae271561438f7f4f308e4ca91650edddc";
const file = "src/pilot/render/materials/surfaces.ts";
const original = execFileSync("git", ["show", base + ":" + file], { encoding: "utf8" });
const server = await createServer({
  configFile: false,
  server: { host: "127.0.0.1", port: 0, watch: null, hmr: false },
  optimizeDeps: { noDiscovery: true, include: ["three", "polygon-clipping", "fflate"] },
  plugins: [
    {
      name: "baseline-ground",
      enforce: "pre",
      load(id) {
        if (id.endsWith(file + "?baseline770")) return original;
      },
    },
  ],
});
await server.listen();
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/chromium",
  args: ["--no-sandbox", "--use-gl=angle", "--use-angle=gl-egl", "--ignore-gpu-blocklist"],
});
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 500));
  });
  await page.route("**/probe770", (r) => r.fulfill({ contentType: "text/html", body: "<!doctype html>" }));
  await page.goto(server.resolvedUrls.local[0] + "probe770");
  const rows = await page.evaluate(async () => {
    const T = await import("/node_modules/three/build/three.module.js");
    const { surfaces } = await import("/src/pilot/scene/sections.ts");
    const { groundUniforms } = await import("/src/pilot/scene/b0Ground.ts");
    const { insetGround } = await import("/src/pilot/areas/E1/ground.ts");
    const { groundBounds } = await import("/src/pilot/scene/sections.ts");
    const old = await import("/src/pilot/render/materials/surfaces.ts?baseline770");
    const now = await import("/src/pilot/render/materials/surfaces.ts");
    const mats = [old, now].map((m) => m.groundMaterial(groundUniforms(surfaces)));
    mats[0].customProgramCacheKey = () => "baseline770";
    const size = 192;
    const renderer = new T.WebGLRenderer();
    const scene = new T.Scene();
    const mesh = new T.Mesh(insetGround(groundBounds), mats[0]);
    scene.add(mesh, new T.AmbientLight(0xffffff, 2));
    const target = new T.WebGLRenderTarget(size, size, { count: 2 });
    renderer.setRenderTarget(target);
    const camera = new T.OrthographicCamera(-4, 4, 4, -4, 0.1, 30);
    camera.up.set(0, 0, -1);
    const rows = [];
    for (const [id, x, z] of [
      ["middle", -132.207, 88.27],
      ["north", -176.66, 20.09],
      ["elena", -155.33, 38.82],
    ]) {
      camera.position.set(x, 12, z);
      camera.lookAt(x, 0, z);
      const pixels = mats.map(() => new Uint8Array(size * size * 4));
      const times = [[], []];
      for (let i = 0; i < 33; i++) {
        for (const j of i % 2 ? [1, 0] : [0, 1]) {
          mesh.material = mats[j];
          const t = performance.now();
          renderer.render(scene, camera);
          renderer.readRenderTargetPixels(target, 0, 0, size, size, pixels[j]);
          if (i > 2) times[j].push(performance.now() - t);
        }
      }
      let different = 0;
      for (let k = 0; k < pixels[0].length; k += 4) {
        if ([0, 1, 2, 3].some((c) => pixels[0][k + c] !== pixels[1][k + c])) different++;
      }
      rows.push({
        id,
        different,
        medianMs: times.map((t) => t.sort((a, b) => a - b)[15]),
        error: renderer.getContext().getError(),
      });
    }
    return rows;
  });
  console.log(rows, errors);
  assert.deepEqual(errors, []);
  for (const row of rows) {
    assert.equal(row.error, 0);
    assert.equal(row.different > 0, row.id === "middle");
  }
} finally {
  await browser.close();
  await server.close();
}
