// The register is an archive. A later build may no longer match its audited inputs.
const report = require("../docs/coverage/whole-resort/register.json");
let current = false;
try {
  current = ["base", "walk", "views"].every(key => {
    const audit = require("./coverage/" + key + ".cjs");
    return report.dependencies[key] === (key === "base" ? audit.inputDigest() : audit.fingerprint());
  });
} catch (error) {
  console.warn("Cannot verify coverage inputs. Showing archived evidence.", error.message);
}
let geometryCurrent = false;
try {
  const data = require("node:fs").readFileSync("docs/coverage/geometry/comparison.json.gz");
  const comparison = JSON.parse(require("node:zlib").gunzipSync(data));
  geometryCurrent = comparison.sceneDigest === require("./coverage/inheritance-inventory.cjs").sceneDigest();
} catch (error) {
  console.warn("Cannot verify geometry. Showing archived evidence.", error.message);
}
console.log(JSON.stringify({
  __GEOMETRY_CURRENT__: geometryCurrent,
  __COVERAGE_CURRENT__: current,
  __COVERAGE_DATE__: JSON.stringify(report.baseline.base.timestamp.slice(0, 10)),
  __COVERAGE_REVISION__: JSON.stringify(report.main.slice(0, 8)),
}));
