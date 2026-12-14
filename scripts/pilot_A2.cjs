// Run against Vite. Supply an output directory for isolated two-sided views.
const { chromium } = require("playwright");
const fs = require("node:fs");
(async () => {
  const out = process.argv[2];
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/chromium",
    args: ["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
  });
  try {
    const page = await browser.newPage();
    await page.goto((process.env.PILOT_BASE || "http://localhost:4731") + "/map/skeleton.json");
    const result = await page.evaluate(async (capture) => {
      const T = await import("/node_modules/three/build/three.module.js");
      const { MeshBuilder } = await import("/src/pilot/util/mesh.ts");
      const { frameFrom } = await import("/src/pilot/util/geom.ts");
      const { slab, wallPanel, wallRun } = await import("/src/pilot/util/solid.ts");
      const frame = frameFrom([0, 0], [1, 0]);
      const shots = {};
      const renderer = capture && new T.WebGLRenderer({ antialias: true });
      if (renderer) renderer.setSize(640, 400);
      let rays = 0, triangles = 0;

      // MeshBuilder deliberately splits vertices at hard edges. Weld by
      // position for this test only. Every edge needs two opposite uses.
      function solid(name, build, color = 0xfff3de) {
        const b = new MeshBuilder();
        build(b);
        const mesh = new T.Mesh(b.build(), new T.MeshStandardMaterial({ color }));
        mesh.name = name;
        const edges = new Map();
        const pos = mesh.geometry.attributes.position;
        const vertex = i => new T.Vector3().fromBufferAttribute(pos, b.idx[i]);
        for (let i = 0; i < b.idx.length; i += 3) {
          const points = [vertex(i), vertex(i + 1), vertex(i + 2)];
          const face = new T.Triangle(...points);
          if (face.getArea() < 1e-8) throw Error(name + " degenerate face");
          const normal = face.getNormal(new T.Vector3());
          const centre = face.getMidpoint(new T.Vector3());
          // Aim from just outside each individual triangle, including ends,
          // undersides and reveals. FrontSide catches reversed construction.
          ray(mesh, centre.addScaledVector(normal, 0.001).toArray(), normal.negate().toArray(), 0.001, 0.002);
          triangles++;
          for (let j = 0; j < 3; j++) {
            const a = points[j].toArray().join(), z = points[(j + 1) % 3].toArray().join();
            const key = a < z ? a + "/" + z : z + "/" + a;
            const uses = edges.get(key) || [];
            uses.push(a < z ? 1 : -1);
            edges.set(key, uses);
          }
        }
        for (const [edge, uses] of edges)
          if (uses.length !== 2 || uses[0] === uses[1]) throw Error(name + " unsealed " + edge);
        return mesh;
      }
      function ray(mesh, from, dir, depth, far = 6) {
        const hits = new T.Raycaster(new T.Vector3(...from), new T.Vector3(...dir), 0, far)
          .intersectObject(mesh);
        if (depth === null ? hits.length : hits.length !== 1 || Math.abs(hits[0].distance - depth) > 0.0001)
          throw Error(JSON.stringify([mesh.name, from, dir, depth, hits.map(h => h.distance)]));
        rays++;
      }
      function views(id, ...parts) {
        if (!renderer) return;
        const scene = new T.Scene();
        scene.background = new T.Color(0x23374a);
        const light = new T.DirectionalLight(0xfff2d9, 2.3);
        light.position.set(-2, 4, 3);
        scene.add(...parts, light, new T.HemisphereLight(0xe4f1ff, 0xb29980, 1.65));
        const camera = new T.OrthographicCamera(-2.4, 2.4, 1.5, -1.5, 0.1, 30);
        for (const sign of [-1, 1]) {
          camera.position.set(2 + 2.8 * sign, sign > 0 ? 3.2 : -0.7, 6 * sign);
          camera.lookAt(2, 0.85, 0);
          renderer.render(scene, camera);
          shots[id + (sign > 0 ? "-front" : "-back")] =
            renderer.domElement.toDataURL("image/png").split(",")[1];
        }
      }

      const straight = solid("straight", b => wallPanel(b, frame, -0.15, 0.15,
        [[0, 0], [4, 0], [4, 1.7], [0, 1.7], [0, 0]], [[[1, 0.6], [3, 0.6], [3, 1.35], [1, 1.35], [1, 0.6]]]));
      const ledge = solid("sill", b => slab(b,
        [[1, 0.68, -0.3], [1, 0.68, 0.35], [3, 0.68, 0.35], [3, 0.68, -0.3]], 0.08), 0xac583a);
      const tapered = solid("taper", b => wallRun(b, [
        { left: [0, -0.24], right: [0, 0.24], base: 0, top: 0.8 },
        { left: [2, -0.18], right: [2, 0.18], base: 0, top: 1.2 },
        { left: [4, -0.12], right: [4, 0.12], base: 0, top: 1.6 },
      ]));
      const cap = solid("coping", b => slab(b,
        [[0, 0.9, -0.32], [0, 0.9, 0.32], [4, 1.7, 0.20], [4, 1.7, -0.20]], 0.1), 0xca7751);
      const step = solid("stepped", b => wallPanel(b, frame, -0.12, 0.12,
        [[0, 0], [1.6, 0], [1.6, 1.32], [2.4, 1.32], [2.4, 0], [4, 0],
         [4, 1.05], [3, 1.05], [3, 1.7], [1, 1.7], [1, 1.45], [0, 1.45]]));
      const corner = solid("return", b => wallRun(b, [
        { left: [0, -0.15], right: [0, 0.15], base: 0, top: 1.5 },
        { left: [3.15, -0.15], right: [2.85, 0.15], base: 0, top: 1.5 },
        { left: [3.15, 1.1], right: [2.85, 1.1], base: 0, top: 1.5 },
      ]));
      for (const sign of [-1, 1]) {
        ray(straight, [1.9, 1, sign], [0, 0, -sign], null);
        ray(straight, [0.7, 1, sign], [0, 0, -sign], 0.85);
        ray(step, [2, 0.72, sign], [0, 0, -sign], null);
        ray(step, [2, 1.43, sign], [0, 0, -sign], 0.88);
        ray(tapered, [1.5, 0.56, sign], [0, 0, -sign], 0.805);
      }
      ray(ledge, [1.84, 0, 0.27], [0, 1, 0], 0.6);
      ray(cap, [1, 0, 0.25], [0, 1, 0], 1);
      ray(cap, [3, 2, 0.07], [0, -1, 0], 0.5);
      ray(step, [2.1, 0, 0.04], [0, 1, 0], 1.32);
      ray(tapered, [-1, 0.6, 0.03], [1, 0, 0], 1);
      ray(tapered, [5, 0.65, 0.02], [-1, 0, 0], 1);
      ray(corner, [2.99, 2, 0.06], [0, -1, 0], 0.5);
      views("straight", straight, ledge);
      views("taper", tapered, cap);
      views("step", step);
      views("return", corner);
      // Check the actual W1 assemblies separately from the isolated fixtures.
      const { buildW1, windows } = await import("/src/pilot/areas/W1/index.ts");
      const { lane, point } = await import("/src/pilot/areas/W1/plan.ts");
      const { makeMats } = await import("/src/pilot/scene/materials.ts");
      const w1 = buildW1(makeMats(), new T.MeshBasicMaterial());
      w1.updateMatrixWorld(true);
      const actual = (name, s, c, y, dir, distance) => {
        const [x, z] = point(s, c);
        ray(w1.getObjectByName("W1-" + name), [x, y, z], dir, distance, distance + 0.001);
      };
      const up = [0, 1, 0], down = [0, -1, 0];
      const fixtureRays = rays;
      for (const { s, face, width, sill, head } of windows) {
        const y = (sill + head) / 2;
        // Keep the sample off the triangle diagonal. The first bay used to
        // have coincident downward faces on the lintel and the waved hood.
        actual("stucco", s + 0.05, face + 0.059, y, up, head - y);
        actual("stucco", s + 0.05, face + 0.059, y, down, y - sill);
        for (const d of [-1, 1])
          actual("stucco", s, face + 0.059, y, [d * lane.ax, 0, d * lane.az], width / 2);
      }
      for (let i = 0; i < 31; i++) {
        const t = (i + 0.37) / 31, s = 24.95 + 0.83 * t;
        const c = -0.96 + 0.112 * t;
        actual("painted", s, c, 1, down, 1 - (0.707 + 0.093 * t));
        actual("painted", s, c, -0.1, up, 0.1);
        actual("soil", s, -1.28, 1, down, 0.31);
        actual("soil", s, -2.1, 0.41, [lane.cx, 0, lane.cz], 0.2);
      }
      actual("soil", 30, -1.2, 0.43, [-lane.ax, 0, -lane.az], 0.35);
      actual("coping", 13.042, -1.94, 1.8, up, 0.5);
      actual("coping", 13.042, -1.94, 2.8, down, 0.45);
      return { triangles, fixtureRays, sceneRays: rays - fixtureRays, shots };
    }, Boolean(out));
    console.log({ triangles: result.triangles, fixtureRays: result.fixtureRays, sceneRays: result.sceneRays });
    if (out) {
      fs.mkdirSync(out, { recursive: true });
      for (const [name, b64] of Object.entries(result.shots))
        fs.writeFileSync(out + "/" + name + ".png", Buffer.from(b64, "base64"));
    }
  } finally { await browser.close(); }
})();
