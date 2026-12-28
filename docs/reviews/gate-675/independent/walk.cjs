const { poses, launch, output, jpg, setup } = require("./common.cjs");
const routes = {
  inside: poses.inside,
  outside: poses.outside,
  mesh: [-120.2, 233, 180, -23],
  reverse: [-120.2, 235.5, 0, -23],
  apron: [-125.6, 234.7, (Math.atan2(7.7, -5.2) * 180) / Math.PI, -20],
};
(async () => {
  const b = await launch();
  try {
    for (const [id, port, touch] of [
      ["old", 4677, false],
      ["keys", 4678, false],
      ["touch", 4678, true],
    ]) {
      if (process.argv[2] && process.argv[2] !== id) continue;
      const result = { browser: b.version(), errors: [], routes: {} },
        p = await setup(
          b,
          result.errors,
          touch,
          touch ? { width: 360, height: 560 } : { width: 420, height: 260 },
        );
      const cdp = await p.context().newCDPSession(p);
      await p.goto(
        "http://localhost:" +
          port +
          "/afterlight?cam=P2&pose=" +
          poses.inside +
          "&autostart=1&q=performance&t=midday&w=280&h=168",
      );
      await p.waitForFunction(() => window.__pilot?.frames >= 2);
      const stick = await p.locator("#stick").boundingBox();
      console.log(id, stick);
      let running = false;
      const input = async (d) => {
        if (!touch)
          return d
            ? p.keyboard.down(d > 0 ? "w" : "s")
            : Promise.all(["w", "s"].map((k) => p.keyboard.up(k)));
        await cdp.send("Input.dispatchTouchEvent", {
          type: d ? "touchStart" : "touchEnd",
          touchPoints: d
            ? [
                {
                  x: stick.x + stick.width / 2,
                  y: stick.y + stick.height * (0.5 - (running ? 0.486 : 0.43) * d),
                  id: 1,
                },
              ]
            : [],
        });
      };
      await p.evaluate(async () => {
        const T = await import("/node_modules/three/build/three.module.js"),
          a = window.__pilot,
          w = a.world;
        w.group.updateMatrixWorld(true);
        const ms = [];
        w.group.traverse((o) => {
          if (!o.isMesh || o.isInstancedMesh) return;
          const g = o.geometry;
          if (!g.boundingBox) g.computeBoundingBox();
          const box = g.boundingBox.clone().applyMatrix4(o.matrixWorld);
          if (box.max.x >= -129 && box.min.x <= -114 && box.max.z >= 229 && box.min.z <= 243) ms.push(o);
        });
        window.samples = [];
        const r = (n) => +n.toFixed(5);
        function record() {
          const { player: p, camera: c } = a,
            { x, z } = p,
            g = w.groundY(x, z);
          const ray = new T.Raycaster(new T.Vector3(x, g + 0.5, z), new T.Vector3(0, -1, 0), 0, 1);
          const h = ray.intersectObjects(ms, false).find((o) => {
            for (let m = o.object; m; m = m.parent) if (!m.visible) return false;
            return true;
          });
          samples.push(
            [x, z, g, ...c.position.toArray(), h ? h.point.y - g : NaN]
              .map(r)
              .concat([
                w.walkable(x, z),
                a.moving || document.querySelector("#veil").classList.contains("on"),
                a.region,
                h?.object.parent.name + "/" + h?.object.name,
              ]),
          );
          requestAnimationFrame(record);
        }
        record();
      });
      for (const [name, pose] of Object.entries(routes)) {
        if (id === "old" && !["inside", "outside"].includes(name)) continue;
        const info = await p.evaluate(
          async ({ pose, name }) => {
            const a = window.__pilot;
            if (!a.world.walkable(...pose.slice(0, 2))) throw Error("start " + name);
            if (name !== "inside") a.player.teleport(...pose);
            await new Promise(requestAnimationFrame);
            samples.splice(0, samples.length - 1);
            return { pose, tier: a.store.value.quality, time: a.store.value.time, fov: a.camera.fov };
          },
          { pose, name },
        );
        running = name === "apron";
        if (running && !touch) await p.keyboard.down("Shift");
        await input(1);
        await p.waitForFunction(
          ({ name, id }) => {
            const a = samples.at(-1),
              b = samples.at(-6);
            if (!b) return false;
            if (name === "apron") return Math.hypot(a[0] + 125.6, a[1] - 234.7) > 9.1;
            return (
              (samples.length > 10 &&
                (Math.hypot(a[0] - b[0], a[1] - b[1]) < 0.001 ||
                  (id === "old" && samples.some((v) => v[8]) && !a[8]))) ||
              samples.length > 25
            );
          },
          { name, id },
        );
        await input(0);
        const grab = () =>
          p.evaluate(async () => {
            await new Promise(requestAnimationFrame);
            return document.querySelector("#view").toDataURL("image/jpeg", 0.84);
          });
        jpg(id + "-" + name + "-front", await grab());
        info.turn = await p.evaluate(() => samples.length - 1);
        if (id !== "old") {
          await input(-1);
          await p.waitForFunction(
            ({ pose, turn }) => {
              const a = samples.at(-1),
                dx = Math.sin((pose[2] * Math.PI) / 180),
                dz = -Math.cos((pose[2] * Math.PI) / 180);
              return (
                samples.length > turn + 2 &&
                ((a[0] - pose[0]) * dx + (a[1] - pose[1]) * dz < 0.17 || samples.length > turn + 110)
              );
            },
            { pose, turn: info.turn },
          );
          await input(0);
          jpg(id + "-" + name + "-back", await grab());
        }
        const data = await p.evaluate(() => samples);
        if (running && !touch) await p.keyboard.up("Shift");
        result.routes[name] = { ...info, data };
        output(id, result);
        console.log(id, name, data.length, data[0], data[info.turn], data.at(-1), result.errors);
      }
      await p.close();
    }
  } finally {
    await b.close();
  }
})();
