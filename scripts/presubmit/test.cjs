const {test} = require("node:test");
const assert = require("node:assert/strict");
const {compare} = require("./ground.cjs");

function classify(before,after) {
  const row = {kind:"stop", x:1,z:2,active:true,open:true,mesh:"road",mm:0};
  const sample = p => ({samples:[{...row,...p}]});
  return compare(sample(before),sample(after)).changes[0].change;
}
test("magnitude, not direction or existing depth, determines worsening",()=>{
  assert.equal(classify({mm:-121.83},{mm:-146.7}),"worse");
  assert.equal(classify({mm:48.23},{mm:82.47}),"worse");
  assert.equal(classify({mm:-121.83},{mm:.36}),"improved");
  assert.equal(classify({mm:-121.83},{mm:-121.83}),"unchanged");
});
test("don't compare across backing states or silently drop lost support",()=>{
  assert.equal(classify({active:false},{}),"unmatched");
  assert.equal(classify({},{mesh:null}),"lost support");
  assert.equal(classify({mesh:null},{mesh:null}),"existing hole");
  assert.equal(classify({open:false},{}),"access changed");
  assert.equal(classify({open:false,height:1},{open:false,height:2}),"margin changed");
});

// Optional regression replay on saved output. No WebGL rebuild or policy threshold.
if (process.env.LUZ_REPLAY) test("450fd286 has five reachable regressions and a nearby repaired stop",()=>{
  const load = name => JSON.parse(require("node:fs").readFileSync(process.env.LUZ_REPLAY+"/"+name+".json","utf8"));
  const run = load("run");
  assert.equal(run.head,"450fd286763d5e6bf85c4f6c5af77ebb676895cd");
  assert.equal(run.main,"47128694fe975eeffd4cc3941668311e37065fe6");
  const head = load("head"), base = load("main");
  assert.ok(head.stable && base.stable);
  const {changes} = compare(base,head);
  for (const [x,z] of [[-111.385,-74.3],[-110.3975,-75.4575],[-109.635,-71.265],
    [-109.63,-71.265],[-109.365,-71.3075],[-109.65,-71.275]]) {
    const control = x===-109.65;
    const matches = changes.filter(s=>Math.hypot(s.x-x,s.z-z)<.000001);
    for (const direction of ["out","return"]) {
      const walk = matches.find(s=>s.direction===direction);
      assert.ok(walk?.open && walk.backingVisible, [x,z,direction].join());
      assert.equal(walk.change,control?"improved":"worse");
      assert.ok(Math.abs(walk.mm-walk.surfaceMinusTargetMm-walk.targetMinusFeetMm)<1e-8);
    }
    const stop = active => matches.find(s=>s.kind==="stop" && s.active===active);
    assert.equal(stop(true).change,control?"improved":"worse");
    assert.equal(stop(false).height,stop(true).height);
  }
});
