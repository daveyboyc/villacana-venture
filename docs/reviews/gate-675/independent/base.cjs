const { poses, launch, output, jpg, setup } = require("./common.cjs");
(async () => {
  const b = await launch();
  try {
    const result = { browser: b.version(), errors: [], views: {} };
    for (const details of [0, 1]) {
      const p = await setup(b, result.errors);
      await p.goto("http://localhost:4678/photos-ref/manifest.json");
      await p.setContent(
        "<style>body{margin:0}iframe{border:0;width:100vw;height:100vh}</style><iframe></iframe>",
      );
      await p.evaluate(
        ({ details, poses }) => {
          window.point = ([x, z, yaw, pitch], golden) => {
            window.readRoamCamera = () => ({
              x,
              z,
              yaw: (yaw * Math.PI) / 180,
              pitch: (pitch * Math.PI) / 180,
              eye: 1.62,
              fov: 62,
              golden,
            });
          };
          point(poses.wide, false);
          document.querySelector("iframe").src =
            "/slice.html?view=overview&embedded=1&compare=roam&ao=0&debugScene=1&details=" + details;
        },
        { details, poses },
      );
      const f = await (await p.waitForSelector("iframe")).contentFrame();
      await f.waitForFunction(
        () => document.querySelector("#scene")?.dataset.ready === "true" && window.villacanaScene,
      );
      await f.evaluate(() => {
        const s = window.villacanaScene,
          old = s.onBeforeRender;
        s.onBeforeRender = function (...args) {
          old.apply(this, args);
          if (args[2].isPerspectiveCamera && args[2].rotation.order === "YXZ") window.inspectCamera = args[2];
        };
      });
      for (const mode of details ? ["details", "lighting"] : ["layout"])
        for (const id of ["wide", "inside", "outside", "return"]) {
          const { image, ...meta } = await f.evaluate(
            async ({ pose, mode }) => {
              parent.point(pose, mode === "lighting");
              for (let i = 0; i < 2; i++) await new Promise(requestAnimationFrame);
              const c = window.inspectCamera,
                v = document.querySelector("#scene");
              return {
                image: v.toDataURL("image/jpeg", 0.86),
                pose,
                xyz: c.position.toArray(),
                yaw: (-c.rotation.y * 180) / Math.PI,
                pitch: (c.rotation.x * 180) / Math.PI,
                fov: c.fov,
                light: v.dataset.light,
                details: v.dataset.details,
                finish: v.dataset.finish,
              };
            },
            { pose: poses[id], mode },
          );
          const name = mode + "-" + id;
          jpg(name, image);
          result.views[name] = meta;
          output("base", result);
          console.log(name, meta.xyz, meta.light);
        }
      await p.close();
    }
  } finally {
    await b.close();
  }
})();
