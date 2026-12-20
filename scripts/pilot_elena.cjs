/** Exercise the actual pilot world and player. Run against the Vite dev server. */
const assert = require("node:assert/strict");
const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || "/usr/bin/google-chrome",
    args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox"],
  });
  try {
    const page = await browser.newPage({ viewport: { width: 320, height: 240 } });
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    page.on("console", m => { if (m.text().includes("Shader Error")) errors.push(m.text()); });
    const base = process.env.PILOT_BASE || "http://localhost:4731";
    await page.goto(base + "/pilot.html?cam=H1&hud=0&q=performance");
    await page.waitForFunction(() => window.__pilot?.frames > 0, undefined, { timeout: 180000 });
    const result = await page.evaluate(async () => {
      const { world, player } = window.__pilot;
      const { EVA, INNER, INNER_LENGTH, SIDE_STAIR, LANES, lanePoint, laneLength, RAMP, GATE, MIGUEL, MIGUEL_LEN, WALK, WALK_COURT, WALK_HW, ELENA_SIDES } = await import("/src/pilot/scene/site.ts");
      const { toWorld, toLocal, frameFrom } = await import("/src/pilot/util/geom.ts");
      const at = (a, c) => toWorld(WALK, a, c);
      // Raycast the rendered bays, catching a flat registry wall covering
      // a doorway even when collision and ground height are correct.
      const { Raycaster, Vector3 } = await import("/node_modules/three/build/three.module.js");
      const entrances = [];
      for (const { side, bays } of ELENA_SIDES) for (const mid of bays) {
        const [x,z] = at(mid,0);
        const ray = new Raycaster(new Vector3(x,1.52,z), new Vector3(side * WALK.cx,0,side * WALK.cz));
        const hit = ray.intersectObject(world.arch.group,true)[0];
        const inside = at(mid,side * (WALK_HW + 0.42));
        entrances.push({
          depth: hit?.distance - WALK_HW, clear: world.walkable(...inside),
          height: world.groundY(...inside), closed: !world.walkable(...at(mid, side * (WALK_HW + 1))),
        });
      }
      const blocked = [];
      // The rubber ramp starts 5 mm above grade. A downward floor
      // probe still passes when its narrow leading face is missing.
      const mat = world.arch.group.getObjectByName("rubber");
      const forward = new Vector3(WALK.ax,0,WALK.az);
      for (const c of [.125,.36,.82,1.24,WALK_HW-.005]) {
        const [x,z] = at(-.03,c);
        for (const y of [.0005,.0025,.0045]) {
          const ray = new Raycaster(new Vector3(x,y,z),forward,0,.031);
          const hit = mat && ray.intersectObject(mat,false)[0];
          if (!hit || Math.abs(hit.distance-.03)>.0001 || hit.face.normal.dot(forward)>-.999)
            blocked.push(["ramp leading face",c,y,hit?.distance]);
        }
      }
      for (const c of [-0.6, 0.6, 0]) {
        for (let i = -11; i <= (c === 0 ? 125 : 70); i++) {
          if (!world.walkable(...at(i / 10, c))) blocked.push([i / 10, c]);
        }
      }
      // Follow both exterior branches, including the turn through Miguel
      // and the walk from the lawn path through the open pool garden.
      const check = (id, p) => {
        if (!world.walkable(...p)) blocked.push([id, ...p]);
      };
      const kerbs = world.arch.group.getObjectByName("painted");
      // IMG_2203, 2538: the east crown leaves plaster below the
      // 3.05 m ceiling. Check the opening and the reveal separately.
      for (const c of [-1.18,-.63,0,.63,1.18]) {
        const [x,z] = at(-.15,c);
        const ray = new Raycaster(new Vector3(x,2,z),new Vector3(0,1,0),0,1.2);
        const hit = ray.intersectObject(world.arch.group,true)[0];
        if (!hit || hit.face.normal.y>-.5 || hit.point.y<2.36 || hit.point.y>3.01)
          blocked.push(["east arch crown",c,hit?.point.y]);
      }
      const outward = forward.clone().negate();
      for (const c of [-.62,0,.62]) {
        const [x,z] = at(.05,c);
        const ray = new Raycaster(new Vector3(x,3.02,z),outward,0,.051);
        const hit = ray.intersectObject(world.arch.group,true)[0];
        if (!hit || Math.abs(hit.distance-.05)>.0001 || hit.face.normal.dot(forward)<.999)
          blocked.push(["plaster above east arch",c]);
      }
      // Look straight up at the two narrow returns above the pots.
      // A horizontal wall probe misses an open underside at the spring.
      const trimUnder = (a,c,y) => {
        const [x,z] = at(a,c);
        const ray = new Raycaster(new Vector3(x,y-.02,z),new Vector3(0,1,0),0,.021);
        if (!ray.intersectObject(kerbs,false).some(h=>h.face.normal.y<-.999 && Math.abs(h.point.y-y)<.0001))
          blocked.push(["arch trim underside",a,c,y]);
      };
      for (const side of [-1,1]) for (const a of [8.695,8.755,8.91,9.065,9.125])
        for (const c of [1.115,1.145]) trimUnder(a,c*side,1.77);
      // The south band on the lane side must face the approaching walker.
      for (const c of [-1.61,-1.635,-1.82]) {
        trimUnder(-.34,c,1.67);
        const [x,z] = at(-.39,c);
        const ray = new Raycaster(new Vector3(x,1.71,z),forward,0,.031);
        if (!ray.intersectObject(kerbs,false).some(h=>h.face.normal.dot(forward)<-.999 && Math.abs(h.distance-.03)<.0001))
          blocked.push(["arch trim front",c]);
      }
      // IMG_2201, 2363 and 2974. A clear centreline alone missed the
      // duplicated east planters because the gate and street axes diverge.
      const gatePoint = (a,c) => toWorld(GATE,a,c);
      for (const mid of [1.3,2.2,4.7,5.6,6.5,7.4]) {
        for (const a of [mid-.399,mid,mid+.399]) {
          const [x,z] = gatePoint(a,0);
          for (const side of [-1,1]) {
            const dir = new Vector3(side*GATE.cx,0,side*GATE.cz);
            const ray = new Raycaster(new Vector3(x,.155,z),dir,0,1.5);
            // The last west return overlaps another painted face.
            const hits = ray.intersectObject(kerbs,false);
            const hit = hits[0];
            if (!hit || (side < 0 ? hit.distance < 1.10 : !hits.some(h=>Math.abs(h.distance-.79)<.002)))
              blocked.push(["north planter layout",a,side,hit?.distance]);
            if (hit && world.walkable(...gatePoint(a,side*(hit.distance-.19))))
              blocked.push(["north wall clearance",a,side]);
            check("north side lane",gatePoint(a,side*.36));
          }
        }
      }
      // The fixed gate stop ends at a=-1. A diagonal approach from the
      // lawn can still clip a free stile unless the margin wraps its end.
      for (const side of [-1,1]) {
        check("clear gate throat",gatePoint(-.92,side*.509));
        for (let angle=0;angle<=90;angle+=5) {
          const t=angle*Math.PI/180;
          const p=gatePoint(-.915-.199*Math.cos(t),side*(.714-.199*Math.sin(t)));
          if (world.walkable(...p)) blocked.push(["open gate tip",side,angle]);
        }
      }
      // IMG_2363. A continuous east wall faces the barred west
      // window. Check both the exposed privacy wall and the west sill.
      for (const a of [1.05,1.55,2.04,2.9,5.86,7.3]) {
        const [x,z] = gatePoint(a,0);
        for (const y of [.53,1.18,1.76]) {
          const ray = new Raycaster(new Vector3(x,y,z),new Vector3(-GATE.cx,0,-GATE.cz),0,1.2);
          const hit = ray.intersectObject(world.arch.group,true)[0];
          if (!hit || Math.abs(hit.distance-1.15)>.002)
            blocked.push(["east privacy wall",a,y,hit?.distance]);
        }
      }
      for (const a of [2.52,3.36,4.20,6.37,7.21,8.05]) {
        const [x,z] = gatePoint(a,1.22);
        const ray = new Raycaster(new Vector3(x,.48,z),new Vector3(0,1,0),0,.04);
        if (!ray.intersectObject(kerbs,false).some(h=>Math.abs(h.point.y-.51)<.0001))
          blocked.push(["west sill underside",a]);
      }
      for (const side of [-1,1]) for (const a of [-.29,-.14,0]) {
        check("clear of pier",at(a,side*1.32));
        if (world.walkable(...at(a,side*1.35))) blocked.push(["pier clearance",a,side]);
      }
      // The lane bends away from the west wall. Keep both off-centre
      // tracks inside the narrowest part of its existing public boundary.
      const { Player } = await import("/src/pilot/camera/player.ts");
      for (const hz of [30,60,120]) for (const run of [false,true]) {
        for (const dir of [-1,1]) for (const c of [-.56,.36]) {
          const walker = new Player(world);
          walker.teleport(...gatePoint(dir>0 ? .82 : 7.9,c),
            Math.atan2(dir*GATE.ax,-dir*GATE.az)*180/Math.PI,0);
          let reached=false;
          for (let t=0;t<5*hz;t++) {
            walker.update(1/hz,{lookDX:0,lookDY:0,crouch:false,run,move:{x:0,y:1}},0);
            const [a,lateral]=toLocal(GATE,walker.x,walker.z);
            if (Math.abs(lateral-c)>.01) break;
            if (dir>0 ? a>=7.9 : a<=.82) { reached=true; break; }
          }
          if (!reached) blocked.push(["north gate approach",dir,c,run,hz]);
        }
      }
      // IMG_2800 and IMG_2967. A centreline walk can miss broken low
      // walls. Test the two returns separately and keep both lanes open.
      const crossing = frameFrom([-145.08,52.69], [19.67,33.76]);
      const corner = (n,w) => toWorld(crossing,-n+.0101*w,w);
      for (const side of [-1,1]) {
        if (world.walkable(...corner(.93,.81*side))) blocked.push(["inside bed",side]);
        for (let deg=25; deg<=65; deg+=2) {
          const t = deg*Math.PI/180;
          const [x,z] = corner(Math.cos(t),side*Math.sin(t));
          const origin = new Vector3(crossing.ox,.10,crossing.oz);
          const direction = new Vector3(x,.10,z).sub(origin).normalize();
          const ray = new Raycaster(origin,direction,0,1.95);
          if (!ray.intersectObject(kerbs,false).length) blocked.push(["open corner",side,deg]);
        }
      }
      for (const offset of [-.68,0,.68]) for (let i=-40; i<=40; i++) {
        check("Cervantes crossing",corner(offset,i/20));
        if (i>=0) check("Elena crossing",corner(i/20,offset));
      }
      // At the lamp wall the cap projects 30 mm on either side and
      // 10 mm at the ends. A horizontal ray misses an open underside.
      const { pts, front } = LANES.find(l=>l.id==="cervantes");
      const lampRun = frameFrom(pts[1],[pts[2][0]-pts[1][0],pts[2][1]-pts[1][1]]);
      const soffit = (s,c) => {
        const [x,z] = toWorld(lampRun,s,c-front);
        const ray = new Raycaster(new Vector3(x,1.83,z),new Vector3(0,1,0),0,.021);
        if (!ray.intersectObject(kerbs,false).some(h=>h.face.normal.y<-.99 && Math.abs(h.point.y-1.85)<.0001))
          blocked.push(["lamp wall underside",s,c]);
      };
      for (const s of [6.01,7.5,9,10.5,11.99])
        for (const c of [.015,-.275]) soffit(s,c);
      for (const s of [5.995,12.005]) soffit(s,-.13);
      // IMG_2197 and 2799 show the south frontage continuing across
      // the end of Elena. The public southern branch lies 10 m west.
      const cervantes = frameFrom([-145.08,52.69],[.859014,-.511951]);
      const towardWall = new Vector3(cervantes.cx,0,cervantes.cz);
      for (let i=-28;i<=28;i++) {
        const station = i/10;
        const [x,z] = toWorld(cervantes,station,0);
        for (const y of [.1,.45,1.35]) {
          const ray = new Raycaster(new Vector3(x,y,z),towardWall,0,2.35);
          const hit = ray.intersectObject(world.arch.group,true)[0];
          if (!hit || (y<.2 && hit.distance>1))
            blocked.push(["open south frontage",station,y]);
        }
        if (Math.abs(i)<=13 && world.walkable(...toWorld(cervantes,station,.84)))
          blocked.push(["south planter access",station]);
        for (const offset of [-.68,.68]) check("Cervantes lane",toWorld(cervantes,station,offset));
      }
      for (const l of LANES) {
        const start = l.id === "cervantes" ? 14 : 0;
        const end = l.id === "cervantes" ? 44 : Math.min(l.walk[1],laneLength(l));
        for (let s=start;s<end;s+=0.1) check(l.id,lanePoint(l,s).p);
      }
      for (let s=-0.35;s<MIGUEL_LEN+0.4;s+=0.1) check("miguel",toWorld(MIGUEL,s,0));
      for (let x=-168.6;x>-171.55;x-=0.1) check("pool",[x,20.75]);
      for (let s=0;s<INNER_LENGTH-0.3;s+=0.1) check("second arch",toWorld(INNER,s,0));
      for (let s=0;s<4.2;s+=0.1) check("side steps",toWorld(SIDE_STAIR,s,0));
      // Collision alone cannot see an occluding registry sliver. Cast through
      // each straight at torso height, including the turn past Miguel's pier.
      for(const l of LANES.slice(2)) {
        for(let k=1;k<l.pts.length;k++) {
          const [x,z] = l.pts[k-1], [tx,tz] = l.pts[k];
          const v = new Vector3(tx-x,0,tz-z);
          const len=v.length();
          if(l.id==="cervantes" && (k<3 || k>5)) continue;
          const ray=new Raycaster(new Vector3(x,1.42,z),v.normalize(),0,len);
          const hit=ray.intersectObject(world.arch.group,true)[0];
          if(hit) blocked.push([l.id,k,hit.object.name,hit.point.x,hit.point.z]);
        }
      }
      const passage = new Raycaster(new Vector3(INNER.ox,1.6,INNER.oz),
        new Vector3(INNER.ax,0,INNER.az),0,INNER_LENGTH);
      const wall = passage.intersectObject(world.arch.group,true)[0];
      if (wall) blocked.push(["return",wall.object.name,wall.distance]);
      const evaSteps = [0.22,0.65,1.2].map(s => world.groundY(...toWorld(EVA,s,0.3)));
      const {HEROES} = await import("/src/pilot/area.ts");
      for(const h of HEROES) check(h.id,[h.x,h.z]);
      const wet = [[-176.66,20.09],[-128.57,91.95]].map(p=>world.walkable(...p));
      const sideSteps = [0.6,1.9,2.7,3.7].map(s=>world.groundY(...toWorld(SIDE_STAIR,s,0)));
      const archRay = new Raycaster(new Vector3(GATE.ox,0.5,GATE.oz),new Vector3(0,1,0));
      const view = new Raycaster(new Vector3(MIGUEL.ox,2.1,MIGUEL.oz),new Vector3(MIGUEL.ax,0,MIGUEL.az));
      const sightline = view.intersectObject(world.arch.group,true)[0]?.distance ?? 100;
      const headroom = archRay.intersectObject(world.arch.group,true)[0]?.distance + 0.5;
      const levels = [0.2,0.6,1.1,1.6,3.1].map(s => [0.4,-0.4].map(c => {
        const [x,z] = toWorld(RAMP,s,c);
        const ray = new Raycaster(new Vector3(x,1.2,z),new Vector3(0,-1,0));
        const surface = ray.intersectObject(world.group.getObjectByName("cervantes-upper-lane"))[0];
        return [world.groundY(x,z),surface?.point.y ?? 0];
      }));
      // Sample between the noses. Floor heights alone cannot catch the
      // former 5 mm opening under each tile or the 10 mm inset by the kerb.
      const { RISERS, RISE, RUN } = await import("/src/pilot/scene/site.ts");
      const treadMesh = world.group.getObjectByName("cervantes-upper-lane");
      RISERS.forEach((start, i) => {
        const h = RISE * (i + 1) / RISERS.length;
        const end = RISERS[i + 1] ?? RUN;
        for (const fraction of [.25, .5, .85]) {
          const s = start + (end - start) * fraction;
          const [x,z] = toWorld(RAMP,s,0);
          const side = new Raycaster(new Vector3(x,h-.002,z),new Vector3(RAMP.cx,0,RAMP.cz),0,.025);
          const hit = side.intersectObject(world.arch.group,true)[0];
          if (hit?.object.name !== "painted" || Math.abs(hit.distance-.02) > .0001)
            blocked.push(["ramp tread side",i,s,hit?.distance]);
          const [tx,tz] = toWorld(RAMP,s,.779);
          const top = new Raycaster(new Vector3(tx,h+.02,tz),new Vector3(0,-1,0),0,.025);
          const tile = top.intersectObject(treadMesh)[0];
          if (!tile || Math.abs(tile.point.y-h) > .0001)
            blocked.push(["ramp tread edge",i,s,tile?.point.y]);
        }
      });
      // Use a level test strip so a changing grade or sliding contact
      // cannot mask a speed regression. The full passage runs below.
      const speeds = [];
      for (const [x,y,run,crouch] of [[0,1,false,false],[1,1,false,false],
          [0,.5,false,false],[0,1,true,false],[0,1,true,true]]) {
        const test = new Player({ groundY: () => 0, walkable: () => true });
        const input = { move: { x, y }, lookDX: 0, lookDY: 0, run, crouch };
        for (let i = 0; i < 120; i++) test.update(1/60, input, 0);
        speeds.push(test.speed);
      }
      const wallStops = [];
      for (const hz of [10,30,60,120]) {
        const test = new Player({ groundY: () => 0, walkable: (_,z) => z >= 0 });
        let steps = 0;
        test.onStep = () => steps++;
        const input = { move: { x: 0, y: 1 }, lookDX: 0, lookDY: 0, run: true, crouch: false };
        for (let i = 0; i < 10*hz; i++) test.update(1/hz, input, 0);
        wallStops.push([test.z, test.speed, steps]);
      }
      // Check the built surfaces themselves. A closed collision polygon
      // could otherwise conceal a missing render mesh or reversed faces.
      const { default: north } = await import("/data/elena_north.json");
      const { from, to } = north.lane;
      const axis = frameFrom(from, [to[0]-from[0],to[1]-from[1]]);
      const joins = [];
      const capAt = (frame, a, c, top, bottom, material) => {
        const [x,z] = toWorld(frame,a,c);
        const ray = new Raycaster(new Vector3(x,top,z),new Vector3(0,-1,0),0,top-bottom);
        const hit = ray.intersectObject(world.arch.group,true).find(h=>h.object.name===material);
        if (!hit || (frame === axis && world.walkable(x,z))) blocked.push(["wall join",a,c]);
        joins.push([a,c,hit?.point.y]);
      };
      for (const [a,c] of [[19.54,-1.5],[10.75,2.45],[33.07,2.2],[36.75,-2.48],[37,-3.5]]) {
        capAt(axis,a,c,2.22,1.7,"painted");
      }
      for (const {side,bays} of ELENA_SIDES) for (const mid of bays) {
        capAt(WALK,mid,side*2.35,5.95,5.5,"stucco");
      }
      const stops = [];
      player.teleport(...at(-1, 0), Math.atan2(WALK.ax, -WALK.az) * 180 / Math.PI, 0);
      for (const y of [1, -1]) {
        for (let i = 0; i < 625; i++) {
          player.update(1 / 60, { move: { x: 0, y }, lookDX: 0, lookDY: 0, run: false, crouch: false }, 0);
        }
        stops.push(toLocal(WALK, player.x, player.z)[0]);
      }
      const gate = WALK_COURT.a1;
      return {
        speeds, wallStops, joins, evaSteps, wet, sideSteps, sightline, levels, headroom, entrances, blocked, stops, gate, closed: !world.walkable(...at(gate, 0)),
        ramp: [0.5, 1, 1.25, 1.65].map(a => world.groundY(...at(a, 0.65))),
        steps: [0.25, 0.75, 1.25].map(a => world.groundY(...at(a, -0.65))),
        mat: world.surfaceAt(...at(2.85, 0)),
      };
    });
    assert.deepEqual(errors, []);
    assert.deepEqual(result.blocked, []);
    [2.1, 2.1, 1.05, 3.8, .75].forEach((v,i) => assert.ok(Math.abs(result.speeds[i]-v)<.001));
    for (const stop of result.wallStops) assert.deepEqual(stop, [0,0,0]);
    assert.deepEqual(result.evaSteps,[1/6,2/6,0.5]);
    assert.deepEqual(result.wet,[false,false]);
    assert.deepEqual(result.sideSteps,[0,1/6,2/6,0.5]);
    assert.ok(result.sightline>8.5, "Miguel blocked at "+result.sightline);
    assert.ok(Math.abs(result.headroom-2.2)<0.01);
    const steps = [0,0.2,0.4,0.6,0.6], ramp = [0.04,0.12,0.22,0.32,0.6];
    result.levels.forEach(([a,b],i) => {
      for (const y of a) assert.ok(Math.abs(y-steps[i])<0.001);
      for (const y of b) assert.ok(Math.abs(y-ramp[i])<0.001);
    });
    assert.equal(result.mat, "pebble");
    assert.equal(result.entrances.length, 4);
    for (const bay of result.entrances) {
      assert.ok(bay.depth > 0.8 && bay.depth < 1.05 && bay.clear && bay.closed && Math.abs(bay.height - 0.487) < 0.001, JSON.stringify(bay));
    }
    assert.ok(result.closed && result.stops[0] > result.gate - 0.5 && result.stops[0] < result.gate);
    assert.ok(result.stops[1] < -1);
    result.ramp.forEach((y, i) => assert.ok(Math.abs(y - 0.4 * [0.5, 1, 1.25, 1.65][i] / 1.65) < 0.001));
    result.steps.forEach((y, i) => assert.ok(Math.abs(y - 0.4 * (i + 1) / 3) < 0.001));
    console.log("Calle Elena route passed", result);
  } finally {
    await browser.close();
  }
})();
