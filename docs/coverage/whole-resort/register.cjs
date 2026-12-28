// Run from the checkout root after audit:coverage. Never edit the scene or a prior audit.
const fs = require('node:fs')
const assert = require('node:assert/strict')
const {isDeepStrictEqual: equal} = require('node:util')
const {createHash} = require('node:crypto')
const {digest} = require('../../../scripts/coverage/report.cjs')
const policy = require('./ownership.json')
const shared = 'whole-resort'
const read = file => JSON.parse(fs.readFileSync(file))
const sha = file => createHash('sha256').update(fs.readFileSync(file)).digest('hex')
const areas = read('data/areas.json').areas.map(a => a.id).filter(id => id !== shared)
const ids = rows => rows.map(r => r.id).sort()
const distinct = xs => [...new Set(xs)].sort()
const tally = xs => Object.fromEntries(Object.entries(Object.groupBy(xs, x => x)).map(([k,v]) => [k,v.length]))
const directory = 'docs/coverage/areas/'
const directions = ['forward','reverse']
const ownerOf = candidates => candidates.length === 1 ? candidates[0] : shared

function index(rows) {
  const byId = new Map(rows.map(r => [r.id,r]))
  assert(rows.length === byId.size && rows.every(r => r.id), 'missing or duplicate ID')
  return byId
}

function localInventory(area) {
  const raw = read(directory + area + '/inventory.json')
  const d = raw.combinedReport || raw
  const summary = d.summary || d.summaries[0]
  // The two compact exports use column arrays. Barraka records destinations by ID in the summary.
  const rows = d.records || [
    ...d.features, ...d.authored, ...(d.edges || d.walk.edges),
    ...d.components.map(row => Object.fromEntries(row.map((v,i) => [d.componentColumns[i],v]))),
    ...(area === 'barraka-beach' ? summary.destinationIds.map(id => ({id})) : [])
  ]
  return {summary, raw, d, rows:index(rows)}
}

function load() {
  return {
    d:read('layout-checks.local/coverage/global.json'),
    local:new Map(areas.map(area => [area,localInventory(area)])),
    b:read('docs/coverage/walk/report.json')
  }
}

function checkAreas(local) {
  assert.deepEqual([...local.keys()].sort(), [...areas].sort(), 'missing inventory')
  assert.deepEqual(Object.keys(policy.areaIssues).sort(), [...areas].sort())
  assert.equal(areas.length,13)
}

// Check local projections against B, including the unknown edges shared at an axis vertex.
// Neither matching node IDs nor overlapping extent boxes demonstrate a physical connection.
function checkEdge(edge, expected) {
  assert(edge, 'missing edge ' + expected.id)
  for (const k of ['from','to','points','area','neighbours','access'])
    assert.deepEqual(edge[k],expected[k],expected.id + ' ' + k)
  for (const dir of directions) assert(edge[dir] && (typeof edge[dir] === 'string' || edge[dir].outcome),
    'missing ' + expected.id + '/' + dir)
}

function network({d,b,local}) {
  const nodes = index(d.walk.nodes), edges = index(d.walk.edges)
  const rows = index(d.records.filter(r => r.category === 'edge'))
  const incidence = {}
  assert.deepEqual(ids([...rows.values()]),ids(b.edges))
  for (const e of b.edges) {
    const row = rows.get(e.id)
    checkEdge(row,e)
    checkEdge(edges.get(e.id),e)
    assert.deepEqual(row.areas,[e.area,...e.neighbours])
    for (const dir of directions) assert.equal(row[dir],e[dir].outcome)
    for (const [i,node] of [e.from,e.to].entries()) {
      assert(nodes.has(node),'missing endpoint ' + node)
      assert.deepEqual(nodes.get(node).point,e.points[i])
      ;(incidence[node] ||= []).push(e.id)
    }
    for (const area of row.areas.filter(a => a !== shared)) {
      const audit = local.get(area)
      assert(audit.summary.edgeIds.includes(e.id),'summary missing ' + e.id)
      checkEdge(audit.rows.get(e.id),e)
    }
  }
  assert.deepEqual(d.walk,{nodes:b.nodes,edges:b.edges})
  const junctions = {}
  for (const {id,point} of b.nodes) {
    const incident = incidence[id]
    const owners = distinct(incident.map(k => rows.get(k).area))
    junctions[id] = {owner:ownerOf(owners),owners,point,incident}
  }
  return junctions
}

