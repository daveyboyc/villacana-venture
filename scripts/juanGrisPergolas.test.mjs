// node --test scripts/juanGrisPergolas.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as THREE from "three";
import { createServer } from "vite";

const path = "data/juan_gris_pergolas.json";
const source = JSON.parse(readFileSync(path, "utf8"));
const ground = (x, z) => x * 0.02 + z * 0.01;
const materials = { plaster: new THREE.MeshBasicMaterial(), timber: new THREE.MeshBasicMaterial() };

async function load(t, fixture) {
  // Inject the same source edit at import time into both renderers without touching the checkout.
  const server = await createServer({
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
    plugins: fixture ? [{
      name: "pergola-fixture",
      enforce: "pre",
      load(id) { if (id.endsWith("/" + path)) return JSON.stringify(fixture); },
    }] : [],
  });
  t.after(() => server.close());
  // Only Base loads image maps. Keep its actual plaster material and texture settings.
  t.mock.method(THREE.TextureLoader.prototype, "load", () => new THREE.Texture());
  const base = await server.ssrLoadModule("/src/juan-gris-pergolas.ts");
  const shared = await server.ssrLoadModule("/src/shared/juanGrisPergolas.ts");
  const scene = new THREE.Scene();
  base.addJuanGrisPergolas(scene, ground);
  assert.equal(scene.children.length, 1);
  return { base, shared, original: scene.children[0], inherited: shared.buildJuanGrisPergolas(ground, materials) };
}

function parts(group) {
  return group.children.map(m => [m.userData.partId, m.geometry.parameters, m.position.toArray(), m.rotation.toArray()]);
}

test("all four Base groups keep their structure, provenance and supported posts", async t => {
  const { original, inherited, base, shared } = await load(t);
  assert.deepEqual(parts(inherited), parts(original));
  assert.equal(original.name, "juan-gris-pergolas");
  assert.equal(original.userData.noDrape, true);
  const ids = new Set();
  const posts = [];
  for (const [i, mesh] of inherited.children.entries()) {
    const { sourceId, partId, confidence, evidence, trust } = mesh.userData;
    const spec = source.pergolas.find(p => p.id === sourceId);
    assert.equal(mesh.name, spec.id);
    assert.equal(mesh.userData.source, path);
    assert.deepEqual(evidence, spec.evidence);
    assert.equal(confidence, "estimated");
    assert.equal(trust, source.trust);
    assert.ok(mesh.castShadow && mesh.receiveShadow);
    assert.ok(!ids.has(partId), partId);
    ids.add(partId);
    const plaster = /:(wall|post-\d+)$/.test(partId);
    assert.equal(mesh.material, plaster ? materials.plaster : materials.timber);
    assert.equal(original.children[i].material.color.getHex(), plaster ? 0xfffdf5 : 0x352b29);
    if (partId.includes(":post-")) posts.push(mesh);
  }
  for (const spec of source.pergolas) {
    for (const key of ["wall", "bearer", "post-0", "post-1", ...Array.from({ length: spec.beams }, (_, i) => "rafter-" + i)]) {
      assert.ok(ids.has(spec.id + ":" + key));
    }
  }
  assert.equal(ids.size, 38);
  const rings = base.juanGrisPergolaPostRings();
  assert.deepEqual(rings, shared.juanGrisPergolaPostRings());
  assert.equal(posts.length, 8);
  assert.equal(rings.length, posts.length);
  for (const [i, post] of posts.entries()) {
    // Base's collision ring order within a pair is the reverse of its mesh order.
    const [[x0, z0], , [x1, z1]] = rings[i ^ 1];
    const { x, y, z } = post.position;
    const { width, depth, height } = post.geometry.parameters;
    assert.ok(Math.abs(x - (x0 + x1) / 2) < 1e-9 && Math.abs(z - (z0 + z1) / 2) < 1e-9);
    assert.ok(Math.abs(width - (x1 - x0)) < 1e-9 && Math.abs(depth - (z1 - z0)) < 1e-9);
    assert.ok(Math.abs(y - height / 2 - ground(x, z)) < 1e-9);
  }
});

test("one source change reaches Base, the inherited group and both post ring readers exactly once", async t => {
  const edit = structuredClone(source);
  edit.postWidth += 0.04;
  edit.pergolas[0].beams++;
  const { original, inherited, base, shared } = await load(t, edit);
  assert.deepEqual(parts(inherited), parts(original));
  const newId = edit.pergolas[0].id + ":rafter-" + source.pergolas[0].beams;
  assert.equal(original.children.filter(m => m.userData.partId === newId).length, 1);
  assert.equal(original.children.length, 39);
  assert.equal(original.children[2].geometry.parameters.width, edit.postWidth);
  assert.deepEqual(base.juanGrisPergolaPostRings(), shared.juanGrisPergolaPostRings(edit));
  assert.notDeepEqual(base.juanGrisPergolaPostRings(), shared.juanGrisPergolaPostRings(source));
  const duplicate = { ...edit, pergolas: [...edit.pergolas, edit.pergolas[0]] };
  assert.throws(() => shared.buildJuanGrisPergolas(ground, materials, duplicate), /duplicate/);
  assert.throws(() => shared.juanGrisPergolaPostRings(duplicate), /duplicate/);
});
