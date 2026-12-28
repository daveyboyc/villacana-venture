const test=require('node:test')
const assert=require('node:assert/strict')
const {combine,digest}=require('../../scripts/coverage/report.cjs')

function sample() {
  const revision='a'.repeat(40)
  const digests={base:'a',walk:'b',views:'c'}
  const header={version:1,revision,timestamp:'2026-12-27T00:00:00Z'}
  const bounds=[0,0,2,2]
  const f={id:'base:planter',area:'eva',source:'data/planter.json',bounds,components:['component:wall'],confidence:'estimated'}
  const c={id:'component:wall',area:'eva',bounds,aliases:[f.id],modes:{layout:{count:1,copies:1}}}
  const base={...header,inputDigest:'a',features:[f],components:[c],authoredRecords:[],summary:{components:1,modes:{layout:1,details:0}},findings:[]}
  const points=[[0,0],[0.1,0]]
  const trace=points.map(([x,z])=>({x,z,walkable:true,floor:0,support:0}))
  const forward={trace,reason:'arrived',outcome:'passed'}
  const edge={id:'walk:gate',source:'src/joins.ts',access:'public',area:'eva',neighbours:['middle-pool'],
    bounds,points,from:'a',to:'b',photos:[],forward,reverse:{...forward,trace:trace.toReversed()}}
  const destination={id:'walk:deck',area:'eva',access:'public',bounds}
  const walk={...header,inputDigest:'b',edges:[edge],nodes:[{id:'a',point:points[0]},{id:'b',point:points[1]}],destinations:[destination]}
  const views={...header,inputHash:'c',views:[]}
  const expected=structuredClone({...base.summary,features:base.features,authoredRecords:[],edges:walk.edges,
    nodes:walk.nodes,destinations:walk.destinations,views:[],digests})
  const review={owner:'eva',reviewer:'verifier',author:'builder',reviewedSha:revision,reason:'photo and return walk',
    pr:123,issue:345,evidence:['proof.jpg'],fingerprint:digest(digests)}
  const decisions=[{...review,id:f.id,result:'richer',afterlight:['src/pilot/planter.ts#planter'],confidence:'estimated',finish:'elena'},
    {...review,id:destination.id,access:'public',routes:[edge.id]}]
  return {base,walk,views,expected,revision,areas:['eva','middle-pool','whole-resort'],decisions,
    counterpart:ref=>ref==='src/pilot/planter.ts#planter',file:f=>!!f && f!=='missing',checkRevision:(name,r)=>(r.revision || r.reviewedSha)===revision}
}
const area=(data,id='eva')=>combine(data).summaries.find(s=>s.area===id)

test('single source ID and shared crossing count once, access and finish are independent',()=>{
  const input=sample()
  assert.equal(area(input).complete,true)
  assert.equal(area(input,'global').directed.required,2)
  assert.equal(area(input,'middle-pool').directed.passed,2)
  assert.equal(area(input,'middle-pool').parity.state,'unassessed')
  input.decisions[0].finish='unknown'
  assert.equal(area(input).finish,'unverified')
  assert.equal(area(input).access,'complete')
})

test('an omitted feature is restored in the denominator, an omitted edge in both areas',()=>{
  const input=sample()
  input.base.features=[]
  input.walk.edges=[]
  assert.deepEqual(area(input).missingParity,['base:planter'])
  assert.equal(area(input).parity.required,1)
  assert.equal(area(input,'middle-pool').directed.required,2)
  assert.equal(area(input,'middle-pool').complete,false)
  assert.equal(combine(input).valid,false)
})

for (const [label,damage] of Object.entries({
  'duplicate source':s=>s.base.features.push(s.base.features[0]),
  'duplicate component':s=>s.base.components.push(s.base.components[0]),
  'omitted component':s=>s.base.components=[],
  'stale review':s=>s.decisions[0].fingerprint='old',
  'stale exporter':s=>s.base.inputDigest='old',
  'wrong revision':s=>s.views.revision='f'.repeat(40),
  'confidence upgrade':s=>s.base.features[0].confidence='registry',
  'dangling endpoint':s=>s.walk.nodes.pop(),
  'missing evidence':s=>s.decisions[0].evidence=['missing'],
  'invented exclusion':s=>s.decisions[0].result='reviewed non-physical',
  'unrelated trace':s=>s.walk.edges[0].forward.trace.forEach(t=>t.x+=100),
  'wrong direction':s=>s.walk.edges[0].reverse.trace.reverse(),
  'restricted destination':s=>s.walk.destinations[0].access=s.expected.destinations[0].access='restricted',
  'unrelated route':s=>s.walk.destinations[0].bounds=s.expected.destinations[0].bounds=[99,99,100,100],
  'invented counterpart':s=>s.decisions[0].afterlight=['src/pilot/planter.ts#imaginary'],
  'self approval with spaces':s=>s.decisions[0].reviewer=' @BUILDER ',
  'self approval':s=>s.decisions[0].author='verifier',
  'conflicting reviews':s=>s.decisions.push(s.decisions[0]),
  'unrecognized decision':s=>s.decisions[0].id='not:here',
  'unsupported despite pass label':s=>s.walk.edges[0].forward.trace[0].support=null
})) test(label+' leaves area incomplete',()=>{
  const input=sample()
  damage(input)
  assert.equal(combine(input).valid,false)
  assert.equal(area(input).complete,false)
})

test('reviewed non-standing outline stays visible with reason and no physical denominator',()=>{
  const s=sample()
  s.base.features[0].components=[]
  s.base.features[0].notStanding=true
  s.expected.features=structuredClone(s.base.features)
  s.base.components=[]
  s.base.summary.components=s.expected.components=0
  s.base.summary.modes.layout=s.expected.modes.layout=0
  s.decisions[0].result='reviewed non-physical'
  assert.equal(combine(s).valid,true)
  assert.equal(area(s).exclusions[0].reason,s.decisions[0].reason)
  assert.equal(area(s).parity.state,'unassessed')
  s.decisions[0].reason=''
  assert.equal(area(s).parity.required,1)
})

test('movement with missing active support never passes or reaches the destination',()=>{
  const s=sample()
  s.walk.edges[0].forward.trace[0].support=null
  assert.equal(area(s).directed.passed,0)
  assert.equal(area(s).reachable.passed,0)
  assert.ok(area(s).byProblem.unsupported.includes('walk:gate'))
})
