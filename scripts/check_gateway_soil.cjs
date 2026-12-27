// Run from the repository root with node scripts/check_gateway_soil.cjs. Only the shipping NP1 mesh is inspected.
const assert = require("node:assert/strict");
const { buildSync } = require("esbuild");
const bundle = buildSync({
  stdin: {resolveDir: process.cwd(), contents: `
    export { buildGatewayPatio } from './src/pilot/areas/NP1';
    export { stair, stairFrame, notch, notchFrame, floor, patioHeight } from './src/pilot/areas/NP1/plan';
    export { toLocal, toWorld } from './src/pilot/util/geom';
  `},
  bundle: true, platform: 'node', format:'cjs', write:false,
  define:{'import.meta.env.BASE_URL':'"/"'}
});
const api = {};
new Function('module','require',bundle.outputFiles[0].text)(api, require);
const { buildGatewayPatio, stair, stairFrame, notch, notchFrame, floor, patioHeight, toLocal, toWorld } = api.exports;
const root = buildGatewayPatio({});
const {Raycaster,Vector3}=require('three');
const ray = new Raycaster();
root.updateMatrixWorld(true);
function top(name,[x,z]){
  ray.set(new Vector3(x,2,z), new Vector3(0,-1,0));
  return ray.intersectObject(root.getObjectByName(name),false)[0]?.point.y;
}
const soil = root.getObjectByName("NP1-soil").geometry;
const pos=soil.getAttribute("position"), index=soil.index;
assert(index?.count>0 && stair.run>0 && stair.width>0);
const hits = [];
// Clip rendered triangles to each clear tread (allow 2 mm around the perimeter).
function clip(poly, distance) {
  const out = [];
  poly.forEach((a,i)=>{
    const b=poly[(i+1)%poly.length], da=distance(a), db=distance(b);
    if (da>=0) out.push(a);
    if ((da>=0)!=(db>=0)) out.push(a.map((x,k)=>x+(b[k]-x)*da/(da-db)));
  });
  return out;
}
function checkFlight(name, stair, stairFrame) {
assert(stair.stair.risers >= 2 && stair.stair.tread > 0 && stair.width > 0);
for(let n=0;n<stair.stair.risers-1;n++){
  const lo=n*stair.stair.tread+.002, hi=(n+1)*stair.stair.tread-.002, w=stair.width/2-.002-(name === "side" ? 0.01 : 0);
  for(let i=0;i<index.count;i+=3){
    let poly = [0,1,2].map(k=>{
      const j=index.getX(i+k);
      return [...toLocal(stairFrame,pos.getX(j),pos.getZ(j)),pos.getY(j)];
    });
    for(const d of [p=>p[0]-lo,p=>hi-p[0],p=>w-p[1],p=>w+p[1],p=>p[2]-(n+1)*stair.riser-.002]) poly=clip(poly,d);
    const area=Math.abs(poly.reduce((s,[a,b],k)=>{
      const [c,d]=poly[(k+1)%poly.length]; return s+a*d-b*c;
    },0))/2;
    if(area<1e-8) continue;
    const [s,c,y]=[0,1,2].map(k=>poly.reduce((a,p)=>a+p[k],0)/poly.length);
    const xz=toWorld(stairFrame,s,c);
    const step = top("NP1-paving",xz), soilY = top("NP1-soil",xz);
    assert(Number.isFinite(step) && Number.isFinite(soilY), "No rendered support or soil at intersection");
    if (soilY-step<=.002) continue;
    hits.push({name,tread:n+1,triangle:i/3,area,xz,soil:soilY,step,walkingHeight:patioHeight(...xz),side:c<0?"left":"right",intrusion:w+.002-Math.min(...poly.map(p=>Math.abs(p[1])))});
  }
}

}
checkFlight('main', stair, stairFrame);
checkFlight('side', { ...notch, stair: notch, riser: floor / notch.risers }, notchFrame);
// A fix that removes the beds entirely must not pass.
for (const at of [[-161.95,27],[-165.6,25.7],[-171.72,29.1]]) {
  const height = top("NP1-soil",at);
  assert(Math.abs(height - (floor + .012)) < .0001, "Lost soil at " + at);
}
console.log(JSON.stringify(hits,null,2));
assert.equal(hits.length,0,"Gateway soil overlaps the treads");
