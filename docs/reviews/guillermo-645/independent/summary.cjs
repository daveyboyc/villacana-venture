const dir = process.env.GUILLERMO_OUTPUT || __dirname;
// Run against the independent keyboard and touch JSONL traces.
const fs = require("node:fs");
const assert = require("node:assert/strict");
for (const mode of process.argv.slice(2)) {
  const rows = fs
    .readFileSync(dir + "/" + mode + ".jsonl", "utf8")
    .trim()
    .split("\n")
    .map((s) => JSON.parse(s));
  let shots = Object.fromEntries(rows.map((r) => [r.tag, r]));
  assert.deepEqual(shots.done.errors, []);
  const samples = rows.filter((r) => r.tag === "sample");
  assert.equal(samples.length, 2);
  assert.equal(samples[0].counts.toBend, 42);
  assert.equal(samples[1].counts.toBend, 0);
  for (const { counts } of samples) {
    assert.equal(counts.bend, 0);
    assert.equal(counts.gate, 0);
  }
  for (const tag of ["drain", "gate"]) assert(shots[tag]?.trace.length > 0);
  for (const { tag, trace } of rows.filter((r) => r.trace)) {
    const start = shots[tag + "-in"].player,
      end = shots[tag + "-back"].player;
    const dx = Math.sin((start[3] * Math.PI) / 180),
      dz = -Math.cos((start[3] * Math.PI) / 180);
    const progress = trace.map((r) => dx * (r[0] - start[0]) + dz * (r[2] - start[2]));
    const missing = trace.filter((r) => r[8] === null || !r[6]).length;
    const delta = Math.max(...trace.map((r) => Math.abs(r[7] - r[8])));
    const camera = Math.max(...trace.map((r) => Math.hypot(r[3] - r[0], r[5] - r[2])));
    const total = Math.max(...progress),
      back = Math.hypot(start[0] - end[0], start[2] - end[2]);
    const nearest = Math.min(
      ...trace.slice(progress.indexOf(total)).map((r) => Math.hypot(start[0] - r[0], start[2] - r[2])),
    );
    console.log({
      nearest,
      mode,
      tag,
      n: trace.length,
      missing,
      delta,
      camera,
      total,
      back,
      meshes: [...new Set(trace.map((r) => r[9]))],
    });
    assert.equal(missing, 0);
    assert(delta < 0.03 && nearest < 0.25 && back < 0.5);
    assert(Math.abs(total - (tag === "drain" ? 3.75 : 1.45)) < 0.08);
    assert.equal(shots[tag + "-in"].region, shots[tag + "-back"].region);
  }
}
