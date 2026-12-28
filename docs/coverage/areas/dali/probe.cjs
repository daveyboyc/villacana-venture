// Run from repository root with Vite on 4558 and D's area JSON available.
const fs = require('node:fs')
const path = require('node:path')
const {chromium} = require('playwright')
const {cameraMatches} = require('../../../../scripts/coverage/views.cjs')
const url = process.env.PILOT_BASE || 'http://localhost:4558'
const root = process.env.DALI_OUTPUT || __dirname
const dir = path.join(root,'captures')
if(process.env.DALI_OUTPUT)fs.mkdirSync(dir,{recursive:true})
const write = (name,data) => fs.writeFileSync(path.join(root,name+'.json'), JSON.stringify(data,null,2)+'\n')
const hash = bytes => require('node:crypto').createHash('sha256').update(bytes).digest('hex')
const desktop = {width:840,height:480}
const errors = []
async function pilotViews(page,result) {
  const cams=await page.evaluate(async()=>{
    const {HEROES}=await import('/src/pilot/area.ts')
    const {coastViews}=await import('/src/pilot/areas/P2/views.ts')
    const {jorgeViews}=await import('/src/pilot/areas/J2/views.ts')
    const {point}=await import('/src/pilot/areas/W1/plan.ts')
    const {street}=await import('/src/pilot/areas/D2/plan.ts')
    const {at}=await import('/src/pilot/areas/W2/plan.ts')
    const region=window.__pilot.region
    if(region==='coast')return coastViews.filter(v=>['P2','P2A','L3'].includes(v.id))
    if(region==='jorge')return jorgeViews.filter(v=>v.id==='J2A')
    const cams=['H1','H9','H2','H12','H11','H6','D2','D2R','D2E'].map(id=>HEROES.find(h=>h.id===id))
    for(const [id,photo,[x,z],yaw,pitch] of [
      ['north','IMG_2270',street(1),334,-8],
      ['apron','IMG_2266',point(12,0),239,-17],
      ['strip','IMG_2267',point(10,0),334,-9],
      ['low','IMG_2552',at(2.1,3.5),154,-42],
      ['south','IMG_2277',street(46),154,-9],
    ])cams.push({id,photo,x,z,yaw,pitch})
    return cams
  })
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
  const d = JSON.parse(fs.readFileSync('layout-checks.local/coverage/dali.json'))
  const edges=d.records.filter(r=>r.category==='edge')
  const result=await page.evaluate(async edges=>{
    const {world,player}=window.__pilot
    const {point}=await import('/src/pilot/areas/W1/plan.ts')
    const {street}=await import('/src/pilot/areas/D2/plan.ts')
    const {at}=await import('/src/pilot/areas/W2/plan.ts')
    const {at:jorge}=await import('/src/pilot/areas/J2/views.ts')
    const routes=edges.map(e=>[e.id,...e.points])
    routes.push(
      ['loira',[-227.6,1.98],[-234.59,-3.34]],['plateau',[-211,27],[-199,53]],
      ['arch',[-203,66],[-193.09,60.69]],['north',street(0),street(-8)],
      ['apron',point(12,0),point(0,0)],['aisle',street(0),street(46.1)],
      ['west',street(0,-1.4),street(46.1,-1.4)],['east',street(0,1.4),street(46.1,1.4)],
      ['hedge',street(20),street(20,-4)],['bays',street(20),street(20,6)],
      ['eva',street(46.1),at(5)],['ramp',at(2.1),at(2.1,4.8)],['south',street(46.1),street(55)],
      ['patricia-path',at(2.1,4.8),[-152.6,155.17]],['patricia-ramp',[-154.9,156.2],[-150,154]],
      ['jorge',jorge(5,0),jorge(-4,0)],['jorge-axis',jorge(5,0),jorge(0,0)],
      ['arcade',[-120.92,216.71],[-94.2,200]],['approach',[-120.92,216.71],[-127.2,220]],
      ['turn',[-120.7,230],[-127.2,220]],['mesh',[-120.7,230],[-120,236]],
      ['paseo',[-125.6,234.7],[-117.9,239.9]])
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
  },edges)
  const runtime=await survey(page)
  return {edges:result,runtime}
}

