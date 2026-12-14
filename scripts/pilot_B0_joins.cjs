// Model-space cross sections. Width means contiguous player-centre clearance.
const fs = require("node:fs");
const assert = require("node:assert/strict");
const {chromium} = require("playwright");
const out = process.argv[2] || "/tmp/pilot-B0";
(async () => {
  fs.mkdirSync(out,{recursive:true});
  const browser = await chromium.launch({
    executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/chromium",
    args:["--no-sandbox","--use-gl=angle","--use-angle=gl-egl","--ignore-gpu-blocklist","--disable-software-rasterizer"],
  });
  try {
    const page = await browser.newPage({viewport:{width:480,height:480}});
    await page.addInitScript(() => {
      const raf = window.requestAnimationFrame.bind(window);
      window.requestAnimationFrame = fn => window.__pilot?.frames && fn.name === "loop" ? 0 : raf(fn);
    });
    await page.goto((process.env.PILOT_BASE || "http://localhost:4731") +
      "/pilot.html?cam=H10&hud=0&q=performance&t=midday");
    await page.waitForFunction(() => window.__pilot?.frames>0,undefined,{timeout:240000});
    const rows = await page.evaluate(async () => {
      const {GATE,MIGUEL,MIGUEL_LEN,INNER,INNER_LENGTH,EVA} = await import("/src/pilot/scene/site.ts");
      const {toWorld} = await import("/src/pilot/util/geom.ts");
      const {G} = await import("/src/pilot/render/globals.ts");
      const {world,player,camera,pipeline,scene} = window.__pilot;
      G.uTime.value = 5;
      pipeline.viewEV = 0;
      return [["north",GATE,0],["miguel",MIGUEL,MIGUEL_LEN-0.15],
        ["return",INNER,INNER_LENGTH-1],["landing",EVA,2.6],["eva",EVA,3.45]]
        .map(([id,f,s]) => {
          const at = (a,c) => toWorld(f,s+a,c);
          const [x,z] = at(0,0);
          const yaw = (360+Math.atan2(f.ax,-f.az)*180/Math.PI)%360;
          const limits = [-1,1].map(sign => {
            let n=0;
            while(n<200 && world.walkable(...at(0,sign*(n+1)/100))) n++;
            if(n===200) throw Error(id+" unbounded scan");
            return sign*n/100;
          });
          const lanes = [-0.3,0,0.3].map(c => {
            const heights = [];
            for (const sign of [1,-1]) for(let i=-8;i<=8;i++) {
              const p = at(sign*i/20,c);
              if(!world.walkable(...p)) throw Error(id+" blocked "+p);
              if(sign===1) heights.push(world.groundY(...p));
            }
            return [c,Math.min(...heights),Math.max(...heights)];
          });
          player.teleport(x,z,yaw,-80);
          player.apply(camera,0,0);
          scene.children.find(o => o.renderOrder === -1000).position.copy(camera.position);
          pipeline.exposure.reset();
          pipeline.render(scene,camera,{time:5,dt:1/60});
          return {id,x,z,y:world.groundY(x,z),yaw,limits,lanes,
            edges:limits.map(c=>at(0,c)),jpeg:pipeline.renderer.domElement.toDataURL("image/jpeg",0.94).split(",")[1]};
        });
    });
    const data = rows.map(({jpeg,...row}) => {
      assert(jpeg.length>5000);
      fs.writeFileSync(out+"/"+row.id+".jpg",Buffer.from(jpeg,"base64"));
      return row;
    });
    fs.writeFileSync(out+"/joins.json",JSON.stringify(data,null,2)+"\n");
    console.table(data);
  } finally { await browser.close(); }
})();
