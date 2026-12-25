// Run against Vite. Output goes outside the checkout unless explicitly requested.
const { chromium } = require("playwright");
const fs = require("node:fs");
const assert = require("node:assert/strict");
const out = process.argv[2] || "/tmp/pilot-B0";
const ids = [...Array.from({length:20}, (_,i) => "H"+(i+1)), "W1", "W1E",
  ...[2706,2708,2709,2710,2549].map(n => "W2-"+n)];
const viewport = {width:360, height:480};

(async () => {
  fs.mkdirSync(out, {recursive:true});
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/chromium",
    args:["--no-sandbox","--use-gl=angle","--use-angle=gl-egl","--ignore-gpu-blocklist","--disable-software-rasterizer"],
  });
  const frames = [], errors = [];
  try {
    for (const time of ["midday","golden"]) {
      const page = await browser.newPage({viewport});
      page.on("pageerror", e => errors.push(e.message));
      page.on("console", m => { if (/Shader Error|CONTEXT_LOST/.test(m.text())) errors.push(m.text()); });
      await page.addInitScript(() => {
        const raf = window.requestAnimationFrame.bind(window);
        window.requestAnimationFrame = fn => window.__pilot?.frames && fn.name === "loop" ? 0 : raf(fn);
      });
      await page.goto((process.env.PILOT_BASE || "http://localhost:4731") +
        "/pilot.html?cam=H1&hud=0&q=performance&t="+time);
      await page.waitForFunction(() => window.__pilot?.frames > 0, undefined, {timeout:240000});
      for (const id of ids) {
        const {jpeg,...row} = await page.evaluate(async id => {
          const {findHero} = await import("/src/pilot/area.ts");
          const {G} = await import("/src/pilot/render/globals.ts");
          const h = findHero(id);
          const {goHero,player,camera,pipeline,scene,store} = window.__pilot;
          camera.fov = h.fov;
          camera.updateProjectionMatrix();
          goHero(h);
          player.apply(camera,0,0);
          scene.children.find(o => o.renderOrder === -1000).position.copy(camera.position);
          G.uTime.value = 5;
          pipeline.exposure.reset();
          const gl = pipeline.renderer.getContext();
          const ms = [];
          for (let i=0;i<1;i++) {
            const start = performance.now();
            pipeline.render(scene,camera,{time:5,dt:1/60});
            gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));
            ms.push(+(performance.now()-start).toFixed(1));
          }
          if (gl.isContextLost()) throw Error("WebGL context lost");
          return {id:h.id,time:store.value.time,quality:store.value.quality,photo:h.photo,
            xyz:camera.position.toArray(),yaw:h.yaw,pitch:h.pitch,fov:camera.fov,
            auto:pipeline.fixedExposure===null,ev:store.value.exposure+pipeline.viewEV,ms,
            jpeg:gl.canvas.toDataURL("image/jpeg",0.94).split(",")[1]};
        }, id);
        assert.equal(row.id,id);
        assert.equal(row.time,time);
        assert.equal(row.quality,"performance");
        assert.deepEqual(errors,[]);
        const bytes = Buffer.from(jpeg,"base64");
        assert(bytes.length>4000, "empty capture "+id);
        fs.writeFileSync(out+"/"+id+"-"+time+".jpg",bytes);
        frames.push(row);
        console.log(id,time,row.ms);
      }
      await page.close();
    }
    fs.writeFileSync(out+"/frames.json", JSON.stringify({browser:browser.version(),viewport,frames},null,2)+"\n");
  } finally {
    await browser.close();
  }
})();
