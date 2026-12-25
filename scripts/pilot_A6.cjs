const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/chromium",
    env: {
      ...process.env,
      EGL_PLATFORM: "surfaceless",
      LIBGL_ALWAYS_SOFTWARE: "1",
      LP_NUM_THREADS: "3",
    },
    args: [
      "--use-gl=angle",
      "--use-angle=gl-egl",
      "--ignore-gpu-blocklist",
      "--enable-gpu",
      "--ozone-platform=headless",
      "--no-sandbox",
    ],
  });
  try {
    const p = await b.newPage({ viewport: { width: 640, height: 360 } });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 350));
    });
    await p.addInitScript(() => {
      const raf = requestAnimationFrame.bind(window);
      window.requestAnimationFrame = (fn) => (window.__pilot?.frames && fn.name === "loop" ? 0 : raf(fn));
    });
    await p.goto(
      (process.env.PILOT_BASE || "http://localhost:4731") +
        "/pilot.html?cam=" +
        "H8" +
        "&hud=0&q=performance&t=" +
        (process.env.LIGHT || "midday"),
    );
    await p.waitForFunction(() => window.__pilot?.frames > 0, null, {
      timeout: 180000,
    });
    const fs = require("node:fs");
    fs.mkdirSync(process.argv[2], { recursive: true });
    for (const pose of [
      [-183.1,24.6,78,-7,1.62], [-170,21.5,278,-12,1.62], [-136.5,93,78,-11,1.62],
      [-136.5,93,78,-64,1.62], [-121.8,92.2,285,-22,1.62],
    ]) {
      const name = pose.join("_");
      console.log(
        name,
        await p.evaluate((pose) => {
          const a = window.__pilot;
          a.player.teleport(...pose);
          return [a.world.groundY(...pose), a.world.walkable(...pose)];
        }, pose),
      );
      const {jpeg,blue} = await p.evaluate(() => {
        const { player, camera, scene, pipeline } = window.__pilot;
        player.apply(camera, 0, 0);
        camera.fov = 62;
        camera.updateProjectionMatrix();
        scene.children.find((o) => o.renderOrder === -1000).position.copy(camera.position);
        pipeline.exposure.reset();
        pipeline.render(scene, camera, { time: 5, dt: 1 / 60 });
        const image = pipeline.renderer.domElement;
        const canvas = document.createElement("canvas");
        canvas.width = 160;
        canvas.height = 90;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(image,0,0,160,90);
        // Only count blue water below the skyline. A valid mask alone
        // cannot detect other geometry covering the water surface.
        const pixels = ctx.getImageData(0,36,160,54).data;
        let blue = 0;
        for (let i=0;i<pixels.length;i+=4) {
          if (pixels[i+2] > pixels[i]+22 && pixels[i+1] > pixels[i]+12) blue++;
        }
        return {jpeg:image.toDataURL("image/jpeg",0.94).split(",")[1],blue};
      });
      console.log("water pixels",blue);
      if (process.argv[3] !== "before" && pose[3] > -60 && blue < 500) errors.push("Water obscured at "+name);
      fs.writeFileSync(process.argv[2] + "/" + name + ".jpg", Buffer.from(jpeg, "base64"));
    }
    if (process.argv[3] !== "before") {
      const result = await p.evaluate(check);
      console.log(result);
      require("node:assert/strict").deepEqual(result.errors, []);
    }
    if (errors.length) throw Error(errors.join("\n"));
  } finally {
    await b.close();
  }
})();

async function check() {
  const T = await import("/node_modules/three/build/three.module.js");
  const { north, middle, poolPlan, paintPool } = await import("/src/pilot/scene/poolPlan.ts");
  const { buildPools } = await import("/src/pilot/scene/poolKit.ts");
  const { world } = window.__pilot;
  const registry = (await (await fetch("/map/skeleton.json")).json()).pools;
  const errors = [];
  function test(ok, msg) { if (!ok && errors.length < 10) errors.push(msg); }
  const circle = radius => Array.from({length:96}, (_,i) => {
    const a = i*Math.PI/48;
    return [radius*Math.cos(a),radius*Math.sin(a)];
  });
  // Isolated example, not a new placement in the resort.
  const toddler = poolPlan({id:"circle", centre:[0,0], water:circle(2).reverse(), deck:circle(3), depths:[0.4,0.4]});
  const live = world.group.getObjectByName("pool-gardens");
  const material = live.getObjectByName("north-coping").material;
  const sample = buildPools({coping:material, poolTile:material}, [toddler]);
  test(sample.obstacles.length === 0 && sample.group.children.length === 3, "Unexpected toddler fittings");
  let rays = 0, crossings = 0;
  for (const plan of [north,middle,toddler]) {
    const { id, centre:[cx,cz], wet, apron } = plan;
    const water = (plan === toddler ? sample.group : live).getObjectByName(id+"-water");
    if (plan !== toddler) {
      const source = registry.find(p => p.id === id);
      for (const [ring, expected] of [[plan.water,source.ring],[plan.deck,source.deck]]) {
        test(JSON.stringify(ring) === JSON.stringify(expected),id+" changed registry");
      }
    }
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 1024;
    const ctx = canvas.getContext("2d");
    ctx.setTransform(64,0,0,64,512-cx*64,512-cz*64);
    paintPool(ctx,plan);
    const pixels = ctx.getImageData(0,0,1024,1024).data;
    for (let i=4;i<1024;i+=13) for (let j=4;j<1024;j+=13) {
      const x = cx+(i+.5-512)/64, z = cz+(j+.5-512)/64;
      const ray = new T.Raycaster(new T.Vector3(x,2,z),new T.Vector3(0,-1,0));
      const hit = ray.intersectObject(water).length > 0;
      rays++;
      test(hit === wet(x,z),id+" mesh "+[x,z]);
      const cut = pixels[(j*1024+i)*4] > 127;
      // 27.5 mm mask inset under lip plus a texel for filtering.
      if (hit !== cut) {
        test(hit && [[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dz]) => !wet(x+dx*.065,z+dz*.065)),
          id+" mask "+[x,z]);
      }
      if (hit && plan !== toddler) test(!world.walkable(x,z),id+" entered water");
    }
    const [from,to,z] = plan === north ? [-168.6,-171.55,20.75] :
      plan === middle ? [-136.5,-135.1,91.95] : [-3.4,-2.5,0];
    test(!apron(from,z) && apron(to,z),id+" missing apron crossing");
    for (const sign of [1,-1]) for (let i=0;i<=60;i++) {
      const x = from+(to-from)*(sign===1 ? i : 60-i)/60;
      crossings++;
      test(!wet(x,z,.38) && (plan===toddler || world.walkable(x,z)),id+" blocked "+[x,z]);
    }
  }
  return { rays, crossings, errors };
}
