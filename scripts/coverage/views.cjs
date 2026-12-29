// Read-only browser audit. Use Vite so the controls come from the real TypeScript camera lists.
const { chromium } = require('playwright')
const fs = require('node:fs')
const path = require('node:path')
const { execFileSync } = require('node:child_process')
const { createHash } = require('node:crypto')
const { parseArgs } = require('node:util')

const desktop = { width: 800, height: 450 }
const mobile = { width: 390, height: 844 }
const note = { id: '2026-12-24T20-23-47Z_elena-north_fklb', pose: [-155.195,34.840,179.4,-6] }
const tier = 'performance'
const git = (...args) => execFileSync('git',args,{ encoding:'utf8' }).trim()
const hash = input => createHash('sha256').update(input).digest('hex')

function cameraMatches([x,z,yaw,pitch], actual) {
  return Math.hypot(actual.position[0]-x,actual.position[2]-z) < .02 &&
    Math.abs((actual.yaw-yaw+540)%360-180) < .2 && Math.abs(actual.pitch-pitch) < .2
}
function stats(times) {
  if (!times.length) throw Error('No rendered frame intervals')
  const sorted = [...times].sort((a,b)=>a-b)
  return { count: times.length, medianMs: sorted[Math.ceil(times.length*.5)-1],
    p95Ms: sorted[Math.ceil(times.length*.95)-1], maxMs: sorted.at(-1) }
}
async function auditPage(browser, touch, findings) {
  const page = await browser.newPage({ viewport: touch ? mobile : desktop, deviceScaleFactor:1, hasTouch:touch, isMobile:touch })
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
async function screenshot(page,dir,file) {
  const bytes = await page.screenshot({path:path.join(dir,file),type:'jpeg',quality:87})
  return { file, sha256:hash(bytes) }
}
async function profile(browser,url,dir,touch,findings,measure=false) {
  const page = await auditPage(browser,touch,findings)
  const name = touch ? 'touch-emulation':'desktop'
  console.error('Profiling',name)
  const cdp = await page.context().newCDPSession(page)
  const finger = (type,...touchPoints)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints})
  // Begin 65 cm inside Eva, facing the middle pool along the surveyed linking strip.
  await page.goto(url+"/photos-ref/manifest.json")
  const pose = await page.evaluate(async url=>{
    const { at } = await import(url+'/src/pilot/areas/E2/views.ts')
    return [...at(-16.25,0),239.63,-10]
  },url)
  const coldLoadMs = await pilot(page,url,'E2',pose)
  console.error("Ready in",coldLoadMs,"ms")
  const start = await actual(page)
  if (!cameraMatches(pose,start)) throw Error('Eva start fell back: '+JSON.stringify(start))
  const captures = [await screenshot(page,dir,name+'-eva.jpg')]
  const { dpr,renderer } = await page.evaluate(()=>{
    const gl = document.querySelector('#view').getContext('webgl2')
    const ext = gl.getExtension('WEBGL_debug_renderer_info')
    return { dpr:devicePixelRatio,renderer:ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):null }
  })
  if (measure) await page.evaluate(()=>{
    // Three resets its counters between passes. Count the whole pipeline instead.
    const {pipeline}=window.__pilot
    const {info}=pipeline.renderer
    info.autoReset=false
    const draw=pipeline.render.bind(pipeline)
    pipeline.render=(...args)=>{
      info.reset()
      draw(...args)
      const {calls,triangles}=info.render
      window.run?.draws.push([calls,triangles])
    }
  })
  const stick = touch ? await page.locator('#stick').boundingBox() : null
  const trips=[]
  for (let n=1;n<=3;n++) {
    console.error(name,'round trip',n)
    const legs=[]
    for (const to of ['elena','eva']) {
      const forward = to==='elena'
      await page.evaluate(()=>{
        const run = window.run = { times:[],pauses:[],draws:[],prev:performance.now(),frames:window.__pilot.frames }
        const veil = document.querySelector('#veil')
        run.listener = new MutationObserver(()=>{
          if (veil.classList.contains('on')) run.open = performance.now()
          else if (run.open!=null) { run.pauses.push(Math.round(performance.now()-run.open)); run.open=null }
        })
        run.listener.observe(veil,{attributes:true,attributeFilter:['class']})
        function sample() {
          const now=performance.now()
          if (window.__pilot.frames!==run.frames) {
            run.times.push(+(now-run.prev).toFixed(1))
            run.prev=now
            run.frames=window.__pilot.frames
          }
          run.token=requestAnimationFrame(sample)
        }
        run.token=requestAnimationFrame(sample)
      })
      const key=forward?'w':'s'
      if (touch) await finger('touchStart',{x:stick.x+stick.width/2,y:stick.y+stick.height*(forward ? .08 : .92)})
      else await page.keyboard.down(key)
      await page.waitForFunction(id=>window.__pilot.moving||window.__pilot.region===id,to)
      if (touch) await finger('touchEnd')
      else await page.keyboard.up(key)
      await page.waitForFunction(id=>window.__pilot.region===id&&!window.__pilot.moving,to)
      console.error('Reached',to)
      const samples=await page.evaluate(async ()=>{
        const run=window.run
        await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
        cancelAnimationFrame(run.token)
        run.listener.disconnect()
        return { ...(run.draws.length ? {draws:run.draws} : {}), framesMs:run.times.slice(1), veilMs:run.pauses, jsHeapBytes:performance.memory?.usedJSHeapSize??null }
      })
      legs.push({to, end:await actual(page), ...samples})
      if (forward && n===1) captures.push(await screenshot(page,dir,name+'-pool.jpg'))
    }
    trips.push({legs, ...stats(legs.flatMap(l=>l.framesMs))})
  }
  const before = await actual(page)
  if (touch) {
    await finger('touchStart',{x:255,y:390})
    await finger('touchMove',{x:305,y:395})
    await finger('touchEnd')
  } else await page.keyboard.press('ArrowRight',{delay:350})
  await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))
  const after=await actual(page)
  if (touch && Math.abs(before.yaw-after.yaw)<1) throw Error('Touch look failed')
  await pilot(page,url,'H6',note.pose)
  const reopen = await actual(page)
  if (!cameraMatches(note.pose,reopen)) findings.push(name+' saved-note camera fallback')
  captures.push(await screenshot(page,dir,name+'-note.jpg'))
  await page.close()
  const pauses=trips.flatMap(t=>t.legs.flatMap(l=>l.veilMs))
  if (pauses.length) findings.push(name+' Eva gate loading veil interrupts continuity')
  return {name,renderer,dpr,viewport:touch?mobile:desktop,coldLoadMs,start,trips,
    longestVeilMs:Math.max(0,...pauses),look:[before.yaw,after.yaw],note:{...note,reopen},captures}
}
// Isolate a held key from the short tap, without changing the three timed round trips.
async function desktopTurn(browser,url,profile,findings) {
  const page=await auditPage(browser,false,findings)
  const [x,,z]=profile.start.position
  const pose=[x,z,profile.start.yaw,-10]
  await pilot(page,url,'E2',pose)
  const before=await actual(page)
  if (!cameraMatches(pose,before)) throw Error('Held-turn camera fallback')
  const start=await page.evaluate(()=>({ frames:window.__pilot.frames, time:performance.now() }))
  await page.keyboard.down('ArrowRight')
  try {
    await page.waitForFunction(({frames,yaw})=>{
      const {camera,frames:current}=window.__pilot
      return current>frames && -camera.rotation.y*180/Math.PI-yaw>=1
    },{frames:start.frames,yaw:before.yaw},{timeout:120000})
  } finally { await page.keyboard.up('ArrowRight') }
  const end=await page.evaluate(()=>({ frames:window.__pilot.frames, time:performance.now() }))
  profile.heldTurn={before,after:await actual(page),frames:end.frames-start.frames,elapsedMs:Math.round(end.time-start.time)}
  await page.close()
}
async function launch() {
  return chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
    args:process.env.VIEWS_MESA ? ['--use-gl=angle','--use-angle=gl-egl','--ignore-gpu-blocklist','--disable-software-rasterizer','--no-sandbox'] : ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']})
}

