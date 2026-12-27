import assert from "node:assert/strict";
import { createServer } from "vite";
import { DoubleSide, Mesh, MeshBasicMaterial, Raycaster, Vector3 } from "three";

// Run with node scripts/test_mp1_front.mjs. The balcony cut splits this front in two.
const server = await createServer({
  configFile: false, cacheDir: "node_modules/.vite-mp1-test", optimizeDeps: { noDiscovery: true },
  server: { middlewareMode: true, hmr: false, watch: null },
});
try {
  const { photographedFront } = await server.ssrLoadModule("/src/pilot/areas/MP1/fronts.ts");
  const { fronts, balconyCut, frontOn } = await server.ssrLoadModule("/src/pilot/areas/MP1/frontPlan.ts");
  const { MeshBuilder } = await server.ssrLoadModule("/src/pilot/util/mesh.ts");
  const front = fronts.find(f => f.id === "middle-pool-south-west-fronts");
  const builders = new Proxy({}, { get: (target, key) => target[key] ??= new MeshBuilder() });
  const lamps = [];
  const faces = [[front.from, balconyCut[0]], [balconyCut[0], front.to]].map(([p, q]) => {
    const dx = q[0] - p[0], dz = q[1] - p[1], len = Math.hypot(dx, dz);
    const face = { p, d: [dx / len, dz / len], n: [dz / len, -dx / len], len, H: 5.93 };
    assert.equal(frontOn(p, q), front);
    photographedFront(builders, face, front, lamps);
    return face;
  });

  const material = new MeshBasicMaterial({ side: DoubleSide });
  const wall = new Mesh(builders.stucco.build(), material);
  const glass = new Mesh(builders.glass.build(), material);
  const { p, d, n } = faces[0];
  // Probe both sides of the upper window and the solid wall beside it.
  for (const offset of [0.32, -0.32, 0.6, -0.6]) {
    const u = 6.95 + offset;
    const ray = new Raycaster(new Vector3(p[0] + u * d[0] + n[0], 4.85, p[1] + u * d[1] + n[1]), new Vector3(-n[0], 0, -n[1]));
    const inside = Math.abs(offset) < 0.47;
    assert.equal(ray.intersectObject(wall).length, inside ? 0 : 1, `plaster at u=${u}`);
    assert.equal(ray.intersectObject(glass).length, inside ? 1 : 0, `glazing at u=${u}`);
  }
  assert.equal(lamps.length, front.lamps.length, "one lantern per planned position");
} finally {
  await server.close();
}
