// Markdown stays browsable in GitHub without an app or a preview deployment.
const {views,modes,lights}=require('./fixtures.cjs')
const site='https://daveyboyc.github.io/villacana-venture'
const issue='https://github.com/daveyboyc/villacana-venture/issues/'
function gallery(report) {
  const rows=report.rows
  const byName=new Map(rows.map((r,i)=>[[r.id,r.mode,r.light].join('-'),report.statuses[i]]))
  const lines=['# Camera index','',
    '[Review and limitations](README.md) · [Capture records](../../coverage/views-v2/baseline.json)','',
    'Compare each pair at midday and golden hour. Source links open the original file. Map pins locate cameras, not subjects. Live links use the current deployed scene and may fall back from diagnostic coordinates. Saved notes include the original pose and both source images.','']
  for (const [area,list] of Map.groupBy(views,v=>v.area)) {
    const {accessMap,finishMap}=list[0]
    lines.push('## '+area+' · '+list.length+' views','',
      '[Access]('+site+accessMap+') · [Finish]('+site+finishMap+') · [Earlier area audit](../../coverage/areas/'+area+'/README.md)','',
      '| View | Source | Layout | Details | Afterlight |','|---|---|---|---|---|')
    for (const v of list) {
      const pair=mode=>lights.map(light=>{
        const key=[v.id,mode,light].join('-')
        const verdict=byName.get(key)
        if (!verdict) throw Error('No capture '+key)
        return '['+light+(verdict==='captured'?'':' '+verdict)+'](frames/'+key+'.jpg)'
      }).join(' · ')
      const context=v.original?' · [saved]('+v.original+')':''
      const ticket=v.issue?' [#'+v.issue+']('+issue+v.issue+')':''
      const diagnostic=byName.get(v.id+'-afterlight-midday')==='diagnostic'
      lines.push('| '+(diagnostic?v.id:'['+v.id+']('+site+v.afterlight+')')+ticket+
        ' | ['+v.photo+'](../../../public/photos-ref/'+v.photo+'.jpg) · [map]('+site+v.map+')'+context+
        ' | '+modes.map(pair).join(' | ')+' |')
    }
    lines.push('')
  }
  return lines.join('\n')
}
module.exports={gallery}
