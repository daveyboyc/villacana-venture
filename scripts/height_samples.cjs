// Read the drawn height at given spots of the built Layout scene, for scripts/height_evidence.py. Changes nothing.
//   node scripts/height_samples.cjs <checkout> < spots.json     spots: [{id, at: [x, z], surface}], surface = part of a mesh name
// Prints {id: {y, mesh, above, others}}: the topmost level surface whose mesh name holds `surface`, or null when there is none,
// and every other mesh drawn above it there as [mesh, metres to its lowest part, metres to its highest].
const { chromium } = require("playwright");
const { readFileSync, rmSync } = require("fs");
const { join, resolve } = require("path");
const root = resolve(process.argv[2] ?? join(__dirname, ".."));
const spots = JSON.parse(readFileSync(0, "utf8"));

(async () => {
  const { createServer } = await import("vite");
  const cacheDir = join(root, `node_modules/.vite-heights-${process.pid}`);
  process.on("SIGTERM", () => { rmSync(cacheDir, { recursive: true, force: true }); process.exit(1); });
  const server = await createServer({ root, cacheDir, server: { host: "127.0.0.1", port: 0, strictPort: false }, logLevel: "error" });
  await server.listen();
  const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE, args: ["--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  try {
    const page = await browser.newPage({ viewport: { width: 320, height: 240 } });
    await page.goto(`http://127.0.0.1:${server.httpServer.address().port}/slice.html?area=whole-resort&view=overview&debugScene=1&batch=0&details=0`);
    await page.waitForFunction(() => document.querySelector("#scene")?.dataset.ready === "true" && window.villacanaScene, null, { timeout: 280000 });
    process.stdout.write(JSON.stringify(await page.evaluate(measure, spots)));
  } finally {
    await browser.close(); await server.close();
    rmSync(cacheDir, { recursive: true, force: true });
  }
})().catch((e) => { console.error(e); process.exit(1); });

// Runs in the page.
function measure(spots) {
  const scene = window.villacanaScene, hits = spots.map(() => []);
  scene.updateMatrixWorld(true);
  const shown = (o) => { for (let p = o; p; p = p.parent) if (!p.visible) return false; return true; };
  scene.traverse((o) => {
    if (!o.isMesh || /sky|cloud|backdrop|panorama|^route:/i.test(o.name) || !shown(o)) return;
    const pos = o.geometry.attributes.position, index = o.geometry.index;
    if (!pos) return;
    const parts = [];
    for (let p = o; p; p = p.parent) if (p.name) parts.push(p.name);
    const name = parts.join(" < ") || (o.userData.referenceSurface ? "ground sheet" : `unnamed ${o.geometry.type}`);
    const local = o.matrixWorld.clone(), m = o.matrixWorld.clone(), n = index ? index.count : pos.count;
    for (let k = 0; k < (o.isInstancedMesh ? o.count : 1); k++) {
      if (o.isInstancedMesh) { o.getMatrixAt(k, local); m.multiplyMatrices(o.matrixWorld, local); }
      const e = m.elements;
      const at = (i) => { const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i); return [e[0] * x + e[4] * y + e[8] * z + e[12], e[1] * x + e[5] * y + e[9] * z + e[13], e[2] * x + e[6] * y + e[10] * z + e[14]]; };
      for (let i = 0; i + 2 < n; i += 3) {
        const [a, b, c] = [0, 1, 2].map((j) => at(index ? index.getX(i + j) : i + j));
        const D = (b[2] - c[2]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[2] - c[2]);
        if (Math.abs(D) < 1e-9) continue; // upright
        spots.forEach(({ at: [px, pz] }, q) => {
          const x = px - c[0], z = pz - c[2];
          const s = ((b[2] - c[2]) * x + (c[0] - b[0]) * z) / D, t = ((c[2] - a[2]) * x + (a[0] - c[0]) * z) / D;
          if (s < -1e-9 || t < -1e-9 || s + t > 1 + 1e-9) return;
          hits[q].push([s * a[1] + t * b[1] + (1 - s - t) * c[1], name]);
        });
      }
    }
  });
  return Object.fromEntries(spots.map((spot, q) => {
    const all = hits[q].sort((a, b) => b[0] - a[0]), hit = all.find((h) => h[1].includes(spot.surface));
    const above = new Map(); // highest first, so the last part seen of a mesh is its lowest
    if (hit) for (const [y, name] of all) if (y > hit[0] + 1e-6) { const gap = +(y - hit[0]).toFixed(3); above.set(name, [name, gap, above.get(name)?.[2] ?? gap]); }
    return [spot.id, { y: hit ? +hit[0].toFixed(3) : null, mesh: hit?.[1] ?? null, above: [...above.values()], others: [...new Set(all.map((h) => h[1]))].slice(0, 8) }];
  }));
}
