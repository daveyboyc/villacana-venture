// Run from the repository root. All distances describe the model in metres.
const assert = require("node:assert/strict");
const THREE = require("three");
const api = {};
const { outputFiles } = require("esbuild").buildSync({
  stdin: { resolveDir: process.cwd(), contents: `
    export { addElenaRepairs } from "./src/pilot/scene/elenaRepairs";
    export { LANES } from "./src/pilot/scene/site";
    export { frameFrom, toWorld } from "./src/pilot/util/geom";
    export { MeshBuilder } from "./src/pilot/util/mesh";
  ` },
  platform: "node", bundle: true, external: ["three"], write: false,
  define: { "import.meta.env.BASE_URL": '"/"' },
});
new Function("module", "require", outputFiles[0].text)(api, require);
const { addElenaRepairs, LANES, frameFrom, toWorld, MeshBuilder } = api.exports;
const painted = new MeshBuilder();
addElenaRepairs({ painted, stucco: new MeshBuilder() });
const mesh = new THREE.Mesh(painted.build(), new THREE.MeshBasicMaterial());
const lane = LANES.find(l => l.id === "elena-north");
const [a, b] = lane.pts;
const frame = frameFrom(a, [b[0] - a[0], b[1] - a[1]]);
function height(station, offset) {
  const [x, z] = toWorld(frame, station, offset);
  const ray = new THREE.Raycaster(new THREE.Vector3(x, 1, z), new THREE.Vector3(0, -1, 0));
  return ray.intersectObject(mesh)[0]?.point.y;
}
// From the back of the existing 120 mm kerb, the top must be continuous
// to the taller pier. Sample across the width of the planter end.
for (const station of [23.701, 23.76, 23.819]) {
  assert.equal(height(station, lane.hw - .01), undefined, "intrusion into lane");
  for (let mm = 1; mm <= 250; mm++) {
    const y = height(station, lane.hw + .12 + mm / 1000);
    assert.ok(y >= .1999, `open end at ${station}, ${mm} mm behind kerb`);
    // The projecting trim begins about 222 mm behind the kerb.
    if (mm <= 220) assert.ok(y <= .2001, "return taller than kerb");
    if (mm >= 240) assert.ok(y > .7, "misses pier");
  }
}
console.log("North Elena planter meets the pier and leaves the lane clear.");
