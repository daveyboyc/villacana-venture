// Eye-height captures and structure checks for the inherited north lanes (#757, #758).
// node scripts/coverage/northLanes.cjs <out> [--off] [--touch] [--views=NLWEST,NLEAST]
const {chromium} = require('playwright')
const fs = require('node:fs')
const assert = require('node:assert/strict')
const out = process.argv[2] || 'layout-checks.local/north-lanes'
const off = process.argv.includes('--off'), touch = process.argv.includes('--touch')
const views = process.argv.find(a => a.startsWith('--views='))?.slice(8).split(',') ?? ['NLWEST','NLEAST','NLLOIRA','NLBOLIVIA']
const url = process.env.PILOT_BASE || 'http://127.0.0.1:4857'

async function inspect(off) {
  const { world } = window.__pilot
  const { Raycaster, Vector3, Matrix4 } = await import('/node_modules/.vite/deps/three.js')
  const map = (await import('/public/map/skeleton.json')).default
  const check = (ok, message) => { if (!ok) throw Error(message) }
  world.group.updateMatrixWorld(true)
  const find = name => world.group.getObjectByName(name)
  const ground = find('north-lanes-ground')
  const sources = new Set()
  world.group.traverse(o => {
    if (o.userData.sources) for (const id of o.userData.sources) sources.add(id)
  })
  check(!!ground !== off && !!find('north-lanes-outdoors') !== off, 'family toggle')
  check(sources.size === (off ? 0 : 36), 'plant selections '+sources.size)
  const surfaces = find('X3').children.filter(o => o.isMesh && o.material === find('ground').material)
  if (ground) surfaces.push(ground)
  const openings = []
  find('north-lanes-fronts')?.traverse(o => {
    if (o.name !== 'facade-kit:far') return
    for (let i=0; i<o.count; i++) {
      const matrix = new Matrix4()
      o.getMatrixAt(i, matrix)
      const {x,z} = new Vector3().setFromMatrixPosition(matrix.premultiply(o.matrixWorld))
      openings.push([x,z])
    }
  })
  // The audit centres are rounded bounds, within 10 cm of Base's wall anchors.
  for (const [x,z] of [[-201.59,-16.47],[-200.56,-19.8],[-196.6,-21.48],[-151.09,-35.54]]) {
    check(openings.filter(([a,b]) => Math.hypot(x-a,z-b)<.1).length === (off ? 0 : 1), 'opening '+x)
  }
  const ray = new Raycaster(), down = new Vector3(0,-1,0)
  const result = { openings, plants:sources.size, houses:[], roads:[] }
  for (const id of ['6165502UF1366N_part1','6265501UF1366N_part1']) {
    const mesh = find('building:'+id)
    check(!!mesh !== off, 'house toggle '+id)
    const ring = map.buildings.find(b => b.id === id).ring
    // The vertex mean of 6265501 is outside the concave return.
    const [x,z] = id.startsWith('616') ? [-198,-18] : [-150,-39]
    check(world.base.blocked(x,z) !== off && !world.walkable(x,z), 'collision '+id)
    if (off) continue
    mesh.geometry.computeBoundingBox()
    const box = mesh.geometry.boundingBox.clone().applyMatrix4(mesh.matrixWorld)
    for (const [x,z] of ring) {
      ray.set(new Vector3(x,40,z), down)
      const hit = ray.intersectObjects(surfaces, false)[0]
      check(hit && hit.point.y > box.min.y, 'unsupported '+id+' '+x+','+z)
    }
    result.houses.push(id)
  }
  for (const [x,z] of [[-106,-74.5],[-100,-77],[-94,-79.7]]) {
    check(!world.base.blocked(x,z) && world.walkable(x,z), 'Bolivia route '+x)
    result.roads.push([x,z])
  }
  return result
}

async function run(browser) {
  fs.mkdirSync(out, {recursive:true})
  const page = await browser.newPage({viewport: touch ? {width:390,height:844} : {width:800,height:600}, hasTouch:touch, isMobile:touch, deviceScaleFactor:1})
  page.setDefaultTimeout(300000)
  await page.routeWebSocket('**/*', () => {})
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  page.on('console', m => { if (/GL_INVALID|WebGL:|Shader Error|Afterlight kept authored/.test(m.text())) errors.push(m.text().slice(0,300)) })
  const disabled = off ? '&disableFamily=north-lanes-ground&disableFamily=north-lanes-houses&disableFamily=north-lanes-outdoors' : ''
  await page.goto(url+'/afterlight?cam='+views[0]+'&q=performance&hud=0&t=midday'+disabled)
  await page.waitForFunction(() => window.__pilot?.frames >= 2)
  const structure = await page.evaluate(inspect, off)
  console.log(JSON.stringify(structure))
  const frames = await page.evaluate(async views => {
    const { player, camera, pipeline, world } = window.__pilot
    const { northLanesReview } = await import('/src/pilot/areas/X3/views.ts')
    const { info } = pipeline.renderer
    info.autoReset = false
    const frames = []
    for (const light of ['midday','golden']) {
      const menu = document.querySelector('#s-time')
      menu.value = light
      menu.dispatchEvent(new Event('change'))
      for (const id of views) {
        const v = northLanesReview(id)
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
  console.log(errors)
  fs.writeFileSync(out+'/report.json', JSON.stringify({off, touch, errors, frames, structure}, null, 2)+'\n')
  console.log(frames.map(f => `${f.id} ${f.light} ${f.calls} ${f.triangles} ${f.walkable}`).join('\n'))

  assert.deepEqual(errors, [])
}

chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE, args:['--use-gl=angle','--use-angle='+(process.env.ANGLE || 'swiftshader'),'--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox']})
  .then(async browser => { try { await run(browser) } finally { await browser.close() } })
  .catch(err => { console.error(err); process.exitCode = 1 })
