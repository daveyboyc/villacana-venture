const {chromium}=require(process.cwd()+'/node_modules/playwright'), fs=require('fs');
const name=process.argv[2]||'performance', touch=name==='performance', errs=[];
(async()=>{
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',env:{...process.env,EGL_PLATFORM:'surfaceless',LIBGL_ALWAYS_SOFTWARE:'1',LP_NUM_THREADS:'3'},args:['--no-sandbox','--use-gl=angle','--use-angle=gl-egl','--enable-gpu','--ignore-gpu-blocklist','--ozone-platform=headless']});
try{
const page=await browser.newPage({viewport:{width:753,height:1295},deviceScaleFactor:1,hasTouch:touch,isMobile:touch});
page.on('pageerror',e=>errs.push(e.message));page.on('response',r=>{if(r.status()>=400)errs.push(r.url()+' '+r.status())});
const url='http://127.0.0.1:4869/afterlight?cam=H1&pose=-134.610,86.510,-8.70,-16.28&hud=0&t=midday&q='+name;
await page.addInitScript(()=>{const frame=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=fn=>{if(window.__pilot && fn.name==='loop'){window.reviewLoop=fn;return 0}return frame(fn)}});
await page.goto(url);
await page.waitForFunction(()=>!!window.__pilot,null,{timeout:300000,polling:500});
console.log('booted')
const summary=await page.evaluate(()=>{
const {player:p,camera:c,world:w,region}=window.__pilot, origin=c.position.toArray();
const runs=[];
for(const x of [-137.8,-137,-136,-135,-134.61,-133.5,-132.5,-131.5]) {
 let intervals=[],a=null; for(let i=0;i<=100;i++) {let z=79+i*.1; const ok=w.walkable(x,z); if(ok&&a===null)a=z; if(!ok&&a!==null){intervals.push([a,+(z-.1).toFixed(2)]);a=null}}if(a!==null) intervals.push([a,89]);runs.push({x,intervals})}
const transect=[86.51,85.5,85,84.5,84.25,84,83.5,83,82.5,82,81,80.5,80].map(z=>[z,w.walkable(-134.61,z)]);

p.teleport(-134.61,86.51,0,0);
const drive=move=>{for(let i=0;i<120;i++)p.update(1/60,{move:{x:0,y:move},lookDX:0,lookDY:0,run:false,crouch:false},0);return [p.x,p.y,p.z]};
const stop=drive(1),reverse=drive(-1);p.teleport(-134.61,86.51,-8.70,-16.28,1.622984);
return {origin,region,runs,transect,stop,reverse}
});
console.log(JSON.stringify(summary));const captures=[];
async function capture(id,pose,time='midday'){
const row=await page.evaluate(({pose,time})=>{
const {player:p,world:w,store,camera:c}=window.__pilot;
if(!w.walkable(pose[0],pose[1]))return null;
if(store.value.time!==time){const select=document.querySelector('#s-time');select.value=time;select.dispatchEvent(new Event('change'))}
p.teleport(...pose);window.__pilot.updateSections(true);window.__pilot.pipeline.exposure.reset();window.reviewLoop(performance.now());
const canvas=document.querySelector('canvas#view');
return {jpeg:canvas.toDataURL('image/jpeg',0.86).split(',')[1],camera:c.position.toArray(),fov:c.fov,yaw:-c.rotation.y*180/Math.PI,pitch:c.rotation.x*180/Math.PI,frames:window.__pilot.frames,time:store.value.time,tier:store.value.quality,width:canvas.width,height:canvas.height,touch:matchMedia('(pointer: coarse)').matches}
},{pose,time});
if(!row){console.log('refused',id);return}
const {jpeg,...actual}=row;fs.writeFileSync(__dirname+'/v-'+name+'-'+id+'.jpg',Buffer.from(jpeg,'base64'));
console.log(id,JSON.stringify(actual));captures.push({id,...actual}); fs.writeFileSync(__dirname+'/v-'+name+'.json',JSON.stringify({url,summary,captures,errs},null,2));
}
const note=[-134.61,86.51,-8.70,-16.28,1.622984];await capture('midday',note);await capture('golden',note,'golden');
if(touch){
await capture('west',[-137,83.45,18,-3,1.62]);
await capture('east',[-132.5,85.55,-27,-3,1.62]);
await capture('low',[-134.61,85,-10,7,1.05]);
}
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
