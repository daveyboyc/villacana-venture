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
      // Look through the actual patio batch. The gate and lawn flights
      // face different approaches, with the same private landing above.
      const { GATE } = await import("/src/pilot/scene/site.ts");
      const { toWorld } = await import("/src/pilot/util/geom.ts");
      const { Raycaster, Vector3 } = await import("/node_modules/three/build/three.module.js");
      const paving=world.group.getObjectByName("north-pool-north-patios");
      paving.updateWorldMatrix(true,false);
      const ray=new Raycaster(new Vector3(),new Vector3(0,-1,0));
      for (const [a,c,height] of [
        [-4.62,2.52,.15],[-4.44,2.77,.30],[-4.24,3.07,.45],
        [-5.54,10.13,.15],[-5.24,10.11,.30],[-4.92,10.09,.45],
        [-4.33,6.45,.45],[-2.39,5.61,.45],[-3,10.95,.45],
      ]) {
        const [x,z]=toWorld(GATE,a,c);
        ray.ray.origin.set(x,1,z);
        const hit=ray.intersectObject(paving,false)[0];
        if (!hit || Math.abs(hit.point.y-height)>.001 || world.walkable(x,z))
          throw Error("Missing or accessible private patio at "+[a,c,height]);
      }
      // The dark topsoil shares the doormat batch. Casting at stone
      // alone misses a soil cap bridging an opening. Check the full
      // width of each private flight, including the rounded ends.
      const soil=world.group.getObjectByName("doormats");
      soil.updateWorldMatrix(true,false);
      for (const [a,c,da,dc,run,bow] of [
        [-3.86,2.60,-.92,.67,.32,.048],[-5.12,9.67,.07,.85,.30,.013],
      ]) {
        const width=Math.hypot(da,dc);
        for(let i=0;i<3;i++) for(let k=0;k<101;k++) {
          const t=(k+.5)/101;
          const d=((2-i)*run+4*bow*t*(1-t)-.5*run)/width;
          const [x,z]=toWorld(GATE,a+t*da-d*dc,c+t*dc+d*da);
          ray.ray.origin.set(x,.64,z);
          const top=ray.intersectObject(soil,false)[0];
          if(top && top.point.y>.15*(i+1)) throw Error("Soil above step "+[x,z]);
        }
      }
      for (const camera of ["NP5","NP6","NP7"]) {
        const view=findHero(camera);
        if(!world.walkable(view.x,view.z)) throw Error("Blocked patio viewpoint "+camera);
      }
      // IMG_3169. The bin and lawn lamp stand off the walking line.
      for (const [a,c] of [[-8.34,1.78],[-5.98,-1.43],[-3.95,1.775]]) {
        if (world.walkable(...toWorld(GATE,a,c))) throw Error("Missing garden guard "+[a,c]);
      }
      const {gateLeaf}=await import("/src/pilot/scene/elenaLaneRepairs.ts");
      for(const side of [-1,1]){
        const leaf=gateLeaf(side);
        for(let i=0;i<=15;i++) {
          const a=leaf.a+.05*i*leaf.da, c=leaf.c+.05*i*leaf.dc;
          if(world.walkable(...toWorld(GATE,a,c))) throw Error("Unguarded iron gate "+[a,c]);
        }
      }
      for(let i=0;i<=90;i++) for(const c of [-.25,0,.25]){
        const a=-9+i*.1;
        if(!world.walkable(...toWorld(GATE,a,c))) throw Error("Obstructed gateway "+[a,c]);
      }
      const path=[[-5.3,0],[-5.3,1],[-6.25,3.1],[-6.39,5.1],[-6.29,9.7],[-5.94,10.1]];
      for (let k=1;k<path.length;k++) for(let j=0;j<=50;j++){
        const [a,c]=path[k-1].map((v,i)=>v+(path[k][i]-v)*j/50);
        if(!world.walkable(...toWorld(GATE,a,c))) throw Error("Blocked garden path at "+[a,c]);
      }
      const h = findHero("H1");
      window.freshWalk = blocked => {
        const player = new Player({walkable:blocked ? ()=>false : world.walkable, groundY:world.groundY});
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
