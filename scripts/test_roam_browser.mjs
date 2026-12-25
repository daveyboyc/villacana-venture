import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";

const server = await preview({preview:{host:"127.0.0.1",port:0,strictPort:false},logLevel:"error"});
const browser = await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
  args:["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]});
try {
  const page = await browser.newPage({deviceScaleFactor:process.env.LIVE_PILOT ? .6 : 1,viewport:{width:320,height:568}});
  const local = "http://127.0.0.1:"+server.httpServer.address().port;
  const base = "https://daveyboyc.github.io/villacana-venture/pr-test/";
  const errors = [];
  page.on("pageerror", e => { console.error(e.message); errors.push(e.message); });
  page.setDefaultTimeout(180000);
  await page.route(base+"**", async route => {
    const response = await page.request.get(route.request().url().replace(base,local+"/"));
    await route.fulfill({response});
  });
  const live = !!process.env.LIVE_PILOT;
  if (live) await page.addInitScript(() => {
    localStorage.setItem("villacana-pilot-settings-v2",JSON.stringify({quality:"performance"}));
  });
  if (!live) await page.route(/\/(pilot\.html|afterlight)(\?|$)/,route => route.fulfill({contentType:"text/html",
    body:`<style>:root{color-scheme:dark}</style><canvas id="view"></canvas><script>
      const player={x:-181.5,z:25.3,yaw:1.2,pitch:-.2,teleport(x,z,y,p) {
        Object.assign(this,{x,z,yaw:y*Math.PI/180,pitch:p*Math.PI/180});
      }};
      window.__pilot={player,world:{groundY:()=>3,walkable:x=>x<0},
        camera:{position:{y:4.6},rotation:{z:0},fov:62},pipeline:{render(){return true}}};
      window.onkeydown=e=>{if(e.code==="KeyW") player.x+=.5};
    </script>`}));
  if (!live) await page.route("**/slice.html?*compare=roam*",route => route.fulfill({contentType:"text/html",
    body:`<canvas id="scene" data-ready="true"></canvas><script>
      setInterval(()=>{const p=parent.readRoamCamera();if(!p)return;const {x,z,yaw,pitch}=p;
        document.querySelector("canvas").dataset.roamPose=[x,z,yaw,pitch].join(",");
      },20);
    </script>`}));
  await page.goto(base+"?view=map&area=north-pool");
  const roam = page.locator("#view-roam");
  await page.waitForFunction(()=>document.querySelector("#view-roam").href.endsWith("cam=H8"));
  for (const width of [320,390,960]) {
    await page.setViewportSize({width,height:568});
    assert.ok(await page.locator("#app-nav").evaluate(el=>el.scrollWidth<=el.clientWidth),"nav overflow at "+width);
  }
  // Opening Afterlight goes straight to the original build; the page with the 3D model needs "compare".
  await roam.click();
  await page.waitForURL("**/afterlight?cam=H8");
  await page.goto(base+"roam.html?cam=D2");
  await page.waitForURL("**/afterlight?cam=D2");
  await page.goto(base+"roam.html?cam=D2&pose=-181.5,25.3,40,-5");
  await page.waitForURL("**/afterlight?cam=D2&pose=-181.5,25.3,40,-5");
  await page.goto(base+"roam.html");
  await page.waitForURL("**/afterlight?cam=H1");
  await page.goto(base+"roam.html?cam=H8&compare=1");
  assert.equal(await page.locator("#start").inputValue(),"H8");
  assert.ok((await page.locator("iframe").getAttribute("src")).endsWith("/pilot.html?cam=H8"));
  await page.waitForFunction(()=>window.readRoamCamera?.());
  await page.waitForFunction(()=>document.querySelector("canvas").getContext("2d").getImageData(180,180,1,1).data[3]===255);
  mkdirSync("layout-checks.local",{recursive:true});
  if (live) await page.waitForFunction(()=>document.querySelector("iframe").contentWindow.__pilot?.frames>1);
  await page.screenshot({path:live?"layout-checks.local/roam-live.png":"layout-checks.local/roam.png"});
  for (const width of [320,390,561,901,960]) {
    await page.setViewportSize({width,height:568});
    assert.ok(await page.locator("nav").evaluate(el=>el.scrollWidth<=el.clientWidth),"Roam overflow at "+width);
    for (const name of ["3D map","Game"]) {
      await page.getByRole("link",{name,exact:true}).click({trial:true});
    }
  }
  console.log("Afterlight ready");
  assert.equal(await page.locator("#model-scene").count(),0);
  const read = () => page.evaluate(()=> {
    const {x,z,yaw,pitch} = window.readRoamCamera();
    return [x,z,yaw,pitch];
  });
  const before = await read();
  await page.evaluate(()=>window.original = document.querySelector("#pilot").contentWindow.__pilot.player);
  await page.locator("#model").click();
  const synced = () => page.waitForFunction(()=>{
    const scene = document.querySelector("#model-scene")?.contentDocument?.querySelector("#scene");
    const pose = scene?.dataset.roamPose?.split(",").map(Number);
    const {x,z,yaw,pitch} = window.readRoamCamera();
    const view = document.querySelector("#pilot").contentDocument.querySelector("#view");
    return pose && [x,z,yaw,pitch].every((v,i)=>Math.abs(v-pose[i])<.0001) && getComputedStyle(view).opacity==="0";
  });
  await synced();
  assert.deepEqual(await read(),before);
  assert.ok(await page.evaluate(()=>{
    const frame=document.querySelector("#pilot");
    return getComputedStyle(frame).colorScheme === getComputedStyle(frame.contentDocument.documentElement).colorScheme;
  }),"mismatched iframe colour scheme can obscure the model");
  assert.equal(new URL(page.url()).searchParams.get("mode"),"model");
  console.log("3D model aligned",before);
  if (live) await page.screenshot({path:"layout-checks.local/roam-model.png"});
  await page.keyboard.down("w");
  await page.waitForFunction(([x,z])=>Math.hypot(window.original.x-x,window.original.z-z)>.01,before);
  await page.keyboard.up("w");
  await synced();
  await page.keyboard.press("v");
  await page.waitForFunction(()=>document.querySelector("#model-scene").hidden);
  assert.ok(await page.evaluate(()=>window.original===document.querySelector("#pilot").contentWindow.__pilot.player));
  assert.ok(!new URL(page.url()).searchParams.has("mode"));
  if (!live) {
    assert.ok(await page.evaluate(()=>document.querySelector("#pilot").contentWindow.__pilot.pipeline.render()));
    await page.keyboard.press("v");
    await synced();
    await page.locator("#afterlight").click();
    assert.ok(await page.locator("#model-scene").isHidden());
  }
  console.log("Returned to same player");
  await page.locator("#toggle").click();
  assert.ok(await page.locator("figure").isHidden());
  if (!live) {
    await page.setViewportSize({width:320,height:568});
    assert.ok(await page.locator("nav").evaluate(el=>el.scrollWidth<=el.clientWidth));
    await page.selectOption("select","H4");
    await page.waitForURL("**/roam.html?cam=H4&compare=1");
    await page.waitForFunction(()=>document.querySelector("#inspect").href.includes("-181.50"));
  }
  const beforeMap = await read();
  await page.locator("#inspect").click();
  await page.waitForFunction(()=>document.querySelector("#resort-scene")?.src.includes("inspect="));
  const coords = new URL(page.url()).searchParams.get("inspect");
  const [mx,mz] = coords.split(",").map(Number);
  assert.ok(Math.hypot(mx-beforeMap[0],mz-beforeMap[1])<.02);
  assert.equal(new URL(await page.locator("#resort-scene").getAttribute("src")).searchParams.get("inspect"),coords);
  const returnUrl = new URL(await roam.evaluate(a=>a.href));
  assert.equal(returnUrl.searchParams.get("cam"),live ? "H8" : "H4");
  const [rx,rz,heading,tilt] = returnUrl.searchParams.get("pose").split(",").map(Number);
  const [x,z,,,bearing] = coords.split(",").map(Number);
  assert.deepEqual([rx,rz,heading],[x,z,-bearing]);
  if (!live) {
    await page.goto((await roam.evaluate(a=>a.href)).replace("/afterlight","/roam.html")+"&compare=1");
    await page.waitForFunction(()=>window.readRoamCamera?.());
    const [px,pz,yaw,pitch] = await read();
    assert.deepEqual([px,pz],[rx,rz]);
    assert.ok(Math.abs(yaw*180/Math.PI-heading)<.001 && Math.abs(pitch*180/Math.PI-tilt)<.001);
    await page.goto(base+"roam.html?cam=H8&compare=1&pose=12,4,0,0");
    await page.waitForFunction(()=>document.querySelector("#status").textContent.includes("outside"));
    assert.equal((await read())[0],-181.5);
  }
  if (live) {
    await page.frameLocator("#resort-scene").locator('#scene[data-ready="true"]').waitFor();
    const scene = page.frameLocator("#resort-scene");
    assert.equal(await scene.locator("#layout-details:visible").count(),0);
    assert.equal(await scene.locator("#scene").getAttribute("data-details"),"done");
    const centre = await page.frameLocator("#resort-scene").locator("#overview-controls").getAttribute("data-centre");
    await roam.dispatchEvent("pointerdown");
    const pose = new URL(await roam.evaluate(a=>a.href)).searchParams.get("pose").split(",").map(Number);
    assert.ok(Math.abs(pose[2]-heading)<.02);
    const [cx,cz] = centre.split(",").map(Number);
    assert.ok(Math.hypot(x-cx,z-cz)<.1,centre+" vs "+coords);
  }
  if (live) {
    await page.goto((await roam.evaluate(a=>a.href)).replace("/afterlight","/roam.html")+"&compare=1");
    await page.waitForFunction(()=>window.readRoamCamera?.());
  }
  const [sx,sz] = await read();
  await page.keyboard.down("w");
  await page.waitForFunction(([x,z])=>{
    const p=window.readRoamCamera();
    return Math.hypot(p.x-x,p.z-z)>.05;
  },[sx,sz]);
  await page.keyboard.up("w");
  // Wait for the pilot's walking inertia to settle before measuring the transfer.
  let previous = await read();
  for (let i=0; i<30; i++) {
    await page.waitForTimeout(100);
    const next = await read();
    if (Math.hypot(next[0]-previous[0],next[1]-previous[1])<.00001) break;
    previous = next;
  }
  const [gx,gz,yaw] = await read();
  const scene = page.frameLocator("#resort-scene");
  await page.getByRole("link",{name:"Game",exact:true}).click();
  await page.waitForURL(base+"?view=fps&roamPose=*");
  await page.waitForFunction(()=>document.querySelector("#resort-scene")?.src.includes("camera=first"));
  assert.equal(await page.locator("#view-fps").getAttribute("aria-pressed"),"true");
  const game = scene.locator('#scene[data-ready="true"]');
  await game.waitFor();
  const [px,pz] = (await game.getAttribute("data-player")).split(",").map(Number);
  assert.ok(Math.hypot(gx-px,gz-pz)<.001,"Game starts where Roam stopped");
  assert.ok(Math.abs(Math.sin((Number(await game.getAttribute("data-yaw"))-yaw)/2))<.001);
  console.log("Game position and heading matched",px,pz,yaw);
  assert.deepEqual(errors,[]);

  console.log("PASS main nav, map, two-way switch, movement and Inspect handoff",coords);
} finally {
  await browser.close();
  await server.close();
}
