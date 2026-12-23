// Read the same provisional path, stair and paving axes as the model. These
// are movement probes only. No route edits, graph repairs or automatic detours.
import { readFileSync } from "node:fs";

const read = file => JSON.parse(readFileSync(file, "utf8"));
const data = name => read("data/" + name + ".json");
const offset = ([x,z],[dx,dz],d) => [x+dx*d,z+dz*d];
const direction = ([x,z],[u,v]) => {
  const length = Math.hypot(u-x,v-z);
  return [(u-x)/length,(v-z)/length];
};

export function extendedGuides() {
  const guides = [];
  function add(area, id, axis, source) {
    if (!id || guides.some(g=>g.id===id) || !source || !axis || axis.length<2 ||
        !axis.every(p=>p.length===2 && p.every(Number.isFinite))) throw Error("Invalid patrol guide "+id);
    guides.push({area,id,axis,source});
  }
  const network = read("public/path-network.json").records;
  function road(area, key) {
    const id = "path-route:"+key;
    let axis = network.find(r=>r.id===id)?.axis;
    if (key==="dali") {
      // The Loira end of this road lies outside the playable area. Enter
      // 1 m beyond its second vertex, on segment 2 inside the map boundary.
      const [,a,b] = axis;
      axis = [offset(a,direction(a,b),1), ...axis.slice(2)];
    }
    add(area,id,axis,"public/path-network.json#"+id);
  }
  road("cervantes","cervantes");
  road("dali","dali");
  road("dali","dali-shared-footpath");
  road("eva","eva");
  road("eva","eva-west-footpath");
  // The tiled west walk is offset from the nominal street centreline.
  for (const run of data("eva_lane").runs) add("eva",run.id,run.axis,"data/eva_lane.json#"+run.id);

  // Use the axial and perpendicular offsets of the photographed stair runs
  // in test_layout_browser.cjs. Include the landing on both ends of a flight.
  for (const file of ["cervantes_elena_steps","cervantes_alberto_steps","middle_pool_steps","middle_pool_north"]) {
    const ref = data(file), f = ref.steps ?? ref;
    const area = f.road==="cervantes" ? "cervantes" : "middle-pool";
    const u = direction(f.foot,f.toward);
    const at = (d,c=0) => offset(offset(f.foot,u,d),[-u[1],u[0]],c);
    const c = (f.across[0]+f.across[1])/2;
    add(area,f.id,[at(-.4,c),at(f.end+.3,c)],"data/"+file+".json");
    if (area==="cervantes") add(area,f.id.replace("-steps","-ramp"),[at(-.4,-c),at(f.end+.3,-c)],"data/"+file+".json");
    if (file==="middle_pool_steps") {
      const gate = data("middle_pool_sw_gateway");
      add(area,gate.id,[at(-1),at(gate.gatewayAlong+2.5)],"data/middle_pool_sw_gateway.json");
    }
  }
  const south = data("middle_pool_south_gate");
  add("middle-pool",south.id,[-4.8,1.8].map(d=>offset(south.center,south.forward,d)),"data/middle_pool_south_gate.json");

  const north = data("ground_plan_north_pool").surfaces;
  for (const id of ["north-pool-lawn-path","calle-isabel-crazy-paving"]) {
    const path = north.find(s=>s.id===id);
    path.lines.forEach((line,i)=>{
      // The lawn spur bends around a metre-wide hibiscus hedge. Stay inside
      // the 1.3 m path, 35 cm east of its bend to clear the end of the hedge.
      if (id==="north-pool-lawn-path" && i===1) line[1] = offset(line[1],[1,0],.35);
      add("north-pool",id+"-"+(i+1),line,"data/ground_plan_north_pool.json#"+id);
    });
  }

  const {approach:a,footpathKerb:k} = data("door_sills");
  const at = t => offset(a.arch,a.outward,t);
  add("dali",a.id,[a.foot+1,a.foot,a.slope,a.level,0,-1.5].map(at),"data/door_sills.json#approach");
  const band = (s,c) => offset(offset(k.origin,k.along,s),k.toward,c);
  add("dali",k.id,[1.25,10,20,k.length].map(d=>band(d,3)),"data/door_sills.json#footpathKerb");
  const ramp = k.patriciaRamp;
  add("dali",ramp.id,[ramp.cFrom-.4,ramp.cTo+.5].map(c=>band((ramp.sFrom+ramp.sTo)/2,c)),"data/door_sills.json#patriciaRamp");
  // Same arch frame as south-pool-passage.ts, looking into the arcade.
  const arcade = data("south_pool_passage");
  add("south-pool",arcade.id,[at(.6),at(-arcade.length-arcade.overrun)],"data/south_pool_passage.json");

  // Pool paths and access stairs are stored on a turned map (pool-levels.ts).
  const angle = read("public/map/skeleton.json").viewRotation*Math.PI/180;
  const cos = Math.cos(angle), sin = Math.sin(angle);
  const world = ([x,z]) => [x*cos+z*sin,-x*sin+z*cos];
  data("south_pool").paths.forEach((path,i)=>{
    const axis = path.map(world);
    // The second line starts on the pool rim. Keep a dry 0.6 m setback.
    if (i===1) axis[0] = offset(axis[0],direction(axis[0],axis[1]),.6);
    add("south-pool","south-pool-path-"+(i+1),axis,"data/south_pool.json#paths");
  });
  for (const surface of data("ground_plan_main_pool").surfaces) {
    surface.lines?.forEach((line,i)=>{
      // The shower spur terminates at the sea-facing hedge of main-lawn.
      // Check the approach up to 60 cm before its drawn end, clear of foliage.
      if (surface.id==="lawn-pink-paths" && i===1) {
        const end = line.at(-1);
        line[line.length-1] = offset(end,direction(end,line.at(-2)),.6);
      }
      add("main-pool",surface.id+"-"+(i+1),line,"data/ground_plan_main_pool.json#"+surface.id);
    });
  }
  const levels = data("main_pool").levels;
  for (const name of ["steps","enriqueSteps"]) {
    const points = levels[name].points.map(world), end = points.at(-1);
    const deck = offset(end,direction(points.at(-2),end),1.2);
    const source = "data/main_pool.json#levels."+name;
    if (name==="steps") add("main-pool","main-pool-steps",[...points,deck],source);
    else {
      // IMG_2776 and IMG_2777 show a turn on a terracotta landing. The
      // unsolved photos do not pin that turn to the model. Probe the full
      // approach from the terrace, including the rail across the stair head.
      // A separate deck-side check isolates the treads below that crossing.
      const at = d => offset(points[0],direction(points[0],points[1]),d);
      add("main-pool","main-pool-enrique-steps",[at(-.8),...points,deck],source);
      add("main-pool","main-pool-enrique-lower",[at(.65),...points.slice(1),deck],source);
    }
  }
  return guides;
}
