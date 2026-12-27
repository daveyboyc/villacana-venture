const { chromium } = require("playwright");
const fs = require("node:fs");
const root = process.env.PILOT_BASE || "http://localhost:4556";
const save = (name, data) =>
  fs.writeFileSync(
    __dirname + "/" + name,
    JSON.stringify(data, null, 2) + "\n",
  );
const poses = {
  lawn: [-13, 119.2, 337, -6],
  stairs: [-34, 98.2, 63, -26],
  deck: [-5, 87, 281, -12],
  reverse: [-21.4, 105.6, 150, -8],
  low: [-6.7, 132, 133, -18],
};
async function audit() {
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
  });
  const data = {
    version: 1,
    timestamp: new Date().toISOString(),
    browser: browser.version(),
    viewport: { width: 800, height: 450 },
    errors: [],
    views: {},
  };
  async function open(path) {
    console.log(path);
    const p = await browser.newPage({ viewport: data.viewport });
    p.setDefaultTimeout(600000);
    p.on("pageerror", (e) => data.errors.push(String(e)));
    await p.goto(root + path, { waitUntil: "domcontentloaded" });
    return p;
  }
  async function snap(p, id, info) {
    await p.screenshot({ path: __dirname + "/" + id + ".jpg", quality: 87 });
    data.views[id] = info;
    save("travel.json", data);
    console.log(id, info);
  }
  try {
    for (const time of ["midday", "golden"]) {
      const p = await open(
        "/afterlight?cam=P2E&q=performance&hud=0&t=" +
          time +
          "&pose=" +
          poses.lawn,
      );
      await p.waitForFunction(() => window.__pilot?.frames >= 3);
      const actual = () =>
        p.evaluate(() => {
          const a = window.__pilot;
          return {
            xyz: a.camera.position.toArray(),
            yaw: (a.player.yaw * 180) / Math.PI,
            pitch: (a.player.pitch * 180) / Math.PI,
            fov: a.camera.fov,
            light: a.store.value.time,
            region: a.region,
            allowed: a.world.walkable(a.player.x, a.player.z),
          };
        });
      await snap(p, time + "-fallback", await actual());
      if (time === "midday") {
        data.samples = await p.evaluate(async () => {
          const a = window.__pilot,
            w = a.world;
          const { Player } = await import("/src/pilot/camera/player.ts");
          const { beachGate: g } = await import("/src/seafront-fence.ts");
          const [x, z] = g.at,
            [u, v] = g.along;
          const at = (m, n) => [x + m * u - n * v, z + m * v + n * u];
          const paths = {
            paseo: [at(-3, 1.75), at(3, 1.75)],
            gate: [at(0, 1.75), at(0, -2)],
            lawn: [at(0, -2), at(0, -6)],
          };
          const traces = [];
          for (const [id, [start, end]] of Object.entries(paths)) {
            const player = new Player(w);
            player.teleport(...start, 0, 0);
            for (const target of [end, start]) {
              if (id !== "paseo" && target === start)
                player.teleport(...end, 0, 0);
              const samples = [];
              const record = () =>
                samples.push(
                  [
                    player.x,
                    player.z,
                    w.groundY(player.x, player.z),
                    player.y + player.eye,
                  ].map((n) => +n.toFixed(4)),
                );
              record();
              const legal = w.walkable(player.x, player.z);
              if (legal)
                for (let i = 0; i < 90; i++) {
                  const dx = target[0] - player.x,
                    dz = target[1] - player.z,
                    r = Math.hypot(dx, dz);
                  if (r < 0.08) break;
                  player.update(
                    0.05,
                    {
                      move: { x: dx / r, y: -dz / r },
                      lookDX: 0,
                      lookDY: 0,
                      run: false,
                      crouch: false,
                    },
                    0,
                  );
                  record();
                }
              const worst = Math.max(
                0,
                ...samples
                  .slice(1)
                  .map((s, i) => Math.abs(s[2] - samples[i][2])),
              );
              traces.push({
                id,
                target,
                legal,
                worst,
                reached:
                  legal &&
                  Math.hypot(target[0] - player.x, target[1] - player.z) < 0.08,
                samples,
              });
            }
          }
          const plan = await (
            await fetch("/data/ground_plan_main_pool.json")
          ).json();
          const map = await (await fetch("/map/skeleton.json")).json();
          const checks = {
            mainWater: [[-20, 90]],
            toddlerWater: [[-9.66, 83]],
            enrique: [
              [-35, 97.51],
              [-31.04, 104.82],
            ],
            shop: [[-35.7, 96.2]],
            picasso: [[28.7, 97.4]],
            guillermo: map.streets.find((s) => s.id === "guillermo").points,
          };
          for (const s of plan.surfaces)
            if (s.lines)
              s.lines.forEach((line, i) => (checks[s.id + i] = line));
          for (const s of map.pools.filter((s) =>
            ["main", "toddler"].includes(s.id),
          ))
            checks[s.id] = s.ring;
          const probes = {};
          for (const [id, line] of Object.entries(checks))
            probes[id] = line.map(([x, z]) => [
              x,
              z,
              w.walkable(x, z),
              +w.groundY(x, z).toFixed(3),
            ]);
          const names = [];
          w.group.traverse((o) => {
            if (o.name) names.push(o.name);
          });
          return {
            traces,
            probes,
            context: [...new Set(names)]
              .filter((s) =>
                /\dUF|lawn|guillermo|pool|barraka|picasso/i.test(s),
              )
              .sort(),
          };
        });
        save("travel.json", data);
      }
      for (const id of time === "midday"
        ? ["P2D", "P2F", ...Object.keys(poses)]
        : ["P2D", "lawn", "deck"]) {
        const f = await p.evaluate(
          async ({ id, pose }) => {
            const a = window.__pilot;
            if (pose)
              a.player.teleport(
                ...pose,
                ...(id === "low"
                  ? [a.world.groundY(pose[0], pose[1]) + 0.58]
                  : []),
              );
            else
              a.goHero(
                (await import("/src/pilot/areas/P2/views.ts")).coastViews.find(
                  (c) => c.id === id,
                ),
              );
            return a.frames;
          },
          { id, pose: poses[id] },
        );
        await p.waitForFunction((f) => window.__pilot.frames > f + 1, f);
        await snap(p, time + "-" + id, await actual());
      }
      await p.close();
    }
  } finally {
    await browser.close();
  }
}

// Optional diagnostic against a saved run. A blocked lawn is a red access
// finding even when the protected gate and public control behave correctly.
function check({ errors, samples, views }) {
  const assert = require("node:assert/strict");
  assert.deepEqual(errors, []);
  const runs = (id) => samples.traces.filter((t) => t.id === id);
  assert.equal(runs("paseo").length, 2);
  assert.ok(
    runs("paseo").every((t) => t.legal && t.reached),
    "paseo return failed",
  );
  assert.equal(runs("gate").length, 2);
  assert.ok(
    runs("gate").every((t) => t.legal && !t.reached),
    "protected gate changed",
  );
  for (const water of ["mainWater", "toddlerWater"])
    assert.equal(samples.probes[water][0][2], false);
  console.log("Paseo both directions, gate stops and water samples passed.");
  for (const id of ["midday-lawn", "midday-deck", "midday-stairs"]) {
    if (!views[id].allowed) {
      console.error(id, "outside coast walkable ground", views[id].xyz);
      process.exitCode = 1;
    }
  }
}
if (process.argv.includes("--check")) check(require("./travel.json"));
else audit();
