// Check the active scene, including local transforms, without paying for a GPU frame.
// PILOT_BASE=http://localhost:4749 node scripts/check_street_lanterns.cjs
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const base = process.env.PILOT_BASE || "http://localhost:4749";
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/chromium" });
  try {
    const page = await browser.newPage();
    await page.goto(base + "/photos-ref/manifest.json");
    for (const [region, count] of Object.entries({ elena: 18, eva: 4, jorge: 5, coast: 0 })) {
      const result = await page.evaluate(async region => {
        const { Scene, Raycaster, Matrix4, Vector3 } = await import("/node_modules/three/build/three.module.js");
        const scene = new Scene();
        const world = region === "elena" ? await (await import("/src/pilot/scene/world.ts")).buildWorld(scene, () => {}, (await import("/src/pilot/config.ts")).PRESETS.performance)
          : region === "eva" ? await (await import("/src/pilot/areas/E2/index.ts")).buildEva(scene)
          : region === "jorge" ? await (await import("/src/pilot/areas/J2/index.ts")).buildJorge(scene)
          : await (await import("/src/pilot/areas/P2/index.ts")).buildCoast(scene);
        const g = world.group;
        g.updateMatrixWorld(true);
        const batches = [], surfaces = [], old = [], modern = [];
        g.traverse(o => {
          if (o.name === "street-lanterns") batches.push(o);
          if (o.userData.lanternPost) old.push(o.name);
          if (/^(paseo-white-lamp-|dali-seaward-lamp)/.test(o.name)) modern.push(o.name);
          if (o.isMesh && !o.isInstancedMesh && o.visible) surfaces.push(o);
        });
        const rows = [];
        for (const b of batches) {
          const posts = b.children[0];
          const triangles = b.children.reduce((n,m) => n + (m.geometry.index ?? m.geometry.attributes.position).count/3, 0);
          for (let i=0; i<posts.count; i++) {
            const matrix = new Matrix4();
            posts.getMatrixAt(i,matrix);
            const id = posts.userData.partIds[i].split(":")[0];
            const p = new Vector3().setFromMatrixPosition(matrix.clone().premultiply(posts.matrixWorld));
            const hits = new Raycaster(p.clone().add(new Vector3(0,0.4,0)), new Vector3(0,-1,0),0,1.5)
              .intersectObjects(surfaces,false).slice(0,5).map(h => [h.object.name, +(h.point.y-p.y).toFixed(4)]);
            const parts = b.children.map(m => {
              const part = new Matrix4();
              m.getMatrixAt(i,part);
              if (!part.equals(matrix)) throw Error("Detached part " + id);
              return m.userData.partIds[i];
            });
            rows.push({id, xyz:p.toArray(), hits, triangles, parts, walkable:world.walkable(p.x,p.z)});
          }
        }
        return {region, rows, old, modern};
      }, region);
      console.log(JSON.stringify(result));
      assert.equal(result.rows.length, count);
      assert.equal(new Set(result.rows.map(r => r.id)).size,count);
      assert.deepEqual(result.old,[]);
      if (region === "coast") assert.equal(result.modern.length,5);
      for (const row of result.rows) {
        assert.equal(new Set(row.parts).size,5);
        assert.ok(row.triangles < 2000);
        assert.equal(row.walkable, false, row.id + " intersects the walk");
        assert.ok(row.hits.some(([name, gap]) => !/leaves|hedge/.test(name) && Math.abs(gap) < 0.006),
          row.id + " missing support " + JSON.stringify(row.hits));
      }
    }
  } finally { await browser.close(); }
})();
