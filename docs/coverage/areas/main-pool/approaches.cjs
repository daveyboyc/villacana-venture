// Static samples supplement the physical P2 traces. X3 is the local plan only.
const { chromium } = require("playwright");
const fs = require("node:fs");
async function sample() {
  const b = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
  });
  try {
    const p = await b.newPage();
    p.setDefaultTimeout(600000);
    await p.goto(
      (process.env.PILOT_BASE || "http://localhost:4556") +
        "/photos-ref/manifest.json",
    );
    const result = await p.evaluate(async () => {
      const { Scene } = await import(
        "/node_modules/three/build/three.module.js"
      );
      const { buildCoast } = await import("/src/pilot/areas/P2/index.ts");
      const { buildJorge } = await import("/src/pilot/areas/J2/index.ts");
      const { x3Walk, x3Y } = await import("/src/pilot/areas/X3/plan.ts");
      const { onJoin } = await import("/src/pilot/joins.ts");
      const { poolAccess } = await import("/src/pool-levels.ts");
      const coast = await buildCoast(new Scene());
      const jorge = await buildJorge(new Scene());
      const load = async (path) => (await fetch(path)).json();
      const { anchors } = await load("/data/restaurant_anchor_contract.json");
      const { surfaces } = await load("/data/ground_plan_main_pool.json");
      const { streets } = await load("/map/skeleton.json");
      const paths = {};
      for (const s of poolAccess) paths[s.id] = s.points;
      for (const s of surfaces)
        s.lines?.forEach((pts, i) => (paths[s.id + ":" + i] = pts));
      for (const s of streets)
        if (["guillermo", "picasso-beach-lane"].includes(s.id))
          paths[s.id] = s.points;
      for (const name of ["90miles", "enriques"]) {
        const at = (kind) => {
          const { x, z } = anchors.find(
            (a) => a.id === name + "." + kind,
          ).world;
          return [x, z];
        };
        paths[name + ".entrance"] = [
          at(name === "90miles" ? "balcony" : "terrace"),
          at("entrance"),
        ];
      }
      const regions = {};
      for (const [region, w] of Object.entries({
        coast,
        jorge,
        elena: { walkable: x3Walk, groundY: x3Y },
      })) {
        const sample = ([x, z]) => [
          +x.toFixed(4),
          +z.toFixed(4),
          +w.groundY(x, z).toFixed(4),
          w.walkable(x, z) || onJoin(region, x, z),
        ];
        regions[region] = {};
        for (const [key, points] of Object.entries(paths)) {
          const all = [sample(points[0])];
          for (let i = 1; i < points.length; i++) {
            const [a, b] = points[i - 1],
              dx = points[i][0] - a,
              dz = points[i][1] - b,
              n = Math.ceil(Math.hypot(dx, dz) * 10);
            for (let j = 1; j <= n; j++)
              all.push(sample([a + (dx * j) / n, b + (dz * j) / n]));
          }
          const runs = [];
          for (const row of all) {
            if (runs.at(-1)?.start[3] !== row[3])
              runs.push({ start: row, count: 0 });
            const run = runs.at(-1);
            run.end = row;
            run.count++;
          }
          regions[region][key] = {
            total: all.length,
            allowed: all.filter((r) => r[3]).length,
            runs,
          };
        }
      }
      return { paths, regions };
    });
    const data = {
      version: 1,
      browser: b.version(),
      timestamp: new Date().toISOString(),
      units: ["x", "z", "ground", "walkable"],
      stepMax: 0.1,
      ...result,
    };
    fs.writeFileSync(
      __dirname + "/approaches.json",
      JSON.stringify(data, null, 2) + "\n",
    );
    for (const [region, edges] of Object.entries(data.regions))
      console.log(
        region,
        Object.entries(edges).map(([k, v]) => [k, v.allowed, v.total]),
      );
  } finally {
    await b.close();
  }
}
sample();
