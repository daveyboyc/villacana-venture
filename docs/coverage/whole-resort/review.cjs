// Run from the repository root with the matching Vite server. No scene edits.
const fs = require('node:fs')
const path = require('node:path')
const {chromium} = require('playwright')
const {cameraMatches} = require('../../../scripts/coverage/views.cjs')
const {edges} = require('../walk/report.json')
const url = process.env.PILOT_BASE || 'http://127.0.0.1:4568'
const dir = process.env.REVIEW_OUT || path.join(__dirname,'captures')
fs.mkdirSync(dir,{recursive:true})

async function review(browser,id,profile) {
  const touch = profile==='touch'
  const edge = edges.find(e=>e.id==='walk:'+id)
  const low = profile==='low'
  const [x,z] = edge.points[1]
  const cam = id==='promenade'?'P2F':'L3P'
  const yaw = id==='promenade'?293:330
  const replay = low
    ? `/afterlight?cam=${cam}&pose=${x},${z},${yaw},-34&hud=1&autostart=1&q=performance&t=midday`
    : edge.forward.replay
  const requested = new URL(url+replay).searchParams.get('pose').split(',').map(Number)
  const viewport = touch ? {width:390,height:844} : {width:800,height:450}
  const name = id+'-'+profile
  const result = {id:edge.id,replay,requested,viewport,touch,browser:browser.version(),
    errors:[],shots:[],legs:[]}
  console.log('Loading',name)
  const page = await browser.newPage({viewport,deviceScaleFactor:1,hasTouch:touch,isMobile:touch})
  page.setDefaultTimeout(600000)
  await page.routeWebSocket('**/*',()=>{})
  page.on('pageerror',e=>result.errors.push(e.message))
  page.on('response',r=>{if(r.status()>=400)result.errors.push([r.status(),r.url()])})
  page.on('requestfailed',r=>{if(r.resourceType()==='image')result.errors.push(r.url())})
  await page.addInitScript(()=>document.addEventListener('webglcontextlost',()=>window.lost=true,true))
  await page.goto(url+replay)
  await page.waitForFunction(()=>window.__pilot?.frames>=3)
  const cdp = await page.context().newCDPSession(page)
  const stick = touch ? await page.locator('#stick').boundingBox() : null
  const settle = ()=>page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))
  async function shot(label) {
    await settle()
    const file = name+'-'+label+'.jpg'
    const data = await page.evaluate(()=>{
      if(window.lost)throw Error('WebGL context lost')
      const {region,camera:c,player:p,world:w,store} = window.__pilot
      return {region,position:c.position.toArray(),yaw:-c.rotation.y*180/Math.PI,pitch:c.rotation.x*180/Math.PI,
        fov:c.fov,quality:store.value.quality,time:store.value.time,ground:w.groundY(p.x,p.z),walkable:w.walkable(p.x,p.z)}
    })
    console.log(file,data.region,data.position)
    await page.screenshot({path:path.join(dir,file),type:'jpeg',quality:88})
    result.shots.push({file,...data})
    return data
  }
  const save = async()=>{
    fs.writeFileSync(path.join(dir,name+'.json'),JSON.stringify(result,null,2)+'\n')
    await page.close()
    if(result.control?.walkable||result.errors.length)throw Error('Review '+name+' findings')
  }
  if(low) {
    await page.keyboard.press('c')
    await page.waitForFunction(()=>{
      const {player,camera}=window.__pilot
      return camera.position.y-player.y<1.24
    })
    const view = await shot('coast')
    if(!cameraMatches(requested,view)||view.region!==edge.regions[1])throw Error('Low pose fallback')
    return save()
  }
  const start = await shot('out')
  if(!cameraMatches(requested,start)||start.region!==edge.regions[0])throw Error('Replay fallback')
  for(const forward of [true,false]) {
    const to = edge.regions[forward?1:0]
    const key = forward?'w':'s'
    await page.evaluate(()=>{
      const run = window.probe = {samples:[],veil:[]}
      const veil = document.querySelector('#veil')
      const t = performance.now()
      const elapsed = ()=>Math.round(performance.now()-t)
      run.observer = new MutationObserver(()=>run.veil.push({ms:elapsed(),on:veil.classList.contains('on'),label:veil.textContent}))
      run.observer.observe(veil,{attributes:true,attributeFilter:['class']})
      function sample(){
        const {player:{x,z},world,region,frames} = window.__pilot
        if(run.samples.at(-1)?.frame!==frames || run.samples.at(-1)?.region!==region)
          run.samples.push({ms:elapsed(),frame:frames,x,z,region,ground:world.groundY(x,z),walkable:world.walkable(x,z)})
        run.token = requestAnimationFrame(sample)
      }
      sample()
    })
    if(touch)await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[
      {x:stick.x+stick.width/2,y:stick.y+stick.height*(forward ? .2 : .8)}]})
    else await page.keyboard.down(key)
    await page.waitForFunction(to=>window.__pilot.moving||window.__pilot.region===to,to)
    if(touch)await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
    else await page.keyboard.up(key)
    await page.waitForFunction(to=>!window.__pilot.moving&&window.__pilot.region===to,to)
    await settle()
    const trace = await page.evaluate(()=>{
      const run = window.probe
      cancelAnimationFrame(run.token)
      run.observer.disconnect()
      return {samples:run.samples,veil:run.veil}
    })
    result.legs.push({to,...trace})
    const end = await shot(forward?'across':'home')
    if(!end.walkable||end.region!==to)throw Error('Bad arrival '+to)
    if(forward&&id==='lawn'){
      result.control = await page.evaluate(()=>{
        const {world}=window.__pilot
        return {water:[-89.74,188.06],walkable:world.walkable(-89.74,188.06)}
      })
    }
    // Stationary inspection only. Restore heading before backing up.
    await page.evaluate(()=>{ window.__pilot.player.yaw+=Math.PI })
    await shot(forward?'back':'returned')
    await page.evaluate(()=>{ window.__pilot.player.yaw-=Math.PI })
    await settle()
  }
  if(id==='promenade'){
    result.control = await page.evaluate(async()=>{
      const {BEACH_BOLLARD}=await import('/src/pilot/areas/X3/plan.ts')
      return {bollard:BEACH_BOLLARD,walkable:window.__pilot.world.walkable(...BEACH_BOLLARD)}
    })
  }
  await save()
}
async function main(){
  const browser = await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE||undefined,
    args:['--enable-unsafe-swiftshader']})
  try {
    const cases = ['promenade','lawn'].flatMap(id=>['desktop','touch','low'].map(profile=>[id,profile]))
    const selected = cases.filter(([id,p])=>!process.argv[2]||[p,id+'-'+p].includes(process.argv[2]))
    if(!selected.length)throw Error('Unknown profile')
    for(const [id,profile] of selected)await review(browser,id,profile)
  } finally {await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
