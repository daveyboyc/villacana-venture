// Join observations without changing the authored inventory or inferring approval from a render.
const {createHash} = require('node:crypto')
const {isDeepStrictEqual: equal} = require('node:util')
const {classify, oneWay} = require('./walk.cjs')
const shared = 'whole-resort'
const directions = ['forward', 'reverse']
const areasOf = row => [...new Set([row.area || shared, ...row.areas || [], ...row.neighbours || []])]
const sorted = values => [...new Set(values)].sort()
const text = value => typeof value === 'string' && value.trim().length > 0
const sha = value => typeof value === 'string' && /^[0-9a-f]{40}$/.test(value)
const validBounds = b => Array.isArray(b) && b.length === 4 && b.every(Number.isFinite) && b[0]<=b[2] && b[1]<=b[3]
const digest = value => createHash('sha256').update(JSON.stringify(value)).digest('hex')
const statuses = ['unknown','equivalent','richer','missing','wrong','duplicate','reviewed non-physical']
const accepted = state => state==='equivalent' || state==='richer'

const identity = value => value.trim().replace(/^@/,'').toLowerCase()

function travelled(points,direction,trace) {
  if (points.length!==2 || trace.length<2 ||
      trace.some(s=>![s.x,s.z,s.floor,s.support].every(Number.isFinite))) return false
  const [start,end]=direction==='forward' ? points : points.toReversed()
  if (![start,end].every(p=>Array.isArray(p) && p.length===2 && p.every(Number.isFinite))) return false
  const tolerance=Math.min(0.25,Math.hypot(start[0]-end[0],start[1]-end[1])/3)
  const near=(point,s)=>Math.hypot(s.x-point[0],s.z-point[1])<tolerance
  return near(start,trace[0]) && near(end,trace.at(-1))
}

// Route order is authored. Allow either first direction, but require an unbroken chain to the site.
function reaches(row,routes,rows,invalidIds) {
  if (row.access==='restricted' || !validBounds(row.bounds) || !Array.isArray(routes) || !routes.length) return false
  let ends
  for (const id of routes) {
    const e=rows.get(id)
    if (e?.category!=='edge' || e.access!=='public' || invalidIds.has(id) ||
        !directions.every(k=>e[k]==='passed')) return false
    ends=[e.from,e.to].flatMap((id,i)=>!ends || ends.some(t=>t.id===id)
      ? [{id:i ? e.from : e.to,point:e.points[1-i]}] : [])
  }
  const [x0,z0,x1,z1]=row.bounds
  return ends.some(({point:[x,z]})=>x>=x0 && z>=z0 && x<=x1 && z<=z1)
}

function fraction(passed, required, blockers) {
  const state = !required ? 'unassessed' : passed===required && !blockers ? 'complete' : 'incomplete'
  return {passed,required,state}
}

// Records shared between areas appear in each local list but once in the resort totals.
function summarize(rows, problems, area) {
  const local = r => !area || r.areas.includes(area)
  const scope = rows.filter(local)
  const issues = problems.filter(p=>local(p) || p.global)
  const select = kind => scope.filter(r=>r.category===kind)
  const ids = records => sorted(records.map(r=>r.id))
  const base = select('feature')
  const excluded = base.filter(f=>f.result==='reviewed non-physical')
  const physical = base.filter(f=>!excluded.includes(f))
  const unresolved = physical.filter(f=>!accepted(f.result))
  const edges = select('edge')
  const destinations = select('destination')
  const publicSites = destinations.filter(d=>d.access==='public')
  const publicEdges = edges.filter(e=>e.access==='public')
  const missingDirections = publicEdges.flatMap(e=>directions.filter(d=>e[d]!=='passed').map(d=>e.id+'/'+d))
  const unknownAccess = ids([...edges,...destinations].filter(e=>e.access==='unknown'))
  const restrictedFailures = ids(edges.filter(e=>e.access==='restricted' && directions.some(d=>e[d]==='boundary-breach')))
  const untested = ids(edges.filter(e=>directions.some(d=>['untested','unavailable','inconclusive'].includes(e[d]))))
  const invalid = issues.some(p=>p.invalid)
  const accessBlocked = invalid || unknownAccess.length || restrictedFailures.length ||
    edges.some(e=>e.access==='restricted' && !e.reviewedBoundary)
  const featureBlockers = issues.some(p=>p.invalid || p.layer==='physical')
  const parity = fraction(physical.length-unresolved.length,physical.length,featureBlockers)
  const directed = fraction(2*publicEdges.length-missingDirections.length,2*publicEdges.length,accessBlocked)
  const reachable = fraction(publicSites.filter(d=>d.reached).length,publicSites.length,accessBlocked)
  const access = directed.state==='complete' && reachable.state==='complete' ? 'complete'
    : !directed.required && !reachable.required && !restrictedFailures.length ? 'unassessed' : 'incomplete'
  const finish = parity.state==='complete' && physical.every(f=>f.finish==='elena') &&
    !issues.some(p=>p.layer==='finish') ? 'complete' : physical.length ? 'unverified' : 'unassessed'
  const byProblem = {}
  for (const kind of sorted(issues.map(x=>x.type))) byProblem[kind]=ids(issues.filter(x=>x.type===kind))
  return {
    area:area || 'global', complete:access==='complete' && finish==='complete' && !issues.length,
    parity, missingParity:ids(unresolved), exclusions:excluded.map(({id,review})=>({id,reason:review.reason})),
    access, directed, missingDirections, reachable, missingDestinations:ids(publicSites.filter(d=>!d.reached)),
    unknownAccess, untested, restrictedFailures, finish,
    unplaced:ids(scope.filter(r=>r.unplaced)), shared:ids(scope.filter(r=>r.areas.length>1)),
    edgeIds:ids(edges), destinationIds:ids(destinations), viewIds:ids(select('view')),
    problemCount:issues.length, byProblem
  }
}

