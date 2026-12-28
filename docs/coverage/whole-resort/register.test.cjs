const test = require('node:test')
const assert = require('node:assert/strict')
const {load,build,checkAreas,checkEdge,network,checkOutside,reconcile} = require('./register.cjs')
const input = load()
const {b,d,local} = input
const published = require('./register.json')

test('rebuild every published ID, association, evidence hash and outcome', () => {
  assert.deepEqual(JSON.parse(JSON.stringify(build(input))),published)
  assert.equal(published.complete,false)
  assert.equal(published.summaries[0].parity.passed,0)
  const findings = Object.values(published.records).reduce((n,r) => n+(r.problems?.length || 0),0)
  assert.equal(findings+published.standalone.length,d.problems.length)
})

test('reject deleting any one of 13 inventories, or a single shared component in each', () => {
  for (const [area,audit] of local) {
    const others = new Map(local)
    others.delete(area)
    assert.throws(() => checkAreas(others),/missing inventory/)
    const expected = d.records.filter(r => r.areas.includes(area))
    const target = expected.find(r => r.category === 'component' && r.areas.length > 1 && audit.rows.has(r.id))
    const rows = new Map(audit.rows)
    rows.delete(target.id)
    assert.throws(() => reconcile(area,{...audit,rows},expected),/ missing /)
  }
})

test('reject both endpoint deletions and both direction deletions independently on every B edge', () => {
  for (const edge of b.edges) {
    for (const key of ['from','to','forward','reverse']) {
      const broken = {...edge}
      delete broken[key]
      assert.throws(() => checkEdge(broken,edge))
    }
    for (const end of [0,1]) {
      const points = [...edge.points]
      points.splice(end,1)
      assert.throws(() => checkEdge({...edge,points},edge))
    }
  }
})

test('reject removal of any one of the 232 node records, including null locations', () => {
  for (const node of b.nodes) {
    const walk = {...d.walk,nodes:d.walk.nodes.filter(i => i.id !== node.id)}
    assert.throws(() => network({...input,d:{...d,walk}}),/missing endpoint/)
  }
})

test('11 shared edges need a local record on each side even when D and all totals survive', () => {
  const shared = b.edges.filter(e => e.neighbours.length)
  assert.equal(shared.length,11)
  for (const edge of shared) for (const area of [edge.area,...edge.neighbours]) {
    const broken = new Map(local)
    const audit = local.get(area)
    const rows = new Map(audit.rows)
    rows.delete(edge.id)
    broken.set(area,{...audit,rows})
    assert.throws(() => network({...input,local:broken}),/missing edge/)
  }
})

test('all exterior segments require both coordinates and directions', () => {
  const rows = published.source.outside
  for (const [i,row] of rows.entries()) {
    for (const point of row.points)
      assert.throws(() => checkOutside(rows.with(i,{...row,points:[point]})))
    for (const dir of ['forward','reverse'])
      assert.throws(() => checkOutside(rows.with(i,{...row,[dir]:undefined})))
  }
})

test('the least photographed and busiest public joins are unique on the stated measures', () => {
  const {spotChecks} = published
  assert.equal(spotChecks.length,5)
  const ids = rows => rows.map(i => i.id)
  assert.deepEqual(ids(spotChecks.filter(i => !i.photos.length)),['walk:lawn'])
  assert.deepEqual(ids(spotChecks.filter(i => i.segments.length >= 7)),['walk:promenade'])
})

test('every named area has ranked tickets, each assigned to one slice', () => {
  const queue = require('./repairs.json')
  const page = require('node:fs').readFileSync(__dirname + '/repairs.md', 'utf8')
  assert.equal(queue.length, 85)
  assert.equal(new Set(queue.map(r => r.issue)).size, queue.length)
  assert.deepEqual([...new Set(queue.map(r => r.area))].sort(), [...local.keys()].sort())
  assert.equal(queue[0].issue, 569)
  for (const [index, row] of queue.entries()) {
    assert.equal(row.rank, index + 1)
    assert.ok(row.brief.includes('/afterlight?cam='), row.title)
    assert.ok(page.includes('/issues/' + row.issue + ')'), row.title)
    if (row.area === 'barraka-beach') assert.match(row.brief, /HOLD under #452/)
  }
})

test('repair briefs preserve the site-specific source and return checks', () => {
  const queue = require('./repairs.json')
  const evidence = new Map([
    [615,'IMG_2711'], [616,'IMG_2244'], [617,'IMG_2334'], [618,'IMG_2333'],
    [619,'IMG_2332'], [620,'IMG_2245'], [622,'IMG_2980'],
    [628,'IMG_2616'], [629,'IMG_2606'], [630,'IMG_2223']
  ])
  for (const [issue, photo] of evidence) {
    assert.ok(queue.find(r => r.issue === issue).brief.includes(photo), issue + ' ' + photo)
  }
  for (const row of queue) assert.match(row.rollback, /invalidate affected decisions/)
})
