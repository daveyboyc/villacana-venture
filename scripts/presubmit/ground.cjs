// CPU geometry probe, using the same world + extension as check_boundary_ground.
const fs = require("node:fs");
const read = path => JSON.parse(fs.readFileSync(path,"utf8"));
const save = (path,value) => fs.writeFileSync(path, JSON.stringify(value)+"\n");

async function measure({ surfaces, points, routes, joins, patches, sight }) {
  const T = await import("/node_modules/three/build/three.module.js");
  const { measureWorld } = await import("/scripts/boundary_world.ts");
  const { Player } = await import("/src/pilot/camera/player.ts");
  const { groundPatch } = await import("/src/pilot/groundPatch.ts");
  const { world } = await measureWorld("elena");
  const { base, group } = world;
  const names = new Set(["ground","north-lanes-ground","base-walk-ground",...surfaces]);
  const ray = new T.Raycaster();
  const input = {move:new T.Vector2(),lookDX:0,lookDY:0,crouch:false,run:false};
  const grid = [];
  for (const [[a,b],[c,d]] of joins) {
    const n = Math.ceil(Math.hypot(a-c,b-d)/.025);
    if (n > 200) throw Error("Split and localise long joins");
    for (let i=0;i<n;i++) for (const shift of [0,.5]) {
      const t = (i+shift)/n;
      grid.push([a+t*(c-a),b+t*(d-b)]);
    }
    grid.push([c,d]);
  }
  // Half-cell offset holdouts above. Refine only nominated 50 mm squares.
  for (const [x,z] of patches) for (let i=-10;i<=10;i++) for (let j=-10;j<=10;j++)
    grid.push([x+i*.0025,z+j*.0025]);
  const stops = [...points,...routes.flat()];
  if (grid.length+stops.length > 6000) throw Error("Split the fixture");
  const round = n => Number(n.toFixed(7));
  function sample(remount) {
    group.updateMatrixWorld(true);
    const scene = new T.Scene(), update = groundPatch(scene);
    const candidates = [];
    group.traverse(m=>{
      if (m.isMesh && (names.has(m.name) || m.userData.referenceSurface ||
        (m.parent.name==="X3" && !m.castShadow))) candidates.push(m);
    });
    const visible = m => !m || (m.visible && visible(m.parent));
    const meshes = () => {
      const list = candidates.filter(visible);
      scene.traverseVisible(m=>{ if (m.isMesh) list.push(m); });
      return list;
    };
    function first(list) {
      return ray.intersectObjects(list,false).find(h=>{
        const mat = h.object.material;
        const material = Array.isArray(mat) ? mat[h.face.materialIndex] : mat;
        return material.visible && !(material.transparent && material.opacity===0);
      });
    }
    function support(x,z,y,list) {
      ray.ray.origin.set(x,y+.5,z);
      ray.ray.direction.set(0,-1,0);
      const hit = first(list);
      return hit ? {mesh:hit.object.name, face:hit.faceIndex, height:hit.point.y} : {mesh:null};
    }
    const samples = [], blocked = [], triggers = [], skirts = [];
    function at(kind,x,z,y,active,list,direction=null) {
      const hit = support(x,z,y,list);
      const open = world.walkable(x,z);
      const target = open ? world.groundY(x,z) : null;
      // Preserve exact sub-millimetre coordinates. Rounding is only for pairing.
      samples.push({kind,x:round(x),z:round(z),actual:[x,z],region:"elena",active,open,...hit,
        onBase:!!world.onBase(x,z),backingVisible:list.some(m=>m.name==="base-walk-ground"),
        direction,target,feet:direction?y:null,
        surfaceMinusTargetMm:open && hit.mesh!==null ? (hit.height-target)*1000 : null,
        targetMinusFeetMm:direction ? (target-y)*1000 : null,
        mm:open && hit.mesh!==null ? (hit.height-y)*1000 : null});
    }
    function select(x,z) {
      update(world,x,z);
      scene.updateMatrixWorld(true);
      return !!world.onBase(x,z);
    }
    for (const [index,route] of routes.entries()) {
      const p = new Player(world);
      if (!world.walkable(...route[0])) { blocked.push({index,start:route[0]}); continue; }
      p.teleport(...route[0],0,0);
      const tick = () => { p.update(1/30,input,0); select(p.x,p.z); };
      for (const [i,[x,z]] of [...route,...route.slice(0,-1).reverse()].entries()) {
        const distance = () => Math.hypot(p.x-x,p.z-z);
        for (let j=0;j<400 && (distance()>.0000005 || p.speed>.000001);j++) {
          p.yaw = Math.atan2(x-p.x,p.z-z);
          input.move.y = Math.min(1,distance()*1.5);
          tick();
        }
        input.move.y=0;
        for(let j=0;j<60;j++) tick();
        if (distance()>.000001) { blocked.push({index,i,x,z,actual:[p.x,p.z]}); break; }
        at("walk-"+index+"-"+i,p.x,p.z,p.y,select(p.x,p.z),meshes(),
          i===0?"start":i<route.length?"out":"return");
      }
    }
    // Trigger real backing transitions from nearby public positions. Static
    // rays in the opposite state describe visible margins, not a traversal.
    const [cx,cz]=routes[0][0];
    for (const active of [true,false]) {
      let trigger;
      for (let r=0;r<=16 && !trigger;r++) for(let i=-r;i<=r && !trigger;i++)
        for(const [x,z] of [[cx+i,cz+r],[cx+i,cz-r],[cx+r,cz+i],[cx-r,cz+i]]) {
          if (world.walkable(x,z) && !!world.onBase(x,z)===active) { trigger=[x,z]; break; }
        }
      if (!trigger || select(...trigger)!==active) throw Error("No backing trigger for "+active);
      triggers.push(trigger);
      const list = meshes();
      for (const [kind,coords] of [["stop",stops],["scan",remount?[]:grid]]) {
        for (const [x,z] of coords) {
          if (active && Math.max(Math.abs(x-Math.round(trigger[0])),Math.abs(z-Math.round(trigger[1])))>=24)
            throw Error("Outside backing patch");
          const y = world.walkable(x,z)?world.groundY(x,z):world.terrainY(x,z);
          at(kind,x,z,y,active,list);
        }
      }
      if (sight) {
        const [[x,z],[a,b],edge] = sight;
        const surfaces = [...new Set([...list,...group.getObjectsByProperty("name",edge).filter(visible)])];
        const y = world.terrainY(a,b);
        ray.ray.origin.set(x,world.groundY(x,z)+1.62,z);
        for(let i=-80;i<=80;i++) {
          ray.ray.direction.set(a,y+i*.01,b).sub(ray.ray.origin).normalize();
          const hit = first(surfaces);
          if (hit?.object.name===edge) skirts.push({active,point:hit.point.toArray()});
        }
      }
    }
    return {samples,blocked,triggers,skirts};
  }
  await base.mount();
  const result = sample(false);
  base.leave();
  await base.mount();
  const again = sample(true);
  const comparable = {...result,samples:result.samples.filter(s=>s.kind!=="scan")};
  result.stable = JSON.stringify(comparable)===JSON.stringify(again);
  base.leave();
  return result;
}

