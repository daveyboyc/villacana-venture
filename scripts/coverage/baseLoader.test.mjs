import assert from "node:assert/strict";
import { test } from "node:test";
import { BoxGeometry, Group, InstancedMesh, Mesh, MeshBasicMaterial, Texture, Vector3 } from "three";
import { createServer } from "vite";

test("region changes release owned resources and collision but keep authored and borrowed objects", async t => {
  const vite = await createServer({ server: { middlewareMode: true, watch: null, hmr: false }, optimizeDeps: { noDiscovery: true } });
  t.after(() => vite.close());
  const { baseLayer } = await vite.ssrLoadModule("/src/pilot/coverage/baseLoader.ts");
  const parent = new Group(), authored = new Mesh(), borrowed = new MeshBasicMaterial();
  parent.add(authored);
  const count = new Map();
  function track(o, key) {
    o.addEventListener("dispose", () => count.set(key, (count.get(key) ?? 0) + 1));
    return o;
  }
  track(borrowed, "borrowed");
  track(authored.geometry, "authored");
  const family = {
    id: "sample", fallback: authored, offsetY: -0.54, shared: [borrowed],
    build(stage, solids) {
      const shape = track(new BoxGeometry(), "shape");
      const map = track(new Texture(), "texture");
      const mat = track(new MeshBasicMaterial({ map }), "material");
      const mesh = track(new InstancedMesh(shape, mat, 2), "instances");
      mesh.position.set(1, 3, 2);
      stage.add(mesh, new Mesh(shape, [mat, borrowed]));
      solids.push([[0,0],[3,0],[3,3],[0,3]]);
    }
  };
  const retained = new Group();
  const broken = {
    id: "broken", fallback: retained, async build(stage, solids) {
      stage.add(new Mesh(track(new BoxGeometry(), "partial")));
      solids.push([[4,4],[6,4],[6,6],[4,6]]);
      throw Error("unavailable details");
    }
  };
  const warn = t.mock.method(console, "warn", () => {});
  const layer = baseLayer(parent, [broken, family], "");
  for (let trip = 1; trip <= 3; trip++) {
    await layer.mount();
    assert.equal(parent.children.length, 2);
    assert(!authored.visible && retained.visible);
    const root = parent.children[1];
    assert.deepEqual(root.children[0].getWorldPosition(new Vector3()).toArray(), [1,2.46,2]);
    assert(layer.blocked(1,2));
    assert(!layer.blocked(5,5));
    assert.equal(count.get("partial"), trip);
    layer.leave();
    assert(authored.visible);
    layer.leave();
    assert.deepEqual(parent.children, [authored]);
    assert(!layer.blocked(1,2));
    for (const key of ["shape","texture","instances","material"]) assert.equal(count.get(key),trip);
    assert(!count.has("borrowed") && !count.has("authored"));
  }
  assert.equal(warn.mock.calls.length, 3);
  for (const search of ["?inheritance=off","?disableFamily=sample"]) {
    await baseLayer(parent, [family], search).mount();
    assert.deepEqual(parent.children, [authored]);
  }
});
