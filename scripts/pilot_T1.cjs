// Run from the repo root after npm ci. No renderer or dev server required.
const assert = require("node:assert/strict");

(async () => {
  const { createServer } = await import("vite");
  const server = await createServer({ server: { middlewareMode: true, hmr: false },
    optimizeDeps: { noDiscovery: true }, logLevel: "error" });
  try {
    const { limits, packSurfaces } = await server.ssrLoadModule("/src/pilot/scene/surfaceTable.ts");
    const { b0, groundUniforms } = await server.ssrLoadModule("/src/pilot/scene/b0Ground.ts");
    const { ShaftPass } = await server.ssrLoadModule("/src/pilot/render/post/shafts.ts");
    const { lanes, rectangles, mats } = b0;
    const actual = groundUniforms([b0]);
    const count = u => u.value.filter(v => v.x > 0).length;
    assert.deepEqual([count(actual.uLaneB), count(actual.uRectC),
      actual.uMatA.value.filter(v => v.z > 0).length], [15, 7, 3]);
    assert.deepEqual(groundUniforms([{ ...b0, lanes: [...lanes].reverse() }]), actual);
    assert.deepEqual(actual.uElenaGrid.value.toArray(), lanes.find(l => l.id === "elena-north").pts.flat());
    assert.deepEqual(actual.uCervantesRise.value.toArray(),
      lanes.find(l => l.id === "cervantes").pts.slice(2, 4).flat());
    assert(Math.abs(actual.uMatAcross.value.x - 0.6) < 1e-12);
    const extra = n => ({
      id: "test",
      lanes: [{ ...lanes[0], id: "cervantes", pts: Array.from({ length: n + 1 }, (_, i) => [3*i, 4*i]) }],
      rectangles: [rectangles[0]], mats: [mats[0]],
    });
    const full = extra(limits.segments - 15);
    const u = groundUniforms([b0, full]);
    assert.deepEqual(u.uLaneA.value.at(-1).toArray(), [24, 32, 27, 36]);
    assert.equal(u.uLaneB.value.at(-1).z, 40);
    assert.deepEqual(u.uRectB.value.at(-1), actual.uRectB.value[0]);
    assert.deepEqual(u.uMatA.value.at(-1), actual.uMatA.value[0]);
    assert.deepEqual(groundUniforms([full, b0]).uCervantesRise, actual.uCervantesRise);
    assert.throws(() => groundUniforms([b0, extra(10)]), /lane segments: 25 entries exceed capacity 24/);
    assert.throws(() => groundUniforms([b0, { ...full, rectangles: rectangles.slice(0, 2) }]),
      /rectangles: 9 entries exceed capacity 8/);
    assert.throws(() => groundUniforms([b0, { ...full, mats: mats.slice(0, 2) }]),
      /mats: 5 entries exceed capacity 4/);
    assert.throws(() => new ShaftPass(1, 1, 1, Array(5)), /shaft air boxes: 5 entries exceed capacity 4/);
    assert.throws(() => packSurfaces([b0, b0]), /duplicate section/);
    assert.throws(() => packSurfaces([{ ...b0, lanes: [...lanes, lanes[0]] }]), /duplicate B0 lane/);
    assert.throws(() => groundUniforms([full]), /Missing paving axis B0/);
    console.log("T1 PASS: B0 15/7/3, adjacent section 24/8/4, reordered lanes, IDs, arc length and overflow");
  } finally {
    await server.close();
  }
})();
