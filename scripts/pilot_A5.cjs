// Vite only. Compare opt-in finishes on identical meshes, pose, light and time.
const { chromium } = require("playwright");
const fs = require("node:fs");
const assert = require("node:assert/strict");
const out = process.argv[2] || "layout-checks.local/A5";
const views = [
  ["sign", 11.38, -.51, 107, -12, 1.62],
  ["corner", 10.55, .12, 113, -10, 1.02],
  ["porch", 28.6, 0, 17, -23, 1.62],
  ["reverse", 32.65, .18, 268, -28, 1.62],
  ["cover", 30.4, .35, 302, -58, .86],
];
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/chromium",
    args: ["--no-sandbox", "--use-gl=angle", "--use-angle=gl-egl", "--ignore-gpu-blocklist", "--enable-gpu", "--ozone-platform=headless"],
    env: { ...process.env, EGL_PLATFORM: "surfaceless", LIBGL_ALWAYS_SOFTWARE: "1", LP_NUM_THREADS: "3" },
  });
  try {
    for (const light of ["midday", "golden"]) {
      const page = await browser.newPage({ viewport: { width: 480, height: 460 } });
      const errors = [];
      page.on("pageerror", e => errors.push(e.message));
      page.on("console", m => { if (/Shader Error|VALIDATE_STATUS/.test(m.text())) errors.push(m.text()); });
      await page.addInitScript(() => {
        const raf = window.requestAnimationFrame.bind(window);
        window.requestAnimationFrame = fn => raf(t => {
          if (!window.__pilot?.frames || fn.name !== "loop") fn(t);
        });
      });
      const base = process.env.PILOT_BASE || "http://localhost:4731";
      await page.goto(base + "/pilot.html?cam=W1&hud=0&q=performance&t=" + light);
      await page.waitForFunction(() => window.__pilot?.frames > 0, null, { timeout: 240000 });
      assert.equal(await page.evaluate(() => window.__pilot.store.value.time),light);
      const result = await page.evaluate(async views => {
        const { scene, world, camera, player, pipeline } = window.__pilot;
        const w1 = await import("/src/pilot/areas/W1/plan.ts");
        const w2 = await import("/src/pilot/areas/W2/plan.ts");
        const { toWorld } = await import("/src/pilot/util/geom.ts");
        const { limewash, castIron, clayWearGLSL } = await import("/src/pilot/render/materials/weathering.ts");
        const { paving } = await import("/src/pilot/areas/W2/surfaces.ts");
        const west = s => [...w1.point(s,0), w1.level(s)];
        const east = s => [...toWorld(w2.axis,s,0), w2.floor(s)];
        const sign = limewash({start:west(11.5),end:west(w1.join)},2.49,.39,.92,.95);
        const grade = {start:east(29.5),end:east(w2.end)};
        const porch = limewash(grade,3.13,.12,.04,.74);
        // Confine the A1 adapter to this fixture. Only the clay side of
        // private joints, before glazed inserts. No change to lane or mat.
        const tiles = paving(), compile = tiles.onBeforeCompile;
        tiles.customProgramCacheKey = () => "A5-test-clay";
        tiles.onBeforeCompile = (shader,r) => {
          compile(shader,r);
          const marker = "if(porch){";
          // Set the base roughness first so it cannot overwrite the worn lip.
          const rough = "s.rough=.91-.24*clay+.09*mottle;";
          if (![marker, rough, "PS pilotSurface("].every(token => shader.fragmentShader.split(token).length === 2))
            throw Error("W2 fixture changed");
          shader.fragmentShader = shader.fragmentShader
            .replace("PS pilotSurface(",clayWearGLSL+"\nPS pilotSurface(")
            .replace(rough,"")
            .replace(marker,rough+"\nif(porch||tread) wearClay(s,wp,edge-joint,fw,.95);\n"+marker);
        };
        const replacements = Object.entries({
          "W1-stucco":sign, "W2-lime":porch, "W2-painted":porch,
          "W2-oxidised-iron":castIron(grade,[.003,.007],.93), "W2-clay":tiles,
        }).map(([name,mat]) => {
          const mesh = world.group.getObjectByName(name);
          if (!mesh) throw Error("Missing "+name);
          return {mesh, mats:[mesh.material,mat]};
        });
        const sheet = document.createElement("canvas"), ctx = sheet.getContext("2d");
        const w = 480,h = 460;
        sheet.width = 2*w;
        sheet.height = views.length*h;
        const stats = [];
        for (const [row,[id,s,c,yaw,pitch,eye]] of views.entries()) {
          const [x,z] = row < 2 ? w1.point(s,c) : w2.at(s,c);
          player.teleport(x,z,yaw,pitch,world.groundY(x,z)+eye);
          if (world.sections.update(x,z,true)) pipeline.renderer.shadowMap.needsUpdate = true;
          pipeline.viewEV = 1.15;
          camera.fov = 68;
          camera.updateProjectionMatrix();
          player.apply(camera,0,0);
          scene.children.find(o=>o.renderOrder===-1000).position.copy(camera.position);
          for (let col=0;col<2;col++) {
            for (const {mesh,mats} of replacements) mesh.material = mats[col];
            pipeline.exposure.reset();
            pipeline.render(scene,camera,{time:5,dt:1/60});
            ctx.drawImage(pipeline.renderer.domElement,col*w,row*h,w,h);
          }
          const a = ctx.getImageData(0,row*h,w,h).data;
          const b = ctx.getImageData(w,row*h,w,h).data;
          let changed=0, before=0, after=0, total=0;
          for(let i=0;i<a.length;i+=4){
            if (Math.abs(b[i]-a[i])+Math.abs(b[i+1]-a[i+1])+Math.abs(b[i+2]-a[i+2])>12) changed++;
            if(Math.min(a[i],a[i+1],a[i+2])>=254) before++;
            if(Math.min(b[i],b[i+1],b[i+2])>=254) after++;
            total+=b[i+1];
          }
          stats.push({id,changed,before,after,mean:total/(w*h)});
        }
        return { stats, jpg:sheet.toDataURL("image/jpeg",.95).split(",")[1] };
      }, views);
      console.log(light,result.stats);
      fs.writeFileSync(out+"/"+light+".jpg",Buffer.from(result.jpg,"base64"));
      assert.deepEqual(errors,[]);
      for(const r of result.stats) {
        assert(r.changed>100 && r.mean>12 && r.mean<245,r.id+" missing comparison");
        assert(r.after<=r.before+22,r.id+" new clipped highlights");
      }
      await page.close();
    }
  } finally { await browser.close(); }
})();
