// Evaluate the shipped bundle, without Vite source hooks. A large merged batch's
// overall bounds are useless for spotting holes. Stamp individual triangle boxes
// and transformed instance envelopes instead. Overlap is never positive evidence.
const { chromium } = require("playwright");
const { paths, scan } = require("./protected/props.cjs");
const { writeFileSync } = require("node:fs");
const { gzipSync } = require("node:zlib");
const { fingerprint } = require("./base-inventory.cjs");

const grid = { x: -300, z: -150, width: 550, depth: 480 };
const cameras = { elena: "X3C", eva: "E2D", jorge: "J2D", coast: "P2" };

function measure({ region, grid }) {
  const { camera, world, region: actual, scene } = window.__pilot;
  if (actual !== region || world.group.parent !== scene)
    throw Error("Detached or wrong region");
  scene.updateMatrixWorld(true);
  const { x, z, width, depth } = grid;
  const cells = new Array(width * depth);
  const tags = [],
    counts = { members: 0, hidden: 0, triangles: 0, instances: 0 };
  const local = scene.matrix.clone(),
    matrix = scene.matrix.clone();
  const a = scene.position.clone(),
    b = a.clone(),
    c = a.clone();
  const round = (n) => Math.round(n * 1000) / 1000;
  function stamp(left, low, top, right, high, bottom) {
    if (!Number.isFinite(left + low + top + right + high + bottom))
      throw Error("Non-finite geometry");
    const end = Math.min(width - 1, Math.floor(right - x));
    const last = Math.min(depth - 1, Math.floor(bottom - z));
    for (let j = Math.max(0, Math.floor(top - z)); j <= last; j++) {
      for (let i = Math.max(0, Math.floor(left - x)); i <= end; i++) {
        const k = j * width + i;
        const cell = (cells[k] ??= [low, high]);
        cell[0] = Math.min(cell[0], low);
        cell[1] = Math.max(cell[1], high);
      }
    }
  }
  // Off-route groundY returns a fallback. Probe the actual strip beneath
  // each post, independently of the camera and the player's walking mask.
  function footing(o, centre, bottom) {
    const root = o.parent.parent;
    if (root.name !== "inherited-juan-gris") return null;
    const hits = [];
    for (const mesh of root.children.slice(2)) {
      if (!mesh.visible || !mesh.isMesh || !mesh.material.visible) continue;
      const g = mesh.geometry,
        pos = g.attributes.position;
      const point = (v, i) =>
        v
          .fromBufferAttribute(pos, g.index ? g.index.getX(i) : i)
          .applyMatrix4(mesh.matrixWorld);
      for (let i = 0; i + 2 < (g.index?.count ?? pos.count); i += 3) {
        point(a, i);
        point(b, i + 1);
        point(c, i + 2);
        const det = (b.z - c.z) * (a.x - c.x) + (c.x - b.x) * (a.z - c.z);
        if (Math.abs(det) < 1e-10) continue;
        const u =
          ((b.z - c.z) * (centre.x - c.x) + (c.x - b.x) * (centre.z - c.z)) /
          det;
        const v =
          ((c.z - a.z) * (centre.x - c.x) + (a.x - c.x) * (centre.z - c.z)) /
          det;
        if (Math.min(u, v, 1 - u - v) < -1e-6) continue;
        const y = u * a.y + v * b.y + (1 - u - v) * c.y;
        if (y <= bottom + 1) hits.push(y);
      }
    }
    return hits.length ? Math.max(...hits) - bottom : null;
  }
  world.group.traverse((o) => {
    const g = o.geometry;
    if (!g?.attributes.position?.count) return;
    const count = o.isInstancedMesh ? o.count : 1;
    counts.members += count;
    const pos = g.attributes.position,
      n = g.index?.count ?? pos.count;
    const { start, count: draw } = g.drawRange;
    let visible =
      o.layers.test(camera.layers) &&
      start === 0 &&
      draw >= n &&
      n >= 3 &&
      []
        .concat(o.material)
        .every((m) => m.visible && m.colorWrite && m.opacity > 0);
    let coverage;
    for (let p = o; p; p = p.parent) {
      visible &&= p.visible;
      coverage ??= p.userData.coverage;
    }
    if (!visible) counts.hidden += count;
    // Include hidden LODs too, to avoid calling streamed geometry absent.
    if (!g.boundingBox) g.computeBoundingBox();
    const box = g.boundingBox.clone();
    const data = o.userData;
    if (data.partIds && data.partIds.length !== count)
      throw Error("Broken instance labels " + o.name);
    for (let i = 0; i < count; i++) {
      if (o.isInstancedMesh) {
        o.getMatrixAt(i, local);
        matrix.multiplyMatrices(o.matrixWorld, local);
      } else matrix.copy(o.matrixWorld);
      box.copy(g.boundingBox).applyMatrix4(matrix);
      const bounds = [...box.min.toArray(), ...box.max.toArray()];
      const id = data.partIds?.[i] ?? data.partId;
      if (id) {
        const record = coverage?.find((r) => r.parts.some((p) => p.id === id));
        const centre = box.getCenter(a.clone());
        tags.push({
          id,
          region,
          visible,
          owner: data.owner ?? record?.owner,
          source: data.source ?? record?.source,
          sourceId: data.sourceId ?? record?.sourceId,
          bounds: bounds.map(round),
          footprint: data.footprint,
          supportGap: id.includes(":post-")
            ? footing(o, centre, bounds[1])
            : undefined,
          walkable: world.walkable(centre.x, centre.z),
          ground: world.groundY(centre.x, centre.z),
        });
      }
      if (o.isInstancedMesh || !o.isMesh) {
        counts.instances += Number(!!o.isInstancedMesh);
        stamp(...bounds);
        continue;
      }
      const vertex = (v, j) =>
        v
          .fromBufferAttribute(pos, g.index ? g.index.getX(j) : j)
          .applyMatrix4(matrix);
      for (let t = 0; t + 2 < n; t += 3) {
        vertex(a, t);
        vertex(b, t + 1);
        vertex(c, t + 2);
        counts.triangles++;
        stamp(
          Math.min(a.x, b.x, c.x),
          Math.min(a.y, b.y, c.y),
          Math.min(a.z, b.z, c.z),
          Math.max(a.x, b.x, c.x),
          Math.max(a.y, b.y, c.y),
          Math.max(a.z, b.z, c.z),
        );
      }
    }
  });
  return JSON.stringify({
    counts,
    tags,
    cells: cells.map((pair) => pair.map(round)),
  });
}