const controls = {
  H1:'elena', H9:'elena', H2:'elena', H12:'elena', H11:'cervantes', H6:'elena',
  X3A:'cervantes', X3B:'cervantes', E2:'eva', E2A:'eva',
}
async function comparePilot(browser,url,dir,findings) {
  const views=[]
  for (const first of ['X3A','E2']) {
    const page=await auditPage(browser,false,findings)
    await pilot(page,url,first,null,'midday',false)
    const cams=await page.evaluate(async ({ids,first})=>{
      const list=first==='E2' ? (await import('/src/pilot/areas/E2/views.ts')).evaViews :
        [...(await import('/src/pilot/area.ts')).HEROES,...(await import('/src/pilot/areas/X3/views.ts')).x3Views]
      return ids.filter(id=>id.startsWith('E')===(first==='E2')).map(id=>list.find(h=>h.id===id))
    },{ids:Object.keys(controls),first})
    for (const h of cams) {
      const {id,x,z,yaw,pitch,photo}=h
      const view={id,area:controls[id],pose:[x,z,yaw,pitch],photos:[photo],authored:h,captures:[]}
      if (id==='E2A') view.photos.push('IMG_2340')
      views.push(view)
    }
    for (const light of ['midday','golden']) {
      if (light==='golden') await page.evaluate(()=>{
        const menu=document.querySelector('#s-time')
        menu.value='golden'
        menu.dispatchEvent(new Event('change'))
      })
      for (const h of cams) {
        console.error(h.id,light)
        const encoded=await page.evaluate(h=>{
          window.__pilot.goHero(h)
          // Read the real frame immediately after the scheduled render. A WebGL canvas
          // with preserveDrawingBuffer disabled is cleared before the next event.
          return new Promise(resolve=>requestAnimationFrame(()=>{
            resolve(document.querySelector('#view').toDataURL('image/jpeg',.87))
          }))
        },h)
        const file=h.id+'-'+light+'.jpg'
        const bytes=Buffer.from(encoded.split(',')[1],'base64')
        fs.writeFileSync(path.join(dir,file),bytes)
        const camera=await actual(page)
        const view=views.find(v=>v.id===h.id)
        view.captures.push({mode:'afterlight',camera,file,sha256:hash(bytes)})
      }
    }
    await page.close()
  }
  return views
}

