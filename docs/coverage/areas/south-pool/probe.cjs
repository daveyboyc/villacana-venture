// Run from repository root with Vite on 4563 and D's area JSON available.
const fs = require('node:fs')
const path = require('node:path')
const {chromium} = require('playwright')
const {cameraMatches} = require('../../../../scripts/coverage/views.cjs')
const url = process.env.PILOT_BASE || 'http://localhost:4563'
const root = process.env.SOUTH_OUTPUT || __dirname
const dir = path.join(root,'captures')
if(process.env.SOUTH_OUTPUT)fs.mkdirSync(dir,{recursive:true})
const write = (name,data) => fs.writeFileSync(path.join(root,name+'.json'), JSON.stringify(data)+'\n')
const hash = bytes => require('node:crypto').createHash('sha256').update(bytes).digest('hex')
const desktop = {width:840,height:480}
const errors = []
async function pilotViews(page,result) {
  const cams=await page.evaluate(async()=>{
    const {HEROES}=await import('/src/pilot/area.ts')
    const {southViews}=await import('/src/pilot/areas/L3/views.ts')
    const {at}=await import('/src/pilot/areas/J2/views.ts')
    const region=window.__pilot.region
    const cross={id:region+'-join',x:at(39,region==='jorge'?0:6)[0],z:at(39,region==='jorge'?0:6)[1],yaw:region==='jorge'?150:330,pitch:-15}
    if(region==='coast')return [...southViews,cross,{id:'low',photo:'IMG_2978',x:-94.2,z:200,yaw:238,pitch:-45}]
    if(region==='jorge')return [cross]
    return ['H1','H9','H2','H12','H11','H6'].map(id=>HEROES.find(h=>h.id===id))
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
  const d = JSON.parse(fs.readFileSync('layout-checks.local/coverage/south-pool.json'))
  const edges=d.records.filter(r=>r.category==='edge')
  const result=await page.evaluate(async edges=>{
    const {world,player}=window.__pilot
    const {at}=await import('/src/pilot/areas/J2/views.ts')
    const {passageAt:p}=await import('/src/south-pool-passage.ts')
    const {poolLevelPoint}=await import('/src/pool-levels.ts')
    const {default:plan}=await import('/data/south_pool.json')
    const routes=edges.map(e=>[e.id,...e.points])
    if(window.__pilot.region==='coast'){
      routes.push(['arcade',p(-10,0),p(23.6,0)],['ramp-foot',p(-9,0),p(-13,0)],
        ['side',p(10,0),p(10,-6)],['gate',p(19,0),p(23,0)],
        ['water',[-83,189],[-89.74,188.06]],['mesh',[-77.05,200.78],[-77,210]],
        ['north-strip',[-104,171],[-104,162]],['east-house',[-77.05,200.78],[-74,190]],
        ['west-house',[-91,197],[-102,196]],['palm',at(39,6),[-109.4,173.3]],
        ['lawn',at(39,6),[-91,173]],['south',[-91,197],[-77.05,200.78]])
      const ring=[[-98,181],[-91,179],[-83,182],[-83,189],[-83,192],[-85,196],[-89,196],[-91,197],[-97,193],[-98,181]]
      const paths=[[at(39,6),ring[0]],[p(23.6,0),[-91.3,199.5],[-91,197]],ring,...plan.paths.map(r=>r.map(poolLevelPoint))]
      paths.forEach((r,i)=>r.slice(1).forEach((b,j)=>routes.push(['path-'+i+'-'+j,r[j],b])))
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
  if(!process.env.SOUTH_OUTPUT) throw Error('Set SOUTH_OUTPUT to a scratch directory')
  inventory()
  if(process.argv.includes('--inventory'))return
  const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE})
  try{
    if(process.argv.includes('--join')||process.argv.includes('--circuit'))return await crossing(browser)
    if(process.argv.includes('--base'))return await base(browser)
    const result={version:1,browser:browser.version(),desktop,dpr:1,errors,views:[]}
    const regions={}
    for(const cam of ['H1','L3','J2A']){
      const page=await auditPage(browser,false,errors)
      await page.goto(url+'/afterlight?cam='+cam+'&q=performance&t=midday')
      await page.waitForFunction(()=>window.__pilot?.frames>=2)
      await pilotViews(page,result)
      if(cam==='H1'){await page.close();continue}
      regions[await page.evaluate(()=>window.__pilot.region)]=await travel(page)
      write('traces',{version:1,regions})
      await page.close()
    }
    await base(browser)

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
      if(box.max.x< -128||box.min.x> -66||box.min.z>222||box.max.z<155)return
      const id=label(o)
      catalogue[id]=(catalogue[id]||0)+1
      if(!o.isInstancedMesh)meshes.push(o)
    })
    const supports=[[-91,197],[-83,189],[-94.2,200],[-104,171],[-107.1,208],[-120.92,216.71],[-102.705,177.843],[-104.209,175.247]].map(([x,z])=>{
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
  const {problems,walk,profiles,gaps,...d}=JSON.parse(fs.readFileSync('layout-checks.local/coverage/south-pool.json'))
  if (!d.valid || d.summaries[0].area!=='south-pool') throw Error('Invalid D input')
  const ids=new Set(d.records.filter(r=>['feature','authored'].includes(r.category)).map(r=>r.sourceId))
  const source={}
  for(const file of ['south_pool','south_pool_fronts','south_pool_passage'])
    source[file]=require('../../../../data/'+file+'.json')
  const {buildings}=require('../../../../public/map/skeleton.json')
  const parts=buildings.filter(b=>ids.has('building:'+b.id)).map(({id,floors})=>({id,floors}))
  const supplement={parts,source,walk}
  fs.writeFileSync(path.join(root,'inventory.json'),JSON.stringify({...d,supplement})+'\n')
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
  assert.equal(records.length,983)
  assert.equal(new Set(records.map(r=>r.id)).size,983)
  assert.equal(views.length,20)
  for(const v of views){
    if(v.id.startsWith('H'))continue
    assert.deepEqual(v.captures.map(c=>c.mode).slice(0,4),['afterlight','afterlight','layout','details'])
    assert.deepEqual(v.captures.slice(0,2).map(c=>c.camera.light),['midday','golden'])
  }
  const edge=id=>regions.coast.edges.find(e=>e.id===id)
  for(const direction of ['forward','reverse']){
    for(const id of ['arcade','gate','lawn','south','path-1-0','path-1-1'])
      assert.equal(edge(id)[direction].status,'reached',id)
    assert.ok(edge('arcade')[direction].worst<.005)
    assert.ok(edge('ramp-foot')[direction].worst>.25)
  }
  for(const id of ['water','mesh','side','east-house','west-house','north-strip']){
    assert.equal(edge(id).forward.status,'stopped',id)
    assert.equal(edge(id).back.status,'reached',id)
    assert.equal(edge(id).reverse.status,'no start',id)
  }
  assert.equal(edge('path-2-7').forward.status,'reached')
  assert.equal(edge('path-2-7').reverse.status,'stopped')
  const {crossing}=load('traces')
  assert.equal(load('traces').circuits.viaStrip.status,'returned')
  assert.equal(load('traces').circuits.viaL3P.status,'stalled')
  assert.deepEqual(crossing.errors,[])
  for(const leg of [crossing.forward,crossing.reverse]){
    assert.equal(leg.reason,'arrived')
    assert.ok(leg.defects.includes('transition'))
    assert.ok(leg.defects.includes('large-step'))
  }
}

// The short same-world tests deliberately cannot certify a change of region.
// Run B on a live W/S round trip as a separate observation on the same runtime.
async function crossing(browser){
  const {attempt}=require('../../../../scripts/coverage/walk-browser.cjs')
  const {classify}=require('../../../../scripts/coverage/walk.cjs')
  const page=await auditPage(browser,false,errors)
  const trials=await circuit(page)
  const data=JSON.parse(fs.readFileSync(path.join(root,"traces.json")))
  data.circuits=trials
  write("traces",data)
  if(process.argv.includes("--circuit"))return
  const edge=JSON.parse(fs.readFileSync(path.join(root,'inventory.json'))).records.find(r=>r.id==='walk:lawn')
  const {retreat,...out}=await attempt(page,url,edge,false,dir)
  const forward=classify(out,edge.access)
  const reverse=classify(retreat&&out.reason==='arrived'?{...retreat,continuedFromForward:true}:await attempt(page,url,edge,true,dir),edge.access)
  data.crossing={id:edge.id,browser:browser.version(),desktop,errors,forward,reverse}
  write('traces',data)
  console.log(forward.outcome,reverse.outcome)
  await page.close()
}

// Separate fixed-step physics check. Do not infer continuity between builds here.
async function circuit(page){
  await page.goto(url+'/map/skeleton.json')
  return page.evaluate(async()=>{
    const {Scene}=await import('/node_modules/three/build/three.module.js')
    const {buildCoast}=await import('/src/pilot/areas/P2/index.ts')
    const {Player}=await import('/src/pilot/camera/player.ts')
    const {passageAt:p}=await import('/src/south-pool-passage.ts')
    const {at}=await import('/src/pilot/areas/J2/views.ts')
    const w=await buildCoast(new Scene())
    const {onJoin}=await import('/src/pilot/joins.ts')
    let player=new Player(w)
    const paths={
      east:[p(-10,0),p(23.6,0),[-91.3,199.5],[-91,197],[-89,196],[-85,196],[-83,192],[-83,189],[-84.5,185],[-85.5,182],[-91,179],[-96,176],at(39,6)],
      viaL3P:[p(-10,0),p(23.6,0),[-91.3,199.5],[-91,197],[-89,196],[-85,196],[-83,192],[-83,189],[-84.5,185],[-85.5,182],[-91,179],[-91,173],at(39,6)],
      west:[[-91,197],[-95,193],[-96,191],[-96,186],[-97,183],[-91,179]],
      terrace:[[-77.05,200.78],[-73,187]],
      court:[p(10,0),p(10,-4)]
    }
    function follow(points){
      player.teleport(...points[0],0,0)
      const samples=[]
      for(const [tx,tz] of [...points.slice(1),...points.slice(0,-1).reverse()]){
        let best=Infinity,stall=0
        while(true){
          const {x,z}=player
          const d=Math.hypot(tx-x,tz-z)
          samples.push([x,z,w.groundY(x,z),tx,tz].map(v=>+v.toFixed(4)))
          if(d<.13)break
          if(d<best-.001){best=d;stall=0}
          else if(++stall>20)return {status:'stalled',samples}
          player.update(.05,{move:{x:0,y:1},lookDX:Math.atan2(tx-x,z-tz)-player.yaw,lookDY:0,run:false,crouch:false},0)
        }
      }
      return {status:'returned',samples}
    }
    const runs=Object.fromEntries(Object.entries(paths).map(([k,v])=>[k,{waypoints:v,...follow(v)}]))
    // Retest the same points with the linking strip applied as in pilot/main.ts.
    player=new Player({...w,walkable:(x,z)=>w.walkable(x,z)||onJoin('coast',x,z)})
    runs.viaStrip={waypoints:paths.viaL3P,...follow(paths.viaL3P)}
    return runs
  })
}
