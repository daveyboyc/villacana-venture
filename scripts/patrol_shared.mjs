// Read-only checks against the movement and ray probes of the built Roam model.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";
import { preview } from "vite";
import { patrolManifest, writeReview } from "./patrol_report.mjs";
import { extendedGuides } from "./patrol_routes.mjs";

// Independent points on published paving. Compare Roam's contact query
// with a real downward mesh hit, including the six-metre surveyed ramp.
export function daliStations({approach:a,footpathKerb:k}) {
  const offset = ([x,z],[u,v],t)=>[x+u*t,z+v*t];
  const ramp = k.patriciaRamp;
  return [
    ...[.6,3,a.level,5.8,a.slope,10].map(t=>({
      feature:a.id,station:t,at:offset(a.arch,a.outward,t),
      limit:t===a.level?"top":t===a.slope?"foot":undefined,
    })),
    ...[[10,3],[20,3],[25,3],[20,1],[25,1],[(ramp.sFrom+ramp.sTo)/2,(ramp.cFrom+ramp.cTo)/2]]
      .map(([s,c])=>({feature:k.id,station:s,across:c,at:offset(offset(k.origin,k.along,s),k.toward,c)})),
  ];
}

export function sharedInputs() {
  const read = file => JSON.parse(readFileSync(file,"utf8"));
  const starts = read("src/roam-starts.json");
  const guides = read("public/path-network.json").records
    .filter(r => ["path-route:elena-north","path-route:elena-south"].includes(r.id));
  const walls = read("data/lane_walls.json").walls.filter(w => ["elena","cervantes","dali"].includes(w.area));
  if (!["H1","H11","H14"].every(cam => starts.some(s => s.cam === cam)) ||
      guides.length !== 2 || !walls.length) throw Error("Missing Calle Elena patrol references");
  // Same open passage and private thresholds as the Elena source checks.
  const gate = read("data/elena_gated_entry.json");
  const {gardenPath,gateway} = read("data/elena_north.json");
  const between = ([x,z],[u,v],t) => [x+(u-x)*t,z+(v-z)*t];
  // Derive the gate crossing as in check_elena_north.py. The short trial
  // still runs even if a different stretch of the full guide is obstructed.
  const [a,b] = guides.find(r=>r.id==="path-route:elena-north").axis;
  const [[x,z],[u,v]] = gateway.points;
  const dx = b[0]-a[0], dz = b[1]-a[1];
  const t = ((x-a[0])*(v-z)-(z-a[1])*(u-x))/(dx*(v-z)-dz*(u-x));
  if (!(t>0 && t<1)) throw Error("North gate does not cross the lane");
  const span = 1.5/Math.hypot(dx,dz);
  guides.push({id:gateway.id,axis:[between(a,b,t-span),between(a,b,t+span)]},
    {id:gate.passageId,axis:gate.walkwayProbe},
    {id:gardenPath.id,axis:[gardenPath.from_,between(gardenPath.from_,gardenPath.to,.75)]});
  const controls = [
    {feature:gateway.id,at:between(a,b,t),expected:true},
    {feature:gate.id,at:between(gate.points[0],gate.points[1],.5),expected:false},
    {feature:"elena-north-garden-wall",at:gardenPath.to,expected:false},
  ];
  // Water remains out of bounds in Roam. Verify the test point is inside
  // each real ring before treating a blocked move there as a passing control.
  const {pools} = read("public/map/skeleton.json");
  for (const id of ["north","middle","south","main","toddler"]) {
    const ring = pools.find(pool=>pool.id===id)?.ring;
    if (!ring?.length) throw Error("Missing pool "+id);
    const [x,z] = ring.reduce(([u,v],[a,b])=>[u+a/ring.length,v+b/ring.length],[0,0]);
    let inside = false;
    for (let i=0,j=ring.length-1;i<ring.length;j=i++) {
      const [a,b] = ring[i], [c,d] = ring[j];
      if ((b>z)!==(d>z) && x < a+(z-b)*(c-a)/(d-b)) inside = !inside;
    }
    if (!inside) throw Error("Review water control for "+id);
    controls.push({feature:id+"-pool-water",at:[x,z],expected:false,kind:"water"});
  }
  for (const guide of guides) {
    guide.area = "elena";
    guide.source = guide.id.startsWith("path-route:") ? "public/path-network.json" :
      guide.id===gate.passageId ? "data/elena_gated_entry.json" : "data/elena_north.json";
  }
  guides.push(...extendedGuides());
  for (const area of ["cervantes","dali","north-pool","middle-pool","south-pool","main-pool"]) {
    if (!guides.some(g=>g.area===area)) throw Error("Missing patrol guides for "+area);
  }
  if (new Set(guides.map(g=>g.id)).size!==guides.length) throw Error("Duplicate patrol guide");
  return {starts,guides,walls,controls,stations:daliStations(read("data/door_sills.json"))};
}

