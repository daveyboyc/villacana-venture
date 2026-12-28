// Run from repository root with Vite on 4564 and D's area JSON available.
const fs = require('node:fs')
const path = require('node:path')
const {chromium} = require('playwright')
const {cameraMatches} = require('../../../../scripts/coverage/views.cjs')
const url = process.env.PILOT_BASE || 'http://localhost:4564'
const root = process.env.NORTH_OUTPUT || __dirname
const dir = path.join(root,'captures')
if(process.env.NORTH_OUTPUT)fs.mkdirSync(dir,{recursive:true})
const write = (name,data) => fs.writeFileSync(path.join(root,name+'.json'), JSON.stringify(data)+'\n')
const hash = bytes => require('node:crypto').createHash('sha256').update(bytes).digest('hex')
const desktop = {width:640,height:360}
const errors = []
const touchScreen = {width:384,height:234}
async function pilotViews(page,result) {
  const cams=await page.evaluate(async()=>{
    const {HEROES}=await import('/src/pilot/area.ts')
    return ['H8','H17','H10','NP7','NP4','H6','H1','H9','H2','H12','H11'].map(id=>HEROES.find(h=>h.id===id))
  })
  for (const light of ['midday','golden']){
    if(light==='golden') await page.evaluate(()=>{
      const menu=document.querySelector('#s-time')
      menu.value='golden'
      menu.dispatchEvent(new Event('change'))
    })
    for(const h of cams){
      if(light==='golden' && !['H8','H17','H10'].includes(h.id))continue
      const {id,x,z,yaw,pitch,photo}=h
      const data=await page.evaluate(h=>{
        const a=window.__pilot
        if(!a.world.walkable(h.x,h.z)&&!h.label) return null
        a.goHero(h)
        return new Promise(resolve=>requestAnimationFrame(()=>{
          const c=a.camera
          resolve({encoded:document.querySelector('#view').toDataURL('image/jpeg',.87),
            camera:{position:c.position.toArray(),yaw:-c.rotation.y*180/Math.PI,pitch:c.rotation.x*180/Math.PI,
              fov:c.fov,light:a.store.value.time,tier:a.store.value.quality,region:a.region,walkable:a.world.walkable(a.player.x,a.player.z)}})
        }))
      },h)
      console.log(id,light,data?.camera)
      if(!data){errors.push(id+' unavailable');continue}
      const pose=[x,z,yaw,pitch]
      if(!cameraMatches(pose,data.camera)||light!==data.camera.light)throw Error(id+' fallback')
      const bytes=Buffer.from(data.encoded.split(',')[1],'base64')
      const file=id+'-'+light+'.jpg'
      fs.writeFileSync(path.join(dir,file),bytes)
      if(!result.views.some(v=>v.id===id))result.views.push({id,photo,pose,captures:[]})
      result.views.find(v=>v.id===id).captures.push({mode:'afterlight',camera:data.camera,file,sha256:hash(bytes)})
      write('views',result)
    }
  }
}

