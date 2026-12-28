// Capture helpers adapted from scripts/coverage/views.cjs (#553).
const {createHash}=require("node:crypto")
// Read-only browser audit. Use Vite so the controls come from the real TypeScript camera lists.
const { chromium } = require('playwright')
const fs = require('node:fs')
const path = require('node:path')
const { execFileSync } = require('node:child_process')
const desktop = { width: 800, height: 450 }
const tier = 'performance'
const git = (...args) => execFileSync('git',args,{ encoding:'utf8' }).trim()
const hash = input => createHash('sha256').update(input).digest('hex')

function cameraMatches([x,z,yaw,pitch], actual) {
  return Math.hypot(actual.position[0]-x,actual.position[2]-z) < .02 &&
    Math.abs((actual.yaw-yaw+540)%360-180) < .2 && Math.abs(actual.pitch-pitch) < .2
}
async function auditPage(browser, touch, findings) {
  const page = await browser.newPage({ viewport: desktop, deviceScaleFactor:1, hasTouch:touch, isMobile:touch })
  page.setDefaultTimeout(600000)
  await page.routeWebSocket("**/*",()=>{}) // Isolate the audit from Vite hot reloads.
  page.on("pageerror",e=>console.error("Page error:",e.message))
  page.on('pageerror', e=>findings.push('Page error: '+e.message))
  page.on('response', r=>{
    if (r.status()>=400 && r.request().resourceType()==='image') findings.push('Missing image: '+r.url())
  })
  page.on('requestfailed', r=>{
    if (r.resourceType()==='image') findings.push('Image request failed: '+r.url())
  })
  await page.addInitScript(()=>{
    document.addEventListener('webglcontextlost',()=>window.lostContext=true,true)
  })
  return page
}
async function pilot(page,url,cam,pose=null,light='midday',hud=true) {
  const query = new URLSearchParams({cam,t:light,q:tier,hud:hud?'1':'0'})
  if (pose) query.set('pose',pose.join(','))
  await page.goto(url+'/afterlight?'+query)
  console.error("Loaded",page.url())
  await page.waitForFunction(()=>window.__pilot?.frames>=2)
  return page.evaluate(()=>Math.round(performance.now()))
}
function readCamera() {
    const {camera,region,store,world,player} = window.__pilot
    const deg = rad=>+(rad*180/Math.PI).toFixed(4)
    if (window.lostContext) throw Error('Lost WebGL context')
    return { position:camera.position.toArray().map(n=>+n.toFixed(4)), yaw:deg(-camera.rotation.y),
      pitch:deg(camera.rotation.x), fov:camera.fov, light:store.value.time, quality:store.value.quality,
      region, walkable:world.walkable(player.x,player.z) }
}
const actual = page => page.evaluate(readCamera)
// Feed Inspect's comparison camera exactly the same horizontal location, lens, bearing
// and tilt. Keep each renderer's own standing height so vertical discrepancies show up.
async function compareBase(browser,url,dir,views,findings) {
  for (const mode of ['layout','details']) {
    const page=await auditPage(browser,false,findings)
    await page.goto(url+'/photos-ref/manifest.json')
    await page.setContent('<!doctype html><style>html,body{margin:0;height:100%}iframe{display:block;border:0;width:100vw;height:100vh}</style><iframe></iframe>')
    await page.evaluate(({mode,pose})=>{
      window.readRoamCamera=()=>window.target
      window.setTarget=([x,z,yaw,pitch,fov])=>{
        window.target={ x,z,yaw:yaw*Math.PI/180,pitch:pitch*Math.PI/180,eye:1.62,fov,golden:false }
      }
      window.setTarget(pose)
      document.querySelector('iframe').src='/slice.html?view=overview&embedded=1&compare=roam&ao=0&debugScene=1&details='+(mode==='layout'?0:1)
    },{mode,pose:[...views[0].pose,views[0].fov]})
    const frame=await (await page.waitForSelector('iframe')).contentFrame()
    await frame.waitForFunction(()=>document.querySelector('#scene')?.dataset.ready==='true'&&window.villacanaScene)
    await frame.evaluate(({width,height})=>{
      const bounds=document.querySelector('#scene').getBoundingClientRect()
      if (bounds.width!==width||bounds.height!==height) throw Error('Base viewport mismatch: '+bounds.width+' × '+bounds.height)
      const scene=window.villacanaScene
      const original=scene.onBeforeRender
      scene.onBeforeRender=function(...args){
        original.apply(this,args)
        const c=args[2]
        // The seafront Water pass renders another perspective view below the
        // sea into a texture. Read the comparison camera, never that reflection.
        if (c.isPerspectiveCamera && c.rotation.order==='YXZ') window.lastCamera=c
      }
    },desktop)
    for (const view of views) {
      console.error(view.id,mode)
      await page.evaluate(p=>window.setTarget(p),[...view.pose,view.fov])
      const {encoded,camera}=await frame.evaluate(async ()=>{
        const encoded=await new Promise(resolve=>requestAnimationFrame(()=>{
          resolve(document.querySelector('#scene').toDataURL('image/jpeg',.87))
        }))
        const canvas=document.querySelector('#scene')
        const c=window.lastCamera
        const deg=r=>+(r*180/Math.PI).toFixed(4)
        if (!c || window.lostContext || !canvas.dataset.roamPose) throw Error('Base comparison camera unavailable')
        return { encoded, camera:{ position:c.position.toArray().map(n=>+n.toFixed(4)), yaw:deg(-c.rotation.y),
          pitch:deg(c.rotation.x),fov:c.fov,light:canvas.dataset.light,details:canvas.dataset.details,finish:canvas.dataset.finish }}
      })
      if (!cameraMatches(view.pose,camera)) throw Error('Camera fallback '+JSON.stringify(camera))
      const file=view.id+'-'+mode+'.jpg'
      const bytes=Buffer.from(encoded.split(',')[1],'base64')
      fs.writeFileSync(path.join(dir,file),bytes)
      view.captures.push({mode,camera,file,sha256:hash(bytes)})
    }
    await page.close()
  }
}

