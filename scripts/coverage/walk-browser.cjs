// Vite only. Use the actual linking strips and MP2 transform, including their revisions.
async function sites() {
  const { joins } = await import("/src/pilot/joins.ts");
  const { toWorld } = await import("/src/pilot/util/geom.ts");
  const { at, doorway, local } = await import("/src/pilot/areas/MP2/plan.ts");
  const { coastalGate } = await import("/src/coastal-gate.ts");
  const base = await fetch("/map/skeleton.json").then(r => r.json());
  // Intersection with the mapped Patricia axis, not just the end of the paving.
  const [p, q] = base.streets.find(s => s.id === "patricia").points.map(pt => local(...pt));
  const station = p[0] - p[1] * (q[0] - p[0]) / (q[1] - p[1]);
  const threshold = (doorway.along[0] + doorway.along[1]) / 2;
  const [a, b] = coastalGate.points;
  const span = Math.hypot(a[0] - b[0], a[1] - b[1]);
  const side = d => [(a[0] + b[0]) / 2 + d * (b[1] - a[1]) / span,
    (a[1] + b[1]) / 2 - d * (b[0] - a[0]) / span];
  return {
    joins: joins.map(j => ({
      regions: [j.a, j.b],
      points: [-1.5, 1.5].map(d => toWorld(j.frame, j.cross + d, 0)),
    })),
    silvia: [at(28, 0), at(station, 0)],
    threshold: [at(threshold, 0), at(threshold, doorway.across[1])],
    dali: [side(1.55), side(-1.55)],
  };
}

// Executed in the page. Never call teleport, update, walkOver or change world state.
// Sample every animation frame, even during the built-in loading veil.
async function observe() {
  const T = await import("/node_modules/three/build/three.module.js");
  const app = window.__pilot;
  // Named camera + hidden HUD freezes the visitor for stills in main.ts.
  if (document.body.classList.contains("nohud") || document.querySelector("#hud").hidden ||
      !document.querySelector("#title").hidden || !document.querySelector("#panel").hidden)
    throw Error("Visitor controls disabled. Refusing to report false stalls.");
  const ray = new T.Raycaster(new T.Vector3(), new T.Vector3(0, -1, 0), 0, 0.6);
  const round = x => Math.round(x * 10000) / 10000;
  const origin = performance.now();
  function sample() {
    const { player, region, world, camera, moving } = app;
    const { x, z, y } = player;
    const floor = world.groundY(x, z);
    ray.ray.origin.set(x, floor + 0.3, z);
    // Only opaque, visible, upward-facing triangles near the player's feet count.
    // This is a surface diagnostic, not a material or placement verdict.
    const hits = [];
    world.group.traverseVisible(o => {
      if (o.isMesh && o.layers.test(camera.layers)) o.raycast(ray, hits);
    });
    const hit = hits.filter(h => {
      const m = Array.isArray(h.object.material) ? h.object.material[h.face.materialIndex] : h.object.material;
      return m?.visible && m.colorWrite && m.opacity >= 0.95 &&
        h.face.normal.clone().transformDirection(h.object.matrixWorld).y > 0.5;
    }).sort((a, b) => Math.abs(a.point.y - floor) - Math.abs(b.point.y - floor))[0];
    return { ms: Math.round(performance.now() - origin), frame: app.frames,
      x: round(x), z: round(z), y: round(y), region, moving,
      walkable: world.walkable(x, z), floor: round(floor), surface: world.surfaceAt(x, z),
      support: hit ? round(hit.point.y) : null, mesh: hit?.object.name || null };
  }

  window.walkProbe = { sample };
  return { start: window.walkProbe.sample(), yaw: app.player.yaw * 180 / Math.PI,
    fov: app.camera.fov, camera: app.camera.position.toArray() };
}

