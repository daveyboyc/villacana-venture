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
  const { beachGate } = await import("/src/seafront-fence.ts");
  const { stairFrame, stair } = await import("/src/pilot/areas/NP1/plan.ts");
  const guillermo = base.streets.find(s => s.id === "guillermo").points;
  const leaf = [-1, 1].map(d => beachGate.at.map((v, i) => v + d * beachGate.along[i] * 0.625));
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
    // Jorge's paving stops on the way to this bend (#645).
    guillermo: [guillermo[1], guillermo[2]],
    unconfirmed: [
      { id: "north-pool-gateway-patio", source: "data/raised_terraces.json", issue: 627,
        point: toWorld(stairFrame, stair.run + 0.6, 0) },
    ],
    barriers: [
      { id: "mp2-threshold", access: "restricted", source: "data/middle_pool_lane_frontages.json",
        line: doorway.along.map(s => at(s, doorway.across[1])), inside: at(threshold, doorway.across[1]), insideRadius: 0.5 },
      { id: "dali-gate", access: "unknown", source: "data/coastal_gate.json", line: coastalGate.points },
      { id: "guillermo-beach-gate", access: "restricted", source: "data/seafront_fence.json",
        line: leaf, inside: [-7.3, 131.3], insideRadius: 0.5 },
    ],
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
    const stick = code.startsWith("Touch") && document.querySelector("#stick");
    const key = type => {
      if (!stick) return window.dispatchEvent(new KeyboardEvent(type, { code }));
      // Hold the on-screen stick just short of the edge, which would switch to running.
      const r = stick.getBoundingClientRect(), way = code === "TouchW" ? -1 : 1;
      const touch = new Touch({ identifier: 749, target: stick, clientX: r.left + r.width / 2,
        clientY: r.top + r.height / 2 + way * r.height * 0.45 });
      const down = type === "keydown";
      stick.dispatchEvent(new TouchEvent(down ? "touchstart" : "touchend",
        { bubbles: true, cancelable: true, changedTouches: [touch], touches: down ? [touch] : [] }));
    };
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

// Read-only survey of where each build lets a visitor stand (#749). Executed in the page.
async function openBuilds() {
  const app = window.__pilot;
  const { evaViews } = await import("/src/pilot/areas/E2/views.ts");
  const { jorgeViews } = await import("/src/pilot/areas/J2/views.ts");
  const { coastViews } = await import("/src/pilot/areas/P2/views.ts");
  const { HEROES } = await import("/src/pilot/area.ts");
  const { x3Views } = await import("/src/pilot/areas/X3/views.ts");
  // A camera button only loads the build here. Its position never counts as reached.
  const settled = async region => {
    while (app.region !== region || app.moving) await new Promise(r => setTimeout(r, 200));
  };
  for (const [region, view] of [["eva", evaViews[0]], ["jorge", jorgeViews[0]], ["coast", coastViews[0]]]) {
    if (app.builds()[region]) continue;
    const button = [...document.querySelectorAll("#photo-views button")].find(b => b.querySelector("b").textContent === view.id);
    button.click();
    await settled(region);
  }
  const views = [["elena", HEROES], ["elena", x3Views], ["eva", evaViews], ["jorge", jorgeViews], ["coast", coastViews]]
    .flatMap(([region, list]) => list.map(v => ({ id: v.id, label: v.label, region, point: [v.x, v.z] })));
  // Every build is ready. Stop drawing, which would otherwise share the page's time with the survey.
  window.requestAnimationFrame = () => 0;
  return { views, entry: { region: "elena", view: HEROES[0].id, point: [HEROES[0].x, HEROES[0].z] } };
}

