// Eye-height captures and structure checks for the inherited north courtyard houses (#757).
// node scripts/coverage/northCourt.cjs <out> [--off] [--touch] [--views=NCNORTH,NCEAST]
const {chromium} = require('playwright')
const fs = require('node:fs')
const assert = require('node:assert/strict')
const out = process.argv[2] || 'layout-checks.local/north-court'
const off = process.argv.includes('--off'), touch = process.argv.includes('--touch')
const only = process.argv.find(a => a.startsWith('--views='))?.slice(8).split(',')
const url = process.env.PILOT_BASE || 'http://127.0.0.1:4856'
const views = (only ?? ['NCNORTH','NCEAST','NCREAR','NCWEST','NCAPPROACH'])

async function inspect() {
  const { world } = window.__pilot
  const { Raycaster, Vector3 } = await import('/node_modules/.vite/deps/three.js')
  const { northCourtShells, northCourtPatios } = await import('/src/pilot/coverage/northCourt.ts')
  const { x3Y } = await import('/src/pilot/areas/X3/plan.ts')
  const map = (await import('/public/map/skeleton.json')).default
  const check = (ok, message) => { if (!ok) throw Error(message) }
  world.group.updateMatrixWorld(true)
  const root = world.group.getObjectByName('north-court-massing')
  const ground = world.group.getObjectByName('north-court-ground')
  const ray = new Raycaster(), down = new Vector3(0,-1,0)
  const hit = (x, z, o) => { ray.set(new Vector3(x,40,z), down); return ray.intersectObject(o, true)[0]?.point.y }
  const middle = r => { const s = r.reduce((a,p) => [a[0]+p[0],a[1]+p[1]],[0,0]); return s.map(v => v/r.length) }
  let below = Infinity, above = -Infinity
  const levels = {}
  for (const id of [...northCourtShells, ...northCourtPatios]) {
    const b = map.buildings.find(o => o.id === id)
    const mesh = root.getObjectByName('building:'+id)
    check(mesh?.userData.sourceId === 'building:'+id, 'identity '+id)
    mesh.geometry.computeBoundingBox()
    const box = mesh.geometry.boundingBox.clone().applyMatrix4(mesh.matrixWorld)
    const height = b.floors ? b.floors*map.floorHeight : 0.035
    for (const [x,z] of b.ring) {
      const g = hit(x,z,ground) ?? x3Y(x,z)-.1 // six patios stand on X3's terrain
      below = Math.min(below, g-box.min.y)
      if (!b.floors) above = Math.max(above, g-box.max.y)
    }
    const [x,z] = middle(b.ring)
    if (b.floors) check(world.base.blocked(x,z), 'open shell '+id)
    check(!world.walkable(x,z), 'walkable '+id)
    levels[id] = { roof:+box.max.y.toFixed(3), floor:+(box.max.y-height).toFixed(3) }
  }
  check(below > .3, 'floating foot '+below)
  check(above < 0, 'buried patio '+above)
  // The new ground meets X3's terrain along the shared edge, with no step or gap.
  const old = []
  world.group.getObjectByName('X3').children.forEach(o => { if (o.name === 'X3-mesh') old.push(o) })
  let step = 0
  for (let x=-32.5; x<36; x+=2) {
    ray.set(new Vector3(x,40,-85.98), down)
    const ys = ray.intersectObjects(old,false).map(h => h.point.y), y = hit(x,-86.02,ground)
    check(ys.length && y !== undefined, 'seam '+x)
    step = Math.max(step, Math.min(...ys.map(v => Math.abs(v-y))))
  }
  const parts = {}
  world.group.getObjectByName('model-house-fronts').traverse(o => {
    if (o.isInstancedMesh) parts[o.name] = (parts[o.name] ?? 0)+o.count
  })
  // Loader lifecycle: gone after leave, back once after mount.
  world.base.leave()
  check(!world.group.getObjectByName('north-court-massing') && !world.base.blocked(-9.3,-98.6), 'retained')
  await world.base.mount()
  let copies = 0
  world.group.traverse(o => { if (o.name === 'north-court-massing') copies++ })
  check(copies === 1, 'remount '+copies)
  return { below, above, step, parts, levels }
}

async function run(browser) {
  fs.mkdirSync(out, {recursive:true})
  const page = await browser.newPage({viewport: touch ? {width:390,height:844} : {width:800,height:600}, hasTouch:touch, isMobile:touch, deviceScaleFactor:1})
  page.setDefaultTimeout(400000)
  await page.routeWebSocket('**/*', () => {})
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  page.on('console', m => { if (/GL_INVALID|WebGL:|Shader Error|Afterlight kept authored/.test(m.text())) errors.push(m.text().slice(0,300)) })
  const disabled = off ? '&disableFamily=north-court-ground&disableFamily=north-court-houses' : ''
  await page.goto(url+'/afterlight?cam='+views[0]+'&q=performance&hud=0&t=midday'+disabled)
  await page.waitForFunction(() => window.__pilot?.frames >= 2)
  const frames = await page.evaluate(async views => {
    const { player, camera, world, pipeline } = window.__pilot
    const { northCourtReview } = await import('/src/pilot/areas/X3/views.ts')
    const { info } = pipeline.renderer
    info.autoReset = false
    const frames = []
    for (const light of ['midday','golden']) {
      const menu = document.querySelector('#s-time')
      menu.value = light
      menu.dispatchEvent(new Event('change'))
      for (const id of views) {
        const v = northCourtReview(id)
        player.teleport(v.x, v.z, v.yaw, v.pitch, v.y)
        player.apply(camera,0,0)
        info.reset()
        await new Promise(requestAnimationFrame)
        frames.push({id, light, position:camera.position.toArray(), walkable:world.walkable(v.x,v.z), calls:info.render.calls,
          triangles:info.render.triangles, jpeg:document.querySelector('#view').toDataURL('image/jpeg',.9).split(',')[1]})
      }
    }
    return frames
  }, views)
  for (const f of frames) {
    fs.writeFileSync(`${out}/${f.id}-${f.light}.jpg`, Buffer.from(f.jpeg,'base64'))
    delete f.jpeg
  }
  const structure = off ? null : await page.evaluate(inspect)
  fs.writeFileSync(out+'/report.json', JSON.stringify({off, touch, errors, frames, structure}, null, 2)+'\n')
  console.log(frames.map(f => `${f.id} ${f.light} ${f.calls} ${f.triangles} ${f.walkable}`).join('\n'))
  if (structure) console.log(JSON.stringify({...structure, levels:undefined}))
  assert.deepEqual(errors, [])
}

chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE, args:['--use-gl=angle','--use-angle='+(process.env.ANGLE || 'gl-egl'),'--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox']})
  .then(async browser => { try { await run(browser) } finally { await browser.close() } })
  .catch(err => { console.error(err); process.exitCode = 1 })