function compareSummary(area,summary,current,changes) {
  const loader = new Map(changes.filter(c => c.replacements).map(c => [c.id,c.replacements]))
  const tested = new Set(changes.filter(c => c.old === 'untested' && c.current === 'passable-with-defect').map(c => c.id))
  const expand = list => list.flatMap(id => loader.get(id) || [id]).sort()
  const normalized = structuredClone(summary)
  normalized.problemCount += [...loader.values()].reduce((n,list) => n+list.length-1,0)
  normalized.untested = normalized.untested.filter(id => !tested.has(id))
  if (area === 'seaward-lanes') {
    // This compact audit publishes counts of distinct IDs by type, not the whole finding lists.
    assert.equal(normalized.sharedCount,current.shared.length)
    const counts = {...normalized.findingCounts}
    counts.untested -= tested.size
    counts['passable-with-defect'] = tested.size
    assert.deepEqual(counts,Object.fromEntries(Object.entries(current.byProblem).map(([k,v]) => [k,v.length])))
    for (const key of ['sharedCount','findingCounts','missingParity']) delete normalized[key]
  } else {
    normalized.shared = expand(normalized.shared)
    const problems = normalized.byProblem
    problems['unmatched-component'] = expand(problems['unmatched-component'])
    if (tested.size) {
      problems.untested = problems.untested.filter(id => !tested.has(id))
      if (!problems.untested.length) delete problems.untested
      problems['passable-with-defect'] = distinct([...(problems['passable-with-defect'] || []),...tested])
    }
  }
  for (const [key,value] of Object.entries(normalized)) assert.deepEqual(value,current[key],area+' '+key)
}

function reconcile(area, {d,summary,rows}, expected,currentSummary) {
  assert.equal(summary.area,area)
  const targets = index(expected)
  const changes = []
  for (const row of rows.values()) {
    const id = row.id
    if (Object.hasOwn(policy.loaderReplacements,id)) {
      assert.equal(d.inventory.representation,'two crossed banana cards')
      const replacements = policy.loaderReplacements[id].filter(k => targets.has(k))
      assert(replacements.length)
      for (const k of replacements) assert(targets.delete(k))
      changes.push({id,replacements})
      continue
    }
    const current = targets.get(id)
    assert(current,area + ' unexpected local row ' + id)
    targets.delete(id)
    for (const [key,value] of Object.entries(row)) {
      if (['check','observation','inspectionLead','problems'].includes(key)) continue
      const old = directions.includes(key) ? value.outcome || value : value
      const now = key === 'layoutCount' ? current.modes.layout?.count ?? null :
        key === 'detailsCount' ? current.modes.details?.count ?? null : current[key]
      if (equal(old,now)) continue
      assert(['captures','sourceInputs',...directions].includes(key),area + ' ' + id + ' ' + key)
      const compact = v => key === 'captures' ? digest(v) : v
      changes.push({id,key,old:compact(old),current:compact(now)})
    }
  }
  assert.equal(targets.size,0,area + ' missing ' + [...targets.keys()].slice(0,3))
  for (const [field,category] of Object.entries({missingParity:'feature',edgeIds:'edge',destinationIds:'destination',viewIds:'view'}))
    assert.deepEqual(area === 'seaward-lanes' && field === 'missingParity' ? ids(d.features) : [...summary[field]].sort(),ids(expected.filter(r => r.category === category)))
  compareSummary(area,summary,currentSummary,changes)
  // Keep file-level provenance even for human-only negative controls and observations without a D ID.
  const root = directory + area + '/'
  const evidence = {}
  for (const file of fs.readdirSync(root,{recursive:true}).sort()) {
    if (/\.(md|json|webp|jpg|jpeg|png)$/i.test(file)) evidence[file] = sha(root + file)
  }
  assert(evidence['README.md'] && evidence['independent/README.md'])
  return {issue:policy.areaIssues[area],pr:policy.areaPRs[policy.areaIssues[area]-555],revision:d.revision,fingerprint:d.fingerprint,
    rows:rows.size,currentRows:expected.length,changes,evidence}
}

