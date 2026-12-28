// Exercise exceptional grid positions without moving the player off public ground.
// Vite only. The real browser walk is in dashboard-hud.mjs.
import { chromium } from "playwright";
import assert from "node:assert/strict";

const browser = await chromium.launch({executablePath: process.env.CHROMIUM});
try {
  const p = await browser.newPage({isMobile:true,hasTouch:true});
  const cdp = await p.context().newCDPSession(p);
  await p.route("**/src/pilot/main.ts*", route => route.fulfill({
    contentType:"text/javascript",
    body:`
      import "/src/pilot/ui/pilot.css";
      import "/src/play-notes.css";
      document.body.insertAdjacentHTML("beforeend",'<section id="notes-tool" data-source="afterlight"><div id="play-notes-hud"><button id="pn-capture">Note</button><button id="pn-open-drawer">0 saved</button></div></section>');
      import {mountCoverage} from "/src/pilot/ui/coverage.ts";
      document.body.classList.add("touch");
      for (const id of ["title","loader"]) document.getElementById(id).hidden = true;
      document.getElementById("hud").hidden = false;
      window.updateArea = mountCoverage(() => () => {});
    `
  }));
  await p.goto(new URL("afterlight",process.argv[2] || "http://127.0.0.1:4572/").href);
  const move = (x,z) => p.evaluate(([x,z]) => window.updateArea(true,x,z),[x,z]);
  await p.waitForFunction(() => !!window.updateArea);
  await p.waitForFunction(() => {
    window.updateArea(true,-155.33,38.82);
    return document.querySelector("#area-access").hash === "#elena";
  });
  for (const [width,height] of [[320,480],[320,640],[390,844],[844,390],[568,320]]) {
    await p.setViewportSize({width,height});
    const inset = {top:width>height?0:24,bottom:16,left:width>height?36:0,right:width>height?36:0};
    await cdp.send("Emulation.setSafeAreaInsetsOverride",{insets:inset});
    const box = await p.locator("#area-status").boundingBox();
    assert.ok(box.x >= inset.left && box.y >= inset.top && box.x + box.width <= width-inset.right);
    for (const control of [".hud-top","#stick","#btn-run","#btn-crouch","#pn-capture","#pn-open-drawer"]) {
      const b = await p.locator(control).boundingBox();
      assert.ok(b && (box.x+box.width <= b.x || box.x >= b.x+b.width ||
        box.y+box.height <= b.y || box.y >= b.y+b.height), width + " " + control);
    }
    const run = await p.locator("#btn-run").boundingBox();
    const saved = await p.locator("#pn-open-drawer").boundingBox();
    assert.ok(saved.y+saved.height <= run.y || saved.x >= run.x+run.width, "Saved Notes overlaps Hurry");
    console.log(width,height,box);
  }
  await move(-138.37,83.9);
  await move(-138.37,84.1);
  assert.equal(await p.innerText("#area-name"),"Elena");
  await move(-138.37,84.4);
  assert.equal(await p.innerText("#area-name"),"Middle Pool");
  await move(-138.37,83.9);
  assert.equal(await p.innerText("#area-name"),"Middle Pool");
  await move(-138.37,83.6);
  assert.equal(await p.innerText("#area-name"),"Elena");
  await move(999,999);
  assert.equal(await p.innerText("#area-name"),"Unknown area");
  assert.equal(await p.locator("#area-status a[href]").count(),0);
  await p.route("**/scorecard.json", route => route.fulfill({status:503}));
  await p.reload();
  await p.waitForFunction(() => {
    window.updateArea(true,-155.33,38.82);
    return document.querySelector("#area-evidence").textContent === "Data unavailable";
  });
  assert.equal(await p.locator("#area-status a[href]").count(),0);
  console.log("PASS safe areas, boundary stability, unknown location and missing grid");
} finally {
  await browser.close();
}
