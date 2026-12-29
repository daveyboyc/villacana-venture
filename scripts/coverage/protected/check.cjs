const assert=require('node:assert/strict')
const fs=require('node:fs')
const path=require('node:path')
const {execFileSync}=require('node:child_process')
const {isDeepStrictEqual:equal}=require('node:util')
const {views,lights,modes,regions}=require('./fixtures.cjs')
const {paths}=require('./props.cjs')
const {inventory}=require('./inventory.cjs')
const {limits,runtimeHash}=require('./run.cjs')
const {cameraMatches,hash,fingerprint,stats,git}=require('../views.cjs')

const read=file=>JSON.parse(fs.readFileSync(file,'utf8'))
const checksum=file=>hash(fs.readFileSync(file))
const nameOf=(view,mode,light)=>[view.id,mode,light].join('-')
const anchor='docs/coverage/views-v2'
const images='docs/reviews/coverage-750/frames'

function checkCamera(view,{camera:c,mode,light,size,dpr}) {
  const after=mode==='afterlight'
  const golden=light==='golden'
  assert(c.position.every(Number.isFinite) && cameraMatches(view.pose,c),'wrong pose '+view.id)
  assert.equal(c.fov,view.fov,'wrong lens '+view.id)
  assert(Math.abs(c.aspect-view.size[0]/view.size[1])<.002,'wrong aspect '+view.id)
  assert.equal(dpr,1)
  const scale=after?Math.min(1,Math.sqrt(975000/(view.size[0]*view.size[1]))):1
  assert.deepEqual(size,view.size.map(n=>Math.round(n*scale)),'wrong canvas size '+view.id)
  assert(Math.abs(size[0]/size[1]-c.aspect)<.002,'cropped canvas '+view.id)
  if (after) {
    assert.equal(c.region,view.region)
    assert.equal(c.quality,'performance')
    assert.equal(c.light,light)
    if (view.y!=null) assert(Math.abs(c.position[1]-view.y)<.002,'wrong eye '+view.id)
    assert.equal(typeof c.walkable,'boolean')
  } else {
    assert.equal(c.details,mode==='layout'?'off':'done')
    assert.equal(c.light,golden?'afterlight':'daylight')
    assert.equal(c.finish,golden?'afterlight':'none')
  }
}

// Decode again at check time, even when the recorded digest is correct.
function decode(files) {
  const code=`
from PIL import Image, ImageStat
import json,sys
for file in sys.argv[1:]:
    with Image.open(file) as im:
        if im.format != "JPEG": raise ValueError(file)
        rgb=im.convert("RGB")
        print(json.dumps([list(im.size),max(ImageStat.Stat(rgb).stddev)]))
`
  return execFileSync('python3',['-c',code,...files],{encoding:'utf8'}).trim().split('\n').map(line=>JSON.parse(line))
}

function frameStatus(row,[size,contrast],blocked) {
  assert.deepEqual(row.size,size,'wrong image dimensions')
  const name=nameOf(row,row.mode,row.light)
  if (contrast<1) {
    assert.equal(blocked[name],row.sha256,'empty frame '+name)
    return 'blocked'
  }
  // The same wall acquires a gradient under Inspect's golden finish.
  if (row.id==='H9' && row.mode!=='afterlight') return 'blocked'
  // The north-lanes audit's Bolivia frontage still faces a close wall in the walkthrough.
  if (row.id==='Bolivia' && row.mode==='afterlight') return 'blocked'
  assert(contrast>=8,'low contrast, review obstruction '+name)
  return row.camera.walkable===false?'diagnostic':'captured'
}

function checkProps(props,groups,expected) {
  for (const name of Object.values(paths).flat()) {
    const found=props.filter(p=>p.path===name)
    assert.equal(found.length,groups[name].length,'lost or duplicated authored prop '+name)
    assert(found.every(p=>p.visible && p.vertices>0 && p.instances>0 && p.hashes.length),
      'hidden or empty authored prop '+name)
    if (expected) assert(equal(found,expected.filter(p=>p.path===name)),'changed authored prop '+name)
  }
}

