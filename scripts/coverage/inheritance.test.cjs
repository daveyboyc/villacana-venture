// Run: node --test scripts/coverage/inheritance.test.cjs
const { test } = require('node:test');
const assert = require('node:assert/strict');
const T = require('three');
const { compare, pergolas, scan } = require('./inheritance.cjs');
const data = require('../../data/juan_gris_pergolas.json');
const confidence = require('../../data/confidence.json');

const expected = pergolas(data, confidence, () => 1, 0);
const drawable = p => ({...p, visible:true, owner:p.sourceId});
const observed = expected.map(drawable);
const family = 'juan-gris-pergolas';

test('the source determines each post, beam and ground datum', () => {
  assert.equal(expected.length, 38);
  assert.equal(expected.filter(p => p.collision).length, 8);
  assert.deepEqual(compare(expected, observed), []);
  const changed = structuredClone(data);
  changed.pergolas[0].beams++;
  const shifted = pergolas(changed, confidence, () => 1, -0.54);
  assert.equal(shifted.length, 39);
  assert.equal(shifted.find(p => p.collision).bounds[1], 1 - 0.54);
  assert.match(compare(shifted, observed).join(), /missing .*rafter-5/);
  assert.throws(() => compare([], []), /Empty/);
  assert.throws(() => compare([...expected, expected[0]], []), /Invalid/);
});

test('equal counts cannot mask a lost component or a duplicate renderer', () => {
  const rows = [...observed];
  rows[1] = rows[0];
  const errors = compare(expected, rows).join();
  assert.match(errors, /duplicate .*wall/);
  assert.match(errors, /missing .*bearer/);
  assert.match(compare(expected, [...observed, {}]).join(), /unlabelled/);
});

test('support height, evidence, source and uncertainty are checked independently', () => {
  for (const [key, value, error] of [
    ['confidence', 'photographed', /confidence/],
    ['evidence', [], /evidence/],
    ['source', 'other.json', /source/],
    ['sourceId', 'other', /source/],
    ['owner', 'unreviewed', /owner/],
    ['visible', false, /hidden/],
  ]) {
    const rows = structuredClone(observed);
    rows[0][key] = value;
    assert.match(compare(expected, rows).join(), error);
  }
  for (const low of [1.02, 0.94, NaN]) {
    const rows = structuredClone(observed);
    rows.find(p => p.collision).bounds[1] = low;
    assert.match(compare(expected, rows).join(), /bounds mismatch .*post/);
  }
});

test('authored replacements must match the reviewed ownership and exact part contract', () => {
  const {sourceId, source, access, evidence, confidence} = expected[0];
  const parts = expected.filter(p => p.sourceId === sourceId).map(p => ({id:p.partId, collision:p.collision}));
  const claim = {mode:'authored', owner:'enhanced-east', sourceId, source, access, evidence, confidence, parts};
  const enhanced = observed.map(row => row.sourceId === sourceId ? {...row, owner:claim.owner} : row);
  assert.deepEqual(compare(expected, enhanced, [claim]), []);
  assert.match(compare(expected, enhanced).join(), /owner/);
  assert.match(compare(expected, observed, [claim]).join(), /owner/);
  assert.match(compare(expected, enhanced, [{...claim, parts:parts.slice(1)}]).join(), /stale/);
  assert.match(compare(expected, enhanced, [{...claim, access:'public'}]).join(), /stale/);
  assert.match(compare(expected, enhanced, [claim, claim]).join(), /stale/);
  assert.match(compare(expected, enhanced.slice(1), [claim]).join(), /missing/);
  assert.match(compare(expected, [...enhanced, observed[0]], [claim]).join(), /duplicate/);
});

test('the page probe examines actual world transforms, drawable layers, parents and materials', t => {
  const scene = new T.Scene(), group = new T.Group();
  scene.userData.layoutOnly = true;
  scene.add(group);
  group.name = family;
  group.position.set(-12, 1, 9);
  const mesh = new T.Mesh(new T.BoxGeometry(1, 2, 3), new T.MeshBasicMaterial());
  const spec = expected[0];
  mesh.userData = {...spec};
  group.add(mesh);
  global.window = {villacanaScene:scene};
  t.after(() => { delete global.window; });
  const snapshot = () => scan({mode:'layout', source:spec.source, family, ids:[spec.sourceId]});
  const [row] = snapshot();
  assert.deepEqual(row.bounds, [-12.5, 0, 7.5, -11.5, 2, 10.5]);
  assert.equal(row.visible, true);
  scene.add(mesh.clone());
  assert.equal(snapshot().length, 2);
  group.visible = false;
  assert.equal(snapshot()[0].visible, false);
  group.visible = true;
  mesh.layers.disableAll();
  assert.equal(snapshot()[0].visible, false);
  mesh.layers.enable(0);
  mesh.material.opacity = 0;
  assert.equal(snapshot()[0].visible, false);
  mesh.material.opacity = 1;
  mesh.geometry.setDrawRange(0, 3);
  assert.equal(snapshot()[0].visible, false);
});
