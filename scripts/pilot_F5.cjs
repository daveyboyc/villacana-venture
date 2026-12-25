// Run from a clean candidate with the reviewed pilot base fetched locally.
const { execFileSync, spawn } = require("node:child_process");
const fs = require("node:fs");
const { chromium } = require("playwright");
const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();
const base = "origin/pilot/afterlight-villacana";
const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/chromium";

function revision() {
  if (git("status", "--porcelain")) throw Error("Dirty checkout");
  git("merge-base", "--is-ancestor", base, "HEAD");
  return {
    base,
    baseSHA: git("rev-parse", base),
    branch: git("branch", "--show-current"),
    head: git("rev-parse", "HEAD"),
    tree: git("rev-parse", "HEAD^{tree}"),
  };
}

// Runs inside the published camera page, before any teleport or steering.
async function probe([id, x0, z0, yaw, frames, minimum]) {
  const { world, player } = window.__pilot;
  const T = await import("/node_modules/three/build/three.module.js");
  const { WALK } = await import("/src/pilot/scene/site.ts");
  const { toWorld } = await import("/src/pilot/util/geom.ts");
  const eva = await import("/src/pilot/areas/W2/plan.ts");
  const k = Math.hypot(0.859, 0.512);
  const west = (s, c) => [-194.62 + (0.859 * s + 0.512 * c) / k, 82.22 + (-0.512 * s + 0.859 * c) / k];
  function fail(reason, x, y, z, details) {
    throw Error(JSON.stringify({ id, reason, x, y, z, details }));
  }
  function floor(objects, x, y, z) {
    const ray = new T.Raycaster(new T.Vector3(x, y + 0.12, z), new T.Vector3(0, -1, 0), 0, 0.24);
    const hits = ray.intersectObjects(objects).filter((h) => Math.abs(h.point.y - y) <= 0.018);
    if (!hits.length) fail("omitted surface", x, y, z);
    if (hits.length > 1 && hits[1].distance - hits[0].distance < 0.0002)
      fail(
        "coincident floors",
        x,
        y,
        z,
        hits.map((h) => [h.object.name, h.point.y]),
      );
  }
  function underside(objects, x, y, z) {
    const ray = new T.Raycaster(new T.Vector3(x, y - 0.6, z), new T.Vector3(0, 1, 0), 0, 0.61);
    const hit = ray.intersectObjects(objects)[0];
    if (!hit || Math.abs(hit.point.y - y) > 0.003) fail("missing underside", x, y, z, hit?.point.y);
  }
  function travel(p, lateral, forward, n, distance, stage) {
    const x = p.x,
      z = p.z;
    const a = Math.sin(p.yaw),
      b = Math.cos(p.yaw);
    const input = { move: new T.Vector2(lateral, forward), lookDX: 0, lookDY: 0, run: false, crouch: false };
    let stalled = 0;
    for (let i = 0; i < n; i++) {
      const px = p.x,
        pz = p.z;
      p.update(1 / 60, input, 0);
      stalled = Math.hypot(p.x - px, p.z - pz) < 0.0001 ? stalled + 1 : 0;
      // W1 should come to rest at Dalí, after crossing the measured test span.
      if (stalled === 12 && Math.hypot(p.x - x, p.z - z) < distance)
        fail(stage, px, world.groundY(px, pz), pz, { frame: i - 11 });
    }
    const progress = (p.x - x) * (a * forward + b * lateral) + (p.z - z) * (a * lateral - b * forward);
    if (!(progress >= distance)) fail(stage, p.x, world.groundY(p.x, p.z), p.z, { progress, distance });
    return progress;
  }
  const fixtures = [];
  if (id === "W1") {
    const plane = new T.Mesh(new T.PlaneGeometry(2, 2), new T.MeshBasicMaterial());
    plane.rotation.x = -Math.PI / 2;
    plane.updateMatrixWorld();
    const blocked = new player.constructor({ walkable: () => false, groundY: () => 0 });
    blocked.teleport(x0, z0, yaw, 0);
    for (const [name, test] of [
      ["coincident floors", () => floor([plane, plane.clone()], 0.1, 0, 0.2)],
      ["omitted surface", () => floor([plane], 2, 0, 0.2)],
      ["missing underside", () => underside([plane], 0.1, 0, 0.2)],
      ["obstructed start", () => travel(blocked, 0, 1, 60, 0.5, "obstructed start")],
    ]) {
      try {
        test();
      } catch (e) {
        const result = JSON.parse(e.message);
        if (result.reason !== name || ![result.x, result.y, result.z].every(Number.isFinite)) throw e;
        fixtures.push(result);
        continue;
      }
      throw Error("Undetected fixture " + name);
    }
    plane.geometry.dispose();
    plane.material.dispose();
    const [x, z] = west(18, 0.955);
    const soffits = [];
    world.group.traverseVisible((obj) => {
      if (obj.name === "W1-painted" && obj.material.visible) soffits.push(obj);
    });
    underside(soffits, x, 2.86, z);
  }

  if (
    !(
      Math.hypot(player.x - x0, player.z - z0) < 0.001 &&
      Math.abs((player.yaw * 180) / Math.PI - yaw) < 0.01 &&
      world.walkable(player.x, player.z)
    )
  )
    fail("wrong or blocked camera", player.x, world.groundY(player.x, player.z), player.z, player.yaw);
  const forward = travel(player, 0, 1, frames, minimum, "obstructed start");
  const stop = [player.x, player.z];
  if (id === "W1") {
    const s = ((player.x + 194.62) * 0.859 - (player.z - 82.22) * 0.512) / k;
    if (!(s >= -2.05 && s <= -1.65)) fail("Dali stop", player.x, world.groundY(...stop), player.z, s);
  }
  const reverse = travel(player, 0, -1, frames, minimum - 0.5, "reverse");
  const [at, start, end] =
    id === "H1" ? [(s, c) => toWorld(WALK, s, c), 3, 7] : id === "W1" ? [west, 3, 31] : [eva.at, 1, 34];
  const floors = [];
  const ground = world.group.getObjectByName("ground").material;
  world.group.traverseVisible((obj) => {
    if (
      obj.isMesh &&
      obj.material.visible &&
      (obj.material === ground || obj.name === "W2-clay" || obj.name === "W2-ironBlack")
    )
      floors.push(obj);
  });
  let samples = 0;
  for (let s = start + 0.037; s < end; s += 0.2) {
    for (const c of [-0.4, 0, 0.4]) {
      const [x, z] = at(s, c),
        y = world.groundY(x, z);
      if (!world.walkable(x, z)) fail("blocked sweep", x, y, z);
      floor(floors, x, y, z);
      samples++;
    }
  }
  const [x, z] = at(start + 0.5, -0.4),
    [tx, tz] = at(start + 0.5, 0.4);
  player.teleport(x, z, (Math.atan2(tz - z, tx - x) * 180) / Math.PI, 0);
  const lateral = travel(player, 1, 0, 42, 0.75, "lateral");
  return { id, forward, stop, reverse, lateral, samples, fixtures };
}

