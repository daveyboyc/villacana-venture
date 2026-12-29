// Additional probes require Vite. No movement permissions are overridden.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const {cameraMatches} = require('../../../../scripts/coverage/views.cjs')
const {records} = require('../../../../public/path-network.json')
const {details} = require('../../../../data/dali_frontages.json')

async function trace(page) {
  const edges = ['dali:5','dali:6','dali:7','eva-west-footpath:1'].map(id=>[
    id,...records.find(r=>r.id==='path-segment:'+id).axis
  ])
  const marta = details.archways.find(a=>a.id==='dali-marta-passage-archway').at
  const report = await page.evaluate(async ({edges,marta})=>{
    const {at} = await import('/src/pilot/areas/W2/plan.ts')
    const {street} = await import('/src/pilot/areas/D2/plan.ts')
    const {world:w,player:p} = window.__pilot
    // Hold rendered frames while stepping the site's own Player at 20 Hz.
    function walk(a,b,continuing=false) {
      if (!continuing) {
        if (!w.walkable(...a)) return {result:'no start'}
        p.teleport(...a,0,0)
      }
      let stall=0, worst=0, previous=w.groundY(p.x,p.z)
      for(let i=0;i<=1000;i++) {
        const {x,z}=p, y=w.groundY(x,z)
        worst=Math.max(worst,Math.abs(y-previous))
        previous=y
        const dx=b[0]-x, dz=b[1]-z
        if(Math.hypot(dx,dz)<.11 || stall>=8) {
          return {result:stall>=8?'stopped':'reached',at:[x,z,y].map(n=>+n.toFixed(5)),worst:+worst.toFixed(5),steps:i}
        }
        p.update(.05,{move:{x:0,y:1},lookDX:Math.atan2(dx,-dz)-p.yaw,lookDY:0,run:false,crouch:false},0)
        stall=Math.hypot(x-p.x,z-p.z)<.001?stall+1:0
      }
      throw Error('No convergence')
    }
    const ramp=at(2.1,4.8), end=[-152.6,155.17]
    edges.push(['bays',street(20),street(20,6)],['ramp',at(2.1),ramp],['path',ramp,end],
      ['mouth',[-154.9,156.2],[-150,154]])
    const lines={}
    for(const [id,a,b] of edges){
      const forward=walk(a,b)
      lines[id]={a,b,forward,back:forward.at?walk(b,a,true):null,reverse:walk(b,a)}
    }
    const stops=[at(21),at(0),at(2.1),ramp,end,ramp,at(2.1),at(0),at(21)]
    const turn=stops.slice(1).map((b,i)=>walk(stops[i],b,i>0))
    return {lines,turn,marta,entranceWalkable:w.walkable(...marta)}
  },{edges,marta})
  const shape = Object.fromEntries(Object.entries(report.lines).map(([id,row])=>
    [id,[row.forward.result,row.back?.result,row.reverse.result]]))
  console.log(shape,report.turn)
  const stop=['stopped','reached','no start'], absent=['no start',undefined,'no start']
  assert.deepEqual(shape,{'dali:5':stop,'dali:6':absent,'dali:7':absent,'eva-west-footpath:1':absent,
    bays:stop,ramp:['reached','reached','reached'],path:stop,mouth:absent})
  assert.equal(report.entranceWalkable,false)
  report.turn.forEach((row,i)=>assert.equal(row.result,i===3?'stopped':'reached'))
  return report
}