function spotChecks(edges) {
  const refs = read('public/reference-index.json').references
  return edges.filter(e => e.access === 'public').map(e => {
    const [x,z] = e.points[0].map((v,i) => (v + e.points[1][i])/2)
    const near = ([a,b]) => Math.hypot(x-a,z-b) <= 10
    const segments = edges.filter(i => i.kind === 'path-segment' && i.points.some(near))
    const photos = refs.filter(i => i.kind === 'phone-photo' && i.viewpoint === 'ground' &&
      i.camera && near([i.camera.x,i.camera.z]))
    return {id:e.id,midpoint:[x,z],segments:ids(segments),photos:ids(photos)}
  })
}

function pathLedger(records, junctions) {
  const paths = read('public/path-network.json')
  const references = index(read('public/reference-index.json').references)
  const links = {}
  const byId = index(paths.records)
  for (const p of paths.records) {
    let ref, photo
    if (p.kind === 'path-source-accounting') {
      const source = references.get(p.sourceId)
      assert.deepEqual(distinct(p.areas),distinct(source.areas))
      assert(references.delete(p.sourceId))
      photo = {id:source.id,kind:source.kind,private:source.private,hasCamera:!!source.camera,
        association:source.association?.status}
    }
    switch (p.kind) {
      case 'path-segment':
        assert.deepEqual(p.junctions,[records['walk:'+p.id].from,records['walk:'+p.id].to])
        assert.deepEqual(p.axis,records['walk:'+p.id].points)
        ref = 'walk:'+p.id
        break
      case 'path-tunnel': ref = 'walk:'+p.id; break
      case 'path-boundary': ref = 'base:building:'+p.name; break
      case 'path-model-fragment': ref = p.id.replace('path-fragment:','base:'); break
      case 'path-junction': assert.deepEqual(junctions[p.id].point,p.point); break
      case 'path-route':
        assert.equal(p.axis.length,p.segments.length+1)
        p.segments.forEach((k,i) => assert.deepEqual(byId.get(k).axis,p.axis.slice(i,i+2)))
    }
    if (ref) assert(records[ref],ref)
    const candidates = p.areas || records[ref]?.areas || junctions[p.id].owners
    links[p.id] = {owner:records[ref]?.owner || ownerOf(candidates),areas:candidates,ref,
      photo,disposition:p.disposition,segments:p.segments}
  }
  assert.equal(references.size,0)
  return {totals:paths.totals,links}
}

// Count each object pointer once. Unnamed containers and survey observations are review work,
// not 1:1 geometry. The named ancestor gives context only, never placement or equivalence.
function sourceLedger(d,local) {
  const links = new Map(d.records.filter(r => r.category === 'authored').map(r => [r.source+'#'+r.pointer,r]))
  const objects = {}
  function visit(value, key, parent) {
    if (!value || typeof value !== 'object') return
    const named = links.get(key)
    if (named) assert.equal(value.id,named.sourceId,key)
    if (!Array.isArray(value)) {
      objects[key] = {ref:named?.id,parent:parent?.id,owner:named?.area || parent?.area || value.area || shared,
        id:value.id,areas:[]}
    }
    for (const [k,item] of Object.entries(value))
      visit(item,key+'/'+k.replaceAll('~','~0').replaceAll('/','~1'),named || parent)
  }
  const modelFiles = Object.keys(read('refs/graph.json').modelFiles).map(s => s.split('#')[0])
  const files = distinct([...modelFiles.filter(s => /^data\/[^/]+\.json$/.test(s)),'data/levels_survey.json'])
  for (const file of files) visit(read(file),file+'#')
  for (const key of links.keys()) assert(objects[key]?.ref,key)
  const outside = []
  const inspections = {}
  function add(area,file,pointer,id) {
    const key = file+'#'+(pointer === '/' ? '' : pointer)
    const item = objects[key]
    assert(item && (item.id === id || id === pointer),key + ' ' + id)
    if (!item.areas.includes(area)) item.areas.push(area)
    inspections[area] = (inspections[area] || 0)+1
  }
  for (const [area,{raw}] of local) {
    const s = raw.supplement
    if (area === 'north-lanes') for (const pack of s) {
      assert.equal(pack.sha256,sha(pack.source))
      for (const [ptr,id] of Object.entries(pack.children)) add(area,pack.source,ptr,id)
      for (const route of pack.outsideRoutes || []) {
        const row = d.records.find(r => r.category === 'authored' && r.source === pack.source && r.sourceId === route.id)
        const {points} = row.pointer.slice(1).split('/').reduce((v,k) => v[k],read(pack.source))
        assert.equal(points.length,route.segments+1)
        for (let n=1;n<points.length;n++) outside.push({id:row.id+'/segment/'+n,owner:shared,area,
          points:points.slice(n-1,n+1),access:route.access,forward:route.forward,reverse:route.reverse})
      }
    }
    if (area === 'cervantes' || area === 'elena') {
      for (const [file,items] of Object.entries(s))
        for (const {id,pointer} of items) add(area,file,pointer,id)
    }
    for (const {file,pointer,id} of s?.extra || [])
      add(area,'data/'+file.replace(/\.json$/,'')+'.json',pointer,id)
  }
  checkOutside(outside)
  return {files,inspections,objects,outside}
}