async function auditPage(browser,touch,findings){
  const page=await browser.newPage({viewport:desktop,hasTouch:touch,isMobile:touch})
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
  const views=result.views.filter(v=>!v.id.startsWith('H'))
  views.push({id:'arch',photo:'IMG_2478',pose:[-197,64,60,-15],captures:[]})
  result.views.push(views.at(-1))
  views.push({id:'patricia',photo:'IMG_2701',pose:[-157,157,60,-13],captures:[]})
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

async function main(){
  if(process.argv.includes('--check'))return check()
  if(!process.env.DALI_OUTPUT) throw Error('Set DALI_OUTPUT to a scratch directory')
  inventory()
  if(process.argv.includes('--inventory'))return
  const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE})
  try{
    if(process.argv.includes("--threshold"))return await threshold(browser)
    const result={version:1,browser:browser.version(),desktop,dpr:1,errors,views:[]}
    const regions={}
    for(const cam of ['D2','P2','J2A']){
      const page=await auditPage(browser,false,errors)
      await page.goto(url+'/afterlight?cam='+cam+'&q=performance&t=midday')
      await page.waitForFunction(()=>window.__pilot?.frames>=2)
      await pilotViews(page,result)
      regions[await page.evaluate(()=>window.__pilot.region)]=await travel(page)
      write('traces',{version:1,regions})
      await page.close()
    }
    await base(browser)
    await threshold(browser)
  }finally{await browser.close()}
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
      if(box.max.x< -235||box.min.x> -90||box.min.z>242||box.max.z< -5)return
      const id=label(o)
      catalogue[id]=(catalogue[id]||0)+1
      if(!o.isInstancedMesh)meshes.push(o)
    })
    const {street}=await import('/src/pilot/areas/D2/plan.ts')
    const supports=[street(-8),street(0),street(20),street(46),street(55),[-120.92,216.71],[-124,232.87]].map(([x,z])=>{
      const ground=w.groundY(x,z)
      const ray=new THREE.Raycaster(new THREE.Vector3(x,ground+1.5,z),new THREE.Vector3(0,-1,0),0,3)
      return {x,z,ground,hits:ray.intersectObjects(meshes,false).slice(0,8).map(h=>[label(h.object),h.point.y])}
    })
    return {catalogue,supports}
  })
}

if(require.main===module)main().catch(e=>{console.error(e);process.exitCode=1})

// Keep D observations intact. Index embedded objects separately, since a
// container may have a D row while its individual fittings do not.
function inventory() {
  const {problems,walk,profiles,gaps,...d}=JSON.parse(fs.readFileSync('layout-checks.local/coverage/dali.json'))
  if (!d.valid || d.summaries[0].area!=='dali') throw Error('Invalid D input')
  const ids=new Set(d.records.filter(r=>['feature','authored'].includes(r.category)).map(r=>r.sourceId))
  const extra=[]
  function scan(value,file,pointer=''){
    if(!value||typeof value!=='object')return
    if(value.id && !ids.has(value.id) && (file!=='door_sills'||value.id.includes('dali')))
      extra.push({file,pointer,id:value.id})
    for(const [key,child] of Object.entries(value))scan(child,file,pointer+'/'+key)
  }
  for(const file of ['dali_car_park_details','dali_cervantes','dali_cervantes_threshold','dali_coastal_patios',
    'dali_frontages','dali_street','dali_strip_levels','door_sills','coastal_gate','south_pool_passage'])
    scan(require('../../../../data/'+file+'.json'),file)
  const {parkedCars,lawnBollards,westTreeScreen,cctvPost,seawardEnd}=require('../../../../data/dali_car_park_details.json')
  const {lanterns}=require('../../../../data/dali_street.json')
  const {buildings}=require('../../../../public/map/skeleton.json')
  const parts=buildings.filter(b=>ids.has('building:'+b.id)).map(({id,floors})=>({id,floors}))
  const gate=walk.edges.find(e=>e.id==='walk:dali-gate')
  const supplement={parts,extra,parkedCars,lawnBollards,westTreeScreen,cctvPost,seawardEnd,lanterns,gate}
  fs.writeFileSync(path.join(root,'inventory.json'),JSON.stringify({...d,supplement})+'\n')
}

