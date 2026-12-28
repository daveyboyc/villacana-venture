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
const url='http://localhost:4562'
const report={version:1, revision:git('rev-parse','HEAD'), timestamp:new Date().toISOString(),
  viewport:desktop, dpr:1, findings:[], views:[], regions:{}}
const save=()=>fs.writeFileSync(path.join(__dirname,'traces.json'), JSON.stringify(report,null,1).replace(/\[\n +(-?[\d.]+,\n +-?[\d.]+,\n +-?[\d.]+,\n +-?[\d.]+)\n +\]/g,(_,v)=>'['+v.replace(/\n +/g,'')+']')+'\n')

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
      let missed=false,worst=0,previous=world.groundY(player.x,player.z)
      for(const [X,Z] of targets){
        for(let i=0;i<500;i++){
          const {x,z}=player,y=world.groundY(x,z)
          worst=Math.max(worst,Math.abs(y-previous))
          previous=y
          trace.push([x,z,y,player.y].map(round))
          if(Math.hypot(X-x,Z-z)<.08)break
          player.yaw=Math.atan2(X-x,z-Z)
          player.update(.05,{move:{x:0,y:1},lookDX:0,lookDY:0,crouch:false,run:false},0)
          if(i>6&&Math.hypot(x-player.x,z-player.z)<.0001)break
        }
        if(Math.hypot(X-player.x,Z-player.z)>=.08){missed=true;break}
      }
      const [X,Z]=targets.at(-1)
      runs.push({name,direction,targets,reached:!missed&&Math.hypot(X-player.x,Z-player.z)<.08,worst,trace})
    }
  }
  const {SIDE_STAIR,EVA,SOUTH_LANE}=await import('/src/pilot/scene/site.ts')
  const {toWorld}=await import('/src/pilot/util/geom.ts')
  const {at}=await import('/src/pilot/areas/MP2/plan.ts')
  const {default:plan}=await import('/data/ground_plan_middle_pool.json')
  const {middleDeck}=await import('/src/pilot/scene/poolRings.ts')
  const lines=plan.surfaces[1].lines
  route('elena-south',...SOUTH_LANE.pts.slice(1),[-133.55,99.15])
  route('west stairs',toWorld(SIDE_STAIR,-.4,0),toWorld(SIDE_STAIR,6,0))
  route('landing limit',toWorld(SIDE_STAIR,6,0),toWorld(SIDE_STAIR,7,0))
  for(const c of [.3,-.3])route(c>0?'Eva stairs':'Eva ramp',toWorld(EVA,-.45,c),toWorld(EVA,2.7,c),w.at(w.end),w.at(26))
  route('Eva gate',e.at(-24.5,0),e.at(-16.92,0))
  route('Silvia',at(-6,0),at(0,0),at(12,0),at(29,0))
  route('north',...lines[0])
  route('cross',...lines[1])
  route('spur',...lines[2])
  route('south',[-133.55,99.15],[-128.04,101.3],[-116.27,93.78],[-118.05,84.87])
  route('water',[-136.5,93],[-128.57,91.95])
  route('planter',[-136.5,93],[-140,93])
  route('deck',...middleDeck.filter((_,i)=>i%6===0),middleDeck[0])
  return runs
}

