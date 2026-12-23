import assert from "node:assert/strict";
import { patrolShared, sharedInputs } from "./patrol_shared.mjs";

const empty = {starts:[],guides:[],walls:[]};
const free = {
  walkable:()=>true,
  groundY:()=>1,
  step:(x,z,dx,dz)=>({x:x+dx,z:z+dz}),
  wallHit:()=>true,
};
const start = {cam:"H1",x:0,z:0};
const local = {...empty,starts:[start]};
const trap = patrolShared(local,{...free,step:(x,z)=>({x,z})});
assert.equal(trap.steps,8);
assert.equal(trap.findings[0].kind,"stuck");
const blocked = patrolShared(local,{...free,walkable:()=>false});
assert.equal(blocked.steps,0);
assert.equal(blocked.findings[0].kind,"blocked-start");
assert.ok(!blocked.findings[0].compare.includes("pose="));
const corridor = patrolShared(local,{...free,step:(x,z,dx,dz)=>({x:x+dx,z})});
assert.deepEqual(corridor.findings,[]);
assert.ok(corridor.routes[0].distance>10);

// A narrow pocket permits a shuffle without a genuine escape. A clear
// path backwards must win even when the next unvisited cell is beyond a wall.
const pocket = { ...free,step:(x,z,dx,dz)=>({
  x:Math.min(.05,Math.max(-.05,x+dx)), z:Math.min(.05,Math.max(-.05,z+dz))
}) };
assert.equal(patrolShared(local,pocket).findings[0].kind,"restricted-escape");
const corner = patrolShared(local,{...pocket,step:(x,z,dx,dz)=>({
  x:0,z:Math.max(-.05,z+dz)
})});
assert.deepEqual(corner.findings,[]);
assert.ok(corner.routes[0].distance>10);

// A continuous traversal cannot teleport past a one-way obstacle at x = 1.
const guide = {id:"test",axis:[[0,0],[2,0],[2,1]]};
const oneWay = patrolShared({...local,guides:[guide]},{
  ...free,step:(x,z,dx,dz)=>x<1 && x+dx>=1 ? {x,z} : free.step(x,z,dx,dz),
});
assert.deepEqual(oneWay.traversals.map(t=>t.complete),[false,true]);
assert.equal(oneWay.traversals[1].distance,3);
assert.equal(oneWay.findings[0].kind,"guide-obstruction");
assert.match(oneWay.findings[0].compare,/mode=model&pose=/);

// A pilot-only low plinth exemption must not mask a break in the shared model.
const wall = {id:"elena-south-mouth-patio-wall",height:1.1,points:[[0,0],[5,0]],doors:[]};
const scan = (wallHit,walkable=()=>false) =>
  patrolShared({...empty,walls:[wall],starts:[start]},{...free,wallHit,walkable})
    .findings.filter(f=>f.feature===wall.id);
const missing = scan(x=>x>.765);
assert.equal(missing.length,6);
assert.ok(missing.every(f=>f.kind==="wall-gap" && f.span===.75));
const rear = scan((x,z,nx,nz,h,id,side)=>side===1 || h>.2 || id!==wall.id || x>.765);
assert.deepEqual(rear.map(f=>[f.side,f.height,f.span]),[[-1,.15,.75]]);
assert.deepEqual(scan(()=>true,x=>x>2 && x<3).map(f=>f.kind),["wall-passable"]);
assert.deepEqual(scan(x=>x>.25),[]);
wall.doors.push({at:[2.5,0],width:1});
assert.deepEqual(scan(x=>x<2 || x>3),[]);

const inputs = sharedInputs();
const rampFloor = (x,z)=>inputs.stations.some(p=>p.limit==="top" && p.at[0]===x && p.at[1]===z) ? .071 : 0;
const paved = {...free,groundY:rampFloor,pavingHit:(x,z)=>({name:"paving",y:rampFloor(x,z)})};
const report = patrolShared(inputs,paved);
assert.equal(report.contacts.length,12);
assert.equal(report.rise,.071);
assert.ok(!report.findings.some(f=>f.kind==="floor-mismatch" || f.kind==="slope-outside-survey"));
const pavingOnly = {...local,stations:inputs.stations};
const wrong = patrolShared(pavingOnly,{...paved,groundY:()=>0});
assert.equal(wrong.findings.filter(f=>f.kind==="floor-mismatch").length,1);
assert.ok(wrong.findings.some(f=>f.kind==="slope-outside-survey"));
assert.throws(()=>patrolShared(pavingOnly,{...paved,pavingHit:()=>undefined}),/Missing contact/);
assert.equal(report.spawnChecks.length,inputs.starts.length);
assert.equal(report.routes.length,inputs.starts.length);
assert.equal(report.traversals.length,inputs.guides.length*2);
for (const area of ["elena","dali","cervantes","north-pool","middle-pool","south-pool","main-pool"]) {
  const runs = report.traversals.filter(t=>t.area===area);
  assert.ok(runs.length>=2 && runs.every(t=>t.source && t.vertices>=2 && t.path.every(p=>Number.isFinite(p.y))),area);
}
assert.equal(report.findings.filter(f=>f.kind==="water-access").length,5);
const loop = {id:"loop",axis:[[0,0],[2,0],[0,0]]};
assert.ok(patrolShared({...empty,guides:[loop]}, {...free,step:(x,z)=>({x,z})})
  .traversals.every(t=>!t.complete && t.vertices===1));
assert.throws(()=>patrolShared({...empty,guides:[{id:"bad",axis:[[0,0]]}]},free),/Invalid patrol axis/);
const raised = patrolShared({...empty,guides:[guide]},{...free,groundY:x=>x>1?.18:0});
assert.deepEqual(raised.traversals.map(t=>t.maxStep),[.18,.18]);
assert.throws(()=>patrolShared({...empty,guides:[guide]},{...free,groundY:x=>x>1?NaN:0}),/Non-finite/);
const gate = report.thresholds.find(t=>t.feature==="elena-north-gateway");
assert.ok(Math.hypot(gate.x+159.29062,gate.z-28.30004)<.001 && gate.expected);
const closed = patrolShared({...local,controls:inputs.controls},{...free,walkable:()=>false});
assert.equal(closed.findings.filter(f=>f.kind==="blocked-gate").length,1);
assert.equal(report.props,null);
const floating = patrolShared(local,{...free,supportChecks:()=>({checked:2,findings:[
  {kind:"floating-prop",feature:"pot",x:0,z:2,clearance:.2},
]})});
assert.equal(floating.props,2);
assert.equal(floating.findings[0].kind,"floating-prop");
assert.match(floating.findings[0].compare,/mode=model&pose=/);
assert.ok(report.traversals.every(t=>t.complete));
assert.ok(report.wallSamples>0 && report.skippedDoors>0);
assert.equal(report.faceRays,report.wallSamples*6);
assert.deepEqual(new Set(report.wallCoverage.map(w=>w.area)),new Set(["elena","cervantes","dali"]));
assert.equal(report.findings.filter(f=>f.kind==="open-private-threshold").length,2);
assert.throws(()=>patrolShared(local,{...free,groundY:()=>NaN}),/Non-finite floor/);
console.log("PASS shared Roam starts, escapes, directional traversal, thresholds, walls and prop links");