function checkOutside(rows) {
  index(rows)
  assert.equal(rows.length,81)
  for (const row of rows) {
    assert.equal(row.points.length,2)
    for (const point of row.points) assert(point?.length === 2 && point.every(Number.isFinite))
    for (const dir of directions) assert.equal(row[dir],'untested')
    assert.equal(row.access,'unknown')
  }
}

// Different-owner axes can cross in plan without sharing a junction. Queue also the
// endpoint-on-interior cases. The source axes use centimetres, so test integer orientations.
function crossings(edges,outside) {
  const lines = [...edges.filter(e => e.kind === 'path-segment'),...outside]
  const result = []
  function orientation([x,z],[u,v],[a,b]) {
    return Math.sign((u-x)*(b-z)-(v-z)*(a-x))
  }
  for (const [i,a] of lines.entries()) for (const b of lines.slice(i+1)) {
    if ((a.owner || a.area) === (b.owner || b.area)) continue
    if (a.from && [a.from,a.to].some(n => n === b.from || n === b.to)) continue
    const [p,q,r,s] = [...a.points,...b.points].map(pt => pt.map(v => Math.round(v*100)))
    if ([0,1].some(k => Math.max(p[k],q[k]) < Math.min(r[k],s[k]) ||
      Math.max(r[k],s[k]) < Math.min(p[k],q[k]))) continue
    if (orientation(p,q,r)*orientation(p,q,s) <= 0 && orientation(r,s,p)*orientation(r,s,q) <= 0)
      result.push({owner:shared,edges:[a.id,b.id],access:'unknown'})
  }
  return result
}

function evidenceLedger(d) {
  assert.deepEqual(d.gaps,read('data/confidence.json').gaps)
  const gaps = d.gaps.map(({id,decision},i) => {
    const prefix = Object.keys(policy.gapPrefixes).find(p => id.startsWith('gap:'+p+'-'))
    assert(prefix,id)
    return {id,owner:policy.gapPrefixes[prefix],index:i,decision}
  })
  const requests = {}
  for (const file of ['photo_requests','evidence_requests','discrepancies']) {
    const data = read('data/'+file+'.json')
    requests[file] = (data.requests || data.discrepancies).map(({id,area,status}) => ({id,owner:area,status}))
  }
  const visual = d.visualFindings.map((finding,i) => ({finding,owner:policy.visualOwners[i]}))
  const profiles = d.profiles.map(p => ({name:p.name,owner:shared,trips:p.trips.length}))
  return {gaps,requests,visual,profiles}
}