async function travel(page) {
  const result=await page.evaluate(async ()=>{
    const {world,player}=window.__pilot
    const {north}=await import('/src/pilot/scene/poolPlan.ts')
    const routes=[['water',[-183.1,24.6],north.centre],['patio',[-170,21.5],[-170,36]],['hedge',[-183.1,24.6],[-197,24.6]],['north',[-176,14],[-176,5]],['east',[-170,21.5],[-155,21.5]]]
    const ring=[[-183.1,24.6],[-184,19],[-182,14],[-176,13],[-170,14],[-169,19],[-170,21.5],[-173,25.5],[-180,25.5],[-183.1,24.6]]
    const gate=[[-153.77,38.905],[-157.55,31.29],[-161,25.4],[-164.26,19.21],[-169,19]]
    for (const [name,path] of Object.entries({ring,gate})){
      path.slice(1).forEach((b,i)=>routes.push([name+i,path[i],b]))
    }
    const round=n=>+n.toFixed(4)
    function run(a,b,continuing=false){
      const samples=[]
      if(!a||!b)return {status:'unplaced'}
      if(!continuing&&!world.walkable(...a))return {status:'no start'}
      if(!continuing)player.teleport(...a,0,0)
      let stall=0,worst=0
      for(let i=0;i<1800;i++){
        const {x,z}=player
        const g=world.groundY(x,z)
        if(samples.length)worst=Math.max(worst,Math.abs(g-samples.at(-1)[2]))
        samples.push([x,z,g].map(round))
        const dx=b[0]-x,dz=b[1]-z
        const dist=Math.hypot(dx,dz)
        if(dist<.11||stall>=8||i===1799)
          return {status:dist<.11?'reached':stall>=8?'stopped':'timeout',worst:round(worst),samples}
        player.update(.05,{move:{x:0,y:1},lookDX:Math.atan2(dx,-dz)-player.yaw,lookDY:0,run:false,crouch:false},0)
        stall=Math.hypot(player.x-x,player.z-z)<.001?stall+1:0
      }
    }
    const routeRuns=routes.map(([id,a,b])=>{
      const forward=run(a,b)
      const back=forward.samples&&run(b,a,true)
      return {id,a,b,forward,back,reverse:run(b,a)}
    })
    function circuit(points){
      const legs=[]
      for(let i=1;i<points.length;i++){
        if(Math.hypot(points[i][0]-points[i-1][0],points[i][1]-points[i-1][1])<.11) throw Error("Duplicate circuit target")
        const check=run(points[i-1],points[i],i>1)
        legs.push(check)
        if(check.status!=='reached')break
      }
      return {points,legs}
    }
    // Try the outer lawn around the southern edge. No teleport at joins.
    const perimeter=[...ring.slice(0,8),[-174,26.1],[-176.65,26.1],[-177.55,25.41],[-179.25,25.45],[-180,25.75],...ring.slice(9)]
    const through=[...gate,...perimeter.slice(6),...ring.slice(1,5)]
    const both=path=>circuit([...path,...path.slice(0,-1).reverse()])
    const fixtures={}
    for(const name of ['np-shower-north-e','np-shower-north-w','np-shower-east']){
      const item=world.group.getObjectByName(name)
      fixtures[name]=item?item.position.toArray():null
    }
    return {routeRuns,fixtures,perimeter:both(perimeter),approach:both(through)}
  })
  return result
}

async function touchRoundTrip(page){
  const session=await page.context().newCDPSession(page)
  const box=await page.locator('#stick').boundingBox()
  if(!box)throw Error('Touch stick hidden')
  const observe=()=>page.evaluate(()=>{
    const {camera,player,world,frames}=window.__pilot
    return {position:camera.position.toArray(),yaw:-camera.rotation.y*180/Math.PI,pitch:camera.rotation.x*180/Math.PI,fov:camera.fov,light:window.__pilot.store.value.time,quality:window.__pilot.store.value.quality,frames,walkable:world.walkable(player.x,player.z),
      waterAccessible:world.walkable(-176.66,20.09)}
  })
  const bytes=await page.screenshot({type:'jpeg',quality:87,timeout:240000})
  const file='H17-touch.jpg'
  fs.writeFileSync(path.join(dir,file),bytes)
  const start=await observe()
  const points=[start]
  for(const sign of [-1,1]){
    const finger={x:box.x+box.width/2,y:box.y+box.height*(.5+sign*.42)}
    await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[finger]})
    try{
      await page.evaluate(async()=>{
        const a=window.__pilot,initial=a.frames
        while(a.frames<initial+4) await new Promise(requestAnimationFrame)
      })
    }finally{
      await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
    }
    points.push(await observe())
  }
  return {start:'H17',viewport:touchScreen,points,file,sha256:hash(bytes)}
}

async function auditPage(browser,touch,findings){
  const page=await browser.newPage({viewport:touch?touchScreen:desktop,hasTouch:touch,isMobile:touch})
  page.setDefaultTimeout(600000)
  await page.routeWebSocket('**/*',()=>{})
  page.on('pageerror',e=>findings.push(e.message))
  page.on('response',r=>{if(r.status()>=400)findings.push([r.status(),r.url()])})
  return page
}

