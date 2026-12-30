import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { collect, contacts, clashes } from "../../scripts/faults/objects.mjs";
import { approaches, collision } from "../../scripts/faults/collision.mjs";
import { connected, reachFaults } from "../../scripts/faults/reach.mjs";
import { cell, occupiedCells } from "../../scripts/faults/grid.mjs";
import { compare, diagnostics } from "../../scripts/faults/report.mjs";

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

test("a post straddling a masonry edge still fails when raised clear", () => {
  const scene = new T.Group(),
    faults = [];
  const support = box("masonry", 0, 0.5, 0, 2, 1, 2);
  const post = box("fence-post", 1.01, 1.5, 0, 0.1, 1, 0.1);
  scene.add(box("ground", 0, -0.1, 0, 6, 0.2, 6), support, post);
  const check = () => contacts(collect(scene, T, assert.fail), T, (...args) => faults.push(args));
  check();
  assert.equal(faults.length, 0);
  const beam = box("beam", 1, 1.6, 0, 1, 0.1, 1);
  beam.userData.walkSolid = true;
  scene.add(beam);
  post.position.y += 0.12;
  check();
  assert.equal(faults.length, 1);
  assert.match(faults[0][2], /0.12 m over masonry/);
});

test("a curved indexed strip leaves the path clear but still intersects a misplaced sign", () => {
  const scene = new T.Group(),
    faults = [];
  const rail = new T.Mesh(new T.TorusGeometry(2, 0.1, 8, 32, Math.PI));
  rail.name = "paseo-rail";
  rail.rotation.x = Math.PI / 2;
  rail.position.y = 0.8;
  const sign = box("menu-sign", 0, 0.6, 1, 0.15, 1.2, 0.2);
  scene.add(rail, sign);
  const check = () => clashes(collect(scene, T, assert.fail).objects, (...args) => faults.push(args));
  check();
  assert.equal(faults.length, 0);
  sign.position.z = 2;
  check();
  assert.equal(faults.length, 1);
});

test("flag unclassified names for inspection and group only the log, never the exceptions", () => {
  const scene = new T.Group();
  scene.add(box("verify-wheelbarrow", 0, 1, 0, 0.6, 0.8, 1));
  const { uncovered } = collect(scene, T, assert.fail);
  assert.match(uncovered[0], /^verify-wheelbarrow@/);
  const faults = { "coast overlap sign@1 + shutter@2": "hit", "coast overlap sign@1 + shutter@3": "hit" };
  const log = diagnostics(faults);
  assert.equal(log.length, 1);
  assert.match(log[0], /^2 contacts/);
  assert.equal(Object.keys(faults).length, 2);
});

function corner() {
  const path = new T.Shape();
  path.moveTo(0, 0);
  for (const [x, z] of [
    [4, 0],
    [4, 0.4],
    [0.4, 0.4],
    [0.4, 4],
    [0, 4],
  ])
    path.lineTo(x, z);
  const mesh = new T.Mesh(new T.ExtrudeGeometry(path, { depth: 1, bevelEnabled: false }));
  mesh.rotation.x = Math.PI / 2;
  mesh.position.y = 1;
  mesh.name = "garden-wall";
  mesh.userData.walkSolid = true;
  return mesh;
}

test("a planter in a concave walkway is clear, then cuts into and fits inside the wall", () => {
  const scene = new T.Group();
  const planter = box("planter", 1.5, 0.5, 1.5, 0.3, 0.6, 0.3);
  scene.add(corner(), planter);
  const faults = [];
  const check = () => clashes(collect(scene, T, assert.fail).objects, (...args) => faults.push(args));
  check();
  assert.equal(faults.length, 0);
  planter.position.x = 0.42;
  check();
  assert.equal(faults.length, 1);
  planter.position.x = 0.2;
  check();
  assert.equal(faults.length, 2);
});

class Stationary {
  teleport(x, z) {
    this.x = x;
    this.z = z;
  }
  update() {
    this.speed = 0;
  }
}

