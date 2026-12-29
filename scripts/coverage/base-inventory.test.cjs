const test = require('node:test');
const assert = require('node:assert/strict');
const { ledger } = require('./base-inventory.cjs');
const { instrument } = require('./base-inventory-browser.cjs');

const producer = 'area/test/structure';
const meta = {modules:[{id:'test',hooks:['addStructure','solidRings']}],standalone:[],
  rings:[{module:'test',result:[[[0,0],[1,0],[1,1]]]}],invoked:[producer]};
const part = {bounds:[0,0,0,1,1,1],matrix:[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]};
const g = {producer,name:'named',visible:true,parts:[part]};
const source = () => ({issues:[],initial:['test'],areas:['test'],props:[],photos:[],authoredRecords:[],
  locate:()=>({owner:'test',areas:['test']}),features:[{id:'base:named',sourceId:'named',observed:{},
    aliases:['named','named','model:named']}]});

function check(groups, registration=meta, prior) {
  const run = ledger(source(),prior);
  const result = {};
  for (const mode of ['layout','details','small','elena','eva','jorge','coast']) {
    const pilot = !['layout','details','small'].includes(mode);
    result[mode] = run.receive(mode,{groups:pilot ? [g] : groups[mode] || [g],skipped:[]},
      pilot ? {region:mode} : registration);
  }
  return {...run.finish(),result};
}

test('identical source aliases, repeated modes and collision dependencies count once', () => {
  const {summary,records} = check({details:[{...g,name:'named/model:named'}]});
  assert.equal(summary.observedIds,1);
  assert.equal(summary.modules,1);
  assert.equal(summary.collisionRings,1);
  assert.deepEqual(records.collisions[0].modes,['layout','details','small']);
  assert.deepEqual(summary.counts,{});
});

test('unregistered emitter and unknown physical item both survive with their reason', () => {
  const {summary,records,result} = check({layout:[g,{...g,producer:'rogue',name:'unknown'}]});
  assert.equal(summary.counts['unregistered-producer'],1);
  assert.equal(summary.unresolvedIds,1);
  assert.equal(records.unresolved[0],result.layout[1].rows[0][0]);
  assert.equal(summary.inventoryComplete,false);
  assert.equal(summary.parity,'unassessed');
});

test('a registration change and identical repeated geometry cannot silently pass', () => {
  const {summary,records} = check({details:[g,g]}, {...meta,modules:[{id:'new',hooks:['suppress']}]});
  assert.deepEqual(summary.registrations,{added:['new'],removed:['test']});
  assert.equal(summary.counts['duplicate-part'],1);
  assert.equal(records.issues.find(i=>i.type==='duplicate-part').copies,2);
  assert.equal(summary.distinctParts,1);
});

test('same XZ, different storeys and far / phone variants', () => {
  const opening = (floor,kind,origin) => ({...part,slot:['house',70,0,floor,kind,origin]});
  const near = {...g,name:'kit',parts:[opening(0,'window','generated'),opening(1,'door','generated')]};
  const {result} = check({details:[near,{...near,name:'kit:far'}],
    small:[{...g,parts:[opening(1,'window','fallback')]}]});
  const [low,high] = result.details[0].rows;
  assert.notEqual(low[0],high[0]);
  assert.equal(high[0],result.details[1].rows[1][0]);
  assert.equal(high[0],result.small[0].rows[0][0]);
  assert.equal(result.details[1].rows[1][2],'far');
});

test('batch changes preserve members and flag removed parts, variants and sources', () => {
  const a = {...g,parts:[part,{...part,bounds:[1,0,0,2,1,1]}]};
  const {result,summary} = check({details:[a],small:[{...g,parts:[...a.parts].reverse()}]},
    meta,{sources:['base:retired'],parts:['old'],physical:[],producers:[],variants:['old@3']});
  assert.equal(result.details[0].rows[1][1],result.small[0].rows[0][1]);
  assert.deepEqual(summary.changes.parts.removed,['old']);
  assert.deepEqual(summary.changes.variants.removed,['old@3']);
  assert.deepEqual(summary.changes.sources.removed,['base:retired']);
});

test('metadata-only registrations and diagnostic geometry stay outside physical counts', () => {
  const route = {...g,producer:'addLayoutRoutes',name:'route:closed'};
  const {summary,result} = check({layout:[g,route]}, {...meta,standalone:['addLayoutRoutes'],
    invoked:[producer,'addLayoutRoutes'],modules:[...meta.modules,{id:'rules',hooks:['suppress']}]});
  assert.match(result.layout[1].reason,/Survey/);
  assert.equal(summary.observedIds,1);
  assert.equal(summary.modes.layout.excluded,1);
  assert.ok(summary.producers.find(p=>p.id==='area/rules/dependencies').reason);
});

test('changed facade instrumentation fails loudly', () => {
  assert.throws(()=>instrument('facade-kit','scene.add(other);'),/needs review/);
});

test('the actual browser scan includes the draped parent of each plant and keeps legacy bounds', async t => {
  const { scanBase } = await import('./base-runtime.js');
  const { Scene, Group, BoxGeometry, MeshBasicMaterial, InstancedMesh, Matrix4 } = await import('three');
  const scene = new Scene(), parent = new Group();
  parent.position.set(8,3,4);
  const leaves = new InstancedMesh(new BoxGeometry(),new MeshBasicMaterial(),1);
  leaves.name = 'shrub-leaves-small';
  leaves.setMatrixAt(0,new Matrix4().makeTranslation(1,0,0));
  parent.add(leaves);
  scene.add(parent);
  global.window = {villacanaScene:scene};
  t.after(()=>{ delete global.window; });
  const legacy = JSON.parse(scanBase()), {groups:[row],next} = JSON.parse(scanBase({offset:0}));
  assert.equal(next,null);
  assert.deepEqual(row.plantRoot.slice(12,15),[8,3,4]);
  assert.deepEqual(row.parts[0].matrix.slice(12,15),[9,3,4]);
  assert.deepEqual(row.parts[0].bounds,legacy.groups[0].parts[0]);
});
