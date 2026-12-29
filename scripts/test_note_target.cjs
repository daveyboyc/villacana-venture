const assert = require("node:assert/strict");
const { buildSync } = require("esbuild");

const bundle = buildSync({
  entryPoints: ["src/notes-tool.ts"], loader: { ".css": "empty" }, bundle: true, platform: "node",
  define: { "import.meta.env": "{}" }, format: "cjs", external: ["three"], write: false,
});
const mod = {};
new Function("module", "require", bundle.outputFiles[0].text)(mod, require);
mod.exports.loadTargetResolver().then(resolveTarget => {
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
  const tagged = resolve("MP1-patios", "MP1-patio-lawns", lawn.point,
    { featureId: "explicit", ownerFile: "producer.ts", ownerArea: "original" });
  assert.equal(tagged.featureId, "explicit");
  assert.equal(tagged.ownerFile, "producer.ts");
  assert.equal(tagged.ownerArea, "original");
  console.log("PASS photo note feature ownership and ambiguous hits");
});
