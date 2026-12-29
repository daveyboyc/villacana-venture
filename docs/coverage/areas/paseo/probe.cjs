// Run from repository root with Vite on 4566 and D's area JSON available.
const fs = require('node:fs')
const path = require('node:path')
const {chromium} = require('playwright')
const {cameraMatches} = require('../../../../scripts/coverage/views.cjs')
const url = process.env.PILOT_BASE || 'http://localhost:4566'
const root = process.env.PASEO_OUTPUT || __dirname
const dir = path.join(root,'captures')
if(process.env.PASEO_OUTPUT)fs.mkdirSync(dir,{recursive:true})
const write = (name,data) => fs.writeFileSync(path.join(root,name+'.json'), JSON.stringify(data,null,2)+'\n')
const hash = bytes => require('node:crypto').createHash('sha256').update(bytes).digest('hex')
const desktop = {width:840,height:480}
const errors = []
async function pilotViews(page,result) {
  const cams=await page.evaluate(async()=>{
    const {HEROES}=await import('/src/pilot/area.ts')
    const {coastViews}=await import('/src/pilot/areas/P2/views.ts')
    if(window.__pilot.region!=='coast')return ['H1','H9','H2','H12','H11','H6'].map(id=>HEROES.find(h=>h.id===id))
    return [...coastViews.filter(v=>v.id.startsWith('P2')||['B3','B3D'].includes(v.id)),
      {id:'low',photo:'IMG_2354',x:-84.96,z:213.75,yaw:267,pitch:-44,fov:62},
      {id:'east',photo:'IMG_3064',x:28.87,z:96.28,yaw:83,pitch:-10,fov:62},
      {id:'ramp',photo:'IMG_2484',x:-11.64,z:142.62,yaw:45,pitch:-10,fov:62}]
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
  const d = JSON.parse(fs.readFileSync('layout-checks.local/coverage/paseo.json'))
  const edges=d.records.filter(r=>r.category==='edge')
  const result=await page.evaluate(async edges=>{
    const {world,player}=window.__pilot
    const {barrakaAccess}=await import('/src/barraka-boardwalk.ts')
    const {crossing}=await import('/src/pilot/joins.ts')
    const {beachGate}=await import('/src/seafront-fence.ts')
    const line=(await (await fetch('/map/skeleton.json')).json()).seafront.paseo.points
    const routes=edges.map(e=>[e.id,...e.points])
    const [x,z]=beachGate.at,[u,v]=beachGate.along
    routes.push(['Guillermo',[x+v*1.8,z-u*1.8],[x-v*1.8,z+u*1.8]],
      ['mesh',[-120.7,230],[-120,236]],['wall',line[13],[-89,210]],
      ['verge',line[13],[-81,218]],['inland',[-7.3,131.3],[-12,125]],
      ['Picasso',line[64],[23.7,90.4]],['SW',line[1],line[0]])
    const out=[[-125.1,233.5],[-122,236.6],...line.slice(1,65),...barrakaAccess.points]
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
    function loop(points){
      const legs=[]
      for(let i=1;i<points.length;i++){
        const leg=run(points[i-1],points[i],i!==1)
        legs.push(leg)
        if(leg.status!=='reached')break
      }
      return legs
    }
    const trip=loop([...out,...out.slice(0,-1).reverse()])
    const links=routes.map(([id,a,b])=>{
      const forward=run(a,b)
      const back=forward.samples&&run(b,a,true)
      const reverse=run(b,a)
      const transfers=[]
      for(const leg of [forward,reverse]){
        for(const [x,z] of leg.samples||[]){
          const join=crossing('coast',x,z)
          if(join){transfers.push({x,z,join});break}
        }
      }
      return {id,a,b,forward,back,reverse,transfers}
    })
    return {links,out,trip}
  },edges)
  const runtime=await survey(page)
  return {...result,runtime}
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
      window.setTarget=([x,z,yaw,pitch,fov],golden=false)=>{
        window.target={x,z,yaw:yaw*Math.PI/180,pitch:pitch*Math.PI/180,eye:1.62,fov,golden}
      }
      window.setTarget(pose)
      document.querySelector('iframe').src='/slice.html?view=overview&embedded=1&compare=roam&ao=0&debugScene=1&details='+(mode==='layout'?0:1)
    },{mode,pose:[...views[0].pose,62]})
    const frame=await (await page.waitForSelector('iframe')).contentFrame()
    await frame.waitForFunction(()=>document.querySelector('#scene')?.dataset.ready==='true'&&window.villacanaScene)
    const queue=views.map(v=>({id:v.id,mode,pose:[...v.pose,v.captures[0].camera.fov]}))
    if(mode==='details')queue.push({...queue[2],mode:'lighting'})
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
  if(process.argv.includes('--index'))return indexNames()
  if(!process.env.PASEO_OUTPUT) throw Error('Set PASEO_OUTPUT to a scratch directory')
  inventory()
  if(process.argv.includes('--inventory'))return
  const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE})
  try{
    const result={version:1,browser:browser.version(),desktop,dpr:1,errors,views:[]}
    const regions={}
    for(const cam of ['H1','P2']){
      const page=await auditPage(browser,false,errors)
      await page.goto(url+'/afterlight?cam='+cam+'&q=performance&t=midday')
      await page.waitForFunction(()=>window.__pilot?.frames>=2)
      await pilotViews(page,result)
      if(cam==='P2')regions.coast=await travel(page)
      write('traces',{version:1,regions})
      await page.close()
    }
    await base(browser)
    indexNames()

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
      const id=label(o)
      catalogue[id]=(catalogue[id]||0)+1
      if(!o.isInstancedMesh)meshes.push(o)
    })
    const line=(await (await fetch('/map/skeleton.json')).json()).seafront.paseo.points
    const supports=line.map(([x,z])=>{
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
  const {problems,walk,profiles,gaps,...d}=JSON.parse(fs.readFileSync('layout-checks.local/coverage/paseo.json'))
  if (!d.valid || d.summaries[0].area!=='paseo') throw Error('Invalid D input')
  const ids=new Set(d.records.filter(r=>['feature','authored'].includes(r.category)).map(r=>r.sourceId))
  const extra=[]
  function scan(value,file,pointer=''){
    if(!value||typeof value!=='object')return
    if(value.id && !ids.has(value.id))extra.push({file,pointer,id:value.id})
    for(const [key,child] of Object.entries(value))scan(child,file,pointer+'/'+key)
  }
  for(const file of ['paseo_details','paseo_wall','seafront_fence','coastal_gate','barraka_frontage','beach_verge'])
    scan(require('../../../../data/'+file+'.json'),file)
  const {buildings,seafront}=require('../../../../public/map/skeleton.json')
  const parts=buildings.filter(b=>ids.has('building:'+b.id)).map(({id,floors})=>({id,floors}))
  const crossings=walk.edges.filter(e=>['walk:dali-gate','walk:promenade'].includes(e.id))
  const supplement={parts,extra,crossings,paseo:seafront.paseo}
  fs.writeFileSync(path.join(root,'inventory.json'),JSON.stringify({...d,supplement})+'\n')
}

// Reproduce the observed defects and preserve their controls. Revisit after repair.
function check(){
  const assert=require('node:assert/strict')
  const load=name=>JSON.parse(fs.readFileSync(path.join(root,name+'.json')))
  const {records,supplement}=load('inventory')
  assert.deepEqual(supplement.coastNames.map(r=>r.id),records.filter(r=>r.category==='feature').map(r=>r.id))
  assert.equal(supplement.coastNames.filter(r=>r.candidates.length).length,66)
  const {views,errors}=load('views')
  assert.deepEqual(errors,[])
  for(const v of views){
    assert.equal(v.captures.length,v.id.startsWith('H')?1:v.id==='P2B'?5:4)
    for(const c of v.captures){
      assert.equal(hash(fs.readFileSync(path.join(dir,c.file))),c.sha256)
      assert.ok(cameraMatches(v.pose,c.camera),v.id)
    }
  }
  const {links,trip,out,runtime}=load('traces').regions.coast
  const edge=id=>links.find(e=>e.id===id)
  for(const r of records.filter(r=>r.category==='edge'))assert.ok(edge(r.id),r.id)
  for(const leg of ['forward','reverse']){
    const transfer=id=>supplement.crossings.find(e=>e.id===id)[leg]
    assert.ok(transfer('walk:promenade').worstStep>.5)
    const gate=transfer('walk:dali-gate')
    // The committed audit predates #675. Fresh recordings must stop at the leaf.
    if(path.resolve(root)===__dirname)assert.ok(gate.longestStride>1.8)
    else {
      assert.equal(gate.outcome,'blocked')
      assert.ok(gate.longestStride<=0.25)
      assert.ok(gate.trace.every(sample=>!sample.moving))
    }
    assert.equal(edge('walk:dali-gate')[leg].status,'stopped')
    assert.equal(edge('Guillermo')[leg].status,'stopped')
  }
  const {supports}=runtime
  for(const [id,leg,i] of [['paseo-east:5','forward',65],['paseo-west:1','reverse',0]]){
    const e=edge('walk:path-segment:'+id)
    assert.equal(e[leg].status,'stopped')
    assert.equal((leg==='forward'?e:edge('SW')).back.status,'reached')
    assert.equal(e[leg==='forward'?'reverse':'forward'].status,'no start')
    assert.ok(supports[i].hits.some(([mesh,y])=>mesh==='P2/paseo-stamped-walk'&&Math.abs(y-supports[i].ground)<.01))
  }
  for(const id of ['paseo-east:2','paseo-east:3']){
    const e=edge('walk:path-segment:'+id)
    assert.equal(e.forward.status,'reached')
    assert.equal(e.reverse.status,'reached')
  }
  assert.equal(trip.length,(out.length-1)*2)
  for(const leg of trip)assert.equal(leg.status,'reached')
}
// Optional offline join. Preserve unmatched features and avoid inferring
// visibility from a name or absence from batched geometry.
function indexNames(){
  const file=path.join(root,'inventory.json')
  const data=JSON.parse(fs.readFileSync(file))
  const runtime=JSON.parse(fs.readFileSync(path.join(root,'traces.json'))).regions.coast.runtime
  const labels=Object.keys(runtime.catalogue)
  data.supplement.coastNames=data.records.filter(r=>r.category==='feature').map(r=>{
    const part=r.sourceId.split(':').at(-1)
    const candidates=labels.filter(k=>k.split('/').includes(part))
    return {id:r.id,candidates}
  })
  console.log('Exact name candidates',data.supplement.coastNames.filter(r=>r.candidates.length).length)
  fs.writeFileSync(file,JSON.stringify(data)+'\n')
}
