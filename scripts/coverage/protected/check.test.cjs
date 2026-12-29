const test=require('node:test')
const assert=require('node:assert/strict')
const {views,modes,lights}=require('./fixtures.cjs')
const {paths}=require('./props.cjs')
const {checkCamera,checkProps,decode,frameStatus}=require('./check.cjs')
const {hash}=require('../views.cjs')
const fs=require('node:fs')

test('six controls, all areas, both lights in all modes, and both directions of the saved patio pair',()=>{
  assert.equal(new Set(views.map(v=>v.id)).size,views.length)
  assert.deepEqual([...new Set(views.map(v=>v.area))].sort(),fs.readdirSync('docs/coverage/areas').sort())
  for (const id of 'H1 H9 H2 H12 H11 H6 H4 H5 H18 H15 H16 hedge-west hedge-east'.split(' '))
    assert(views.some(v=>v.id===id))
  for(const v of views) assert(fs.existsSync('public/photos-ref/'+v.photo+'.jpg'))
  assert.equal(views.filter(v=>v.original).length,12)
  const [a,b]=[769,770].map(issue=>views.find(v=>v.issue===issue))
  assert.deepEqual(a.size,[753,1295])
  assert(Math.abs(a.pose[0]-b.pose[0])<.001 && Math.abs(a.pose[2]-b.pose[2])>120)
  assert.equal(modes.length*lights.length,6)
})

test('actual eye, heading, light and lens are checked against immutable requests',()=>{
  const v=views.find(v=>v.issue===765), [x,z,yaw,pitch]=v.pose
  const camera={position:[x,v.y,z],yaw,pitch,fov:78,aspect:753/1295,quality:'performance',region:'elena',walkable:true,light:'golden'}
  const check=changes=>checkCamera(v,{camera:{...camera,...changes},mode:'afterlight',light:'golden',size:v.size,dpr:1})
  check({})
  for (const bad of [{position:[x+1,v.y,z]},{position:[x,0,z]},{yaw:yaw+1},{fov:62},{light:'midday'}])
    assert.throws(()=>check(bad))
})

test('decode a real blank JPEG even with a correct digest, keep a blocked row distinct',()=>{
  const files=['H1','H9'].map(id=>'docs/reviews/coverage-553/'+id+'-layout.jpg')
  const [good,flat]=decode(files)
  const row={id:'H1',camera:{},mode:'layout',light:'midday',size:[800,450],sha256:hash(fs.readFileSync(files[1]))}
  assert.equal(frameStatus(row,good,{}),'captured')
  assert.throws(()=>frameStatus(row,flat,{}),/empty frame/)
  assert.equal(frameStatus({...row,id:'H9'},flat,{'H9-layout-midday':row.sha256}),'blocked')
})

test('missing prop, hidden parent, duplicate and lost geometry inside a batch',()=>{
  const props=Object.values(paths).flat().map(path=>({path,vertices:100,instances:1,hashes:['original'],visible:true}))
  const groups=Object.fromEntries(props.map(p=>[p.path,[{}]]))
  const p=props.find(p=>p.path==='world/W1/W1-pot')
  const without=props.filter(o=>o!==p)
  checkProps(props,groups,props)
  for (const bad of [without,[...props,p],[...without,{...p,visible:false}],[...without,{...p,hashes:['changed']}]])
    assert.throws(()=>checkProps(bad,groups,props),/authored prop/)
})

test('matching images produce an empty queue and changed pixels are ranked',t=>{
  const path=require('node:path')
  const {compareImages}=require('./check.cjs')
  const out=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'protected-750-'))
  t.after(()=>fs.rmSync(out,{recursive:true,force:true}))
  const file='H1-layout-midday.jpg'
  const row={id:'H1',mode:'layout',light:'midday'}
  const ref={rows:[{...row,sha256:'unchanged'}]}
  assert.deepEqual(compareImages(ref,ref,out),[])
  fs.copyFileSync('docs/reviews/coverage-553/H9-layout.jpg',path.join(out,file))
  const [change]=compareImages({rows:[{...row,sha256:'different'}]},ref,out)
  assert.equal(change.file,file)
  assert(change.peakCell>100)
})

test('rollback removes both inherited lamp batches and pergolas while keeping the W1 pot',()=>{
  const {checkRollbackProps}=require('./check.cjs')
  const pot={path:'world/W1/W1-pot',instances:1}
  const lamps=[6,12].map(instances=>({path:'world/props/street-lanterns/street-lanterns-lamp',instances}))
  const enabled={props:[pot,...lamps],pergolas:Array.from({length:38},(_,i)=>i)}
  const off={props:[pot],pergolas:[]}
  checkRollbackProps(off,enabled)
  for (const bad of [{props:[]},{props:[pot,lamps[0]]},{pergolas:[1]}])
    assert.throws(()=>checkRollbackProps({...off,...bad},enabled))
})
