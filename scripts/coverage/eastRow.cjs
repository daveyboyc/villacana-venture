// Eye-height captures and structure checks for the inherited east row houses (#757).
// node scripts/coverage/eastRow.cjs <out> [--off] [--touch] [--views=ERSOUTH,ERGAP]
const {chromium} = require('playwright')
const fs = require('node:fs')
const assert = require('node:assert/strict')
const out = process.argv[2] || 'layout-checks.local/east-row'
const off = process.argv.includes('--off'), touch = process.argv.includes('--touch')
const views = process.argv.find(a => a.startsWith('--views='))?.slice(8).split(',') ?? ['ERSOUTH','ERNORTH','ERGAP','EREAST','ERWEST']
const url = process.env.PILOT_BASE || 'http://127.0.0.1:4857'

async function inspect() {
  const { world } = window.__pilot
  const { Raycaster, Vector3 } = await import('/node_modules/.vite/deps/three.js')
  const { eastRow: block } = await import('/src/pilot/coverage/houseBlocks.ts')
  const map = (await import('/public/map/skeleton.json')).default
  const check = (ok, message) => { if (!ok) throw Error(message) }
  world.group.updateMatrixWorld(true)
  const root = world.group.getObjectByName('east-row-massing')
  const ground = world.group.getObjectByName('east-row-ground')
  const x3 = []
  world.group.getObjectByName('X3').children.forEach(o => { if (o.name === 'X3-mesh') x3.push(o) })
  const ray = new Raycaster(), down = new Vector3(0,-1,0)
  const hit = (x, z, o) => { ray.set(new Vector3(x,40,z), down); return ray.intersectObject(o, true)[0]?.point.y }
  const middle = r => r.reduce((a,p) => [a[0]+p[0]/r.length, a[1]+p[1]/r.length], [0,0])
  let below = Infinity
  const levels = {}
  for (const id of block.shells) {
    const b = map.buildings.find(o => o.id === id), mesh = root.getObjectByName('building:'+id)
    check(mesh?.userData.sourceId === 'building:'+id, 'identity '+id)
    mesh.geometry.computeBoundingBox()
    const box = mesh.geometry.boundingBox.clone().applyMatrix4(mesh.matrixWorld)
    const ys = b.ring.map(([x,z]) => hit(x,z,ground))
    check(ys.every(y => y !== undefined), 'off ground '+id)
    below = Math.min(below, ...ys.map(y => y-box.min.y))
    const [x,z] = middle(b.ring)
    check(world.base.blocked(x,z), 'open shell '+id)
    check(!world.walkable(x,z), 'walkable '+id)
    // No X3 roof here, so the house is drawn once.
    ray.set(new Vector3(x,40,z), down)
    check(!ray.intersectObjects(x3,false).length, 'doubled '+id)
    const roof = box.max.y
    levels[id] = { roof:+roof.toFixed(3), floor:+(roof-b.floors*map.floorHeight).toFixed(3), ground:[Math.min(...ys),Math.max(...ys)].map(y => +y.toFixed(3)) }
  }
  check(below > .3, 'floating foot '+below)
  // Each house X3 already draws must be there, once, or its new openings would hang in the air.
  for (const id of block.frontsOnly) {
    const [x,z] = middle(map.buildings.find(o => o.id === id).ring)
    ray.set(new Vector3(x,40,z), down)
    check(ray.intersectObjects(x3,false).length, 'missing neighbour '+id)
    check(!root.getObjectByName('building:'+id), 'doubled neighbour '+id)
  }
  // The new ground meets X3's terrain along the shared edge, with no step or gap.
  let step = 0, walkable = 0
  const { x0, x1, z0, z1 } = block.ground
  for (let z=z0+.5; z<z1; z++) {
    ray.set(new Vector3(x0-.02,2,z), down)
    const ys = ray.intersectObjects(x3,false).map(h => h.point.y), y = hit(x0+.02,z,ground)
    if (!ys.length || y === undefined) throw Error('seam '+z)
    step = Math.max(step, Math.min(...ys.map(v => Math.abs(v-y))))
    for (let x=x0+.5; x<x1; x++) if (world.walkable(x,z)) walkable++
  }
  check(walkable === 0, 'new walkable ground '+walkable)
  const parts = {}
  world.group.getObjectByName('model-house-fronts') && world.group.traverse(o => {
    if (!o.isInstancedMesh) return
    for (let p=o; p; p=p.parent) if (p.name === 'east-row-fronts') { parts[o.name] = (parts[o.name] ?? 0)+o.count; break }
  })
  // The shared shader's endless Eva path must not cross the new ground.
  const shader = { uniforms:{}, vertexShader:'', fragmentShader:'#include <common>' }
  ground.material.onBeforeCompile(shader)
  check(shader.fragmentShader.includes('if(false && abs(dot(east'), 'painted path')
  world.base.leave()
  check(!world.group.getObjectByName('east-row-massing') && !world.base.blocked(56.4,-36), 'retained')
  await world.base.mount()
  let copies = 0
  world.group.traverse(o => { if (o.name === 'east-row-massing') copies++ })
  check(copies === 1, 'remount '+copies)
  return { below, step, walkable, parts, levels }
}

async function run(browser) {
  fs.mkdirSync(out, {recursive:true})
  const page = await browser.newPage({viewport: touch ? {width:390,height:844} : {width:800,height:600}, hasTouch:touch, isMobile:touch, deviceScaleFactor:1})
  page.setDefaultTimeout(300000)
  await page.routeWebSocket('**/*', () => {})
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  page.on('console', m => { if (/GL_INVALID|WebGL:|Shader Error|Afterlight kept authored/.test(m.text())) errors.push(m.text().slice(0,300)) })
  const disabled = off ? '&disableFamily=east-row-ground&disableFamily=east-row-houses' : ''
  await page.goto(url+'/afterlight?cam='+views[0]+'&q=performance&hud=0&t=midday'+disabled)
  await page.waitForFunction(() => window.__pilot?.frames >= 2)
  const frames = await page.evaluate(async views => {
    const { player, camera, pipeline, world } = window.__pilot
    const { eastRowReview } = await import('/src/pilot/areas/X3/views.ts')
    const { info } = pipeline.renderer
    info.autoReset = false
    const frames = []
    for (const light of ['midday','golden']) {
      const menu = document.querySelector('#s-time')
      menu.value = light
      menu.dispatchEvent(new Event('change'))
      for (const id of views) {
        const v = eastRowReview(id)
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
  if (structure) console.log(JSON.stringify(structure))
  assert.deepEqual(errors, [])
}

chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE, args:['--use-gl=angle','--use-angle='+(process.env.ANGLE || 'gl-egl'),'--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox']})
  .then(async browser => { try { await run(browser) } finally { await browser.close() } })
  .catch(err => { console.error(err); process.exitCode = 1 })
