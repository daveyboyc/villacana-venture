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
      window.setTarget=([x,z,yaw,pitch])=>{
        window.target={ x,z,yaw:yaw*Math.PI/180,pitch:pitch*Math.PI/180,eye:1.62,fov:62,golden:false }
      }
      window.setTarget(pose)
      document.querySelector('iframe').src='/slice.html?view=overview&embedded=1&compare=roam&ao=0&debugScene=1&details='+(mode==='layout'?0:1)
    },{mode,pose:views[0].pose})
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
      await page.evaluate(p=>window.setTarget(p),view.pose)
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
const dir=path.join(__dirname,'views')
const url='http://localhost:4565'
const report={version:1, revision:git('rev-parse','HEAD'), timestamp:new Date().toISOString(),
  viewport:desktop, dpr:1, findings:[], views:[], regions:{}}
const save=()=>fs.writeFileSync(path.join(__dirname,'travel.json'), JSON.stringify(report,null,1)+'\n')

async function sample(){
  const {world:w,player:r}=window.__pilot
  const {Raycaster,Vector3}=await import('/node_modules/three/build/three.module.js')
  const ray=new Raycaster(new Vector3(),new Vector3(0,-1,0))
  const obj=name=>w.group.getObjectByName(name)
  const floor=['aisle-header','paseo-stamped-walk','barraka-beach-sand'].map(obj)
    .concat(w.group.getObjectsByProperty('name','aisle-support'), w.group.getObjectsByProperty('name','barraka-apron'),
      obj('barraka-boardwalk').children.filter(o=>o.isMesh))
  const round=v=>+v.toFixed(4)
  const meshes={}
  w.group.traverse(o=>{
    if(!o.isMesh)return
    const key=[o.parent?.name,o.name||o.geometry.type].filter(Boolean).join('/')
    meshes[key]=(meshes[key]||0)+(o.isInstancedMesh?o.count:1)
  })
  const paths=[]
  function follow(id,points){
    const legs=[]
    for(const [X,Z] of points){
      const trace=[]
      let prev=w.groundY(r.x,r.z),worst=0,maxGap=0
      for(let i=0;i<600;i++){
        const {x,z}=r,y=w.groundY(x,z)
        ray.ray.origin.set(x,10,z)
        const hit=ray.intersectObjects(floor,false)[0]
        trace.push([round(x),round(z),round(y),hit?round(hit.point.y):null,w.surfaceAt(x,z)])
        if(hit)maxGap=Math.max(maxGap,Math.abs(y-hit.point.y))
        worst=Math.max(worst,Math.abs(y-prev))
        prev=y
        if(Math.hypot(x-X,z-Z)<.09)break
        r.yaw=Math.atan2(X-x,z-Z)
        r.update(.05,{move:{x:0,y:1},lookDX:0,lookDY:0,crouch:false,run:false},0)
        if(Math.hypot(x-r.x,z-r.z)<.0001)break
      }
      legs.push({target:[X,Z],reached:Math.hypot(r.x-X,r.z-Z)<.09,worst,maxGap,trace})
    }
    paths.push({id,legs})
  }
  const route=[[43,115],[36,107],[31,101],[28.87,96.28]]
  follow('inland',route)
  follow('seaward',[...route.slice(0,-1).reverse(),[45,117.25]])
  follow('dry sand and return',[[52,125],[45,117.25]])
  follow('terrace approach and return',[[36.4,116.8],[45,117.25]])
  const probes=[[36,102],[39,105.7],[30,109],[36.4,116.8],[52,125],[51.98,193.42],[51.98,202],[45,117.25]]
    .map(point=>({point,open:w.walkable(...point)}))
  return {paths,probes,meshes}
}
async function run(){
  const browser=await chromium.launch({executablePath})
  report.browser=browser.version()
  try {
    for(const first of ['B3B']){
      const page=await auditPage(browser,false,report.findings)
      await pilot(page,url,first,null,'midday',false)
      const region=await page.evaluate(()=>__pilot.region)
      report.regions[region]=await page.evaluate(sample,region)
      save()
      const cams=await page.evaluate(async region=>{
        const {beachViews}=await import('/src/pilot/areas/B3/views.ts')
        const {coastViews}=await import('/src/pilot/areas/P2/views.ts')
        return [...beachViews,coastViews.find(h=>h.id==='P2F'),{...beachViews[3],id:'Bend',x:36,z:107,yaw:230,pitch:-39,photo:'IMG_2615'},{...beachViews[0],id:'NE',yaw:184,pitch:6,photo:'IMG_2618'}]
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
          if(light==='midday')report.views.push({id,pose:[x,z,yaw,pitch],photo,captures:[]})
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

function check(){
  const assert=require('node:assert/strict')
  const data=require('./travel.json')
  const inv=require('./inventory.json')
  const photos=require('./photos.json')
  assert.equal(inv.valid,true)
  assert.equal(new Set(inv.features.map(row=>row.id)).size,367)
  assert.equal(new Set(inv.components.map(row=>row[0])).size,10206)
  assert.equal(new Set(inv.authored.map(row=>row.id)).size,149)
  assert.equal(inv.walk.edges.length,2)
  assert.equal(photos.length,88)
  for(const p of photos)assert.equal(hash(fs.readFileSync(p.file)),p.sha256)
  assert.deepEqual(data.findings,[])
  assert.equal(data.views.length,8)
  for(const v of data.views){
    assert.deepEqual(v.captures.map(c=>c.mode==='afterlight'?c.camera.light:c.mode),['midday','golden','layout','details'])
    for(const c of v.captures){
      assert.equal(hash(fs.readFileSync(path.join(dir,c.file))),c.sha256,c.file)
      assert.ok(cameraMatches(v.pose,c.camera),c.file)
      assert.equal(c.camera.fov,62,c.file)
      if(c.mode==='afterlight')assert.ok(c.camera.walkable,c.file)
      else assert.equal(c.camera.details,c.mode==='layout'?'off':'done',c.file)
    }
  }
  const {paths,probes}=data.regions.coast
  const legs=paths.flatMap(p=>p.legs)
  assert.deepEqual(legs.map(l=>l.reached),[true,true,true,true,true,true,true,true,false,true,false,true])
  assert.ok(legs.every(l=>l.worst<.04 && l.maxGap<.001 && l.trace.every(r=>r[3]!==null)))
  assert.deepEqual(probes.map(p=>p.open),[false,false,false,false,false,false,false,true])
  const [x,z]=legs[8].trace.at(-1)
  assert.ok(Math.hypot(x-47.44,z-119.95)<.02)
  console.log('Z11 sources, cameras, controls and baseline access defects reproduced')
}
if(process.argv.includes('--check'))check()
else run().catch(e=>{console.error(e);process.exitCode=1})
