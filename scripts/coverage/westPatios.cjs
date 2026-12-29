const {chromium} = require('playwright')
const fs = require('node:fs')
const assert = require('node:assert/strict')
const out = process.argv[2] || 'layout-checks.local/west-patios'
const mode = process.argv.includes('--off') ? 'off' : 'on'
const touch = process.argv.includes('--touch')
const quality = process.argv.includes('--balanced') ? 'balanced' : 'performance'
const url = process.env.PILOT_BASE || 'http://127.0.0.1:4854'
const poses = {
  IMG_3153: [-193.3,-15.5,236.1,-11],
  IMG_3155: [-193.75,-15.87,243,-20],
  reverse: [-202.1,-12.45,65,-8],
  dining: [-207.56,-3.51,292,-23],
  terrace: [-200.5,-7.6,295,-24],
  octagon: [-204.15,-5.55,296,-27],
}
async function inspectPatios() {
  const { world } = window.__pilot
  const { Raycaster, Vector3 } = await import('/node_modules/.vite/deps/three.js')
  const { x3Y } = await import('/src/pilot/areas/X3/plan.ts')
  const data = (await import('/data/juan_gris_west_patios.json')).default
  const { laneWalls, laneWallRings } = await import('/src/lane-walls.ts')
  const ids = []
  const check = (value, message) => { if (!value) throw Error(message) }
  const ray = new Raycaster()
  world.group.updateMatrixWorld(true)
  let count = 0, maxGap = 0
  const detail = world.group.getObjectByName(data.id+'-details')
  detail.traverse(o => {
    if (o.isMesh && !o.userData.batch) count += o.isInstancedMesh ? o.count : 1
  })
  const maps = {}
  for (const p of data.patios) {
    const slab = world.group.getObjectByName(p.id)
    check(slab.visible && slab.material.map && slab.userData.confidence==='inferred',p.id)
    const positions = slab.geometry.attributes.position
    const verts = Array.from({length:positions.count}, (_,i) =>
      new Vector3().fromBufferAttribute(positions,i).applyMatrix4(slab.matrixWorld))
    for (const [x,z] of p.ring) {
      check(verts.some(v => v.distanceTo(new Vector3(x,x3Y(x,z)+.048,z)) < .0001),'vertex '+p.id)
    }
    const map = slab.material.map.uuid
    maps[p.tile] ??= map
    check(maps[p.tile] === map,'tile '+p.id)
    const items = [['furniture',p.center],...[p.accent,p.climber].flatMap((k,i)=>
      k==='none'?[]:[[k,i?p.climberAt:p.accentAt]]),...p.pots.map((pot,i)=>['pot-'+i,pot.at])]
    for (const [kind,[x,z]] of items) {
      const id = p.id+'-'+kind
      const obj = detail.getObjectByName(id)
      check(obj?.userData.sourceId === p.id && obj.userData.partId === id,id)
      const v = obj.getWorldPosition(new Vector3())
      check(v.distanceTo(new Vector3(x,x3Y(x,z)+.048,z)) < .0001,'anchor '+id)
      ray.set(new Vector3(x,v.y+1,z), new Vector3(0,-1,0))
      const hit = ray.intersectObject(slab)[0]
      check(hit,'missing support '+id)
      maxGap = Math.max(maxGap,Math.abs(hit.point.y-v.y))
      ids.push(id)
    }
  }
  check(new Set(Object.values(maps)).size===2,'missing paving pattern')
  const walls = laneWalls.filter(w => world.group.getObjectByName(w.id))
  const rings = laneWallRings(walls)
  for (const ring of rings) {
    const [x,z]=ring[0].map((a,i)=>(a+ring[2][i])/2)
    check(world.base.blocked(x,z) && !world.walkable(x,z),'wall '+x+','+z)
  }
  return {count, maxGap, ids, walls:walls.map(w=>w.id), rings:rings.length}
}

