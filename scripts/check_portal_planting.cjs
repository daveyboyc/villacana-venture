// Photo note 5o2l. Run at the repository root with node scripts/check_portal_planting.cjs.
const assert = require("node:assert/strict");
const THREE = require("three");
const { buildFoliage, WALK, WALK_HW, toLocal, onPaving, materials, arch } = require("./planting_scene.cjs");

function check(density) {
  const { group } = buildFoliage(materials, arch, density, onPaving);
  group.updateMatrixWorld(true);
  const point = new THREE.Vector3(), matrix = new THREE.Matrix4();
  const hits = {};
  let jade = 0, treads = 0;
  // Painted foot dimensions from addElenaRepairs. Test the visible lane face,
  // allowing hidden intersections on the garden side. Keep 2 mm edge tolerance.
  const face = -.32, width = WALK_HW + .30 + .018 - .002;
  group.traverse(obj => {
    if (!obj.isMesh) return;
    const { index, attributes: { position } } = obj.geometry;
    for (let instance = 0; instance < (obj.isInstancedMesh ? obj.count : 1); instance++) {
      if (obj.isInstancedMesh) {
        obj.getMatrixAt(instance, matrix);
        matrix.premultiply(obj.matrixWorld);
        if (Math.abs(matrix.elements[12]-WALK.ox) > 5 || Math.abs(matrix.elements[14]-WALK.oz) > 5) continue;
      } else matrix.copy(obj.matrixWorld);
      const local = new Map();
      for (let i = 0; i < position.count; i++) {
        point.fromBufferAttribute(position, i).applyMatrix4(matrix);
        if (Math.abs(point.x-WALK.ox) > 4 || Math.abs(point.z-WALK.oz) > 4) continue;
        const [a, c] = toLocal(WALK, point.x, point.z);
        local.set(i, [a, c, point.y]);
        if (point.y < .04 || point.y > 1.1) continue;
        if (a > -.32 && a < .40 && Math.abs(c) < WALK_HW - .002) treads++;
        if (obj.name === "hedge-leaves" && a > -.55 && a < .42 && c < -width && c > -2.5) jade++;
      }
      if (!local.size) continue;
      for (let i = 0; i < (index?.count ?? position.count); i += 3) {
        for (let k = 0; k < 3; k++) {
          const j = i+k, l = i+(k+1)%3;
          const p = local.get(index ? index.getX(j) : j), q = local.get(index ? index.getX(l) : l);
          if (!p || !q || p[0] > face || q[0] <= face) continue;
          const t = (face-p[0])/(q[0]-p[0]);
          const y = p[2]+t*(q[2]-p[2]), c = p[1]+t*(q[1]-p[1]);
          if (y > .03 && y < .74 && Math.abs(c) < width)
            hits[obj.name] = (hits[obj.name] ?? 0)+1;
        }
      }
    }
  });
  console.log({ density, hits, treads, jade });
  assert.ok(jade > 0, "Missing jade hedge beside the south pier");
  assert.equal(treads, 0, "Planting crosses the first tread or ramp");
  assert.deepEqual(hits, {}, "Planting grows through the painted portal face");
}
for (const density of [.5, .8, 1]) check(density);
