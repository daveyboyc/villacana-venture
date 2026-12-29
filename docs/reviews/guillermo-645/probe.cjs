// #645 · browser diagnostic. All positions are east/south metres.
// See README for setup. Only record to a scratch directory, one case at a time.
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");
const { driveLeg } = require("../../../scripts/coverage/walk-browser.cjs");
const { streets } = require("../../../data/street_layout.json");
const { gate } = require("../../../data/seafront_fence.json");
const { guillermoPaving: lane, guillermoPlanter: wall } = require("../../../data/jorge_lane.json");
const { surfaces } = require("../../../data/ground_plan_main_pool.json");
const { levels } = require("../../../data/main_pool.json");
const {
  GUILLERMO_OUTPUT: dir,
  PILOT_BASE = "http://localhost:4646",
  PLAYWRIGHT_CHROMIUM_EXECUTABLE,
} = process.env;
if (!dir) throw Error("Set GUILLERMO_OUTPUT to a scratch directory");
fs.mkdirSync(dir, { recursive: true });
const save = (id, record) =>
  fs.writeFileSync(path.join(dir, id + ".json"), JSON.stringify(record, null, 1) + "\n");
const street = (id) => streets.find((s) => s.id === id).points;
const dist = ([x, z], [a, b]) => Math.hypot(x - a, z - b);
function frame([x, z], [dx, dz]) {
  const length = Math.hypot(dx, dz);
  return (s, d = 0) => [x + (dx * s - dz * d) / length, z + (dz * s + dx * d) / length];
}
const [a, b] = street("jorge");
const j = frame(a, [b[0] - a[0], b[1] - a[1]]);
// Match poolLevelPoint. Gate and stairs are in the turned pool frame.
const angle = (26 * Math.PI) / 180;
const pool = frame([0, 0], [Math.cos(angle), -Math.sin(angle)]);
const gateAt = frame(pool(...gate.at), pool(...gate.along));
const cases = [
  ["jorge", "J2D", "jorge", j(lane.along, -6), j(lane.along, 11)],
  ["outside", "P2D", "coast", gateAt(0, 1.45), gateAt(0, -1.45)],
  ["inside", "P2E", "coast", gateAt(0, -1.45), gateAt(0, 1.45)],
];
if (process.argv[2] && !cases.some(([id]) => id === process.argv[2]))
  throw Error("Expected jorge, outside or inside");
const surface = (id) => surfaces.find((s) => s.id === id).lines[0];
const lines = {
  planter: [j(wall.along, -wall.from), j(wall.along, -lane.from)],
  sill: [gateAt(-0.6), gateAt(0.6)],
};
for (const [name, pts] of Object.entries({
  guillermo: street("guillermo"),
  inner: surface("lawn-inner-path"),
  deck: surface("main-pool-deck-band"),
  enrique: levels.enriqueSteps.points.map(([x, z]) => pool(x, z)),
  steps: levels.steps.points.map(([x, z]) => pool(x, z)),
})) {
  for (let i = 1; i < pts.length; i++) lines[name + i] = [pts[i - 1], pts[i]];
}
save("map", { lines, gateCenter: gateAt(0), pavingEnd: j(lane.along, -lane.from) });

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
  for (const [name, [[x, z], [X, Z]]] of Object.entries(lines)) {
    const count = Math.ceil(Math.hypot(X - x, Z - z) * 10),
      spans = [];
    for (let i = 0; i <= count; i++) {
      const p = [x + ((X - x) * i) / count, z + ((Z - z) * i) / count],
        open = app.world.walkable(...p);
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

    bundle: [...document.scripts].map((s) => s.src).filter(Boolean),
  };
}

(async () => {
  const browser = await chromium.launch({ executablePath: PLAYWRIGHT_CHROMIUM_EXECUTABLE });
  const lib =
    "data:text/javascript;base64," +
    fs
      .readFileSync(require.resolve("three").replace(/three\.cjs$/, "three.module.js"))
      .toString("base64");
  try {
    for (const [id, cam, region, start, target] of cases) {
      if (process.argv[2] && process.argv[2] !== id) continue;
      const yaw = (Math.atan2(target[0] - start[0], start[1] - target[1]) * 180) / Math.PI;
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
      await p.screenshot({ path: path.join(dir, id + "-start.jpg"), quality: 88 });
      console.log(id, info.start, info.runs.guillermo2);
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
        (region === "coast" && report.out.reason !== "stalled") ||
        Object.entries(info.runs).some(
          ([key, spans]) =>
            /^(sill|planter|deck|enrique|steps)/.test(key) && spans.some((span) => span.open),
        )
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
