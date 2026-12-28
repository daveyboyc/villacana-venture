const fs=require('node:fs'),{chromium}=require('playwright')
async function run(){
 const [host,out]=process.argv.slice(2)
 fs.mkdirSync(out,{recursive:true})
 const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
 try{
 const report={errors:[],views:{}}
 for(const time of ['midday','golden']){
 const p=await browser.newPage({viewport:{width:800,height:450}})
 p.setDefaultTimeout(360000)
 p.on('pageerror',e=>report.errors.push(e.message))
 await p.addInitScript(()=>{
   const raf=window.requestAnimationFrame.bind(window)
   window.requestAnimationFrame=cb=>raf(t=>{
    const a=window.__pilot
    if(a&&!window.draw){window.draw=a.pipeline.render;a.pipeline.render=()=>{}}
    cb(t)
   })
 })
 await p.goto(host+'/afterlight?cam=P2E&q=performance&hud=0&t='+time+'&pose=-13,119.2,337,-6',{waitUntil:'domcontentloaded'})
 await p.waitForFunction(()=>window.__pilot?.frames>=3)
 for(const [name,pose] of Object.entries({fallback:null,deck:[-5,87,281,-12],reverse:[-21.4,105.6,150,-8],stairs:[-34,98.2,63,-26],lawn:[-13,119.2,337,-6],low:[-6.7,132,133,-18]})){
 const frame=await p.evaluate(({pose,name})=>{
 const a=window.__pilot
 if(pose)a.player.teleport(...pose,...(name==='low'?[a.world.groundY(...pose.slice(0,2))+.58]:[]))
 return a.frames
 },{pose,name})
 await p.waitForFunction(f=>window.__pilot.frames>f+1,frame)
 const {img,...actual}=await p.evaluate(()=>{
 const a=window.__pilot
 window.draw.call(a.pipeline,a.scene,a.camera,{time:performance.now()/1000,dt:1/60})
 return {img:document.querySelector('#view').toDataURL('image/jpeg',.95),xyz:a.camera.position.toArray(),yaw:a.player.yaw*180/Math.PI,pitch:a.player.pitch*180/Math.PI,fov:a.camera.fov,light:a.store.value.time,region:a.region,allowed:a.world.walkable(a.player.x,a.player.z)}
 })
 const key=time+'-'+name
 report.views[key]=actual
 console.log(key,actual.xyz)
 fs.writeFileSync(out+'/'+key+'.jpg',Buffer.from(img.split(',')[1],'base64'))
 fs.writeFileSync(out+'/travel.json',JSON.stringify(report,null,2)+'\n')
 }
 await p.close()
 }
 }finally{await browser.close()}
}
run()
