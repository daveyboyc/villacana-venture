// Loaded by Playwright in a private tab. No changes to the live player or map.
const round = n => Math.round(n * 1000) / 1000;
const distance = (a,b) => Math.hypot(a.x-b.x, a.z-b.z);
const position = p => ({x:round(p.x), z:round(p.z)});

export function explore(api, starts, turns = 56) {
  const { world, player } = api;
  const bot = new player.constructor(world);
  const routes = [], findings = [];
  const visited = new Map();
  const cell = (x,z) => Math.round(x) + "," + Math.round(z);
  const input = { move:{x:0,y:1}, lookDX:0, lookDY:0, run:false, crouch:false };
  for (const start of starts) {
    // Resets separate trials. All motion within a trial uses the pilot's own physics.
    bot.teleport(start.x,start.z,0,0);
    const route = { cam:start.cam, path:[position(bot)], distance:0, headings:[] };
    routes.push(route);
    if (!world.walkable(bot.x,bot.z)) {
      findings.push({kind:"blocked-start",cam:start.cam,...position(bot)});
      continue;
    }
    let stalled = 0;
    for (let step=0; step<turns; step++) {
      const from = {x:bot.x,z:bot.z};
      const key = cell(bot.x,bot.z);
      visited.set(key,(visited.get(key) ?? 0)+1);
      let heading = 0, best = -Infinity;
      // Prefer unvisited ground and shallow turns. When blocked, sweep all
      // compass directions before reporting a trap, including the way back.
      for (let i=0; i<8; i++) {
        const angle = i*Math.PI/4;
        const dx = Math.sin(angle), dz = -Math.cos(angle);
        const open = d => world.walkable(bot.x+d*dx,bot.z+d*dz);
        const visits = visited.get(cell(bot.x+dx,bot.z+dz)) ?? 0;
        const score = 12*Number(open(.18)) + 4*Number(open(.9)) + Math.cos(angle-bot.yaw) - Math.min(8,visits*2);
        if (score > best) { best=score; heading=i; }
      }
      if (stalled) heading = stalled-1;
      route.headings.push(heading*45);
      input.lookDX = heading*Math.PI/4 - bot.yaw;
      for (let frame=0; frame<34; frame++) {
        bot.update(1/60,input,0);
        input.lookDX = 0;
      }
      const progress = distance(bot,from);
      route.distance += progress;
      route.path.push(position(bot));
      stalled = progress < .08 ? stalled+1 : 0;
      if (stalled === 9) {
        findings.push({kind:"stuck",cam:start.cam,...position(bot),step});
        break;
      }
    }
    route.distance = round(route.distance);
  }
  return {routes, cells:visited.size, findings};
}

// The reference walls are closed runs. Skip door spans, segment tips and isolated
// misses. Cast from both sides because Three can cull the rear of a surface.
export function wallsCheck(T, meshes, walls, groundY) {
  const ray = new T.Raycaster();
  ray.far = 1.2;
  const findings = [];
  let samples = 0;
  for (const wall of walls) {
    for (let i=1; i<wall.points.length; i++) {
      const [x0,z0] = wall.points[i-1], [x1,z1] = wall.points[i];
      const length = Math.hypot(x1-x0,z1-z0);
      const nx = (z1-z0)/length, nz = -(x1-x0)/length;
      let gap = [];
      function flush() {
        if (gap.length >= 2) {
          // Pilot scene/south.ts leaves a 142 mm plinth for the first 765 mm
          // at the lamp. Keep it on record only when the low return is present.
          const known = wall.id === "elena-south-mouth-patio-wall" && i === 1 &&
            gap[0].d === .2 && gap.at(-1).d <= .765 && gap.every(p => p.low);
          findings.push({kind:known ? "known-low-wall" : "wall-gap", feature:wall.id,segment:i-1,
            ...position(gap[Math.floor(gap.length/2)]),span:round(.25*gap.length),evidence:wall.evidence});
        }
        gap = [];
      }
      for (let d=.2; d<length-.2; d+=.25) {
        const x=x0-nz*d, z=z0+nx*d;
        if (wall.doors.some(door => Math.hypot(x-door.at[0],z-door.at[1]) < door.width/2+.25)) {
          flush(); continue;
        }
        samples++;
        const hit = height => [1,-1].some(side => {
          ray.ray.origin.set(x+side*.6*nx,groundY(x,z)+height,z+side*.6*nz);
          ray.ray.direction.set(-side*nx,0,-side*nz);
          return ray.intersectObjects(meshes,false).length > 0;
        });
        if (!hit(Math.min(.8,wall.height*.55))) gap.push({x,z,d,low:hit(.09)});
        else flush();
      }
      flush();
    }
  }
  return {samples,findings};
}

