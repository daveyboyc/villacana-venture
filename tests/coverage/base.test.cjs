const test = require('node:test');
const assert = require('node:assert/strict');
const { inventory, sourceInventory } = require('../../scripts/coverage/base.cjs');
const input = sourceInventory();
const planter = 'cervantes-east-north-thuja-planter';
const planterId = 'base:cervantes_lane_edges.json:'+planter;
const group = (name, x) => ({ name, visible:true, materials:['white'], parts:[[x,0,15,x+1,0.5,16]] });
const wall = [-89,-88,-87,-86].map(x=>group('cervantes-lane-edges/'+planter,x));
const kit = {...group('facade-kit:shutter-door',-80),instanced:true};
const groups = [...wall,group(planter+'-soil',-87),group('walkway-floor',-155),
  group('walkway-pebble-mat',-156),kit];
const modes = rows => ({layout:{groups:rows,skipped:[]},details:{groups:rows,skipped:[]}});
const baseline = inventory(input,modes(groups));

test('same parts in both views link once regardless of order and keep provisional evidence',()=>{
  const shuffled = inventory(input,modes([...groups].reverse()));
  assert.deepEqual(shuffled.components,baseline.components);
  assert.equal(baseline.components.length,groups.length);
  assert.equal(baseline.summary.counts['missing-component'],undefined);
  const bed = baseline.features.find(f=>f.id===planterId);
  assert.equal(bed.confidence,'estimated');
  assert.equal(bed.status,'unknown');
  assert.equal(bed.components.length,5);
  assert.deepEqual(bed.levels,[0,0.5]);
  assert.deepEqual(bed.modes,['details','layout']);
  assert.ok(bed.evidence.includes('IMG_2444.jpg'));
  assert.ok(baseline.features.some(f=>f.notStanding));
  assert.ok(baseline.features.some(f=>f.retirement));
  assert.ok(baseline.features.some(f=>f.id.endsWith('elena-walkway-floor') && f.flags.length));
});

test('removing one wall and copying a generated instance produces separate findings',()=>{
  const changed = groups.slice(1,-1).concat({...kit,parts:[...kit.parts,...kit.parts]});
  const result = inventory(input,{...modes(groups),details:{groups:changed,skipped:[]}},baseline);
  for (const type of ['missing-component','removed-component','duplicate-instance']) {
    const rows = result.findings.filter(f=>f.type===type);
    assert.equal(rows.length,1,type);
    assert.equal(rows[0].mode,'details');
  }
  assert.equal(result.summary.counts['duplicate-component'],undefined);
});

test('do not silently discard duplicate meshes, source IDs, missing sources or skipped geometry',()=>{
  const authored = input.authored.filter(f=>!planterId.endsWith(f.id));
  const altered = inventory({...input,authored:[...authored,authored[0]]},{
    layout:{groups:[kit,kit],skipped:[{name:'empty',reason:'empty geometry'}]}
  });
  for (const type of ['duplicate','missing-source','duplicate-component','skipped'])
    assert.equal(altered.summary.counts[type],1,type);
  assert.ok(altered.features.find(f=>f.id===planterId));
  assert.equal(altered.components[0].modes.layout.copies,2);
});

test('the two east hatches on opposite tunnel walls retain distinct stable IDs',()=>{
  const hatches=baseline.authoredRecords.filter(f=>f.source==='data/elena_walkway.json' && f.sourceId==='east');
  assert.equal(hatches.length,2);
  assert.equal(new Set(hatches.map(f=>f.id)).size,2);
  assert.ok(hatches.every(f=>f.pointer.includes('hatches')));
});
