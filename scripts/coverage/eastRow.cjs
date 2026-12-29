// Eye-height captures and structure checks for the inherited house rows (#757).
// Use --southeast for the hotel rows or --coast for their public beach sightline.
// node scripts/coverage/eastRow.cjs <out> [--off] [--touch] [--views=ERSOUTH,ERGAP]
const {chromium} = require('playwright')
const fs = require('node:fs')
const assert = require('node:assert/strict')
const coast = process.argv.includes('--coast')
const southeast = coast || process.argv.includes('--southeast')
const id = southeast ? 'southeast-row' : 'east-row'
const out = process.argv[2] || 'layout-checks.local/'+id
const off = process.argv.includes('--off'), touch = process.argv.includes('--touch')
const views = process.argv.find(a => a.startsWith('--views='))?.slice(8).split(',') ??
  (coast ? ['B3B'] : southeast ? ['SESOUTH','SENORTH','SEWEST','SEGAP'] : ['ERSOUTH','ERNORTH','ERGAP','EREAST','ERWEST'])
const url = process.env.PILOT_BASE || 'http://127.0.0.1:4857'

async function inspect({southeast, coast, off}) {
  const { world } = window.__pilot
  const { Raycaster, Vector3 } = await import('/node_modules/.vite/deps/three.js')
  const { eastRow, southeastRow } = await import('/src/pilot/coverage/houseBlocks.ts')
  const block = southeast ? southeastRow : eastRow
  const name = block.id
  const map = (await import('/public/map/skeleton.json')).default
  const check = (ok, message) => { if (!ok) throw Error(message) }
  world.group.updateMatrixWorld(true)
  const root = world.group.getObjectByName(name+'-massing')
  const ground = world.group.getObjectByName(name+'-ground')
  const testPoint = southeast ? [52,21] : [56.4,-36]
  if (coast) {
    const { beachGate } = await import('/src/seafront-fence.ts')
    check(!world.walkable(...beachGate.at), 'open Guillermo gate')
    check(world.walkable(45,117.25) && world.walkable(28.7,97.4), 'blocked beach or Paseo')
  }
  if (off) {
    check(!root && !ground && !world.base.blocked(...testPoint), 'family still active')
    return null
  }
  const x3 = []
  world.group.getObjectByName('X3')?.children.forEach(o => { if (o.name === 'X3-mesh') x3.push(o) })
  const ray = new Raycaster(), down = new Vector3(0,-1,0)
  const hit = (x, z, o) => { ray.set(new Vector3(x,40,z), down); return ray.intersectObject(o, true)[0]?.point.y }
  const middle = r => r.reduce((a,p) => [a[0]+p[0]/r.length, a[1]+p[1]/r.length], [0,0])
  let below = Infinity
  const levels = {}
  for (const id of block.patios ?? []) {
    const b = map.buildings.find(o => o.id === id)
    check(root.getObjectByName('building:'+id) && !world.base.blocked(...middle(b.ring)), 'missing or blocked patio '+id)
  }
  const lawn = coast && world.group.getObjectByName('paseo-inland-ground')
  const support = (x,z) => (lawn ? hit(x,z,lawn) : undefined) ?? hit(x,z,ground)
  const shells = coast ? [...block.shells,...block.frontsOnly] : block.shells
  for (const id of shells) {
    const b = map.buildings.find(o => o.id === id), mesh = root.getObjectByName('building:'+id)
    check(mesh?.userData.sourceId === 'building:'+id, 'identity '+id)
    mesh.geometry.computeBoundingBox()
    const box = mesh.geometry.boundingBox.clone().applyMatrix4(mesh.matrixWorld)
    const ys = b.ring.map(([x,z]) => support(x,z))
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
  if (!coast) for (const id of block.frontsOnly) {
    const [x,z] = middle(map.buildings.find(o => o.id === id).ring)
    ray.set(new Vector3(x,40,z), down)
    check(ray.intersectObjects(x3,false).length, 'missing neighbour '+id)
    check(!root.getObjectByName('building:'+id), 'doubled neighbour '+id)
  }
  // The new ground meets X3's terrain along the shared edge, with no step or gap.
  let step = 0, walkable = 0
  const { x0, x1, z0, z1 } = block.ground
  if (!coast) for (let z=z0+.5; z<z1; z++) {
    ray.set(new Vector3(x0-.02,2,z), down)
    const ys = ray.intersectObjects(x3,false).map(h => h.point.y), y = hit(x0+.02,z,ground)
    if (!ys.length || y === undefined) throw Error('seam '+z)
    step = Math.max(step, Math.min(...ys.map(v => Math.abs(v-y))))
    for (let x=x0+.5; x<x1; x++) if (world.walkable(x,z)) walkable++
  }
  if (southeast && !coast) {
    const north = world.group.getObjectByName('east-row-ground')
    for (let x=x0+.5; x<eastRow.ground.x1; x++) {
      step = Math.max(step, Math.abs(hit(x,z0-.02,north)-hit(x,z0+.02,ground)))
    }
  }
  check(step < .01, 'ground step '+step)
  check(walkable === 0, 'new walkable ground '+walkable)
  const parts = {}
  world.group.getObjectByName(name+'-fronts').traverse(o => {
    if (!o.isInstancedMesh) return
    parts[o.name] = (parts[o.name] ?? 0)+o.count
  })
  // The shared shader's endless Eva path must not cross the new ground.
  if (!coast) {
    const shader = { uniforms:{}, vertexShader:'', fragmentShader:'#include <common>' }
    ground.material.onBeforeCompile(shader)
    check(shader.fragmentShader.includes('if(false && abs(dot(east'), 'painted path')
  }
  check(Object.keys(parts).some(p => p.startsWith('facade-kit')), 'missing openings')
  world.base.leave()
  check(!world.group.getObjectByName(name+'-massing') && !world.base.blocked(...testPoint), 'retained')
  await world.base.mount()
  let copies = 0
  world.group.traverse(o => { if (o.name === name+'-massing') copies++ })
  check(copies === 1 && world.base.blocked(...testPoint), 'remount '+copies)
  return { below, step: coast ? null : step, walkable: coast ? null : walkable, parts, levels }
}

async function run(browser) {
  fs.mkdirSync(out, {recursive:true})
  const page = await browser.newPage({viewport: touch ? {width:390,height:844} : {width:800,height:600}, hasTouch:touch, isMobile:touch, deviceScaleFactor:1})
  page.setDefaultTimeout(300000)
  await page.routeWebSocket('**/*', () => {})
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  page.on('console', m => { if (/GL_INVALID|WebGL:|Shader Error|Afterlight kept authored/.test(m.text())) errors.push(m.text().slice(0,300)) })
  const disabled = off ? '&disableFamily='+id+'-ground&disableFamily='+id+'-houses' : ''
  await page.goto(url+'/afterlight?cam='+views[0]+'&q=performance&hud=0&t=midday'+disabled)
  await page.waitForFunction(() => window.__pilot?.frames >= 2)
  const frames = await page.evaluate(async ({views, coast}) => {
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
        const v = coast ? {x:45, z:117.25, yaw:20, pitch:0} : eastRowReview(id)
        player.teleport(v.x, v.z, v.yaw, v.pitch, v.y)
        player.apply(camera,0,0)
        info.reset()
        await new Promise(requestAnimationFrame)
        frames.push({id, light, position:camera.position.toArray(), walkable:world.walkable(v.x,v.z), calls:info.render.calls,
          triangles:info.render.triangles, jpeg:document.querySelector('#view').toDataURL('image/jpeg',.9).split(',')[1]})
      }
    }
    return frames
  }, {views, coast})
  for (const f of frames) {
    fs.writeFileSync(`${out}/${f.id}-${f.light}.jpg`, Buffer.from(f.jpeg,'base64'))
    delete f.jpeg
  }
  const structure = await page.evaluate(inspect, {southeast, coast, off})
  fs.writeFileSync(out+'/report.json', JSON.stringify({off, touch, errors, frames, structure}, null, 2)+'\n')
  console.log(frames.map(f => `${f.id} ${f.light} ${f.calls} ${f.triangles} ${f.walkable}`).join('\n'))
  if (structure) console.log(JSON.stringify(structure))
  assert.deepEqual(errors, [])
}

chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE, args:['--use-gl=angle','--use-angle='+(process.env.ANGLE || 'gl-egl'),'--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox']})
  .then(async browser => { try { await run(browser) } finally { await browser.close() } })
  .catch(err => { console.error(err); process.exitCode = 1 })
