const output =
  process.env.SILVIA_OUTPUT ||
  require("node:fs").mkdtempSync(
    require("node:path").join(require("node:os").tmpdir(), "silvia-review-"),
  );
require("node:fs").mkdirSync(output, { recursive: true });
console.log(output);
const { chromium } = require(process.cwd() + "/node_modules/playwright"),
  fs = require("fs"),
  url = process.env.ROOT || "http://localhost:4645/",
  dir = output + "/";
const g = (s, d = 0.52) => [
    -126.48 + s * 0.52161976 - d * 0.85317807,
    103.85 + s * 0.85317807 + d * 0.52161976,
  ],
  j = (s, d) => [
    -138.41 + (117.94 * s + 68.29 * d) / Math.hypot(117.94, 68.29),
    194.01 + (-68.29 * s + 117.94 * d) / Math.hypot(117.94, 68.29),
  ];
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME || process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
    args: ["--no-sandbox"],
  });
  try {
    for (let mode of process.argv.slice(2)) {
      const touch = mode === "touch",
        p = await browser.newPage({
          viewport: {
            width: touch ? 400 : mode === "visual" ? 400 : 560,
            height: touch ? 530 : mode === "visual" ? 230 : 320,
          },
          isMobile: touch,
          hasTouch: touch,
        }),
        errors = [],
        file = dir + mode + ".jsonl";
      fs.writeFileSync(file, "");
      const write = (r) => {
        fs.appendFileSync(
          file,
          JSON.stringify(r, (k, v) => (typeof v === "number" ? +v.toFixed(5) : v)) + "\n",
        );
        console.log(mode, r.tag, r.player, r.camera, r.errors || "");
      };
      p.setDefaultTimeout(550000);
      p.on("console", (m) => {
        if (m.type() === "error") console.log(m.text().slice(0, 250));
      });
      p.on("pageerror", (e) => errors.push(String(e)));
      p.on("response", (r) => {
        if (r.status() >= 400) errors.push(r.url());
      });
      async function wait(n = 3) {
        await p.evaluate(
          (n) =>
            new Promise((done) => {
              function next() {
                if (--n <= 0) done();
                else requestAnimationFrame(next);
              }
              requestAnimationFrame(next);
            }),
          n,
        );
      }
      async function open(cam, pose) {
        let addr =
          url + "afterlight?q=performance&t=midday&cam=" + cam + (pose ? "&pose=" + pose.join(",") : "");
        console.log(addr);
        await p.goto(addr, { waitUntil: "domcontentloaded" });
        await p
          .waitForFunction(() => window.__pilot?.frames > 2)
          .catch(async (e) => {
            console.log(errors, await p.locator("body").innerText());
            throw e;
          });
        write({ tag: "open", addr, ...(await state()) });
      }
      async function state() {
        return p.evaluate(() => {
          const { world, region, camera: c, player: a, store: s, frames } = __pilot;
          return {
            region,
            frames,
            player: [a.x, a.y, a.z, (a.yaw * 180) / Math.PI, (a.pitch * 180) / Math.PI],
            camera: [...c.position.toArray(), c.fov],
            ok: world.walkable(a.x, a.z),
            ground: world.groundY(a.x, a.z),
            surface: world.surfaceAt(a.x, a.z),
            light: s.value.time,
            tier: s.value.quality,
          };
        });
      }
      async function shot(tag) {
        await wait();
        write({ tag, ...(await state()) });
        await p.screenshot({ path: dir + mode + "-" + tag + ".jpg", quality: 83 });
      }
      async function place(pose) {
        await p.evaluate((a) => {
          let w = __pilot;
          if (!w.world.walkable(a[0], a[1])) throw Error("invalid " + a);
          w.player.teleport(...a);
          w.updateSections(true);
        }, pose);
        await wait();
      }
      async function light(time) {
        await p.evaluate((t) => {
          let e = document.getElementById("s-time");
          e.value = t;
          e.dispatchEvent(new Event("change"));
        }, time);
        await wait();
      }
      if (mode === "visual") {
        await open("MP2R", [-114.93, 132.39, 148, -12]);
        await shot("fallback");
        for (const [tag, pose] of [
          ["north", [-111.57097, 129.19425, 328.56, -10]],
          ["approach", [-113.34448, 126.29344, 148.56, -12]],
          ["low", [...g(29.28), 148.56, -46]],
          ["private", [...g(8, 0.4), 238, -38]],
          ["grilles", [...g(10), 328, -12]],
        ]) {
          await place(pose);
          await shot(tag);
        }
        await light("golden");
        await place([-111.57097, 129.19425, 328.56, -10]);
        await shot("north-golden");
        await place([-113.34448, 126.29344, 148.56, -12]);
        await shot("approach-golden");
        for (const id of ["H1", "H9", "H2", "H12", "H11", "H6"]) {
          await p.evaluate(
            (id) =>
              [...document.querySelectorAll("#photo-views button")]
                .find((e) => e.firstChild.textContent === id)
                .click(),
            id,
          );
          await shot(id);
        }
        await open("J2");
        await shot("bench");
        for (const [tag, yaw] of [
          ["branch", 330],
          ["return", 150],
        ]) {
          await place([...j(50.94, -4.48), yaw, -14]);
          await shot(tag);
        }
        await light("golden");
        await place([...j(50.94, -4.48), 330, -14]);
        await shot("branch-golden");
      }
      if (mode === "coast") {
        await open("L3", [-114.93, 132.39, 150, -15]);
        await shot("fallback");
        const line = (a, b, count) =>
          Array.from({ length: count }, (_, i) => a.map((x, k) => x + ((b[k] - x) * i) / (count - 1)));
        const points = {
          north: line(g(26, 0), [-110.64, 129.76], 45),
          offset: line([-110.64, 129.76], [-114.93, 132.39], 52),
          south: line([-114.93, 132.39], [-94.33, 168.48], 417),
          private: [g(8, 1.8)],
          jorge: [j(50.94, 0)],
        };
        write({
          tag: "sample",
          counts: await p.evaluate(
            (o) =>
              Object.fromEntries(
                Object.entries(o).map(([k, list]) => [
                  k,
                  list.filter((pt) => __pilot.world.walkable(...pt)).length,
                ]),
              ),
            points,
          ),
        });
      }
      if (mode === "keys" || touch) {
        const cdp = await p.context().newCDPSession(p);
        const line = (a, b, count) =>
          Array.from({ length: count }, (_, i) => a.map((x, k) => x + ((b[k] - x) * i) / (count - 1)));
        const points = {
          north: line(g(26, 0), [-110.64, 129.76], 45),
          offset: line([-110.64, 129.76], [-114.93, 132.39], 52),
          south: line([-114.93, 132.39], [-94.33, 168.48], 417),
          private: [g(8, 1.8)],
          jorge: [j(50.94, 0)],
        };
        for (const [tag, cam, pose, length] of [
          ["north", "MP2R", [...g(26), 148.55, -17], 3.48],
          ["private", "MP2R", [...g(8, 0.25), 238.55, -38], 1.14],
          ["south", "J2", [...j(50.94, 0), 329.94, -15], 4.75],
        ]) {
          if (tag === "private") await place(pose);
          else await open(cam, pose);
          if (tag !== "private")
            write({
              tag: "sample",
              counts: await p.evaluate(
                (o) =>
                  Object.fromEntries(
                    Object.entries(o).map(([k, list]) => [
                      k,
                      list.filter((pt) => __pilot.world.walkable(...pt)).length,
                    ]),
                  ),
                points,
              ),
            });
          const lib =
            "data:text/javascript;base64," +
            fs
              .readFileSync(process.cwd() + "/node_modules/three/build/three.module.js")
              .toString("base64");
          const stateNow = await state();
          if (
            !stateNow.ok ||
            Math.hypot(stateNow.player[0] - pose[0], stateNow.player[2] - pose[1]) > 0.02 ||
            stateNow.region !== (tag === "south" ? "jorge" : "elena")
          )
            throw Error("Unexpected start or fallback");
          await p.evaluate(async (lib) => {
            const { Raycaster, Vector3 } = await import(lib);
            const { world: w, player: a, camera: c } = __pilot,
              ray = new Raycaster(new Vector3(), new Vector3(0, -1, 0), 0, 0.56),
              meshes = [];
            w.group.traverseVisible((o) => {
              if (o.isMesh && !o.isInstancedMesh) meshes.push(o);
            });
            window.log = [];
            window.active = true;
            function tick() {
              if (!active) return;
              let y = w.groundY(a.x, a.z);
              ray.ray.origin.set(a.x, y + 0.28, a.z);
              let hit = ray
                .intersectObjects(meshes, false)
                .find((i) => i.face.normal.y > 0.3 && i.object.visible);
              log.push([
                a.x,
                a.y,
                a.z,
                ...c.position.toArray(),
                w.walkable(a.x, a.z),
                y,
                hit?.point.y,
                hit?.object.name,
              ]);
              requestAnimationFrame(tick);
            }
            tick();
          }, lib);
          await shot(tag + "-in");
          for (const sign of [1, -1]) {
            let key = sign === 1 ? "w" : "s";
            const send = (type, touchPoints) =>
              cdp.send("Input.dispatchTouchEvent", { type, touchPoints });
            if (touch) {
              let b = await p.locator("#stick").boundingBox(),
                pt = { x: b.x + b.width / 2, y: b.y + b.height / 2 };
              await send("touchStart", [pt]);
              await send("touchMove", [{ ...pt, y: pt.y - sign * b.width * 0.39 }]);
            } else await p.keyboard.down(key);
            await p.waitForFunction(
              ({ pose, length, sign }) => {
                const rows = window.log,
                  r = rows.at(-1),
                  dist = Math.hypot(r[0] - pose[0], r[2] - pose[1]);
                return sign === 1
                  ? dist > length - 0.23 &&
                      rows.length >= 8 &&
                      Math.hypot(r[0] - rows.at(-7)[0], r[2] - rows.at(-7)[2]) < 0.02
                  : (r[0] - pose[0]) * Math.sin((pose[2] * Math.PI) / 180) -
                      (r[2] - pose[1]) * Math.cos((pose[2] * Math.PI) / 180) <
                      0.19;
              },
              { pose, length, sign },
              { timeout: 270000 },
            );
            if (touch) await send("touchEnd", []);
            else await p.keyboard.up(key);
            await wait(4);
            await shot(tag + (sign === 1 ? "-stop" : "-back"));
          }
          write({
            tag,
            trace: await p.evaluate(() => {
              window.active = false;
              return window.log;
            }),
          });
        }
      }
      write({ tag: "done", errors });
      await p.close();
    }
  } finally {
    await browser.close();
  }
})();