function compare(a,b) {
  const key = p => [p.kind,p.x,p.z,p.active].join("/");
  // Pair repeated coordinates in fixture order, consuming each baseline once.
  const before = new Map();
  for (const s of a.samples) {
    const id = key(s);
    if (!before.has(id)) before.set(id,[]);
    before.get(id).push(s);
  }
  for (const bucket of before.values()) bucket.reverse();
  const counts = {}, changes = [];
  for(const s of b.samples) {
    const old = before.get(key(s))?.pop();
    let change;
    if (!old) change="unmatched";
    else if (old.open!==s.open) change="access changed";
    else if (s.mesh===null) change=old.mesh===null?"existing hole":"lost support";
    else if (old.mesh===null) change="new support";
    else if (!s.open) change=s.height===old.height?"same margin":"margin changed";
    else {
      const delta = Math.abs(s.mm)-Math.abs(old.mm);
      change=delta>0?"worse":delta<0?"improved":"unchanged";
    }
    counts[change]=(counts[change]||0)+1;
    if (!["same margin","unchanged"].includes(change) || s.kind!=="scan")
      changes.push({...s,change,baseline:old ?? null});
  }
  for (const bucket of before.values()) while (bucket.length) {
    const baseline = bucket.pop();
    counts.unmatched = (counts.unmatched || 0) + 1;
    changes.push({change:"unmatched",baseline,candidate:null});
  }
  return {counts,changes};
}

async function main([mode,arg,out]) {
  if (mode==="compare") {
    const a=read(arg+"/main.json"), b=read(arg+"/head.json");
    const result=compare(a,b);
    save(arg+"/changes.json",result);
    console.log(result.counts);
    for (const [label,r] of [["main",a],["head",b]])
      console.log(label,{blocked:r.blocked,stable:r.stable,skirts:r.skirts.length,triggers:r.triggers});
    // Raw deltas only. No invented surface tolerance or photographic verdict.
    if (!a.stable || !b.stable || b.blocked.length || result.counts.worse ||
        result.counts["lost support"] || result.counts["access changed"] ||
        result.counts.unmatched || b.skirts.length>a.skirts.length)
      process.exitCode=1;
    return;
  }
  if (!mode || !arg || !out) throw Error("Supply URL, fixture and output, or compare <directory>");
  const fixture=read(arg);
  const browser=await require("playwright").chromium.launch({
    executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE, handleSIGTERM:false
  });
  let closing;
  const close = () => closing ??= browser.close();
  process.once("SIGTERM",close);
  try {
    const page=await browser.newPage();
    await page.route("**/surface-test",r=>r.fulfill({contentType:"text/html",body:"<!doctype html><body>"}));
    await page.goto(mode+"/surface-test");
    const result=await page.evaluate(measure,fixture);
    save(out,result);
    console.log(result.samples.length,"samples",result.stable,"stable");
  } finally {
    process.off("SIGTERM",close);
    await close();
  }
}

async function cli(args) {
  const { bounded, browserLimit } = require("./bounded.cjs");
  const command = [process.execPath,require.resolve("./probe.mjs"),"direct",...args];
  const {code} = await bounded(command,{ms:args[0]==="compare" ? undefined : browserLimit()});
  process.exitCode = code === 0 || code === 1 ? code : 2;
}
if (require.main===module) cli(process.argv.slice(2)).catch(e=>{ console.error(e); process.exitCode=2; });
module.exports={compare,main};
