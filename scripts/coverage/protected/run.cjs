const fs = require('node:fs')
const path = require('node:path')
const os = require('node:os')
const {parseArgs} = require('node:util')

function runtimeHash({git,hash}) {
  return hash(git('ls-tree','-r','HEAD','--','src','data','public','package-lock.json',
    'vite.config.ts','pilot.html','slice.html','index.html'))
}

function limits(profiles, stats) {
  return Object.fromEntries(profiles.map(p => {
    const legs = p.trips.flatMap(t => t.legs)
    const draws = legs.flatMap(l => l.draws)
    const heap = legs.map(l => l.jsHeapBytes).filter(Number.isFinite)
    return [p.name, {
      coldLoadMs:p.coldLoadMs, ...stats(legs.flatMap(l => l.framesMs)),
      worstTripP95Ms:Math.max(...p.trips.map(t => t.p95Ms)), maxVeilMs:p.longestVeilMs,
      peakHeapBytes:heap.length ? Math.max(...heap) : null,
      calls:Math.max(...draws.map(d => d[0])), triangles:Math.max(...draws.map(d => d[1]))
    }]
  }))
}

async function performanceBaseline(api,browser,url,out) {
  const findings=[], profiles=[]
  for (const touch of [false,true]) {
    const p=await api.profile(browser,url,out,touch,findings,true)
    if (!touch) await api.desktopTurn(browser,url,p,findings)
    profiles.push(p)
    const report={revision:api.git('rev-parse','HEAD'), inputHash:api.fingerprint(), runtimeHash:runtimeHash(api),
      device:[os.platform(),os.arch(),os.cpus()[0].model,os.availableParallelism()].join(' '),
      browser:browser.version(), tier:api.tier, profiles, limits:limits(profiles,api.stats), findings,
      physicalPhone:{status:'unmeasured',target:'iPhone 13 Safari',limits:null}}
    fs.writeFileSync(path.join(out,'performance.json'),JSON.stringify(report,null,2)+'\n')
  }
}
async function main(api) {
  const {values:opts}=parseArgs({options:{
    v2:{type:'boolean'}, url:{type:'string',default:'http://127.0.0.1:4875'},
    out:{type:'string'}, certify:{type:'boolean'}, phase:{type:'string'},
    check:{type:'boolean'}, ids:{type:'string'},rollback:{type:'boolean'}
  }})
  if (opts.check || opts.certify || opts.phase==='assemble') return require('./check.cjs').runCheck(opts)
  opts.out ??= 'layout-checks.local/750'
  const {url,out,phase}=opts
  if (api.git('status','--porcelain','--','src','data','public','scripts/coverage/views.cjs','scripts/coverage/protected'))
    throw Error('Commit inputs before recording')
  fs.mkdirSync(out,{recursive:true})
  const browser=await api.launch()
  try {
    if (phase==='maps') return await require('./maps.cjs').checkMaps(api,browser,url)
    if (phase==='performance') return await performanceBaseline(api,browser,url,out)
    return await require('./capture.cjs').capture(api,browser,opts)
  } finally { await browser.close() }
}
module.exports={main,limits,runtimeHash}
