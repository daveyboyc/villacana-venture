const fs = require('node:fs')
const path = require('node:path')
const os = require('node:os')
const {parseArgs} = require('node:util')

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
    const report={revision:api.git('rev-parse','HEAD'), inputHash:api.fingerprint(),
      device:[os.platform(),os.arch(),os.cpus()[0].model,os.availableParallelism()].join(' '),
      browser:browser.version(), tier:api.tier, profiles, limits:limits(profiles,api.stats), findings,
      physicalPhone:{status:'unmeasured',target:'iPhone 13 Safari',limits:null}}
    fs.writeFileSync(path.join(out,'performance.json'),JSON.stringify(report,null,2)+'\n')
  }
}
async function main(api) {
  const {values:opts}=parseArgs({options:{
    v2:{type:'boolean'}, url:{type:'string',default:'http://127.0.0.1:4875'},
    out:{type:'string',default:'layout-checks.local/750'}, phase:{type:'string'},
    check:{type:'boolean'}
  }})
  const {url,out,phase}=opts
  fs.mkdirSync(out,{recursive:true})
  const browser=await api.launch()
  try {
    if (phase==='performance') return await performanceBaseline(api,browser,url,out)
    throw Error('Specify --phase performance')
  } finally { await browser.close() }
}
module.exports={main,limits}