// Inspect comparison host follows scripts/coverage/views.cjs. Capture from the
// same animation callback as the scene and retain the real vertical offset.
async function base(browser){
  const result=JSON.parse(fs.readFileSync(path.join(root,'views.json')))
  const views=result.views.filter(v=>['H8','H17','H10'].includes(v.id))
  for(const mode of ['layout','details']){
    const page=await auditPage(browser,false,result.errors)
    await page.goto(url+'/photos-ref/manifest.json')
    await page.setContent('<style>html,body{margin:0;height:100%}iframe{display:block;border:0;width:100vw;height:100vh}</style><iframe></iframe>')
    await page.evaluate(({mode,pose})=>{
      window.readRoamCamera=()=>window.target
      window.setTarget=([x,z,yaw,pitch],golden=false)=>{
        window.target={x,z,yaw:yaw*Math.PI/180,pitch:pitch*Math.PI/180,eye:1.62,fov:62,golden}
      }
      window.setTarget(pose)
      document.querySelector('iframe').src='/slice.html?view=overview&embedded=1&compare=roam&ao=0&debugScene=1&details='+(mode==='layout'?0:1)
    },{mode,pose:views[0].pose})
    const frame=await (await page.waitForSelector('iframe')).contentFrame()
    await frame.waitForFunction(()=>document.querySelector('#scene')?.dataset.ready==='true'&&window.villacanaScene)
    const queue=views.map(v=>({id:v.id,mode,pose:v.pose}))
    if(mode==='details')queue.push({...queue[0],mode:'lighting'})
    const images=await frame.evaluate(async queue=>{
      const scene=window.villacanaScene
      const original=scene.onBeforeRender
      let camera
      scene.onBeforeRender=function(...args){
        original.apply(this,args)
        if(args[2].isPerspectiveCamera&&args[2].rotation.order==='YXZ')camera=args[2]
      }
      const canvas=document.querySelector('#scene')
      const frames=[]
      for(const {id,pose,mode} of queue){
        parent.setTarget(pose,mode==='lighting')
        await new Promise(resolve=>requestAnimationFrame(resolve))
        const c=camera
        frames.push({id,mode,encoded:canvas.toDataURL('image/jpeg',.87),
          camera:{position:c.position.toArray(),yaw:-c.rotation.y*180/Math.PI,pitch:c.rotation.x*180/Math.PI,
            fov:c.fov,light:canvas.dataset.light,details:canvas.dataset.details,finish:canvas.dataset.finish}})
      }
      return frames
    },queue)
    for(const {id,camera,encoded,mode} of images){
      console.log(id,mode,camera)
      const v=views.find(v=>v.id===id)
      if(!cameraMatches(v.pose,camera))throw Error('Base mismatch '+id)
      const file=id+'-'+mode+'.jpg'
      const bytes=Buffer.from(encoded.split(',')[1],'base64')
      fs.writeFileSync(path.join(dir,file),bytes)
      v.captures.push({mode,camera,file,sha256:hash(bytes)})
    }
    write('views',result)
    await page.close()
  }
}

async function main(){
  if(!process.env.NORTH_OUTPUT) throw Error('Set NORTH_OUTPUT to a scratch directory')
  const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
    args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']})
  try{
    if(process.argv.includes('--preflight')){
      const page=await browser.newPage()
      await page.route('**/np-test',r=>r.fulfill({contentType:'text/html',body:'<!doctype html>'}))
      await page.goto(url+'/np-test')
      await page.evaluate(async()=>{
        const {Scene}=await import('/node_modules/three/build/three.module.js')
        const {buildWorld}=await import('/src/pilot/scene/world.ts')
        const {PRESETS}=await import('/src/pilot/config.ts')
        const {Player}=await import('/src/pilot/camera/player.ts')
        const world=await buildWorld(new Scene(),()=>{},PRESETS.performance)
        window.__pilot={world,player:new Player({walkable:(x,z)=>world.walkable(x,z),groundY:(x,z)=>world.groundY(x,z),slide:(x,z)=>world.slide?.(x,z)})}
      })
      return write('traces',{version:1,preflight:await travel(page)})
    }
    if(process.argv.includes('--base'))return await base(browser)
    const afterlight=process.argv.includes('--afterlight')
    const prior=afterlight?JSON.parse(fs.readFileSync(path.join(root,'views.json'))):{views:[]}
    const result={version:1,browser:browser.version(),desktop,dpr:1,errors,views:prior.views}
    const traces=JSON.parse(fs.readFileSync(path.join(root,'traces.json')))
    traces.errors=errors
    for(const device of ['touch','desktop']){
      const page=await auditPage(browser,device==='touch',errors)
      console.log(device,'loading',new Date().toISOString())
      await page.goto(url+'/afterlight?cam=H17&q=performance&t=midday&autostart=1&hud='+(device==='touch'?1:0))
      await page.waitForFunction(()=>window.__pilot?.frames>=2)
      console.log(device,'ready',new Date().toISOString())
      if(device==='touch'){
        traces.stick=await touchRoundTrip(page)
        write('traces',traces)
      }
      traces[device]=(await travel(page)).routeRuns
      write('traces',traces)
      if(device==='desktop'&&!process.argv.includes('--routes')) await pilotViews(page,result)
      await page.close()
    }
    if(!afterlight&&!process.argv.includes('--routes')) await base(browser)

  }finally{await browser.close()}
}

main().catch(e=>{console.error(e);process.exitCode=1})
