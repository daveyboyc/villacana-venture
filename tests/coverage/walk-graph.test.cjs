const { test } = require("node:test");
const assert = require("node:assert/strict");
const graph = require("../../scripts/coverage/walk-graph.cjs");

// Draw a build as text. "." is ground, " " is not, a digit is ground that many half metres up.
function build(rows, cross = []) {
  const w = rows[0].length, h = rows.length, cells = rows.join("");
  const walk = Uint8Array.from(cells, c => (c === " " ? 0 : 1));
  const right = walk.map((v, c) => (v && (c + 1) % w && walk[c + 1] ? 1 : 0));
  const down = walk.map((v, c) => (v && c + w < walk.length && walk[c + w] ? 1 : 0));
  return { x0: 0, z0: 0, w, h, walk, right, down, y: Float32Array.from(cells, c => (Number(c) || 0) / 2),
    cross: cross.map(([x, z, to, tx, tz]) => [z * w + x, to, tx, tz]) };
}
const survey = regions => ({ step: 1, regions });
const entry = { region: "a", point: [0, 0] };
const status = (a, r, x, z) => graph.statusAt(a, r, x, z);
const pair = (outward, home) => survey({
  a: build(["....."], outward ? [[4, 0, "b", 1, 0]] : []),
  b: build(["....."], home ? [[0, 0, "a", 3, 0]] : []),
});

test("a join that works both ways connects two builds", () => {
  const a = graph.analyse(pair(true, true), entry);
  assert.equal(status(a, "a", 0, 0), "connected");
  assert.equal(status(a, "b", 3, 0), "connected");
  assert.equal(graph.islands(a, { minArea: 0 }).list.length, 0);
});

test("a join with no way home is a trap, and one with no way in is exit-only", () => {
  assert.equal(status(graph.analyse(pair(true, false), entry), "b", 3, 0), "one-way-trap");
  assert.equal(status(graph.analyse(pair(false, true), entry), "b", 3, 0), "exit-only");
  assert.equal(status(graph.analyse(pair(false, false), entry), "b", 3, 0), "island");
});

test("ground beyond a join is not reached in the build being left", () => {
  // The visitor is handed over at x = 2, so x = 3 and 4 can never be stood on here.
  const a = graph.analyse(survey({ a: build(["....."], [[2, 0, "b", 1, 0]]), b: build(["....."], [[0, 0, "a", 1, 0]]) }), entry);
  assert.equal(status(a, "a", 2, 0), "join");
  assert.equal(status(a, "a", 4, 0), "exit-only"); // someone put there could still walk out over the join
  const [i] = graph.islands(a, { minArea: 0 }).list;
  assert.equal(i.kind, "past-a-join");
  assert.equal(i.reachedInAnotherBuild, 2); // b has connected ground at both spots
});

test("a join landing off the ground is reported, not counted as a way through", () => {
  const a = graph.analyse(survey({ a: build(["..."], [[2, 0, "b", 9, 9]]), b: build(["..."]) }), entry);
  assert.equal(a.bad.length, 1);
  assert.equal(status(a, "b", 1, 0), "island");
});

test("an island gives its size, its place and the gap to the nearest connected ground", () => {
  const a = graph.analyse(survey({ a: build(["...  ...", "...  ..."]) }), entry);
  const { list } = graph.islands(a, { minArea: 0 });
  assert.equal(list.length, 1);
  assert.equal(list[0].area, 6);
  assert.equal(list[0].kind, "isolated");
  assert.equal(list[0].nearestConnected.distance, 3);
  assert.deepEqual(list[0].bounds, [5, 0, 7, 1]);
});

test("a barrier thinner than the grid still separates two neighbouring spots", () => {
  const g = build(["......"]);
  g.right[2] = 0;
  assert.equal(status(graph.analyse(survey({ a: g }), entry), "a", 3, 0), "island");
});

test("following a line finds the stop, both ways, and does not credit a detour", () => {
  const broken = graph.analyse(survey({ a: build([".... ....", "         "]) }), entry);
  const out = graph.follow(broken, [[0, 0], [8, 0]], 0.5);
  assert.equal(out.outcome, "stops-short");
  assert.deepEqual(out.stop, [3, 0]);
  assert.equal(out.remaining, 5);
  assert.equal(graph.follow(broken, [[0, 0], [8, 0]], 0.5, true).outcome, "start-not-reached");
  const detour = graph.analyse(survey({ a: build([".... ....", ".        ".replace(/ /g, "."), "........."]) }), entry);
  assert.equal(graph.follow(detour, [[0, 0], [8, 0]], 0.5).outcome, "stops-short");
  assert.equal(graph.follow(detour, [[0, 0], [8, 0]], 1.5).outcome, "followed");
});