function build(input) {
  const {d,local,b} = input
  checkAreas(local)
  assert(d.valid)
  assert.equal(d.inventory.representation,'two loaded banana models','Repeat A with loaded models, see README')
  const junctions = network(input)
  const {revision,sources,inputs,...snapshot} = d
  assert.equal(digest(snapshot),policy.globalSnapshot,'changed D evidence or membership')
  const dependencies = {
    base:require('../../../scripts/coverage/base.cjs').inputDigest(),
    walk:require('../../../scripts/coverage/walk.cjs').fingerprint(),
    views:require('../../../scripts/coverage/views.cjs').fingerprint()
  }
  for (const [key,hash] of Object.entries(dependencies)) assert.equal(inputs[key].digest,hash,key)
  const records = {}
  index(d.records)
  for (const r of d.records) {
    const {category,area,areas,confidence,unplaced,result,afterlight,access,forward,reverse,from,to,points,reached,finish} = r
    records[r.id] = {category,owner:area,areas,confidence,unplaced,result,access,forward,reverse,from,to,
      points,reached,finish,afterlight:afterlight?.length ? afterlight : undefined,
      aliases:category !== 'feature' && r.aliases?.length ? r.aliases : undefined}
  }
  const standalone = []
  for (const {id,type,mode,direction,finding,areas} of d.problems) {
    const record = records[id]
    if (record) {
      assert.deepEqual(areas,record.areas)
      const problems = record.problems ||= []
      problems.push([type,mode,direction].filter(Boolean).join('/'))
    } else {
      assert(finding)
      standalone.push({id,type,owner:shared,finding})
    }
  }
  const inventories = {}
  for (const [area,inventory] of local)
    inventories[area] = reconcile(area,inventory,d.records.filter(r => r.areas.includes(area)),d.summaries.find(s => s.area === area))
  const summaries = d.summaries.map(({area,parity,exclusions,directed,reachable,missingDirections,
    missingDestinations,restrictedFailures,access,finish,unknownAccess,untested,unplaced,shared,problemCount}) => {
    const scope = d.records.filter(r => area === 'global' || r.areas.includes(area))
    const findings = d.problems.filter(r => area === 'global' || r.areas.includes(area))
    assert.equal(findings.length,problemCount)
    return {area,parity,exclusions,directed,reachable,missingDirections,missingDestinations,restrictedFailures,access,
      finish,unknownAccess,untested,unplaced,shared:shared.length,problemCount,findings:tally(findings.map(p => p.type)),
      categories:tally(scope.map(r => r.category)),confidence:tally(scope.filter(r => r.category === 'feature').map(r => r.confidence))}
  })
  const source = sourceLedger(d,local)
  const {revision:baseRevision,base,timestamp} = read('docs/coverage/base/summary.json')
  const baseline = {...inputs,base:{revision:baseRevision,base,timestamp,digest:dependencies.base}}
  return {version:1,issue:568,baseline,main:policy.main,candidate:policy.candidate,fingerprint:d.fingerprint,
    snapshot:policy.globalSnapshot,dependencies,inventory:d.inventory,datum:d.datum,complete:false,
    summaries,inventories,records,standalone,junctions,spotChecks:spotChecks(b.edges),
    paths:pathLedger(records,junctions),source,crossings:crossings(b.edges,source.outside),evidence:evidenceLedger(d)}
}

module.exports = {load,build,checkAreas,checkEdge,network,checkOutside,reconcile}
if (require.main === module) {
  const report = build(load())
  const file = __dirname+'/register.json'
  // One JSON line per key for the large indexes. Keep diffs readable without expanding each array.
  function format(value,indent = '') {
    const compact = JSON.stringify(value)
    if (compact.length < 1400) return compact
    const array = Array.isArray(value)
    const lines = Object.entries(value).map(([key,item]) => {
      const label = array ? '' : JSON.stringify(key)+': '
      return indent+'  '+label+format(item,indent+'  ')
    })
    return (array ? '[' : '{')+'\n'+lines.join(',\n')+'\n'+indent+(array ? ']' : '}')
  }
  const text = format(JSON.parse(JSON.stringify(report)))
  if (process.argv[2] === '--write') fs.writeFileSync(file,text+'\n')
  else assert(text+'\n' === fs.readFileSync(file,'utf8'),'stale register')
  console.log('Reconciled',Object.keys(report.records).length,'rows. Coverage remains incomplete.')
}
