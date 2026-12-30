// Probe exposed white returns in the separate Eva/Teodoro world (IMG_2727, 2732).
// Run with node scripts/check_eva_planters.mjs from the repository root.
import assert from "node:assert/strict";
import { Raycaster, Scene, Vector3 } from "three";
import { createServer } from "vite";

const server = await createServer({
  configFile: false,
  optimizeDeps: { noDiscovery: true },
  server: { middlewareMode: true, hmr: false, watch: null },
  plugins: [{
    name: "eva-geometry",
    enforce: "pre",
    // Keep real terrain, rounded planter generation and placement. Skip
    // texturing, lanterns, decorative house details and particles in headless Node.
    resolveId(id, importer) {
      if (importer?.endsWith("/areas/E2/index.ts") &&
        ["../../../middle-pool","../../scene/streetLanterns","../../../materials","../P2/houses","../P2/materials","../../scene/motes","./materials"].includes(id))
        return "\0eva-materials";
    },
    load(id) {
      if (id === "\0eva-materials") return `
        export const clay = () => undefined, surfaceTexture = () => null,
          middleGateSign = surfaceTexture, addEvaPosts = clay, dressHouses = clay, bindCoastMaterials = clay, buildMotes = clay;`;
    },
  }],
});
try {
  const { buildEva } = await server.ssrLoadModule("/src/pilot/areas/E2/index.ts");
  const { group } = await buildEva(new Scene());
  // Work in local lane metres, before rotation and translation to world space.
  group.position.set(0, 0, 0);
  group.rotation.set(0, 0, 0);
  group.updateMatrixWorld(true);
  const meshes = name => group.children.filter(m => m.name === name);
  const rims = meshes("planter"), soil = meshes("soil"), hedges = meshes("hedge");
  const rows = meshes("hedge-leaves"), vines = meshes("vine-leaves");
  assert.ok(rows.length >= 36 && rows.length <= 45, "Unexpected hedge batch count");
  for (const m of rows) {
    m.geometry.computeBoundingBox();
    const size = m.geometry.boundingBox.getSize(new Vector3());
    assert.ok(size.y > .5 && Math.max(size.x, size.z) < 3.1, "Missing or oversized leaf group");
  }
  assert.equal(vines.length, 2, "Missing planted tub");
  const planting = [...hedges, ...rows];
  let triangles = 0;
  for (const m of [...planting, ...vines]) {
    const geo = m.geometry;
    triangles += (geo.index?.count ?? geo.attributes.position.count) / 3;
  }
  // The previous rows alone cost 144 rounded boxes and 432 spheres.
  assert.ok(triangles <= 144 * 300 + 432 * 140, "Planting geometry grew beyond the prior row budget");
  for (const m of vines) {
    m.geometry.computeBoundingBox();
    const { min, max } = m.geometry.boundingBox;
    assert.ok(min.x > -1.09 && max.x < -.60, "Vine reaches house or walk");
    assert.ok(max.y - min.y > 2.3, "Missing trained growth");
  }
  let ends = 0, soilLeaks = 0, hedgeLeaks = 0;
  for (const rim of rims) {
    // A transverse return now also sits by the bench near d=0.
    const axis = rim.userData.bedAxis;
    assert.ok(axis === "x" || axis === "z", "Missing planter axis");
    const across = axis === "z", side = across ? "x" : "z";
    rim.geometry.computeBoundingBox();
    const { x: width, z: depth, y: height } = rim.geometry.boundingBox.getSize(new Vector3());
    const length = across ? depth : width;
    for (const sign of [-1, 1]) {
      if (rims.some(other => other !== rim && other.position[side] === rim.position[side]
        && Math.abs((other.position[axis] - rim.position[axis]) * sign - length) < .02)) continue;
      ends++;
      for (const offset of [-.18, 0, .18]) for (const below of [.001, .005, .01, .02]) {
        const origin = rim.position.clone();
        origin[axis] += sign * (length / 2 + .08);
        origin[side] += offset;
        origin.y += height / 2 - below;
        const direction = new Vector3();
        direction[axis] = -sign;
        const ray = new Raycaster(origin, direction, 0, .25);
        const wall = ray.intersectObject(rim)[0]?.distance;
        assert.ok(wall, "No white planter face");
        if (ray.intersectObjects(soil)[0]?.distance < wall) soilLeaks++;
        if (ray.intersectObjects(planting)[0]?.distance < wall) hedgeLeaks++;
      }
    }
  }
  console.log({sections:rims.length, ends, soilLeaks, hedgeLeaks, triangles});
  assert.equal(ends, 26); // Ten original beds, the return and both sides of the timber gate.
  assert.equal(hedges.length, rims.length);
  assert.equal(soil.length, rims.length + 2); // Two separate vine tubs.
  assert.equal(soilLeaks + hedgeLeaks, 0, "Planting crossed a rounded Eva return");
} finally {
  await server.close();
}
