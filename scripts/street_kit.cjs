// Run against npm run dev. A sloping test lot only, never placed in a resort scene.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
    args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"],
  });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
    await page.routeWebSocket("**/*", () => {});
    await page.route("**/kit-test", (r) =>
      r.fulfill({
        contentType: "text/html",
        body: '<!DOCTYPE html><meta name="viewport" content="width=device-width, initial-scale=1"><body style="margin:0">',
      }),
    );
    await page.goto((process.env.PILOT_BASE || "http://localhost:4731") + "/kit-test");
    const errors = [];
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    const stats = await page.evaluate(async () => {
      const { streetKit } = await import("/src/pilot/kit/index.ts");
      const { drawnClearance } = await import("/src/pilot/drawnSolids.ts");
      const T = await import("/node_modules/three/build/three.module.js");
      const ground = (x) => x * 0.06;
      const kit = streetKit(
        "fixture",
        [
          { kind: "gallery", x: 0, z: 0, width: 4.8 },
          { kind: "bench", x: 0, z: 1.2 },
          { kind: "planter", x: -1.67, z: 1.62, width: 1.7 },
          { kind: "shrub", x: 1.42, z: 1.63 },
          { kind: "vine", x: 2.08, z: 0.03 },
          { kind: "wall", x: -4, z: 1.6, width: 2.8 },
          { kind: "arch", x: 5, z: 1, width: 2 },
          { kind: "gate", x: 8, z: 1, width: 1.3 },
          { kind: "terrace", x: 12, z: 0, width: 5 },
          { kind: "cottage", x: -9, z: 0, width: 5 },
          { kind: "hedge", x: -7, z: 2, width: 2 },
        ],
        ground,
      );
      const free = drawnClearance(kit, ground);
      const scene = new T.Scene(),
        camera = new T.PerspectiveCamera(61, 390 / 844, 0.1, 50);
      const renderer = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
      renderer.setSize(390, 844);
      document.body.append(renderer.domElement);
      scene.background = new T.Color(0xa8cced);
      const sun = new T.DirectionalLight(0xfff3de, 2.2);
      sun.position.set(-4, 6, 4);
      const plaster = new T.MeshStandardMaterial({ color: 0xfffdf6 });
      const wall = new T.Mesh(new T.BoxGeometry(5, 7, 1), plaster);
      wall.position.set(0, 2.5, -0.5);
      const floor = new T.Mesh(
        new T.PlaneGeometry(60, 60).rotateX(-Math.PI / 2).rotateZ(Math.atan(0.06)),
        new T.MeshStandardMaterial({ color: 0xb57f60 }),
      );
      scene.add(wall, floor, sun, new T.HemisphereLight(0xfffaff, 0xe4caa8, 1.75), kit);
      renderer.shadowMap.enabled = true;
      sun.castShadow = wall.receiveShadow = floor.receiveShadow = true;
      window.draw = (close, show) => {
        kit.visible = show;
        camera.position.set(close ? 0.55 : -0.5, 1.62, close ? 4.9 : 9.5);
        camera.lookAt(0, close ? 0.78 : 2.38, close ? 1.6 : 0);
        renderer.render(scene, camera);
      };
      return {
        batches: kit.children.length,
        clearance: [
          [0, 1.22],
          [-1.5, 1.32],
          [5, 1],
          [5.9, 1],
          [8, 1],
          [0, 3],
        ].map((p) => free(...p)),
      };
    });
    console.log(stats);
    assert.deepEqual(stats.clearance, [false, false, true, false, false, true]);
    assert.ok(stats.batches <= 4);
    for (const close of [false, true])
      for (const show of [false, true]) {
        await page.evaluate(([c, s]) => window.draw(c, s), [close, show]);
        if (process.argv[2])
          await page.screenshot({
            path: process.argv[2] + "/" + (close ? "bench" : "front") + "-" + (show ? "after" : "before") + ".jpg",
            quality: 90,
          });
      }
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
})();