export function supportCheck(T, props, surfaces) {
  const findings = [];
  const ray = new T.Raycaster(new T.Vector3(),new T.Vector3(0,-1,0),0,3);
  let checked = 0;
  for (const mesh of props.children) {
    // Direct solid props only. Exclude plaques, thin saucers and batched beds.
    if (!mesh.isMesh || mesh.geometry.type === "PlaneGeometry" || mesh.name === "elena-hedge-bed") continue;
    const box = new T.Box3().setFromObject(mesh,true);
    const size = box.getSize(new T.Vector3());
    if (size.y < .2 || Math.max(size.x,size.z)>2) continue;
    checked++;
    const {x,z} = box.getCenter(new T.Vector3());
    let clearance = Infinity;
    for (const [u,v] of [[0,0],[.3,.3],[.3,-.3],[-.3,.3],[-.3,-.3]]) {
      ray.ray.origin.set(x+size.x*u,box.min.y+.02,z+size.z*v);
      const hit = ray.intersectObjects(surfaces,false)[0];
      if (hit) clearance = Math.min(clearance,hit.distance-.02);
    }
    if (clearance>.08) findings.push({kind:"floating-prop",feature:mesh.name || "props/"+props.children.indexOf(mesh),
      ...position({x,z}),baseY:round(box.min.y),clearance:Number.isFinite(clearance)?round(clearance):null});
  }
  return {checked,findings};
}

function geometryChecks(T,api,walls) {
  const {world} = api;
  world.group.updateWorldMatrix(true,true);
  const props = world.group.getObjectByName("props");
  const ground = world.group.getObjectByName("ground");
  const masonry = [], floors = [];
  world.group.traverseVisible(m => {
    if (!m.isMesh || m.isInstancedMesh) return;
    if (/^(W1-)?(stucco|painted|elena-whitewash)$/.test(m.name)) masonry.push(m);
    if (m.name === "ground" || m.name === "cervantes-upper-lane" ||
        m.material === ground?.material) floors.push(m);
  });
  if (!props || !ground || !masonry.length || !floors.length) throw Error("Missing pilot geometry. Check the scene adapter.");
  const gaps = wallsCheck(T,masonry,walls,world.groundY);
  const floating = supportCheck(T,props,floors);
  if (!gaps.samples || !floating.checked) throw Error("No wall or prop coverage");
  return {wallSamples:gaps.samples,props:floating.checked,findings:[...gaps.findings,...floating.findings]};
}

export function patrol(T,api,starts,walls) {
  const movement = explore(api,starts);
  // Only Elena has surveyed wall runs and a supported prop/floor adapter.
  const geometry = walls ? geometryChecks(T,api,walls) : {wallSamples:null,props:null,findings:[]};
  const findings = [...movement.findings,...geometry.findings];
  for (const f of findings) {
    f.inspect = "./?view=overview&inspect=" + [f.x,f.z,18,65].join(",");
    const nearest = movement.routes.flatMap(r => r.path.map((p,step) => ({cam:r.cam,step,d:distance(f,p)})))
      .sort((a,b) => a.d-b.d)[0];
    f.nearest = {...nearest,d:round(nearest.d)};
    const view = movement.routes.find(r => r.cam === nearest.cam).path[nearest.step];
    const yaw = round(Math.atan2(f.x-view.x,view.z-f.z)*180/Math.PI);
    f.camera = {...view,yaw,pitch:-18};
    f.compare = "./roam.html?cam=" + nearest.cam + "&mode=model";
    if (api.world.walkable(view.x,view.z)) f.compare += "&pose=" + [view.x,view.z,yaw,-18].join(",");
  }
  return {...movement,...geometry,findings};
}
