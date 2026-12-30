import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { collect, contacts, clashes } from "../../scripts/faults/objects.mjs";
import { approaches, collision } from "../../scripts/faults/collision.mjs";
import { connected, reachFaults } from "../../scripts/faults/reach.mjs";
import { compare } from "../../scripts/faults/report.mjs";

function box(name, x, y, z, w, h, d) {
  const mesh = new T.Mesh(new T.BoxGeometry(w, h, d));
  mesh.name = name;
  mesh.position.set(x, y, z);
  return mesh;
}

test("each foot rests on rendered triangles, even under a rotated parent", () => {
  const scene = new T.Group(),
    table = new T.Group(),
    faults = [];
  scene.add(box("ground", 0, -0.05, 0, 8, 0.1, 8), table);
  table.name = "test-table";
  table.position.x = 1;
  table.rotation.y = 0.73;
  table.add(box("top", 0, 0.8, 0, 1, 0.1, 1));
  for (const x of [-0.4, 0.4]) for (const z of [-0.4, 0.4]) table.add(box("leg", x, 0.375, z, 0.05, 0.75, 0.05));
  const check = () => {
    const data = collect(scene, T, assert.fail);
    assert.equal(
      contacts(data, T, (...args) => faults.push(args)),
      4,
    );
  };
  check();
  assert.equal(faults.length, 0);
  table.children[3].position.y += 0.08;
  check();
  assert.equal(faults.length, 1);
  assert.match(faults[0][2], /0.08 m/);
});

test("pair tree parts by source even when forest batches are reordered", () => {
  const scene = new T.Group(),
    faults = [];
  for (const stem of [true, false]) {
    const m = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), new T.MeshBasicMaterial(), 2);
    m.name = "plant:tree";
    m.material.name = stem ? "tree-bark" : "leaves";
    m.userData.sources = stem ? ["first", "second"] : ["second", "first"];
    m.userData.sources.forEach((id, i) =>
      m.setMatrixAt(
        i,
        new T.Matrix4().makeTranslation(id === "first" ? 2 : 6, stem ? 0.5 : id === "first" ? 1.5 : 1.9, 0),
      ),
    );
    scene.add(m);
  }
  collect(scene, T, (...args) => faults.push(args));
  assert.equal(faults.length, 1);
  assert.match(faults[0][1], /second/);
  assert.match(faults[0][2], /0.4 m/);
});

test("a generated sill can collide with an authored shutter", () => {
  const scene = new T.Group(),
    faults = [];
  scene.add(box("terra", 0, 1.4, 0, 0.8, 0.06, 0.24), box("NP3-shutters", 0.32, 1.5, 0.09, 0.3, 1, 0.05));
  clashes(collect(scene, T, assert.fail).objects, (...args) => faults.push(args));
  assert.equal(faults.length, 1);
  assert.match(faults[0][1], /NP3-shutters.*terra/);
});

test("probe all faces, catch a permeable end, then a stale unloaded footprint", async () => {
  const scene = new T.Group(),
    faults = [];
  scene.userData.baseFamily = "test";
  scene.add(box("garden-gate", 0, 0.5, 0, 2, 1, 0.1));
  const { objects } = collect(scene, T, assert.fail);
  const rays = approaches(objects[0].box);
  assert.equal(new Set(rays.map((r) => r.slice(2).join())).size, 4);
  let live = true;
  const world = {
    groundY: () => 0,
    walkable: (x, z) => Math.abs(z) > 0.06 || x > 0.6,
    base: {
      blocked: (x, z) => !live || !world.walkable(x, z),
      leave: () => {
        live = false;
      },
      mount: () => {
        live = true;
      },
    },
  };
  class Stationary {
    teleport(x, z) {
      this.x = x;
      this.z = z;
    }
    update() {
      this.speed = 0;
    }
  }
  await collision(world, Stationary, objects, (rule) => faults.push(rule));
  assert.deepEqual([...new Set(faults)], ["walk-through", "unload"]);
  assert.ok(live);
});

test("equal totals cannot hide lost cells, isolated ground or a one-way join", () => {
  const line = (...cells) => ({ bits: Uint8Array.from([0, ...cells, 0]), entry: 1, cross: [] });
  const before = connected({ elena: line(9, 11, 11, 3, 0) });
  const after = connected({ elena: line(1, 0, 9, 11, 3) });
  const faults = reachFaults(before, after);
  assert.equal(Object.keys(faults).length, 2);
  assert.match(Object.values(faults)[0], /^1 cells/);
  assert.match(Object.values(faults)[1], /^3 cells/);
  const a = line(9, 11, 3),
    b = line(9, 3);
  a.cross = [[2, "eva", 1]];
  connected({ elena: a, eva: b });
  assert.equal(a.seen[3], 0);
  assert.equal(b.seen[2], 1);
});

test("existing issues stay separate and an exception is limited to a named location", () => {
  const old = { "coast support chair@1": "old" };
  const next = { ...old, "coast support chair@2": "new", "coast support chair@3": "moved" };
  const exception = { id: "coast support chair@2", name: "display chair", reason: "suspended from the ceiling" };
  const { existing, current, allowed } = compare(old, next, [exception]);
  assert.deepEqual(existing, old);
  assert.deepEqual(Object.keys(allowed), [exception.id]);
  assert.deepEqual(Object.values(current), ["moved"]);
  assert.throws(() => compare(old, next, [{ ...exception, reason: " " }]));
  assert.throws(() => compare(old, next, [exception, exception]));
});