async function main() {
  const tested = revision();
  console.log(JSON.stringify(tested));
  const { createServer } = await import("vite");
  const server = await createServer({
    server: { host: "127.0.0.1", port: 0, strictPort: false },
    logLevel: "error",
  });
  await server.listen();
  const url = "http://127.0.0.1:" + server.httpServer.address().port;
  let browser;
  try {
    browser = await chromium.launch({
      executablePath,
      args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox"],
    });
    for (const control of [
      ["H1", -155.33, 38.82, 240.29, 230, 4.9],
      ["W1", -169.79521, 67.423385, 239.2, 1330, 26],
      ["W2-2706", -164.098339, 118.685156, 59, 1020, 23],
    ]) {
      const page = await browser.newPage({ viewport: { width: 320, height: 240 } });
      const errors = [];
      // Freeze after the first rendered frame so movement uses only fixed steps.
      await page.addInitScript(() => {
        const raf = window.requestAnimationFrame.bind(window);
        window.requestAnimationFrame = (cb) =>
          raf((t) => {
            if (window.__pilot?.frames && cb.name === "loop") return;
            cb(t);
          });
      });
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => {
        if (m.text().includes("Shader Error")) errors.push(m.text());
      });
      await page.goto(url + "/pilot.html?cam=" + control[0] + "&hud=0&q=performance&t=midday");
      await page.waitForFunction(() => window.__pilot?.frames > 0, null, { timeout: 180000 });
      console.log(JSON.stringify(await page.evaluate(probe, control)));
      if (errors.length) throw Error(errors.join("\n"));
      await page.close();
    }
    await browser.close();
    const out = fs.mkdtempSync(require("node:path").join(require("node:os").tmpdir(), "pilot-F5-"));
    console.log("W1 stills", out);
    const suites = [["elena"], ["A1"], ["W1_views", out, "midday"], ["W2_route"], ["D2"]];
    if (fs.existsSync("scripts/pilot_T1.cjs") || fs.existsSync("scripts/pilot_T1_render.cjs"))
      suites.push(["T1"], ["T1_render"]);
    else console.log("T1 #405 pending, only W2 capacity checks available");
    for (const [name, ...args] of suites) {
      console.log("Running", name);
      await new Promise((resolve, reject) => {
        const child = spawn(process.execPath, ["scripts/pilot_" + name + ".cjs", ...args], {
          stdio: "inherit",
          env: {
            ...process.env,
            PILOT_BASE: url,
            PLAYWRIGHT_CHROMIUM_EXECUTABLE: executablePath,
            ONLY: "join,eave",
          },
        });
        child.on("error", reject);
        child.on("exit", (code) => (code === 0 ? resolve() : reject(Error(name + " failed " + code))));
      });
    }
    require("node:assert/strict").deepEqual(revision(), tested);
    console.log("F5 PASS", tested.tree);
  } finally {
    await browser?.close();
    await server.close();
  }
}
main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
