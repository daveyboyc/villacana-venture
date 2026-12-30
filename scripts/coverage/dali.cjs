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
  check(!world.walkable(-175.099,128.355), 'open D2 hedge')
  if (!off) {
    const hedge = root().getObjectByName('dali-west-hedge')
    check(hedge.children.length > 0, 'missing hedge')
    for (const {position:p} of hedge.children) {
      check(world.base.blocked(p.x,p.z), 'open hedge at '+[p.x,p.z])
    }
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
  const front = (await import('/data/dali_frontages.json')).default
  for (const wall of front.walls) for (let i=1; i<wall.points.length; i++) {
    const [x,z] = wall.points[i-1], [u,v] = wall.points[i]
    for (let j=0; j<=50; j++) {
      check(world.base.blocked(x+(u-x)*j/50,z+(v-z)*j/50) !== off, wall.id)
    }
  }
  for (const d of front.details.wallDoors) {
    check(world.base.blocked(...d.at) !== off && !!world.group.getObjectByName(d.id) !== off,d.id)
  }
  check(!world.base.blocked(-151.61,154.91),'Patricia opening')
  const views = {
    D2: [-194.62,82.22,153.53,-8], D2R: [-174.072065,123.487328,333.53,-9],
    D2E: [-171.9,123.35,59,-16], fence: [...street(19,0),222,-5],
    west12: [...street(12,0),225,4], west30: [...street(30,0),240,4], west45: [...street(45,0),250,4],
    bays: [...street(22,0),99,-5], south: [...street(91,1),63,-6,grade(91)+1.62],
  }
  // Test the mounted transforms, including each anchor's scale. Far tree
  // meshes share geometry, but bark and foliage have separate instance matrices.
  const trees = new Map()
  world.group.updateWorldMatrix(true, true)
  world.group.traverse(o => {
    if (!o.name.startsWith('dali-backdrop-')) return
    const trunk = /-(bark|trunk)$/.test(o.material.name)
    const matrix = o.matrixWorld.clone()
    o.geometry.computeBoundingBox()
    o.userData.indices.forEach((index, i) => {
      o.getMatrixAt(i, matrix)
      const box = o.geometry.boundingBox.clone().applyMatrix4(matrix.premultiply(o.matrixWorld))
      const tree = trees.get(index) || {top:-Infinity, crown:Infinity}
      if (trunk) tree.top = Math.max(tree.top, box.max.y)
      else tree.crown = Math.min(tree.crown, box.min.y)
      trees.set(index, tree)
    })
  })
  check(trees.size === (off ? 0 : 102), 'wrong Dalí screen size')
  const gaps = [...trees].filter(([,t]) => t.top < t.crown)
    .map(([index,t]) => [index, t.crown-t.top])
  const cars = []
  world.group.traverse(o => {
    if (o.userData.carParkCar && o.name.startsWith('dali-car-')) cars.push(o)
  })
  check(cars.length === (off ? 0 : 5), 'wrong bay selection')
  for (const car of cars) check(world.base.blocked(car.position.x,car.position.z), car.name)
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
  return {posts,blocked,clear,frames,trees:[...trees.keys()],gaps}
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
    await page.goto(url+'/afterlight?cam=D2&q=performance&hud=0&t=midday'+(off?'&disableFamily=dali-west-fence&disableFamily=dali-frontages&disableFamily=dali-backdrop':''))
    await page.waitForFunction(() => window.__pilot?.frames >= 2,null,{timeout:300000})
    const report = await page.evaluate(probe,{off,touch})
    const gaps = fs.readFileSync('docs/coverage/geometry/gaps.csv','utf8').split('\n')
      .filter(row => row.split(',')[1] === '"dali"').join('\n')
    for (const i of report.trees) {
      const [kind,x,z] = require('../../data/backdrop.json').trees[i]
      const source = JSON.stringify(['addBackdropTrees',kind,[x,z]])
      const hash = require('node:crypto').createHash('sha256').update(source).digest('hex').slice(0,24)
      assert.ok(gaps.includes('anchor:'+hash), source)
    }
    report.trees = report.trees.length
    for (const f of report.frames) {
      fs.writeFileSync(out+'/'+f.id+'-'+f.light+'.jpg', Buffer.from(f.jpeg,'base64'))
      delete f.jpeg
    }
    console.log({off,touch,...report,frames:report.frames.length,errors})
    assert.deepEqual(report.gaps, [], 'backdrop trunk below crown [index, gap in metres]')
    assert.deepEqual(errors,[])
  } finally { await browser.close() }
}
run().catch(e=>{ console.error(e); process.exitCode=1 })
