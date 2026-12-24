// Measure how the built Layout scene fits together, for scripts/geometry_check.py (which judges it).
// Reads JSON {bounds, walls, routes} on stdin, writes JSON {surfaces, walls, routes, stats} on stdout. Changes nothing.
//   surfaces: near-touching pairs of level surfaces that look different (they flicker), by 4 m tile
//   walls:    at each step along a recorded wall, the built wall's foot and top and the ground either side
//   routes:   the height of the ground along each path centreline
const { chromium } = require("playwright");
const { readFileSync, rmSync } = require("fs");
const { join } = require("path");
const root = join(__dirname, "..");
const input = JSON.parse(readFileSync(0, "utf8"));

(async () => {
  const { createServer } = await import("vite");
  const cacheDir = join(root, `node_modules/.vite-geometry-${process.pid}`);
  const server = await createServer({ root, cacheDir, server: { host: "127.0.0.1", port: 0, strictPort: false }, logLevel: "error" });
  await server.listen();
  const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE, args: ["--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  try {
    const page = await browser.newPage({ viewport: { width: 320, height: 240 } });
    await page.goto(`http://127.0.0.1:${server.httpServer.address().port}/slice.html?area=whole-resort&view=overview&debugScene=1&batch=0&details=0`);
    await page.waitForFunction(() => document.querySelector("#scene")?.dataset.ready === "true" && window.villacanaScene, null, { timeout: 280000 });
    process.stdout.write(JSON.stringify(await page.evaluate(measure, input)));
  } finally {
    await browser.close(); await server.close();
    rmSync(cacheDir, { recursive: true, force: true });
  }
})().catch((e) => { console.error(e); process.exit(1); });

