// Vite, performance preset. Sample the actual packed directional depth map
// after teleporting so a caster outside the active camera cannot pass.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const [, , url = "http://localhost:5173", dir] = process.argv;

async function visit({ id, view }) {
  const { passages } = await import("/src/pilot/coverage/passages.ts");
  const { toWorld } = await import("/src/pilot/util/geom.ts");
  const { silviaPlacement: p } = await import("/src/silvia-map.ts");
  const { silviaPlan } = await import("/src/silvia-tunnel.ts");
  const { Vector3 } = await import("/node_modules/three/build/three.module.js");
  const { frame, plan } = passages.find(a => a.id === id) ?? {
    frame: { ox:p.entry[0], oz:p.entry[1], ax:p.forward[0], az:p.forward[1],
      cx:-p.forward[1], cz:p.forward[0] }, plan:silviaPlan,
  };
  const pilot = window.__pilot;
  const { sun, renderer } = pilot.pipeline;
  const reverse = view === "exit";
  // Cervantes runs across the mouth of tun-008. Stay on the street
  // instead of stepping through its opposite frontage to take a view.
  const entry = id === "tun-008" ? -0.85 : -1.7;
  // Isabel has a hedge on the far side of its cross lane.
  const exit = id === "tun-007" ? 1 : 1.7;
  const s = view === "inside" ? plan.length/2 : reverse ? plan.length+exit : entry;
  const [x,z] = toWorld(frame,s,0);
  const yaw = Math.atan2(frame.ax,-frame.az)*180/Math.PI + (reverse ? 180 : 0);
  pilot.goHero({ id,x,z,yaw,pitch:-9 }, false);
  for (let i=0; i<2; i++) await new Promise(resolve => requestAnimationFrame(resolve));
  const result = { id, view, walkable:pilot.world.walkable(x,z) };
  if (id !== "silvia") {
    const { map, matrix, bias, normalBias } = sun.shadow;
    const { width, height } = map;
    const samples = [];
    for (const c of [-0.6,0,0.6]) {
      for (let a=0.5; a<plan.length; a+=0.5) {
        const [u,v] = toWorld(frame,a,c);
        const point = new Vector3(u,pilot.world.terrainY(u,v)+0.008+normalBias,v).applyMatrix4(matrix);
        if (point.toArray().some(n => !(n > 0 && n < 1))) throw Error(id+" outside shadow map");
        samples.push({ x:Math.floor(point.x*width), y:Math.floor(point.y*height),
          depth:point.z+bias, middle:Math.abs(a-plan.length/2)<1 });
      }
    }
    const left = Math.min(...samples.map(p => p.x)), bottom = Math.min(...samples.map(p => p.y));
    const w = Math.max(...samples.map(p => p.x))-left+1, h = Math.max(...samples.map(p => p.y))-bottom+1;
    const rgba = new Uint8Array(4*w*h);
    renderer.readRenderTargetPixels(map,left,bottom,w,h,rgba);
    const shaded = samples.filter(p => {
      const i = 4*((p.y-bottom)*w+p.x-left);
      // Three.js unpackRGBAToDepth, with 8-bit channels
      const d = (rgba[i]+(rgba[i+1]+(rgba[i+2]+rgba[i+3]/255)/256)/256)/256;
      return d > 0 && d < p.depth;
    });
    Object.assign(result, { shaded:shaded.length, total:samples.length,
      middle:shaded.filter(p => p.middle).length, middleTotal:samples.filter(p => p.middle).length });
  }
  result.image = document.querySelector("#view").toDataURL();
  return result;
}

(async () => {
  const browser = await chromium.launch({ executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
    args:process.env.MESA === "1"
      ? ["--use-gl=angle","--use-angle=gl-egl","--ignore-gpu-blocklist","--disable-software-rasterizer"]
      : ["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"] });
  try {
    const page = await browser.newPage({ viewport:{ width:800, height:450 } });
    page.setDefaultTimeout(240000);
    page.on("pageerror", e => console.error(e.message));
    await page.routeWebSocket("**/*", () => {});
    await page.goto(url+"/afterlight?cam=H1&q=performance&t=midday&hud=0");
    await page.waitForFunction(() => window.__pilot?.frames >= 5);
    if (dir) fs.mkdirSync(dir,{recursive:true});
    const failures = [];
    for (const id of ["tun-002","tun-003","tun-004","tun-005","tun-006","tun-007","tun-008","silvia"]) {
      for (const view of dir ? ["inside","entry","exit"] : ["inside"]) {
        const { image,...r } = await page.evaluate(visit,{id,view});
        if (dir) fs.writeFileSync(dir+"/"+id+"-"+view+".png",Buffer.from(image.split(",")[1],"base64"));
        console.log(JSON.stringify(r));
        if (!r.walkable) failures.push(r);
        if (id !== "silvia" && (r.shaded < r.total*0.5 || r.middle < r.middleTotal*0.9)) failures.push(r);
      }
    }
    assert.deepEqual(failures,[]);
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode=1; });