// Self-contained so Playwright can run all probes in one page.evaluate call.
// step() uses the exact Roam controller without moving the visitor's camera.
export function patrolShared({starts,guides,walls,controls=[],stations=[]}, api = window.roamQA) {

  const round = n => Math.round(n*1000)/1000;
  const pos = ({x,z}) => ({x:round(x),z:round(z)});
  const dist = (a,b) => Math.hypot(b.x-a.x,b.z-a.z);
  const ground = p => {
    const y = api.groundY(p.x,p.z);
    if (!Number.isFinite(y)) throw Error("Non-finite floor at "+JSON.stringify(p));
    return round(y);
  };
  const open = p => api.walkable(p.x,p.z);
  const findings = [];
  const spawnChecks = starts.map(({cam,x,z}) => {
    const walkable = api.walkable(x,z);
    if (!walkable) findings.push({kind:"blocked-start",cam,x,z});
    return {cam,x,z,walkable,y:ground({x,z})};
  });

  const thresholds = controls.map(({feature,at:[x,z],expected,kind}) => {
    const walkable = api.walkable(x,z);
    if (walkable!==expected) findings.push({kind:expected?"blocked-gate":kind==="water"?"water-access":"open-private-threshold",feature,...pos({x,z})});
    return {feature,x,z,expected,walkable};
  });

  const contacts = stations.map(({at:[x,z],...station})=>{
    const y = api.groundY(x,z), hit = api.pavingHit(x,z,station.feature);
    if (!Number.isFinite(y) || !Number.isFinite(hit?.y)) {
      throw Error("Missing contact sample at "+station.feature+" "+station.station);
    }
    const delta = y-hit.y;
    const reading = {...station,x,z,y:round(y),surface:hit.name,meshY:round(hit.y),delta:round(delta)};
    if (Math.abs(delta)>.01) findings.push({kind:"floor-mismatch",...reading});
    return reading;
  });
  let rise = null;
  if (contacts.length) {
    const top = contacts.find(p=>p.limit==="top"), foot = contacts.find(p=>p.limit==="foot");
    if (!top || !foot) throw Error("Missing ramp endpoints");
    rise = Math.round((api.groundY(top.x,top.z)-api.groundY(foot.x,foot.z))*1e5)/1e5;
    if (rise<.05 || rise>.12) findings.push({kind:"slope-outside-survey",...top,rise});
  }

  const stride = .12;
  let steps = 0;
  function step(p,dx,dz) {
    const next = api.step(p.x,p.z,dx,dz);
    steps++;
    if (!Number.isFinite(next.x) || !Number.isFinite(next.z)) throw Error("Invalid Roam step");
    return next;
  }
  const compass = Array.from({length:8},(_,i) => ({
    yaw:i*45,dx:stride*Math.sin(i*Math.PI/4),dz:-stride*Math.cos(i*Math.PI/4),
  }));
  const cell = p => Math.round(p.x)+","+Math.round(p.z);
  const visited = new Set();
  const routes = [];
  for (const start of starts) {
    const route = {cam:start.cam,path:[pos(start)],headings:[],distance:0};
    routes.push(route);
    if (!open(start)) continue;
    let p = start, yaw = 0;
    for (let turn=0; turn<20; turn++) {
      visited.add(cell(p));
      // Test all eight escapes from the same point. Prefer unexplored cells
      // with a shallow turn, then follow the chosen heading for up to 72 cm.
      let best;
      for (const dir of compass) {
        const q = step(p,dir.dx,dir.dz);
        if (dist(p,q)<.04) continue;
        // A raw heading can point beyond a wall. Probe the full six strides
        // so sliding a few centimetres along that wall never beats a clear exit.
        const future = step(p,dir.dx*6,dir.dz*6);
        const reach = dist(p,future)/(stride*6);
        const score = 3*reach + .4*Math.cos((dir.yaw-yaw)*Math.PI/180)
          - Number(visited.has(cell(future)));
        if (!best || score>best.score) best = {dir,q,score};
      }
      if (!best) {
        findings.push({kind:"stuck",cam:start.cam,turn,...pos(p)});
        break;
      }
      const {dir,q} = best;
      yaw = dir.yaw;
      route.headings.push(yaw);
      const from = p;
      for (let i=0;i<6;i++) {
        const next = i===0 ? q : step(p,dir.dx,dir.dz);
        const d = dist(p,next);
        if (d<.001) break;
        route.distance += d;
        p = next;
        route.path.push(pos(p));
        visited.add(cell(p));
      }
      if (dist(from,p)<.12) {
        findings.push({kind:"restricted-escape",cam:start.cam,turn,...pos(p)});
        break;
      }
      if (!open(p)) {
        findings.push({kind:"invalid-landing",cam:start.cam,turn,...pos(p)});
        break;
      }
    }
    route.distance = round(route.distance);
  }

  // These are clearance guides, not surveyed paths. Track each continuously,
  // both ways, with no reset at intermediate vertices. A miss is not a trap.
  const traversals = [];
  for (const guide of guides) for (const reverse of [false,true]) {
    if (guide.axis.length<2 || guide.axis.some(p=>p.length!==2 || !p.every(Number.isFinite))) {
      throw Error("Invalid patrol axis "+guide.id);
    }
    const points = guide.axis.map(([x,z]) => ({x,z}));
    if (reverse) points.reverse();
    let p = points[0];
    // Record the standing surface along the actual trace, including ramps
    // and stair landings. A stalled loop must not pass by ending at its start.
    let previousY = ground(p);
    const run = {guide:guide.id,area:guide.area,source:guide.source,reverse,
      path:[{...pos(p),y:previousY}],distance:0,complete:false,vertices:0,maxStep:0};
    traversals.push(run);
    if (open(p)) run.vertices++;
    if (run.vertices) for (const target of points.slice(1)) {
      const count = Math.ceil(dist(p,target)/stride);
      for (let i=0;i<count+3;i++) {
        const d = dist(p,target);
        if (d<.01) break;
        const scale = Math.min(1,stride/d);
        const next = step(p,(target.x-p.x)*scale,(target.z-p.z)*scale);
        if (dist(next,target)>=d-.001) break;
        run.distance += dist(p,next);
        const y = ground(next);
        run.maxStep = Math.max(run.maxStep,round(Math.abs(y-previousY)));
        previousY = y;
        run.path.push({...pos(next),y});
        p = next;
        if (!open(p)) {
          findings.push({kind:"invalid-landing",guide:guide.id,reverse,...pos(p)});
          break;
        }
      }
      if (dist(p,target)>.01 || !open(p)) break;
      run.vertices++;
    }
    run.distance = round(run.distance);
    run.complete = run.vertices===points.length && run.distance>0;
    if (!run.complete) findings.push({kind:"guide-obstruction",guide:guide.id,area:guide.area,
      reverse,target:points[run.vertices],...pos(p)});
  }

  // Skip tips and door jambs. Consecutive misses distinguish a span from an
  // isolated ray grazing a seam. Collision and visible masonry are independent.
  let wallSamples = 0, faceRays = 0, skippedDoors = 0;
  const wallCoverage = [];
  for (const wall of walls) for (let i=1;i<wall.points.length;i++) {
    const [ax,az] = wall.points[i-1], [bx,bz] = wall.points[i];
    const length = Math.hypot(bx-ax,bz-az), nx = (bz-az)/length, nz = (ax-bx)/length;
    const top = wall.height+(wall.raise??0);
    const heights = [.15,Math.min(1.5,top*.6),top-.1];
    const section = {feature:wall.id,area:wall.area,segment:i-1,samples:0,heights,skipped:0};
    wallCoverage.push(section);
    const probes = heights.flatMap(height=>[-1,1].map(side=>({height,side})));
    // Track consecutive misses per side AND height. Alternating isolated
    // misses are not a continuous gap. Never merge over doors or corners.
    const checks = [...probes.map(probe=>({...probe,kind:"wall-gap",gap:[]})),
      {kind:"wall-passable",gap:[]}];
    function flush({kind,gap,height,side}) {
      if (gap.length>=2) findings.push({kind,feature:wall.id,area:wall.area,segment:i-1,span:gap.length*.25,
        ...pos(gap[Math.floor(gap.length/2)]),height,side,evidence:wall.evidence});
      gap.length = 0;
    }
    for (let d=.2;d<length-.2;d+=.25) {
      const p = {x:ax-nz*d,z:az+nx*d};
      if (wall.doors.some(({at,width}) => Math.hypot(at[0]-p.x,at[1]-p.z)<width/2+.25)) {
        skippedDoors++;
        section.skipped++;
        checks.forEach(flush);
        continue;
      }
      wallSamples++;
      section.samples++;
      faceRays+=probes.length;
      for (const check of checks) {
        const ok = check.kind==="wall-passable" ? !open(p) :
          api.wallHit(p.x,p.z,nx,nz,check.height,wall.id,check.side);
        if (!ok) check.gap.push(p);
        else flush(check);
      }
    }
    checks.forEach(flush);
  }

  const support = api.supportChecks?.();
  if (support) findings.push(...support.findings);

  const candidates = [...routes,...traversals].flatMap(r=>r.path);
  for (const f of findings) {
    f.inspect = "./?view=overview&inspect="+[f.x,f.z,18,65].join(",");
    const cam = f.cam ?? (starts.length ? starts.reduce((a,b) => dist(a,f)<dist(b,f)?a:b).cam : "H1");
    f.compare = "./roam.html?cam="+cam+"&mode=model";
    // Use a reachable approach with room to see the feature, never the wall itself.
    if (f.kind==="blocked-start") continue;
    const trace = traversals.find(t=>t.guide===f.guide && t.reverse===f.reverse);
    // A nearby point on the opposite flight can be behind a railing. Replay
    // from the observed side of a failed guide, even on a short approach.
    const view = trace ? ([...trace.path].reverse().find(p=>dist(p,f)>=1 && open(p)) ??
        trace.path.find(p=>dist(p,f)>.05 && open(p))) :
      candidates.filter(p=>dist(p,f)>=1 && dist(p,f)<8).sort((a,b)=>dist(a,f)-dist(b,f)).find(open);
    if (!view) continue;
    const yaw = round(Math.atan2(f.x-view.x,view.z-f.z)*180/Math.PI);
    f.compare += "&pose="+[view.x,view.z,yaw,-18].join(",");
  }
  return {spawnChecks,thresholds,contacts,rise,routes,traversals,steps,stride,cells:visited.size,wallSamples,faceRays,wallCoverage,skippedDoors,
    props:support?.checked??null,supports:support?.readings,omittedSupports:support?.omitted,findings};
}