async function surveyBuild([region, step, coarse, box]) {
  const { crossing } = await import("/src/pilot/joins.ts");
  const { walkable, groundY } = window.__pilot.builds()[region];
  // Find the ground on a coarse grid, then measure every block that touches it.
  const block = 2, blocks = new Set(), started = performance.now();
  let i0 = Infinity, k0 = Infinity, i1 = -Infinity, k1 = -Infinity;
  for (let x = box[0]; x <= box[2]; x += coarse) for (let z = box[1]; z <= box[3]; z += coarse) {
    if (!walkable(x, z)) continue;
    const i = Math.floor(x / block), k = Math.floor(z / block);
    for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) blocks.add((i + a) + ":" + (k + b));
    i0 = Math.min(i0, i - 1); i1 = Math.max(i1, i + 1); k0 = Math.min(k0, k - 1); k1 = Math.max(k1, k + 1);
  }
  const per = Math.round(block / step), w = (i1 - i0 + 1) * per, h = (k1 - k0 + 1) * per, x0 = i0 * block, z0 = k0 * block;
  const bits = new Uint8Array(w * h), y = new Int16Array(w * h), cross = [];
  const X = i => x0 + i * step, Z = k => z0 + k * step;
  for (const id of blocks) {
    const [bi, bk] = id.split(":").map(Number);
    for (let k = (bk - k0) * per; k < (bk - k0 + 1) * per; k++) for (let i = (bi - i0) * per; i < (bi - i0 + 1) * per; i++) {
      if (!walkable(X(i), Z(k))) continue;
      const c = k * w + i;
      // The player checks every 8 cm. Test between the spots so a thin barrier still counts.
      bits[c] = 1 | (walkable(X(i + 0.5), Z(k)) ? 2 : 0) | (walkable(X(i), Z(k + 0.5)) ? 4 : 0);
      y[c] = Math.round(groundY(X(i), Z(k)) * 1000);
      const j = crossing(region, X(i), Z(k));
      if (j) cross.push([c, j.to, ...j.spot]);
    }
  }
  // Drawn walls the collision ignores. Slice every tall opaque face a metre above the ground and flag the steps
  // that cross one. Faces under 0.6 m high and instanced copies (leaves, tiles, rails) are left out.
  const { group } = window.__pilot.builds()[region];
  const walls = new Map(), names = [];
  group.updateMatrixWorld(true);
  group.traverseVisible(o => {
    if (!o.isMesh || o.isInstancedMesh || !o.geometry.getAttribute("position")) return;
    const solid = [o.material].flat().every(m => m.visible && m.colorWrite && m.opacity >= 0.95 && !m.alphaTest);
    if (!solid) return;
    const at = o.geometry.getAttribute("position"), index = o.geometry.index, m = o.matrixWorld.elements;
    const count = index ? index.count : at.count, owner = [];
    for (let n = o; n && n !== group; n = n.parent) if (n.name) owner.push(n.name);
    const name = names.push(owner.slice(0, 2).join(" in ") || "unnamed") - 1;
    const v = n => {
      const i = index ? index.getX(n) : n, a = at.getX(i), b = at.getY(i), c = at.getZ(i);
      return [m[0] * a + m[4] * b + m[8] * c + m[12], m[1] * a + m[5] * b + m[9] * c + m[13], m[2] * a + m[6] * b + m[10] * c + m[14]];
    };
    for (let n = 0; n + 2 < count; n += 3) {
      const t = [v(n), v(n + 1), v(n + 2)], ys = t.map(q => q[1]);
      const top = Math.max(...ys), foot = Math.min(...ys);
      if (top - foot < 0.6) continue;
      const mx = (t[0][0] + t[1][0] + t[2][0]) / 3, mz = (t[0][2] + t[1][2] + t[2][2]) / 3;
      if (mx < X(-20) || mx > X(w + 20) || mz < Z(-20) || mz > Z(h + 20)) continue;
      const level = groundY(mx, mz) + 1;
      if (!(foot < level && top > level)) continue;
      const cut = [];
      for (let e = 0; e < 3; e++) {
        const p = t[e], q = t[(e + 1) % 3];
        if ((p[1] < level) === (q[1] < level)) continue;
        const f = (level - p[1]) / (q[1] - p[1]);
        cut.push(p[0] + f * (q[0] - p[0]), p[2] + f * (q[2] - p[2]));
      }
      if (cut.length !== 4) continue;
      const seg = [...cut, name], long = Math.max(1, Math.ceil(Math.hypot(cut[2] - cut[0], cut[3] - cut[1]) * 4)), cells = new Set();
      for (let i = 0; i <= long; i++) cells.add(Math.floor(cut[0] + (cut[2] - cut[0]) * i / long) + ":" + Math.floor(cut[1] + (cut[3] - cut[1]) * i / long));
      for (const key of cells) walls.has(key) ? walls.get(key).push(seg) : walls.set(key, [seg]);
    }
  });
  const turn = (ax, az, bx, bz, cx, cz) => (bx - ax) * (cz - az) - (bz - az) * (cx - ax);
  const wallBetween = (ax, az, bx, bz) => {
    for (const key of new Set([Math.floor(ax) + ":" + Math.floor(az), Math.floor(bx) + ":" + Math.floor(bz)]))
      for (const [px, pz, qx, qz, name] of walls.get(key) || [])
        if (turn(ax, az, bx, bz, px, pz) * turn(ax, az, bx, bz, qx, qz) < 0 && turn(px, pz, qx, qz, ax, az) * turn(px, pz, qx, qz, bx, bz) < 0) return name;
    return -1;
  };
  const through = [];
  for (let c = 0; c < bits.length; c++) if (bits[c] & 1) {
    const x = X(c % w), z = Z(Math.floor(c / w));
    for (const [open, n, dx, dz, flag] of [[2, c + 1, step, 0, 8], [4, c + w, 0, step, 16]]) {
      if (!(bits[c] & open) || !(bits[n] & 1)) continue;
      const name = wallBetween(x, z, x + dx, z + dz);
      if (name >= 0) { bits[c] |= flag; through.push([c, name]); }
    }
  }
  const used = [...new Set(through.map(t => t[1]))];
  const pack = bytes => {
    let s = "";
    for (let i = 0; i < bytes.length; i += 32768) s += String.fromCharCode(...bytes.subarray(i, i + 32768));
    return btoa(s);
  };
  return { x0, z0, w, h, bits: pack(bits), y: pack(new Uint8Array(y.buffer)), cross,
    through: through.map(([c, n]) => [c, used.indexOf(n)]), meshes: used.map(n => names[n]), ms: Math.round(performance.now() - started) };
}

