// Compare two capture directories. Leave lighting and material judgement to reviewers.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const before = process.argv[3] || path.resolve(__dirname, "../docs/reviews/pilot/B0");
const after = process.argv[2] || "/tmp/pilot-B0";
const read = (dir, name) => JSON.parse(fs.readFileSync(path.join(dir,name),"utf8"));
const baseline = read(before,"frames.json");
const current = read(after,"frames.json");
assert.deepEqual(current.viewport,baseline.viewport);
assert.equal(current.frames.length,54);
const key = row => row.id+"-"+row.time;
const expected = new Map(baseline.frames.map(row => [key(row),row]));
assert.equal(expected.size,54);
let identical = 0;
function checkImage(name) {
  const file = name+".jpg";
  const bytes = fs.readFileSync(path.join(after,file));
  assert(bytes.length>4000 && bytes.readUInt16BE()===0xffd8, file);
  if (bytes.equals(fs.readFileSync(path.join(before,file)))) identical++;
  else console.log("Review changed pixels or JPEG encoding:",file);
}
for (const {ms,...pose} of current.frames) {
  const name = key(pose);
  assert(expected.has(name),name);
  const {ms: previousTimes,...reference} = expected.get(name);
  assert.deepEqual(pose,reference,name);
  assert(ms.length && ms.every(t => Number.isFinite(t) && t>0),name);
  expected.delete(name);
  checkImage(name);
}
const joins = read(after,"joins.json");
assert.deepEqual(joins,read(before,"joins.json"),"Join geometry, sampled levels or clearance changed");
for (const cut of joins) checkImage(cut.id);
console.log("54 poses and",joins.length,"cuts match.",identical,"identical JPEGs.");
