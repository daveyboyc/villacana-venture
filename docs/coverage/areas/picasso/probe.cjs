// Run from repository root with Vite on 4561 and D's area JSON available.
const fs = require('node:fs')
const path = require('node:path')
const {chromium} = require('playwright')
const {cameraMatches} = require('../../../../scripts/coverage/views.cjs')
const url = process.env.PILOT_BASE || 'http://localhost:4561'
const root = process.env.PICASSO_OUTPUT || __dirname
const dir = path.join(root,'captures')
if(process.env.PICASSO_OUTPUT)fs.mkdirSync(dir,{recursive:true})
const write = (name,data) => fs.writeFileSync(path.join(root,name+'.json'), JSON.stringify(data,null,name==='traces'?0:2)+'\n')
const hash = bytes => require('node:crypto').createHash('sha256').update(bytes).digest('hex')
const desktop = {width:840,height:480}
const errors = []
async function pilotViews(page,result) {
  const cams=await page.evaluate(async()=>{
    const {HEROES}=await import('/src/pilot/area.ts')
    const {x3Views}=await import('/src/pilot/areas/X3/views.ts')
    const cams=['H1','H9','H2','H12','H11','H6'].map(id=>HEROES.find(h=>h.id===id))
    cams.push(...x3Views.filter(v=>v.id!=='X3L'))
    for(const [id,photo,x,z,yaw,pitch] of [
      ['corner','IMG_3202',-81.9,15,271,-17],
      ['upper',null,-100.14,-23.94,329,-37],
      ['west','IMG_3196',-98,-20.35,240,-12],
      ['lower',null,-78.62,12.13,329,-31],
      ['beyond','IMG_2613',27.6,98.1,137,-26],
    ])cams.push({id,photo,x,z,yaw,pitch})
    return cams
  })
  for (const light of ['midday','golden']){
    if(light==='golden') await page.selectOption('#s-time','golden',{force:true})
    for(const h of cams){
      if(light==='golden' && !['X3A','X3B','X3C','X3H','X3K','corner'].includes(h.id))continue
      if(result.views.find(v=>v.id===h.id)?.captures.some(c=>c.camera.light===light))continue
      const {id,x,z,yaw,pitch,photo}=h
      const data=await page.evaluate(h=>{
        const a=window.__pilot
        if(!a.world.walkable(h.x,h.z)&&!h.label) return null
        if(h.photo)a.goHero(h)
        else a.player.teleport(h.x,h.z,h.yaw,h.pitch)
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
  const d = JSON.parse(fs.readFileSync('layout-checks.local/coverage/picasso.json'))
  const edges=d.records.filter(r=>r.category==='edge')
  const {X3_WAYPOINTS}=require('../../../../scripts/pilot_X3_route.cjs')
  const result=await page.evaluate(async ({edges,path})=>{
    const {world,player}=window.__pilot
    const {servicePt:s,beachPt:b,PICASSO_ACCESS_PTS:p,BEACH_BOLLARD}=await import('/src/pilot/areas/X3/plan.ts')
    const routes=edges.map(e=>[e.id,...e.points])
    const steps=path.map(v=>[v.x,v.z])
    routes.push(
      ['boom',[-107.7,-60.4],[-107.7,-64.5]],['exit',[-93.2,-62],[-93.2,-68]],
      ['west-north',p[0],[-78.21,12.83]],['west-south',[-78.21,12.83],p[1]],['office',p[1],p[2]],
      ['juan',p[0],[-128,-57]],['entrance',[-107.8,-61.9],p[0]],['bolivia',[-91.5,-77.5],[-87.74,-82.37]],
      ['upper',[-100.14,-23.94],[-102.35,-27.63]],['lower',[-78.62,12.13],[-80.93,8.27]],
      ['patio',[-100.14,-23.94],[-104,-21]],['garden',[-56,21.5],[-50,34]],['bed',[-56,21.5],[-37,37]],
      ['wall',s(-52,4),s(-52,-4)],['yard',[-48.5,20.8],[-40,20]],['booth',[-107.8,-61.9],[-100,-66]],
      ['car',[-49.2,19.2],[-46.8,25.6]],['hotel',[-31.5,26.5],[-26,22]],
      ['footway',s(1,1),s(24,1)],['beach-path',b(1,-2),b(35,-2)],['bollard',b(33,0),BEACH_BOLLARD],
      ['drain',steps.at(-1),b(37,0)],['paseo',b(37,0),b(43,0)],['turn',b(37,0),b(37,-8)],
      ...path.slice(1).map((w,i)=>[w.id,steps[i],steps[i+1]]))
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
    const tour=[]
    const whole=steps.concat(steps.slice(0,-1).reverse())
    for(let i=1;i<whole.length;i++){
      const leg=run(whole[i-1],whole[i],i>1)
      tour.push(leg)
      if(leg.status!=='reached')break
    }
    const tests=routes.map(([id,a,b])=>{
      const forward=run(a,b)
      const back=forward.samples&&run(b,a,true)
      return {id,a,b,forward,back,reverse:run(b,a)}
    })
    return {tour,tests}
  },{edges,path:X3_WAYPOINTS})
  const runtime=await survey(page)
  return {edges:result.tests,tour:result.tour,runtime}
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
  if(!process.env.PICASSO_OUTPUT) throw Error('Set PICASSO_OUTPUT to a scratch directory')
  // An isolated camera/travel replay cannot replace a validated D inventory.
  if(process.argv.includes('--observations-only')){
    if(process.argv.includes('--inventory'))throw Error('Use normal D validation for inventory output.')
    const saved=JSON.parse(fs.readFileSync(path.join(__dirname,'inventory.json')))
    const report=JSON.parse(fs.readFileSync('layout-checks.local/coverage/picasso.json'))
    if(!saved.valid || JSON.stringify(report.records)!==JSON.stringify(saved.records))
      throw Error('Picasso source records changed. Refresh D before replay.')
  }else inventory()
  if(process.argv.includes('--inventory'))return
  const browser=await chromium.launch({timeout:600000,executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE})
  try{
    if(process.argv.includes('--joins'))return await joins(browser)
    if(process.argv.includes('--base'))return await base(browser)
    const result={version:1,browser:browser.version(),desktop,dpr:1,errors,views:[]}
    if(process.argv.includes('--resume'))result.views=JSON.parse(fs.readFileSync(path.join(root,'views.json'))).views
    const regions={}
    for(const cam of ['X3A']){
      const page=await auditPage(browser,false,errors)
      await page.goto(url+'/afterlight?cam='+cam+'&q=performance&t=midday&hud=0')
      await page.waitForFunction(()=>window.__pilot?.frames>=2)
      regions[await page.evaluate(()=>window.__pilot.region)]=await travel(page)
      write('traces',{version:1,regions})
      await pilotViews(page,result)
      await page.close()
    }
    await joins(browser)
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
      if(box.max.x< -125||box.min.x>36||box.min.z>103||box.max.z< -86)return
      const id=label(o)
      catalogue[id]=(catalogue[id]||0)+1
      if(!o.isInstancedMesh)meshes.push(o)
    })
    const supports=[[-100.14,-23.94],[-101.4,-26],[-78.62,12.13],[-80,10],[26.2,93.6],[27.9,95.75],[30,98],[-56,21.5]].map(([x,z])=>{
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
  const {problems,walk,profiles,gaps,...d}=JSON.parse(fs.readFileSync('layout-checks.local/coverage/picasso.json'))
  if (!d.valid || d.summaries[0].area!=='picasso') throw Error('Invalid D input')
  const ids=new Set(d.records.filter(r=>['feature','authored'].includes(r.category)).map(r=>r.sourceId))
  const extra=[]
  function scan(value,file,pointer=''){
    if(!value||typeof value!=='object')return
    if(value.id && !ids.has(value.id))
      extra.push({file,pointer,id:value.id})
    for(const [key,child] of Object.entries(value))scan(child,file,pointer+'/'+key)
  }
  const sources={}
  for(const file of fs.readdirSync('data').filter(f=>f.includes('picasso')&&f.endsWith('.json')).sort()){
    const value=require('../../../../data/'+file)
    scan(value,file)
    sources[file]=value
  }
  const {buildings}=require('../../../../public/map/skeleton.json')
  const parts=buildings.filter(b=>ids.has('building:'+b.id)).map(({id,floors})=>({id,floors}))
  const walls=JSON.parse(require('node:child_process').execFileSync('python3',
    ['scripts/audit_wall_candidates.py','--area','picasso','--json'],{encoding:'utf8'})).areas.find(a=>a.areaId==='picasso')
  const evidence={}
  for(const [file,field] of Object.entries({photo_requests:'requests',evidence_requests:'requests',
    discrepancies:'discrepancies',levels_survey:'items',confidence:'gaps'})){
    evidence[file]=require('../../../../data/'+file+'.json')[field].filter(r=>r.id?.includes('picasso'))
  }
  const supplement={parts,extra,sources,walls,evidence}
  fs.writeFileSync(path.join(root,'inventory.json'),JSON.stringify({...d,supplement})+'\n')
}

// These assertions describe the reported baseline. They must change on repair.
function check(){
  const assert=require('node:assert/strict')
  const load=name=>JSON.parse(fs.readFileSync(path.join(root,name+'.json')))
  const {regions,network}=load('traces')
  const {records,valid}=load('inventory')
  assert.equal(valid,true,'Saved D report was invalid')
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
  const {tour,edges}=regions.elena
  assert.equal(tour.length,52)
  assert.ok(tour.every(step=>step.status==='reached'))
  const edge=id=>edges.find(e=>e.id===id)
  for(const way of ['forward','reverse']){
    for(const e of edges.filter(e=>e.id.startsWith('walk:path-segment:')))
      assert.equal(e[way].status,'reached',e.id)
    assert.equal(edge('exit')[way].status,'reached')
    assert.equal(edge('wall')[way].status,'stopped')
    // Regression witness. A repair should block the closed entry in both directions.
    assert.equal(edge('boom')[way].status,'reached')
    const z=edge('boom')[way].samples.map(p=>p[1])
    assert.ok(Math.min(...z)< -62.658&&Math.max(...z)> -62.658)
  }
  assert.equal(edge('booth').forward.status,'stopped')
  assert.equal(edge('booth').back.status,'reached')
  assert.equal(edge('footway').forward.status,'stopped')
  assert.deepEqual(network.errors,[])
  const arm=network.booms[1]
  assert.ok(arm.ok&&arm.hits[0][1]-arm.ground>.9)
  const gap=network.upper.map(u=>u.profile[3].hits[0][1]-u.profile[3].ground)
  assert.ok(gap[0]>.18&&gap[1]<.01)
  assert.ok(network.footway.slice(14).every(r=>!r.walk.some(Boolean)))
  for(const id of ['walk:picasso','walk:promenade']){
    const pair=network.runs.filter(r=>r.name===id)
    assert.equal(pair.length,2)
    assert.ok(pair.every(t=>t.reached&&t.transitions.length===1))
  }
  assert.equal(views.length,22)
  for(const v of views.filter(v=>!v.id.startsWith('H'))){
    for(const mode of ['afterlight','layout','details'])
      assert.ok(v.captures.some(c=>c.mode===mode),v.id)
  }
  console.log('Z07 baseline reproduced, including passage through the lowered entry arm.')
}


// Replay both public crossings in the production world builders without
// rendering. Use the same Player and join math as scripts/pilot_joins.cjs.
async function joins(browser){
  const data=JSON.parse(fs.readFileSync(path.join(root,'traces.json')))
  const page=await auditPage(browser,false,errors)
  await page.goto(url+'/map/skeleton.json')
  data.network=await page.evaluate(async edges=>{
        const {Scene}=await import('/node_modules/three/build/three.module.js')
        const {joins,onJoin,crossing}=await import('/src/pilot/joins.ts')
        const {toWorld}=await import('/src/pilot/util/geom.ts')
        const {Player}=await import('/src/pilot/camera/player.ts')
        const {PRESETS}=await import('/src/pilot/config.ts')
        const {buildWorld}=await import('/src/pilot/scene/world.ts')
        const {buildEva}=await import('/src/pilot/areas/E2/index.ts')
        const {buildCoast}=await import('/src/pilot/areas/P2/index.ts')
        const worlds={
          elena:await buildWorld(new Scene(),()=>{},PRESETS.performance),
          eva:await buildEva(new Scene()),
          coast:await buildCoast(new Scene())
        }
        const round=v=>+v.toFixed(4)
        for(const [id,b] of Object.entries(worlds)){
          const own=b.walkable
          b.walkable=(x,z)=>own(x,z)||onJoin(id,x,z)
        }
        const paths=[],runs=[]
        for(const e of edges.filter(e=>e.kind==='path-segment')){
          const [[x,z],[X,Z]]=e.points,n=Math.ceil(Math.hypot(X-x,Z-z)*10)
          const spans=[]
          for(let i=0;i<=n;i++){
            const p=[x+(X-x)*i/n,z+(Z-z)*i/n]
            const open=Object.keys(worlds).filter(r=>worlds[r].walkable(...p)).join('+')
            if(!i||spans.at(-1).open!==open)spans.push({open,from:p.map(round),count:0})
            spans.at(-1).to=p.map(round)
            spans.at(-1).count++
          }
          paths.push({id:e.id,spans})
        }
        function run(name,region,...points){
          const initial=points[0]
          const env={
            walkable:(x,z)=>worlds[region].walkable(x,z),
            groundY:(x,z)=>worlds[region].groundY(x,z),
            slide:(x,z)=>worlds[region].slide?.(x,z)
          }
          if(!env.walkable(...initial))return runs.push({name,initial,blockedStart:true})
          const p=new Player(env)
          p.teleport(...initial,0,-10)
          let completed=0
          for(const direction of ['out','back']){
            const targets=direction==='out'?points.slice(1):points.slice(0,Math.min(completed+1,points.length-1)).reverse()
            const trace=[],transitions=[]
            let worst=0,last=env.groundY(p.x,p.z),reached=true
            for(const [X,Z] of targets){
              for(let i=0;i<1300;i++){
                const {x,z}=p
                const change=crossing(region,x,z)
                if(change){
                  const from=region,y=env.groundY(x,z)
                  region=change.to
                  transitions.push({from,region,x,z,y,next:env.groundY(...change.spot)})
                  p.teleport(...change.spot,p.yaw*180/Math.PI,-10)
                }
                const y=env.groundY(p.x,p.z)
                trace.push([region,...[p.x,p.z,y,p.y].map(round)])
                worst=Math.max(worst,Math.abs(y-last))
                last=y
                if(Math.hypot(X-p.x,Z-p.z)<.08)break
                p.yaw=Math.atan2(X-p.x,p.z-Z)
                p.update(.05,{move:{x:0,y:1},lookDX:0,lookDY:0,crouch:false,run:false},0)
                if(i>6&&Math.hypot(x-p.x,z-p.z)<.0001)break
              }
              if(Math.hypot(X-p.x,Z-p.z)>=.08){reached=false;break}
              if(direction==='out')completed++
            }
            runs.push({name,direction,targets,reached,worst,transitions,trace})
          }
        }

        const {PARKED_CARS,servicePt,beachPt}=await import('/src/pilot/areas/X3/plan.ts')
        for(const [i,name] of [[1,'walk:picasso'],[4,'walk:promenade']]){
          const j=joins[i]
          run(name,j.a,toWorld(j.frame,j.cross-1.5,0),toWorld(j.frame,j.cross+1.5,0))
        }
        run('closed-entry','elena',[-107.7,-60.4],[-107.7,-64.5])
        run('raised-exit','elena',[-93.2,-62],[-93.2,-68])
        run('Juan Gris','elena',[-121.87,-60.35],[-130,-55.5])
        run('island','elena',[-49.2,19.2],[-55.9,10.8])
        run('service-kerb','elena',servicePt(6,4),servicePt(6,-2))
        run('service-approach','elena',servicePt(6,4),servicePt(6,1))
        run('drain','elena',beachPt(32,0),beachPt(38,0))
        run('Eva link','elena',[-61.1,41.5],[-55.38,48.14],[-57.4088,49.329])
        run('pool-lawn-wall','elena',[11.15,77.85],[6,84])
        run('90miles','elena',[-2,63],[-11.607,66.363])
        run('courtyard','elena',[-56,21.5],[-50,34],[-43,43],[-37,48])
        run('west-retaining','elena',[-100.14,-23.94],[-91,-29])
        run('hotel-drive','elena',servicePt(-32,4),servicePt(-32,14))
        run('bin-door','elena',[-33.03,22.28],[-39.6,20.4])
        run('plaza-car-park','elena',[-54.820536,47.812115],[-61.1,41.5],[-78.21,12.83],[-74.34,10.44])
        const {Raycaster,Vector3}=await import('/node_modules/three/build/three.module.js')
        const world=worlds.elena
        world.group.updateMatrixWorld(true)
        // Entry pivot/rest line, offset arm centre and raised exit control.
        function support([x,z]){
          const ground=world.groundY(x,z)
          const ray=new Raycaster(new Vector3(x,ground+1.5,z),new Vector3(0,-1,0),0,2)
          const hits=ray.intersectObject(world.group,true).slice(0,8).map(h=>[h.object.name,h.point.y])
          return {x,z,ground,hits,ok:world.walkable(x,z)}
        }
        const booms=[[-107.705,-62.445],[-107.7,-62.658],[-93.2,-64.84]].map(support)
        const {frameFrom}=await import('/src/pilot/util/geom.ts')
        const frame=frameFrom([-100.66,-24.8],[-1.23,-2.06])
        const upper=[-.44,.44].map(q=>{
          run('upper '+q,'elena',toWorld(frame,-.5,q),toWorld(frame,3,q))
          return {q,profile:[.05,.4,.95,1.42,1.82,2.25].map(t=>({t,...support(toWorld(frame,t,q))}))}
        })
        const footway=[]
        for(let t=1;t<=25;t++)footway.push({t,walk:[.5,1,1.5,2,2.5].map(o=>world.walkable(...servicePt(t,o)))})
        return {paths,booms,PARKED_CARS,runs,upper,footway}
  },data.regions.elena.edges.filter(e=>e.id.startsWith('walk:path-segment:')).map(e=>({id:e.id,kind:'path-segment',points:[e.a,e.b]})))
  data.network.errors=errors
  write('traces',data)
  await page.close()
}