async function capture(root, out) {
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
    args: [
      "--no-sandbox",
      "--use-gl=angle",
      "--use-angle=swiftshader",
      "--enable-unsafe-swiftshader",
    ],
  });
  const report = { grid, inputDigest: fingerprint(), regions: {} };
  try {
    for (const [region, cam] of Object.entries(cameras)) {
      const page = await browser.newPage({
        viewport: { width: 960, height: 600 },
        deviceScaleFactor: 0.5,
      });
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("response", (r) => {
        if (r.status() >= 400) errors.push(r.url());
      });
      await page.goto(
        new URL(
          "afterlight?cam=" + cam + "&t=midday&q=performance&w=320&h=180",
          root,
        ).href,
        { waitUntil: "domcontentloaded" },
      );
      await page.waitForFunction(() => window.__pilot?.frames >= 3, null, {
        timeout: 300000,
      });
      if (await page.locator('script[src*="/@vite/client"]').count())
        throw Error("Use the production build");
      const row = JSON.parse(await page.evaluate(measure, { region, grid }));
      row.props = await page.evaluate(scan, paths[region]);
      if (errors.length) throw Error(errors.join("\n"));
      report.regions[region] = row;
      console.log(region, row.counts, row.tags.length, "labels");
      await page.close();
    }
    writeFileSync(out, gzipSync(JSON.stringify(report)));
  } finally {
    await browser.close();
  }
}
module.exports = { grid, cameras, capture };
if (require.main === module) capture(...process.argv.slice(2));
