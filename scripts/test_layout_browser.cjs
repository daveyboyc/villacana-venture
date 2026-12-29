const { chromium } = require("playwright");
const fs = require("node:fs");
const path = require("node:path");
(async () => {
  const { createServer } = await import("vite");
  const server = await createServer({ cacheDir: `node_modules/.vite-check-${process.pid}`,
    server: { host: "127.0.0.1", port: 0, strictPort: false },
    logLevel: "error",
  });
  await server.listen();
  const threeUrl = '/' + require('node:path').relative(process.cwd(), server.config.cacheDir).replaceAll('\\', '/') + '/deps/three.js';
  const site = "http://127.0.0.1:" + server.httpServer.address().port;
  const artifacts = path.join(process.cwd(), "layout-checks.local");
  fs.mkdirSync(artifacts, { recursive: true });
  const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE;
  const b = await chromium.launch({
    ...(executablePath ? { executablePath } : {}),
    args: [
      "--no-sandbox",
      "--use-gl=angle",
      "--use-angle=swiftshader",
      "--enable-unsafe-swiftshader",
    ],
  });
  const p = await b.newPage({ viewport: { width: 1400, height: 950 } }),
    errors = [];
  p.setDefaultTimeout(90000);
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto(site + "/blueprint.html");
  await p.waitForSelector("#coastal-gate-boundary");
  const r = await p.evaluate(async (threeUrl) => {
    const THREE = await import(threeUrl);
    const [
      { Player },
      { Solids, CoastField },
      { barrierRings, referenceGroundHeight, addBoundaryReference },
      { cervantesPatioWallRings },
      { poolGroundY, poolTerraceRing, POOL_TERRACE_ID, poolAccess, accessWallRings, LOWER_POOL_Y },
      { siteY, drapeScene, refine },
      { coastalWallRings, coastalAccess, coastalGate, GatedSolids },
      { protectedRoutes, routeClearance },
      { makeSeaside },
      { elenaNorthRings, elenaNorthBeds, gatewayParts },
      { stepsGroundOffset },
      { gardenDoor, gardenPoint, gardenDoorRings, gardenGroundOffset, addCervantesGardenDoor },
      { middlePoolRings, middlePoolPlanter, middleGatewayFrame },
      { middleSwRings, middleSwAt },
      { middleSouthRings, middleSouthAt, middleSouthRect, addMiddleSouthGate, outsideMiddleSouthForecourt },
      { raisedTerraces, raisedTerraceRings, floorRing, raisedTerraceGroundOffset, terraceStairs, terraceFloorY },
    ] = await Promise.all([
      import("/src/player.ts"),
      import("/src/geom.ts"),
      import("/src/boundaries.ts"),
      import("/src/cervantes-walls.ts"),
      import("/src/pool-levels.ts"),
      import("/src/terrain.ts"),
      import("/src/coastal-gate.ts"),
      import("/src/route-clearance.ts"),
      import("/src/seaside.ts"),
      import("/src/elena-north.ts"),
      import("/src/ramp-steps.ts"),
      import("/src/cervantes-garden-door.ts"),
      import("/src/middle-pool.ts"),
      import("/src/middle-pool-sw-gateway.ts"),
      import("/src/middle-pool-south-gate.ts"),
      import("/src/raised-terraces.ts"),
    ]);
    const sills = await import("/src/door-sills.ts"); // issue #57
    const walkway = await import("/src/elena-walkway.ts"); // elena-walkway-details
    const s = await (await fetch("/map/skeleton.json")).json(),
      map = await (await fetch("/map/villacana.json")).json();
    const buildings = s.buildings.filter((b) => b.floors > 0 && !b.passage);
    const silvia=await import("/src/silvia-map.ts");
    const jorge=await import("/src/south-pool-passage.ts");
    const restaurants=await import("/src/restaurant-interiors.ts");
    const parts=buildings.flatMap(b=>restaurants.restaurantGroundParts(b, jorge.southPoolGroundParts(b, silvia.silviaGroundParts(b))).map(p=>({...p,id:b.id})));
    const base = new Solids(
      [
        ...parts.map((b) =>
          b.id === POOL_TERRACE_ID ? poolTerraceRing : b.ring,
        ),
        ...silvia.silviaWallRings(),
        ...barrierRings(s.boundaryReference.barriers),
        ...cervantesPatioWallRings(),
        ...gardenDoorRings(),
        ...elenaNorthRings(),
        ...(await import("/src/elena-east-patios.ts")).elenaEastPatioRings(),
        ...(await import("/src/cervantes-east-south-patios.ts")).cervantesEastSouthRings(),
        ...middlePoolRings(),
        ...middleSwRings(),
        ...middleSouthRings(),
        ...raisedTerraceRings(),
        ...coastalWallRings(),
        ...(await import("/src/seafront-fence.ts")).seafrontFenceRings(),
        ...(await import("/src/main-pool-lawn.ts")).lawnSolidRings(),
        ...(await import("/src/ground-plan.ts")).groundPlanSolidRings(),
      ],
      Object.fromEntries(
        parts.flatMap((b, i) =>
          b.id === POOL_TERRACE_ID ? [[i, -0.5]] : [],
        ),
      ),
      Object.fromEntries(parts.map((b,i)=>[i,b.holes])),
    );
    // The east kerb was a duplicate of the bed west of the Elena mouth: retired, so neither on the map nor solid.
    const eastHedge = await (await fetch("/data/cervantes_east_hedge.json")).json();
    const eastKerb = eastHedge.walls[0], eastCentre = eastKerb.points[0].map((v, i) => (v + eastKerb.points[1][i]) / 2);
    if (!eastKerb.retired || document.querySelector(`[data-wall-id="${eastKerb.id}"]`)) throw Error("Retired Cervantes east kerb is still on the map");
    const eastResolved = new Solids(cervantesPatioWallRings()).resolve(...eastCentre, .42);
    if (Math.hypot(eastResolved.x-eastCentre[0],eastResolved.z-eastCentre[1])>.01) throw Error("Retired Cervantes east kerb is still solid");
    let open = true;
    const sd = makeSeaside(s.seafront, s.viewRotation);
    // The tunnel floor takes its level on the lane through it (src/slice.ts SILVIA_DATUM).
    const hostCentre=(await import("/src/geom.ts")).centroid(silvia.silviaFloor);
    const tunnelY=siteY(hostCentre.x,hostCentre.z)+poolGroundY(hostCentre.x,hostCentre.z);
    const baseGround = (x, z) =>
        silvia.inSilviaFloor(x,z) ? tunnelY+.06 : sd.inZone(x, z)
          ? sd.y(x, z) + 0.06
          : siteY(x, z) +
            stepsGroundOffset(x, z) +
            sills.doorSillsGroundOffset(x, z) +
            walkway.elenaWalkwayGroundOffset(x, z) +
            raisedTerraceGroundOffset(x, z) +
            gardenGroundOffset(x,z,s.boundaryReference) +
            poolGroundY(x, z) +
            referenceGroundHeight(s.boundaryReference, x, z);
    const world = {
      solids: new GatedSolids(base, () => open),
      coast: new CoastField(map.coast, map.landRef),
      pools: s.pools.map((p) => p.ring),
      bounds: map.bounds,
      // As src/slice.ts: the Calle de Jorge arcade floor runs flush from the Dalí ramp to the lawn path.
      groundHeight: (x, z) => jorge.passageFloorY(x, z, baseGround) ?? baseGround(x, z),
      maxGroundStep: 0.45,
      seaLevel: sd.seaY,
    };
    const player = new Player(),
      input = {
        moveX: 0,
        moveZ: 0,
        run: false,
        jump: false,
        lookDx: 0,
        lookDy: 0,
        zoom: 0,
        interact: false,
      };
    let segments = 0, daliContactChecks;
    const walk = (points, movementWorld = world) => {
      player.place(...points[0], 0);
      for (let i = 1; i < points.length; i++) {
        const end = points[i];
        let frames = 0;
        while (
          Math.hypot(player.x - end[0], player.z - end[1]) > 0.12 &&
          frames++ < 10000
        )
          player.update(
            1 / 120,
            { ...input, moveZ: 1 },
            movementWorld,
            Math.atan2(end[0] - player.x, -(end[1] - player.z)),
          );
        if (frames >= 10000)
          throw Error(
            "Blocked " +
              i +
              " at " +
              player.x +
              "," +
              player.z +
              " goal " +
              end,
          );
        segments++;
      }
    };
    // Same transformed host carve and closed-door rings as the real main scene.
    if(!document.querySelector('#silvia-main-map'))throw Error('Tunnel missing from main map');
    walk([silvia.silviaWorld(0,-3.5),silvia.silviaWorld(0,7.6)]);
    walk([silvia.silviaWorld(0,7.6),silvia.silviaWorld(0,-3.5)]);
    for(const ring of silvia.silviaWallRings()){
      const c=ring.reduce((a,p)=>[a[0]+p[0]/ring.length,a[1]+p[1]/ring.length],[0,0]);const hit=base.resolve(...c,.22);
      if(Math.hypot(hit.x-c[0],hit.z-c[1])<.05)throw Error('Tunnel wall/door collision missing');
    }
    const routes = protectedRoutes(s.boundaryReference, undefined, [
      coastalAccess,
    ]);
    for (const route of routes)
      for (const points of [route.points, [...route.points].reverse()])
        walk(points);
    // Issue95: individually observed upper roofs remain above usable ground.
    // Their map plans and actual mesh tops share the traced footprint; they add no ground wall.
    {
      const roofs=await import('/src/north-west-canopies.ts'),scene=new THREE.Scene();
      roofs.addNorthWestCanopies(scene,s.buildings);scene.updateMatrixWorld(true);
      const ray=new THREE.Raycaster(),baseY=roofs.canopyBase(s.buildings);
      for(const c of roofs.northWestCanopies){
        const ring=roofs.canopyRing(c),p=ring.reduce((v,q)=>[v[0]+q[0]/4,v[1]+q[1]/4],[0,0]);
        if(!document.querySelector(`[data-terrace-id="${c.id}"]`))throw Error('Observed canopy missing from map '+c.id);
        ray.set(new THREE.Vector3(p[0],12,p[1]),new THREE.Vector3(0,-1,0));
        const hit=ray.intersectObjects(scene.children)[0];
        if(!hit||hit.object.name!==c.id||Math.abs(hit.point.y-baseY-(c.backHeight+c.eaveHeight)/2)>.03)throw Error('Canopy height/plan disagrees '+c.id);
        if(hit.point.y-world.groundHeight(...p)<2.2)throw Error('Upper canopy obstructs headroom '+c.id);
        const resolved=world.solids.resolve(...p,.42);
        if(Math.hypot(resolved.x-p[0],resolved.z-p[1])>.01)throw Error('Canopy acquired an invented ground obstruction '+c.id);
      }
    }
    // Up and down the steps beside the Cervantes ramp and out of the middle pool onto Calle Eva: one riser at a time, ending level with the ramp.
    for (const file of ["/data/cervantes_elena_steps.json", "/data/middle_pool_steps.json", "/data/middle_pool_north.json"]) {
      const { default: data } = await import(file);
      const flight = data.steps ?? data;
      const [fx, fz] = flight.foot, [tx, tz] = flight.toward, len = Math.hypot(tx - fx, tz - fz), ux = (tx - fx) / len, uz = (tz - fz) / len, sx = -uz, sz = ux;
      const across = (flight.across[0] + flight.across[1]) / 2, at = (d) => [fx + ux * d + sx * across, fz + uz * d + sz * across];
      const heights = [];
      for (let d = -0.4; d <= flight.end + 0.3; d += 0.05) heights.push(world.groundHeight(...at(d)));
      const jumps = heights.slice(1).map((h, i) => h - heights[i]).filter((j) => j > 0.05);
      if (jumps.length !== flight.risers.length || jumps.some((j) => j > 0.2)) throw Error(flight.id + ": steps do not rise one shallow riser at a time: " + jumps);
      const rampTop = world.groundHeight(fx + ux * flight.end, fz + uz * flight.end);
      if (Math.abs(heights[heights.length - 1] - rampTop) > 0.03) throw Error(flight.id + ": top of the steps is not level with the ramp");
      walk([at(-0.4), at(flight.end + 0.3)]);
      if (Math.abs(player.y - rampTop) > 0.08) throw Error(flight.id + ": player did not climb the steps: " + player.y + " vs " + rampTop);
      walk([at(flight.end + 0.3), at(-0.4)]);
    }
    // Issue 54: raised terraces. Up each stair one riser at a time, across the floor and back down;
    // faces are solid, the opening is open, and the lawn and pool deck keep their level.
    for (const t of raisedTerraces) {
      if (!document.querySelector(`[data-terrace-id="${t.id}"]`)) throw Error(t.id + ": missing from the map");
      // Issue 55: enclosed private patios and soil beds do not lift the playable lawn.
      if (t.area === 'middle-pool') {
        const c = t.outline.reduce((sum, p) => [sum[0] + p[0] / t.outline.length, sum[1] + p[1] / t.outline.length], [0, 0]);
        if (t.walkable || t.openings.length || raisedTerraceGroundOffset(...c) !== 0) throw Error(t.id + ': inferred private access or changed public ground');
      }
      const floor = terraceFloorY(t) + 0.06, settle = () => { for (let i = 0; i < 120; i++) player.update(1 / 120, input, world, 0); };
      // The floor is filled only up to the head of each flight, never over its treads.
      const floorShape = new THREE.ShapeGeometry(new THREE.Shape(floorRing(t).map(([x, z]) => new THREE.Vector2(x, -z)))), fp = floorShape.getAttribute("position"), fi = floorShape.index;
      const overFloor = (x, z) => {
        for (let i = 0; i < fi.count; i += 3) {
          const [a, b, c] = [0, 1, 2].map((k) => [fp.getX(fi.getX(i + k)), -fp.getY(fi.getX(i + k))]), side = (p, q) => (q[0] - p[0]) * (z - p[1]) - (q[1] - p[1]) * (x - p[0]);
          const s = [side(a, b), side(b, c), side(c, a)];
          if (s.every((v) => v > 1e-6) || s.every((v) => v < -1e-6)) return true;
        }
        return false;
      };
      for (const f of terraceStairs(t)) {
        const at = (d, c = 0) => [f.foot[0] + f.up[0] * d + f.right[0] * c, f.foot[1] + f.up[1] * d + f.right[1] * c];
        for (let d = 0.05; d < f.run; d += 0.05) for (const c of [-0.4, -0.2, 0, 0.2, 0.4]) if (overFloor(...at(d, c * f.width))) throw Error(f.opening.id + ": the terrace floor is drawn over the steps");
        const heights = [];
        for (let d = -0.6; d <= f.run + 0.6; d += 0.05) heights.push(world.groundHeight(...at(d)));
        const jumps = heights.slice(1).map((h, i) => h - heights[i]).filter((j) => Math.abs(j) > 0.02);
        if (jumps.length !== f.stair.risers || jumps.some((j) => j < 0.1 || j > 0.2 + 1e-9)) throw Error(f.opening.id + ": stair does not rise one riser at a time: " + jumps);
        const foot = world.groundHeight(...at(-0.6)), landing = at(f.run + 0.8);
        if (Math.abs(world.groundHeight(...landing) - floor) > 0.01 || Math.abs(floor - foot - t.rise) > 0.03) throw Error(f.opening.id + ": top is not the terrace floor");
        walk([at(-1.2), landing]); settle();
        if (Math.abs(player.y - floor) > 0.08) throw Error(f.opening.id + ": player did not climb the stair: " + player.y + " vs " + floor);
        for (const route of t.walks ?? []) {
          walk([landing, ...route]); settle();
          if (Math.abs(player.y - world.groundHeight(...route[route.length - 1])) > 0.08 || Math.abs(player.y - floor) > 0.6) throw Error(t.id + ": player left the terrace floor");
          walk([...route].reverse().concat([landing]));
        }
        walk([landing, at(-1.2)]); settle();
        if (Math.abs(player.y - foot) > 0.08) throw Error(f.opening.id + ": player did not come back down");
        // The cheeks either side of the flight are solid.
        for (const c of [-1, 1]) {
          const p = at(f.run / 2, c * (f.width / 2 + 0.12)), out = world.solids.resolve(...p, 0.42);
          if (Math.hypot(out.x - p[0], out.z - p[1]) < 0.15) throw Error(f.opening.id + ": stair cheek is not solid");
        }
      }
      // Every face and untraced end is solid along its length.
      for (const ring of raisedTerraceRings()) {
        const c = ring.reduce((a, q) => [a[0] + q[0] / ring.length, a[1] + q[1] / ring.length], [0, 0]);
        const out = world.solids.resolve(c[0], c[1], 0.42);
        if (Math.hypot(out.x - c[0], out.z - c[1]) < 0.15) throw Error(t.id + ": terrace face is not solid at " + c);
      }
    }
    // IMG_2193/2194 show an opening floored in stone; neither a private wall nor an invented stair closes it.
    const middleNorthGap = [-125.65, 81.7], gapResolved = world.solids.resolve(...middleNorthGap, 0.42);
    if (Math.hypot(gapResolved.x - middleNorthGap[0], gapResolved.z - middleNorthGap[1]) > 0.02 || raisedTerraceGroundOffset(...middleNorthGap) !== 0) throw Error('Middle pool north grass opening is blocked or raised');
    for (const pool of s.pools) {
      const [cx, cz] = pool.ring.reduce((a, q) => [a[0] + q[0] / pool.ring.length, a[1] + q[1] / pool.ring.length], [0, 0]);
      if (raisedTerraceGroundOffset(cx, cz) !== 0 || pool.ring.some((q) => raisedTerraceGroundOffset(...q) !== 0)) throw Error("A raised terrace lifts the " + pool.id + " pool");
    }
    // The slope down from the foot of Calle Guillermo is closed (Dave, 2026-11-13): carrying on past the lane's
    // end towards the paseo is stopped by the wall, and the beach gateway's opening is clear of every solid.
    // (Walking out through the gate also meets a ~0.9 m step between the surveyed lawn and the paseo ramp at the
    // threshold, an open level discrepancy in beach-gate-verge; the photos show the threshold level.)
    {
      const g = s.boundaryReference.roads.find((r) => r.id === "guillermo").points, [a, b] = g.slice(-2);
      const n = Math.hypot(b[0] - a[0], b[1] - a[1]), out = [b[0] + (b[0] - a[0]) / n * 5, b[1] + (b[1] - a[1]) / n * 5];
      player.place(...b, 0);
      for (let frames = 0; frames < 3000 && Math.hypot(player.x - out[0], player.z - out[1]) > 0.12; frames++)
        player.update(1 / 120, { ...input, moveZ: 1 }, world, Math.atan2(out[0] - player.x, -(out[1] - player.z)));
      if (sd.inZone(player.x, player.z)) throw Error("Calle Guillermo's foot opens onto the paseo: the slope should be closed");
      const { beachGate } = await import("/src/seafront-fence.ts"), [gx, gz] = beachGate.at, [ux, uz] = beachGate.along;
      for (const t of [-0.15, 0, 0.15]) {
        const p = [gx + ux * t, gz + uz * t], hit = world.solids.resolve(...p, 0.42);
        if (Math.hypot(hit.x - p[0], hit.z - p[1]) > 0.02) throw Error("Beach gateway opening is blocked at " + p);
      }
    }
    // Both flights between the big-pool deck and street level, down and back up, between their side walls:
    // the narrow east steps from the Picasso side and the steps to Enrique's.
    {
      const saved = world.solids;
      world.solids = new Solids(
        [...buildings.map((b) => b.id === POOL_TERRACE_ID ? poolTerraceRing : b.ring), ...accessWallRings()],
        Object.fromEntries(buildings.flatMap((b, i) => b.id === POOL_TERRACE_ID ? [[i, -0.5]] : [])),
      );
      for (const flight of poolAccess) {
        const [a, b] = [flight.points[0], flight.points[flight.points.length - 1]], q = flight.points[flight.points.length - 2];
        const u = [(b[0] - q[0]) / Math.hypot(b[0] - q[0], b[1] - q[1]), (b[1] - q[1]) / Math.hypot(b[0] - q[0], b[1] - q[1])];
        const deck = [b[0] + u[0] * 1.2, b[1] + u[1] * 1.2];
        walk([a, ...flight.points.slice(1), deck]);
        const at = () => world.groundHeight(player.x, player.z);
        // The lowered deck follows the surveyed ground (siteY) like everything else.
        if (Math.abs(at() - LOWER_POOL_Y - siteY(player.x, player.z) - 0.06) > 0.05) throw Error(flight.id + ": did not reach the deck: " + at());
        walk([deck, ...[...flight.points].reverse()]);
        if (Math.abs(at() - siteY(player.x, player.z) - 0.06) > 0.05) throw Error(flight.id + ": did not climb back to street level: " + at());
      }
      world.solids = saved;
    }
    // Issue 31: up the Calle Eva ramp from the middle pool, through the open south-west gateway and back (the steps are walked above).
    {
      const { default: gw } = await import("/data/middle_pool_sw_gateway.json");
      walk([middleSwAt(-1), middleSwAt(gw.gatewayAlong + 2.5)]);
      walk([middleSwAt(gw.gatewayAlong + 2.5), middleSwAt(-1)]);
      const gateOnly = new Solids(middleSwRings());
      for (const ring of middleSwRings().filter((_, i) => i % 2 === 0)) {
        const c = ring.reduce((a, q) => [a[0] + q[0] / ring.length, a[1] + q[1] / ring.length], [0, 0]);
        const out = gateOnly.resolve(c[0], c[1], 0.42);
        if (Math.hypot(out.x - c[0], out.z - c[1]) < 0.15) throw Error("South-west gateway pier is not solid at " + c);
      }
    }
    // Issue 39: the separate south entrance remains level and open in both directions.
    walk([middleSouthAt(-2.8),middleSouthAt(1.8)]);
    walk([middleSouthAt(1.8),middleSouthAt(-2.8)]);
    {
      // The level stretch keeps its place in the lane's own frame; the gate now stands further up the gentle slope.
      const {laneAt}=await import('/src/middle-pool-lane-frontages.ts');
      if(Math.abs(world.groundHeight(...laneAt(-2))-world.groundHeight(...laneAt(1)))>.05)throw Error("South entrance gained an unsupported step");
      for(let a=-5;a<3;a+=.1)if(Math.abs(world.groundHeight(...middleSouthAt(a+.1))-world.groundHeight(...middleSouthAt(a)))>.01)throw Error("Step in the ground at the south gate, along "+a.toFixed(1));
    }
    {
      const {laneAt,laneBeds,laneBedRing,laneFrontageRings,laneOpenings,laneGrilleRing,laneDoorway,lanePaving,outsideLanePaving,addLaneFrontages,replacesLaneGroundOpening}=await import('/src/middle-pool-lane-frontages.ts');
      for(const bed of laneBeds){
        if(!document.querySelector(`[data-middle-id="${bed.id}"]`))throw Error('Lane bed missing from map: '+bed.id);
        const ring=laneBedRing(bed),c=ring.reduce((a,p)=>[a[0]+p[0]/ring.length,a[1]+p[1]/ring.length],[0,0]),resolved=new Solids(laneFrontageRings()).resolve(...c,.42);
        if(Math.hypot(resolved.x-c[0],resolved.z-c[1])<.1)throw Error('Lane bed lacks shared collision');
      }
      const station=(laneDoorway.along[0]+laneDoorway.along[1])/2;
      walk([laneAt(station,0),laneAt(station,1.65)]);walk([laneAt(station,1.65),laneAt(station,0)]);
      walk([laneAt(.2),laneAt(12)]);walk([laneAt(12),laneAt(.2)]);
      const layout=new THREE.Scene();layout.userData.layoutOnly=true;addLaneFrontages(layout);layout.updateMatrixWorld(true);
      if(layout.children.some(m=>m.userData.spriteKind))throw Error('Lane planting leaked into Layout');
      const details=new THREE.Scene(),routes=protectedRoutes(s.boundaryReference);details.userData.decorationClearance=(x,z,r)=>routeClearance(routes,x,z,r);addLaneFrontages(details);details.updateMatrixWorld(true);
      const floor=details.getObjectByName(lanePaving.id);
      if(!floor||!document.querySelector(`[data-middle-id="${lanePaving.id}"]`))throw Error('Four-column paving missing from scene or map');
      const uv=floor.geometry.getAttribute('uv'),texture=floor.material.map,pixels=texture.image.getContext('2d');
      const us=Array.from({length:uv.count},(_,i)=>uv.getX(i));if(Math.abs(Math.min(...us))>.00001||Math.abs(Math.max(...us)-1)>.00001)throw Error('Draped lane must retain exactly one four-column atlas across its width');
      if(texture.repeat.x!==1||lanePaving.columns!==4)throw Error('Wrong lane tile count');
      // Weathered patches can alter one pixel; sample the central tile region.
      const redMinusGreen=x=>{const samples=[];for(const dx of [-8,0,8])for(const y of [40,64,88]){const p=pixels.getImageData(x+dx,y,1,1).data;samples.push(p[0]-p[1]);}return samples.sort((a,b)=>a-b)[4];};
      if(![64,192,320,448].every(x=>redMinusGreen(x)>30)||![128,256,384].every(x=>{const p=pixels.getImageData(x,64,1,1).data;return Math.abs(p[0]-p[1])<10;}))throw Error('Tile atlas must have four terracotta courses and three internal grout joints');
      if(outsideLanePaving([laneAt(4,-.5),laneAt(5,-.5),laneAt(5,.5),laneAt(4,.5)]).length)throw Error('Generic paving still covers the four-column surface');
      const area=ring=>Math.abs(ring.reduce((v,p,i)=>{const q=ring[(i+1)%ring.length];return v+p[0]*q[1]-q[0]*p[1];},0))/2;
      const rectangle=[laneAt(4,-2),laneAt(5,-2),laneAt(5,3),laneAt(4,3)],outside=outsideLanePaving(rectangle);
      if(Math.abs(outside.reduce((sum,r)=>sum+area(r),0)-(5-2.40393))>.0001)throw Error('Lane paving clip removes or retains wrong surface area');
      const floorAt=laneAt(4.5,0),pavingRay=new THREE.Raycaster(new THREE.Vector3(floorAt[0],5,floorAt[1]),new THREE.Vector3(0,-1,0));
      const floorHit=pavingRay.intersectObjects(details.children,true).find(h=>h.object.name===lanePaving.id);
      if(!floorHit||Math.abs(floorHit.point.y-world.groundHeight(...laneAt(4.5,0)))>.05)throw Error('Four-column surface is not a flush visual ground layer');
      let plants=0;details.traverse(mesh=>{if(!mesh.isInstancedMesh)return;const matrix=new THREE.Matrix4();for(let i=0;i<mesh.count;i++){mesh.getMatrixAt(i,matrix);const pos=new THREE.Vector3(),rot=new THREE.Quaternion(),scale=new THREE.Vector3();matrix.decompose(pos,rot,scale);if(!routeClearance(routes,pos.x,pos.z,mesh.userData.spriteWidth*scale.x/2))throw Error('Lane plant footprint blocks route');plants++;}});
      if(plants<12)throw Error('Lane planted borders are missing');
      const ray=new THREE.Raycaster();
      for(const o of laneOpenings){
        if(!document.querySelector(`[data-middle-id="${o.id}"]`))throw Error('Window grille missing from map');
        const [a,b]=o.facade,L=Math.hypot(b[0]-a[0],b[1]-a[1]),center=a.map((v,i)=>v+(b[i]-v)*o.at),normal=[(b[1]-a[1])/L,-(b[0]-a[0])/L];
        if(!replacesLaneGroundOpening(...center))throw Error('Procedural door was not replaced at mapped grille');
        ray.set(new THREE.Vector3(center[0]+normal[0]*1.3,o.bottom+.06+o.height*.5,center[1]+normal[1]*1.3),new THREE.Vector3(-normal[0],0,-normal[1]));
        const hits=ray.intersectObjects(details.children,true).filter(h=>h.object.name===o.id);
        if(hits.length<1||hits[0].distance>1.3)throw Error('Grille/shutter is inside house or invisible from lane');
        const cage=hits[0].object.parent,bars=cage.children.filter(m=>m.userData.grillePart==='upright');
        if(bars.length!==o.bars||bars.some(m=>m.geometry.type!=='BoxGeometry'||Math.abs(m.position.z-o.projection)>.0001||Math.abs(m.geometry.parameters.height-o.height)>.0001))throw Error('Grille uprights must stay straight in one rectangular front plane');
        const ring=laneGrilleRing(o);if(!ring.every(p=>routeClearance(routes,...p,0)))throw Error('Projecting grille crosses route');
      }
    }
    // Calle Eva as photographed: tiled band, margins, kerbs, beds and lawn edges on map and scene; Details guarded; flush with the walk.
    {
      const {evaLane,evaLaneSurfaces,outsideEvaLane,evaRect,addEvaLane}=await import('/src/eva-lane.ts');
      for(const surface of evaLaneSurfaces())if(!document.querySelector(`[data-eva-lane-id="${surface.id}"]`))throw Error('Eva lane surface missing from map: '+surface.id);
      const layout=new THREE.Scene();layout.userData.layoutOnly=true;addEvaLane(layout);layout.updateMatrixWorld(true);
      if(layout.getObjectByName(evaLane.id+'-details'))throw Error('Eva lane planting leaked into Layout');
      const routes=protectedRoutes(s.boundaryReference),details=new THREE.Scene();details.userData.decorationClearance=(x,z,r)=>routeClearance(routes,x,z,r);addEvaLane(details);details.updateMatrixWorld(true);
      for(const run of evaLane.runs){
        if(!details.getObjectByName(run.id+'-paving'))throw Error('Eva paving missing: '+run.id);
        const patch=evaRect(run,6,7,-.3,.3),c=patch.reduce((a,p)=>[a[0]+p[0]/patch.length,a[1]+p[1]/patch.length],[0,0]);
        if(outsideEvaLane(patch).length)throw Error('Generic ribbon still covers the photographed Eva lane: '+run.id);
        const hit=new THREE.Raycaster(new THREE.Vector3(c[0],6,c[1]),new THREE.Vector3(0,-1,0)).intersectObjects(details.children,true).find(h=>h.object.name===run.id+'-paving');
        if(!hit||Math.abs(hit.point.y-world.groundHeight(...c))>.05)throw Error('Eva paving is not a flush visual ground layer: '+run.id);
      }
      const plants={hedge:0,shrub:0,climber:0};
      details.traverse(m=>{
        const kind=m.name.split('-').pop();if(!m.userData.footprint||!(kind in plants))return;plants[kind]++;
        let leaves=0;m.traverse(o=>{if(o.isInstancedMesh&&o.name.includes('-leaves-'))leaves+=o.count;});
        if(leaves<40)throw Error('Eva plant has no leaves: '+m.name);
        for(const [x,z] of m.userData.footprint)if(!routeClearance(routes,x,z,0))throw Error('Eva plant footprint blocks a route: '+m.name);
      });
      if(plants.hedge<20||plants.shrub<6||plants.climber<5)throw Error('Eva bed planting is missing: '+JSON.stringify(plants));
      details.traverse(mesh=>{if(!mesh.isInstancedMesh||!mesh.userData.spriteKind)return;const matrix=new THREE.Matrix4();for(let i=0;i<mesh.count;i++){mesh.getMatrixAt(i,matrix);const pos=new THREE.Vector3(),rot=new THREE.Quaternion(),scale=new THREE.Vector3();matrix.decompose(pos,rot,scale);if(!routeClearance(routes,pos.x,pos.z,mesh.userData.spriteWidth*scale.x/2))throw Error('Eva plant footprint blocks a route');}});
    }
    // CALLE ALBERTO 22 40 porch (IMG_2792): on the map, plaque and ramp in the scene, plants only in Details and clear of routes.
    {
      const {albertoPassage,addAlbertoPassage}=await import('/src/alberto-passage.ts');
      for(const id of [albertoPassage.id,albertoPassage.id+'-route'])if(!document.querySelector(`[data-alberto-id="${id}"]`))throw Error('Alberto porch missing from map: '+id);
      const layout=new THREE.Scene();layout.userData.layoutOnly=true;addAlbertoPassage(layout);layout.updateMatrixWorld(true);
      for(const name of ['-plaque','-ramp','-platform','-arch','-house-over'])if(!layout.getObjectByName(albertoPassage.id+name))throw Error('Alberto porch part missing: '+name);
      if(albertoPassage.plants.some(p=>layout.getObjectByName(p.id)))throw Error('Alberto porch plants leaked into Layout');
      const routes=protectedRoutes(s.boundaryReference),details=new THREE.Scene();details.userData.decorationClearance=(x,z,r)=>routeClearance(routes,x,z,r);addAlbertoPassage(details);details.updateMatrixWorld(true);
      for(const p of albertoPassage.plants){const m=details.getObjectByName(p.id);if(m)for(const [x,z] of m.userData.footprint)if(!routeClearance(routes,x,z,0))throw Error('Alberto plant blocks a route');}
    }
    // Calle Jorge surroundings (IMG_2182, IMG_2229, IMG_2230, IMG_2234): paths, kerb, planters and lawns in Layout; planting only in Details, clear of routes.
    {
      const {jorgeLane,jorgeWallRuns,addJorgeLane}=await import('/src/jorge-lane.ts');
      const count=(scene,name)=>{let n=0;scene.traverse(o=>{if(o.name===name)n++;});return n;};
      const layout=new THREE.Scene();layout.userData.layoutOnly=true;addJorgeLane(layout);layout.updateMatrixWorld(true);
      const runs=jorgeWallRuns(),thresholds=jorgeLane.boundary.gaps.filter(g=>g.kind==='threshold').length;
      if(runs.length<4)throw Error('Calle Jorge planter runs missing: '+JSON.stringify(runs));
      for(const [name,n] of [['jorge-cross-path',jorgeLane.crossPaths.lines.length],['jorge-wall',runs.length],['jorge-threshold',thresholds],['jorge-wall-niche',jorgeLane.boundary.niches.length],['jorge-kerb',2],['jorge-bed-kerb',jorgeLane.beds.length*4],['jorge-lamp',3+jorgeLane.guillermoWest.lamps.length],['jorge-west-flags',1],['jorge-west-kerb',4],['jorge-guillermo-planter',1],['jorge-gateway',4],['jorge-gateway-leaf',2],['jorge-gateway-wall',2],['jorge-west-cross-flags',2],['jorge-middle-path',1],['jorge-middle-portal',4],['jorge-guillermo-west-wall',1],['jorge-guillermo-patio-wall',1+jorgeLane.guillermoWest.patio.line.length-1],['jorge-guillermo-west-planter',jorgeLane.guillermoWest.planters.runs.length],['jorge-guillermo-no-dogs',1],['jorge-guillermo-brick-border',1],['jorge-guillermo-octagons',2],['jorge-guillermo-squares',1],['jorge-bench',1+jorgeLane.benches.aerial.length],['jorge-grass-lawn',1],['jorge-grass-hedge',1]])
        if(count(layout,name)!==n)throw Error(`Calle Jorge Layout has ${count(layout,name)} ${name}, expected ${n}`);
      for(const name of ['jorge-middle-tree','jorge-gateway-bougainvillea','jorge-gateway-hedge','jorge-small-tree','jorge-bougainvillea','jorge-border-shrub','jorge-guillermo-west-hedge','jorge-guillermo-rose','jorge-yucca','jorge-guillermo-yucca','jorge-lawn-palm','jorge-west-tree','jorge-west-shrub','jorge-guillermo-lantana','jorge-hedge','jorge-plaque-hedge','jorge-shrub','jorge-climber','jorge-cactus','jorge-lantana'])if(count(layout,name))throw Error('Calle Jorge planting leaked into Layout: '+name);
      for(const side of ['lawn','hedge']){const g=layout.getObjectByName('jorge-grass-'+side).geometry;if(g.index.count<300)throw Error('Calle Jorge '+side+' lawn is too small: '+g.index.count);}
      const routes=protectedRoutes(s.boundaryReference),details=new THREE.Scene();details.userData.decorationClearance=(x,z,r)=>routeClearance(routes,x,z,r);addJorgeLane(details);details.updateMatrixWorld(true);
      // Every planter keeps its hedge: the route guard must not strip a planter bare.
      const hedges=[];details.traverse(o=>{if(o.name==='jorge-hedge')hedges.push(o.userData.base);});
      const [a,b]=s.streets.find(r=>r.id==='jorge').points,len=Math.hypot(b[0]-a[0],b[1]-a[1]),station=p=>((p[0]-a[0])*(b[0]-a[0])+(p[1]-a[1])*(b[1]-a[1]))/len;
      for(const [from,to] of runs)if(!hedges.some(p=>station(p)>=from&&station(p)<=to))throw Error(`Calle Jorge planter ${from}-${to} m has no hedge`);
      for(const [name,n] of [['jorge-plaque-hedge',2],['jorge-shrub',3],['jorge-climber',3],['jorge-west-tree',2],['jorge-west-shrub',8],['jorge-guillermo-lantana',12],['jorge-yucca',1],['jorge-guillermo-west-hedge',12],['jorge-small-tree',2],['jorge-middle-tree',1],['jorge-gateway-bougainvillea',1],['jorge-bougainvillea',2],['jorge-border-shrub',4],['jorge-guillermo-yucca',1],['jorge-lawn-palm',1],['jorge-cactus',1],['jorge-lantana',1]])if(count(details,name)<n)throw Error(`Calle Jorge Details has ${count(details,name)} ${name}, expected at least ${n}`);
    }
    {
      const {addSouthBenchPlanting}=await import('/src/middle-south-planting.ts');
      const scene=new THREE.Scene();scene.userData.protectedRoutes=routes;
      const plants=addSouthBenchPlanting(scene);scene.updateMatrixWorld(true);
      if(!plants.children.some(p=>p.name.startsWith('bench-cypress-'))||!plants.children.some(p=>p.name.startsWith('bench-geranium-')))throw Error('Photographed bench planting missing');
      const v=new THREE.Vector3();plants.traverse(mesh=>{if(!mesh.isMesh)return;const p=mesh.geometry.getAttribute('position');for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(mesh.matrixWorld);if(!routeClearance(routes,v.x,v.z,0))throw Error('Visible bench planting intrudes on a protected route');}});
    }
    // The actual garden approach stays open between the low, asymmetric entrance beds.
    {
      const {entranceBeds,entranceWorld,entranceBedRings}=await import('/src/entrance-planters.ts');
      const {createSilviaTunnel}=await import('/src/silvia-tunnel.ts');
      const {silviaWorld,silviaRotation}=await import('/src/silvia-map.ts');
      const {laneAt}=await import('/src/middle-pool-lane-frontages.ts');
      walk([laneAt(2,.4),laneAt(16,.4)]);walk([laneAt(16,.4),laneAt(2,.4)]);
      if(!document.querySelector('[data-middle-id="silvia-outdoor-apron"]'))throw Error('Plain outdoor approach missing from map');
      walk([silviaWorld(0,-2),silviaWorld(0,10.7)]);walk([silviaWorld(0,10.7),silviaWorld(0,-2)]);
      for(const bed of entranceBeds){
        if(!document.querySelector(`[data-planter-id="${bed.id}"]`))throw Error('Entrance planter missing from map: '+bed.id);
        if(bed.kind!=='kerbed-bed')continue;
        const ring=bed.ring.map(p=>entranceWorld(bed.frame,p)),c=ring.reduce((a,p)=>[a[0]+p[0]/ring.length,a[1]+p[1]/ring.length],[0,0]),out=world.solids.resolve(...c,.42);
        if(Math.hypot(out.x-c[0],out.z-c[1])<.05)throw Error('Entrance planter is missing from real collision: '+bed.id);
      }
      const details=createSilviaTunnel(true),layout=createSilviaTunnel(false);
      details.rotation.y=silviaRotation;const [x,z]=silviaWorld(0,0);details.position.set(x,0,z);details.updateMatrixWorld(true);
      const garden=details.getObjectByName('silvia-entrance-planters'),bare=layout.getObjectByName('silvia-entrance-planters');
      if(!garden||!bare||bare.children.some(m=>m.name.includes('-plant-')))throw Error('Garden beds/Details separation failed');
      if(garden.children.filter(m=>m.name.includes('-plant-')).length!==4||garden.userData.omittedPlants.length)throw Error('Bounded source plants missing');
      const v=new THREE.Vector3();
      garden.traverse(mesh=>{if(!mesh.isMesh)return;const positions=mesh.geometry.getAttribute('position');for(let i=0;i<positions.count;i++){v.fromBufferAttribute(positions,i).applyMatrix4(mesh.matrixWorld);if(!routeClearance(routes,v.x,v.z,0))throw Error('Visible entrance planting or kerb blocks a named route');}});
      if(entranceBedRings('silvia').length!==1)throw Error('Unexpected garden enclosure fragments');
    }
    // The photo-supported forecourt replaces the drawn road surface without moving its through routes.
    walk([middleSouthAt(-4.8),middleSouthAt(1.8)]);
    walk([middleSouthAt(1.8),middleSouthAt(-4.8)]);
    {
      const source=middleSouthRect(-7,2,-2,2),parts=outsideMiddleSouthForecourt(source);
      const area=ring=>Math.abs(ring.reduce((sum,p,i)=>{const q=ring[(i+1)%ring.length];return sum+p[0]*q[1]-q[0]*p[1];},0))/2;
      if(Math.abs(parts.reduce((sum,p)=>sum+area(p),0)-(36-7.15*2.07))>1e-6)throw Error("Forecourt clipping loses road surface outside its bounded patch");
      if(outsideMiddleSouthForecourt(middleSouthRect(-4,-1,-.5,.5)).length)throw Error("Terracotta ribbon still covers the forecourt");
      const scene=new THREE.Scene();scene.userData.layoutOnly=true;addBoundaryReference(scene,s.boundaryReference);addMiddleSouthGate(scene);scene.updateMatrixWorld(true);
      {
        const {siteY}=await import('/src/terrain.ts');
        // What is seen, not only the ground under it: stone and tiles meet flush under the arch, and no ground shows by the planter.
        const seen=(a,c)=>{const [x,z]=middleSouthAt(a,c);return new THREE.Raycaster(new THREE.Vector3(x,.6,z),new THREE.Vector3(0,-1,0)).intersectObjects(scene.children,true)[0]?.point.y;};
        for(let c=-.85;c<.86;c+=.05){
          const stone=seen(.14,c),tile=seen(.17,c);
          if(stone===undefined||tile===undefined||Math.abs(stone-tile)>.015)throw Error(`Lip between stone and tiles at the south gate, across ${c.toFixed(2)}: ${stone} to ${tile}`);
        }
        for(let a=-4.8;a<.05;a+=.1){
          if(a>-2.75&&a<-1.65)continue; // the bench plinth stands here
          const y=seen(a,1.135),ground=siteY(...middleSouthAt(a,1.135)); // the drawn ground, not the walking height
          if(y===undefined||y<ground+.02)throw Error(`Ground shows beside the south gate planter, along ${a.toFixed(1)}: ${y} against ${ground}`);
        }
      }
      const at=middleSouthAt(-4.2),ray=new THREE.Raycaster(new THREE.Vector3(at[0],4,at[1]),new THREE.Vector3(0,-1,0));
      const hit=ray.intersectObjects(scene.children,true)[0];
      if(hit?.object.name!=="middle-pool-south-gate"||Math.abs(hit.point.y-.08)>.005)throw Error("Forecourt stone is hidden under crossing tiles or has gained a raised slab");
      if(scene.getObjectByName("middle-pool-south-east-hedge"))throw Error("Forecourt hedge leaked into Layout");
      const details=new THREE.Scene(),routes=protectedRoutes(s.boundaryReference);details.userData.decorationClearance=(x,z,r)=>routeClearance(routes,x,z,r);
      addMiddleSouthGate(details);
      const hedge=details.getObjectByName("middle-pool-south-east-hedge");let count=0;
      hedge?.traverse(mesh=>{if(!mesh.isInstancedMesh)return;const matrix=new THREE.Matrix4();for(let i=0;i<mesh.count;i++){mesh.getMatrixAt(i,matrix);const pos=new THREE.Vector3(),q=new THREE.Quaternion(),scale=new THREE.Vector3();matrix.decompose(pos,q,scale);if(!routeClearance(routes,pos.x,pos.z,mesh.userData.spriteWidth*scale.x/2))throw Error("Forecourt hedge blocks a protected route");count++;}});
      if(!count)throw Error("Details forecourt hedge fragment is missing");
    }
    // Private garden threshold: both visible treads equal the sampled player ground,
    // and the photographed closed door stays solid. It is not a through-route.
    {
      const scene=new THREE.Scene();addCervantesGardenDoor(scene,s.boundaryReference);scene.updateMatrixWorld(true);
      const ray=new THREE.Raycaster(),levels=[];
      const foot=gardenPoint(0,gardenDoor.steps[0].front-.02);levels.push(world.groundHeight(...foot));
      for(const step of gardenDoor.steps){
        const at=gardenPoint(0,(step.front+step.back)/2),ground=world.groundHeight(...at);levels.push(ground);
        ray.set(new THREE.Vector3(at[0],5,at[1]),new THREE.Vector3(0,-1,0));
        const hit=ray.intersectObjects(scene.children).find(h=>h.object.name.includes("-tread-"));
        if(!hit||Math.abs(hit.point.y-ground)>.01)throw Error("Garden door visible tread/player ground disagree");
      }
      for(let i=1;i<levels.length;i++)if(Math.abs(levels[i]-levels[i-1]-gardenDoor.rise/gardenDoor.risers)>.01)throw Error("Garden door should have three equal photographed risers");
      const doorSolids=new Solids(gardenDoorRings()),at=gardenPoint(0,0),out=doorSolids.resolve(...at,.42);
      if(Math.hypot(out.x-at[0],out.z-at[1])<.4)throw Error("Closed garden door is not solid");
      const patio=gardenPoint(0,1);
      if(Math.abs(world.groundHeight(...patio)-world.groundHeight(...foot)-gardenDoor.rise)>.01)throw Error("Private patio is not level with garden door sill");
    }
    // Elena covered walkway: its visible steps, ramp and floor follow the player ground, and it stays open end to end.
    {
      const scene = new THREE.Scene(); walkway.addElenaWalkway(scene); scene.updateMatrixWorld(true);
      const O = walkway.elenaWalkway.frame.origin, ray = new THREE.Raycaster(), P = walkway.walkwayPoint;
      const top = (p, part) => { ray.set(new THREE.Vector3(p[0], 9, p[1]), new THREE.Vector3(0, -1, 0)); const hit = ray.intersectObjects(scene.children, true).find(h => h.object.name === part); if (!hit) throw Error("No visible " + part + " at " + p); return hit.point.y + siteY(O[0], O[1]) - world.groundHeight(...p); };
      for (const [a, b, part] of [[0.25, -0.8, "walkway-step-tread-1"], [0.75, -0.8, "walkway-step-tread-2"], [0.8, 0.9, "walkway-ramp"], [4, 0, "walkway-floor"], [8, -1.2, "walkway-floor"], [5, 1.2, "walkway-floor-ramp-side"]]) {
        if (Math.abs(top(P(a, b), part)) > 0.015) throw Error("Elena walkway " + part + " at " + a + "," + b + " disagrees with the player ground");
      }
      const level = world.groundHeight(...P(4, 0)) - world.groundHeight(...P(-1, 0));
      if (level < 0.3 || level > 0.45) throw Error("Elena walkway floor is " + level.toFixed(2) + " m above the lane, outside the survey");
      walk([P(-1, 0.3), P(4, 0), P(10, 0.5), P(4, 0), P(-1, -0.3)]);
    }
    // Issue #57: sills, the kerbed Dalí footpath and the south Dalí approach are stepped onto and off,
    // rise by the surveyed amounts, and their visible tops follow the player ground.
    {
      const d = sills.doorSills, scene = new THREE.Scene(); sills.addDoorSills(scene); scene.updateMatrixWorld(true);
      // Roam adds contact with the existing Dalí surfaces before batching. Keep
      // the base World unchanged and exercise both ground queries independently.
      const { daliContact } = await import("/src/roam-camera.ts");
      const contact = daliContact(scene,world.groundHeight);
      const roamWorld = {...world,groundHeight:contact};
      const ray = new THREE.Raycaster(), top = (p, part) => { ray.set(new THREE.Vector3(p[0], 9, p[1]), new THREE.Vector3(0, -1, 0)); const hit = ray.intersectObjects(scene.children).find(h => h.object.name.endsWith(part)); if (!hit) throw Error("No visible " + part + " at " + p); return hit.point.y - contact(...p); };
      const near = (p, o, b) => [p[0] + o[0] * b, p[1] + o[1] * b];
      for (const sill of d.sills) {
        const mid = near(sill.door, sill.outward, sill.depth / 2), front = near(sill.door, sill.outward, sill.depth + 0.03), out = near(sill.door, sill.outward, sill.depth + 0.6);
        if (contact(...mid) !== world.groundHeight(...mid)) throw Error("Roam changed unrelated sill "+sill.id);
        if (Math.abs(contact(...mid) - contact(...front) - sill.rise) > .015) throw Error("Sill " + sill.id + " is not one riser above the ground in front");
        if (Math.abs(top(mid, "-tread")) > .01) throw Error("Sill " + sill.id + " visible tread disagrees with player ground");
        walk([out, near(sill.door, sill.outward, 0.05), out]);
      }
      const k = d.footpathKerb, band = (p) => sills.kerbPoint(...p);
      for (const [sa, ca] of [[10, 2.6], [20, 3.0]]) {
        const on = band([sa, ca]), off = band([sa, sa < k.pathKerbFrom ? -0.8 : k.pathEdge - 0.8]);
        // levels_survey.json, dali-eva-patricia-parking-drop supersedes the old
        // raised kerb. Between the verge and houses the path is level and lower.
        const expected = siteY(...band([sa,3])) + d.datums.daliSurface + .015;
        const road = band([sa,-.02]);
        for (const ground of [world.groundHeight,contact]) {
          for (const c of [2.6,3]) {
            const height = ground(...band([sa,c]));
            if (Math.abs(height-expected) > .01 || height >= ground(...road)) throw Error("Dalí lower footpath level at "+sa+","+c);
          }
        }
        walk([off, on, off],roamWorld);
      }
      // #342 handed footpathKerb s 0-2.5 to the curved Eva–Dalí corner footpath, so s = 1.25 is sampled on its tiles.
      const corner = new THREE.Scene(); (await import("/src/eva-west-frontages.ts")).addEvaWestFrontages(corner); corner.updateMatrixWorld(true);
      const cornerTop = (p) => { ray.set(new THREE.Vector3(p[0], 9, p[1]), new THREE.Vector3(0, -1, 0)); const hit = ray.intersectObjects(corner.children, true).find(h => h.object.name === "eva-dali-corner-footpath-paving"); if (!hit) throw Error("No visible corner footpath paving at " + p); return hit.point.y - contact(...p); };
      const visible = [cornerTop(band([1.25, 2.5])), ...[[10, 3.0], [22, 3.0]].map(([sa, ca]) => top(band([sa, ca]), "-path"))];
      if (visible.some(delta=>Math.abs(delta)>.01)) throw Error("Dalí footpath tiles do not follow its player ground");
      const a = d.approach, foot = sills.approachPoint(a.foot + 1, 0);
      // Survey dali-south-approach covers the 6 m slope only. The arch sill,
      // grooved toe and metre of asphalt beyond it are checked separately.
      const rise = contact(...sills.approachPoint(a.level,0))-contact(...sills.approachPoint(a.slope,0));
      if (a.slope-a.level < 5 || a.slope-a.level > 6 || rise < .05 || rise > .12) throw Error("South Dalí approach outside survey: "+rise+" m");
      // Check continuity at every reachable player centre, including the whole exterior landing.
      let continuousSamples=0,firstReachable=Infinity;
      const reachable=point=>{const hit=world.solids.resolve(...point,.42);return Math.hypot(hit.x-point[0],hit.z-point[1])<.001;};
      for(let t=0;t<a.foot+1;t+=.05){
        const p=sills.approachPoint(t,0),q=sills.approachPoint(t+.05,0);
        if(!reachable(p)||!reachable(q))continue;
        firstReachable=Math.min(firstReachable,t);continuousSamples++;
        if(Math.abs(contact(...p)-contact(...q))>.03)throw Error("South Dalí approach has a reachable step at "+t.toFixed(2));
      }
      if(continuousSamples<100||firstReachable>a.level)throw Error("South Dalí landing is not reachable up to the facade collision stop");
      const slope = [0.5, 3, a.level, 5.8, 6.49, a.slope-.01].map(t => top(sills.approachPoint(t, 0), "-flagstones"));
      if (slope.some(delta=>Math.abs(delta)>.01)) throw Error("South Dalí flagstones do not follow the player ground");
      for(const t of [.01,.05,.37,a.slope+.01,a.foot-.01]) {
        if(Math.abs(top(sills.approachPoint(t,0),"-grooved-strip"))>.001) throw Error("Dalí threshold contact failed at "+t);
      }
      walk([foot, sills.approachPoint(0.6, 0), foot],roamWorld);
      // Absolute contact: a settled player's actual shoe soles must touch the visible mesh.
      const standOn=(point,label,into=scene)=>{
        player.place(...point,0);
        for(let i=0;i<180;i++)player.update(1/120,input,roamWorld,0);
        if(Math.hypot(player.x-point[0],player.z-point[1])>.02)throw Error(label+": contact sample is obstructed");
        player.group.updateMatrixWorld(true);
        const feet=[];
        player.group.traverse(o=>{if(o.isMesh&&o.geometry.type==="BoxGeometry"&&Math.abs(o.geometry.parameters.height-.08)<1e-6)feet.push(new THREE.Box3().setFromObject(o).min.y);});
        ray.set(new THREE.Vector3(point[0],9,point[1]),new THREE.Vector3(0,-1,0));
        const hit=ray.intersectObjects(into.children,true)[0];
        if(feet.length!==2||!hit||feet.some(y=>Math.abs(y-hit.point.y)>.015))throw Error(label+": settled shoe sole/visible mesh mismatch "+feet+" vs "+hit?.point.y);
      };
      for(const sill of d.sills)standOn(near(sill.door,sill.outward,sill.depth/2),sill.id);
      standOn(sills.kerbPoint(1.25,2.5),"Dalí frontage 1.25,2.5 (corner footpath, #342)",corner);
      for(const [st,c] of [[10,3],[10,1],[10,.07],[20,3],[20,1],[25,1],[25,1.83],[20,k.pathEdge+k.kerbWidth/2]])standOn(sills.kerbPoint(st,c),"Dalí frontage "+st+","+c);
      for(const t of [.01,.6,1,3,5.8,6.2,6.49,10,a.foot-.01])standOn(sills.approachPoint(t,0),"Approach "+t);
      const kerbContacts={left:0,right:0};
      for(const t of [1,3,5.8])for(const sign of [-1,1]){
        const side=sign>0?"right":"left",point=sills.approachPoint(t,sign*(sills.approachInner(t,side)+a.kerbWidth/2));
        if(reachable(point)){standOn(point,"Approach side kerb "+t+","+sign);kerbContacts[side]++;}
        else if(Math.abs(top(point,"-kerbs"))>.015)throw Error("Approach kerb beside solid facade has mismatched visible height");
      }
      if(!kerbContacts.left||!kerbContacts.right)throw Error("No reachable shoe-sole check on both approach side kerbs");
      // The asphalt itself stays continuous. Only the visible 12 mm lift and
      // 4 mm concrete finish may stand proud at the end of the grooved strip.
      const toe=sills.approachPoint(a.foot-.01,0), outside=sills.approachPoint(a.foot+.01,0);
      if(Math.abs(world.groundHeight(...toe)-world.groundHeight(...outside))>.005 || contact(...outside)!==world.groundHeight(...outside)
        || Math.abs(contact(...toe)-contact(...outside)-.016)>.005)throw Error("Invisible approach toe step");
      // Check movement across the arch into Calle de Jorge (IMG_2984,
      // IMG_2295, IMG_2983). This tests the analytical passage floor only.
      // Its independently rendered corner heights still need a geometry review.
      player.place(...sills.approachPoint(1.2,0),0);
      const yaw=Math.atan2(-a.outward[0],a.outward[1]),landing=contact(...sills.approachPoint(.05,0));
      let lastGround=contact(player.x,player.z);
      for(let i=0;i<90;i++){
        const expected=[player.x+Math.sin(yaw)*4.7/120,player.z-Math.cos(yaw)*4.7/120];
        player.update(1/120,{...input,moveZ:1},roamWorld,yaw);
        if(Math.hypot(player.x-expected[0],player.z-expected[1])>.001)throw Error("Approach is blocked before the open arcade");
        const g=contact(player.x,player.z);
        if(Math.abs(g-lastGround)>.03)throw Error("Step walking from the approach landing into the arcade");
        lastGround=g;
      }
      // The landing stays on the 80 mm design profile except where the
      // live terrain + 12 mm paving stands higher. The sill adds 4 mm.
      for (const t of [.05,.6,3,a.level]) {
        const p=sills.approachPoint(t,0);
        const profile=Math.max(sills.approachBase()+a.rise,siteY(...p)+.012)+sills.DALI_SURFACE+(t<.38?.004:0);
        if(Math.abs(contact(...p)-profile)>.015)throw Error("Dalí landing profile mismatch at "+t);
      }
      daliContactChecks={
        slopeRun:a.slope-a.level,rise,continuousSamples,kerbContacts,
        maxFlagstoneError:Math.max(...slope.map(Math.abs)),
        toeLip:contact(...toe)-contact(...outside),
        mouthStep:landing-contact(...jorge.passageAt(.05,0)),
      };
      if(Math.abs(contact(...jorge.passageAt(1.5,0))-landing)>.05)throw Error("Arcade floor is not flush with the approach landing");
      // Inspect old-road/new-apron asphalt contact, then apron/kerb contact on the shared outline.
      const asphaltScene=new THREE.Scene();addBoundaryReference(asphaltScene,s.boundaryReference);drapeScene(asphaltScene,buildings);sills.addDoorSills(asphaltScene);asphaltScene.updateMatrixWorld(true);
      for(const st of [5,10,20,25])for(const c of [-.22,-.18,-.07,-.03]){
        const point=sills.kerbPoint(st,c);ray.set(new THREE.Vector3(point[0],9,point[1]),new THREE.Vector3(0,-1,0));
        const hit=ray.intersectObjects(asphaltScene.children,true)[0];
        if(!hit||Math.abs(hit.point.y-contact(...point))>.015)throw Error("Dalí road/apron asphalt contact differs at "+st+","+c+": "+hit?.point.y+" vs "+contact(...point));
      }
      for(const st of [5,10,20,25]){
        const edge=st<k.pathKerbFrom?0:k.pathEdge;
        const asphalt=sills.kerbPoint(st,edge-.02),stone=sills.kerbPoint(st,edge+k.kerbWidth/2);
        standOn(asphalt,"Kerb asphalt toe "+st);standOn(stone,"Kerb top "+st);
      }
      if(sills.doorSillsGroundOffset(0,0)!==0)throw Error("Local threshold datum escaped its feature area");

    }
    // Elena north: through the arched gateway, and the raised beds keep the player out.
    {
      const gate = gatewayParts();
      walk([[gate.cross[0] - 3 * gate.along[1], gate.cross[1] + 3 * gate.along[0]], [gate.cross[0] + 3 * gate.along[1], gate.cross[1] - 3 * gate.along[0]]]);
      for (const bed of elenaNorthBeds) {
        const c = bed.ring.reduce((a, q) => [a[0] + q[0] / bed.ring.length, a[1] + q[1] / bed.ring.length], [0, 0]);
        // The lower bed's vertex mean is beside the house, inside the player's
        // radius of both the back kerb and the house. Ejecting from that point
        // pushes into the house and back. Check the bed at the mean in isolation
        // and approach its long kerb from the lane with all neighbours present.
        const lower = bed.id === "elena-north-west-lower-bed";
        const solids = lower ? new Solids(elenaNorthRings()) : world.solids;
        const out = solids.resolve(c[0], c[1], 0.42);
        if (Math.hypot(out.x - c[0], out.z - c[1]) < 0.4) throw Error("Raised bed " + bed.id + " is not solid");
        if (lower) {
          const [[ax, az], [bx, bz]] = bed.ring;
          const dx = bx - ax, dz = bz - az, length = Math.hypot(dx, dz);
          const nx = -dz / length, nz = dx / length; // outward, towards the lane
          for (const t of [0.04, 0.25, 0.5, 0.75, 0.96]) {
            const x = ax + t * dx, z = az + t * dz;
            player.place(x + nx, z + nz, 0);
            const distance = () => (player.x - x) * nx + (player.z - z) * nz;
            for (let i = 0; i < 180; i++) {
              player.update(1 / 120, { ...input, moveZ: 1 }, world, Math.atan2(-nx, nz));
              if (distance() < 0.41) throw Error("Player entered " + bed.id + " at " + t);
            }
            if (Math.abs(distance() - 0.42) > 0.01) throw Error("Player stopped short of " + bed.id + " at " + t);
          }
        }
      }
    }
    // Elena garden spur: enter between the beds, reach the door, then stop at it.
    {
      const { gardenPath: approach } = await (await fetch("/data/elena_north.json")).json();
      const [a,b] = [approach.from_, approach.to], length = Math.hypot(b[0]-a[0], b[1]-a[1]);
      const u = [(b[0]-a[0])/length, (b[1]-a[1])/length];
      const near = [b[0]-u[0]*0.62, b[1]-u[1]*0.62];
      walk([a,near]); walk([near,a]); walk([a,near]);
      for(let i=0;i<240;i++) player.update(1/120,{...input,moveZ:1},world,Math.atan2(u[0],-u[1]));
      const remaining = (b[0]-player.x)*u[0]+(b[1]-player.z)*u[1];
      if(remaining<0.45 || remaining>0.7) throw Error("Elena closed garden door failed to stop player: " + remaining);
      walk([[player.x,player.z],a]);
    }
    // Issue #38 (elena-east-patios): the patio enclosure is on the map and solid, and Cervantes no longer leads into the private patios.
    {
      const { elenaEastPatioWalls, inElenaEastPatios } = await import("/src/elena-east-patios.ts");
      for (const w of elenaEastPatioWalls) {
        if (!document.querySelector(`[data-elena-east-id="${w.id}"]`)) throw Error("Elena east patio wall missing from map: " + w.id);
        const c = [(w.points[0][0] + w.points[1][0]) / 2, (w.points[0][1] + w.points[1][1]) / 2], out = world.solids.resolve(c[0], c[1], 0.42);
        if (Math.hypot(out.x - c[0], out.z - c[1]) < 0.3) throw Error("Elena east patio wall is not solid: " + w.id);
      }
      const from = [-142.2, 50.75], into = [-143.0, 46.5];
      player.place(...from, 0);
      for (let i = 0; i < 1200; i++) player.update(1 / 120, { ...input, moveZ: 1 }, world, Math.atan2(into[0] - player.x, -(into[1] - player.z)));
      if (inElenaEastPatios(player.x, player.z)) throw Error("Walked from Cervantes into the private Elena east patios at " + player.x + "," + player.z);
      walk([[player.x, player.z], from]);
    }
    // Issue #89: map, closed door and south frontage collision agree; the route suite walks Cervantes both ways.
    {
      const {cervantesEastSouthWalls,cervantesEastSouthDoor,cervantesEastSouthRings}=await import("/src/cervantes-east-south-patios.ts");
      const wallOnly=new Solids(cervantesEastSouthRings());
      for(const w of cervantesEastSouthWalls){
        if(!document.querySelector(`[data-cervantes-east-south-id="${w.id}"]`))throw Error("South Cervantes wall missing on map");
        for(const t of [.05,.5,.95]){
          const c=w.points[0].map((v,j)=>v+(w.points[1][j]-v)*t), out=wallOnly.resolve(...c,.42);
          if(Math.hypot(out.x-c[0],out.z-c[1])<.45)throw Error("South Cervantes wall is not solid");
        }
      }
      const closed=wallOnly.resolve(...cervantesEastSouthDoor.at,.42);
      if(Math.hypot(closed.x-cervantesEastSouthDoor.at[0],closed.z-cervantesEastSouthDoor.at[1])<.45)throw Error("Closed south garden door is passable");
    }
    // Paseo retaining wall: solid, a level change of about 1 m by the south lawn, and the paseo still walks end to end past it.
    {
      const { paseoWallRings, paseoWallFace, paseoWallCovers, addPaseoWall } = await import("/src/paseo-wall.ts");
      const { seaWallSegments, seaWallRings, addSeaWall } = await import("/src/south-pool.ts");
      const rings = paseoWallRings(), wallOnly = new Solids(rings);
      for (const ring of rings) {
        const c = ring.reduce((a, q) => [a[0] + q[0] / ring.length, a[1] + q[1] / ring.length], [0, 0]);
        const out = wallOnly.resolve(c[0], c[1], 0.42);
        if (Math.hypot(out.x - c[0], out.z - c[1]) < 0.15) throw Error("Paseo wall is not solid at " + c);
      }
      const k = Math.floor(paseoWallFace.length / 4), [fx, fz] = paseoWallFace[k], [gx, gz] = paseoWallFace[k + 1], len = Math.hypot(gx - fx, gz - fz);
      const across = (d) => world.groundHeight(fx + (gz - fz) / len * d, fz - (gx - fx) / len * d);
      const step = across(1.2) - across(-0.3);
      if (step < 0.8 || step > 1.3) throw Error("Paseo wall does not stand at the 1 m level change: " + step);
      // The sandstone line replaces the legacy white wall everywhere, including collision and map segments.
      const legacy = s.seaWall.points, remaining = seaWallSegments(legacy, paseoWallCovers);
      if (remaining.length >= legacy.length - 1 || !remaining.length) throw Error("South wall reconciliation omitted no shared stretches or lost the end returns");
      const legacyScene = new THREE.Scene();
      addSeaWall(legacyScene, legacy, paseoWallCovers);
      if (legacyScene.children.length !== remaining.length) throw Error("White wall mesh/map segment disagreement");
      const cornerCount = new Set(remaining.flat().map(p => p.join(","))).size;
      if (seaWallRings(legacy, paseoWallCovers).length !== remaining.length + cornerCount) throw Error("White wall collision retains hidden stretches");
      // The south pool stays level, at its surveyed deck height (data/terrain.json decks).
      const south = s.pools.find(p => p.id === "south"), surveyedDeck = (await import("/data/terrain.json")).default.decks.south;
      for (const [x, z] of south.ring) {
        if (sd.inZone(x, z) || Math.abs(siteY(x, z) + poolGroundY(x, z) - surveyedDeck) > 0.005) throw Error("South pool no longer stays level at its surveyed deck");
      }
      const wallScene = new THREE.Scene();
      addPaseoWall(wallScene, s.seafront, sd, (x, z) => siteY(x, z) + poolGroundY(x, z));
      const cap = wallScene.getObjectByName("paseo-retaining-wall-coping");
      if (!cap) throw Error("Sandstone coping missing");
      const capPoints = cap.geometry.getAttribute("position"), angle = s.viewRotation * Math.PI / 180;
      let southCap = 0;
      for (let i = 0; i < capPoints.count; i++) {
        const tx = capPoints.getX(i) * Math.cos(angle) - capPoints.getZ(i) * Math.sin(angle);
        if (tx < -174 || tx > -150) continue;
        southCap++;
        if (Math.abs(capPoints.getY(i) - 0.065) > 0.001) throw Error("Sandstone coping is detached from the south lawn datum");
      }
      if (!southCap) throw Error("No sandstone coping below south lawn");
      const keep = world.solids;
      world.solids = new Solids([...buildings.map((b) => b.id === POOL_TERRACE_ID ? poolTerraceRing : b.ring), ...barrierRings(s.boundaryReference.barriers), ...coastalWallRings(), ...seaWallRings(legacy, paseoWallCovers), ...rings]);
      // The whole paseo, end to end both ways, past the Barraka join and the registry outlines the aerial shows are open paving (issue #41).
      if (!s.seafront.paseo.points.some(([x, z]) => Math.hypot(x - 28.87, z - 96.28) < 0.01)) throw Error("Paseo lost its Barraka boardwalk join");
      if (!s.buildings.some((b) => b.notStanding) || buildings.some((b) => b.notStanding)) throw Error("Not-standing registry parts must stay outlines, not solids");
      walk(s.seafront.paseo.points);
      walk([...s.seafront.paseo.points].reverse());
      world.solids = keep;
    }
    // Middle pool: in through the east gateway from Calle Eva and out again; the west planter is solid.
    {
      const gate = middleGatewayFrame(), out = gate.at(0, -3), into = gate.at(0, 3);
      walk([out, into]);
      walk([into, out]);
      const [f0, f1] = middlePoolPlanter.face, back = middlePoolPlanter.ring[middlePoolPlanter.ring.length - 1];
      for (const t of [0.2, 0.5, 0.8]) {
        const c = [f0[0] + (f1[0] - f0[0]) * t + (back[0] - f0[0]) / 2, f0[1] + (f1[1] - f0[1]) * t + (back[1] - f0[1]) / 2];
        const pushed = world.solids.resolve(c[0], c[1], 0.42);
        if (Math.hypot(pushed.x - c[0], pushed.z - c[1]) < 0.4) throw Error("Middle pool planter is not solid at " + c);
      }
      // Walking from the path square-on to the planter's face is stopped at it. The way in is the face's own normal:
      // the back corner need not stand square behind the front one.
      const len = Math.hypot(f1[0] - f0[0], f1[1] - f0[1]), side = Math.sign((f1[1] - f0[1]) * (back[0] - f0[0]) - (f1[0] - f0[0]) * (back[1] - f0[1]));
      const inward = [(f1[1] - f0[1]) / len * side, -(f1[0] - f0[0]) / len * side];
      const start = [f0[0] + (f1[0] - f0[0]) * 0.5 - inward[0] * 1.45, f0[1] + (f1[1] - f0[1]) * 0.5 - inward[1] * 1.45];
      player.place(...start, 0);
      for (let i = 0; i < 600; i++) player.update(1 / 120, { ...input, moveZ: 1 }, world, Math.atan2(inward[0], -inward[1]));
      const face = [f0[0] + (f1[0] - f0[0]) * 0.5, f0[1] + (f1[1] - f0[1]) * 0.5], depth = (player.x - face[0]) * inward[0] + (player.z - face[1]) * inward[1];
      if (depth > -0.3) throw Error("Player walked into the middle pool planter: " + depth);
      if (depth < -0.6) throw Error("Player was stopped short of the middle pool planter: " + depth);
    }
    open = false;
    const at = [
      (coastalGate.points[0][0] + coastalGate.points[1][0]) / 2,
      (coastalGate.points[0][1] + coastalGate.points[1][1]) / 2,
    ];
    const closed = world.solids.resolve(at[0], at[1], 0.42);
    if (Math.hypot(closed.x - at[0], closed.z - at[1]) < 0.4)
      throw Error("Closed gate not solid");
    open = true;
    const cleared = world.solids.resolve(at[0], at[1], 0.42);
    if (Math.hypot(cleared.x - at[0], cleared.z - at[1]) > 0.01)
      throw Error("Open gate still solid");
    const shape = new THREE.Shape([
      new THREE.Vector2(-40, -3),
      new THREE.Vector2(-40, 3),
      new THREE.Vector2(40, 3),
      new THREE.Vector2(40, -3),
    ]);
    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: 6,
      bevelEnabled: false,
    }).rotateX(-Math.PI / 2);
    const material = [
      new THREE.MeshBasicMaterial(),
      new THREE.MeshBasicMaterial(),
    ];
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(-180, 0, 40);
    mesh.userData.base = [-180, 40];
    const scene = new THREE.Scene();
    scene.add(mesh);
    const original = mesh.geometry;
    drapeScene(scene, []);
    if (mesh.geometry !== original || mesh.geometry.groups.length !== 2)
      throw Error("Level building lost groups");
    scene.updateMatrixWorld(true);
    const ray = new THREE.Raycaster(
      new THREE.Vector3(-230, 3, 40),
      new THREE.Vector3(1, 0, 0),
    );
    if (!ray.intersectObject(mesh).length)
      throw Error("Opaque wall is not ray-visible");
    const plane = refine(
      new THREE.BoxGeometry(80, 0.1, 6),
      (x, z) => 0.5 * (1 + Math.sin(x / 20)),
      new THREE.Matrix4(),
    );
    if (
      plane.groups.length !== 6 ||
      plane.groups.reduce((n, g) => n + g.count, 0) !==
        plane.getAttribute("position").count
    )
      throw Error("Refined material groups incomplete");
    const { addSprites } = await import("/src/sprites.ts");
    const guardScene = new THREE.Scene();
    guardScene.userData.decorationClearance = (x, z, r) =>
      routeClearance(routes, x, z, r);
    addSprites(guardScene, "tree", [
      { x: routes[0].points[1][0], z: routes[0].points[1][1] },
      { x: -400, z: -200 },
    ]);
    if (guardScene.children.length !== 1 || guardScene.children[0].count !== 1)
      throw Error("Sprite guard failed to remove route obstruction");
    if (routeClearance(routes, 0, 0, 1) === undefined)
      throw Error("Missing guard");
    const point = routes[0].points[1];
    if (routeClearance(routes, ...point, 1))
      throw Error("Route allows decoration");
    return {
      routes: routes.length,
      bothDirections: true,
      segments,
      daliContactChecks,
      closedGateBlocks: true,
      openGatePasses: true,
      levelBuildingKeepsGroups: true,
      refinedMaterialGroups: plane.groups.length,
    };
  }, threeUrl);
  await p.click("#map-frontages");
  await p.screenshot({ path: path.join(artifacts, "layout-map.png") });
  await p.goto(
    site + "/slice.html?pool=north,middle,south,main&view=coastal-gate",
  );
  await p.waitForSelector(".reference-pin", { state: "attached" });
  await p.waitForTimeout(2500);
  await p.screenshot({ path: path.join(artifacts, "coastal-gate-closed.png") });
  await p.click("#gate-control");
  if ((await p.locator("#gate-control").innerText()) !== "Close coastal gate")
    throw Error("Gate control failed");
  await p.screenshot({ path: path.join(artifacts, "coastal-gate-open.png") });
  await p.goto(site + "/slice.html?pool=north,middle&view=cervantes");
  await p.waitForSelector(".reference-pin", { state: "attached" });
  await p.waitForTimeout(2000);
  await p.screenshot({ path: path.join(artifacts, "cervantes-layout.png") });
  console.log(JSON.stringify({ result: r, errors }));
  await b.close();
  await server.close();
  if (errors.length) process.exit(1);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