async function run(browser) {
  fs.mkdirSync(out, {recursive:true})
  const page = await browser.newPage({viewport: touch ? {width:390,height:844} : {width:800,height:600},
    hasTouch:touch,isMobile:touch, deviceScaleFactor:1})
  page.setDefaultTimeout(400000)
  await page.routeWebSocket('**/*',()=>{})
  const errors = []
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{
    if (/GL_INVALID|WebGL:|Shader Error|Afterlight kept authored/.test(m.text())) errors.push(m.text().slice(0,300))
  })
  const started = Date.now()
  await page.goto(url+'/afterlight?cam=JG3153&q='+quality+'&hud=0&t=midday'+(mode==='off'?'&disableFamily=juan-gris-west-patios':''))
  await page.waitForFunction(()=>window.__pilot?.frames>=2)
  const loadMs = Date.now()-started
  const initial = await page.evaluate(()=>window.__pilot.camera.position.toArray())
  assert(Math.hypot(initial[0]+193.3,initial[2]+15.5)<.001,'review link fell back')
  const results = await page.evaluate(async poses=>{
    const {player,camera,world,pipeline,store}=window.__pilot
    const {x3Y}=await import('/src/pilot/areas/X3/plan.ts')
    const data=(await import('/data/juan_gris_west_patios.json')).default
    const {info}=pipeline.renderer
    info.autoReset=false
    const frames=[]
    for (const light of ['midday','golden']) {
      const menu=document.querySelector('#s-time')
      menu.value=light
      menu.dispatchEvent(new Event('change'))
      for (const [id,[x,z,yaw,pitch]] of Object.entries(poses)) {
        const patio=['dining','terrace','octagon'].includes(id)
        const eye=x3Y(x,z)+(patio ? .048 : .27)+1.62
        player.teleport(x,z,yaw,pitch,eye)
        player.apply(camera,0,0)
        info.reset()
        const start=performance.now()
        await new Promise(requestAnimationFrame)
        const ms=performance.now()-start
        frames.push({id,light:store.value.time,position:camera.position.toArray(),eye,
          yaw:-camera.rotation.y*180/Math.PI,pitch:camera.rotation.x*180/Math.PI,fov:camera.fov,
          walkable:world.walkable(x,z),ms,calls:info.render.calls,triangles:info.render.triangles,
          jpeg:document.querySelector('#view').toDataURL('image/jpeg',.9).split(',')[1]})
      }
    }
    const ids=[]
    world.group.traverse(o=>{if(o.userData.partId?.startsWith('juan-gris-pergola-'))ids.push(o.userData.partId)})
    const patios=data.patios.map(p=>({id:p.id,walk:world.walkable(...p.center),slab:!!world.group.getObjectByName(p.id)}))
    return {frames,ids,patios}
  },poses)
  for(const row of results.frames) {
    fs.writeFileSync(out+'/'+row.id+'-'+row.light+'.jpg',Buffer.from(row.jpeg,'base64'))
    delete row.jpeg
  }
  if (mode==='on') {
    results.details = await page.evaluate(inspectPatios)
    const { count, maxGap, walls, rings, ids } = results.details
    const inventory = require('../../docs/coverage/base-v2/summary.json').producers
    const counts = kind => inventory.find(p=>p.id==='area/juan-gris-west-patios/'+kind).observations
    assert.equal(count,counts('detail').details)
    assert.equal(count,counts('detail').small)
    assert.equal(results.patios.length,counts('structure').layout)
    assert(maxGap < .003)
    assert.equal(walls.length,14)
    assert.equal(rings,18)
    assert.equal(ids.length,35)
    results.cycles = await page.evaluate(async()=>{
      const {world}=window.__pilot
      const trips=[]
      for(let i=0;i<3;i++) {
        const stage=world.group.getObjectByName('juan-gris-west-patios')
        const map=stage.children[0].material.map
        let disposed=0
        map.addEventListener('dispose',()=>disposed++)
        world.base.leave()
        if (world.group.getObjectByName(stage.name) || disposed!==1) throw Error('retained patio')
        const start=performance.now()
        await world.base.mount()
        const next=world.group.getObjectByName(stage.name)
        if (!next || next===stage || next.children.length!==8) throw Error('failed return')
        trips.push(performance.now()-start)
      }
      return trips
    })
  }
  for(const row of results.frames) {
    const [x,z,yaw,pitch]=poses[row.id]
    assert(Math.hypot(row.position[0]-x,row.position[1]-row.eye,row.position[2]-z)<.002)
    assert(Math.abs(row.yaw-yaw)<.01 && Math.abs(row.pitch-pitch)<.01)
    assert(row.calls>0 && row.triangles>0)
  }
  console.log(mode,quality,touch,results.frames.length,'frames',results.details?.count ?? 0,'detail observations')
  fs.writeFileSync(out+'/report.json',JSON.stringify({quality,touch,mode,loadMs,errors,...results},null,2))
  assert.deepEqual(errors,[])
  assert.equal(new Set(results.ids).size,38)
  for (const p of results.patios) {
    assert.equal(p.walk,false)
    assert.equal(p.slab,mode==='on')
  }
}
// Compare the affected subset with #750 without replacing any of its baselines.
function checkControls(dir) {
  const {views}=require('./protected/fixtures.cjs')
  const {decode,frameStatus,checkCamera}=require('./protected/check.cjs')
  const {fingerprint,hash}=require('./views.cjs')
  const reference=require('../../docs/coverage/views-v2/baseline.json')
  const read=name=>JSON.parse(fs.readFileSync(dir+'/'+name+'.json','utf8'))
  const actual=read('props-elena')
  assert.equal(actual.inputHash,fingerprint(),'stale controls')
  assert.deepEqual(actual.props,reference.props.filter(o=>o.path.startsWith('world/')))
  assert.deepEqual(actual.pergolas,reference.pergolas)
  const names=['H1','H9','H2','H12','H11','H6','X3C','JG-west','JG-return']
  const rows=names.flatMap(name=>['midday','golden'].map(light=>name+'-afterlight-'+light))
  const images=rows.map(name=>dir+'/'+name+'.jpg')
  const decoded=decode(images)
  rows.forEach((name,n)=>{
    const row=read(name)
    assert.equal([row.id,row.mode,row.light].join('-'),name)
    assert.equal(hash(fs.readFileSync(images[n])),row.sha256)
    assert.equal(row.inputHash,actual.inputHash)
    const i=reference.rows.findIndex(x=>x.id===row.id && x.light===row.light && x.mode===row.mode)
    const expected=reference.rows[i]
    checkCamera(views.find(v=>v.id===row.id),row)
    assert(Math.abs(row.camera.position[1]-expected.camera.position[1])<.02)
    assert.equal(row.camera.walkable,expected.camera.walkable)
    assert.equal(frameStatus(row,decoded[n],{}),reference.statuses[i])
    assert.deepEqual(row.findings,[])
  })
  console.log(rows.length,'protected frames,',actual.props.length,'authored meshes,',actual.pergolas.length,'pergola parts')
}

if (process.argv.includes('--controls')) checkControls(out)
else chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
  args:['--use-gl=angle','--use-angle=gl-egl','--ignore-gpu-blocklist','--disable-software-rasterizer','--no-sandbox']})
  .then(async browser=>{try{await run(browser)}finally{await browser.close()}})
  .catch(err=>{console.error(err);process.exitCode=1})
