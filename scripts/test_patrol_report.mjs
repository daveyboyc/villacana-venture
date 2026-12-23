import { reviewPatrol } from "./patrol_report.mjs";
import assert from "node:assert/strict";

const wall = {kind:"wall-gap",feature:"panel",side:1,x:2,z:0};
const guide = {kind:"guide-obstruction",guide:"north",x:1,z:0,reverse:false};
const old = {findings:[guide,wall],manifest:{commit:"abc"}};
const run = {guide:"north",reverse:false,complete:true,path:[{x:1,z:0}]};
const report = {findings:[wall,{...wall,x:2.2,side:-1},{...wall,x:2.8}],traversals:[run]};
const review = reviewPatrol(report,old);
assert.equal(review.groups.length,2);
assert.equal(review.groups[0].observations.length,2);
assert.deepEqual(review.groups.map(g=>g.status),["Repeated","New observation"]);
assert.equal(review.previous[0].status,"Passed on retest");
for (const t of [{...run,complete:false},{...run,reverse:true},{...run,path:[{x:1,z:3}]}]) {
  assert.equal(reviewPatrol({...report,traversals:[t]},old).previous[0].status,"Unverified");
}
assert.throws(()=>reviewPatrol({...report,errors:["crash"]}),/browser errors/);
assert.throws(()=>reviewPatrol(report,{...old,errors:["crash"]}),/browser errors/);
console.log("PASS finding grouping, baseline retests, changed routes and incomplete runs");
