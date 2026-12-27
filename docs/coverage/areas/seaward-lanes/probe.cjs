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
  page.setDefaultTimeout(900000)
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

const dir=path.join(__dirname,'captures')
const url='http://localhost:4555'
const report={version:1, revision:git('rev-parse','HEAD'), timestamp:new Date().toISOString(),
  viewport:desktop, dpr:1, findings:[], views:[], regions:{}}
const save=()=>fs.writeFileSync(path.join(__dirname,'traces.json'), JSON.stringify(report,null,1)+'\n')

async function sample(region){
  const {at,local}=await import('/src/pilot/areas/MP2/plan.ts')
  const {streets}=await import('/data/street_layout.json')
  const {player,world}=window.__pilot
  const round=n=>+n.toFixed(4)
  const axis=streets.find(s=>s.id==='silvia-north').points[1]
  const runs={}
  // Trace walkability along mapped lines in the active build only, without changing builds.
  for(const route of streets.filter(s=>['patricia','silvia-north','silvia-south','jorge','teodoro-rojo','guillermo'].includes(s.id))){
    const spans=[]
    for(let k=1;k<route.points.length;k++){
      const [x,z]=route.points[k-1], [X,Z]=route.points[k], n=Math.ceil(Math.hypot(X-x,Z-z)*10)
      for(let i=0;i<=n;i++){
        const p=[x+(X-x)*i/n,z+(Z-z)*i/n], open=world.walkable(...p)
        if(!i||spans.at(-1).open!==open) spans.push({open,from:p.map(round),count:0})
        spans.at(-1).to=p.map(round)
        spans.at(-1).count++
      }
    }
    runs[route.id]=spans
  }
  const out={runs,axis:local(...axis),tests:[]}
  if(region!=='elena') return out
  const point=(s,c=.5)=>at(s,c)
  for(const s of [12,26,29.46,29.47,29.48,29.7,30.37,31]){
    out.tests.push({s,clear:[-1,-.2,0,.5,1,1.5,2].map(c=>world.walkable(...point(s,c)))})
  }
  // Real player integrator at 20 Hz. Turn around without a reset after contact.
  const a=point(26), b=point(29.7)
  player.teleport(...a,Math.atan2(b[0]-a[0],a[1]-b[1])*180/Math.PI,-12)
  out.travel=[]
  for(const direction of ['out','back']){
    if(direction==='back') player.yaw+=Math.PI
    for(let i=0;i<42;i++){
      player.update(.05,{move:{x:0,y:1},lookDX:0,lookDY:0,crouch:false,run:false},0)
      const {x,z}=player
      out.travel.push([direction,i,x,z,...local(x,z),world.groundY(x,z),player.y].map(n=>typeof n==='number'?round(n):n))
    }
  }
  return out
}

async function run(){
  const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE||'/tmp/mesa-chromium'})
  report.browser=browser.version()
  try {
    for(const first of ['MP2R','J2','E2','P2']){
      const page=await auditPage(browser,false,report.findings)
      await pilot(page,url,first,null,'midday',false)
      const region=await page.evaluate(()=>__pilot.region)
      report.regions[region]=await page.evaluate(sample,region)
      save()
      const cams=await page.evaluate(async region=>{
        if(region==='jorge')return (await import('/src/pilot/areas/J2/views.ts')).jorgeViews
        if(region!=='elena')return []
        const {at}=await import('/src/pilot/areas/MP2/plan.ts')
        return [['S1',26,148.56,-12,2664],['Return',29.4,328.56,-10,2671],['End',29.4,148.56,-42,2664]].map(([id,s,yaw,pitch,photo])=>{
          const [x,z]=at(s,.5)
          return {id,x,z,yaw,pitch,photo:'IMG_'+photo,fov:62}
        })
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
run().catch(e=>{console.error(e);process.exitCode=1})
