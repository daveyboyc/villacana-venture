// #644 · browser diagnostic. All positions are east/south metres.
// See README for setup. Only record to a scratch directory, one case at a time.
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");
const { driveLeg } = require("../../../scripts/coverage/walk-browser.cjs");
const { streets } = require("../../../data/street_layout.json");
const gate = require("../../../data/middle_pool_south_gate.json");
const { doorway } = require("../../../data/middle_pool_lane_frontages.json");
const {
  SILVIA_OUTPUT: dir,
  PILOT_BASE = "http://localhost:4644",
  PLAYWRIGHT_CHROMIUM_EXECUTABLE,
} = process.env;
if (!dir) throw Error("Set SILVIA_OUTPUT to a scratch directory");
fs.mkdirSync(dir, { recursive: true });
const save = (id, record) =>
  fs.writeFileSync(path.join(dir, id + ".json"), JSON.stringify(record, null, 1) + "\n");
const street = (id) => streets.find((s) => s.id === id).points;
const [, north] = street("silvia-north"),
  [south, end] = street("silvia-south");
const dist = ([x, z], [a, b]) => Math.hypot(x - a, z - b);
function frame([x, z], [dx, dz]) {
  const length = Math.hypot(dx, dz);
  return (s, d = 0) => [x + (dx * s - dz * d) / length, z + (dz * s + dx * d) / length];
}
const at = frame(gate.center, gate.forward);
const [a, b] = street("jorge"),
  j = frame(a, [b[0] - a[0], b[1] - a[1]]);
const sill = (doorway.along[0] + doorway.along[1]) / 2;
const cases = [
  ["coast", "L3", "coast", [-120.92, 216.71], null],
  ["pool", "MP2R", "elena", at(26, 0.5), at(30.37, 0.5)],
  ["jorge", "J2", "jorge", j(50.94), j(50.94, -7)],
  ["private", "MP2R", "elena", at(sill), at(sill, doorway.across[1])],
];
if (process.argv[2] && !cases.some(([id]) => id === process.argv[2]))
  throw Error("Expected coast, pool, jorge or private");
const lines = { north: street("silvia-north"), offset: [north, south], south: [south, end] };
save("map", {
  lines,
  offsetMetres: dist(north, south),
  jorgeStation: j(50.94),
  endMismatch: dist(end, j(50.94)),
});

async function inspect({ lib, lines }) {
  const T = await import(lib),
    app = window.__pilot;
  if (
    document.body.classList.contains("nohud") ||
    document.querySelector("#hud").hidden ||
    !document.querySelector("#title").hidden ||
    !document.querySelector("#panel").hidden
  )
    throw Error("Visitor controls disabled");
  const ray = new T.Raycaster(new T.Vector3(), new T.Vector3(0, -1, 0), 0, 0.6);
  const round = (n) => +n.toFixed(5);
  function sample() {
    const {
      world,
      player: { x, z },
      camera,
      region,
      moving,
      frames,
    } = app;
    const y = world.groundY(x, z),
      hits = [];
    ray.ray.origin.set(x, y + 0.3, z);
    world.group.traverseVisible((o) => {
      if (o.isMesh && o.layers.test(camera.layers)) o.raycast(ray, hits);
    });
    const hit = hits
      .filter((h) => {
        const m = Array.isArray(h.object.material)
          ? h.object.material[h.face.materialIndex]
          : h.object.material;
        return (
          m?.visible &&
          m.colorWrite &&
          m.opacity >= 0.95 &&
          h.face.normal.clone().transformDirection(h.object.matrixWorld).y > 0.5
        );
      })
      .sort((a, b) => Math.abs(a.point.y - y) - Math.abs(b.point.y - y))[0];
    return {
      frame: frames,
      x: round(x),
      z: round(z),
      region,
      moving,
      walkable: world.walkable(x, z),
      y: round(y),
      support: hit ? round(hit.point.y) : null,
      mesh: hit?.object.name,
    };
  }
  window.walkProbe = { sample };
  const runs = {};
  // The coast builder draws a background strip. Test that mesh separately
  // from collision. A hit alone says nothing about through access.
  const strip = [];
  app.world.group.traverseVisible((o) => {
    if (o.isMesh && o.name === "lane-silvia-south" && o.layers.test(app.camera.layers)) strip.push(o);
  });
  const coast = { meshes: strip.length, samples: 0, hits: 0, walkableHits: 0, maxAbsDelta: null };
  for (const [name, [[x, z], [X, Z]]] of Object.entries(lines)) {
    const count = Math.ceil(Math.hypot(X - x, Z - z) * 10),
      spans = [];
    for (let i = 0; i <= count; i++) {
      const p = [x + ((X - x) * i) / count, z + ((Z - z) * i) / count],
        open = app.world.walkable(...p);
      if (app.region === "coast" && name === "south") {
        const y = app.world.groundY(...p);
        ray.ray.origin.set(p[0], y + 0.3, p[1]);
        const hit = ray.intersectObjects(strip, false)[0];
        coast.samples++;
        if (hit) {
          coast.hits++;
          if (open) coast.walkableHits++;
          coast.maxAbsDelta = Math.max(coast.maxAbsDelta ?? 0, round(Math.abs(y - hit.point.y)));
        }
      }
      if (open !== spans.at(-1)?.open) spans.push({ open, from: p.map(round), count: 0 });
      spans.at(-1).count++;
      spans.at(-1).to = p.map(round);
    }
    runs[name] = spans;
  }
  return {
    start: sample(),
    camera: app.camera.position.toArray(),
    fov: app.camera.fov,
    yaw: (app.player.yaw * 180) / Math.PI,
    runs,
    coast: app.region === "coast" ? coast : undefined,
    bundle: [...document.scripts].map((s) => s.src).filter(Boolean),
  };
}