function checkPerformance(report,dir) {
  assert.equal(report.tier,'performance')
  assert(/^[a-f0-9]{40}$/.test(report.revision))
  assert.equal(report.runtimeHash,runtimeHash({git,hash}),'stale performance runtime')
  assert(report.device && report.browser)
  assert.deepEqual(report.profiles.map(p=>p.name),['desktop','touch-emulation'])
  assert.deepEqual(report.physicalPhone,{status:'unmeasured',target:'iPhone 13 Safari',limits:null})
  for (const p of report.profiles) {
    assert(p.renderer && p.coldLoadMs>0 && p.dpr===1 && p.start.region==='eva')
    assert.equal(p.trips.length,3)
    assert(cameraMatches([-114.479684,82.776505,239.63,-10],p.start))
    assert.deepEqual(p.viewport,p.name==='desktop'?{width:800,height:450}:{width:390,height:844})
    for (const trip of p.trips) {
      assert.deepEqual(trip.legs.map(l=>l.end.region),['elena','eva'])
      for (const leg of trip.legs) {
        assert(leg.end.walkable && leg.framesMs.length && leg.framesMs.every(t=>t>0))
        assert(leg.draws.length && leg.draws.every(([calls,triangles])=>calls>0 && triangles>0))
      }
      const [x,,z]=trip.legs[1].end.position
      assert(Math.hypot(x-p.start.position[0],z-p.start.position[2])<.5,'return drift')
      const measured=stats(trip.legs.flatMap(l=>l.framesMs))
      for (const key of Object.keys(measured)) assert.equal(trip[key],measured[key])
    }
    assert.equal(p.longestVeilMs,Math.max(0,...p.trips.flatMap(t=>t.legs.flatMap(l=>l.veilMs))))
    if (p.longestVeilMs) assert(report.findings.includes(p.name+' Eva gate loading veil interrupts continuity'))
    assert(cameraMatches(p.note.pose,p.note.reopen))
    if (p.name==='desktop') assert(p.heldTurn.after.yaw-p.heldTurn.before.yaw>=1)
    else assert(Math.abs(p.look[0]-p.look[1])>=1)
    assert.equal(p.captures.length,3)
    for (const c of p.captures) assert.equal(checksum(path.join(dir,c.file)),c.sha256)
  }
  assert.deepEqual(report.limits,limits(report.profiles,stats))
  assert(!report.findings.some(f=>/missing|error|failed|fallback/i.test(f)))
}

// Keep the independent expectations outside the capture directory. A re-recording
// never blesses a lost prop or rewrites the controls.
function collect(out) {
  const rows=[],props=[],pergolas=[]
  for (const v of views) for (const mode of modes) for (const light of lights) {
    const file=nameOf(v,mode,light)
    const r=read(path.join(out,file+'.json'))
    assert.deepEqual([r.id,r.mode,r.light],[v.id,mode,light])
    assert.deepEqual(r.findings,[])
    assert.equal(r.rollback,false)
    const {id,camera,size,dpr,sha256,revision,inputHash,browser,recordedAt}=r
    rows.push({id,mode,light,camera,size,dpr,sha256,revision,inputHash,browser,recordedAt})
  }
  for (const region of Object.keys(regions)) {
    const group=read(path.join(out,'props-'+region+'.json'))
    assert(!group.rollback && group.region===region)
    assert.equal(group.inputHash,rows[0].inputHash)
    props.push(...group.props)
    pergolas.push(...group.pergolas)
  }
  return {version:2,views:JSON.parse(JSON.stringify(views)),rows,props,pergolas}
}

function verify(report,dir,reference,blocked={}) {
  assert.equal(report.version,2)
  assert.deepEqual(report.views,JSON.parse(JSON.stringify(views)))
  assert.equal(report.pergolas.length,38)
  assert.equal(new Set(report.pergolas).size,38)
  assert.equal(git('status','--porcelain','--','src','data','public','package-lock.json','vite.config.ts',
    'pilot.html','slice.html','index.html','scripts/coverage/views.cjs'),'','dirty view inputs')
  const inputs=fingerprint()
  const refs=new Set(read('public/reference-index.json').references.map(r=>r.id))
  const expected=views.flatMap(v=>modes.flatMap(m=>lights.map(l=>[v,m,l])))
  assert.equal(report.rows.length,expected.length)
  const files=report.rows.map((row,i)=>{
    const [v,m,l]=expected[i]
    assert.deepEqual([row.id,row.mode,row.light],[v.id,m,l])
    assert.equal(row.inputHash,inputs,'stale capture '+row.id)
    assert(/^[a-f0-9]{40}$/.test(row.revision) && row.browser && row.recordedAt)
    checkCamera(v,row)
    if (reference) {
      const old=reference.rows[i]
      assert(Math.abs(old.camera.position[1]-row.camera.position[1])<.02,'eye moved '+v.id)
      assert.equal(old.camera.walkable,row.camera.walkable,'walkability changed '+v.id)
    }
    assert(refs.has(v.photo+'.jpg') && fs.statSync('public/photos-ref/'+v.photo+'.jpg').size)
    const file=path.join(dir,nameOf(v,m,l)+'.jpg')
    assert.equal(checksum(file),row.sha256,'changed image '+file)
    return file
  })
  const statuses=decode(files).map((data,i)=>frameStatus(report.rows[i],data,blocked))
  const base=inventory(hash)
  checkProps(report.props,base.groups,reference?.props)
  for (const link of base.links) for (const id of link.views) assert(views.some(v=>v.id===id))
  return {statuses,base}
}
module.exports={compareImages,checkCamera,decode,frameStatus,checkProps,checkPerformance,collect,verify,anchor,images,read,nameOf}

