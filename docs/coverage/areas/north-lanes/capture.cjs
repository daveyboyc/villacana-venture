// Run from repository root with Vite on 4557 and D's area JSON available.
const fs = require('node:fs')
const path = require('node:path')
const {chromium} = require('playwright')
const {cameraMatches} = require('../../../../scripts/coverage/views.cjs')
const url = process.env.PILOT_BASE || 'http://localhost:4557'
const root = process.env.NORTH_OUTPUT || __dirname
const dir = path.join(root,'images')
fs.mkdirSync(dir,{recursive:true})
const write = (name,data) => fs.writeFileSync(path.join(root,name+'.json'), JSON.stringify(data,null,2)+'\n')
const hash = bytes => require('node:crypto').createHash('sha256').update(bytes).digest('hex')
const desktop = {width:840,height:480}
const errors = []
async function pilotViews(page) {
  const cams = await page.evaluate(async()=>{
    const {point}=await import('/src/pilot/areas/W1/plan.ts')
    const {HEROES}=await import('/src/pilot/area.ts')
    const {x3Views}=await import('/src/pilot/areas/X3/views.ts')
    const cams=['H1','H9','H2','H12','H11','H6','X3A','X3C'].map(id=>[...HEROES,...x3Views].find(h=>h.id===id))
    for (const [id,photo,[x,z],yaw,pitch] of [
      ['entry','IMG_3131',[-107.8,-66],180,-14],
      ['exit','IMG_3130',[-93,-61],0,-13],
      ['front','IMG_3130',[-96,-78.8],330,-5],
      ['west','IMG_2448',point(95.5,0),239,-12],
      ['east','IMG_2448',point(90,0),59,-13],
      ['gate','IMG_3170',[-157.25,30.55],330,-8],
      ['return','IMG_3170',[-160.1,25.5],150,-8],
    ]) cams.push({id,photo,x,z,yaw,pitch})
    return cams
  })
  const result={version:1,browser:page.context().browser().version(),desktop,dpr:1,errors,views:[]}
  for (const light of ['midday','golden']){
    if(light==='golden') await page.selectOption('#s-time','golden',{force:true})
    for(const h of cams){
      if(light==='golden' && h.id.startsWith('H'))continue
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
      if(light==='midday')result.views.push({id,photo,pose,captures:[]})
      result.views.find(v=>v.id===id).captures.push({mode:'afterlight',camera:data.camera,file,sha256:hash(bytes)})
      write('views',result)
    }
  }
}

async function travel(page) {
  const d = JSON.parse(fs.readFileSync('layout-checks.local/coverage/north-lanes.json'))
  const edges=d.records.filter(r=>r.category==='edge')
  const pathJG=require('../../../../data/ground_plan_north_lanes.json').surfaces[0].lines[0]
  const result=await page.evaluate(async({edges,pathJG})=>{
    const {world,player}=window.__pilot
    const {point}=await import('/src/pilot/areas/W1/plan.ts')
    const routes=edges.map(e=>[e.id,...e.points])
    pathJG.slice(1).forEach((to,i)=>routes.push(['juan-gris-'+(i+1),pathJG[i],to]))
    routes.push(
      ['entry',[-107.8,-61.9],[-107.8,-66]],
      ['exit',[-93,-61],[-93,-67]],
      ['pool-link',[-164.75,18.93],[-168.6,19.7]],
      ['island',[-107,-66],[-100,-66]],
      ['mouth',[-107.8,-61.9],[-113.2,-65.6]],
      ['brick',[-112,-55.5],[-115.1,-63]],
      ['gate',[-157.55,31.29],[-161,25.5]],
      ['lawn',[-161,25.5],[-164.75,18.93]],
      ['alberto-turn',point(95.5,0),point(95.5,-5)],
      ['steps',point(95.5,-.32),point(90,-.32)],
      ['ramp',point(95.5,.32),point(90,.32)],
      ['shop',[-87.74,-82.37],[-86.7,-92.5]],
      ['residential',[-96,-78.8],[-95.9,-89.5]],
      ['forecourt',[-119,-70],[-137,-79]],
      ['terrace-west',[-139,-77],[-140,-80]],
      ['terrace-east',[-135,-79],[-136,-82]],
      ['grille',[-181,-23.2],[-182.5,-26]],
      ['dali',[-227.6,1.98],[-234.59,-3.34]])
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
    return routes.map(([id,a,b])=>{
      const forward=run(a,b)
      const back=forward.samples&&run(b,a,true)
      return {id,a,b,forward,back,reverse:run(b,a)}
    })
  },{edges,pathJG})
  const runtime=await survey(page)
  write('travel',{version:1,edges:result,runtime})
}

async function auditPage(browser,touch,findings){
  const page=await browser.newPage({viewport:desktop,hasTouch:touch,isMobile:touch})
  page.setDefaultTimeout(900000)
  await page.routeWebSocket('**/*',()=>{})
  page.on('pageerror',e=>findings.push(e.message))
  page.on('response',r=>{if(r.status()>=400)findings.push([r.status(),r.url()])})
  return page
}

