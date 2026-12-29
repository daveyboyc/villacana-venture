// Against Vite, exercise the real ground material at capacity in an isolated scene.
// Each cell has one feature. Removing its table must change the centre patch.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/chromium",
    args: ["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
  });
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
    await page.route("**/t1-test", r => r.fulfill({ contentType: "text/html", body: "<!doctype html>" }));
    await page.goto((process.env.PILOT_BASE || "http://localhost:4731") + "/t1-test");
    const result = await page.evaluate(async () => {
      const T = await import("/node_modules/three/build/three.module.js");
      const { b0, groundUniforms } = await import("/src/pilot/scene/b0Ground.ts");
      const { packSurfaces } = await import("/src/pilot/scene/surfaceTable.ts");
      const { groundMaterial } = await import("/src/pilot/render/materials/surfaces.ts");
      const { frameFrom } = await import("/src/pilot/util/geom.ts");
      const x = i => -220 + 4 * (i % 6), z = i => 20 + 4 * Math.floor(i / 6);
      const fixture = {
        id: "test",
        lanes: Array.from({ length: 24 }, (_, i) => ({
          ...b0.lanes[0], id: "lane-" + String(i).padStart(2, "0"),
          pts: [[x(i)-1, z(i)], [x(i)+1, z(i)]],
        })),
        rectangles: Array.from({ length: 8 }, (_, i) => ({
          id: "rect-" + i, f: frameFrom([x(i+24), z(i+24)], [1, 0]),
          a0: -1, a1: 1, c0: -1, c1: 1, kind: 2, y: 0,
        })),
        mats: Array.from({ length: 4 }, (_, i) => ({
          id: "mat-" + i, x: x(i+32), z: z(i+32), angle: 0, along: 1, across: 0.8,
        })),
      };
      const renderer = new T.WebGLRenderer();
      const target = new T.WebGLRenderTarget(384, 384, { count: 2 });
      renderer.setRenderTarget(target);
      const camera = new T.OrthographicCamera(-12, 12, 12, -12, 0.1, 40);
      camera.position.set(-210, 20, 30);
      camera.rotation.x = -Math.PI / 2;
      const scene = new T.Scene();
      const plane = new T.PlaneGeometry(24, 24).rotateX(-Math.PI / 2);
      scene.add(new T.DirectionalLight(0xffffff, 3));
      function draw(section) {
        const material = groundMaterial({ ...groundUniforms([b0]), ...packSurfaces([section]).uniforms });
        const mesh = new T.Mesh(plane, material);
        mesh.position.set(-210, 0, 30);
        scene.add(mesh);
        renderer.render(scene, camera);
        const pixels = new Uint8Array(384 * 384 * 4);
        renderer.readRenderTargetPixels(target, 0, 0, 384, 384, pixels);
        scene.remove(mesh);
        material.dispose();
        return pixels;
      }
      const full = draw(fixture);
      const changes = {};
      for (const [key, first] of [["lanes", 0], ["rectangles", 24], ["mats", 32]]) {
        const without = draw({ ...fixture, [key]: [] });
        changes[key] = fixture[key].map((_, j) => {
          const i = first + j;
          let changed = 0;
          for (let a = -8; a < 8; a++) for (let b = -8; b < 8; b++) {
            const pixel = 4 * ((192 - (z(i)-30)*16 + b)*384 + 192 + (x(i)+210)*16 + a);
            if ([0,1,2].some(c => Math.abs(full[pixel+c] - without[pixel+c]) > 2)) changed++;
          }
          return changed;
        });
      }
      return changes;
    });
    console.log(result);
    assert.deepEqual(errors, []);
    for (const [key, cells] of Object.entries(result))
      cells.forEach((n, i) => assert(n >= 128, key + " slot " + i + " missing, changed pixels " + n));
  } finally { await browser.close(); }
})();