// Executed in the page, separately testable with recorded animation samples.
function driveLeg([code, target, targetRegion, limit]) {
  const { sample } = window.walkProbe;
  const app = window.__pilot;
  return new Promise((resolve, reject) => {
    const trace = [sample()];
    const distance = s => Math.hypot(target[0] - s.x, target[1] - s.z);
    let lastFrame = trace[0].frame, activeFrames = 0;
    let best = distance(trace[0]), stalled = 0, settling = 0, reason;
    const key = type => window.dispatchEvent(new KeyboardEvent(type, { code }));
    function tick() {
      try {
        const s = sample();
        trace.push(s);
        // The veil may keep animation callbacks running for many seconds
        // while main.ts suspends player updates. Keep every sample as evidence.
        if (s.moving || s.frame === lastFrame) return requestAnimationFrame(tick);
        lastFrame = s.frame;
        if (!reason) {
          activeFrames++;
          const d = distance(s);
          if (d < best - 0.01) { best = d; stalled = 0; }
          else stalled++;
          if (d < 0.18 && s.region === targetRegion) reason = "arrived";
          else if (stalled >= 12) reason = "stalled";
          else if (activeFrames >= limit) reason = "limit";
          if (reason) key("keyup");
        }
        if (reason && (++settling > 45 || app.player.speed < 0.01))
          return resolve({ trace, reason, code, activeFrames });
        requestAnimationFrame(tick);
      } catch (e) { key("keyup"); reject(e); }
    }
    key("keydown");
    requestAnimationFrame(tick);
  });
}

const cameras = { elena: "MP2R", eva: "E2", jorge: "J2A", coast: "P2" };
async function attempt(page, url, edge, back, captures) {
  const [start, target] = back ? [...edge.points].reverse() : edge.points;
  const [region, end] = back ? [...edge.regions].reverse() : edge.regions;
  const yaw = Math.atan2(target[0] - start[0], start[1] - target[1]) * 180 / Math.PI;
  const pose = [...start, yaw, -12].map(x => x.toFixed(5)).join(",");
  const replay = '/afterlight?cam=' + cameras[region] + '&pose=' + pose + '&hud=1&autostart=1&q=performance&t=midday';
  console.log("Replaying", edge.id, back ? "reverse" : "forward", replay);
  await page.goto(url + replay, { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => {
    const error = document.querySelector("#fatal");
    if (error && !error.hidden) throw Error(error.textContent);
    return window.__pilot?.frames > 1 && !window.__pilot.moving;
  });
  const actual = await page.evaluate(observe);
  const s = actual.start;
  const meta = { replay, actual };
  console.log("Camera", actual.camera, "floor", s.floor, "support", s.support);
  if (s.region !== region || !s.walkable || Math.hypot(start[0] - s.x, start[1] - s.z) > 0.02 ||
      Math.cos((actual.yaw - yaw) * Math.PI / 180) < 0.9999)
    return { ...meta, trace: [], reason: "entry-unavailable" };
  const capture = async label => {
    if (captures) await page.screenshot({ path: captures + "/" + edge.id.split(":").pop() +
      (back ? "-reverse-" : "-forward-") + label + ".jpg", quality: 88 });
  };
  await capture("entry");
  const limit = Math.ceil(Math.hypot(start[0] - target[0], start[1] - target[1]) * 150 + 100);
  const leg = (...args) => page.evaluate(driveLeg, args);
  const result = await leg("KeyW", target, end, limit);
  await capture("exit");
  // Back away from a stop too. Dalí's automatic gate depends on facing, so its
  // opposite approach is a fresh, explicitly separate walk.
  if (edge.id !== "walk:dali-gate") {
    const retreat = await leg("KeyS", start, region, limit);
    const canStandAtTarget = await page.evaluate(([x, z]) => window.__pilot.world.walkable(x, z), target);
    return { ...meta, ...result, retreat, canStandAtTarget };
  }
  return { ...meta, ...result };
}

module.exports = { sites, attempt, driveLeg };