// Rank for inspection rather than using a JPEG difference to certify a scene.
// The maximum local average keeps small changes visible in the review queue.
function compareImages(report,reference,out) {
  const changed=report.rows.filter((r,i)=>r.sha256!==reference.rows[i].sha256)
    .map(r=>nameOf(r,r.mode,r.light)+'.jpg')
  if (!changed.length) return []
  const code=`
import json,os,sys
from PIL import Image,ImageChops,ImageStat
for name in sys.argv[3:]:
    with Image.open(os.path.join(sys.argv[1],name)) as a, Image.open(os.path.join(sys.argv[2],name)) as b:
        diff=ImageChops.difference(a,b)
        cells=diff.resize((24,16), Image.Resampling.BOX)
        print(json.dumps(dict(file=name,meanRGB=ImageStat.Stat(diff).mean,
                             peakCell=max(v for _,v in cells.getextrema()))))
`
  return execFileSync('python3',['-c',code,images,out,...changed],{encoding:'utf8',maxBuffer:2000000})
    .trim().split('\n').map(line=>JSON.parse(line)).sort((a,b)=>b.peakCell-a.peakCell)
}

function runCheck({out,phase,certify,rollback}) {
  const baseline=path.join(anchor,'baseline.json')
  const reference=fs.existsSync(baseline)?read(baseline):undefined
  const frozen=!out
  if (!reference && phase!=='assemble') throw Error('Protected baseline missing')
  if (rollback) return rollbackCheck(out,reference)
  const report=frozen?reference:collect(out)
  const blocked=read(path.join(__dirname,'blocked.json'))
  const {statuses,base}=verify(report,frozen?images:out,reference,blocked)
  const gallery=require('./gallery.cjs').gallery({...report,statuses})
  if (phase==='assemble') {
    assert(!frozen,'Assemble into a fresh capture directory')
    fs.writeFileSync(path.join(out,'cameras.md'),gallery)
    fs.writeFileSync(path.join(out,'baseline.json'),JSON.stringify({...report,statuses,base},null,2)+'\n')
  } else {
    assert.deepEqual(reference.base,base,'#748 input changed')
    if (!frozen) {
      assert.deepEqual(statuses,reference.statuses,'sightline status changed')
      const differences=compareImages(report,reference,out)
      fs.writeFileSync(path.join(out,'differences.json'),JSON.stringify(differences,null,2)+'\n')
      console.log(differences.length,'images differ. Review differences.json in order of local pixel change.')
    }
    if (frozen) {
      assert.deepEqual(report.statuses,statuses)
      assert.equal(fs.readFileSync(path.join(images,'../cameras.md'),'utf8'),gallery,'stale camera index')
    }
    const perf=read(path.join(anchor,'performance.json'))
    checkPerformance(perf,anchor)
    if (certify) assert(perf.physicalPhone.limits,'No measured physical phone limits for #754')
  }
  console.log(views.length,'views,',report.props.length,'protected meshes',Object.fromEntries(
    [...Map.groupBy(statuses,s=>s)].map(([k,v])=>[k,v.length])))
  if (base.stale) console.warn('Historical #748 links only. No parity credit.')
  console.warn('Evidence integrity only. Physical phone unmeasured. No continuity or finish approval.')
}
module.exports.runCheck=runCheck

// The shared switch also disables both addElenaPosts batches in streetLanterns.ts.
// Require their exact disappearance. Every other observed mesh must survive.
function checkRollbackProps(group,reference) {
  const lamp='world/props/street-lanterns/street-lanterns-lamp'
  const enabled=reference.props.filter(p=>paths.elena.includes(p.path))
  assert.deepEqual(enabled.filter(p=>p.path===lamp).map(p=>p.instances).sort((a,b)=>a-b),[6,12])
  assert.equal(reference.pergolas.length,38)
  assert.deepEqual(group.pergolas,[])
  assert.deepEqual(group.props,enabled.filter(p=>p.path!==lamp),'rollback changed protected props')
}
module.exports.checkRollbackProps=checkRollbackProps

// Check a seam and an unrelated interior after disabling the inherited family.
// No grade is awarded for this sample, including when all signatures match.
function rollbackCheck(dir,reference) {
  const group=read(path.join(dir,'props-elena.json'))
  assert(group.rollback && group.region==='elena')
  assert.equal(group.inputHash,fingerprint())
  checkRollbackProps(group,reference)
  const rows=[]
  for (const id of ['H1','X3C','JG-west','JG-return']) for (const light of lights) {
    const view=views.find(v=>v.id===id)
    const name=nameOf(view,'afterlight',light)
    const row=read(path.join(dir,name+'.json'))
    assert.deepEqual([row.id,row.mode,row.light,row.rollback,row.findings],[id,'afterlight',light,true,[]])
    assert.equal(row.inputHash,group.inputHash)
    checkCamera(view,row)
    const enabled=reference.rows.find(r=>r.id===id && r.mode==='afterlight' && r.light===light)
    assert(Math.abs(enabled.camera.position[1]-row.camera.position[1])<.02,'rollback eye moved '+id)
    assert.equal(row.camera.walkable,enabled.camera.walkable,'rollback walkability changed '+id)
    const file=path.join(dir,name+'.jpg')
    assert.equal(checksum(file),row.sha256)
    assert.equal(frameStatus(row,decode([file])[0],{}),'captured')
    rows.push(row)
  }
  console.log('Rollback',reference.pergolas.length,'→',group.pergolas.length,
    'pergola parts, 2 → 0 inherited lamp batches,',group.props.length,'unchanged authored meshes,',rows.length,'frames')
}
