// Run against the local Vite server. Exercise Base families without starting a second renderer.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const url = process.env.PILOT_BASE || "http://127.0.0.1:4858";

async function inspect(region) {
  const { Box3, Scene, Vector3, Matrix4, Raycaster } = await import("/node_modules/.vite/deps/three.js");
  const { default: map } = await import("/public/map/skeleton.json");
  const build = region === "coast" ? (await import("/src/pilot/areas/P2/index.ts")).buildCoast
    : region === "eva" ? (await import("/src/pilot/areas/E2/index.ts")).buildEva
    : (await import("/src/pilot/areas/J2/index.ts")).buildJorge;
  const world = await build(new Scene());
  const { group, base, walkable } = world;
  if (region === "coast") {
    const { extendGround } = await import("/src/pilot/baseGround.ts");
    await extendGround(region, world);
    base.leave();
  }
  const check = (ok, label) => { if (!ok) throw Error(region + " " + label); };
  const named = name => group.getObjectsByProperty("name", name);
  const treeGroup = region === "coast" ? "coast-backdrop-trees" : "seaward-lane-trees";
  const seaY = (await import("/data/main_pool.json")).levels.seafront.sea;
  const verge = named("barraka-front-shrubs")[0]?.children.filter(o =>
    o.name === "beach-agave" || o.name === "loose-shrub") ?? [];
  const report = { region };
  for (let mount = 0; mount < 2; mount++) {
    check(!named(treeGroup).length && !named("barraka-dining").length, "rollback");
    const centres = [];
    await base.mount();
    await base.mount();
    group.updateMatrixWorld(true);
    check(named(treeGroup).length === 1, "tree owner");
    const feet = new Set();
    const m = new Matrix4();
    for (const mesh of named(treeGroup)[0].children) {
      for (let i = 0; i < mesh.count; i++) {
        mesh.getMatrixAt(i, m);
        const { x, y, z } = new Vector3().setFromMatrixPosition(m.premultiply(mesh.matrixWorld));
        if (region === "coast") check(y > seaY, "submerged tree " + [x, y, z]);
        feet.add([x.toFixed(2), z.toFixed(2)].join(","));
        check(!walkable(x, z), "tree on a route " + [x, z]);
      }
    }
    report.feet = [...feet].sort();
    if (region === "coast") {
      const { ring, buildingId } = map.seafront.restaurant;
      const { lounge } = await import("/data/barraka_frontage.json");
      const { beachGate } = await import("/src/seafront-fence.ts");
      const { beachViews } = await import("/src/pilot/areas/B3/views.ts");
      check(named(buildingId).length === 1 && named("barraka-door").length === 1, "shell or door");
      check(named("barraka-ne-window").length === 9 && named("barraka-slot-vent").length === 2, "openings");
      check(!walkable(...beachGate.at) && !walkable(30, 109), "private gate or restaurant");
      for (const { id, x, z } of beachViews) check(walkable(x, z) && !base.blocked(x, z), id);
      // Static batching hides source meshes but keeps their transforms. Test
      // the actual piece bounds, not the combined batch or just the centres.
      const dining = named("barraka-dining")[0].children.filter(o => o.name.startsWith("barraka-seat-"));
      const seating = named(lounge.id)[0].children.filter(o => o.name.startsWith(lounge.id + "-"));
      const plants = verge.filter(o => o.visible);
      check(plants.length > 0 && verge.length - plants.length === 4, "unexpected verge suppression");
      const bounds = new Map([...dining, ...seating, ...plants].map(o => [o, new Box3().setFromObject(o, true)]));
      const label = o => o.name + " at " + o.position.toArray().map(v => v.toFixed(2));
      // Test the unbatched source positions against the actual #791 player
      // floor too. A closed deck can hide a missing furniture footprint.
      for (const piece of [...dining, ...seating]) {
        const { x, z } = piece.getWorldPosition(new Vector3());
        centres.push([x, z, label(piece)]);
      }
      check(centres.length === 52, "missing dining or lounge pieces " + centres.length);
      const leaks = centres.filter(([x, z]) => !base.blocked(x, z) || world.walkable(x, z));
      check(!leaks.length, leaks.length + " walk-through pieces: " + leaks.map(p => p[2]).join(", "));
      const overlaps = [];
      for (const [left, right] of [[dining, seating], [[...dining, ...seating], plants]]) {
        for (const a of left) for (const b of right) {
          if (bounds.get(a).intersectsBox(bounds.get(b))) overlaps.push(label(a) + " meets " + label(b));
        }
      }
      check(!overlaps.length, overlaps.join("\n"));
      check(named("barraka-seat-table").length === 13 && named("barraka-seat-chair").length === 25, "dining");
      check(named(lounge.id + "-pot").length === 3 && named(lounge.id + "-sofa").length === 2, "lounge");
      check(named(lounge.rope.id)[0].children.length === 13, "rope posts and swags");
      const rails = named("barraka-terrace-rail");
      check(rails.length === 4, "one run per exposed edge");
      const deck = named("barraka-deck").find(o => o.isMesh);
      const ray = new Raycaster(new Vector3(), new Vector3(0, -1, 0));
      let worst = 0, posts = 0;
      for (const rail of rails) for (const post of rail.children.slice(2)) {
        const p = post.getWorldPosition(new Vector3());
        check(base.blocked(p.x, p.z), "unblocked rail");
        // Sample 1 cm inside the edge to avoid missing the boundary triangle.
        ray.ray.origin.set(p.x + (38 - p.x) * .001, 20, p.z + (124 - p.z) * .001);
        const hit = ray.intersectObject(deck)[0];
        check(hit, "missing deck at " + p.toArray());
        worst = Math.max(worst, Math.abs(p.y - .46 - hit.point.y));
        posts++;
      }
      report.maxRailGap = worst;
      report.posts = posts;
      check(worst < .02, "rail support " + worst);
      const { barrakaSections } = await import("/src/barraka-boardwalk.ts");
      for (const {a, b, left} of barrakaSections()) {
        for (let j = -10; j <= 10; j++) for (let i = 0; i <= 200; i++) {
          const side = j / 10;
          const [x, z] = a.map((v,k) => v + (b[k]-v)*i/200 + side*(left[k]-v));
          check(!base.blocked(x,z), "blocked aisle " + [x,z]);
        }
      }
      const { points, width } = map.seafront.paseo;
      for (let i = 1; i < points.length; i++) {
        const [x, z] = points[i-1], [u, v] = points[i];
        if (Math.max(x,u) < 0 || Math.min(x,u) > 45) continue;
        const dx = u-x, dz = v-z, length = Math.hypot(dx, dz);
        for (let j = -10; j <= 10; j++) for (let k = 0; k <= 200; k++) {
          const offset = j * width / (20 * length);
          const a = x + dx*k/200 - dz*offset, b = z + dz*k/200 + dx*offset;
          check(!base.blocked(a,b), "blocked paseo " + [a,b]);
        }
      }
      check(base.blocked(40, 119), "sand access behind rail");
      const runs = rails.map(rail => [-1, 1].map(sign => {
        const half = rail.children[0].geometry.parameters.width / 2;
        const p = rail.localToWorld(new Vector3(sign * half, 0, 0));
        return [p.x,p.z];
      }));
      for (const line of [...runs, lounge.rope.posts]) {
        for (let i = 1; i < line.length; i++) {
          const [x,z] = line[i-1], [u,v] = line[i];
          for (let j = 0; j <= 100; j++) {
            const a = x + (u-x)*j/100, b = z + (v-z)*j/100;
            check(base.blocked(a,b), "leak " + [a,b]);
          }
        }
      }
      check(!base.blocked(...ring[1]), "unrelated collision");
    }
    base.leave();
    for (const [x, z, name] of centres) {
      check(!base.blocked(x, z) && world.walkable(x, z), "stale footprint " + name);
    }
    if (centres.length) report.pieces = centres.length;
    check(verge.every(o => o.visible), "verge not restored after lounge removal");
    check(!base.blocked(...map.seafront.restaurant.terrace[2]), "stale collision");
  }
  return report;
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE, args: ["--no-sandbox"] });
  try {
    for (const touch of [false, true]) {
      const page = await browser.newPage({ viewport: touch ? {width:390,height:844} : {width:900,height:600}, hasTouch:touch });
      await page.route("**/coast-test", r => r.fulfill({contentType:"text/html", body:"<!DOCTYPE html>"}));
      await page.goto(url + "/coast-test");
      const errors = [];
      page.on("pageerror", e => errors.push(e.message));
      page.on("console", m => { if (m.text().includes("Afterlight kept authored")) errors.push(m.text()); });
      for (const region of ["coast","eva","jorge"]) {
        const report = await page.evaluate(inspect, region);
        console.log(touch ? "touch" : "desktop", report);
        assert.deepEqual(errors, []);
        assert.deepEqual(report.feet, (region === "coast" ? [
          "-289.80,278.10","-277.80,280.10","-283.80,280.10","-295.80,307.10",
          "88.20,30.10","73.20,48.10","69.20,53.10","93.20,21.10",
        ] : ["-90.41,122.31","-73.47,112.15","-84.89,90.30","-86.19,122.30"]).sort());
      }
      await page.close();
    }
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