const executablePath=process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE||
  (fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
const dir=path.join(__dirname,'captures')
const url='http://localhost:4559'
const report={version:1, revision:git('rev-parse','HEAD'), timestamp:new Date().toISOString(),
  viewport:desktop, dpr:1, findings:[], views:[], regions:{}}
const save=()=>fs.writeFileSync(path.join(__dirname,'traces.json'), JSON.stringify(report,null,1)+'\n')

async function sample(region){
  const e=await import('/src/pilot/areas/E2/views.ts')
  const w=await import('/src/pilot/areas/W2/plan.ts')
  const {world,player}=window.__pilot
  const round=v=>+v.toFixed(4)
  const runs=[]
  function route(name,...points){
    const start=points[0]
    if(!world.walkable(...start)) return runs.push({name,start,blockedStart:true})
    player.teleport(...start,0,-10)
    for(const direction of ['out','back']){
      const trace=[], targets=direction==='out'?points.slice(1):points.slice(0,-1).reverse()
      let worst=0,previous=world.groundY(player.x,player.z)
      for(const [X,Z] of targets){
        for(let i=0;i<1200;i++){
          const {x,z}=player,y=world.groundY(x,z)
          worst=Math.max(worst,Math.abs(y-previous))
          previous=y
          trace.push([x,z,y,player.y].map(round))
          if(Math.hypot(X-x,Z-z)<.08)break
          player.yaw=Math.atan2(X-x,z-Z)
          player.update(.05,{move:{x:0,y:1},lookDX:0,lookDY:0,crouch:false,run:false},0)
          if(i>6&&Math.hypot(x-player.x,z-player.z)<.0001)break
        }
      }
      const [X,Z]=targets.at(-1)
      runs.push({name,direction,targets,reached:Math.hypot(X-player.x,Z-player.z)<.08,worst,trace})
    }
  }
  if(region==='eva'){
    route('east',e.at(-15.7,0),e.at(0,0),e.at(51.6,0))
    route('teodoro',e.at(0,0),e.at(0,78.6))
    route('door spur',e.at(-11.86,0),e.at(-11.86,-4.35))
    route('edge',e.at(30,0),e.at(30,2))
  }else{
    route('west',w.at(.3),w.at(29.5),w.at(w.end))
    route('Miguel',w.at(22.212226),w.at(22.212226,-5))
    route('west wall',w.at(18),w.at(18,2))
    route('steps',[-133.55,99.15],w.at(w.end))
    route('gate',e.at(-24.5,0),e.at(-16.92,0))
    route('Picasso',e.at(56,0),e.at(51.5,0))
  }
  return runs
}

async function run(){
  const browser=await chromium.launch({executablePath})
  report.browser=browser.version()
  try {
    for(const first of ['E2','H20']){
      const page=await auditPage(browser,false,report.findings)
      await pilot(page,url,first,null,'midday',false)
      const region=await page.evaluate(()=>__pilot.region)
      report.regions[region]=await page.evaluate(sample,region)
      save()

      const cams=await page.evaluate(async region=>{
        if(region==='eva')return (await import('/src/pilot/areas/E2/views.ts')).evaViews.filter(h=>['E2','E2A','E2B','E2D'].includes(h.id))
        return (await import('/src/pilot/area.ts')).HEROES.filter(h=>['W2-2706','W2-2708','W2-2710','W2-2549','H20'].includes(h.id))
      },region)
      for(const light of ['midday','golden']){
        if(light==='golden'&&cams.length) await page.evaluate(()=>{
          const menu=document.querySelector('#s-time')
          menu.value='golden'
          menu.dispatchEvent(new Event('change'))
        })
        for(const h of cams){
          console.error(h.id,light)
          const encoded=await page.evaluate(h=>{
            __pilot.goHero(h)
            return new Promise(resolve=>requestAnimationFrame(()=>resolve(document.querySelector('#view').toDataURL('image/jpeg',.87))))
          },h)
          const file=h.id+'-'+light+'.jpg'
          const bytes=Buffer.from(encoded.split(',')[1],'base64')
          fs.writeFileSync(path.join(dir,file),bytes)
          const camera=await actual(page)
          const {id,x,z,yaw,pitch,photo}=h
          if(light==='midday')report.views.push({id,pose:[x,z,yaw,pitch],photo,fov:camera.fov,captures:[]})
          const view=report.views.find(v=>v.id===id)
          if(!cameraMatches(view.pose,camera))report.findings.push(id+' fallback')
          view.captures.push({mode:'afterlight',camera,file,sha256:hash(bytes)})
          save()
        }
      }
      await page.close()
    }
    await compareBase(browser,url,dir,report.views,report.findings)
  } finally {save(); await browser.close()}
}

// Repeat movement in all three worlds without the renderer to compare the two
// support functions at the same spot. This cannot observe loading or input lag.
async function network(){
  const previous=JSON.parse(fs.readFileSync(path.join(__dirname,'traces.json')))
  const d=JSON.parse(fs.readFileSync(path.join(__dirname,'inventory.json')))
  const browser=await chromium.launch({executablePath})
  try{
    const page=await auditPage(browser,false,previous.findings)
    await page.goto(url+'/map/skeleton.json')
    previous.network={revision:report.revision,timestamp:report.timestamp,browser:browser.version(),
      ...await page.evaluate(async edges=>{
        const {Scene}=await import('/node_modules/three/build/three.module.js')
        const {joins,onJoin,crossing}=await import('/src/pilot/joins.ts')
        const {toWorld}=await import('/src/pilot/util/geom.ts')
        const {Player}=await import('/src/pilot/camera/player.ts')
        const {PRESETS}=await import('/src/pilot/config.ts')
        const {buildWorld}=await import('/src/pilot/scene/world.ts')
        const {buildEva}=await import('/src/pilot/areas/E2/index.ts')
        const {buildJorge}=await import('/src/pilot/areas/J2/index.ts')
        const {EVA,LINK}=await import('/src/pilot/scene/site.ts')
        const w=await import('/src/pilot/areas/W2/plan.ts')
        const worlds={
          elena:await buildWorld(new Scene(),()=>{},PRESETS.performance),
          eva:await buildEva(new Scene()),
          jorge:await buildJorge(new Scene())
        }
        const meshes={},round=v=>+v.toFixed(4)
        for(const [id,b] of Object.entries(worlds)){
          const own=b.walkable
          b.walkable=(x,z)=>own(x,z)||onJoin(id,x,z)
          const names=meshes[id]={}
          b.group.traverse(o=>{
            if(!o.isMesh)return
            const key=[o.parent?.name,o.name||o.geometry.type].filter(Boolean).join('/')
            names[key]=(names[key]||0)+(o.isInstancedMesh?o.count:1)
          })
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
        for(const [i,name] of ['walk:eva-gate','walk:picasso','walk:teodoro'].entries()){
          const j=joins[i]
          run(name,j.a,toWorld(j.frame,j.cross-1.5,0),toWorld(j.frame,j.cross+1.5,0))
        }
        run('Patricia approach','elena',w.at(1.95,0),w.at(1.95,8))
        run('stone flight','elena',toWorld(EVA,-.6,.32),toWorld(EVA,3.2,.32))
        run('inner passage','elena',w.at(22.212226),LINK,[-163.6,83.7],[-168.53,75.51])
        run('south deck','elena',[-133.41,99.07],[-128.04,101.3],[-116.27,93.78],[-118.05,84.87])
        return {paths,meshes,runs}
      },d.walk.edges)}
    fs.writeFileSync(path.join(__dirname,'traces.json'),JSON.stringify(previous,null,1)
      .replace(/\[\n +(("[a-z]+",\n +)?-?[\d.]+,\n +-?[\d.]+,\n +-?[\d.]+,\n +-?[\d.]+)\n +\]/g,(_,v)=>'['+v.replace(/\n +/g,'')+']')+'\n')
  }finally{await browser.close()}
}
async function check(){
  const assert=require('node:assert/strict')
  const d=require('./inventory.json')
  const t=require('./traces.json')
  assert.equal(d.valid,true)
  assert.equal(new Set(d.records.map(r=>r.id)).size,1433)
  assert.equal(d.summaries[0].missingParity.length,59)
  const file='layout-checks.local/coverage/eva.json'
  if(fs.existsSync(file)){
    const current=JSON.parse(fs.readFileSync(file))
    assert.equal(current.fingerprint,d.fingerprint)
    assert.deepEqual(current.records,d.records)
    assert.deepEqual(current.summaries,d.summaries)
  }
  const photos=fs.readFileSync(path.join(__dirname,'photos.md'),'utf8')
  const links=[...photos.matchAll(/\]\(\.\.\/\.\.\/\.\.\/\.\.\/([^)]+)\) \| [^|]+ \| `([a-f0-9]{16})`/g)]
  assert.equal(links.length,62)
  for(const [,source,digest] of links)assert.equal(hash(fs.readFileSync(source)).slice(0,16),digest,source)
  assert.equal(t.views.length,9)
  for(const view of t.views){
    assert.deepEqual(view.captures.map(c=>c.mode==='afterlight'?c.camera.light:c.mode),['midday','golden','layout','details'])
    for(const {file,camera,sha256,mode} of view.captures){
      assert.equal(hash(fs.readFileSync(path.join(dir,file))),sha256,file)
      assert.ok(cameraMatches(view.pose,camera),file)
      assert.equal(camera.fov,62,file)
      if(mode==='afterlight')assert.ok(camera.walkable,file)
      else assert.equal(camera.details,mode==='layout'?'off':'done',file)
    }
  }
  for(const r of Object.values(t.regions).flat()){
    const blocked=['door spur','edge','west wall'].includes(r.name)&&r.direction==='out'
    assert.equal(r.reached,!blocked,r.name)
  }
  assert.equal(t.network.paths.length,7)
  assert.equal(t.network.runs.filter(r=>r.name.startsWith('walk:')).length,6)
  console.log('Z05 inventory, photos, matched views, returns and known spur stop reproduced. Browser findings:',t.findings)
}

const task=process.argv.includes('--check')?check:process.argv.includes('--network')?network:run
task().catch(e=>{console.error(e);process.exitCode=1})
