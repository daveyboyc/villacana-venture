const test=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const os=require('node:os')
const path=require('node:path')
const {createHash}=require('node:crypto')
const {cameraMatches,stats,verifyView}=require('../../scripts/coverage/views.cjs')

test('reject camera fallback even on the right street',()=>{
  const camera={ position:[-88.5,2,19],yaw:59,pitch:-8 }
  assert.ok(cameraMatches([-88.5,19,59,-8],camera))
  assert.ok(cameraMatches([-88.5,19,-301,-8],camera))
  assert.ok(!cameraMatches([-88.5,18.9,59,-8],camera))
  assert.ok(!cameraMatches([-88.5,19,58,-8],camera))
  assert.ok(!cameraMatches([-88.5,19,59,8],camera))
  // Real X3A reflection has the same X/Z, a different Y, lens and bearing.
  assert.ok(!cameraMatches([-88.5,19,59,-8],
    {position:[-88.5,-9.1225,19],yaw:58.0841,pitch:15.263,fov:50}))
})
test('an absent or changed image must invalidate the evidence',t=>{
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'views-'))
  t.after(()=>fs.rmSync(dir,{recursive:true,force:true}))
  const file='X3A.jpg'
  const sha256=createHash('sha256').update('capture').digest('hex')
  fs.writeFileSync(path.join(dir,file),'capture')
  const captures=['layout','details','golden','midday'].map(key=>({
    mode:['layout','details'].includes(key)?key:'afterlight',file,sha256,
    camera:{ position:[-88.5,2,19],yaw:59,pitch:-8,fov:62,light:key,quality:'performance',
      details:key==='layout'?'off':'done' }
  }))
  const view={ id:'X3A',pose:[-88.5,19,59,-8],photos:['IMG_2444'],captures }
  const verify=()=>verifyView(view,dir,dir)
  assert.match(verify().join(),/missing photo/)
  fs.writeFileSync(path.join(dir,'IMG_2444.jpg'),'source')
  assert.deepEqual(verify(),[])
  captures[3].camera.position[0]=-89
  assert.match(verify().join(),/camera fallback/)
  captures.pop()
  assert.match(verify().join(),/expected one midday/)
  fs.writeFileSync(path.join(dir,file),'changed')
  assert.match(verify().join(),/changed image/)
  fs.unlinkSync(path.join(dir,file))
  assert.match(verify().join(),/missing or changed image/)
})
test('nearest-rank p95 keeps long frames visible',()=>{
  assert.throws(()=>stats([]))
  assert.deepEqual(stats([920,...Array(18).fill(16),84]),{count:20,medianMs:16,p95Ms:84,maxMs:920})
})
test('single-colour Base capture stays flagged beside a visible control',()=>{
  const {checkFrames}=require('../../scripts/coverage/views.cjs')
  const captures=['H1-layout.jpg','H9-layout.jpg'].map(file=>({file}))
  const findings=checkFrames([{captures}],path.resolve(__dirname,'../../docs/reviews/coverage-553'))
  assert.equal(findings.length,1)
  assert.match(findings[0],/H9-layout/)
  assert.deepEqual(captures.map(c=>c.flat),[false,true])
})
