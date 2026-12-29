const {chromium}=require(process.cwd()+'/node_modules/playwright'), fs=require('fs');
(async()=>{
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
try{
const page=await browser.newPage();
await page.route('**/v769', r=>r.fulfill({contentType:'text/html',body:'<!doctype html>'}));
await page.goto('http://127.0.0.1:4869/v769');
const readout=await page.evaluate(async()=>{
const {Scene,PerspectiveCamera,Raycaster}=await import('/node_modules/three/build/three.module.js');
const {buildWorld}=await import('/src/pilot/scene/world.ts');
const {PRESETS}=await import('/src/pilot/config.ts');
const {onJoin}=await import('/src/pilot/joins.ts');
const {Player}=await import('/src/pilot/camera/player.ts');
const {northPatio}=await import('/src/pilot/areas/MP1/northGarden.ts');
const {pointInPoly}=await import('/src/pilot/util/geom.ts');
const w=await buildWorld(new Scene(),()=>{},PRESETS.performance);
const walkable=(x,z)=>w.walkable(x,z)||onJoin('elena',x,z);
const p=new Player({walkable,groundY:w.groundY,slide:w.slide}),c=new PerspectiveCamera(78,753/1295,.02,100);
p.teleport(-134.61,86.51,-8.70,-16.28,1.622984);p.apply(c,0,0);c.updateMatrixWorld();w.group.updateMatrixWorld(true);
const rays=[];
for(const [x,y] of [[417,578],[307,398],[305,473],[418,404],[292,716],[542,414],[547,696]]){
 const r=new Raycaster();r.far=9;r.setFromCamera({x:x/753*2-1,y:1-y/1295*2},c);
 const hits=r.intersectObject(w.group,true);const seen=new Set(),found=[];
 for(const h of hits){
 const n=h.object.name;if(!n||seen.has(n))continue;seen.add(n);found.push([n,...h.point.toArray().map(v=>+v.toFixed(3))]); if(found.length>=8)break}
 rays.push({x,y,found})
}
const patio={total:0,allowed:0,examples:[]};for(let i=-1374;i<=-1221;i++)for(let j=719;j<=828;j++){const x=i/10,z=j/10;if(pointInPoly(x,z,northPatio)){patio.total++;if(walkable(x,z)){patio.allowed++;if(patio.examples.length<5)patio.examples.push([x,z])}}}
const drifts=[];for(const [x,z] of [[-137,83.45],[-134.61,86.51],[-132.5,85.55]]){
p.teleport(x,z,0,0);const first=walkable(x,z);
function move(y){for(let i=0;i<120;i++)p.update(1/60,{move:{x:0,y},lookDX:0,lookDY:0,run:false,crouch:false},0);return [p.x,p.z]}
const stop=move(1),reverse=move(-1);drifts.push({x,z,first,stop,reverse})}
return {rays,patio,drifts}
});console.log(JSON.stringify(readout));fs.writeFileSync(__dirname+'/runtime.json',JSON.stringify(readout,null,2))
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