// Reviewed decisions are keyed by the unambiguous namespaced ID, never by a camera, label or proximity.
function combine({base,walk,views,expected,areas,decisions=[],file,revision,checkRevision,counterpart=()=>false,viewErrors=[]}) {
  const problems=[], rows=new Map(), invalidIds=new Set(), reviews=new Map()
  const issue=(type,row,layer='physical',invalid=false,extra={})=>{
    const id=row?.id || 'report:inputs'
    const global=!row || row.global===true
    const where=global ? [shared] : areasOf(row)
    if (invalid) invalidIds.add(id)
    problems.push({id,type,areas:where,layer,invalid,global,...extra})
  }
  const error=(type,row,extra)=>issue(type,row,'validation',true,extra)
  function index(records,kind) {
    const map=new Map()
    for (const row of records) {
      if (!text(row.id)) { error('missing-id',null,{kind}); continue }
      if (map.has(row.id)) { error('duplicate-'+kind,map.get(row.id)); continue }
      map.set(row.id,row)
    }
    return map
  }
  function add(category,raw) {
    const row={...raw,category,areas:areasOf(raw)}
    if (rows.has(row.id)) error('duplicate-id',row)
    else rows.set(row.id,row)
    if (row.areas.some(a=>!areas.includes(a))) error('invalid-owner',row)
    if (!validBounds(row.bounds)) {
      row.unplaced=row.unplaced || row.unplacedReason || 'no registered bounds'
      issue('unplaced',row,category==='edge'||category==='destination'?'access':'physical')
    }
    return row
  }
  const headers={}
  for (const [name,source] of Object.entries({base,walk,views})) {
    const stamp=source.timestamp || source.recordedAt
    const hash=source.inputDigest || source.inputHash
    headers[name]={revision:source.revision,base:source.base,timestamp:stamp,digest:hash}
    if (source.version!==1 || !Number.isFinite(Date.parse(stamp)) || !sha(source.revision) ||
        !checkRevision(name,source) || hash!==expected.digests[name]) error('stale-'+name)
    if (expected.digests[name+'Evidence'] && expected.digests[name+'Evidence']!==digest(source))
      error('changed-'+name+'-evidence')
    for (const detail of source.errors || []) error('capture-error',null,{name,detail})
  }
  for (const detail of viewErrors) error('view-validation',null,{detail})
  const fingerprint=digest(expected.digests)
  if (expected.inventoryError) error('unrecognized-base-inventory')

  // Validate against the source reader as well as the supplied inventory. Missing records stay in scope.
  function reconcile(actual,required,kind,fields) {
    const items=index(actual,kind)
    const wanted=index(required,kind)
    for (const [id,row] of wanted) {
      const observed=items.get(id)
      if (!observed) {
        error('omitted-'+kind,row)
        items.set(id,row)
      } else for (const key of fields) if (!equal(observed[key],row[key])) {
        error('changed-'+kind,row,{field:key})
        items.set(id,{...items.get(id),[key]:row[key]})
      }
    }
    for (const [id,row] of items) if (!wanted.has(id)) error('unexpected-'+kind,row)
    return items
  }
  const features=reconcile(base.features,expected.features,'feature',
    ['source','sourceId','area','areas','confidence','bounds','retirement','notStanding','evidence'])
  const components=index(base.components,'component')
  const named=reconcile(base.authoredRecords,expected.authoredRecords,'authored',['source','sourceId','aliases'])
  const members=new Map()
  for (const f of features.values()) {
    const row=add('feature',{...f,result:'unknown',finish:'unverified'})
    if (!file(f.source) || !['estimated','inferred','photographed','registry','unknown'].includes(f.confidence))
      error('invalid-source-or-confidence',f)
    for (const ref of f.components) if (!components.get(ref)?.aliases.includes(f.id)) error('broken-component',f,{ref})
    if (!f.components.length && !f.notStanding && !f.retirement) issue('unmatched-source',row)
    if (f.notStanding || f.retirement) row.exclusionCandidate=true
  }
  for (const c of components.values()) {
    const {modes,...description}=c
    // Keep the full instance ledger in A. This report indexes it by component ID.
    const counts={}
    for (const [mode,m] of Object.entries(modes)) {
      counts[mode]={count:m.count,copies:m.copies,visible:m.visible}
      if (m.copies>1) issue('duplicate-component',c,'physical',false,{mode})
      if (c.instanced) {
        const keys=Object.keys(m.instances || {})
        if (keys.length!==m.count) issue('instance-count',c)
        for (const key of keys) {
          const instance=mode+':'+key
          if (members.has(instance)) issue('duplicate-instance',c,'physical',false,{instance})
          members.set(instance,c.id)
        }
      }
    }
    add('component',{...description,modes:counts})
    for (const ref of c.aliases) if (!features.get(ref)?.components.includes(c.id)) error('broken-feature',c,{ref})
    if (!c.aliases.length) issue('unmatched-component',c)
    if (c.aliases.length>1) issue('ambiguous-link',c)
  }
  for (const n of named.values()) {
    const links=n.aliases.map(id=>features.get(id)).filter(Boolean)
    if (links.length!==n.aliases.length) error('broken-authored-link',n)
    const row={...n,areas:sorted(links.flatMap(areasOf)),area:links.length===1?links[0].area:shared}
    if (!links.length) issue('unmatched-authored',row)
    if (rows.has(n.id)) error('duplicate-id',row)
    else rows.set(n.id,{...row,category:'authored',areas:areasOf(row)})
  }
  if (components.size!==expected.components || base.summary.components!==components.size)
    error('component-inventory-changed')
  for (const mode of ['layout','details']) {
    const count=base.components.reduce((s,c)=>s+(c.modes[mode]?.count||0)*(c.modes[mode]?.copies||0),0)
    if (count!==expected.modes[mode] || count!==base.summary.modes[mode]) error('mode-inventory-changed',null,{mode})
  }
  for (const finding of base.findings) {
    if (['unmatched-component','unmatched-source','unmatched-authored','review-exclusion','ambiguous-link','duplicate-component'].includes(finding.type)) continue
    const row=rows.get(finding.id) || {id:finding.id || 'skip:'+finding.name,area:shared}
    issue(finding.type,row,'physical',false,{finding})
  }

  const nodes=reconcile(walk.nodes,expected.nodes,'node',['point'])
  const edges=reconcile(walk.edges,expected.edges,'edge',['area','neighbours','source','sourceId','from','to','bounds','points','access','photos'])
  const destinations=reconcile(walk.destinations,expected.destinations,'destination',['source','sourceId','area','bounds','access'])
  for (const e of edges.values()) {
    const row=add('edge',e)
    if (!file(e.source)) error('missing-source',row)
    for (const [i,id] of [e.from,e.to].entries()) {
      if (invalidIds.has(id) || !nodes.has(id) || !equal(nodes.get(id).point,e.points[i])) error('broken-endpoint',row,{ref:id})
    }
    for (const id of e.photos) if (id!=='map:ground' && !file('public/photos-ref/'+id.replace(/(\.jpg)?$/,'.jpg')))
      error('missing-photo',row,{ref:id})
    for (const d of directions) {
      const leg=e[d]
      let result='untested'
      if (!leg) error('missing-direction',row,{direction:d})
      else if (leg.outcome!=='untested') {
        result=classify({...leg,trace:leg.trace || []},e.access).outcome
        if (result!==leg.outcome) error('inconsistent-trace',row,{direction:d})
        if (result==='passed' && (!travelled(e.points,d,leg.trace))) {
          result='inconclusive'
          error('invalid-trace',row,{direction:d})
        }
      }
      row[d]=invalidIds.has(e.id) && result==='passed' ? 'inconclusive' : result
      if (result!=='passed' && !(result==='blocked' && e.access==='restricted'))
        issue(result,row,'access',false,{direction:d})
    }
    if (e.forward?.trace && e.reverse?.trace && oneWay(e.forward,e.reverse)) issue('one-way',row,'access')
  }
  for (const destination of destinations.values()) add('destination',{...destination,reached:false})
  const controls=reconcile(views.views,expected.views,'view',['area','pose','photos'])
  for (const v of controls.values()) {
    const [x,z]=v.pose
    const row=add('view',{...v,id:'view:'+v.id,bounds:[x,z,x,z]})
    if (v.captures.some(c=>c.flat)) issue('flat-view',row,'finish')
  }

  for (const d of decisions) {
    const row=rows.get(d.id)
    if (!row) {error('orphan-decision',null,{ref:d.id});continue}
    if (reviews.has(d.id)) {error('duplicate-decision',row); continue}
    reviews.set(d.id,d)
    if (d.owner!==row.area || d.fingerprint!==fingerprint || !sha(d.reviewedSha) ||
        !checkRevision('decision',d) || !text(d.reviewer) || !text(d.author) || identity(d.author)===identity(d.reviewer) ||
        !text(d.reason) || !Array.isArray(d.evidence) || !d.evidence.length || !d.evidence.every(file) ||
        !Number.isInteger(d.issue) || d.issue<1 || !Number.isInteger(d.pr) || d.pr<1) error('invalid-or-stale-decision',row)
  }
  for (const row of rows.values()) {
    const d=reviews.get(row.id)
    if (d && !invalidIds.has(row.id) && !invalidIds.has('report:inputs')) {
      if (row.category==='feature') {
        if (!statuses.includes(d.result) || d.confidence!==row.confidence) error('invalid-result',row)
        else if (d.result==='reviewed non-physical' && (!row.exclusionCandidate || row.components.length))
          error('invalid-exclusion',row)
        else if (accepted(d.result) && (row.exclusionCandidate || !validBounds(row.bounds) || !row.components.length ||
            !Array.isArray(d.afterlight) || !d.afterlight.length || !d.afterlight.every(ref=>text(ref) && /^src\/pilot\/[^#]+\.ts#[A-Za-z_$][\w$-]*$/.test(ref) && counterpart(ref)))) error('unsupported-match',row)
        else {
          row.review=d
          row.result=d.result
          row.finish=d.finish==='elena' && accepted(d.result) ? 'elena' : 'unverified'
        }
      } else if (row.category==='destination') {
        if (d.access==='public' && reaches(row,d.routes,rows,invalidIds)) Object.assign(row,{access:'public',reached:true,review:d})
        else error('unsupported-destination',row)
      } else if (row.category==='edge' && row.access==='restricted' && d.access==='restricted' &&
          row.forward==='blocked' && ['unavailable','blocked'].includes(row.reverse)) {
        row.reviewedBoundary=true
        row.review=d
      } else error('unsupported-decision',row)
    }
    if (row.exclusionCandidate && row.result!=='reviewed non-physical') issue('review-exclusion',row)
  }
  const records=[...rows.values()].sort((a,b)=>a.id.localeCompare(b.id))
  const summaries=[undefined,...areas].map(area=>summarize(records,problems,area))
  return {version:1,revision,inputs:headers,fingerprint,summaries,records,problems,
    camera:base.camera,datum:base.datum,viewSource:{browser:views.browser,viewport:views.viewport,dpr:views.dpr,
      physicalPhone:views.physicalPhone,sourceNote:views.sourceNote,captureDir:views.captureDir},
    gaps:base.gaps,walk:{nodes:walk.nodes,edges:walk.edges},visualFindings:views.findings,profiles:views.profiles,
    valid:!problems.some(p=>p.invalid)}
}

module.exports={combine,summarize,digest}
