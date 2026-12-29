// PILOT_BASE=http://127.0.0.1:4878 node scripts/coverage/dali.cjs layout-checks.local/on [--off] [--touch]
const fs = require('node:fs')
const assert = require('node:assert/strict')
const { chromium } = require('playwright')
const off = process.argv.includes('--off'), touch = process.argv.includes('--touch')
const out = process.argv[2]
const url = process.env.PILOT_BASE || 'http://127.0.0.1:4878'

async function probe({off, touch}) {
  const {world, player, camera, updateSections} = window.__pilot
  const {street, grade, daliWalk} = await import('/src/pilot/areas/D2/plan.ts')
  const layout = (await import('/data/dali_cervantes.json')).default
  const fence = layout.barriers.find(b => b.id === 'dali-west-fence')
  function check(ok, reason) { if (!ok) throw Error(reason) }
  const fallback = world.group.getObjectByName('D2-straight-edge')
  const root = () => world.group.getObjectByName(fence.id)
  check(fallback.visible === off && !!root() !== off, 'wrong fence owner')
  let blocked = 0, clear = 0, posts = 0
  for (let i=1; i<fence.points.length; i++) {
    const [x,z] = fence.points[i-1], [u,v] = fence.points[i]
    const length = Math.hypot(u-x,v-z)
    posts += 1 + Math.floor(length/2.5)
    for (let j=0; j<=Math.ceil(length*10); j++) {
      const t = j / Math.ceil(length*10)
      const p = [x+(u-x)*t,z+(v-z)*t]
      check(world.base.blocked(...p) !== off, 'fence leak or retained collision '+p)
      if (!off) blocked++
    }
  }
  if (!off) {
    const poles = []
    root().traverse(o => { if (o.name === fence.id+'-post') poles.push(o) })
    check(poles.length === posts, 'post count '+poles.length+' expected '+posts)
  }
  for (let s=-1; s<53; s+=.2) for (let r=-1.8; r<=10; r+=.2) {
    const p = street(s,r)
    if (!daliWalk(...p)) continue
    check(world.walkable(...p), 'blocked road or crossing '+p)
    clear++
  }
  const views = {
    D2: [-194.62,82.22,153.53,-8], D2R: [-174.072065,123.487328,333.53,-9],
    D2E: [-171.9,123.35,59,-16], fence: [...street(19,0),222,-5],
    bays: [...street(22,0),99,-5], south: [...street(101,1),85,0,grade(101)+1.62],
  }
  const frames = []
  for (const light of ['midday','golden']) {
    const menu = document.querySelector('#s-time')
    menu.value = light
    menu.dispatchEvent(new Event('change'))
    for (const [id,pose] of Object.entries(views)) {
      if (touch && !['D2','fence'].includes(id)) continue
      player.teleport(...pose)
      updateSections(true)
      player.apply(camera,0,0)
      await new Promise(requestAnimationFrame)
      frames.push({id,light,pose,walkable:world.walkable(pose[0],pose[1]),
        jpeg:document.querySelector('#view').toDataURL('image/jpeg',.91).split(',')[1]})
    }
  }
  world.base.leave()
  check(!root() && fallback.visible && !world.base.blocked(...fence.points[1]), 'retained on leave')
  await world.base.mount()
  await world.base.mount()
  check(fallback.visible === off && !!root() !== off, 'remount failed')
  return {posts,blocked,clear,frames}
}
async function run() {
  fs.mkdirSync(out,{recursive:true})
  const browser = await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
    args:['--use-gl=angle','--use-angle='+(process.env.ANGLE || 'swiftshader'),'--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox']})
  try {
    const page = await browser.newPage({viewport: touch ? {width:390,height:844} : {width:800,height:540}, hasTouch:touch,isMobile:touch})
    const errors = []
    page.on('pageerror', e => errors.push(e.message))
    page.on('console', m => { if (/GL_INVALID|WebGL:|Shader Error|Afterlight kept authored/.test(m.text())) errors.push(m.text().slice(0,300)) })
    await page.routeWebSocket('**/*', () => {})
    await page.goto(url+'/afterlight?cam=D2&q=performance&hud=0&t=midday'+(off?'&disableFamily=dali-west-fence':''))
    await page.waitForFunction(() => window.__pilot?.frames >= 2,null,{timeout:300000})
    const report = await page.evaluate(probe,{off,touch})
    for (const f of report.frames) {
      fs.writeFileSync(out+'/'+f.id+'-'+f.light+'.jpg', Buffer.from(f.jpeg,'base64'))
      delete f.jpeg
    }
    console.log({off,touch,...report,frames:report.frames.length,errors})
    assert.deepEqual(errors,[])
  } finally { await browser.close() }
}
run().catch(e=>{ console.error(e); process.exitCode=1 })
