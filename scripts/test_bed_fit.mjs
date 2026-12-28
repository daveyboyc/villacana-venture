import assert from "node:assert/strict";
import { Vector3 } from "three";
import { createServer } from "vite";

// node scripts/test_bed_fit.mjs — both marked south views hit the first
// mound at station 10.05 m. Test the opposite bank and the bend too.
const server = await createServer({
  configFile: false, optimizeDeps: { noDiscovery: true },
  server: { middlewareMode: true, hmr: false, watch: null },
});
try {
  const { bedMound, narrowBed } = await server.ssrLoadModule("/src/pilot/scene/bedFit.ts");
  const { SOUTH_LANE: lane, WALK_GARDEN: garden, WALK_FLOOR } = await server.ssrLoadModule("/src/pilot/scene/site.ts");
  function check(b, base, min, max) {
    const fit = narrowBed(b);
    const soil = bedMound(b, base, .26, fit).getAttribute("position");
    const offset = v => (v.x - b.x) * b.nx + (v.z - b.z) * b.nz;
    let low = Infinity, high = -Infinity;
    for (let i = 0; i < soil.count; i++) {
      const p = new Vector3().fromBufferAttribute(soil, i);
      assert.ok(offset(p) > min && offset(p) < max, "soil crossed the rim or frontage");
      if (b.s === 10.05) {
        const station = b.s - (p.x-b.x)*b.nz + (p.z-b.z)*b.nx;
        assert.ok(station >= 9.90, "soil crossed the transverse planter wall");
      }
      low = Math.min(low, p.y);
      high = Math.max(high, p.y);
    }
    assert.ok(low < base && high > base + .16, "soil must reach grade and the agave roots");
    for (const [matrix, reach] of [[fit.cover, .45], [fit.fan, 1.02]]) {
      for (const r of [-reach, reach]) {
        const p = new Vector3(b.x + r*b.nx, .3, b.z + r*b.nz).applyMatrix4(matrix);
        assert.ok(offset(p) > min && offset(p) < max && p.y === .3, "plant fit");
      }
    }
  }
  for (const [i, side, s] of [[0, -1, 10.05], [0, 1, 19.05], [1, -1, 27.374]]) {
    const [x,z] = lane.pts[i], [u,v] = lane.pts[i+1];
    const len = Math.hypot(u-x, v-z);
    const nx = -side * (v-z)/len, nz = side * (u-x)/len;
    const along = s - (i ? Math.hypot(x-lane.pts[0][0], z-lane.pts[0][1]) : 0);
    const across = (lane.hw + .15 + lane.front)/2;
    check({lane: lane.id, s, nx, nz, width: lane.front - lane.hw - .2,
      x: x+(u-x)*along/len + nx*across, z: z+(v-z)*along/len + nz*across},
      0, lane.hw + .12 - across, lane.front - across - (i ? .16 : 0));
  }
  check({lane: "garden", x: 0, z: 0, nx: 0, nz: 1, width: garden.hw - garden.path - .12},
    WALK_FLOOR, -.325, .325);
  // Cervantes posts and the north garden wall, in the lane frame.
  for (const [side, s, wall] of [[1, 41.95, 1.697], [1, 37.45, 1.89], [-1, 41.95, 1.89]]) {
    const b = { lane: "cervantes", x: 0, z: 0, s, nx: side * .512, nz: side * .859, width: .95 };
    const fit = narrowBed(b);
    for (const [matrix, reach] of [[fit.cover, .8], [fit.fan, 1.1]]) {
      for (const r of [-reach, reach]) {
        const p = new Vector3(r*b.nx, .3, r*b.nz).applyMatrix4(matrix);
        const offset = 1.4 + p.x*b.nx + p.z*b.nz;
        assert.ok(offset > .874 && offset < wall, "Cervantes plant crossed the kerb or garden wall");
      }
    }
    check(b, 0, .874 - 1.4, wall - 1.4);
  }
  assert.equal(narrowBed({width: .95}), undefined, "wide beds stay unchanged");
  console.log("PASS lane soil, kerb clearance, downpipe, garden and plant depth");
} finally {
  await server.close();
}
