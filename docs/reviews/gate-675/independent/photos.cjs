const { poses, launch, output, jpg, setup } = require("./common.cjs");
(async () => {
  const b = await launch();
  try {
    for (const [label, port, cam] of process.env.INTEGRATED_PORT
      ? [["integrated", Number(process.env.INTEGRATED_PORT), "P2"]]
      : [
          ["before", 4677, "P2"],
          ["after", 4676, "P2"],
          ["controls", 4676, "H1"],
        ]) {
      const result = { browser: b.version(), errors: [], views: {} },
        p = await setup(b, result.errors);
      await p.goto("http://localhost:" + port + "/afterlight?cam=" + cam + "&q=performance&t=midday&hud=0");
      await p.waitForFunction(() => window.__pilot?.frames >= 2);
      for (const light of cam === "H1" ? ["midday"] : ["midday", "golden"]) {
        for (const [id, pose] of Object.entries(
          cam === "H1"
            ? Object.fromEntries(["H1", "H9", "H2", "H12", "H11", "H6"].map((k) => [k, null]))
            : poses,
        )) {
          const { image, ...meta } = await p.evaluate(
            async ({ id, pose, light }) => {
              const a = window.__pilot,
                c = a.camera;
              if (pose) {
                a.player.teleport(...pose);
                if (id === "low") a.player.y -= 0.95;
              } else a.goHero((await import("/src/pilot/area.ts")).HEROES.find((v) => v.id === id));
              if (light !== a.store.value.time) a.store.set("time", light);
              for (let i = 0; i < 1; i++) await new Promise(requestAnimationFrame);
              return {
                image: document.querySelector("#view").toDataURL("image/jpeg", 0.86),
                pose,
                xyz: c.position.toArray(),
                yaw: (-c.rotation.y * 180) / Math.PI,
                pitch: (c.rotation.x * 180) / Math.PI,
                fov: c.fov,
                light: a.store.value.time,
                tier: a.store.value.quality,
              };
            },
            { id, pose, light },
          );
          const name = label + "-" + id + "-" + light;
          jpg(name, image);
          result.views[name] = meta;
          console.log(name, meta.xyz, meta.light);
          output(label, result);
        }
      }
      await p.close();
    }
  } finally {
    await b.close();
  }
})();
