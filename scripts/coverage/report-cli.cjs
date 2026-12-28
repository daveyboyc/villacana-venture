#!/usr/bin/env node
const fs = require('node:fs')
const path = require('node:path')
const {execFileSync,execFile} = require('node:child_process')
const {parseArgs} = require('node:util')
const baseReader = require('./base.cjs')
const walkReader = require('./walk.cjs')
const viewReader = require('./views.cjs')
const {combine,digest} = require('./report.cjs')

const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:8e6}).trim()
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'))
const committed=p=>JSON.parse(git('show','HEAD:'+p))
const output='layout-checks.local/coverage'
const sources={
  base:'docs/coverage/base/summary.json',
  walk:'docs/coverage/walk/report.json',
  views:'docs/coverage/views/baseline.json'
}

function evidence(file) {
  return typeof file==='string' && /^(docs|src|data|public|refs|reference)\//.test(file) &&
    !file.split('/').includes('..') && fs.existsSync(file) && fs.statSync(file).isFile() &&
    fs.statSync(file).size>0 && fs.realpathSync(file).startsWith(process.cwd()+path.sep)
}

function counterpart(ref) {
  const [file,id]=ref.split('#')
  return evidence(file) && fs.readFileSync(file,'utf8').split(/[^A-Za-z0-9_$-]+/).includes(id)
}

function loadDecisions(areas) {
  return areas.flatMap(owner=>{
    const file='docs/coverage/areas/'+owner+'/decisions.json'
    if (!fs.existsSync(file)) return []
    const data=read(file)
    if (data.version!==1 || !Array.isArray(data.decisions)) throw Error('Invalid decisions in '+file)
    return data.decisions.map(d=>({...d,owner}))
  })
}

async function capture(file) {
  const {createServer}=await import('vite')
  const server=await createServer({server:{host:'127.0.0.1',port:4554,strictPort:true,watch:null,hmr:false},logLevel:'error'})
  try {
    await server.listen()
    await require('node:util').promisify(execFile)(process.execPath,['scripts/coverage/base.cjs','--url','http://127.0.0.1:4554','--out',file],
      {maxBuffer:1e6})
  } finally { await server.close() }
}

function render(report) {
  const ratio=m=>m.required ? m.passed+'/'+m.required : 'unassessed'
  const rows=report.summaries.map(s=>[
    s.area,ratio(s.parity),s.exclusions.length,ratio(s.directed),ratio(s.reachable),s.access,
    s.unknownAccess.length,s.untested.length,s.unplaced.length,s.finish,s.problemCount
  ].join(' | '))
  return [
    '# Resort coverage audit','',
    'Candidate `'+report.revision+'` · Input validation '+(report.valid?'passed':'failed')+'.',
    'Base inventory · '+(report.inventory.representation || 'unrecognised')+'.',
    'Review fingerprint `'+report.fingerprint+'`.','',
    'Shared records appear in every affected area and only once globally. Unknown destinations and edges remain outside the public fractions until classified. A zero denominator is unassessed.','',
    '| Area | Base IDs matched | Excluded | Public directions passed | Public destinations reached | Access | Unknown access | Edges with untested directions | Unplaced | Elena finish | Findings |',
    '|---|---:|---:|---:|---:|---|---:|---:|---:|---|---:|',
    ...rows.map(r=>'| '+r+' |'),'',
    '## Validation problems','',
    ...(report.valid?['None. Open audit findings are listed separately.']:report.problems.filter(p=>p.invalid)
      .map(p=>'- '+p.type+' · '+p.id+' '+(p.detail || p.ref || p.field || ''))),'',
    '## Visual and travel observations','',
    ...report.visualFindings.map(f=>'- '+f),...report.records.filter(r=>r.category==='edge' &&
      (r.forward!=='untested'||r.reverse!=='untested')).map(r=>'- '+r.id+' · '+r.forward+' out, '+r.reverse+' back'),'',
    'Use the companion JSON for all IDs, exclusions, problems, camera evidence and traces. This audit does not certify the whole resort.',''
  ].join('\n')
}