test("a line can be followed through a join and its return", () => {
  const a = graph.analyse(survey({
    a: build(["......    "], [[5, 0, "b", 5, 0]]), b: build(["   ......."], [[3, 0, "a", 3, 0]]) }), entry);
  for (const back of [false, true]) {
    const r = graph.follow(a, [[0, 0], [9, 0]], 0.5, back);
    assert.equal(r.outcome, "followed");
    assert.deepEqual([...r.builds].sort(), ["a", "b"]);
  }
});

test("a private gate holds while shut and leaks once opened", () => {
  const shut = survey({ a: build(["... ..."]) });
  const gate = { id: "gate", line: [[3, -1], [3, 1]], inside: [5, 0], insideRadius: 0.4 };
  assert.equal(graph.boundaries(graph.analyse(shut, entry), [gate])[0].outcome, "holds");
  const open = graph.inject.openGate(shut, { region: "a", from: [2, 0], to: [4, 0], half: 0.4 });
  const [found] = graph.boundaries(graph.analyse(open, entry), [gate]);
  assert.equal(found.outcome, "leak");
  assert.ok(found.reachedInside);
  assert.equal(shut.regions.a.walk[3], 0, "the original survey must not change");
});

test("a leaf with open ground on both sides leaks only if it can be stepped across", () => {
  const leaf = { id: "leaf", line: [[2.5, -1], [2.5, 1]] };
  const g = build(["......"]);
  assert.equal(graph.boundaries(graph.analyse(survey({ a: g }), entry), [leaf])[0].outcome, "leak");
  g.right[2] = 0;
  assert.equal(graph.boundaries(graph.analyse(survey({ a: g }), entry), [leaf])[0].outcome, "holds");
});

test("a drop no visitor could step down is separated on request", () => {
  const s = survey({ a: build(["...333"]) });
  assert.equal(status(graph.analyse(s, entry), "a", 5, 0), "connected");
  assert.equal(status(graph.analyse(s, entry, { ledges: false }), "a", 5, 0), "island");
});

test("planned routes cross joins and refuse unconnected ground", () => {
  const a = graph.analyse(pair(true, true), entry);
  const path = graph.route(a, entry, { region: "b", point: [4, 0] });
  assert.deepEqual(path[0], ["a", 0, 0]);
  assert.deepEqual(path.at(-1), ["b", 4, 0]);
  assert.equal(graph.route(graph.analyse(pair(false, false), entry), entry, { region: "b", point: [4, 0] }), null);
});

test("missing stretches of a street are merged, measured and placed", () => {
  const a = graph.analyse(survey({ a: build([".....", ".   .", ".....", ".    "].map(r => r + "          ")) }), entry);
  // Row 1 is cut in two. Row 0 stops at x = 4 and has nothing beyond.
  const [cut] = graph.gaps(a, [[0, 1], [4, 1]], 0.5);
  assert.equal(cut.position, "between");
  assert.ok(cut.length > 2.5 && cut.length <= 4, String(cut.length));
  const [stop] = graph.gaps(a, [[0, 0], [12, 0]], 0.5);
  assert.equal(stop.position, "end");
  assert.ok(Math.abs(stop.length - 7.5) <= 0.5, String(stop.length));
  assert.deepEqual(graph.gaps(a, [[0, 0], [4, 0]], 0.5), []);
});

test("a gap filled only by isolated ground is still a gap", () => {
  const a = graph.analyse(survey({ a: build(["..  ...  .."]) }), entry);
  const [g] = graph.gaps(a, [[0, 0], [10, 0]], 0.5);
  assert.equal(g.position, "end");
  assert.equal(g.isolated, true);
});

test("a drop the walk allows is listed once with its height, and a normal step is not", () => {
  const g = build(["...222"]);
  const [d, ...rest] = graph.drops(graph.analyse(survey({ a: g }), entry));
  assert.equal(d.height, 1);
  assert.equal(rest.length, 0);
  g.y = g.y.map(v => v * 0.17);
  assert.equal(graph.drops(graph.analyse(survey({ a: g }), entry)).length, 0);
});

test("ground reached only through a drawn wall is separated on request and the wall is named", () => {
  const g = build(["......"]);
  Object.assign(g, { wallRight: Uint8Array.from([0, 0, 1, 0, 0, 0]), wallDown: new Uint8Array(6), through: [[2, 0]], meshes: ["long wall"] });
  const s = survey({ a: g }), a = graph.analyse(s, entry);
  assert.equal(status(a, "a", 5, 0), "connected");
  assert.equal(status(graph.analyse(s, entry, { throughWalls: false }), "a", 5, 0), "island");
  assert.deepEqual(graph.throughWalls(a), [{ region: "a", at: [2, 0], steps: 1, objects: ["long wall"] }]);
});
