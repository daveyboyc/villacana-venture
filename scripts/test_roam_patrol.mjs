import assert from "node:assert/strict";
import * as T from "three";
import { explore, wallsCheck, supportCheck, patrol } from "./roam_patrol.mjs";

class Walker {
  constructor(env) { this.env = env; }
  teleport(x,z) { Object.assign(this,{x,z,yaw:0}); }
  update(dt,input) {
    this.yaw += input.lookDX;
    const x = this.x+Math.sin(this.yaw)*dt*2, z = this.z-Math.cos(this.yaw)*dt*2;
    if (this.env.walkable(x,z)) Object.assign(this,{x,z});
  }
}
const trial = walkable => explore({player:new Walker(),world:{walkable}},[{x:0,z:0,cam:"test"}]);
assert.equal(trial(() => false).findings[0].kind,"blocked-start");
assert.equal(trial((x,z) => x===0 && z===0).findings[0].kind,"stuck");
const corridor = trial((x,z) => Math.abs(x)<.1 && Math.abs(z)<3);
assert.deepEqual(corridor.findings,[]);
assert.ok(corridor.cells >= 5 && corridor.routes[0].distance>30);

// A movement-only scene reports unscanned geometry, and its link opens
// the matching camera instead of teleporting into a blocked start.
const movement = walkable => patrol(T,{player:new Walker(),world:{walkable}},[{cam:"J2",x:1,z:2}],null);
const blocked = movement(()=>false);
assert.equal(blocked.props,null);
assert.equal(blocked.wallSamples,null);
assert.equal(blocked.findings[0].compare,"./roam.html?cam=J2&mode=model");
const trapped = movement((x,z)=>x===1 && z===2);
assert.equal(trapped.findings[0].compare,"./roam.html?cam=J2&mode=model&pose=1,2,0,-18");

function box(x,y,z,w,h,d) {
  const mesh = new T.Mesh(new T.BoxGeometry(w,h,d));
  mesh.position.set(x,y,z);
  mesh.updateMatrixWorld();
  return mesh;
}
const walls = [{id:"test",height:2,points:[[0,0],[5,0]],doors:[]}];
const scan = meshes => wallsCheck(T,meshes,walls,()=>0).findings;
const split = [box(1,1,0,2,2,.2),box(4,1,0,2,2,.2)];
assert.equal(scan(split)[0].span,1);
assert.deepEqual(scan([box(2.5,1,0,5,2,.2)]),[]);
walls[0].doors.push({at:[2.5,0],width:1});
assert.deepEqual(scan(split),[]);

walls[0].doors = [];
walls[0].id = "elena-south-mouth-patio-wall";
const shoulder = box(2.9,1,0,4.2,2,.2);
assert.equal(scan([shoulder])[0].kind,"wall-gap");
assert.equal(scan([shoulder,box(.4,.07,0,.8,.14,.2)])[0].kind,"known-low-wall");
assert.equal(scan([box(3,1,0,4,2,.2),box(.5,.07,0,1,.14,.2)])[0].kind,"wall-gap");

const floor = box(0,-.1,0,5,.2,5);
const props = new T.Group();
props.add(box(0,.5,0,1,1,1),box(1,.7,0,1,1,1));
const result = supportCheck(T,props,[floor]);
assert.equal(result.checked,2);
assert.equal(result.findings.length,1);
assert.equal(result.findings[0].clearance,.2);
console.log("PASS blocked start, trapped player, corridor escape, wall break, door, grounded and floating props");
