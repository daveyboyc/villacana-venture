// Eye-height captures and structure checks for what Picasso inherits from Base (#757, #758).
// node scripts/coverage/picasso.cjs <out> [--off] [--touch] [--no-check | --check-only] [--light=midday|golden] [--views=PATIO1,SIGNS]
const {chromium} = require('playwright')
const fs = require('node:fs')
const assert = require('node:assert/strict')
const out = process.argv[2] || 'layout-checks.local/picasso'
const flag = name => process.argv.includes('--'+name)
const value = name => process.argv.find(a => a.startsWith('--'+name+'='))?.split('=')[1].split(',')
const off = flag('off'), touch = flag('touch')
const url = process.env.PILOT_BASE || 'http://127.0.0.1:4857'
// x, z, compass yaw, pitch. All stand on walkable ground.
const poses = {
  NORTH: [-111.4, -44.2, 285, -14],
  MIDDLE: [-95.4, -17.4, 262, -14],
  SOUTH: [-64.2, 34.9, 285, -14],
  BENCH: [-87.4, -4.2, 236, -12],
  ALONG: [-112.9, -46.7, 158, -8],
  BACK: [-81.4, 6, 322, -8],
  SIGNS: [-99.5, -76, 178, -2],
  STOP: [-107.6, -69.8, 140, -2],
  GARDEN: [-88, -73, 122, 3],
}
const views = flag('check-only') ? [] : value('views') ?? Object.keys(poses), lights = value('light') ?? ['midday','golden']