async function run() {
  const input = sharedInputs();
  const prior = process.argv.find(arg=>arg.startsWith("--baseline="))?.slice(11);
  const baseline = prior ? JSON.parse(readFileSync(prior,"utf8")) : undefined;
  const server = await preview({preview:{host:"127.0.0.1",port:0,strictPort:false},logLevel:"error"});
  let browser;
  try {
    browser = await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
      args:["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]});
    const page = await browser.newPage({viewport:{width:640,height:400},deviceScaleFactor:.6});
    const manifest = patrolManifest(input,browser.version());
    const errors = [];
    page.on("pageerror",e=>errors.push(e.message));
    const source = "roam.html?cam=H1&qa=1";
    await page.goto("http://127.0.0.1:"+server.httpServer.address().port+"/"+source,
      {waitUntil:"domcontentloaded",timeout:300000});
    await page.waitForFunction(()=>!!window.roamQA,null,{timeout:300000})
      .catch(e=>{throw new Error(errors.join("\n")||e.message)});
    const report = await page.evaluate(patrolShared,input);
    if (!report.wallSamples || !report.props) throw Error("Incomplete wall or support coverage");
    const build = manifest.entry[0].src;
    const record = {source,build,manifest,errors,...report};
    const out = "layout-checks.local/shared";
    mkdirSync(out,{recursive:true});
    writeFileSync(out+"/report.json",JSON.stringify(record,null,2)+"\n");
    console.log(report.spawnChecks.filter(s=>s.walkable).length+"/"+report.spawnChecks.length,
      "walkable starts,",report.cells,"free-roam cells,",
      report.traversals.filter(t=>t.complete).length+"/"+report.traversals.length,"guide runs completed,",
      report.wallSamples,"wall stations,",report.faceRays,"rays,",report.props??"unscanned","props,",report.findings.length,"observations");
    if (report.omittedSupports?.length) console.log("Unmatched supports",report.omittedSupports);
    console.log(report.contacts.length,"Dalí contacts, ramp rise",report.rise,"m");
    for (const f of report.findings) console.log(f.kind,f.cam??f.guide??f.feature,f.x,f.z,f.compare);
    for (const area of new Set(report.traversals.map(t=>t.area))) {
      const runs = report.traversals.filter(t=>t.area===area);
      console.log(area,runs.filter(t=>t.complete).length+"/"+runs.length,
        runs.reduce((sum,t)=>sum+t.distance,0).toFixed(1)+" m including reverse passes");
    }
    console.log("Guide obstructions require review. Provisional paths do not establish public access.");
    console.log(out+"/report.json");
    if (errors.length) throw Error(errors.join("\n"));
    writeReview(record,out+"/index.html",baseline);
    console.log(out+"/index.html");
    if (process.argv.includes("--strict") && report.findings.length) process.exitCode = 1;
  } finally {
    await browser?.close();
    server.httpServer.closeAllConnections?.();
    await server.close();
  }
}

if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) await run();
