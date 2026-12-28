// Run against Vite. Drive real players, then raycast the rendered street.
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
    args: [
      "--no-sandbox",
      "--use-angle=swiftshader",
      "--enable-unsafe-swiftshader",
    ],
  });
  try {
    const page = await browser.newPage();
    await page.goto(
      (process.env.PILOT_BASE || "http://localhost:4731") +
        "/map/skeleton.json",
    );
    const result = await page.evaluate(async () => {
      const { Scene, Raycaster, Vector3 } = await import(
        "/node_modules/three/build/three.module.js"
      );
      const { at, jorgeViews } = await import("/src/pilot/areas/J2/views.ts");
      const { buildJorge } = await import("/src/pilot/areas/J2/index.ts");
      const { Player } = await import("/src/pilot/camera/player.ts");
      const w = await buildJorge(new Scene()),
        player = new Player(w);
      w.group.updateMatrixWorld(true);
      const floors = w.group.children.filter((o) =>
        /^(tiles|flags|Teodoro|Silvia|jorge-guillermo-(octagons|squares))$/.test(
          o.name,
        ),
      );
      const blockers = w.group.children.filter(
        (o) =>
          o.isMesh &&
          /UF1366|wall|planter|gateway|portal|kerb|pier/.test(o.name),
      );
      const errors = [];
      let steps = 0,
        samples = 0,
        maxStep = 0,
        maxMismatch = 0;
      for (const h of jorgeViews)
        if (!w.walkable(h.x, h.z)) errors.push(["start", h.id]);
      for (const [s, d] of [
        [112.95, -1.1],
        [115.25, -1.1],
        [100, -1.1],
        [51, 1],
        [93.4, 1],
        [136.16, 5],
        [137.5, 0],
        [136.16, -25],
        [28, 0.6],
        [55.8, 0.6],
      ])
        if (w.walkable(...at(s, d))) errors.push(["private", s, d]);
      function cross(a, b) {
        const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
        const [x, z] = at(...a),
          [u, v] = at(...b);
        player.teleport(x, z, (Math.atan2(u - x, z - v) * 180) / Math.PI, 0);
        for (
          let i = 0;
          i < 20 * (len + 2) && Math.hypot(player.x - u, player.z - v) > 0.08;
          i++
        ) {
          player.update(
            0.05,
            {
              move: { x: 0, y: 1 },
              run: false,
              crouch: false,
              lookDX: 0,
              lookDY: 0,
            },
            0,
          );
          steps++;
        }
        if (Math.hypot(player.x - u, player.z - v) > 0.09)
          errors.push(["stopped", a, b, player.x, player.z]);
        let prev = w.groundY(x, z);
        for (let i = 0; i <= Math.ceil(len * 10); i++) {
          const f = i / Math.ceil(len * 10),
            px = x + (u - x) * f,
            pz = z + (v - z) * f;
          const y = w.groundY(px, pz);
          const hit = new Raycaster(
            new Vector3(px, y + 0.2, pz),
            new Vector3(0, -1, 0),
            0,
            0.4,
          ).intersectObjects(floors)[0];
          if (i % 4 === 0) {
            const obstruction = new Raycaster(
              new Vector3(px, y + 14, pz),
              new Vector3(0, -1, 0),
              0,
              13.96,
            )
              .intersectObjects(blockers)
              .find(
                (h) => h.point.y < y + 1.95 || h.object.name.includes("UF1366"),
              );
            if (obstruction)
              errors.push(["obstruction", px, pz, obstruction.object.name]);
          }
          if (!w.walkable(px, pz) || !hit || !Number.isFinite(y))
            errors.push(["seam", px, pz, y]);
          if (hit)
            maxMismatch = Math.max(maxMismatch, Math.abs(hit.point.y - y));
          maxStep = Math.max(maxStep, Math.abs(y - prev));
          prev = y;
          samples++;
        }
      }
      for (const d of [-0.27, 0, 0.27]) {
        for (const [a, b] of [
          [
            [0.65, d],
            [136.16, d],
          ],
          [
            [136.16 + d, -24.6],
            [136.16 + d, 4.6],
          ],
          ...[50.94, 93.415].map((s) => [
            [s + d, -4.6],
            [s + d, 0.34],
          ]),
        ]) {
          cross(a, b);
          cross(b, a);
        }
      }
      return {
        steps,
        samples,
        maxStep,
        maxMismatch,
        levels: [
          [0.65, 0],
          [50.94, 0],
          [93.415, 0],
          [136.16, 0],
          [136.16, -25],
          [136.16, 5],
        ].map((p) => [...at(...p), w.groundY(...at(...p))]),
        errors: errors.slice(0, 10),
      };
    });
    console.log(JSON.stringify(result, null, 2));
    assert.deepEqual(result.errors, []);
    assert(result.maxStep < 0.025 && result.maxMismatch < 0.002);
  } finally {
    await browser.close();
  }
})();