async function main() {
  const {values}=parseArgs({options:{base:{type:'string'},area:{type:'string'}}})
  const areas=read('data/areas.json').areas.map(a=>a.id)
  if (values.area && !areas.includes(values.area)) throw Error('Unknown area '+values.area)
  const revision=git('rev-parse','HEAD')
  const catalog=Object.fromEntries(Object.entries(sources).map(([k,v])=>[k,committed(v)]))
  const walk=read(sources.walk), views=read(sources.views)
  const pathFor=id=>path.join(output,id)
  fs.mkdirSync(output,{recursive:true})
  if (fs.realpathSync(output)!==path.resolve(output)) throw Error('Refusing linked output directory')
  const stem=pathFor(values.area || 'global')
  for (const file of [stem+'.json',stem+'.md',pathFor('base.json')]) {
    const stat=fs.lstatSync(file,{throwIfNoEntry:false})
    if (stat && (!stat.isFile() || stat.nlink>1)) throw Error('Refusing linked output '+file)
  }
  const baseFile=values.base || pathFor('base.json')
  if (!values.base) await capture(baseFile)
  const base=read(baseFile)
  const authority=baseReader.inventory(baseReader.sourceInventory(),{})
  // The optional GLB can replace two crossed banana cards before or after A observes the kit.
  // Validate the entire ledger for each observed state. An unrelated +4 must never pass.
  const {timestamp,revision:captured,base:parent,...inventory}=base
  const inventoryHash=digest(inventory)
  const variant=read('docs/coverage/report/inventories.json')[inventoryHash]
  const digests={walkEvidence:digest(catalog.walk),viewsEvidence:digest(catalog.views),base:baseReader.inputDigest(),walk:walkReader.fingerprint(),views:viewReader.fingerprint()}
  const expected={...catalog.base,...variant,inventoryError:!variant,features:authority.features,authoredRecords:authority.authoredRecords,
    nodes:catalog.walk.nodes,edges:catalog.walk.edges,destinations:catalog.walk.destinations,
    views:catalog.views.views,digests}
  // A fresh local Base capture may follow a squash merge. The pinned exporter revision does
  // not need to be locally reachable, but arbitrary commits cannot replace it.
  function checkRevision(name,source) {
    if (name==='decision') {
      try { git('merge-base','--is-ancestor',source.reviewedSha,revision); return true }
      catch { return false }
    }
    const pin=catalog[name]
    if (name==='base' && source.revision===revision)
      return source.base===git('rev-parse','origin/main')
    return source.revision===pin.revision && source.base===pin.base &&
      source.captureRevision===pin.captureRevision && source.captureInputDigest===pin.captureInputDigest
  }
  const viewErrors=viewReader.verify(views,path.resolve(path.dirname(sources.views),views.captureDir))
  const report=combine({base,walk,views,areas,revision,decisions:loadDecisions(areas),file:evidence,
    expected,checkRevision,counterpart,viewErrors})
  report.inventory={inventoryHash,...variant}
  report.sources={...sources,base:baseFile}
  if (values.area) {
    const local=r=>r.areas.includes(values.area)
    report.records=report.records.filter(local)
    const selected=new Set(report.records.map(r=>r.id))
    report.walk.edges=report.walk.edges.filter(e=>selected.has(e.id))
    report.problems=report.problems.filter(p=>p.global||local(p))
    report.summaries=report.summaries.filter(s=>s.area===values.area)
  }
  fs.writeFileSync(stem+'.json',JSON.stringify(report)+'\n')
  fs.writeFileSync(stem+'.md',render(report))
  console.log(stem+'.json',stem+'.md',report.valid?'inputs valid':'invalid inputs')
  if (!report.valid) process.exitCode=1
}

main().catch(e=>{console.error(e);process.exitCode=1})
