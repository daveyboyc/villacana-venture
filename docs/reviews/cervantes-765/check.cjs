// Run with a local Vite server. Exercise the actual generators without GPU batching.
// Default tests the intended repair. --baseline verifies the known defects on 29c99b4b.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");

async function inspect() {
  const { buildArchitecture } = await import("/src/pilot/scene/architecture.ts");
  const { buildW1 } = await import("/src/pilot/areas/W1/index.ts");
  const { point, station, level, lane } = await import("/src/pilot/areas/W1/plan.ts");
  const { Raycaster, Vector3 } = await import("/node_modules/three/build/three.module.js");
  // Empty material table falls back to Three's default mesh material.
  const { group, beds } = buildArchitecture({});
  const w1 = buildW1({});
  group.updateMatrixWorld(true);
  w1.updateMatrixWorld(true);
  const meshes = [group, w1];
  const cast = (origin, dir, end) => new Raycaster(new Vector3(...origin),
    new Vector3(...dir).normalize(), 0, end).intersectObjects(meshes, true);
  const top = (s, o) => {
    const [x, z] = point(s, o);
    return cast([x, 1.5, z], [0, -1, 0], 1.1)[0];
  };
  // Sample the casting itself and check for any structure above its inset.
  const covers = [[28.24,.308,.51], [28.60,.308,.51], [29.14,.19,.36]].map(([s,l,w]) =>
    [-.45,0,.45].every(u => [-.45,0,.45].every(v => {
      const a = s + u*l, hit = top(a, .36 + v*w);
      return hit && /^W1-iron(Black|Green)$/.test(hit.object.name)
        && Math.abs(hit.point.y - level(a)) < .011;
    })));
  // One continuous painted cross-section between kerb and plinth.
  // Search the first bay, allowing the end station to remain provisional.
  let end = null;
  for (let i = 0; i < 93; i++) {
    const s = 29.30 + .025*i;
    if ([.81,.91,1.01,1.11,1.21,1.31,1.41,1.51,1.61].every(o => {
      const h = top(s,o);
      return h?.object.name === "painted" && h.point.y > .65;
    })) { end = s; break; }
  }
  // Count actual referenced vertices only. Checkpoints leave unused positions.
  const parts = {};
  for (const mesh of group.children) {
    if (!["timber","glass","ironG","terra","painted","ironB","doormats"].includes(mesh.name)) continue;
    const { index, attributes: { position } } = mesh.geometry;
    for (let i=0; i < (index ?? position).count; i++) {
      const j = index ? index.getX(i) : i;
      const [s,o] = station(position.getX(j),position.getZ(j));
      const y = position.getY(j);
      if (Math.abs(s-30.347) > .96 || o < 1.49 || o > 1.96 || y > 3.3) continue;
      const part = parts[mesh.name] ??= { min: y, max: y };
      part.min = Math.min(part.min, y);
      part.max = Math.max(part.max, y);
    }
  }
  const tallGrille = ["glass","ironG"].every(k => parts[k]?.max - parts[k]?.min > 1.4);
  const sill = parts.terra?.min > .65 && parts.terra.max < 1.5;
  const [x,z] = point(30.347,1.13);
  const plinth = cast([x,.91,z], [lane.cx,0,lane.cz], .82)[0];
  const { MIGUEL: f } = await import("/src/pilot/scene/site.ts");
  const doors = [-1,1].map(side => {
    const origin = [f.ox + 2.6*f.ax,1.96,f.oz + 2.6*f.az];
    const hit = cast(origin, [side*f.cx,0,side*f.cz], 1.5)[0];
    return /^timber/.test(hit?.object.name);
  });
  const window = tallGrille && sill && top(30.347,1.78)?.object.name === "terra"
    && plinth?.object.name === "painted"
    && !parts.timber && !parts.doormats;
  const localBeds = beds.filter(b => b.lane === "cervantes" && b.nx > 0
    && Math.abs(station(b.x,b.z)[0]-30.347)<1.35).map(b=>+b.s.toFixed(4));
  return { window, end, doors, covers, localBeds, parts };
}
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
    args: ["--no-sandbox"]
  });
  try {
    const page = await browser.newPage();
    await page.goto((process.env.PILOT_BASE || "http://127.0.0.1:4765") + "/photos-ref/manifest.json");
    const r = await page.evaluate(inspect);
    console.log(JSON.stringify(r,null,2));
    const baseline = process.argv.includes("--baseline");
    assert.deepEqual(r.doors, [true,true], "Retain both interior timber pairs");
    assert.deepEqual(r.covers, [true,true,true], "Cervantes service covers");
    if (baseline) assert.ok(r.parts.timber && r.parts.doormats, "Expected generated door");
    assert.deepEqual([!!r.window,r.end !== null], [!baseline,!baseline], "Barred window and planter return");
  } finally { await browser.close(); }
})().catch(e=>{ console.error(e); process.exitCode=1; });
