// The outline's geometry, its validation, the inside/outside report and the import. No browser or network.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { areaOf, inside, locate, problem, readBoundary, selfCrossings, simplify } from "../src/walkable-boundary/shape.ts";
import { FILE, format, fromNote, report, sources } from "./walkable_boundary.mjs";

const square = [[0, 0], [10, 0], [10, 10], [0, 10]];
const id = "2026-12-29T14-00-00Z_walkable-boundary_ab12";
const outline = (points, more = {}) => ({ version: 1, revision: 1, id, author: "David", date: "2026-12-29T14:00:00.000Z", points, ...more });

assert.ok(inside(square, [5, 5]) && !inside(square, [11, 5]) && !inside(square, [-1, 0]));
assert.equal(areaOf(square), 100);
assert.equal(problem(square), null);
assert.match(problem([[0, 0], [10, 10], [10, 0], [0, 10]]), /crosses/);
assert.match(problem([[0, 0], [10, 0], [5, 0], [5, 8]]), /crosses/, "a side folded back over its neighbour");
assert.match(problem([[0, 0], [1, 0]]), /three/);
assert.equal(selfCrossings([[0, 0], [10, 0], [10, 5], [5, -5]], false).length, 1, "an open line is checked too");
assert.equal(selfCrossings([[0, 0], [10, 0], [10, 10]], false).length, 0);
assert.equal(simplify([[0, 0], [1, 0.01], [2, 0], [2, 5]], 0.1).length, 3);

// A lane straight through, one that only touches a corner, a U that leaves and returns, a gate, and footprints.
const at = (points, closed) => locate(square, { points, closed });
assert.deepEqual(at([[-5, 5], [15, 5]]), { placement: "across", crossings: [[0, 5], [10, 5]], lineM: 0, lengthM: 20, insideM: 10 });
assert.equal(at([[-5, 5], [5, -5]]).placement, "outside", "touching the corner is not crossing");
assert.equal(at([[2, 2], [8, 2], [8, 8]]).placement, "inside");
assert.equal(at([[5, 5], [5, 10], [5, 15]]).crossings.length, 1, "a vertex exactly on the line crosses once");
assert.equal(at([[5, 9.5]]).lineM, 0.5);
assert.equal(at([[-5, -5], [15, -5], [15, 15], [-5, 15]], true).placement, "across", "a footprint around everything");
assert.equal(at([[4, 4], [6, 4], [6, 6]], true).placement, "inside");

// Uploads are public. Anything odd is refused whole.
assert.ok(readBoundary(outline(square)));
for (const bad of [null, {}, outline([[0, 0], [1, 1]]), outline([[0, 0], [NaN, 0], [5, 5]]), outline([[0, 0], [9999, 0], [5, 5]]),
  outline(square, { author: "<b>x</b>" }), outline(square, { author: "" }), outline(square, { date: "today" }), outline(square, { revision: 0 }),
  outline(square, { version: 2 }), outline(square, { id: "../x" }), outline(Array(401).fill([0, 0]))]) assert.equal(readBoundary(bad), null);
assert.deepEqual(Object.keys(readBoundary({ ...outline(square), extra: 1 })).sort(), ["author", "date", "id", "points", "revision", "version"]);

const committed = JSON.parse(readFileSync(new URL("../" + FILE, import.meta.url), "utf8"));
assert.ok(readBoundary(committed) || (committed.revision === 0 && !committed.points.length), FILE + " holds a valid outline or none");
const empty = { ...committed, revision: 0, id: null, author: null, date: null, points: [] };
const imported = fromNote(id, { id, boundary: outline(square) }, empty);
assert.deepEqual(readBoundary(JSON.parse(format(imported))).points, square);
assert.equal(imported.about, committed.about);
assert.throws(() => fromNote(id, { id: "other", boundary: outline(square) }, empty), /valid/);
assert.throws(() => fromNote("../../x", {}, empty), /Play Note ID/);
assert.throws(() => fromNote(id, { id, boundary: outline(square) }, { ...outline(square, { id: id.replace("ab12", "cd34"), date: "2026-12-30T00:00:00Z" }) }), /newer/);

// The real map, with a made-up box round the north pool. Every audited row must come back exactly once.
const known = sources();
const walk = JSON.parse(readFileSync(new URL("../docs/coverage/walk/report.json", import.meta.url), "utf8"));
const result = report(outline([[-195, 0], [-150, 0], [-150, 45], [-195, 45]]), known);
const row = (key) => { const r = result.rows.find((r) => r.id === key); assert.ok(r, key); return r; };
assert.equal(new Set(result.rows.map((r) => r.id)).size, result.rows.length);
for (const r of [...walk.edges, ...walk.destinations]) row(r.id);
assert.equal(row("walk:pool-surround:north").placement, "inside");
assert.equal(row("walk:pool-surround:south").placement, "outside");
assert.equal(row("walk:garden-gate:-167.01,6").placement, "inside");
assert.equal(row("walk:garden-gate:-123.01,79").placement, "outside");
assert.equal(row("walk:eva-gate").kind, "join");
assert.equal(row("walk:dali-gate").kind, "gate");
assert.equal(row("walk:path-tunnel:tun-001").placement, "unplaced");
assert.equal(row("level:north-pool-west-stair").placement, "inside");
const cut = result.rows.filter((r) => r.kind === "route" && r.placement === "across");
assert.ok(cut.length && cut.every((r) => r.crossings.length && r.insideM > 0 && r.insideM < r.lengthM), "lanes leaving the box name where");

// An outline over an area with no lanes leaves every lane outside: the negative control.
const away = report(outline([[100, 200], [110, 200], [110, 210]]), known);
assert.equal(away.counts.route.inside + away.counts.route.across, 0);
console.log(`Walkable boundary checks passed (${result.rows.length} known places).`);
