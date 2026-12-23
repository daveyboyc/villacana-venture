import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { extendedGuides } from "./patrol_routes.mjs";

const guides = extendedGuides();
const byId = new Map(guides.map(g=>[g.id,g]));
assert.equal(guides.length,byId.size,"Guide IDs must be unique");
const required = {
  cervantes:["path-route:cervantes","cervantes-elena-steps","cervantes-elena-ramp","cervantes-alberto-steps","cervantes-alberto-ramp"],
  dali:["path-route:dali","dali-south-arch-approach","dali-footpath-kerb","dali-patricia-mouth-ramp"],
  eva:["path-route:eva","eva-lane-west","eva-lane-east"],
  "north-pool":["north-pool-lawn-path-1","north-pool-lawn-path-2","calle-isabel-crazy-paving-1"],
  "middle-pool":["middle-pool-sw-steps","middle-pool-sw-gateway","middle-pool-south-gate","middle-pool-north-white-steps"],
  "south-pool":["south-pool-dali-passage","south-pool-path-2"],
  "main-pool":["main-pool-steps","main-pool-enrique-steps","main-pool-enrique-lower","lawn-pink-paths-1"],
};
for (const [area,ids] of Object.entries(required)) {
  for (const id of ids) assert.equal(byId.get(id)?.area,area,id+" coverage");
}
for (const g of guides) {
  assert.ok(g.source.endsWith(".json") || g.source.includes(".json#"),g.id+" source");
  for (let i=1;i<g.axis.length;i++) {
    const [x,z] = g.axis[i-1], [u,v] = g.axis[i];
    assert.ok(Math.hypot(x-u,z-v)>.01,g.id+" has a degenerate span");
  }
}
// Do not let a seemingly successful traversal miss either end of the ramp.
const {approach} = JSON.parse(readFileSync("data/door_sills.json","utf8"));
const [x,z] = approach.arch, [dx,dz] = approach.outward;
const stations = byId.get(approach.id).axis.map(([u,v])=>((u-x)*dx+(v-z)*dz)/(dx*dx+dz*dz));
assert.ok(stations[0]>approach.foot && stations.at(-1)<0);
for (const t of [approach.foot,approach.slope,approach.level,0]) {
  assert.ok(stations.some(s=>Math.abs(s-t)<1e-6),"Missing Dalí approach station "+t);
}
// Keep the full stair head crossing even if only the lower probe is clear.
const whole = byId.get("main-pool-enrique-steps").axis;
const lower = byId.get("main-pool-enrique-lower").axis;
assert.deepEqual(whole.slice(2),lower.slice(1));
const [head,first] = whole;
const [tread] = lower;
assert.ok((head[0]-first[0])*(tread[0]-first[0])+(head[1]-first[1])*(tread[1]-first[1])<0);
console.log("PASS",guides.length,"extended patrol guides across",Object.keys(required).length,"areas");
