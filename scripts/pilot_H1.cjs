// Compare the same passage poses on two Vite revisions. Output stays outside Git.
// PILOT_BASE=http://localhost:3000 node scripts/pilot_H1.cjs /tmp/h1
const { chromium } = require("playwright");
const fs = require("node:fs");
const assert = require("node:assert/strict");
const out = process.argv[2] || "/tmp/h1";
const base = process.env.PILOT_BASE || "http://localhost:4731";
const northReview = process.env.NORTH_REVIEW === "1";
const route = northReview ? "/afterlight" : "/pilot.html";
const quality = process.env.QUALITY || "performance";
const phone = process.env.PHONE === "1";
const viewport = phone ? { width: 390, height: 844 } : process.env.PATIO === "1" ? { width: 1024, height: 458 } : { width: 360, height: 480 };
// Poses use [first coordinate, second coordinate, yaw, pitch, eye height] in metres and degrees.
// The south reverse poses repeat walk 27 frames 008, 011 and 013. The survey fits supplement
// the original named cameras, which retain their hero settings.
const worldViews = {
  ...(northReview ? {
    // Supplemental sightlines for submerged treads on both ladders.
    southFront: [-177.87,23.68,0,-54,1.62],
    eastFront: [-172.62,17.95,356,-49,1.62],
    southAngle: [-177.87,23.75,0,-43,1.05],
    eastAngle: [-172.32,17.98,345,-39,1.05],
  } : {}),
  // North Pool. IMG_2205 pump and turf, IMG_2204 ladders, IMG_3169 gate.
  // Diagnostic poses at walking height and low down, not solved camera matches.
  pumpHatch: [-168.45, 18.95, 305, -42, 1.35],
  deckLow: [-169.12, 20.48, 285, -12, .45],
  ladderEast: [-171.76, 16.25, 201, -32, .88],
  ladderSouth: [-179.96, 25.58, 42, -26, .80],
  // Standing checks from the actual North Pool circuit (frames 29, 34, 27 at 1 fps).
  showerPair: [-181.05, 18.59, 33, -5, 1.62],
  northRow: [-173.77, 14.33, 350, 4, 1.62],
  // Left pan from the same standing mark includes the alley canopy and outboard shutter bank.
  northPier: [-173.77, 14.33, 316, 5, 1.62],
  westReturn: [-182.98, 21.72, 343, 6, 1.62],
  westSteps: [-182.98, 21.72, 302, -2, 1.62],
  gateReturn: [-170.05, 20.85, 124, -9, 1.62],
  lawnClear: [-151.48664282804893, 61.3392281677004, 264, -11, 1.62],
  cover2342: [-151.48664282804893, 61.3392281677004, 269, -26, 1.62],
  garden2196: [-152.2, 59.1, 344, -18, 1.62],
  gardenCap: [-152.2, 59.1, 338, 0, 1.62],
  gardenWide: [-151.771, 60.997, 335.95, -2.1, 1.62],
  gardenFit: [-151.660, 61.321, 336.44, -2.23, 1.62],
  gardenLow: [-151.952, 56.786, 337, -19, .88],
  gardenRight: [-151.267, 56.959, 319, -33, 1.62],
  lawnSign: [-152.2, 59.1, 240, 0, 1.62],
  gardenLampLow: [-153.15, 58.15, 126, -27, .88],
  gardenLampSide: [-151.8, 56.7, 205, -23, .88],
  junction2800: [-142.84216, 51.30642, 259.20592, -19.59359, 1.62],
  southBed: [-145.71683, 51.59699, 149.77, -16, 1.62],
  southLow: [-145.71683, 51.59699, 149.77, -8, 0.88],
  southTurn: [-145.06423, 52.71707, 104.48, -16, 1.62],
  southEast: [-144.807095, 52.56016, 65.2534, -16, 1.62],
};
// GATE local metres, negative along the path towards the pool.
// IMG_3169 and 3170 inform the reverse views. These are estimated
// walking positions under the ordinary H1 sun, not solved photo poses.
const gateViews = {
  ...(process.env.PATIO === "1" ? {
    stair: [-5.15,.28,185,-22,1.14],
    // IMG_3170 curved gate bed, IMG_3167 lawn side, IMG_3169 yucca.
    hedge: [-2.34,.68,235,-4,1.35],
    patioLeaves: [-6.93,7.83,147,-13,1.29],
    yucca: [-10.6,1.05,163,27,1.62],
  } : {}),
  forkReturn: [-10.3, 0, 151, -8, 1.62],
  coverFar: [-8.4, -.28, 133, -38, 1.62],
  coverNear: [-4.8, .24, 130, -34, .88],
  flowerLow: [-4.1, -.15, 292, -14, .65],
};
const rampViews = {
  near2540: [-4, -.37, 239, -11, 1.62],
  down2265: [4.24, -.11, 57.61, -13.57, 1.62],
  fit2539: [-6.02, -.25, 244.41, -10.77, 1.62],
  fit2540: [-3.92, -.21, 243.25, -13.12, 1.62],
};
const views = {
  NP5: null, NP6: null, NP7: null,
  H1: null, H2: null, H3: null, H6: null, H7: null, H8: null, H10: null, H11: null, H12: null,
  H14: null, H17: null, H21: null, H22: null,
  ...gateViews,
  ...worldViews,
  ...rampViews,
  // Remaining poses are local to WALK.
  westLeft: [7, -.48, 240.29, 0],
  westRight: [7, .48, 240.29, 0],
  H9: null, // IMG_2537 from the opposing recess at its native 62 degrees.
  reverse: [8.65, 0, 60.29, -10],
  threshold: [1.9, 0.36, 301, -19],
  paving: [1.68, 0, 240.29, -54],
  archStanding: [6, 0, 240.29, 4], // IMG_2202, compare at walking height too.
  arch: [6, 0, 240.29, 4, 0.95],
  ceiling: [1.75, 0, 240.29, 40],
  approach: [-1.35, 0, 240.29, -6],
  return: [10.2, 0, 60.29, -5],
};
// NORTH_SWEEP=1 adds two fixed-foot pans to the selected stills. These are
// sparse wind samples, not frame-rate or continuous movement evidence.
// Opt-in rotations preserve the original hero position, lighting and field of view.
const detailAngles = {
  H8root: { hero: "H8", yaw: 111, pitch: -17 },
  H10floor: { hero: "H10", yaw: 330, pitch: -34 },
  H6pilot: { hero: "H6", yaw: 330, pitch: 0, x: -152.5, z: 40.9, fov: 62 },
};
// Each pan gets its own exposure reset at the first mark only.
const sweeps = {};
// Fixed feet and lens. Only simulation time advances between these samples.
if (process.env.WATER_SWEEP === "1") {
  const [x, z] = worldViews.ladderEast;
  for (let i = 0; i < 4; i++) {
    sweeps["eastTreads" + i] = { pose: [x, z, 272, -52, .88], index: i };
  }
}
if (process.env.NORTH_SWEEP === "1") {
  for (const [name, from, to] of [
    ["north", worldViews.northPier, worldViews.northRow],
    ["west", worldViews.westReturn, worldViews.westSteps],
  ]) {
    assert.deepEqual(from.slice(0, 2), to.slice(0, 2));
    for (let i = 0; i <= 16; i++) {
      const id = name + "Pan" + String(i).padStart(2, "0");
      const u = (1 - Math.cos(Math.PI * i / 16)) / 2;
      const pose = from.map((v, k) => v + u * (to[k] - v));
      sweeps[id] = { pose, index: i };
    }
  }
}
(async () => {
  fs.mkdirSync(out, { recursive: true });
  if (fs.existsSync(out + "/frames.json")) throw Error("Choose a new output directory for each completed comparison");
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/chromium",
    args: process.env.MESA === "1"
      ? ["--use-gl=angle", "--use-angle=gl-egl", "--ignore-gpu-blocklist", "--disable-software-rasterizer"]
      : ["--no-sandbox", "--enable-unsafe-swiftshader"],
  });
  const frames = [], errors = [];
  try {
    const openView = async time => {
      const page = await browser.newPage({ viewport, isMobile: phone, hasTouch: phone });
      page.on("pageerror", e => errors.push(e.message));
      page.on("console", m => { if (/Shader Error|CONTEXT_LOST/.test(m.text())) errors.push(m.text()); });
      await page.addInitScript(() => {
        const raf = window.requestAnimationFrame.bind(window);
        window.requestAnimationFrame = fn => window.__pilot?.frames && fn.name === "loop" ? 0 : raf(fn);
      });
      await page.goto(base + route + "?cam=H1&hud=0&q=" + quality + "&t=" + time, { timeout: 180000 });
      await page.waitForFunction(() => window.__pilot?.frames > 0, undefined, { timeout: Number(process.env.PILOT_READY_TIMEOUT_MS || 240000) });
      return page;
    };
    let page;
    for (const time of (process.env.TIMES || "midday,golden").split(",")) {
      // The approved North Pool run switched light in the same scene.
      // Other capture callers still get a fresh page for each light.
      if (!page) page = await openView(time);
      else await page.locator("#s-time").selectOption(time, { force: true });
      const stills = (process.env.VIEWS ?? Object.keys(views).join(",")).split(",").filter(Boolean);
      const selected = [...stills, ...Object.keys(sweeps)];
      assert(selected.length, "No views selected");
      for (const id of selected) {
        const pan = sweeps[id];
        const angle = Object.hasOwn(detailAngles, id) ? detailAngles[id] : undefined;
        assert(pan || angle || Object.hasOwn(views, id));
        const { jpeg, ...row } = await page.evaluate(async ({ id, angle, pose, gate, near, junction, index, profile }) => {
          const { findHero } = await import("/src/pilot/area.ts");
          const { G } = await import("/src/pilot/render/globals.ts");
          const { WALK, RAMP, GATE } = await import("/src/pilot/scene/site.ts");
          const { toWorld } = await import("/src/pilot/util/geom.ts");
          const { goHero, player, camera, pipeline, scene, store, world } = window.__pilot;
          const h = findHero(near ? "H3" : junction ? "H12" : pose ? "H1" : (angle?.hero ?? id));
          if (!h) throw Error("Missing lighting reference for " + id);
          const fovs = { stair: 59, hedge: 46, patioLeaves: 44, yucca: 57, down2265: 74, gardenFit: 56, junction2800: 2 * Math.atan(800 / 1235) * 180 / Math.PI };
          camera.fov = angle?.fov ?? fovs[id] ?? (near ? 62 : h.fov);
          camera.updateProjectionMatrix();
          if (!index) goHero(h);
          if (angle) {
            if (angle.x != null) {
              if (!world.walkable(angle.x,angle.z)) throw Error(id + " outside walkable space");
              player.teleport(angle.x,angle.z,angle.yaw,angle.pitch);
              window.__pilot.updateSections();
            }
            player.yaw = angle.yaw * Math.PI / 180;
            player.pitch = angle.pitch * Math.PI / 180;
          }
          if (pose) {
            const [a, c, yaw, pitch, eye = 1.62] = pose;
            const [x, z] = junction ? [a, c] : toWorld(gate ? GATE : near ? RAMP : WALK, a, c);
            if (!world.walkable(x, z)) throw Error(id + " outside walkable space");
            player.teleport(x, z, yaw, pitch, world.groundY(x, z) + eye);
          }
          if (junction || near || gate) {
            if (window.__pilot.updateSections) window.__pilot.updateSections();
            else if (world.sections?.update(player.x,player.z,false)) pipeline.renderer.shadowMap.needsUpdate = true;
          }
          player.apply(camera, 0, 0);
          scene.children.find(o => o.renderOrder === -1000).position.copy(camera.position);
          const seconds = 5 + (index ?? 0) * .5;
          G.uTime.value = seconds;
          if (!index) pipeline.exposure.reset();
          const gl = pipeline.renderer.getContext();
          // Count the main camera after culling and LOD selection. Exclude
          // shadow and postprocess passes, which use different cameras.
          const { renderer } = pipeline;
          const submit = renderer.renderBufferDirect;
          const totals = { triangles: 0, calls: 0, foliageTriangles: 0, foliageCalls: 0 };
          if (profile) {
            const names = new Set(["elena-gate-hedge", "leaves", "hedge-leaves", "bougainvillea", "flowers"]);
            renderer.renderBufferDirect = function (view, root, geometry, material, mesh, group) {
              if (view !== camera) return submit.apply(this, arguments);
              // Read actual primitive counts. Points and lines can add
              // draws without submitting any triangles.
              const info = renderer.info.render;
              const before = info.triangles, callsBefore = info.calls;
              const result = submit.apply(this, arguments);
              const triangles = info.triangles - before, calls = info.calls - callsBefore;
              totals.triangles += triangles;
              totals.calls += calls;
              if (mesh.isInstancedMesh && mesh.parent?.name === "foliage" && names.has(mesh.name)) {
                totals.foliageTriangles += triangles;
                totals.foliageCalls += calls;
              }
              return result;
            };
          }
          try {
            pipeline.render(scene, camera, { time: seconds, dt: index ? .5 : 1 / 60 });
          } finally {
            if (profile) renderer.renderBufferDirect = submit;
          }
          gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
          if (gl.isContextLost()) throw Error("WebGL context lost");
          return { id, ...(profile ? { totals } : {}), ...(index === undefined ? {} : { seconds, wind: G.uWind.value }), time: store.value.time, quality: store.value.quality,
            xyz: camera.position.toArray(), yaw: player.yaw * 180 / Math.PI,
            pitch: player.pitch * 180 / Math.PI, fov: camera.fov,
            jpeg: gl.canvas.toDataURL("image/jpeg", 0.94).split(",")[1] };
        }, { id, angle, profile: process.env.FOLIAGE_STATS === "1", pose: pan?.pose ?? views[id], index: pan?.index, gate: Object.hasOwn(gateViews, id), near: Object.hasOwn(rampViews, id), junction: !!pan || Object.hasOwn(worldViews, id) });
        assert.equal(row.time, time);
        assert.equal(row.quality, quality);
        assert.deepEqual(errors, []);
        const bytes = Buffer.from(jpeg, "base64");
        assert(bytes.length > 4000, "empty capture " + id);
        fs.writeFileSync(out + "/" + id + "-" + time + ".jpg", bytes);
        frames.push(row);
        // Partial manifests are for resuming review only. Write frames.json only after both
        // presets (or all explicitly requested presets) finish without rendering errors.
        fs.writeFileSync(out + "/frames.partial.json", JSON.stringify(frames, null, 2) + "\n");
        console.log(id, time);
      }
      if (!northReview) {
        await page.close();
        page = undefined;
      }
    }
    if (page) await page.close();
    fs.writeFileSync(out + "/frames.json", JSON.stringify({ browser: browser.version(), viewport, frames }, null, 2) + "\n");
    fs.unlinkSync(out + "/frames.partial.json");
  } finally {
    await browser.close();
  }
})();
