import assert from 'node:assert/strict'
import {resolveCoverage as resolve} from '../../../../src/pilot/coverage/registry.ts'
const a={sourceId:'a',source:'test',evidence:['A','B'],access:'private',confidence:'estimated',parts:[{id:'a:1',collision:true},{id:'a:2',collision:false}]}
const b={...a,sourceId:'b',access:'unknown',parts:[{id:'b:1',collision:true}]}
const claim={...a,owner:'rich'}
const plan=resolve([b,a],[claim])
assert.deepEqual(plan,resolve([a,b],[{...claim,evidence:['B','A'],parts:a.parts.toReversed()}]))
assert.deepEqual(plan.map(x=>x.owner),['rich','b'])
assert.deepEqual(resolve([b,a]).map(x=>x.owner),['a','b'])
const reject=(context,base=[a,b],claims=[claim])=>{assert.throws(()=>resolve(base,claims));console.log('rejected',context)}
reject('owner collision',[a,b],[claim,{...b,owner:'rich'}])
reject('double replace',[a,b],[claim,{...claim,owner:'other'}])
reject('unknown source',[b])
reject('double base',[a,b,a])
reject('duplicate part',[a,{...b,parts:a.parts}])
for(const changes of [{owner:'b'},{sourceId:''},{source:'unrelated'},{access:'public'},{confidence:'photographed'},{parts:[]},{parts:a.parts.slice(0,1)},{parts:[a.parts[0],a.parts[0]]},{parts:[a.parts[0],{...a.parts[1],collision:true}]},{evidence:['A','C']},{evidence:undefined}])reject(JSON.stringify(changes),[a,b],[{...claim,...changes}])
reject('stale after Base revision',[{...a,parts:[...a.parts,{id:'a:3',collision:true}]}])
a.parts[0].id='renamed'
assert.equal(plan[0].parts[0].id,'a:1')
assert.throws(()=>plan[0].parts[0].collision=false)
console.log('PASS')
