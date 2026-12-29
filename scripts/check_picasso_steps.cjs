// Compare player support with the actual X3 triangles, including the underlying path.
const assert = require("node:assert/strict");
const THREE = require("three");
const { buildSync } = require("esbuild");
const { flights } = require("../data/picasso_path_steps.json");
const bundle = buildSync({
  stdin: { resolveDir: process.cwd(), contents: `
    export { buildX3Ground } from "./src/pilot/areas/X3/ground";
    export { x3Y } from "./src/pilot/areas/X3/plan";
    export { groundY } from "./src/pilot/scene/site";
    export { MeshBuilder } from "./src/pilot/util/mesh";
    export { frameFrom, toWorld } from "./src/pilot/util/geom";
  ` },
  bundle: true, external: ["three"], platform: "node", format: "cjs", write: false,
  define: { "import.meta.env.BASE_URL": '"/"' },
});
const api = {};
new Function("module", "require", bundle.outputFiles[0].text)(api, require);
const { buildX3Ground, groundY, x3Y, MeshBuilder, frameFrom, toWorld } = api.exports;
const batch = new MeshBuilder();
buildX3Ground({ base: {} }, () => batch, null);
const mesh = new THREE.Mesh(batch.build(), new THREE.MeshBasicMaterial());
const ray = new THREE.Raycaster();
const down = new THREE.Vector3(0, -1, 0);
let treads = 0, controls = 0;
for (const { id, foot, toward } of flights) {
  const frame = frameFrom(foot, [toward[0] - foot[0], toward[1] - foot[1]]);
  for (const across of [-0.91, -0.44, -0.03, -0.01, 0.44]) {
    // Include the nosings, either side of each riser and the original #662 sample.
    for (const along of [0.1, 0.19, 0.21, 0.55, 0.74, 0.76, 1.25, 1.29, 1.31, 1.42, 1.8, 2.39, 2.41]) {
      const [x, z] = toWorld(frame, along, across);
      ray.set(new THREE.Vector3(x, 3, z), down);
      const hit = ray.intersectObject(mesh)[0];
      const label = `${id} along ${along} across ${across}`;
      assert.ok(hit, label);
      const support = groundY(x, z);
      const gap = Math.abs(hit.point.y - support);
      if (id === "picasso-path-upper-steps" && across < -0.02 && along >= 0.2 && along < 2.4) {
        assert.ok(gap < 0.001, `${label} tread gap ${gap} m`);
        treads++;
      } else {
        // Preserve the smooth ramp, approaches and flush Cervantes crossing.
        // The original draped path rounds off the foot by up to 41 mm here.
        assert.equal(support, x3Y(x, z), label);
        assert.ok(gap < 0.05, `${label} path gap ${gap} m`);
        controls++;
      }
    }
  }
}
assert.ok(treads && controls);
console.log(`PASS Picasso west path: ${treads} tread hits within 1 mm, ${controls} unchanged support controls`);
