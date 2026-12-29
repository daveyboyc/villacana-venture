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

  // #769. Edge 70, between the jog and the pergola. Keep the return and
  // neighbouring patios out of this replacement, even with reversed winding.
  const start = [-134.17, 78.50], end = [-138.19, 80.85];
  const patio = frontOn(start, end);
  assert.equal(patio.id, "middle-pool-north-patio-doors");
  assert.equal(frontOn(end, start), patio);
  assert.equal(patio.groundOnly, true);
  assert.equal(frontOn(end, [-138.69, 79.99]), undefined);
  assert.equal(frontOn(start, [-130.15, 76.15]), undefined);
  const len = Math.hypot(4.02, 2.35);
  const tangent = new Vector3(-4.02, 0, 2.35).normalize();
  const normal = new Vector3(2.35, 0, 4.02).normalize();
  const bay = { p: start, d: [tangent.x, tangent.z], n: [normal.x, normal.z], len, H: 5.93 };
  const parts = new Proxy({}, { get: (target, key) => target[key] ??= new MeshBuilder() });
  const lights = [];
  photographedFront(parts, bay, patio, lights);
  assert.equal(lights.length, 2);
  assert.ok(Math.abs(lights[0].x - lights[1].x) > 2);
  const meshes = Object.fromEntries(Object.entries(parts).map(([key, m]) => [key, new Mesh(m.build(), material)]));
  const point = (offset, y, depth) => new Vector3(-136.18, y, 79.675)
    .addScaledVector(tangent, offset).addScaledVector(normal, depth);
  const inward = normal.clone().negate();
  for (const offset of [-0.69, -0.23, 0.23, 0.69]) {
    for (const y of [0.10, 0.65, 1.33, 2.05, 2.19]) {
      const ray = new Raycaster(point(offset, y, 0.5), inward);
      assert.equal(ray.intersectObject(meshes.stucco).length, 0, `plaster behind leaf ${offset} at ${y}`);
      const [wood] = ray.intersectObjects([meshes.timber, meshes.timberDark]);
      assert.ok(wood && wood.distance > 0.59 && wood.distance < 0.67);
    }
    const slats = new Raycaster(point(offset, 1.333, 0.5), inward).intersectObject(meshes.timber);
    assert.equal(slats.length, 1, "one sloped louvre face per leaf");
    assert.ok(slats[0].face.normal.y > 0);
  }
  for (const offset of [-0.96, 0.96])
    assert.equal(new Raycaster(point(offset, 1, 0.5), inward).intersectObject(meshes.stucco).length, 1);
  for (const offset of [-0.91, 0, 0.91]) {
    // Rear edge of middle-pool-north-front-patio projects 36 mm off the wall.
    const down = new Raycaster(point(offset, 0.3, 0.036), new Vector3(0, -1, 0));
    assert.ok(Math.abs(down.intersectObject(meshes.terra)[0].point.y - 0.069) < 1e-5);
    assert.ok(down.intersectObject(meshes.painted)[0].point.y > 0.022);
  }
} finally {
  await server.close();
}
