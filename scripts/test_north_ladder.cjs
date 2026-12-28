// Run from the repository root with node scripts/test_north_ladder.cjs.
// Inspect the shipped mesh in metres. The comparison curve is a modelling
// reference, not a new survey or a photographic placement measurement.
const assert = require("node:assert/strict");
const { buildSync } = require("esbuild");
const THREE = require("three");
const { Vector3, Line3 } = THREE;

const bundle = buildSync({
  stdin: { resolveDir: process.cwd(), contents: `
    export { buildPools } from "./src/pilot/scene/poolKit";
    export { north } from "./src/pilot/scene/poolPlan";
  ` },
  platform: "node", bundle: true, external: ["three"], write: false,
  define: { "import.meta.env.BASE_URL": '"/"' },
});
const api = {};
new Function("module", "require", bundle.outputFiles[0].text)(api, require);
const { buildPools, north } = api.exports;

const spans = 35, sides = 10;
const tolerance = 0.00002; // Float32 mesh coordinates near x = -178 m
const levels = [-.22, -.48, -.74];

function shoulder(curve, centres) {
  const chords = centres.slice(1).map((b, i) => new Line3(centres[i], b));
  const directions = chords.map(line => line.delta(new Vector3()).normalize());
  let maxTurn = 0, maxError = 0;
  for (let i = 1; i < chords.length; i++) {
    if (centres[i].y >= .4)
      maxTurn = Math.max(maxTurn, directions[i-1].angleTo(directions[i]));
  }
  // Sample both bends densely, measuring distance to the nearest finite chord.
  const nearest = new Vector3();
  for (const p of curve.getPoints(8192)) {
    if (p.y < .4) continue;
    let best = Infinity;
    for (const line of chords)
      best = Math.min(best, line.closestPointToPoint(p, true, nearest).distanceToSquared(p));
    maxError = Math.max(maxError, best);
  }
  return { mm: Math.sqrt(maxError)*1000, degrees: THREE.MathUtils.radToDeg(maxTurn) };
}

function shaftAt(centres, y) {
  const i = centres.findIndex(p => p.y <= y);
  assert.ok(i > 0, "Missing submerged shaft at " + y);
  const a = centres[i-1], b = centres[i];
  return a.clone().lerp(b, (y-a.y)/(b.y-a.y));
}

function check(ladder, id) {
  const [a,b,base] = ladder;
  const axis = new Vector3(b[0]-a[0], 0, b[1]-a[1]);
  const steel = new THREE.MeshBasicMaterial();
  const plan = { ...north, ladders: [ladder], steps: undefined, rings: [] };
  const { group, obstacles } = buildPools({}, [plan], steel);
  const fittings = group.children.filter(m => m.material === steel);
  assert.equal(fittings.length, 1, "Keep the single North fittings mesh");
  const geo = fittings[0].geometry, pos = geo.getAttribute("position");
  // Two 24-sector sockets with nine bands, two rails and three box treads.
  const triangles = geo.index.count / 3;
  assert.equal(triangles, 2*(24*9*2 + spans*sides*2) + 3*12);
  assert.deepEqual(obstacles, [a,b].map(([x,z]) => ({ x,z,r:.09 })));

  // mergeGeoms retains each socket followed by its tube. Average one
  // revolution per ring, excluding the repeated vertex at the UV seam.
  let offset = 0;
  const point = i => new Vector3().fromBufferAttribute(pos, i);
  const rails = [a,b].map(([x,z], side) => {
    const label = id + (side ? " B" : " A");
    const end = new Vector3(base[0], -.96, base[1]).addScaledVector(axis, side-.5);
    const curve = new THREE.CatmullRomCurve3([
      new Vector3(x,0,z), new Vector3(x,.59,z),
      new Vector3((x+end.x)/2,.79,(z+end.z)/2),
      new Vector3(end.x,.56,end.z), end,
    ]);
    const before = curve.getSpacedPoints(spans);
    offset += 25*10;
    const after = before.map((p,i) => {
      const centre = new Vector3();
      for (let j=0; j<sides; j++) centre.add(point(offset+j));
      centre.divideScalar(sides);
      for (let j=0; j<=sides; j++)
        assert.ok(Math.abs(point(offset+j).distanceTo(centre)-.022) < tolerance, label+" rail radius");
      offset += sides+1;
      if (i <= 1 || i === 12 || i === 13 || i >= 25)
        assert.ok(centre.distanceTo(p) < tolerance, label+" moved ring "+i);
      return centre;
    });
    const old = shoulder(curve,before), now = shoulder(curve,after);
    console.log(label, triangles, "triangles per ladder, shoulder error (mm) and turn (degrees)", {old,now});
    assert.ok(now.mm < old.mm && now.mm <= 2.2, label+" shoulder chord error");
    assert.ok(now.degrees < old.degrees && now.degrees <= 14, label+" shoulder turn");
    return {before,after};
  });

  let maxGap = 0;
  for (const y of levels) {
    // Each BoxGeometry corner occurs once for each adjoining face.
    const corners = Array.from({length:24}, () => point(offset++));
    const centre = shaftAt(rails[0].before,y).addScaledVector(axis,.5);
    const oldTread = new THREE.BoxGeometry(axis.length(),.028,.1)
      .rotateY(-Math.atan2(axis.z,axis.x)).translate(centre.x,y,centre.z);
    corners.forEach((p,i) => {
      assert.ok(p.distanceTo(new Vector3().fromBufferAttribute(oldTread.attributes.position,i)) < tolerance,
        id+" changed tread geometry at "+y);
    });
    corners.sort((p,q) => p.dot(axis)-q.dot(axis));
    rails.forEach(({before,after}, side) => {
      const face = corners.slice(side*12, side*12+12);
      const centre = face.reduce((sum,p)=>sum.add(p),new Vector3()).divideScalar(12);
      assert.ok(centre.distanceTo(shaftAt(before,y)) < tolerance, id+" moved tread at "+y);
      maxGap = Math.max(maxGap, centre.distanceTo(shaftAt(after,y)));
    });
  }
  assert.equal(offset, pos.count);
  assert.ok(maxGap < tolerance, id+" lost tread contact");
  console.log(id, "maximum tread centre offset (mm)", maxGap*1000);
}

// Pin the pre-change deck anchors and provisional submerged midpoints.
assert.deepEqual(north.ladders, [
  [[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],
  [[-172.45,17.46],[-172,17.43],[-172.72,16.35]],
]);
north.ladders.forEach((ladder,i)=>check(ladder, "North ladder "+(i+1)));