(async () => {
  const browser = await chromium.launch({ executablePath: PLAYWRIGHT_CHROMIUM_EXECUTABLE });
  const lib =
    "data:text/javascript;base64," +
    fs.readFileSync(require.resolve("three").replace(/three\.cjs$/, "three.module.js")).toString("base64");
  try {
    for (const [id, cam, region, start, target] of cases) {
      if (process.argv[2] && process.argv[2] !== id) continue;
      const yaw = target ? (Math.atan2(target[0] - start[0], start[1] - target[1]) * 180) / Math.PI : 58;
      const pose = [...start, yaw, -12].map((n) => n.toFixed(5));
      const url =
        PILOT_BASE + "/afterlight?cam=" + cam + "&pose=" + pose + "&t=midday&q=performance&autostart=1";
      const p = await browser.newPage({ viewport: { width: 420, height: 260 } });
      p.setDefaultTimeout(360000);
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      await p.goto(url, { waitUntil: "domcontentloaded" });
      await p.waitForFunction(() => window.__pilot?.frames > 2 && !window.__pilot.moving);
      const info = await p.evaluate(inspect, { lib, lines });
      const report = { url, target, browser: browser.version(), errors, ...info };
      const s = info.start;
      if (
        !s.walkable ||
        s.region !== region ||
        dist([s.x, s.z], start) > 0.02 ||
        Math.cos(((info.yaw - yaw) * Math.PI) / 180) < 0.9999
      ) {
        save(id, report);
        throw Error(id + " unavailable or fallback start");
      }
      if (!target) {
        save(id, report);
        console.log(id, info.coast);
        await p.close();
        if (errors.length) throw Error("coast page errors");
        continue;
      }
      for (const [leg, key, goal] of [
        ["out", "KeyW", target],
        ["back", "KeyS", start],
      ]) {
        const run = await p.evaluate(driveLeg, [key, goal, region, 160]);
        report[leg] = run;
        save(id, report);
        console.log(id, leg, run.reason, run.trace.at(-1));
        await p.screenshot({ path: path.join(dir, id + "-" + leg + ".jpg"), quality: 88 });
        if (
          run.trace.some(
            (s) =>
              !s.walkable ||
              s.support == null ||
              Math.abs(s.y - s.support) > 0.03 ||
              s.moving ||
              s.region !== region,
          )
        )
          throw Error(id + " missing surface or unexpected transfer");
      }
      await p.close();
      if (
        errors.length ||
        !["stalled", "arrived"].includes(report.out.reason) ||
        !report.out.trace.some(({ x, z }) => dist(start, [x, z]) > 0.18) ||
        report.back.reason !== "arrived" ||
        (id === "private" && report.out.reason !== "stalled")
      )
        throw Error(id + " errors, failed return or lost restriction");
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
