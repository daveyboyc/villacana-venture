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