async function inspect() {
  // Software rendering would otherwise take most of the time.
  window.requestAnimationFrame = () => 0
  const { world } = window.__pilot
  const { BufferAttribute, BufferGeometry, Mesh, Raycaster, Vector3 } = await import('/node_modules/.vite/deps/three.js')
  const { picassoFrontPatioRings } = await import('/src/picasso-front-patios.ts')
  const { trees, ROOT } = await import('/src/pilot/coverage/picassoTrees.ts')
  const { PICASSO_ACCESS_PTS: path, x3Walk, x3Y } = await import('/src/pilot/areas/X3/plan.ts')
  const { frameFrom, toWorld } = await import('/src/pilot/util/geom.ts')
  const data = (await import('/data/picasso_front_patios.json')).default
  const signs = (await import('/data/picasso_entrance_details.json')).default.signs
  const check = (ok, message) => { if (!ok) throw Error(message) }
  const ray = new Raycaster(), down = new Vector3(0,-1,0)
  const all = name => { const list = []; world.group.traverse(o => { if (o.name === name) list.push(o) }); return list }
  const hit = (x, z, o, from=40) => { ray.set(new Vector3(x,from,z), down); return ray.intersectObject(o,true)[0]?.point.y }
  world.group.updateMatrixWorld(true)
  const x3 = world.group.getObjectByName('X3').children.filter(o => o.name === 'X3-mesh')
  // X3 is a few very large meshes. Sort their triangles into 4 m cells once, or each ray costs a full scan.
  const cells = new Map()
  for (const mesh of x3) {
    const pos = mesh.geometry.getAttribute('position'), index = mesh.geometry.index, v = new Vector3(), n = index ? index.count : pos.count
    const world = new Float32Array(pos.count*3)
    for (let i=0; i<pos.count; i++) v.fromBufferAttribute(pos,i).applyMatrix4(mesh.matrixWorld).toArray(world,i*3)
    for (let i=0; i<n; i+=3) {
      const k = [0,1,2].map(j => 3*(index ? index.getX(i+j) : i+j)), xs = k.map(j => world[j]), zs = k.map(j => world[j+2])
      const x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs)
      if (x1 < -126 || x0 > -24 || z1 < -76 || z0 > 52) continue
      for (let cx=Math.floor((Math.max(x0,-126)-1)/4); cx<=Math.floor((Math.min(x1,-24)+1)/4); cx++)
        for (let cz=Math.floor((Math.max(z0,-76)-1)/4); cz<=Math.floor((Math.min(z1,52)+1)/4); cz++) {
          const key = cx+','+cz
          if (!cells.has(key)) cells.set(key, new Map())
          const cell = cells.get(key)
          if (!cell.has(mesh)) cell.set(mesh, [])
          for (const j of k) cell.get(mesh).push(world[j],world[j+1],world[j+2])
        }
    }
  }
  const near = (x, z) => {
    const cell = cells.get(Math.floor(x/4)+','+Math.floor(z/4))
    if (!cell) return []
    return cell.meshes ??= [...cell].map(([mesh, list]) =>
      new Mesh(new BufferGeometry().setAttribute('position', new BufferAttribute(new Float32Array(list),3)), mesh.material))
  }
  const soil = (x, z) => { const list = near(x,z); ray.set(new Vector3(x,40,z), down); return ray.intersectObjects(list,false).map(h => h.point.y) }
  const o = data.frame.origin, t = data.frame.toward
  const frame = frameFrom(o, [t[0]-o[0], t[1]-o[1]]), at = (s, e) => toWorld(frame,s,-e)
  let bed = Infinity, step = 0
  for (const p of data.patios) {
    if (p.id === 'picasso-patio-n0a') { check(!all(p.id).length, 'doubled '+p.id); continue }
    const found = all(p.id)
    check(found.length === 1, p.id+' drawn '+found.length)
    for (let s=p.s0+.4; s<p.s1; s+=1) {
      // Beds must cover the soil and meet the path they sit beside.
      const [x,z] = at(s, (p.oFront+p.oBack)/2), y = hit(x,z,found[0]), under = soil(x,z).filter(v => v < y+.3)
      if (y === undefined || !under.length) throw Error('open bed '+p.id+' '+s)
      bed = Math.min(bed, y-Math.max(...under.filter(v => v < y+.001)))
      // The verge's north end reaches into the open Cervantes crossing. Its wall blocks, the bed behind is part of the crossing.
      if (p.kind !== 'verge') check(!world.walkable(x,z), 'walkable patio '+p.id)
    }
    for (let s=p.s0+.1; s<p.s1; s+=.25) {
      check(world.base.blocked(...at(s,p.oFront-.08)) , 'open front '+p.id+' '+s.toFixed(2))
      step = Math.max(step, Math.abs(world.groundY(...at(s,-.4))-hit(...at(s,p.oFront-.35),found[0].getObjectByName(p.id+'-lawn'))))
    }
  }
  for (const s of signs) {
    const [sign, extra] = all(s.id), [x,z] = s.at
    check(sign && !extra, 'sign '+s.id)
    check(!world.walkable(x,z), 'open post '+s.id)
  }
  // Nothing on the path changes: every point the authored plan allows along it is still open.
  let samples = 0
  const shut = []
  for (let i=1; i<path.length; i++) {
    const [ax,az] = path[i-1], [bx,bz] = path[i], l = Math.hypot(bx-ax,bz-az)
    for (let a=0; a<l; a+=.2) for (const c of [-.8,-.4,0,.4,.8]) {
      const x = ax+(bx-ax)*a/l-(bz-az)/l*c, z = az+(bz-az)*a/l+(bx-ax)/l*c
      if (!x3Walk(x,z)) continue
      samples++
      if (world.base.blocked(x,z)) shut.push([+x.toFixed(2),+z.toFixed(2)])
    }
  }
  check(!shut.length, 'blocked path '+JSON.stringify(shut.slice(0,5)))
  // A climber must not hide a window or door X3 draws on the wall behind it.
  const covered = {}
  for (const p of data.patios) {
    const climber = all(p.id+'-climber')[0]
    if (!climber) continue
    climber.updateWorldMatrix(true,false)
    let n = 0
    const reach = { n1:1.75, n2:1.9, m1:2.05, m2:1.75, m3:2.15, m4:2.3, m5:1.9, s3:2, s4:2.05 }[p.id.slice(14)] ?? 2.6
    for (let a=.1; a<reach; a+=.2) for (let y=.2; y<1.7; y+=.2) {
      const from = climber.localToWorld(new Vector3(a,y,1)), to = climber.localToWorld(new Vector3(a,y,-.6))
      ray.set(from, to.clone().sub(from).normalize())
      const first = ray.intersectObjects(near(to.x,to.z),false)[0]
      if (first && !first.object.material.customProgramCacheKey().includes('x3-plaster')) n++
    }
    covered[p.id] = n
    check(n < 6, 'climber over an opening '+p.id+' '+n)
  }
  let root = -Infinity
  const floating = []
  for (const places of Object.values(trees)) for (const [x,z] of places) {
    const y = soil(x,z).filter(v => v < world.groundY(x,z)+.3)
    check(y.length, 'tree over a void '+x+','+z)
    check(!x3Walk(x,z), 'tree on a route '+x+','+z)
    // The trunk must start in the soil, never above it.
    const foot = x3Y(x,z)+ROOT-Math.max(...y)
    if (foot > 0) floating.push([x,z,+foot.toFixed(2)])
    root = Math.max(root, foot)
  }
  check(!floating.length, 'floating trunks '+JSON.stringify(floating))
  world.base.leave()
  check(!all('picasso-patio-n1').length && !all('entry-stop-sign').length, 'retained')
  await world.base.mount()
  check(all('picasso-patio-n1').length === 1 && all('entry-stop-sign').length === 1, 'remount')
  return { covered, bed:+bed.toFixed(3), step:+step.toFixed(3), root:+root.toFixed(3), samples, walls:picassoFrontPatioRings().length, trees:Object.values(trees).flat().length }
}