// Inspect comparison host follows scripts/coverage/views.cjs. Capture from the
// same animation callback as the scene and retain the real vertical offset.
async function base(browser){
  const result=JSON.parse(fs.readFileSync(path.join(root,'views.json')))
  const views=result.views.filter(v=>!v.id.startsWith('H')&&v.id!=='X3A')
  views.push({id:'grille',photo:'IMG_3150',pose:[-180,-24,315,-5],captures:[]})
  result.views.push(views.at(-1))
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

async function touch(browser){
  const result=JSON.parse(fs.readFileSync(path.join(root,'views.json')))
  const page=await auditPage(browser,true,result.errors)
  const pose=[-107.8,-62.06,0,-22]
  await page.goto(url+'/afterlight?cam=X3C&q=performance&t=midday&pose='+pose)
  await page.waitForFunction(()=>window.__pilot?.frames>=2)
  const cdp=await page.context().newCDPSession(page)
  const stick=await page.locator('#stick').boundingBox()
  if(!stick||!stick.width)throw Error('no thumbstick')
  await page.evaluate(()=>{
    const a=window.__pilot
    window.trace=[]
    function sample(){
      const {player:p,world:w,camera:c}=a
      window.trace.push([a.frames,p.x,p.z,w.groundY(p.x,p.z),...c.position.toArray()])
      requestAnimationFrame(sample)
    }
    sample()
  })
  const legs=[]
  for(const forward of [true,false]){
    await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[
      {x:stick.x+stick.width/2,y:stick.y+stick.height*(forward ? .08 : .92)}]})
    await page.waitForFunction(f=>f?window.__pilot.player.z< -62.62:window.__pilot.player.z> -62.26,forward,{timeout:180000})
    await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
    legs.push(await page.evaluate(()=>window.trace.at(-1)))
  }
  result.touch={pose,stick,legs,trace:await page.evaluate(()=>window.trace)}
  write('views',result)
  await page.close()
}

async function main(){
  if(process.argv.includes('--check-entry')){
    const rows=JSON.parse(fs.readFileSync(path.join(root,'travel.json'))).edges
    const edge=id=>rows.find(e=>e.id===id)
    const assert=require('node:assert/strict')
    assert.equal(edge('island').forward.status,'stopped','gatehouse')
    for(const leg of ['forward','reverse']){
      assert.equal(edge('exit')[leg].status,'reached','raised exit')
      assert.equal(edge('entry')[leg].status,'stopped','lowered entry '+leg)
    }
    return
  }
  if(!process.env.NORTH_OUTPUT) throw Error('Set NORTH_OUTPUT to a scratch directory')
  const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE})
  try{
    const page=await auditPage(browser,false,errors)
    await page.goto(url+'/afterlight?cam=H1&q=performance&t=midday')
    await page.waitForFunction(()=>window.__pilot?.frames>=2)
    await pilotViews(page)
    await garden(page)
    await travel(page)
    await page.close()
    await base(browser)
    await touch(browser)
  }finally{await browser.close()}
}

async function garden(page){
  const result=JSON.parse(fs.readFileSync(path.join(root,'views.json')))
  const v={id:'garden',photo:'IMG_3170',pose:[-161,25.5,150,-8],captures:[]}
  const data=await page.evaluate(async ([x,z,yaw,pitch])=>{
    const a=window.__pilot
    if(!a.world.walkable(x,z))return null
    a.goHero({x,z,yaw,pitch,photo:'IMG_3170'})
    await new Promise(resolve=>requestAnimationFrame(resolve))
    const c=a.camera
    return {encoded:document.querySelector('#view').toDataURL('image/jpeg',.87),
      camera:{position:c.position.toArray(),yaw:-c.rotation.y*180/Math.PI,pitch:c.rotation.x*180/Math.PI,
        fov:c.fov,light:a.store.value.time,tier:a.store.value.quality,region:a.region,walkable:true}}
  },v.pose)
  if(!data)return
  if(!cameraMatches(v.pose,data.camera))throw Error('garden mismatch')
  const file='garden-golden.jpg'
  const bytes=Buffer.from(data.encoded.split(',')[1],'base64')
  fs.writeFileSync(path.join(dir,file),bytes)
  v.captures.push({mode:'afterlight',camera:data.camera,file,sha256:hash(bytes)})
  result.views.push(v)
  write('views',result)
}

async function survey(page){
  return page.evaluate(async()=>{
    const THREE=await import('/node_modules/three/build/three.module.js')
    const w=window.__pilot.world
    w.group.updateMatrixWorld(true)
    const meshes=[],catalogue={}
    const label=o=>o.parent.name+'/'+o.name
    w.group.traverse(o=>{
      if(!o.isMesh)return
      const g=o.geometry
      if(!g.boundingBox)g.computeBoundingBox()
      const box=g.boundingBox.clone().applyMatrix4(o.matrixWorld)
      if(box.max.x< -235||box.min.x> -80||box.min.z>37||box.max.z< -95)return
      const id=label(o)
      catalogue[id]=(catalogue[id]||0)+1
      if(!o.isInstancedMesh)meshes.push(o)
    })
    const supports=[[-107.8,-61.9],[-107.8,-62.43],[-93,-64.5],[-96,-78.8],[-87.74,-82.37],[-113.2,-65.6]].map(([x,z])=>{
      const ground=w.groundY(x,z)
      const ray=new THREE.Raycaster(new THREE.Vector3(x,ground+1.5,z),new THREE.Vector3(0,-1,0),0,3)
      return {x,z,ground,hits:ray.intersectObjects(meshes,false).slice(0,8).map(h=>[label(h.object),h.point.y])}
    })
    return {catalogue,supports}
  })
}

if(require.main===module)main().catch(e=>{console.error(e);process.exitCode=1})
