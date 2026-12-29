// #676. Reproduce two failures on the running player. A passing check preserves
// the diagnosis, including both failed directions. Revisit it after any repair.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const {chromium} = require('playwright')
const {DALI_OUTPUT: out, PILOT_BASE: url = 'http://localhost:4676', PLAYWRIGHT_CHROMIUM_EXECUTABLE} = process.env
if (!out) throw Error('Set DALI_OUTPUT to a scratch directory')
fs.mkdirSync(out, {recursive: true})
const save = (file, value) => fs.writeFileSync(path.join(out, file+'.json'), JSON.stringify(value, null, 1)+'\n')
const poses = {
  D2E: [-164.08363, 122.7668, 154, -42],
  D2R: [-174.11664, 123.39781, 154, -9],
}
const distance = ([x,z],[a,b]) => Math.hypot(x-a,z-b)

async function open(browser, touch, errors) {
  const viewport = touch ? {width:390,height:844} : {width:720,height:420}
  const p = await browser.newPage({viewport, hasTouch:touch, isMobile:touch, deviceScaleFactor:1})
  // Shared software renderers can spend over 15 minutes compiling shaders.
  p.setDefaultTimeout(process.env.VIEWS_MESA ? 2400000 : 900000)
  p.on('pageerror', e => {console.error('Page error',e.message); errors.push(e.message)})
  await p.routeWebSocket('**/*',()=>{})
  p.on('response', r => {
    if (r.status()>=400 && r.url().startsWith(url)) errors.push([r.status(),r.url()])
  })
  return p
}

// Use the installed Three version for raycasts even when checking Pages.
async function install(lib) {
  const T = await import(lib)
  const a = window.__pilot, {world:w,player:p,camera:c} = a
  if (a.region!=='elena' || document.querySelector('#hud').hidden) throw Error('Wrong scene or missing controls')
  const ray = new T.Raycaster(new T.Vector3(), new T.Vector3(0,-1,0),0,0.8)
  const meshes = []
  w.group.updateMatrixWorld(true)
  w.group.traverseVisible(m => {
    if (!m.isMesh || m.isInstancedMesh || !m.layers.test(c.layers)) return
    const g = m.geometry
    if (!g.boundingBox) g.computeBoundingBox()
    const b = g.boundingBox.clone().applyMatrix4(m.matrixWorld)
    if (b.max.z>115 && b.min.z<130 && b.max.x>-180 && b.min.x<-159) meshes.push(m)
  })
  function sample() {
    const {x,z} = p, y = w.groundY(x,z)
    ray.ray.origin.set(x,y+0.4,z)
    const hit = ray.intersectObjects(meshes,false).find(h => {
      const m = Array.isArray(h.object.material) ? h.object.material[h.face.materialIndex] : h.object.material
      return m.visible && m.colorWrite && m.opacity>=0.95 && h.face.normal.clone().transformDirection(h.object.matrixWorld).y>0.5
    })
    if (!w.walkable(x,z) || a.moving || a.region!=='elena') throw Error('Transfer or lost ground')
    return {frame:a.frames, x,z,y, camera:c.position.toArray(), surface:hit?.object.name, delta:hit?hit.point.y-y:null}
  }
  window.log = []
  function poll() {
    if (window.recording) window.log.push(sample())
    requestAnimationFrame(poll)
  }
  poll()
  window.info = () => ({start:sample(), fov:c.fov, yaw:-c.rotation.y*180/Math.PI, pitch:c.rotation.x*180/Math.PI,
    time:a.store.value.time, tier:a.store.value.quality, bundle:[...document.scripts].map(s=>s.src).filter(Boolean)})
}

