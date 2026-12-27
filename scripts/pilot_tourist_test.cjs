// Fast route regression against the real pilot map, with no WebGL render.
const assert = require("node:assert/strict");
const { test } = require("node:test");
const { chromium } = require("playwright");
const { touristRoute } = require("./pilot_tourist_route.cjs");
const { review, summarize } = require("./pilot_tourist.cjs");

test("the meter separates suspected flashes, actual shadow edges and missing samples", () => {
  const row = (frame, hdr, sun, n=100) => ({frame, snags: [], patches: {W2: {hdr,sun,n}}});
  const flags = review([row(0,.1,0), row(1,.5,0), row(2,.9,1), row(3,.2,1,10),
    {frame:4, snags:["stalled"]}]);
  assert.deepEqual(flags.map(f=>[f.frame,f.reason]), [[1,"brightness change"],[4,"stalled"]]);
});

test("invalid routes do not start", async () => {
  for (const fps of [0,1.5,61]) await assert.rejects(touristRoute({fps}), /fps/);
  for (const offset of [NaN,.26,-.26]) await assert.rejects(touristRoute({offset}), /offset/);
});

test("H1 round trip at five offsets, capture cadence independence and a forced snag", async () => {
  const browser = await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/chromium"});
  try {
    const page = await browser.newPage();
    await page.route("**/tourist-test", r=>r.fulfill({contentType:"text/html",body:"<!doctype html>"}));
    await page.goto((process.env.PILOT_BASE || "http://localhost:4731")+"/tourist-test");
    await page.evaluate(async () => {
      const { Scene, PerspectiveCamera } = await import("/node_modules/three/build/three.module.js");
      const { buildWorld } = await import("/src/pilot/scene/world.ts");
      const { PRESETS } = await import("/src/pilot/config.ts");
      const { Player } = await import("/src/pilot/camera/player.ts");
      const { findHero } = await import("/src/pilot/area.ts");
      const world = await buildWorld(new Scene(), ()=>{}, PRESETS.performance);
      const h = findHero("H1");
      window.freshWalk = blocked => {
        const player = new Player({walkable:blocked ? ()=>false : world.walkable, groundY:world.groundY, slide:blocked ? undefined : world.slide});
        player.teleport(h.x,h.z,h.yaw,h.pitch,h.y);
        window.__pilot = {player, world, camera:new PerspectiveCamera(), store:{value:{motion:1}},
          pipeline:{renderer:{shadowMap:{}}}};
      };
    });
    async function walk(offset, fps, blocked=false, route="fork", slow=false) {
      await page.evaluate(b=>window.freshWalk(b),blocked);
      await page.evaluate(touristRoute,{offset,fps,route,slow});
      return page.evaluate(()=>{
        const frames = [];
        do { frames.push(window.__tourist.next()); } while (!frames.at(-1).done);
        return frames;
      });
    }
    for (const [offset,slow] of [[0,false],[-.25,false],[.25,false],[0,true]]) {
      const frames=await walk(offset,2,false,"north",slow);
      const end=frames.at(-1);
      assert.deepEqual(summarize(frames,false).failures,[]);
      assert.deepEqual([...new Set(frames.map(f=>f.leg))],
        ["outbound","clockwise","counterclockwise","return"]);
      assert.ok(end.deckMetres>80 && end.distance>140);
      assert.ok(end.time > (slow ? 130 : 70));
      if (!slow && offset===0) {
        const replay=await walk(offset,6,false,"north");
        assert.deepEqual(replay.flatMap(f=>f.inputs),frames.flatMap(f=>f.inputs));
        assert.deepEqual(replay.at(-1).playerXZ,end.playerXZ);
        assert.ok(summarize(frames.map(f=>({...f,patches:{}})),true)
          .failures.some(f=>f.includes("link6.75")));
      }
    }
    for (const offset of [0,-.15,.15,-.25,.25]) {
      const frames = await walk(offset,4);
      const first = frames[0], last = frames.at(-1);
      assert.equal(first.time,0);
      assert.deepEqual(first.inputs,[]);
      assert.deepEqual(last.snags,[]);
      assert.ok(Math.hypot(...last.playerXZ.map((v,i)=>v-first.playerXZ[i])) < .1);
      assert.ok(last.distance>45 && Math.max(...frames.map(f=>f.station))>10.5);
      const gates = [];
      for (let i=1; i<frames.length; i++) {
        const a = frames[i-1], b = frames[i];
        assert.ok(b.distance-a.distance<=2.1*b.dt+.001);
        if ((b.station>=0)!==(a.station>=0)) {
          assert.ok(Math.abs(b.lateral)<.45);
          gates.push(b.leg);
        }
      }
      assert.deepEqual(gates,["outbound","return"]);
      const repeat = await walk(offset,6);
      assert.deepEqual(repeat.flatMap(f=>f.inputs),frames.flatMap(f=>f.inputs));
      assert.deepEqual(repeat.at(-1).playerXZ,last.playerXZ);
    }
    assert.match((await walk(0,4,true)).at(-1).snags[0],/stalled/);
  } finally { await browser.close(); }
});

test("fork review requires matched stone in shadow and reports the first two-stop transition", () => {
  const {forkReview} = require("./pilot_tourist.cjs");
  const sample = (frame, hdr, sun=0, n=40) => ({frame, leg:"outbound", patches:{
    "E1.00":{n:50,hdr:.1,sun:0}, "E2.25":{n,hdr,sun},
  }});
  const {bySide,samples} = forkReview([sample(0,.6,.2),sample(1,.7,0,10),sample(2,.3),sample(3,.5)]);
  assert.deepEqual(samples.map(s=>s.frame),[2,3]);
  assert.equal(bySide.E.firstFlag,3);
  assert.equal(bySide.E.median,4);
  assert.equal(bySide.W.median,null);
});
