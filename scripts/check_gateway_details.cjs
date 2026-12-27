// Run from the repository root. Probe the actual NP1 meshes with front-face culling.
const assert = require("node:assert/strict");
const { buildSync } = require("esbuild");
const { Raycaster, Vector3 } = require("three");
const bundle = buildSync({
  stdin: {resolveDir: process.cwd(), contents: `
    export { buildGatewayPatio, claimFront } from "./src/pilot/areas/NP1";
    export { floor, furniture, heading, table } from "./src/pilot/areas/NP1/plan";
    export { frameFrom, toWorld } from "./src/pilot/util/geom";
    export { REGISTRY } from "./src/pilot/data/registry";
  `},
  bundle: true, platform: "node", format: "cjs", write: false,
  define: {"import.meta.env.BASE_URL": '"/"'}
});
const api = {};
new Function("module", "require", bundle.outputFiles[0].text)(api, require);
const { buildGatewayPatio, claimFront, floor, furniture, heading, table, frameFrom, toWorld, REGISTRY } = api.exports;

const ring = REGISTRY.find(b => b.id === "6265201UF1366N_part1").ring;
const [, start, end] = ring;
assert(claimFront(start, end, 6), "Generated windows would cover the gallery");
assert(!claimFront(ring[0], start, 6), "The side wall must retain its original finish");
const root = buildGatewayPatio({});
root.updateMatrixWorld(true);
const ray = new Raycaster();
const dining = furniture.find(f => f.kind === "dining-set");
const frame = frameFrom(dining.at, heading(dining.turn));
const pieces = root.getObjectByName("NP1-pieces");
for (let k = 0; k < 7; k++) {
  const [x, z] = toWorld(frame, 0.27, ((k + 0.5) / 7 - 0.5) * table.width);
  for (const sign of [-1, 1]) {
    ray.set(new Vector3(x, floor + (sign < 0 ? 0.78 : 0.68), z), new Vector3(0, sign, 0));
    const hit = ray.intersectObject(pieces, false)[0];
    assert(hit && Math.abs(hit.point.y - floor - (sign < 0 ? 0.74 : 0.713)) < 0.001,
      `Board ${k + 1} missing its ${sign < 0 ? "top" : "underside"}`);
  }
}
console.log("Seven dining boards are closed above and below.");

// Look through the open space above the handrail. All three shutters must sit
// behind it. The two lower shutters should instead be near the registry edge.
const axis = frameFrom(start, [end[0] - start[0], end[1] - start[1]]);
const span = Math.hypot(end[0] - start[0], end[1] - start[1]);
function probe(along, height) {
  const [x, z] = toWorld(axis, along, -1);
  ray.set(new Vector3(x, height, z), new Vector3(axis.cx, 0, axis.cz));
  return ray.intersectObject(root, true)[0];
}
for (const [count, y] of [[2, 1.6], [3, 4.7]]) {
  for (let i = 0; i < count; i++) {
    const hit = probe(span * (i + 0.5) / count + 0.12, y);
    assert.equal(hit?.object.name, "NP1-shutters", `Shutter ${i + 1} at height ${y}`);
    assert(count === 3 ? hit.distance > 1.2 : hit.distance < 1.25, "Unexpected shutter depth");
  }
}
for (let i = 1; i < 40; i++) {
  const hit = probe(span * i / 40, 4.2);
  assert(hit && hit.distance < 1 && hit.object.name === "NP1-shutters", "Break in the handrail");
}
// A normal ray alone misses the occlusion of the far shutter by the side
// return. Count how much of each opening is readable from the public lawn.
for (const eye of [new Vector3(-171, 1.62, 25), new Vector3(-169, 1.62, 24.4)]) {
  const visible = [];
  for (let i = 0; i < 3; i++) {
    const centre = span * (i + 0.5) / 3;
    const middle = probe(centre + 0.12, 4.7);
    const depth = middle.distance - 1;
    let count = 0;
    for (let j = -4; j <= 4; j++) {
      const [x, z] = toWorld(axis, centre + j * 0.09, depth);
      const target = new Vector3(x, 5.1, z);
      ray.set(eye, target.clone().sub(eye).normalize());
      const hit = ray.intersectObject(root, true)[0];
      if (hit?.object.name === "NP1-shutters" && hit.point.distanceTo(target) < 0.12) count++;
    }
    visible.push(count);
  }
  console.log("Visible upper shutter samples out of nine from", eye.toArray(), visible);
  assert(visible.every(count => count >= 4), "An upper opening is hidden from the path");
}
console.log("Gallery claim, five shutter openings and continuous handrail passed.");

// A freestanding wall above the canopy left a slit of sky in the side view.
// Cast down at the recessed wall to catch an exposed slab above the tiles.
for (const t of [0.08, 0.45, 0.92]) {
  const [x, z] = toWorld(axis, span * t, 0.28);
  ray.set(new Vector3(x, 8, z), new Vector3(0, -1, 0));
  const hit = ray.intersectObject(root, true)[0];
  assert(hit && hit.point.y > 6 && hit.point.y < 6.5, "Upper wall must finish under the canopy");
}
console.log("Canopy height checks passed.");
