import assert from "node:assert/strict";
import { test } from "node:test";
import { MeshBasicMaterial, Raycaster, Vector3 } from "three";
import { createServer } from "vite";

test("Juan Gris inherits every component and preserves off-route supports", async t => {
  const vite = await createServer({ server: { middlewareMode: true, watch: null, hmr: false }, optimizeDeps: { noDiscovery: true } });
  t.after(() => vite.close());
  const { buildInheritedJuanGris } = await vite.ssrLoadModule("/src/pilot/coverage/juanGris.ts");
  const { x3Walk } = await vite.ssrLoadModule("/src/pilot/areas/X3/plan.ts");
  const { pointInPoly } = await vite.ssrLoadModule("/src/pilot/util/geom.ts");
  const mat = new MeshBasicMaterial();
  const root = buildInheritedJuanGris({ painted: mat, timberDark: mat, ironBlack: mat, soil: mat, terracotta: mat }, mat);
  root.updateMatrixWorld(true);
  const [beams, wall, ...ground] = root.children;
  const ids = new Set();
  let posts = 0, caps = 0;
  for (const mesh of beams.children) {
    const { partId, sourceId, owner, footprint } = mesh.userData;
    assert.equal(sourceId, owner);
    assert(!ids.has(partId));
    ids.add(partId);
    assert.equal(mesh.visible, true);
    const bottom = mesh.position.clone();
    bottom.y -= mesh.geometry.parameters.height / 2;
    const ray = new Raycaster(bottom.clone().add(new Vector3(0,1,0)), new Vector3(0,-1,0));
    if (partId.includes(":post-")) {
      posts++;
      assert(pointInPoly(bottom.x, bottom.z, footprint));
      assert.equal(x3Walk(bottom.x, bottom.z), false);
      const hit = ray.intersectObjects(ground)[0];
      assert(hit && Math.abs(hit.point.y-bottom.y) < 0.003, partId);
    }
    // The east cap sits on X3's authored wall and is checked in the complete browser scene.
    if (partId.endsWith(":wall") && !sourceId.endsWith("-east")) {
      caps++;
      for (const fraction of [-0.48, -0.25, 0, 0.25, 0.48]) {
        const {width, height} = mesh.geometry.parameters;
        const p = mesh.localToWorld(new Vector3(fraction * width, -height / 2, 0));
        ray.ray.origin.copy(p).y += 1;
        const hit = ray.intersectObject(wall)[0];
        assert(hit && hit.point.y >= p.y - 0.001 && hit.point.y < p.y + 0.15, partId + " at " + fraction);
      }
    }
  }
  assert.equal(ids.size, 38);
  assert.equal(posts, 8);
  assert.equal(caps, 3);
});
