// The real drawer, IndexedDB and relay client. No production traffic or credentials.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");

(async () => {
  process.env.VITE_PLAY_NOTES_RELAY_URL = "https://villacana-play-notes.daveyboyc.workers.dev";
  const { createServer } = await import("vite");
  const { validNote, noteId } = await import("../integrations/play-notes-relay/intake.js");
  const server = await createServer({server:{host:"127.0.0.1",port:4783,strictPort:true},logLevel:"error"});
  await server.listen();
  const browser = await chromium.launch({executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE});
  try {
    for (const mobile of [false,true]) {
      const page = await browser.newPage({viewport:mobile ? {width:390,height:844} : {width:880,height:500},hasTouch:mobile,isMobile:mobile});
      const receipts = new Set(), errors = [];
      let attempts = 0;
      page.on("pageerror", e=>errors.push(e.message));
      await page.route("**/recovery", r=>r.fulfill({contentType:"text/html",body:"<main></main>"}));
      await page.route("https://api.github.com/**",r=>r.fulfill({json:[...receipts].map((id,i)=>({
        number:100+i,body:"<!-- photo-note:"+id+" -->",user:{login:"github-actions[bot]"},
        state:i===2?"closed":"open",state_reason:i===2?"completed":null,assignees:i===1?[{}]:[]
      }))}));
      await page.route("https://villacana-play-notes.daveyboyc.workers.dev/**",async r=>{
        const req=r.request(), id=new URL(req.url()).searchParams.get("id");
        if(req.method()==="POST"){
          attempts++;
          const data=req.postDataJSON();
          assert.equal(data.id,id);
          if (data.meta.capture) {
            assert.deepEqual(data.meta.categories, mobile ? ["Blocked route"] : []);
            assert.equal(data.meta.comment, mobile ? "Blocked route" : "Check this wall");
            assert.equal(data.meta.target, null);
          }
          assert.ok(noteId.test(id) && validNote(data,id), "Worker must accept the submitted capture");
          assert.equal(req.headers()["x-play-notes-passcode"],undefined);
          if (attempts===1 || attempts===5) return r.abort("failed");
          receipts.add(id);
          if(attempts===2) return r.fulfill({status:202,json:{ok:true}});
        }
        return r.fulfill({json:{ok:true,commitSha:"b".repeat(40),githubPath:"feedback/play-notes/"+id,githubUrl:"https://github.com/daveyboyc/villacana-venture/tree/play-notes/feedback/play-notes/"+id}});
      });
      await page.goto("http://127.0.0.1:4783/recovery");
      await page.evaluate(async()=>{
        const store=await import("/src/play-notes-store.ts");
        const image="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aK1UAAAAASUVORK5CYII=";
        const v=[0,0,0];
        for(const syncState of ["local","syncing","error"]){
          const id=store.makeNoteId("north-pool");
          await store.saveNoteLocal({id,syncState,cleanDataUrl:image,annotatedDataUrl:image,meta:{version:1,id,createdAt:new Date().toISOString(),area:{id:"north-pool",name:"North",distanceM:0},player:{position:v},camera:{position:v,lookAt:v,yawDeg:0,pitchDeg:0},comment:"test",links:{},highlights:[],raycast:{meshNames:[]}}});
        }
      });
      async function mount(){
        await page.evaluate(async()=>{
          const {createPlayNotes}=await import("/src/play-notes.ts");
          const v=[0,0,0];
          const image=document.createElement("canvas").toDataURL();
          createPlayNotes({
            hud:document.querySelector("main"),resetInput(){},onBusyChange(){},
            scene:{traverse(){},updateMatrixWorld(){}},
            captureSnapshot:()=>({
              source:"afterlight",cleanDataUrl:image,capture:{width:300,height:150,orientation:"landscape"},
              viewport:{width:innerWidth,height:innerHeight,devicePixelRatio,mobile:navigator.maxTouchPoints>0},
              focalLengthMm:15,
              cameraPosition:v,cameraQuaternion:[0,0,0,1],cameraLookAt:v,cameraDirection:v,
              cameraFov:60,cameraAspect:2,yawDeg:0,pitchDeg:0,view:"first",playerPosition:v,
              area:{id:"north-pool",name:"North",distanceM:0},links:{inspectUrl:"./base"},
            }),
          }).setEnabled(true);
        });
        await page.waitForFunction(()=>document.querySelector("#pn-count").textContent==="3");
      }
      await mount();
      assert.match(await page.locator("#pn-delivery").innerText(),/3 local/);
      assert.equal(attempts,0);
      await page.reload();
      await page.evaluate(()=>{location.hash="uploadSavedNotes"});
      await mount();
      assert.ok(!page.url().includes("uploadSavedNotes"));
      assert.equal(attempts,0);
      assert.match(await page.locator("#pn-drawer-subtitle").innerText(),/public GitHub/);
      await page.getByRole("button",{name:"Publish to GitHub (3)"}).click();
      await page.waitForFunction(()=>document.querySelectorAll('.pn-sync-pill[data-state=synced]').length===2);
      await page.reload();
      await mount();
      await page.waitForFunction(()=>document.querySelector("#pn-delivery").textContent==="uploaded");
      await page.click("#pn-open-drawer");
      await page.getByText(/Resolved · #/).waitFor();
      assert.match(await page.locator("#pn-notes-list").innerText(),/Under review/);
      assert.equal(attempts,4);
      assert.equal(receipts.size,3);
      await page.click("#pn-drawer-close");
      await page.click("#pn-capture");
      await page.click("#pn-skip-highlight");
      if (mobile) await page.getByRole("button", {name:"Blocked route"}).tap();
      else await page.fill("#pn-comment","Check this wall");
      assert.match(await page.locator("#pn-save").innerText(),/public/);
      await page.click("#pn-save");
      await page.waitForFunction(()=>document.querySelector(".pn-sync-pill[data-state=error]"));
      assert.equal(receipts.size,3);
      await page.evaluate(()=>window.dispatchEvent(new Event("online")));
      await page.waitForFunction(()=>document.querySelector("#pn-count").textContent==="4" &&
        document.querySelector("#pn-delivery").textContent==="uploaded");
      assert.equal(receipts.size,4);
      assert.deepEqual(errors,[]);
      await page.close();
      console.log("PASS",mobile?"touch":"desktop","three legacy notes, receipt, issue states and new automatic save after reconnect");
    }
  }finally{await browser.close();await server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
