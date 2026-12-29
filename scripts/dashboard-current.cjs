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
console.log(JSON.stringify({
  __COVERAGE_CURRENT__: current,
  __COVERAGE_DATE__: JSON.stringify(report.baseline.base.timestamp.slice(0, 10)),
  __COVERAGE_REVISION__: JSON.stringify(report.main.slice(0, 8)),
}));
