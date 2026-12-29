const assert = require("node:assert/strict");
const THREE = require("three");
const { buildSync } = require("esbuild");

const bundle = buildSync({
  entryPoints: ["src/notes-tool.ts"], loader: { ".css": "empty" }, bundle: true, platform: "node",
  define: { "import.meta.env": "{}" }, format: "cjs", external: ["three"], write: false,
});
const mod = {};
new Function("module", "require", bundle.outputFiles[0].text)(mod, require);
mod.exports.loadTargetResolver().then(({ resolveTarget, visibleSurface }) => {
  function resolve(group, meshName, point, tags = {}) {
    const hit = { groupPath: ["world", group, meshName], meshName, point, ...tags };
    resolveTarget(hit);
    return hit;
  }

  // First two probes from #768. Both were labelled elena-south by the camera.
  const lawn = resolve("MP1-patios", "MP1-patio-lawns", [-137.151, 0.012, 87.906]);
  assert.equal(lawn.ownerArea, "middle-pool");
  assert.equal(lawn.ownerFile, "src/pilot/areas/MP1/patios.ts");
  assert.equal(lawn.featureId, "middle-pool-north-lawn");
  const stone = resolve("MP1-patios", "MP1-patio-stone", [-136.674, 0.024, 88.651]);
  assert.equal(stone.featureId, "middle-pool-north-path");
  assert.equal(resolve("MP1-patios", "MP1-patio-lawns", [0, 0, 0]).featureId, null);
  assert.equal(resolve("architecture", "painted", [0, 1, 0]).featureId, null);
  // Cast against the real wall triangles, including their winding. The verifier's
  // poses gave null IDs after rounding to the millimetres saved in note.json.
  const { arch } = require("./planting_scene.cjs");
  const stucco = arch.group.getObjectByName("stucco");
  stucco.updateWorldMatrix(true, false);
  function wall(origin, direction, expectedPoint, id) {
    const intersection = new THREE.Raycaster(origin, direction).intersectObject(stucco)[0];
    const point = intersection.point.toArray().map(v => +v.toFixed(3));
    assert.deepEqual(point, expectedPoint);
    const hit = { groupPath: ["world", "architecture", "stucco"], meshName: "stucco", point };
    resolveTarget(hit, intersection);
    assert.equal(hit.featureId, id, "wall at " + point);
    assert.deepEqual(hit.point, expectedPoint, "keep the actual surface point");
  }
  function fromPose([x, z, yaw, pitch], point, id) {
    const heading = THREE.MathUtils.degToRad(yaw), tilt = THREE.MathUtils.degToRad(pitch);
    // Recover camera Y from the recorded hit height. Only horizontal position
    // and angles are carried in the four-value Afterlight pose.
    const y = point[1] - Math.hypot(point[0] - x, point[2] - z) * Math.tan(tilt);
    const direction = new THREE.Vector3(Math.sin(heading), Math.tan(tilt), -Math.cos(heading)).normalize();
    wall(new THREE.Vector3(x, y, z), direction, point, id);
  }
  fromPose([-159.852, 89.815, 60.177, 4.984], [-155.517, 2.643, 87.33], "6265801UF1366N_part5");
  fromPose([-107.8, 30.082, 149.253, -23.106], [-107.187, 0.836, 31.113], "6365201UF1366N_part11");
  // The rounded point falls in adjoining 6266601UF1366N_part3 in front of the face.
  const shared = new THREE.Vector3(-190.66, 2.05, -2.477);
  const inward = new THREE.Vector3(-5, 0, 3).normalize();
  wall(shared.clone().addScaledVector(inward, -0.2), inward, shared.toArray(), "6165501UF1366N_part4");

  // At -190.39 both registry parts overlap. Neither this nor empty ground
  // can supply a unique owner, even if the surface itself is unambiguous.
  for (const x of [-190.34, 0]) {
    const point = new THREE.Vector3(x, 2, -2.02);
    const hit = { groupPath: ["architecture"], meshName: "stucco", point: point.toArray() };
    resolveTarget(hit, { object: stucco, point, face: { normal: new THREE.Vector3(1, 0, 0) } });
    assert.equal(hit.featureId, null);
  }

  // #770's deck uses the same ground mesh as the streets.
  const deck = resolve("world", "ground", [-132.207, 0, 88.27]);
  assert.equal(deck.featureId, "middle");
  assert.equal(deck.ownerArea, "middle-pool");
  const water = { x: -128.57, y: 0, z: 91.95 };
  assert.equal(visibleSurface("ground", water), false);
  assert.equal(visibleSurface("middle-water", water), true);
  assert.equal(visibleSurface("ground", {x: -132.207, y: 0, z: 88.27}), true);
  assert.equal(resolve("E1", "X3-mesh", [0, 0, 0]).ownerArea, "picasso");
  const tagged = resolve("MP1-patios", "MP1-patio-lawns", lawn.point,
    { featureId: "explicit", ownerFile: "producer.ts", ownerArea: "original" });
  assert.equal(tagged.featureId, "explicit");
  assert.equal(tagged.ownerFile, "producer.ts");
  assert.equal(tagged.ownerArea, "original");
  console.log("PASS photo note feature ownership and ambiguous hits");
});