async function openBase(page,url,mode,pose,lighting=false) {
  await page.goto(url+'/photos-ref/manifest.json')
  await page.setContent('<!doctype html><style>html,body{margin:0;height:100%}iframe{display:block;border:0;width:100vw;height:100vh}</style><iframe></iframe>')
  await page.evaluate(({mode,pose,lighting})=>{
    // Inspect only installs its actual golden finish for a connected Roam host.
    if (lighting) window.connectRoam=surface=>{ window.surface=surface }
    window.readRoamCamera=()=>window.target
    window.setTarget=([x,z,yaw,pitch],fov=62,golden=false,eye=1.62)=>{
      window.target={ x,z,yaw:yaw*Math.PI/180,pitch:pitch*Math.PI/180,eye,fov,golden }
    }
    window.setTarget(pose)
    document.querySelector('iframe').src='/slice.html?view=overview&embedded=1&compare=roam&ao=0&debugScene=1&details='+(mode==='layout'?0:1)
  },{mode,pose,lighting})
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
  },page.viewportSize())
  return frame
}

// Feed Inspect's comparison camera exactly the same horizontal location, lens, bearing
// and tilt. Keep each renderer's own standing height so vertical discrepancies show up.
async function compareBase(browser,url,dir,views,findings) {
  for (const mode of ['layout','details']) {
    const page=await auditPage(browser,false,findings)
    const frame=await openBase(page,url,mode,views[0].pose)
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

const inputs=['src','data','public','package-lock.json','vite.config.ts','pilot.html','slice.html','index.html','scripts/coverage/views.cjs']
function fingerprint() {
  return hash(git('ls-tree','-r','HEAD','--',...inputs))
}

function verifyView(view,dir,photoDir='public/photos-ref') {
  const errors=[]
  if (!view.photos.length) errors.push(view.id+' missing photo references')
  for (const photo of view.photos) {
    const file=path.join(photoDir,photo+'.jpg')
    if (!fs.existsSync(file)||!fs.statSync(file).size) errors.push(view.id+' missing photo '+photo)
  }
  for (const expected of ['layout','details','midday','golden']) {
    const matches=view.captures.filter(c=>(c.mode==='afterlight'?c.camera.light:c.mode)===expected)
    if (matches.length!==1) { errors.push(view.id+' expected one '+expected+' image'); continue }
    const {camera,file,sha256,mode}=matches[0]
    if (!cameraMatches(view.pose,camera) || camera.fov!==62) errors.push(view.id+' '+expected+' camera fallback')
    if (mode==='afterlight'?camera.quality!==tier:camera.details!==(mode==='layout'?'off':'done'))
      errors.push(view.id+' wrong quality '+expected)
    const image=path.join(dir,file)
    if (!fs.existsSync(image)||hash(fs.readFileSync(image))!==sha256) errors.push(view.id+' missing or changed image '+file)
  }
  return errors
}

function verify(report,dir) {
  const errors=[]
  if (report.views.length!==Object.keys(controls).length) errors.push('Unexpected view count')
  if (report.inputHash!==fingerprint()) errors.push('Stale input hash')
  for (const [id,area] of Object.entries(controls)) {
    const matches=report.views.filter(v=>v.id===id&&v.area===area)
    if (matches.length!==1) errors.push('Missing or duplicate '+id)
    else errors.push(...verifyView(matches[0],dir))
  }
  for (const name of ['desktop','touch-emulation']) {
    const profile=report.profiles.find(p=>p.name===name)
    if (!profile || profile.trips.length<3) { errors.push('Missing trips for '+name); continue }
    for (const trip of profile.trips) {
      if (trip.legs.map(l=>l.end.region).join(',')!=='elena,eva' ||
          trip.legs.some(l=>!l.end.walkable || !l.framesMs.length)) errors.push(name+' incomplete trip')
    }
    if (name==='desktop') {
      const turn=profile.heldTurn
      if (!turn || turn.frames<1 || turn.after.yaw-turn.before.yaw<1) errors.push('Desktop held-turn check missing')
    } else if (Math.abs(profile.look[0]-profile.look[1])<1) errors.push('No touch look response')
    if (profile.captures.length!==3) errors.push('Expected both approaches and note for '+name)
    for (const {file,sha256} of profile.captures) {
      const image=path.join(dir,file)
      if (!fs.existsSync(image)||hash(fs.readFileSync(image))!==sha256) errors.push('Missing or changed image '+file)
    }
    if (!cameraMatches(note.pose,profile.note.reopen)) errors.push(name+' saved-note camera fallback')
  }
  return errors
}
// A real file can still show only a blank wall. Keep it for the area reviewer.
function checkFrames(views,dir) {
  const captures=views.flatMap(view=>view.captures)
  const script=`
from PIL import Image
import json, sys
for name in sys.argv[1:]:
    with Image.open(name) as frame:
        print(json.dumps([*frame.size, frame.convert("RGB").getcolors(1) is not None]))
`
  const lines=execFileSync('python3',['-c',script,...captures.map(c=>path.join(dir,c.file))],
    {encoding:'utf8'}).trim().split('\n')
  const findings=[]
  captures.forEach((capture,index)=>{
    const [width,height,flat]=JSON.parse(lines[index])
    if (width!==desktop.width||height!==desktop.height) throw Error('Wrong dimensions: '+capture.file)
    capture.flat=flat
    if (flat) findings.push(capture.file+' is a single colour. Unverified view, check camera obstruction.')
  })
  return findings
}
function record(views,profiles,findings,browser,out,dir) {
  for (const p of profiles) {
    if (p.name==='desktop' && Math.abs(p.look[0]-p.look[1])<.1)
      findings.push('Desktop 350 ms ArrowRight tap produced no measurable turn')
  }
  findings.push(...checkFrames(views,dir))
  const report={version:1,revision:git('rev-parse','HEAD'),inputHash:fingerprint(),browser,
    recordedAt:new Date().toISOString(),
    captureDir:path.relative(path.dirname(out),dir),viewport:desktop,dpr:1,
    physicalPhone:{status:'untested',proposed:'iPhone 13 Safari'},
    sourceNote:{id:note.id,revision:'493929e2c0bec0029596d4c472f7cb385b0f77b4',
      path:'feedback/play-notes/'+note.id+'/note.json',fov:70,viewport:{width:1440,height:652,dpr:2},
      yaw:179.4,pitchDown:6,position:[-155.194622165508,2.33419991997741,34.83998222295409]},
    views,profiles,findings:[...new Set(findings)]}
  const errors=verify(report,dir)
  report.errors=[...errors,...findings.filter(x=>/error|missing|failed/i.test(x))]
  fs.mkdirSync(path.dirname(out),{recursive:true})
  fs.writeFileSync(out,JSON.stringify(report,null,2)+'\n')
  if (report.errors.length) throw Error(report.errors.join('\n'))
}
async function main() {
  if (process.argv.includes('--v2')) return require('./protected/run.cjs').main({
    launch, profile, fingerprint, openBase, desktopTurn, pilot, auditPage, readCamera, stats, git, hash, desktop, tier, cameraMatches
  })
  const {values:{url,out,images,check}}=parseArgs({options:{
    url:{type:'string',default:'http://localhost:4553'},out:{type:'string',default:'layout-checks.local/views.json'},
    images:{type:'string'},check:{type:'boolean'}
  }})
  if (check) {
    const report=JSON.parse(fs.readFileSync(out,'utf8'))
    const errors=[...report.errors,...verify(report,path.resolve(path.dirname(out),report.captureDir))]
    if (errors.length) throw Error(errors.join('\n'))
    console.log('Verified',report.views.length,'views and',report.profiles.length,'browser profiles')
    return
  }
  if (git('status','--porcelain','--',...inputs)) throw Error('Commit audit inputs before recording')
  const dir=images||out+'.images'
  fs.mkdirSync(dir,{recursive:true})
  const browser=await launch()
  try {
    const findings=[]
    const profiles=[]
    for (const touch of [false,true]) profiles.push(await profile(browser,url,dir,touch,findings))
    await desktopTurn(browser,url,profiles[0],findings)
    const views=await comparePilot(browser,url,dir,findings)
    await compareBase(browser,url,dir,views,findings)
    record(views,profiles,findings,browser.version(),out,dir)
  } finally { await browser.close() }
}
module.exports={hash,git,cameraMatches,stats,fingerprint,verifyView,verify,checkFrames}
if (require.main===module) main().catch(error=>{ console.error(error); process.exitCode=1 })
