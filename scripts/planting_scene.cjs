// Shared CPU geometry fixture for planting and kerb checks.
const THREE = require("three");
const { buildSync } = require("esbuild");
const bundle = buildSync({
  stdin: { resolveDir: process.cwd(), contents: `
    export { buildArchitecture, onPaving } from "./src/pilot/scene/architecture";
    export { buildFoliage } from "./src/pilot/scene/foliage";
    export { WALK, WALK_HW, SOUTH_LANE } from "./src/pilot/scene/site";
    export { toLocal, toWorld, frameFrom } from "./src/pilot/util/geom";
  ` },
  bundle: true, external: ["three"], platform: "node", format: "cjs", write: false,
  define: { "import.meta.env.BASE_URL": '"/"' },
});
// Only geometry matters. Supply inert materials and skip painting the decorative canvas textures.
const ctx = new Proxy({}, { get: () => () => ctx });
const api = {};
new Function("module", "require", "document", "Path2D", bundle.outputFiles[0].text)(
  api, require, { createElement: () => ({ getContext: () => ctx }) }, class {});
const materials = new Proxy({}, { get: (obj, key) => obj[key] ??= new THREE.MeshBasicMaterial() });
module.exports = { ...api.exports, materials, arch: api.exports.buildArchitecture(materials) };