async function walk(browser,touch,cam,page,errors,inputOnly) {
  const pose = poses[cam], device = touch?'touch':'keys', id = cam+'-'+device
  const addr = url+'/afterlight?cam='+cam+'&pose='+pose+'&t=midday&q=performance&autostart=1'+(touch?'&w=108&h=234':'&w=192&h=112')
  console.log(id,addr)
  if(cam==='D2E'){
    // Optional CPU diagnostic. Leave input, camera, meshes, Player and world
    // intact. Suppress only the final image pass. Never use this as visual QA.
    if(inputOnly) await page.addInitScript(()=>{
      Object.defineProperty(window,'__pilot',{configurable:true,set(api){
        api.pipeline.render=()=>{}
        Object.defineProperty(window,'__pilot',{value:api,configurable:true})
      }})
    })
    await page.goto(addr,{waitUntil:'domcontentloaded'})
    await page.waitForFunction(()=>window.__pilot?.frames>=2,null,{polling:300})
    console.log('Loaded',id)
    const lib = 'data:text/javascript;base64,'+fs.readFileSync(require.resolve('three').replace(/three\.cjs$/,'three.module.js')).toString('base64')
    await page.evaluate(install,lib)
  } else {
    // Independent start within this same loaded scene. Never reset mid-trip.
    await page.evaluate(async pose=>{
      const a=window.__pilot
      if (!a.world.walkable(...pose)) throw Error('D2R unavailable')
      a.player.teleport(...pose)
      a.updateSections(true)
      await new Promise(requestAnimationFrame)
    },pose)
  }
  const info = await page.evaluate(()=>window.info())
  console.log(id,info.start)
  const {x,z,camera} = info.start
  assert.ok(distance([x,z],pose)<0.01 && distance([camera[0],camera[2]],pose)<0.02 && Math.abs(info.yaw-pose[2])<0.2 && Math.abs(info.pitch-pose[3])<0.2, 'fallback')
  const cdp = await page.context().newCDPSession(page)
  const stick = await page.locator('#stick').boundingBox()
  async function press(d,down) {
    if (!touch) return page.keyboard[down?'down':'up'](d>0?'w':'s')
    await cdp.send('Input.dispatchTouchEvent',{type:down?'touchStart':'touchEnd',touchPoints:down?[
      {x:stick.x+stick.width/2,y:stick.y+stick.height*(0.5-0.43*d),id:1}
    ]:[]})
  }
  const report = {inputOnly,addr,entry:cam==='D2E'?'url':'same scene',device,viewport:page.viewportSize(),browser:browser.version(),info,errors}
  for (const d of [1,-1]) {
    const leg = d>0?'forward':'return'
    await page.evaluate(()=>{window.log=[]; window.recording=true})
    await press(d,true)
    await page.waitForFunction(({x,z,d})=>{
      const a = window.log.at(-1), b = window.log.at(-6)
      if (!b) return false
      return window.log.length>220 || (d>0 ? Math.hypot(a.x-x,a.z-z)>0.8 && Math.hypot(a.x-b.x,a.z-b.z)<0.001 : Math.hypot(a.x-x,a.z-z)<0.23)
    },{x,z,d})
    await press(d,false)
    const rows = await page.evaluate(()=>{window.recording=false;return window.log})
    const last = rows.at(-1), travel = Math.hypot(last.x-x,last.z-z)
    const closest = Math.min(...rows.map(r=>Math.hypot(r.x-x,r.z-z)))
    report[leg] = {last,closest,frames:rows.length,travel,maxDelta:Math.max(...rows.map(r=>Math.abs(r.delta))),missing:rows.filter(r=>r.delta===null).length}
    save(id,report)
    console.log(id,leg,report[leg])
    assert.ok(rows.length<=220 && !report[leg].missing && report[leg].maxDelta<0.03, 'ground or timeout')
    if (d>0) {
      const expected = cam==='D2E'?[-163.28,124.08]:[-173.225,125.094]
      assert.ok(distance([last.x,last.z],expected)<0.25, 'unexpected stop')
    } else assert.ok(rows.some(r=>Math.hypot(r.x-x,r.z-z)<0.23), 'failed retreat')
  }
  assert.deepEqual(errors,[])
}

async function main(){
  const mode=process.argv[2] || 'walk'
  const inputOnly=process.argv.includes('--input-only')
  assert.ok(['walk','keys','touch','compare','base'].includes(mode))
  const visual=mode==='compare'||mode==='base'
  if (inputOnly) assert.ok(!visual,'Visual review requires rendering')
  // End each browser session before the next. On SwiftShader the prior
  // renderer can continue compiling shaders even after closing its tab.
  for (const touch of mode==='walk'?[false,true]:[mode==='touch']) {
    const browser = await chromium.launch({executablePath:PLAYWRIGHT_CHROMIUM_EXECUTABLE,
      args:process.env.VIEWS_MESA
        ? ['--use-gl=angle','--use-angle=gl-egl','--ignore-gpu-blocklist','--disable-software-rasterizer']
        : ['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']})
    try {
      if (visual) {
        await require('./local.cjs')[mode]({browser,open,url,poses,out,save})
      } else {
        const errors=[], page=await open(browser,touch,errors)
        for (const cam of Object.keys(poses)) await walk(browser,touch,cam,page,errors,inputOnly)
        if (!touch && process.argv.includes('--trace')) save('routes',await require('./local.cjs').trace(page))
      }
    } finally {await browser.close()}
  }
}
main().catch(e=>{console.error(e);process.exitCode=1})