async function run(){
  const browser=await chromium.launch({executablePath})
  report.browser=browser.version()
  try {
    for(const first of ['H16']){
      const page=await auditPage(browser,false,report.findings)
      await pilot(page,url,first,null,'midday',false)
      const region=await page.evaluate(()=>__pilot.region)
      report.regions[region]=await page.evaluate(sample,region)
      save()

      const cams=await page.evaluate(async region=>{
        const {HEROES}=await import('/src/pilot/area.ts')
        const {at}=await import('/src/pilot/areas/E2/views.ts')
        const [x,z]=at(-21,0), [a,b]=at(-16,0)
        return [...HEROES.filter(h=>['H15','H16','MP1','MP1R','H20','MP2','MP2R','W2-2710','H1','H9','H2','H12','H11','H6'].includes(h.id)),
          {id:'east',x,z,yaw:Math.atan2(a-x,z-b)*180/Math.PI,pitch:-10,photo:'IMG_2244',fov:62},
          {id:'west',x:-136.5,z:93,yaw:344,pitch:-19,photo:'IMG_2332',fov:62}]
      },region)
      for(const light of ['midday','golden']){
        if(light==='golden'&&cams.length) await page.evaluate(()=>{
          const menu=document.querySelector('#s-time')
          menu.value='golden'
          menu.dispatchEvent(new Event('change'))
        })
        for(const h of cams){
          if(light==='golden'&&/^H(1|2|6|9|11|12)$/.test(h.id))continue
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
    await compareBase(browser,url,dir,report.views.filter(h=>h.captures.length===2),report.findings)
  } finally {save(); await browser.close()}
}

// Test the drawn south path separately from the older straight Eva axis.
// Rebuild the same world without a renderer, as in pilot_MP1_route.cjs.
async function network(){
  const previous=JSON.parse(fs.readFileSync(path.join(__dirname,'traces.json')))
  const browser=await chromium.launch({executablePath})
  try {
    const page=await auditPage(browser,false,previous.findings)
    await page.goto(url+'/map/skeleton.json')
    previous.surround={revision:report.revision,browser:browser.version(),timestamp:report.timestamp,
      ...await page.evaluate(async()=>{
        const {Scene,Raycaster,Vector3}=await import('/node_modules/three/build/three.module.js')
        const {Player}=await import('/src/pilot/camera/player.ts')
        const {PRESETS}=await import('/src/pilot/config.ts')
        const {buildWorld}=await import('/src/pilot/scene/world.ts')
        const {middle}=await import('/src/pilot/scene/poolPlan.ts')
        const {northHedges}=await import('/src/pilot/areas/MP1/northGarden.ts')
        const {default:patios}=await import('/src/pilot/areas/MP1/patioPlan.ts')
        const world=await buildWorld(new Scene(),()=>{},PRESETS.performance)
        const player=new Player(world)
        const round=x=>+x.toFixed(4)
        world.group.updateMatrixWorld(true)
        // Same support meshes as the MP1 patrol. A miss remains unknown,
        // as a fitting or a separate rendered group may cover the ground.
        const surfaces=['ground','cervantes-upper-lane','painted','terra','W2-clay','Eva-stone']
          .map(name=>world.group.getObjectByName(name)).filter(Boolean)
        const ray=new Raycaster(new Vector3(),new Vector3(0,-1,0),0,.2)
        const meshes={}
        world.group.traverse(o=>{
          if(!o.isMesh)return
          const name=[o.parent?.name,o.name||o.geometry.type].filter(Boolean).join('/')
          meshes[name]=(meshes[name]||0)+(o.isInstancedMesh?o.count:1)
        })
        const spans=[],runs=[]
        function survey(name,points){
          const samples=[]
          for(let i=1;i<points.length;i++){
            const [a,b]=points[i-1],[x,z]=points[i],n=Math.ceil(10*Math.hypot(x-a,z-b))
            for(let j=0;j<n;j++)samples.push([a+(x-a)*j/n,b+(z-b)*j/n])
          }
          samples.push(points.at(-1))
          const sections=[]
          for(const [x,z] of samples){
            const open=world.walkable(x,z),pt=[x,z].map(round)
            if(sections.at(-1)?.open!==open)sections.push({open,from:pt,count:0})
            sections.at(-1).count++
            sections.at(-1).to=pt
          }
          spans.push({name,sections})
        }
        // Independent starts at both endpoints. Each run retraces only
        // checkpoints actually reached before the first stall.
        function run(name,points){
          for(const direction of ['out','reverse']){
            const [start,...targets]=direction==='out'?points:[...points].reverse()
            const log={name,direction,start,targets,trace:[],retreat:[]}
            runs.push(log)
            if(!world.walkable(...start)){log.blockedStart=true;continue}
            player.teleport(...start,0,-10)
            function move([X,Z],trace){
              for(let j=0;j<500;j++){
                const {x,z}=player
                trace.push([x,z,world.groundY(x,z),player.y].map(round))
                if(Math.hypot(x-X,z-Z)<.08)return true
                player.yaw=Math.atan2(X-x,z-Z)
                player.update(.05,{move:{x:0,y:1},lookDX:0,lookDY:0,crouch:false,run:false},0)
                if(j>6&&Math.hypot(player.x-x,player.z-z)<.0001)break
              }
              return false
            }
            const reached=[start]
            for(const pt of targets){
              if(!move(pt,log.trace))break
              reached.push(pt)
            }
            log.completed=reached.length===points.length
            if(log.completed)reached.pop()
            log.returned=reached.reverse().every(pt=>move(pt,log.retreat))
          }
        }
        const south=patios.sides.find(s=>s.path).path
        const ring=[...middle.deck,middle.deck[0]]
        survey('deck perimeter',ring)
        survey('south stone',south)
        run('south stone',south)
        run('south direct',[[-133.55,99.15],[-128.04,101.3]])
        run('west to south gate',[[-133.55,99.15],[-133,97.45],[-130.5,97.45],[-129.61,98.73],[-126.48,103.85]])
        run('east lawn',[[-117.75,94.3],[-118.3,85]])
        run('north deck',[[-132.4,85.55],[-132.4,86.9],[-128.57,86.9],[-125,86.5],[-121.6,86.95]])
        run('west deck',[[-136.5,93],[-135.6,91],[-134,88.4],[-132.4,86.9]])
        run('west to water',[[-136.5,93],[-135.55,91],[-128.57,91.95]])
        run('north spur end',[[-125.65,83],[-125.65,81.2],[-125.65,79]])
        run('west verge',[[-137.2,87],[-139.4,87]])
        run('ramp flank',[[-135.25,100.5],[-134.3,102.2]])
        run('south gate',[[-129.61,98.73],[-126.48,103.85],[-122.2679,110.7394]])
        for(const log of runs){
          const pts=log.trace.concat(log.retreat)
          log.worst=pts.reduce((m,p,i)=>i?Math.max(m,Math.abs(pts[i-1][2]-p[2])):m,0)
          log.support=pts.map(([x,z,y])=>{
            ray.ray.origin.set(x,y+.1,z)
            const hit=ray.intersectObjects(surfaces,false)[0]
            return hit?[hit.object.name,round(hit.point.y)]:null
          })
        }
        const hedgeEnds=northHedges.flatMap(h=>[h.from,h.to]).map(p=>({at:p.map(round),open:world.walkable(...p)}))
        return {spans,runs,hedgeEnds,meshes}
      })}
    Object.assign(report,previous)
    save()
  }finally{await browser.close()}
}

async function check(){
  const assert=require('node:assert/strict')
  const d=require('./inventory.json')
  const t=require('./traces.json')
  assert.equal(d.valid,true)
  assert.equal(new Set(d.records.map(r=>r.id)).size,1490)
  assert.equal(d.summaries[0].missingParity.length,75)
  const file='layout-checks.local/coverage/middle-pool.json'
  if(fs.existsSync(file)){
    const current=JSON.parse(fs.readFileSync(file))
    assert.equal(current.fingerprint,d.fingerprint)
    assert.deepEqual(current.records,d.records)
    assert.deepEqual(current.summaries,d.summaries)
  }
  const photos=fs.readFileSync(path.join(__dirname,'photos.md'),'utf8')
  const links=[...photos.matchAll(/\]\(\.\.\/\.\.\/\.\.\/\.\.\/([^)]+)\) \| [^|]+ \| `([a-f0-9]{16})`/g)]
  assert.equal(links.length,43)
  for(const [,source,digest] of links)assert.equal(hash(fs.readFileSync(source)).slice(0,16),digest,source)
  assert.equal(t.views.length,16)
  for(const view of t.views){
    const control=/^H(1|2|6|9|11|12)$/.test(view.id)
    assert.deepEqual(view.captures.map(c=>c.mode==='afterlight'?c.camera.light:c.mode),control?['midday']:['midday','golden','layout','details'])
    for(const {file,camera,sha256,mode} of view.captures){
      assert.equal(hash(fs.readFileSync(path.join(dir,file))),sha256,file)
      assert.ok(cameraMatches(view.pose,camera),file)
      assert.equal(camera.fov,62,file)
      if(mode==='afterlight')assert.ok(camera.walkable,file)
      else assert.equal(camera.details,mode==='layout'?'off':'done',file)
    }
  }
  for(const name of ['west stairs','Eva stairs','Eva ramp','north','cross','Silvia']){
    const pair=t.regions.elena.filter(r=>r.name===name)
    assert.equal(pair.length,2)
    assert.ok(pair.every(r=>r.reached),name)
  }
  for(const name of ['planter','water','south']){
    assert.equal(t.regions.elena.find(r=>r.name===name&&r.direction==='out').reached,false)
  }
  assert.equal(t.surround.spans.length,2)
  assert.equal(t.surround.runs.length,22)
  const south=t.surround.runs.find(r=>r.name==="south stone"&&r.direction==="out")
  assert.ok(!south.completed&&south.returned)
  assert.ok(t.surround.runs.filter(r=>r.name==="west to south gate").every(r=>r.completed&&r.returned))
  console.log('Middle pool inventory, sources, captures and route controls checked. Browser findings:',t.findings)
}

const task=process.argv.includes('--check')?check:process.argv.includes('--network')?network:run
task().catch(e=>{console.error(e);process.exitCode=1})