async function run(browser) {
  fs.mkdirSync(out, {recursive:true})
  const page = await browser.newPage({viewport: touch ? {width:390,height:844} : {width:800,height:600}, hasTouch:touch, isMobile:touch, deviceScaleFactor:1})
  page.setDefaultTimeout(300000)
  await page.routeWebSocket('**/*', () => {})
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  page.on('console', m => { if (/GL_INVALID|WebGL:|Shader Error|Afterlight kept authored/.test(m.text())) errors.push(m.text().slice(0,300)) })
  const disabled = off ? ['patios','signs','trees'].map(f => '&disableFamily=picasso-'+f).join('') : ''
  await page.goto(url+'/afterlight?cam=X3A&q=performance&hud=0&t=midday'+disabled)
  await page.waitForFunction(() => window.__pilot?.frames >= 2)
  const frames = await page.evaluate(async ({views, lights}) => {
    const { player, camera, pipeline, world } = window.__pilot
    const { info } = pipeline.renderer
    info.autoReset = false
    const frames = []
    for (const light of lights) {
      const menu = document.querySelector('#s-time')
      menu.value = light
      menu.dispatchEvent(new Event('change'))
      for (const [id, [x,z,yaw,pitch]] of views) {
        player.teleport(x,z,yaw,pitch,world.groundY(x,z)+1.62)
        player.apply(camera,0,0)
        info.reset()
        await new Promise(requestAnimationFrame)
        frames.push({id, light, walkable:world.walkable(x,z), calls:info.render.calls, triangles:info.render.triangles,
          jpeg:document.querySelector('#view').toDataURL('image/jpeg',.9).split(',')[1]})
      }
    }
    return frames
  }, {views:views.map(id => [id,poses[id]]), lights})
  for (const f of frames) {
    fs.writeFileSync(`${out}/${f.id}-${f.light}.jpg`, Buffer.from(f.jpeg,'base64'))
    delete f.jpeg
  }
  const structure = off || flag('no-check') ? null : await page.evaluate(inspect).catch(e => { errors.push(e.message); return null })
  fs.writeFileSync(out+'/report.json', JSON.stringify({off, touch, errors, frames, structure}, null, 2)+'\n')
  console.log(frames.map(f => `${f.id} ${f.light} ${f.calls} ${f.triangles} ${f.walkable}`).join('\n'))
  if (structure) console.log(JSON.stringify(structure))
  assert.deepEqual(errors, [])
}

chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE, args:['--use-gl=angle','--use-angle='+(process.env.ANGLE || 'swiftshader'),'--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox']})
  .then(async browser => { try { await run(browser) } finally { await browser.close() } })
  .catch(err => { console.error(err); process.exitCode = 1 })
