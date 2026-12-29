// node --test scripts/coverage/registry.test.mjs (Node 22.18+)
import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { resolveCoverage } from "../../src/pilot/coverage/registry.ts";

const source = "data/juan_gris_pergolas.json";
const data = JSON.parse(readFileSync(new URL("../../" + source, import.meta.url), "utf8"));
const inventory = data.pergolas.map(({ id, evidence, beams }) => ({
  sourceId: id, source, evidence, confidence: "estimated", access: "unknown",
  parts: ["wall", "bearer", "post-0", "post-1", ...Array.from({ length: beams }, (_, i) => "rafter-" + i)]
    .map(name => ({ id: id + ":" + name, collision: name.startsWith("post-") })),
}));
const [east, middle] = inventory;
const claim = { ...east, owner: "authored-east" };

test("all four groups inherit once, with one owner per physical part", () => {
  const records = resolveCoverage(inventory);
  assert.equal(records.length, 4);
  assert.equal(records.flatMap(r => r.parts).length, 38);
  assert.equal(records.flatMap(r => r.parts.filter(p => p.collision)).length, 8);
  for (const record of records) {
    assert.equal(record.mode, "inherited");
    assert.equal(record.owner, record.sourceId);
    assert.equal(record.access, "unknown");
    assert.equal(record.confidence, "estimated");
  }
});

test("a complete replacement keeps Base provenance, other groups and rollback intact", () => {
  const baseline = resolveCoverage(inventory);
  const authored = resolveCoverage(inventory, [claim]);
  assert.deepEqual(authored, baseline.map(r => r.sourceId === east.sourceId ?
    { ...r, mode: "authored", owner: claim.owner } : r));
  assert.deepEqual(resolveCoverage(inventory), baseline);
});

test("shuffled regions, claims, evidence and parts have deterministic, immutable output", () => {
  const second = { ...middle, owner: "authored-middle" };
  const expected = resolveCoverage(inventory, [claim, second]);
  const reversed = structuredClone(inventory).reverse();
  for (const r of reversed) { r.parts.reverse(); r.evidence.reverse(); }
  const records = resolveCoverage(reversed, [second, claim]);
  reversed[0].parts[0].id = "edited";
  reversed[0].evidence.pop();
  assert.deepEqual(records, expected);
  assert.throws(() => { records[0].parts[0].collision = false; }, TypeError);
  assert.throws(() => { records[0].access = "public"; }, TypeError);
  assert.throws(() => records.pop(), TypeError);
});

test("reject duplicate sources, part IDs, claims and owners, including cross-region duplicates", () => {
  assert.throws(() => resolveCoverage([...inventory, east]), /Duplicate Base component/);
  assert.throws(() => resolveCoverage([{ ...east, parts: [...east.parts, east.parts[0]] }]), /Duplicate Base part/);
  assert.throws(() => resolveCoverage([east, { ...middle, parts: east.parts }]), /Duplicate Base part/);
  assert.throws(() => resolveCoverage(inventory, [claim, { ...claim, owner: "other" }]), /Duplicate replacement/);
  assert.throws(() => resolveCoverage(inventory, [claim, { ...middle, owner: claim.owner }]), /Duplicate coverage owner/);
  assert.throws(() => resolveCoverage(inventory, [{ ...claim, owner: middle.sourceId }]), /Duplicate coverage owner/);
  assert.throws(() => resolveCoverage(inventory, [{ ...claim, sourceId: "missing" }]), /Unknown replacement source/);
});

test("never suppress Base with a partial, stale or incompatible replacement", () => {
  for (const update of [
    { parts: east.parts.slice(1) },
    { parts: [...east.parts, { id: "extra", collision: false }] },
    { parts: [east.parts[1], ...east.parts.slice(1)] },
    { parts: east.parts.map(p => ({ ...p, collision: false })) },
    { evidence: ["unrelated.jpg"] }, { source: "another.json" },
    { confidence: "photographed" }, { access: "public" },
  ]) {
    assert.throws(() => resolveCoverage(inventory, [{ ...claim, ...update }]), /Incompatible replacement/);
  }
  const expanded = { ...east, parts: [...east.parts, { id: "new-post", collision: true }] };
  assert.throws(() => resolveCoverage([expanded], [claim]), /Incompatible replacement/);
  assert.ok(resolveCoverage([expanded])[0].parts.some(p => p.id === "new-post" && p.collision));
});

test("reject malformed runtime inventory rather than losing a part or assuming access", () => {
  for (const fields of [
    { sourceId: " " }, { source: "" }, { parts: [] }, { parts: [{ id: "a" }] },
    { evidence: [""] }, { access: undefined }, { confidence: "approved" },
  ]) assert.throws(() => resolveCoverage([{ ...east, ...fields }]), /Invalid|Missing/);
  assert.throws(() => resolveCoverage([east], [{ ...claim, owner: " " }]), /Invalid owner/);
});