async function compare({browser,open,url,poses,out,save}) {
  const frames=[], errors=[]
  const report={browser:browser.version(),errors,frames}
  function record({id,pose,mode,encoded,camera}){
    console.log(id,mode,camera)
    assert.ok(cameraMatches(pose,camera) && camera.fov===62, 'camera mismatch')
    const file=id+'-'+mode+'.jpg'
    const bytes=Buffer.from(encoded.split(',')[1],'base64')
    fs.writeFileSync(path.join(out,file),bytes)
    frames.push({pose,file,...camera})
    save('afterlight',report)
  }
  const p=await open(browser,false,errors)
  await p.goto(url+'/afterlight?cam=W2-2549&t=midday&q=performance&hud=0')
  await p.waitForFunction(()=>window.__pilot?.frames>=2,null,{polling:300})
  const cams=await p.evaluate(async poses=>{
    const {HEROES}=await import('/src/pilot/area.ts')
    return ['W2-2549','D2E','D2R','H1','H9','H2','H12','H11','H6'].map(id=>{
      const h=HEROES.find(view=>view.id===id)
      if(!poses[id]) return h
      const [x,z,yaw,pitch]=poses[id]
      return {...h,x,z,yaw,pitch}
    })
  },poses)
  for(const mode of ['midday','golden']){
    if(mode==='golden') await p.selectOption('#s-time',mode,{force:true})
    for(const h of cams){
      const {id,x,z,yaw,pitch}=h
      const snap=await p.evaluate(async h=>{
        const a=window.__pilot, c=a.camera
        a.goHero(h)
        await new Promise(requestAnimationFrame)
        return {encoded:document.querySelector('#view').toDataURL('image/jpeg',.84),
          camera:{position:c.position.toArray(),yaw:-c.rotation.y*180/Math.PI,pitch:c.rotation.x*180/Math.PI,
            fov:c.fov,light:a.store.value.time,tier:a.store.value.quality,walkable:a.world.walkable(a.player.x,a.player.z)}}
      },h)
      assert.equal(snap.camera.light,mode)
      assert.equal(snap.camera.tier,'performance')
      record({id,mode,pose:[x,z,yaw,pitch],...snap})
    }
  }
  report.route=await trace(p)
  save('afterlight',report)
  assert.deepEqual(errors,[])
}

// Use the Inspect comparison host, as in scripts/coverage/views.cjs.
async function base({browser,open,url,poses,out,save}) {
  const errors=[], cameras=[]
  const targets={...poses,Patricia:[-157,157,60,-13]}
  for(const details of [0,1]) {
    const p=await open(browser,false,errors)
    await p.goto(url+'/photos-ref/manifest.json')
    await p.setContent('<style>body{margin:0}iframe{border:0;width:100vw;height:100vh}</style><iframe></iframe>')
    await p.evaluate(({pose,details})=>{
      // Inspect enables its finish switch only for a connected Roam host.
      window.connectRoam=()=>{}
      window.readRoamCamera=()=>window.target
      window.aim=([x,z,yaw,pitch],golden=false)=>{
        window.target={x,z,yaw:yaw*Math.PI/180,pitch:pitch*Math.PI/180,eye:1.62,fov:62,golden}
      }
      window.aim(pose)
      document.querySelector('iframe').src='/slice.html?view=overview&embedded=1&compare=roam&ao=0&debugScene=1&details='+details
    },{pose:poses.D2E,details})
    const f=await (await p.waitForSelector('iframe')).contentFrame()
    await f.waitForFunction(()=>window.villacanaScene && document.querySelector('#scene')?.dataset.ready==='true')
    await f.evaluate(()=>{
      const scene=window.villacanaScene, canvas=document.querySelector('#scene')
      const old=scene.onBeforeRender
      let c
      scene.onBeforeRender=function(...args){
        old.apply(this,args)
        if(args[2].isPerspectiveCamera && args[2].rotation.order==='YXZ') c=args[2]
      }
      window.capture=async ()=>{
        await new Promise(requestAnimationFrame)
        return {encoded:canvas.toDataURL('image/jpeg',.84),
          camera:{position:c.position.toArray(),yaw:-c.rotation.y*180/Math.PI,pitch:c.rotation.x*180/Math.PI,
            fov:c.fov,light:canvas.dataset.light,details:canvas.dataset.details,finish:canvas.dataset.finish}}
      }
    })
    for(const mode of details?['details','lighting']:['layout']){
      for(const [id,pose] of Object.entries(targets)){
        const finish=mode==='lighting'?'afterlight':'none'
        await p.evaluate(({pose,mode})=>window.aim(pose,mode==='lighting'),{pose,mode})
        await f.waitForFunction(expected=>document.querySelector('#scene').dataset.finish===expected,finish)
        const {encoded,camera}=await f.evaluate(()=>window.capture())
        console.log(id,mode,camera)
        assert.ok(cameraMatches(pose,camera) && camera.fov===62,'Inspect mismatch')
        assert.equal(camera.details,details?'done':'off')
        assert.equal(camera.finish,finish)
        assert.equal(camera.light,mode==='lighting'?'afterlight':'daylight')
        const file=id+'-'+mode+'.jpg'
        fs.writeFileSync(path.join(out,file),Buffer.from(encoded.split(',')[1],'base64'))
        cameras.push({pose,file,...camera})
        save('base',{browser:browser.version(),cameras,errors})
      }
    }
    await p.close()
  }
  assert.deepEqual(errors,[])
}
module.exports={compare,base,trace}
