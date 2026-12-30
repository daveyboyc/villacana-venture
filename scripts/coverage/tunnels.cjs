// With Vite running: node scripts/coverage/tunnels.cjs http://localhost:5173
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const network = require("../../public/path-network.json");

async function check({ region, records }) {
  const { measureWorld } = await import("/scripts/boundary_world.ts");
  const { WALK_RADIUS } = await import("/src/player.ts");
  const { insideBoundary } = await import("/src/pilot/baseGround.ts");
  const { Box3, Raycaster, Vector3 } = await import("/node_modules/three/build/three.module.js");
  const { world } = await measureWorld(region);
  const errors = new Set();
  const expect = (ok, message) => { if (!ok) errors.add(message); };
  const { tunnel } = await import("/src/tunnel-kit.ts");
  const { frameFrom, toWorld, pointInPoly } = await import("/src/pilot/util/geom.ts");
  const { passages } = await import("/src/pilot/coverage/passages.ts");
  const { WALK, WALK_LEN, WALK_COURT, MIGUEL, MIGUEL_LEN, MIGUEL_HW, ELENA_SIDES, WALK_HW, BAY_DEPTH } =
    await import("/src/pilot/scene/site.ts");
  const { silviaWorld } = await import("/src/silvia-map.ts");
  const { silviaTunnel, silviaPlan } = await import("/src/silvia-tunnel.ts");
  const { passageAt, SOUTH_POOL_PASSAGE } = await import("/src/south-pool-passage.ts");

  world.group.updateMatrixWorld(true);
  const meshes = [];
  world.group.traverseVisible(o => {
    if (o.isMesh && !o.isInstancedMesh) meshes.push([o, new Box3().setFromObject(o)]);
  });
  const up = new Vector3(0,1,0), down = new Vector3(0,-1,0);
  const hits = (origin, direction, far, candidates) => {
    const ray = new Raycaster(origin, direction, 0, far);
    return ray.intersectObjects(candidates.filter(([,box]) => ray.ray.intersectsBox(box)).map(([o]) => o), false);
  };
  function checkPassageDetails(shell, frame, plan) {
    const id = shell.name;
    // Aim across both leaves from a walkable eye point. Test against the
    // whole scene, including the neighbouring houses behind the opening.
    const shutters = shell.getObjectByName(id+"-shutters");
    expect(shutters, id+" missing shutters");
    if (!shutters) return;
    const centre = new Box3().setFromObject(shutters).getCenter(new Vector3());
    const [x,z] = toWorld(frame,plan.length/2,0);
    const eye = new Vector3(x,world.groundY(x,z)+1.55,z);
    expect(world.walkable(x,z), id+" shutter viewpoint blocked");
    // Six slat pitches above and below the middle louvre. The backing
    // belongs to a different mesh, so a hit in a gap cannot pass.
    for (const a of [-0.32,-0.12,0.12,0.32]) for (const h of [-0.33,0,0.33]) {
      const target = centre.clone().add(new Vector3(a*frame.ax,h,a*frame.az));
      const first = hits(eye,target.sub(eye).normalize(),plan.width,meshes)[0];
      expect(first?.object === shutters,id+" shutter hidden by "+first?.object.name);
    }

    // Each arch has two small horizontal feet. Find their centres on the
    // actual mesh and require a solid wall from the ground to each foot.
    const walls = shell.getObjectsByProperty("name",id+"-return").filter(w => w.visible);
    const arches = shell.getObjectsByProperty("name",id+"-arch");
    expect(arches.length === (id === "tun-005" ? 4 : 2),id+" missing arches");
    for (const arch of arches) {
      const bottom = new Box3().setFromObject(arch).min.y;
      const feet = [];
      const vertices = arch.geometry.attributes.position;
      for (let i=0; i<vertices.count; i++) {
        const v = new Vector3().fromBufferAttribute(vertices,i).applyMatrix4(arch.matrixWorld);
        if (v.y > bottom+0.001) continue;
        let foot = feet.find(box => box.distanceToPoint(v)<0.4);
        if (!foot) {
          foot = new Box3();
          feet.push(foot);
        }
        foot.expandByPoint(v);
      }
      expect(feet.length === 2,id+" missing springing");
      for (const foot of feet) {
        const p = foot.getCenter(new Vector3());
        const base = p.clone().setY(world.terrainY(p.x,p.z));
        const supported = walls.some(wall => {
          // Returns are upright solid boxes rotated to the registry edge.
          wall.geometry.computeBoundingBox();
          const box = wall.geometry.boundingBox;
          return box.containsPoint(wall.worldToLocal(p.clone())) &&
            box.containsPoint(wall.worldToLocal(base.clone()));
        });
        expect(supported,id+" unsupported arch end at "+[p.x.toFixed(2),p.z.toFixed(2)]);
      }
    }
  }
  function route(id, length, at, covered = () => true) {
    const [x,z] = at(0,0), [u,v] = at(length,0);
    const bounds = new Box3().setFromPoints([new Vector3(x,-1,z),new Vector3(u,8,v)]).expandByScalar(1);
    const local = meshes.filter(([,box]) => box.intersectsBox(bounds));
    for (const offset of [0,-0.2,0.2]) {
      let prev;
      const n = Math.ceil(length / 0.05);
      for (let i=0; i<=n; i++) {
        const s = length*i/n, p = at(s,offset);
        expect(insideBoundary(...p), id+" outside David's boundary");
        expect(world.walkable(...p), id+" blocked "+s.toFixed(2)+" "+offset);
        if (prev) expect(world.canStep(...prev,...p) && world.canStep(...p,...prev), id+" step at "+s.toFixed(2));
        prev = p;
      }
    }
    // Cast in both directions to catch a single-sided proxy over the route.
    const dir = new Vector3(u-x,0,v-z).normalize();
    for (const sign of [1,-1]) {
      const [px,pz] = at(sign>0 ? 0 : length,0);
      const eye = new Vector3(px,world.groundY(px,pz)+1.4,pz);
      const hit = hits(eye,dir.clone().multiplyScalar(sign),length,local)[0];
      if (hit) errors.add(id+" obstruction "+hit.object.name+" "+hit.distance.toFixed(2));
    }
    for (let s=0.25; s<length-0.12; s+=0.5) {
      const [a,b] = at(s,0), h = world.groundY(a,b);
      const from = new Vector3(a,h+1,b);
      const floor = hits(from,down,1.2,local)[0];
      expect(floor && Math.abs(floor.distance-1)<0.055, id+" floor "+s+" "+floor?.distance.toFixed(3));
      const roof = hits(from,up,3,local)[0];
      if (covered(s)) expect(roof && roof.distance>0.88, id+" ceiling "+s+" "+roof?.distance.toFixed(3));
    }
  }

  if (region === "coast") {
    const len = SOUTH_POOL_PASSAGE.length;
    route("Jorge",len,passageAt,s => s<len/3 || s>2*len/3);
    for (const s of [2.2,16.3]) expect(!world.walkable(...passageAt(s,1)), "Jorge leaf");
  } else {
    const end = { rise: 0.4, risers: [0,0.5,1], rampLength: 2, split: 0 };
    const spec = { length: 5, width: 3, height: 2.6, pattern: "square", entry: end, exit: end };
    const trial = tunnel(spec);
    expect(trial.floorAt(1,1) === 0.2 && trial.floorAt(4,1) === 0.2 &&
      trial.floorAt(0,-1) === trial.floorAt(5,-1), "mirrored end levels");
    const bay = { side: 1, from: 1, to: 2, kind: "door" };
    for (const bad of [{ length: 3 }, { bays: [bay, { ...bay, kind: "window" }] }]) {
      let rejected = false;
      try { tunnel({ ...spec, ...bad }); } catch { rejected = true; }
      expect(rejected, "accepted overlapping ends or bays");
    }
    route("Elena", WALK_LEN, (s,c) => toWorld(WALK,s,c));
    route("Miguel", MIGUEL_LEN, (s,c) => toWorld(MIGUEL,s,c), s => s>1.15);
    for (const side of [-1, 1]) {
      expect(world.walkable(...toWorld(MIGUEL,3.1,side*(MIGUEL_HW-0.35))), "Miguel threshold blocked");
      expect(!world.walkable(...toWorld(MIGUEL,3.1,side*MIGUEL_HW)), "Miguel door open");
    }
    const approach = 2.5;
    route("Silvia", silviaPlan.length + 2*approach,
      (s,c) => silviaWorld(c,s-approach), s => s > approach && s < approach+silviaPlan.length);
    const silvia = world.group.getObjectByName(silviaTunnel.id);
    let draws = 0;
    silvia.traverseVisible(o => { if (o.isMesh) draws++; });
    expect(draws <= 30, "Silvia material batching lost: "+draws+" visible meshes");
    // The backing sheet is camera-local. It is absent from measureWorld
    // until we enter the region and ask for it as the render loop does.
    const { groundPatch } = await import("/src/pilot/groundPatch.ts");
    const scene = world.group.parent;
    const updateGround = groundPatch(scene);
    updateGround(world,...silviaWorld(0,silviaPlan.length+1));
    const patch = scene.getObjectByName("base-walk-ground");
    expect(patch?.visible, "Silvia west backing sheet missing");
    for (let u=-1.4; u<=1.4; u+=0.2) {
      for (let s=0; s<=silviaPlan.length+2.5; s+=0.1) {
        const [x,z] = silviaWorld(u,s);
        const hit = new Raycaster(new Vector3(x,2,z),down).intersectObject(patch)[0];
        expect(hit && hit.point.y < world.terrainY(x,z), "terrain above Silvia "+[u,s]);
      }
    }
    expect(!world.walkable(...toWorld(WALK,WALK_COURT.a1,0)), "private gate open");
    for (const { side, bays } of ELENA_SIDES) for (const a of bays) {
      expect(world.walkable(...toWorld(WALK,a,side*(WALK_HW+0.35))), "Elena threshold blocked");
      expect(!world.walkable(...toWorld(WALK,a,side*(WALK_HW+BAY_DEPTH))), "Elena door open");
    }
    for (const { side, along, depth } of silviaTunnel.entrances) {
      const s = (along[0]+along[1])/2;
      expect(world.walkable(...silviaWorld(side*(silviaPlan.half-WALK_RADIUS-0.01),s)), "Silvia approach blocked");
      expect(!world.walkable(...silviaWorld(side*(silviaPlan.half+depth),s)), "Silvia door open");
    }
    // A seeded exterior awning used to project into tun-005.
    for (const [mesh] of meshes) {
      if (mesh.name !== "awnings") continue;
      const { position } = mesh.geometry.attributes;
      const ids = mesh.geometry.index;
      for (let i=0; i<(ids ?? position).count; i++) {
        const p = new Vector3().fromBufferAttribute(position, ids ? ids.getX(i) : i).applyMatrix4(mesh.matrixWorld);
        for (const { ring, id } of passages)
          expect(!pointInPoly(p.x,p.z,ring), id+" awning overlaps corridor");
      }
    }
    expect(world.group.getObjectsByProperty("name",silviaTunnel.id).length===1, "missing or duplicate Silvia");
    // Enter the T junction across the short third mouth as well as
    // walking the long axis. The two axial tests alone miss a sealed turn.
    const { alley, NORTH } = await import("/src/pilot/areas/NP3/plan.ts");
    let last;
    for (let i=0; i<=54; i++) {
      const p = toWorld(alley, NORTH+0.5-i*0.05, 1.35);
      expect(insideBoundary(...p) && world.walkable(...p), "tun-005 alley branch blocked");
      if (last) {
        expect(world.canStep(...last,...p) && world.canStep(...p,...last), "tun-005 alley step");
        expect(Math.abs(world.groundY(...last)-world.groundY(...p))<0.025, "tun-005 folded alley approach");
      }
      last = p;
    }
    // The lane from the north-west enters tun-005 through its other side.
    const lane = [[-191.8,-5.6],[-188.6,-1.2]];
    updateGround(world,...lane[0]);
    const crossing = world.group.getObjectByName("tun-005");
    const pavement = ["lane","margin"].flatMap(k => crossing.getObjectsByProperty("name","tun-005-"+k));
    for (let i=0; i<=54; i++) {
      const [x,z] = lane[0].map((v,k) => v+(lane[1][k]-v)*i/54);
      for (const c of [-0.3,0,0.3]) {
        const u = x-0.81*c, v = z+0.59*c;
        const ray = new Raycaster(new Vector3(u,world.terrainY(u,v)+1,v),down);
        const surface = ray.intersectObjects(pavement,false)[0], backing = ray.intersectObject(patch)[0];
        expect(surface && Math.abs(surface.distance-1)<0.05 && backing && surface.distance<backing.distance,
          "tun-005 missing lane paving at "+[u,v]);
      }
    }
    // The NP3 descent used to turn a 36 mm crossfall into a 267 mm
    // drop across the adjacent patterned tiles. Check the visible row too.
    const rise = world.terrainY(-189.1880,0.8614)-world.terrainY(-189.7108,0.0089);
    expect(Math.abs(rise-0.036)<0.015,"tun-004 crossfall changed "+rise);
    const through = world.group.getObjectByName("tun-004-tiles");
    let prevTile;
    for (let i=0;i<=20;i++) {
      const x = -189.7108+0.5228*i/20, z = 0.0089+0.8525*i/20;
      const tile = new Raycaster(new Vector3(x,2,z),down).intersectObject(through)[0];
      expect(tile && (!prevTile || Math.abs(tile.point.y-prevTile.point.y)<0.006),"tun-004 ridge at "+[x,z]);
      prevTile = tile;
    }
    const {ring} = passages.find(p => p.id==="tun-005");
    const mid = (a,b) => a.map((v,k) => (v+b[k])/2);
    const next = passages.find(p => p.id==="tun-006").ring;
    const mouth = mid(ring[6],ring[7]), far = mid(next[0],next[1]);
    const east = frameFrom(mouth,far.map((v,k) => v-mouth[k]));
    function checkFinish([x,z], walk) {
      const ray = new Raycaster(new Vector3(x,world.terrainY(x,z)+1,z),down);
      const floor = ray.intersectObjects(pavement,false)[0], backing = ray.intersectObject(patch)[0];
      expect(floor && Math.abs(floor.distance-1)<0.05 && backing && floor.distance<backing.distance,
        "tun-005 exposed approach at "+[x,z]);
      if (walk) expect(world.walkable(x,z),"tun-005 blocked approach at "+[x,z]);
    }
    for (const p of [[-193.9885,-12.3241],[-193.7754,-12.4548]]) checkFinish(p,true);
    // Test both margins even inside the player's wall clearance.
    // Centre the 48 m backing on the gap between the portals.
    const gap = Math.hypot(far[0]-mouth[0],far[1]-mouth[1]);
    updateGround(world,...toWorld(east,gap/2,0));
    for (let s=0.05;s<gap-0.05;s+=0.1) {
      for (const c of [-1,-0.4,0,0.4,1]) checkFinish(toWorld(east,s,c),Math.abs(c)<1);
    }

    const start = mid(ring[3],ring[4]), pool = mid(ring[0],ring[1]);
    const axis = frameFrom(start,pool.map((v,k) => v-start[k]));
    let minClearance = Infinity;
    for (let i=-13;i<=13;i++) {
      const [x,z] = toWorld(axis,0.84,i*0.036);
      const ray = new Raycaster(new Vector3(x,2,z),down);
      const floor = ray.intersectObjects(pavement,false)[0];
      const iron = ray.intersectObject(crossing.getObjectByName("tun-005-iron"))[0];
      const bar = ray.intersectObject(crossing.getObjectByName("tun-005-bands"))[0];
      const clearance = floor?.distance-iron?.distance;
      minClearance = Math.min(minClearance,clearance);
      expect(clearance>0.002 && clearance<0.012 && bar?.distance<iron?.distance,"tun-005 drain clipping at "+i);
    }
    console.log("tun-004 rise (mm)",Math.round(rise*1000),"tun-005 minimum drain clearance (mm)",(minClearance*1000).toFixed(1));
    const cross = (a,b) => {
      const n = Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/0.05);
      let prev;
      for (let i=0; i<=n; i++) {
        const p = [a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n];
        if (!insideBoundary(...p) || !world.walkable(...p) || prev && !world.canStep(...prev,...p)) return p;
        prev = p;
      }
    };
    for (const [a,b] of [lane,[...lane].reverse()]) {
      const stop = cross(a,b);
      expect(!stop, "tun-005 north-west lane blocked at "+stop);
      const eye = new Vector3(a[0],world.groundY(...a)+1.4,a[1]);
      const dir = new Vector3(b[0]-a[0],0,b[1]-a[1]);
      const hit = hits(eye,dir.clone().normalize(),dir.length(),meshes)[0];
      expect(!hit, "tun-005 north-west lane obstruction "+hit?.object.name);
    }
    // No return may close ground that is open without the inherited
    // solids. This finds side mouths on any edge of every outline.
    const { blocked } = world.base;
    for (const { id, ring } of passages) ring.forEach((a,i) => {
      const b = ring[(i+1)%ring.length], n = Math.hypot(b[0]-a[0],b[1]-a[1]);
      const at = side => [(a[0]+b[0])/2+side*(b[1]-a[1])/n, (a[1]+b[1])/2-side*(b[0]-a[0])/n];
      for (const side of [-0.9,0.9]) {
        world.base.blocked = () => false;
        const open = !cross(at(side),at(-side));
        world.base.blocked = blocked;
        if (open) expect(!cross(at(side),at(-side)), id+" side opening closed at edge "+i);
      }
    });
    expect(passages.length === 7, "missing registry passage");
    for (const { id, host, frame, plan, edges, ring } of passages) {
      expect(records.find(r => r.id==="path-tunnel:"+id)?.hostIds[0] === host, id+" host mismatch");
      expect(world.group.getObjectsByProperty("name",id+"-upper").length===1, id+" duplicate or missing shell");
      const shell = world.group.getObjectByName(id);
      for (const suffix of ["-upper","-return"]) {
        const parts = shell.getObjectsByProperty("name",id+suffix);
        expect(parts.length && parts.every(m => m.castShadow),id+suffix+" missing shadow");
      }
      if (id !== "tun-002") {
        checkPassageDetails(shell,frame,plan);
        for (const label of ["-lamp","-glass","-sill"])
          expect(shell.getObjectByName(id+label),id+" missing "+label);
      }
      route(id,plan.length,(s,c) => toWorld(frame,s,c));
      if (id === "tun-007" || id === "tun-008") {
        updateGround(world,...toWorld(frame,plan.length/2,0));
        const tiles = shell.getObjectByName(id+"-tiles");
        for (let s=0.1; s<plan.length; s+=0.15) for (const c of [-1.25,0,1.25]) {
          const [x,z] = toWorld(frame,s,c);
          // The mouth can be oblique to the centreline. Only the part
          // inside its actual outline is covered by the tunnel mesh.
          if (!pointInPoly(x,z,ring)) continue;
          const ray = new Raycaster(new Vector3(x,2,z),down);
          const tile = ray.intersectObject(tiles)[0], backing = ray.intersectObject(patch)[0];
          expect(patch.visible && tile && backing && tile.distance < backing.distance, id+" terrain above tiles");
        }
      }
      if (id === "tun-007") {
        // Both directions to the middle of the new Isabel cross lane.
        for (let s=plan.length-5; s<plan.length+1; s+=0.05) {
          const a = toWorld(frame,s,0), b = toWorld(frame,s+0.05,0);
          expect(world.walkable(...a) && world.canStep(...a,...b) && world.canStep(...b,...a),
            "Isabel approach blocked");
          expect(Math.abs(world.groundY(...a)-world.groundY(...b))<0.025, "Isabel false riser");
        }
      }
      for (const [a,b] of edges) {
        const p = [(a[0]+b[0])/2,(a[1]+b[1])/2];
        expect(!world.walkable(...p),id+" side wall leak "+p);
      }
    }
  }
  return [...errors];
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE });
  const failures = [];
  try {
    for (const region of ["elena","coast"]) {
      const page = await browser.newPage();
      page.on("console",m => { if (m.text().startsWith("tun-004 rise")) console.log(m.text()); });
      await page.route("**/tunnel-test", r => r.fulfill({ contentType: "text/html", body: "<body></body>" }));
      await page.goto((process.argv[2] || process.env.PILOT_BASE || "http://localhost:5173") + "/tunnel-test");
      const records = network.records.filter(r => r.kind === "path-tunnel");
      failures.push(...await page.evaluate(check, { region, records }));
      await page.close();
    }
    assert.deepEqual(failures, []);
    console.log("Tunnel floors, headroom, overlaps, collision, approaches, shutter visibility and arch supports passed.");
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
