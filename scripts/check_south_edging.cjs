// Reproduce the joint below the hedge in #698 and #699 on the generated meshes.
const assert = require("node:assert/strict");
const THREE = require("three");
const { arch, SOUTH_LANE, toWorld, frameFrom } = require("./planting_scene.cjs");
const [a,b] = SOUTH_LANE.pts;
const lane = frameFrom(a,[b[0]-a[0], b[1]-a[1]]);
const walls = arch.group.children.filter(m => ["painted", "elena-lawn-lime"].includes(m.name));
const east = new THREE.Vector3(-lane.cx,0,-lane.cz);
const down = new THREE.Vector3(0,-1,0);
function hit(s, offset, y, direction) {
  const [x,z] = toWorld(lane,s,-offset);
  const ray = new THREE.Raycaster(new THREE.Vector3(x,y,z),direction,0,1.1);
  const contact = ray.intersectObjects(walls)[0];
  assert.ok(contact, `open edging at station ${s.toFixed(3)}`);
  return contact.distance;
}

let last = .97, top = .15;
for (let i=0;i<=200;i++) {
  const s = 9.10 + i*.005;
  const face = hit(s,0,.08,east);
  const height = .4-hit(s,face+.03,.4,down);
  assert.ok(face >= SOUTH_LANE.hw-.001 && face <= .971, "kerb outside planting strip");
  assert.ok(Math.abs(face-last)<.004, "step across the lane");
  assert.ok(Math.abs(height-top)<.002, "step in kerb height");
  last = face;
  top = height;
}
assert.ok(Math.abs(last-SOUTH_LANE.hw)<.001 && Math.abs(top-.20)<.001);
console.log("PASS continuous south kerb and crown at 201 cross-sections");