// The visitor's own Player class over a planned path, with real collision and joins but no drawing.
async function driveRoutes(routes) {
  const { Player } = await import("/src/pilot/camera/player.ts");
  const { crossing } = await import("/src/pilot/joins.ts");
  const builds = window.__pilot.builds();
  return routes.map(({ id, path }) => {
    let region = path[0][0], next = 0, still = 0, best = 0, frames = 0, handovers = 0, metres = 0, worstStep = 0;
    const env = name => (x, z) => builds[region][name]?.(x, z);
    const player = new Player({ walkable: env("walkable"), groundY: env("groundY"), slide: env("slide") });
    player.teleport(path[0][1], path[0][2], 0, 0);
    const inp = { move: { x: 0, y: 1 }, run: false, crouch: false, lookDX: 0, lookDY: 0 };
    const last = path.length - 1;
    while (true) {
      const { x, z } = player, floor = builds[region].groundY(x, z);
      // Aim a short way ahead, but only within this build.
      while (next < last && path[next][0] === region && Math.hypot(path[next][1] - x, path[next][2] - z) < 0.3) next++;
      if (next === last && path[last][0] === region && Math.hypot(path[last][1] - x, path[last][2] - z) < 0.3)
        return { id, outcome: "arrived", frames, metres, handovers, worstStep };
      if (next > best) { best = next; still = 0; } else if (++still > 120)
        return { id, outcome: "stalled", at: [x, z], region, waypoint: path[next], frames, metres, handovers, worstStep };
      let aim = path[next];
      if (aim[0] !== region) {
        // Hand over at the join: keep heading past the last spot planned on this side.
        const a = path[Math.max(0, next - 6)], b = path[next - 1];
        aim = [region, b[1] + (b[1] - a[1]) * 2, b[2] + (b[2] - a[2]) * 2];
      }
      player.yaw = Math.atan2(aim[1] - x, z - aim[2]);
      player.update(1 / 30, inp, 0);
      frames++;
      metres += Math.hypot(player.x - x, player.z - z);
      worstStep = Math.max(worstStep, Math.abs(builds[region].groundY(player.x, player.z) - floor));
      const step = crossing(region, player.x, player.z);
      if (step) {
        region = step.to;
        handovers++;
        player.teleport(...step.spot, 0, 0);
        while (next < last && path[next][0] !== region) next++;
      }
    }
  });
}

const cameras = { elena: "MP2R", eva: "E2", jorge: "J2A", coast: "P2" };
async function attempt(page, url, edge, back, captures, touch = false) {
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
  const result = await leg(touch ? "TouchW" : "KeyW", target, end, limit);
  await capture("exit");
  // Back away without resetting, including when a closed gate stops the approach.
  const retreat = await leg(touch ? "TouchS" : "KeyS", start, region, limit);
  const canStandAtTarget = await page.evaluate(([x, z]) => window.__pilot.world.walkable(x, z), target);
  return { ...meta, ...result, retreat, canStandAtTarget };
}

module.exports = { sites, attempt, driveLeg, openBuilds, surveyBuild, driveRoutes };