test("the empty corner can be walked through, a hole in the inner wall fails", async () => {
  const scene = new T.Group(),
    faults = [];
  scene.add(corner());
  const { objects } = collect(scene, T, assert.fail);
  let leak = false;
  const world = {
    groundY: () => 0,
    walkable: (x, z) =>
      Math.min(x, z) < -0.001 ||
      Math.max(x, z) > 4.001 ||
      Math.min(x, z) > 0.401 ||
      (leak && x > 0.38 && z > 1 && z < 1.5),
    base: { blocked: () => false, leave() {}, mount() {} },
  };
  const check = () => collision(world, Stationary, objects, (rule) => faults.push(rule));
  await check();
  assert.deepEqual(faults, []);
  leak = true;
  await check();
  assert.deepEqual(faults, ["walk-through"]);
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
  const rays = approaches(objects[0].parts, () => 0);
  assert.equal(new Set(rays.map((r) => r.slice(2, 4).join())).size, 4);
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

test("one reason covers only the listed keys and no key can be claimed twice", () => {
  const faults = { a: "old", b: "first", c: "second", d: "different" };
  const group = { name: "display", reason: "hung on brackets", ids: ["a", "b", "c"] };
  const { current, allowed, existing } = compare({ a: "old" }, faults, [group]);
  assert.deepEqual(existing, { a: "old" });
  assert.deepEqual(current, { d: "different" });
  assert.deepEqual(Object.keys(allowed), ["b", "c"]);
  assert.equal(allowed.c.reason, group.reason);
  for (const invalid of [
    { id: "d" },
    { ids: [] },
    { ids: "b" },
    { ids: ["b", "b"] },
    { ids: [" "] },
    { ids: ["*"] },
    { name: " " },
    { reason: "" },
  ])
    assert.throws(() => compare({}, faults, [{ ...group, ...invalid }]));
  assert.throws(() => compare({}, faults, [group, { name: "other", id: "c", reason: "bolted" }]));
});

function faultsIn(scene) {
  const faults = [];
  const fail = (...args) => faults.push(args);
  const data = collect(scene, T, fail);
  contacts(data, T, fail);
  clashes(data.objects, fail);
  return faults;
}

test("a front is supported through its own shell and joints across different finishes", () => {
  const scene = new T.Group();
  const shell = box("villa", 0, 2, 0, 4, 4, 1);
  shell.userData.walkSolid = true;
  const slab = box("front:villa:white", 0, 2, 1, 3, 0.2, 1.2);
  slab.userData.walkSolid = true;
  const column = box("front:villa:white", 1, 2.6, 1, 0.2, 1, 0.2);
  const trim = box("front:villa:trim", 1, 3.1, 1, 0.5, 0.1, 0.5);
  const lamp = box("front:villa:lamp", 1, 3.2, 1.3, 0.2, 0.3, 0.2);
  scene.add(shell, slab, column, trim, lamp, box("ground", 0, -0.05, 0, 10, 0.1, 10));
  assert.deepEqual(faultsIn(scene), []);
  lamp.position.z += 0.3;
  assert.deepEqual(
    faultsIn(scene).map(([rule]) => rule),
    ["support"],
  );
  lamp.position.z -= 0.3;
  slab.position.z += 3;
  const faults = faultsIn(scene);
  assert.equal(faults.length, 4);
  assert.ok(faults.every(([rule]) => rule === "support"));
});

test("a porch beam cannot support a hanging column, but a plinth in the same batch can", () => {
  const scene = new T.Group();
  scene.add(box("ground", 0, -0.05, 0, 10, 0.1, 10));
  const porch = new T.Mesh();
  porch.name = "front:porch:white";
  porch.userData.walkSolid = true;
  scene.add(porch);
  function check(gap, plinth = false) {
    const pieces = [
      new T.BoxGeometry(3, 0.2, 0.5).translate(0, 2.1, 0),
      new T.BoxGeometry(0.2, 2, 0.2).translate(-1, 1, 0),
      new T.BoxGeometry(0.2, 2 - gap, 0.2).translate(1, 1 + gap / 2, 0),
    ];
    if (plinth) pieces.push(new T.BoxGeometry(0.4, gap, 0.4).translate(1, gap / 2, 0));
    porch.geometry = mergeGeometries(pieces);
    return faultsIn(scene);
  }
  assert.deepEqual(check(0), []);
  for (const gap of [0.1, 0.4, 1]) {
    const faults = check(gap);
    assert.equal(faults.length, 1);
    assert.equal(faults[0][2], gap + " m over ground");
    assert.deepEqual(check(gap, true), []);
  }
});

test("disconnected lamps and brackets cannot borrow support from a sibling in the same batch", () => {
  const scene = new T.Group();
  scene.add(box("villa", 0, 1.5, 0, 2, 3, 0.5));
  const batch = (finish, z, depth) => {
    const geometry = mergeGeometries([-0.5, 2].map((x) => new T.BoxGeometry(0.1, 0.2, depth).translate(x, 2, z)));
    const mesh = new T.Mesh(geometry);
    mesh.name = "front:villa:" + finish;
    return mesh;
  };
  scene.add(batch("iron", 0.35, 0.2), batch("lamp", 0.5, 0.2));
  const faults = faultsIn(scene);
  assert.equal(faults.length, 1);
  assert.match(faults[0][1], /^front:villa:lamp@2,/);
});

test("neighbouring fronts and independent objects against glazing and shutters still clash", () => {
  const scene = new T.Group();
  const front = new T.Group();
  front.name = "front:porch";
  scene.add(front, box("ground", 0, -0.05, 0, 10, 0.1, 10));
  front.add(box("front:porch:white", 0, 1, 0, 3, 2, 0.2), box("front:other:white", 1, 1, 0.1, 1, 2, 0.2));
  front.add(box("shutter", 0, 1, 1, 1, 1, 0.1), box("front:porch:glass", 0, 1, 2, 1, 1, 0.1));
  front.add(box("sign", 0, 0.6, 1, 0.2, 1.2, 0.2), box("cabinet", 0, 0.6, 2, 0.2, 1.2, 0.2));
  const faults = faultsIn(scene);
  assert.equal(faults.length, 3);
  assert.ok(faults.every(([rule]) => rule === "overlap"));
});

test("only a balcony mounted on the registry wall gets the internal joint", () => {
  const scene = new T.Group();
  const house = box("villa", 0, 2, 0, 5, 4, 1);
  house.userData.walkSolid = true;
  const batch = new T.InstancedMesh(new T.BoxGeometry(1, 0.2, 0.5), new T.MeshBasicMaterial(), 2);
  batch.name = "facade-kit:wood-balcony";
  batch.setMatrixAt(0, new T.Matrix4().makeTranslation(-1, 2, 0.52));
  batch.setMatrixAt(1, new T.Matrix4().makeTranslation(1, 2, 0.42));
  scene.add(house, batch);
  const faults = [];
  const { objects } = collect(scene, T, assert.fail, [{ id: "villa" }]);
  clashes(objects, (...args) => faults.push(args));
  assert.equal(faults.length, 1);
  assert.match(faults[0][1], /wood-balcony@1,/);
});

test("arm spindles are above the feet, but uneven chair legs still need support", () => {
  const scene = new T.Group(),
    chair = new T.Group();
  chair.name = "garden-chair";
  scene.add(chair, box("ground", 0, -0.05, 0, 10, 0.1, 10));
  for (const x of [-0.4, 0.4]) {
    for (const z of [-0.3, 0.3]) chair.add(box("", x, 0.3, z, 0.04, 0.6, 0.04));
    for (const z of [-0.1, 0.1]) chair.add(box("", x, 0.45, z, 0.03, 0.36, 0.03));
  }
  assert.deepEqual(faultsIn(scene), []);
  chair.children[0].position.y += 0.1;
  assert.equal(faultsIn(scene).length, 1);
  chair.position.y += 0.12;
  assert.equal(faultsIn(scene).length, 4);
});

test("a shortened anonymous leg still matches the other legs above the bottom third", () => {
  const scene = new T.Group(),
    chair = new T.Group();
  chair.name = "chair";
  scene.add(chair, box("ground", 0, -0.05, 0, 10, 0.1, 10));
  for (const x of [-0.3, 0.3])
    for (const z of [-0.3, 0.3]) {
      const gap = x > 0 && z > 0 ? 0.25 : 0;
      chair.add(box("", x, (0.45 + gap) / 2, z, 0.04, 0.45 - gap, 0.04));
    }
  const faults = faultsIn(scene);
  assert.equal(faults.length, 1);
  assert.equal(faults[0][2], "0.25 m over ground");
});

test("stems start inside the pot and a floating pot still fails", () => {
  const scene = new T.Group(),
    pot = new T.Group();
  pot.name = "terrace-pot-blue";
  scene.add(pot, box("ground", 0, -0.05, 0, 10, 0.1, 10));
  pot.add(new T.Mesh(new T.CylinderGeometry(0.3, 0.2, 0.4, 16, 1, true).translate(0, 0.2, 0)));
  for (const x of [-0.1, 0.1]) pot.add(box("", x, 0.6, 0, 0.02, 0.7, 0.02));
  assert.deepEqual(faultsIn(scene), []);
  pot.position.y += 0.12;
  assert.equal(faultsIn(scene).length, 1);
  assert.match(faultsIn(scene)[0][2], /0.12 m/);
});

test("a pot only carries stems starting inside it at or below its rim", () => {
  const scene = new T.Group(),
    pot = new T.Group();
  pot.name = "porch-planter";
  scene.add(pot, box("ground", 0, -0.05, 0, 10, 0.1, 10));
  const stem = box("", 0, 0.7, 0, 0.02, 0.6, 0.02);
  pot.add(new T.Mesh(new T.CylinderGeometry(0.3, 0.2, 0.4, 24, 1, true).translate(0, 0.2, 0)), stem);
  assert.deepEqual(faultsIn(scene), []);
  stem.position.y += 0.6;
  assert.equal(faultsIn(scene)[0][2], "1 m over ground");
  stem.position.set(1, 0.5, 0);
  assert.equal(faultsIn(scene)[0][2], "0.2 m over ground");
  // Inside the bounding box, outside the circular wall.
  stem.position.set(0.24, 0.5, 0.24);
  assert.equal(faultsIn(scene)[0][2], "0.2 m over ground");
  // The pot narrows below the rim. The same stem fits higher up.
  stem.position.set(0.27, 0.5, 0);
  assert.equal(faultsIn(scene)[0][2], "0.2 m over ground");
  stem.position.y = 0.68;
  assert.deepEqual(faultsIn(scene), []);
});

test("only newly occupied ground is explained, never an isolated pocket or lane wall", () => {
  const scene = new T.Group();
  scene.add(box("bench", 0, 0.4, 0, 0.3, 0.8, 0.3), box("sign", 0.4, 3, 0, 0.3, 0.5, 0.3));
  const wall = box("passage-return", 0.8, 1, 0, 0.3, 2, 0.3);
  wall.userData.walkSolid = true;
  scene.add(wall);
  const occupied = occupiedCells(collect(scene, T, assert.fail).objects, () => 0);
  assert.deepEqual(occupied, [cell(0, 0)]);
  const rail = new T.Mesh(new T.TorusGeometry(2, 0.1, 8, 32, Math.PI));
  rail.name = "display-stand";
  rail.rotation.x = Math.PI / 2;
  rail.position.y = 0.8;
  const curved = occupiedCells(collect(new T.Group().add(rail), T, assert.fail).objects, () => 0);
  assert.ok(curved.includes(cell(0, 2)));
  assert.ok(!curved.includes(cell(0, 1)));
  const before = { bits: Uint8Array.of(1, 1, 1), seen: [1, 1, 1] };
  const after = { bits: Uint8Array.of(0, 0, 1), seen: [0, 0, 0], occupied: [0, 2] };
  const changes = () => Object.values(reachFaults({ elena: before }, { elena: after }));
  assert.deepEqual(changes(), ["1 cells (0.16 m²)", "1 cells (0.16 m²)"]);
  before.occupied = [0];
  assert.deepEqual(changes(), ["2 cells (0.32 m²)", "1 cells (0.16 m²)"]);
});
