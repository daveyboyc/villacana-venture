// Run from the repository root. Exercise the geometry behind saved notes 2 and 6.
const assert = require("node:assert/strict");
const THREE = require("three");
const { buildSync } = require("esbuild");
const model = require("../data/elena_north.json");
const walk = require("../data/elena_walkway.json");
const { boundaryReference } = require("../public/map/skeleton.json");
const code = buildSync({
  stdin: { resolveDir: process.cwd(), contents: `
    export * from "./src/elena-note-planting";
    export * from "./src/elena-portal-fittings";
    export * from "./src/route-clearance";
    export * from "./src/pilot/util/geom";
  ` },
  bundle: true, external: ["three"], platform: "node", format: "cjs", write: false,
});
const api = {};
new Function("module", "require", code.outputFiles[0].text)(api, require);
const { addWhitePlanters, addLowerBedPlants, addPortalReturn, routeClearance, protectedRoutes,
  frameFrom, toLocal, addPortalFittings } = api.exports;

const scene = new THREE.Scene(), mat = new THREE.MeshBasicMaterial();
const roads = protectedRoutes(boundaryReference);
scene.userData.decorationClearance = (x, z, r) => routeClearance(roads, x, z, r);
const bed = model.beds.find(b => b.id === "elena-north-west-lower-bed");
addWhitePlanters(scene, model.planters, mat, mat);
addLowerBedPlants(scene, bed, model.planters);
addPortalReturn(scene, 0.21);
scene.updateMatrixWorld(true);
for (const box of model.planters) {
  for (const suffix of ["", "-soil", "-plant"]) assert(scene.getObjectByName(box.id + suffix));
}
assert(scene.getObjectByName(bed.id + "-cane"));
assert(scene.children.some(o => o.name.startsWith("elena-north-portal-shrub-")));
const { from, to } = model.lane;
const frame = frameFrom(from, [to[0] - from[0], to[1] - from[1]]);
let nearest = Infinity;
const point = new THREE.Vector3(), matrix = new THREE.Matrix4();
scene.traverse(obj => {
  if (!obj.isMesh) return;
  const v = obj.geometry.getAttribute("position");
  for (let i = 0; i < (obj.isInstancedMesh ? obj.count : 1); i++) {
    if (obj.isInstancedMesh) obj.getMatrixAt(i, matrix);
    else matrix.identity();
    for (let j = 0; j < v.count; j++) {
      point.fromBufferAttribute(v, j).applyMatrix4(matrix).applyMatrix4(obj.matrixWorld);
      assert(Number.isFinite(point.lengthSq()));
      nearest = Math.min(nearest, Math.abs(toLocal(frame, point.x, point.z)[1]));
    }
  }
});
assert(nearest > 0.725 && Number.isFinite(nearest), "Planting overlaps the tiled path");
const root = new THREE.Group(), street = walk.measured.arches.street;
root.position.set(walk.frame.origin[0], 0, walk.frame.origin[1]);
root.rotation.y = Math.atan2(-walk.frame.along[1], walk.frame.along[0]);
const names = new Set();
let contacts = 0;
addPortalFittings({ add(geo, material, name) {
  names.add(name);
  const v = geo.getAttribute("position");
  for (let i = 0; i < v.count; i++) {
    const { x, y, z } = point.fromBufferAttribute(v, i);
    assert(Number.isFinite(x + y + z));
    if (name.includes("lantern") && x > walk.measured.arches.plinthOut &&
        x < walk.measured.arches.plinthOut + street.rebate &&
        z > street.rebateFrom && z < street.outer) contacts++;
  }
}}, root, 0.06, mat, mat, mat, mat, mat);
assert.equal(names.size, 4);
assert(contacts > 0, "Lantern bracket misses the pier");
console.log({ nearest, contacts, names: [...names] });
