// Run from repository root with Vite on 4567 and D's area JSON available.
const fs = require('node:fs')
const path = require('node:path')
const {chromium} = require('playwright')
const {cameraMatches} = require('../../../../scripts/coverage/views.cjs')
const url = process.env.PILOT_BASE || 'http://localhost:4567'
const root = process.env.ELENA_OUTPUT || __dirname
const dir = path.join(root,'images')
fs.mkdirSync(dir,{recursive:true})
const write = (name,data) => fs.writeFileSync(path.join(root,name+'.json'), JSON.stringify(data,null,2)+'\n')
const hash = bytes => require('node:crypto').createHash('sha256').update(bytes).digest('hex')
const desktop = {width:840,height:480}
const errors = []
async function pilotViews(page) {
  const cams = await page.evaluate(async()=>{
    const {HEROES}=await import('/src/pilot/area.ts')
    const cams='H1 H9 H2 H12 H11 H6 H7 H10 H14 H15 H21 H22'.split(' ').map(id=>HEROES.find(h=>h.id===id))
    for (const [id,photo,x,z,yaw,pitch] of [
      ['pier','IMG_2974',-154.115,39.102,339,-4],
      ['north','IMG_2686',-146.3,50.6,330,-8],
      ['west','IMG_2203',-162.7,43.02,60,-8],
      ['sill','IMG_2459',-153.56,38.15,240,-48],
      ['return','IMG_3169',-160.1,26.5,150,-8],
      ['note1','IMG_3173',-155.556,34.203,148.25,-4.38],
      ['note2','IMG_3173',-153.854,37.157,148.25,-4.38],
      ['note3','IMG_3167',-160.0161,23.6264,193.21,2.42],
      ['note4','IMG_3169',-157.44931,26.60137,174.5,-10.41],
      ['note5','IMG_3173',-155.28486,34.68078,180.58,-5.99],
      ['note6','IMG_3173',-155.19462,34.83998,179.4,-6],
    ]) cams.push({id,photo,x,z,yaw,pitch})
    return cams
  })
  const result={version:1,browser:page.context().browser().version(),desktop,dpr:1,errors,views:[]}
  for (const light of ['midday','golden']){
    if(light==='golden') await page.selectOption('#s-time','golden',{force:true})
    for(const h of cams){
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
  const d = JSON.parse(fs.readFileSync('layout-checks.local/coverage/elena.json'))
  const edges=d.records.filter(r=>r.category==='edge')
  const result=await page.evaluate(async({edges})=>{
    const {world,player}=window.__pilot
    const {point}=await import('/src/pilot/areas/W1/plan.ts')
    const {WALK,WALK_COURT,LANES}=await import('/src/pilot/scene/site.ts')
    const {toWorld}=await import('/src/pilot/util/geom.ts')
    const at=(s,c=0)=>toWorld(WALK,s,c)
    const [n,j]=LANES.find(l=>l.id==='elena-north').pts
    const [k,,,...south]=LANES.find(l=>l.id==='elena-south').pts
    const routes=edges.map(e=>[e.id,...e.points])
    routes.push(
      ['north',n,j],['gate',[-160.1,26.5],[-157.55,31.29]],
      ['water',n,[-176.66,20.09]],['junction',j,k],
      ['south',k,[-141.24,77.9]],['pergola',[-139.15,81.9],south[0]],
      ['garden',[-147.64,48.56],[-144.42,46.84]],
      ['tunnel',at(-1),at(WALK_COURT.a1-.6)],
      ['private',at(10),at(WALK_COURT.a1+1)],
      ['red',at(-1,.72),at(4,.72)],['white',at(-1,-.45),at(4,-.45)],
      ['steps',point(43,-.34),point(49,-.34)],
      ['ramp',point(43,.34),point(49,.34)])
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
  },{edges})
  const runtime=await survey(page,result)
  write('travel',{version:1,edges:result,runtime})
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
  const views=result.views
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
  const pose=[-155.33,38.82,240.29,-10]
  await page.goto(url+'/afterlight?cam=H1&q=performance&t=midday&pose='+pose)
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
    await page.waitForFunction(f=>f?window.__pilot.player.z>39.21:window.__pilot.player.z<39,forward,{timeout:600000})
    await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
    legs.push(await page.evaluate(()=>window.trace.at(-1)))
  }
  result.touch={pose,stick,legs,trace:await page.evaluate(()=>window.trace)}
  write('views',result)
  await page.close()
}

async function main(){
  if(process.argv.includes('--check')){
    const assert=require('node:assert/strict')
    const load=name=>JSON.parse(fs.readFileSync(path.join(root,name+'.json')))
    const {edges,runtime}=load('travel')
    const views=load('views')
    // Both saved locations fail the pilot's walkable test in both lights.
    // Keep these two known failures explicit. No fallback images allowed.
    const blocked=['note3 unavailable','note4 unavailable']
    assert.deepEqual(views.errors,[...blocked,...blocked])
    assert.equal(views.views.length,21)
    assert.equal(new Set(views.views.map(v=>v.id)).size,21)
    assert(!views.views.some(v=>blocked.includes(v.id+' unavailable')))
    const photos=JSON.parse(fs.readFileSync(path.join(__dirname,'photos.json')))
    assert.equal(photos.length,117)
    for(const p of photos)assert.equal(hash(fs.readFileSync(p.file)),p.sha256,p.file)
    for(const v of views.views){
      for(const light of ['midday','golden'])
        assert(v.captures.some(c=>c.mode==='afterlight'&&c.camera.light===light),v.id+' '+light)
      for(const mode of ['layout','details'])
        assert(v.captures.some(c=>c.mode===mode),v.id+' '+mode)
      for(const c of v.captures){
        assert(cameraMatches(v.pose,c.camera),c.file)
        assert.equal(c.camera.fov,62)
        assert.equal(hash(fs.readFileSync(path.join(dir,c.file))),c.sha256,c.file)
      }
    }
    const inventory=JSON.parse(fs.readFileSync(path.join(__dirname,'inventory.json')))
    for(const e of inventory.records.filter(e=>e.category==='edge')){
      const edge=edges.find(r=>r.id===e.id)
      assert(edge?.forward&&edge.reverse,e.id)
    }
    assert.equal(inventory.records.length,1581)
    assert.equal(inventory.records.filter(r=>r.category==='feature').length,104)
    for(const e of edges){
      for(const leg of [e.forward,e.back,e.reverse]){
        if(!leg?.samples)continue
        assert(leg.samples.every(p=>p.every(Number.isFinite)))
        for(let i=1;i<leg.samples.length;i++){
          const [x,z]=leg.samples[i], [px,pz]=leg.samples[i-1]
          assert(Math.hypot(x-px,z-pz)<.12,e.id+' discontinuity')
        }
      }
    }
    const byId=id=>edges.find(e=>e.id===id)
    for(const direction of ['forward','back','reverse']){
      for(const id of ['ramp','steps','red','white'])
        assert.equal(byId(id)[direction].status,'reached',id+' '+direction)
    }
    for(const e of edges.filter(e=>e.id.startsWith('walk:path-segment:') ||
      ['gate','junction','tunnel'].includes(e.id))){
      for(const direction of ['forward','back','reverse'])
        assert.equal(e[direction].status,'reached',e.id+' '+direction)
    }
    for(const id of ['private','water','garden']){
      assert.equal(byId(id).forward.status,'stopped',id)
      assert.equal(byId(id).back.status,'reached',id)
      assert.equal(byId(id).reverse.status,'no start',id)
    }
    for(const id of ['tun-001','tun-002']){
      const e=byId('walk:path-tunnel:'+id)
      assert.equal(e.forward.status,'unplaced')
      assert.equal(e.reverse.status,'unplaced')
    }
    assert.equal(runtime.supports.length,380)
    for(const {x,z,hits,ground} of runtime.supports)
      assert(hits.some(([,height])=>Math.abs(height-ground)<.025),x+','+z)

    assert(views.views.find(v=>v.id==='H1').captures.some(c=>c.mode==='lighting'&&c.camera.light==='afterlight'))
    assert(views.touch?.legs?.length===2,'touch replay missing')
    assert(views.touch.legs[0][2]>39.21 && views.touch.legs[1][2]<39)
    return
  }
  if(!process.env.ELENA_OUTPUT) throw Error('Set ELENA_OUTPUT to a scratch directory')
  const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE})
  try{
    if(process.argv.includes('--base'))return await base(browser)
    if(process.argv.includes('--touch'))return await touch(browser)
    const page=await auditPage(browser,false,errors)
    await page.goto(url+'/afterlight?cam=H1&q=performance&t=midday')
    await page.waitForFunction(()=>window.__pilot?.frames>=2)
    await pilotViews(page)
    await travel(page)
    await page.close()
    await base(browser)
    await touch(browser)
  }finally{await browser.close()}
}

async function survey(page,result){
  return page.evaluate(async points=>{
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
      if(box.max.x< -175 || box.min.x> -130 || box.max.z<16 || box.min.z>90)return
      const id=label(o)
      catalogue[id]=(catalogue[id]||0)+1
      if(!o.isInstancedMesh)meshes.push(o)
    })
    const supports=points.map(([x,z])=>{
      const ground=w.groundY(x,z)
      const ray=new THREE.Raycaster(new THREE.Vector3(x,ground+1.5,z),new THREE.Vector3(0,-1,0),0,3)
      return {x,z,ground,hits:ray.intersectObjects(meshes,false).slice(0,8).map(h=>[label(h.object),h.point.y])}
    })
    return {catalogue,supports}
  },result.flatMap(r=>r.forward.samples?.filter((_,i)=>i%6===0).map(([x,z])=>[x,z])||[]))
}

if(require.main===module)main().catch(e=>{console.error(e);process.exitCode=1})
