const fs=require('node:fs')
const path=require('node:path')
const {views,regions,lights,modes}=require('./fixtures.cjs')
const {paths,scan}=require('./props.cjs')

// Read camera and pixels in one animation callback after the application's render.
// Reading the canvas between callbacks can return a discarded drawing buffer.
async function frame({batch,light,mode}) {
  const results=[]
  for (const view of batch) results.push(await read(view))
  return results
  async function read(view) {
    const after=mode==='afterlight', golden=light==='golden'
    const canvas=document.querySelector(after?'#view':'#scene')
    const pilot=window.__pilot
    if (after) {
      const menu=document.querySelector('#s-time')
      if (menu.value!==light) {
        menu.value=light
        menu.dispatchEvent(new Event('change'))
      }
      // #804 raises the fork. Reproduce the original absolute eye for
      // these three comparisons, like the play-note cameras. Keep the
      // fixtures, reference images, walkability and pose checks intact.
      const eye = ['H15','MP1','hedge-west'].includes(view.id) ? 1.62 : view.y
      if (view.hero) pilot.goHero({...view.hero,y:eye})
      else {
        pilot.player.teleport(...view.pose,eye)
        pilot.updateSections(true)
      }
    } else {
      parent.setTarget(view.pose,view.fov,golden,view.id==='Miguel-low'?1.05:1.62)
    }
    for(let i=0;i<120;i++) {
      await new Promise(requestAnimationFrame)
      if (window.lostContext) throw Error('Lost WebGL context')
      const c=after ? pilot.camera : window.lastCamera
      const d=canvas.dataset
      if (!after && (!c || !d.roamPose || d.finish!==(golden?'afterlight':'none') ||
          d.light!==(golden?'afterlight':'daylight'))) continue
      const camera={position:c.position.toArray(),yaw:-c.rotation.y*180/Math.PI,
        pitch:c.rotation.x*180/Math.PI,fov:c.fov,aspect:c.aspect,
        ...(after ? {light:pilot.store.value.time,region:pilot.region,quality:pilot.store.value.quality,
          walkable:pilot.world.walkable(pilot.player.x,pilot.player.z)}
          : {light:d.light,details:d.details,finish:d.finish})}
      return {camera,size:[canvas.width,canvas.height],dpr:devicePixelRatio,
        jpeg:canvas.toDataURL('image/jpeg',.87).split(',')[1]}
    }
    throw Error('Unsettled camera or light '+view.id+' '+mode+' '+light)
  }
}

async function capture(api,browser,{url,out,phase,ids,rollback}) {
  if (rollback && phase!=='afterlight') throw Error('Rollback applies to Afterlight only')
  const selected=ids?ids.split(','):views.map(v=>v.id)
  const targets=views.filter(v=>selected.includes(v.id))
  if (selected.length!==targets.length) throw Error('Unknown or repeated view')
  const modesToRun=phase==='all'?modes:[phase]
  const findings=[]
  const meta={revision:api.git('rev-parse','HEAD'),inputHash:api.fingerprint(),browser:browser.version(),
    recordedAt:new Date().toISOString(),rollback:!!rollback}
  const write=(name,data)=>fs.writeFileSync(path.join(out,name+'.json'),JSON.stringify(data,null,2)+'\n')
  for (const mode of modesToRun) {
    if (!modes.includes(mode)) throw Error('Unknown phase '+mode)
    const after=mode==='afterlight'
    const groups=Map.groupBy(targets,v=>(after?v.region:'base')+'-'+v.size[0])
    for (const group of groups.values()) {
      const {region,size:[width,height],pose}=group[0]
      const page=await api.auditPage(browser,false,findings)
      await page.setViewportSize({width,height})
      let context
      if (after) {
        context=page
        const start=regions[region][0]
        await page.goto(url+'/afterlight?cam='+start+'&q=performance&hud=0&t=midday'+(rollback?'&inheritance=off':''))
        await page.waitForFunction(()=>window.__pilot?.frames>=2)
        if (width>height) {
          const props=await page.evaluate(scan,paths[region])
          const pergolas=await page.evaluate(()=>{
            const ids=[]
            window.__pilot.world.group.traverse(o=>{
              if (o.userData.partId?.startsWith('juan-gris-pergola-')) ids.push(o.userData.partId)
            })
            return ids.sort()
          })
          write('props-'+region,{...meta,region,props,pergolas})
        }
      } else context=await api.openBase(page,url,mode,pose,true)
      for (const light of lights) for (let i=0;i<group.length;i+=8) {
        const batch=group.slice(i,i+8)
        console.error(new Date().toISOString(),mode,light,batch.map(v=>v.id))
        const results=await context.evaluate(frame,{batch,light,mode})
        const failures=[]
        for (const [index,view] of batch.entries()) {
          const file=[view.id,mode,light].join('-')
          const {jpeg,...reading}=results[index]
          const bytes=Buffer.from(jpeg,'base64')
          fs.writeFileSync(path.join(out,file+'.jpg'),bytes)
          const row={...meta,id:view.id,mode,light,...reading,sha256:api.hash(bytes),findings:[...findings]}
          write(file,row)
          try { require('./check.cjs').checkCamera(view,row) }
          catch (e) { failures.push(file+' '+e.message) }
        }
        if (failures.length) throw Error(failures.join('\n'))
      }
      await page.close()
    }
  }
  if (findings.length) throw Error(findings.join('\n'))
}
module.exports={capture}