// Runs in the page.
function measure({ bounds, walls, routes }) {
  // Not part of the resort: the horizon, and the blue guide lines drawn along the routes. Slopes up to 60 degrees count as ground.
  const S = 0.25, HEADROOM = 1.8, TILE = 4;
  const [X0, X1, Z0, Z1] = bounds.map((v) => Math.round(v / S)), W = X1 - X0;
  const scene = window.villacanaScene;
  scene.updateMatrixWorld(true);
  const cells = new Array(W * (Z1 - Z0)); // each: [height, mesh, height, mesh, ...]
  const names = [], looks = [], offsets = [], solid = [];
  const shown = (o) => { for (let p = o; p; p = p.parent) if (!p.visible) return false; return true; };
  const look = (m) => `${m.color?.getHexString?.() ?? m.type}${m.map ? "+texture" : ""}`;
  const label = (o, m) => {
    const parts = [];
    for (let p = o; p; p = p.parent) if (p.name) parts.push(p.name);
    return parts.join(" < ") || (o.userData.referenceSurface ? "ground sheet" : "") || `unnamed ${o.geometry.type} ${look(m)}`;
  };
  // Upright triangles near each wall, kept for its cross-sections.
  const near = walls.map((w) => {
    const xs = w.points.map((p) => p[0]), zs = w.points.map((p) => p[1]);
    return { box: [Math.min(...xs) - 0.6, Math.max(...xs) + 0.6, Math.min(...zs) - 0.6, Math.max(...zs) + 0.6], tris: [] };
  });
  let meshes = 0, triangles = 0;

  scene.traverse((o) => {
    if (!o.isMesh || /sky|cloud|backdrop|panorama|^route:/i.test(o.name) || !shown(o)) return;
    const mat = [].concat(o.material)[0], pos = o.geometry.attributes.position;
    if (!mat || !pos || (mat.transparent && mat.opacity < 0.5)) return;
    const id = names.length, name = label(o, mat);
    // Textures without a colour difference still look different, so tell them apart while running.
    names.push(name); looks.push(look(mat) + (mat.map?.id ?? "")); solid.push(o.name.startsWith("building:"));
    offsets.push(mat.polygonOffset ? mat.polygonOffsetFactor + "/" + mat.polygonOffsetUnits : "");
    meshes++;
    const index = o.geometry.index, n = index ? index.count : pos.count;
    const local = o.matrixWorld.clone(), m = o.matrixWorld.clone();
    for (let k = 0; k < (o.isInstancedMesh ? o.count : 1); k++) {
      if (o.isInstancedMesh) { o.getMatrixAt(k, local); m.multiplyMatrices(o.matrixWorld, local); }
      const e = m.elements;
      const at = (i) => { const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i); return [e[0] * x + e[4] * y + e[8] * z + e[12], e[1] * x + e[5] * y + e[9] * z + e[13], e[2] * x + e[6] * y + e[10] * z + e[14]]; };
      for (let i = 0; i + 2 < n; i += 3) {
        const a = at(index ? index.getX(i) : i), b = at(index ? index.getX(i + 1) : i + 1), c = at(index ? index.getX(i + 2) : i + 2);
        const x0 = Math.min(a[0], b[0], c[0]), x1 = Math.max(a[0], b[0], c[0]), z0 = Math.min(a[2], b[2], c[2]), z1 = Math.max(a[2], b[2], c[2]);
        const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
        const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, size = Math.hypot(nx, ny, nz);
        if (!size) continue;
        triangles++;
        const up = ny / size;
        if (Math.abs(up) < 0.3 && !solid[id]) for (const w of near) if (x1 >= w.box[0] && x0 <= w.box[1] && z1 >= w.box[2] && z0 <= w.box[3]) w.tris.push([a, b, c]);
        if (Math.abs(up) < 0.5 || (up < 0 && mat.side !== 2)) continue;
        const D = (b[2] - c[2]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[2] - c[2]);
        if (Math.abs(D) < 1e-9) continue;
        const q1 = Math.min(X1 - 1, Math.floor(x1 / S - 0.5)), r1 = Math.min(Z1 - 1, Math.floor(z1 / S - 0.5));
        for (let q = Math.max(X0, Math.ceil(x0 / S - 0.5)); q <= q1; q++) for (let r = Math.max(Z0, Math.ceil(z0 / S - 0.5)); r <= r1; r++) {
          const x = (q + 0.5) * S - c[0], z = (r + 0.5) * S - c[2];
          const s = ((b[2] - c[2]) * x + (c[0] - b[0]) * z) / D, t = ((c[2] - a[2]) * x + (a[0] - c[0]) * z) / D;
          if (s < 0 || t < 0 || s + t > 1) continue;
          const y = s * a[1] + t * b[1] + (1 - s - t) * c[1], key = (r - Z0) * W + q - X0, cell = (cells[key] ??= []);
          let had = -1;
          for (let j = 1; j < cell.length; j += 2) if (cell[j] === id) had = j - 1;
          if (had < 0) cell.push(y, id); else if (y > cell[had]) cell[had] = y;
        }
      }
    }
  });

  const layers = (key) => { const c = cells[key] ?? [], out = []; for (let i = 0; i < c.length; i += 2) out.push([c[i], c[i + 1]]); return out.sort((p, q) => q[0] - p[0]); };
  const layersAt = (x, z) => { const q = Math.floor(x / S) - X0, r = Math.floor(z / S) - Z0; return q < 0 || q >= W || r < 0 ? [] : layers(r * W + q).filter((l) => !solid[l[1]]); };

  // Near-touching surfaces: the topmost pair, and the next pair down wherever there is headroom to see it.
  const found = {};
  for (let key = 0; key < cells.length; key++) {
    if (!cells[key] || cells[key].length < 4) continue;
    const stack = layers(key);
    for (let i = 0; i + 1 < stack.length; i++) {
      const [y, A] = stack[i], [below, B] = stack[i + 1], gap = y - below;
      if (gap < 0.005 && looks[A] !== looks[B] && offsets[A] === offsets[B]) {
        const x = ((key % W) + X0 + 0.5) * S, z = (Math.floor(key / W) + Z0 + 0.5) * S;
        const pair = [names[A], names[B]].sort().join("  x  ");
        const f = (found[`${pair}|${Math.floor(x / TILE)}|${Math.floor(z / TILE)}`] ??= { pair, at: [x, z], m2: 0 });
        f.m2 += S * S;
      }
      if (gap < HEADROOM || solid[A]) break;
    }
  }

  // Cut the scene with an upright plane across the wall at each step along it.
  const wallSteps = walls.map((w, wi) => {
    const out = [], half = w.thickness / 2 + 0.12;
    for (let s = 0; s + 1 < w.points.length; s++) {
      const [ax, az] = w.points[s], [bx, bz] = w.points[s + 1], length = Math.hypot(bx - ax, bz - az);
      if (length < 0.1) continue;
      const dx = (bx - ax) / length, dz = (bz - az) / length, count = Math.max(1, Math.round(length / S));
      for (let k = 0; k < count; k++) {
        const t = (length * (k + 0.5)) / count, x = ax + dx * t, z = az + dz * t;
        const spans = [];
        for (const tri of near[wi].tris) {
          const d = tri.map((p) => (p[0] - x) * dx + (p[2] - z) * dz), ys = [];
          for (let i = 0; i < 3; i++) {
            const j = (i + 1) % 3;
            if (d[i] > 0 === d[j] > 0) continue;
            const f = d[i] / (d[i] - d[j]), p = [0, 1, 2].map((v) => tri[i][v] + (tri[j][v] - tri[i][v]) * f);
            if (Math.abs((p[2] - z) * dx - (p[0] - x) * dz) <= half) ys.push(p[1]);
          }
          if (ys.length === 2) spans.push([Math.min(...ys), Math.max(...ys)]);
        }
        const foot = Math.min(...spans.map((v) => v[0])), top = Math.max(...spans.map((v) => v[1]));
        const side = (sign) => { const o = sign * (w.thickness / 2 + 0.3), l = layersAt(x - dz * o, z + dx * o).find((v) => v[0] <= top); return l ? +l[0].toFixed(3) : null; };
        const built = spans.length > 0;
        out.push({ at: [+x.toFixed(2), +z.toFixed(2)], length: length / count, foot: built ? +foot.toFixed(3) : null, top: built ? +top.toFixed(3) : null, ground: built ? [side(1), side(-1)] : [null, null] });
      }
    }
    return { id: w.id, steps: out };
  });

  const routeSteps = routes.map((route) => {
    const out = []; let last = null;
    for (let s = 0; s + 1 < route.axis.length; s++) {
      const [ax, az] = route.axis[s], [bx, bz] = route.axis[s + 1], length = Math.hypot(bx - ax, bz - az);
      for (let t = 0; t < length; t += S) {
        const x = ax + ((bx - ax) * t) / length, z = az + ((bz - az) * t) / length;
        // The middle of three heights across the path: a line that grazes a kerb or a joint is not a step.
        const across = [-0.3, 0, 0.3].map((o) => {
          const all = layersAt(x - ((bz - az) / length) * o, z + ((bx - ax) / length) * o);
          if (!all.length) return null;
          const reach = (last ?? all[all.length - 1][0]) + 0.6;
          return (all.find((l) => l[0] <= reach) ?? all[all.length - 1])[0];
        }).filter((v) => v !== null).sort((p, q) => p - q);
        if (!across.length) { out.push([+x.toFixed(2), +z.toFixed(2), null]); last = null; continue; }
        const y = across[across.length >> 1];
        out.push([+x.toFixed(2), +z.toFixed(2), +y.toFixed(3)]);
        last = y;
      }
    }
    return { id: route.id, steps: out };
  });
  return { stats: { meshes, triangles }, surfaces: Object.values(found), walls: wallSteps, routes: routeSteps };
}