// Follow the discontinuity in "approach" along the shared passage axis.
// Isolate this second pass so the route and original images stay reproducible.
async function threshold(browser){
  const result=JSON.parse(fs.readFileSync(path.join(root,'views.json')))
  const data=JSON.parse(fs.readFileSync(path.join(root,'traces.json')))
  const page=await auditPage(browser,false,result.errors)
  const pose=[-120.92,216.71,238,-36]
  await page.goto(url+'/afterlight?cam=L3&q=performance&t=midday&pose='+pose)
  await page.waitForFunction(()=>window.__pilot?.frames>=2)
  const {profile,camera,encoded}=await page.evaluate(async()=>{
    const {passageAt}=await import('/src/south-pool-passage.ts')
    const {Raycaster,Vector3}=await import('/node_modules/three/build/three.module.js')
    const a=window.__pilot,w=a.world
    const profile=[]
    w.group.updateMatrixWorld(true)
    for(const q of [-.2,0,.2]){
      for(const t of [9.8,10,10.15,10.19,10.2,10.21,10.25,10.4,10.6]){
        const [x,z]=passageAt(-t,q)
        const ray=new Raycaster(new Vector3(x,1.5,z),new Vector3(0,-1,0),0,2)
        const hits=ray.intersectObject(w.group,true).slice(0,8).map(h=>[h.object.name,h.point.y])
        profile.push({t,q,x,z,walkable:w.walkable(x,z),ground:w.groundY(x,z),hits})
      }
    }
    await new Promise(r=>requestAnimationFrame(r))
    const c=a.camera
    return {profile,encoded:document.querySelector('#view').toDataURL('image/jpeg',.87),
      camera:{position:c.position.toArray(),yaw:-c.rotation.y*180/Math.PI,pitch:c.rotation.x*180/Math.PI,
        fov:c.fov,light:a.store.value.time,tier:a.store.value.quality,region:a.region,walkable:w.walkable(a.player.x,a.player.z)}}
  })
  if(!cameraMatches(pose,camera))throw Error('threshold fallback '+JSON.stringify(camera))
  const file='threshold-midday.jpg'
  const bytes=Buffer.from(encoded.split(',')[1],'base64')
  fs.writeFileSync(path.join(dir,file),bytes)
  data.regions.coast.threshold=profile
  result.views=result.views.filter(v=>v.id!=='threshold')
  result.views.push({id:'threshold',photo:'IMG_2986',pose,captures:[{mode:'afterlight',camera,file,sha256:hash(bytes)}]})
  write('traces',data)
  write('views',result)
  await page.close()
}

// These assertions describe the reported baseline. They must change on repair.
function check(){
  const assert=require('node:assert/strict')
  const load=name=>JSON.parse(fs.readFileSync(path.join(root,name+'.json')))
  const {regions}=load('traces')
  const {records}=load('inventory')
  const {views,errors}=load('views')
  assert.deepEqual(errors,[])
  for(const v of views)for(const capture of v.captures){
    assert.equal(hash(fs.readFileSync(path.join(dir,capture.file))),capture.sha256)
    assert.ok(cameraMatches(v.pose,capture.camera),v.id)
  }
  for(const region of Object.values(regions)){
    const ids=new Set(region.edges.map(e=>e.id))
    for(const e of records.filter(r=>r.category==='edge'))assert.ok(ids.has(e.id),e.id)
  }
  const edge=(name,id)=>regions[name].edges.find(e=>e.id===id)
  for(const q of [-.2,0,.2]){
    const at=t=>regions.coast.threshold.find(row=>row.q===q&&row.t===t)
    assert.ok(at(10.21).ground-at(10.19).ground>.25)
    assert.equal(at(10.19).hits[0][0],"dali-ramp")
    assert.equal(at(10.21).hits[0][0],"dali-coastal-parking-end")
  }
  for(const leg of ['forward','reverse']){
    for(const id of ['aisle','east','west','apron','ramp'])assert.equal(edge('elena',id)[leg].status,'reached')
    assert.equal(edge('coast','mesh')[leg].status,'stopped')
    assert.ok(edge('coast','approach')[leg].worst>.25)
    assert.ok(edge('coast','arcade')[leg].worst<.01)
  }
  for(const id of ['north','south','patricia-path','hedge']){
    assert.equal(edge('elena',id).forward.status,'stopped')
    assert.equal(edge('elena',id).back.status,'reached')
  }
}
