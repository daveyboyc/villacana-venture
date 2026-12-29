const fs=require('node:fs')
const {gunzipSync}=require('node:zlib')
const {fingerprint}=require('../base-inventory.cjs')
const {paths}=require('./props.cjs')

// Search keys for human comparison. A nearby mesh is not a replacement claim.
const slots=(building,edge)=>[0,1].map(floor=>
  'building:'+building+'/edge/'+edge+'/bay/0/storey/'+floor+'/opening')
const cases=[
  ['H1 H9 H2 H12 H11 H6', ['elena_walkway.json:elena-walkway-floor','elena_north.json:elena-north-gateway'],
    'Recesses, pairs, individual steps, pots, continuous kerbs and planted returns.'],
  ['note13 Miguel-low Miguel-return H18 H4 H5', slots('6265801UF1366N_part5',29),
    '#765 exterior bay disputed. Keep opposing interior pairs, W1 covers 28.24/28.60/29.14, segment 4 side -1 kerb end and planting stations 40.152/40.752/41.352/41.952 separate.'],
  ['note17 hedge-west hedge-east hedge-across H15 H16',slots('6265601UF1366N_part1',70),
    '#769 ground opening disputed. Protect upstairs shutters, patio furniture, hedge and private edge.'],
  ['note18 H16',['middle_pool.json:middle-pool-shower'],'#770 paired shower presence unresolved.'],
  ['H8 NP1 NP6 NP7',['ground_plan_north_pool.json:north-pool-patio-front-paving'],'Patio openings confer no access.'],
  ['X3A X3B X3K P2F',['steps:picasso-path-cervantes-steps','ground_plan_picasso.json:picasso-entry-planter'],'Car park entry and drain handoff.'],
  ['X3C JG-west JG-return',['east','middle','grille','west'].map(id=>'juan_gris_pergolas.json:juan-gris-pergola-'+id),
    'Inherited control only. No equivalence for west patio contents.'],
  ['E2 E2A',['eva_walled_lawn.json:eva-walled-lawn'],'Eva planting and gate.'],
  ['J2 J2E',['lane_walls.json:jorge-patio-wall-117'],'Bench and private thresholds.'],
  ['L3 L3R D2 D2R',['south_pool_passage.json:south-pool-dali-passage'],'Separate Dalí ends. No connection inferred.'],
  ['P2D P2E lawn deck deck-return J2C J2D',['seafront_fence.json:guillermo-beach-gate'],
    'Locked boundary and isolated views. Main and toddler pools unresolved.'],
  ['P2 P2A P2B P2C',['paseo_wall.json:paseo-retaining-wall','paseo_details.json:paseo-white-lamp-1',
    'paseo_details.json:paseo-service-cover'],'Wall, lamps and gate stops.'],
  ['B3 B3B B3D',['barraka_facade.json:barraka-facade'],'Restaurant lettering and boardwalk.']
]

function inventory(hash) {
  const bytes=fs.readFileSync('docs/coverage/base-v2/inventory.json.gz')
  const source=JSON.parse(gunzipSync(bytes))
  const candidates=new Map(source.candidates.map(c=>[c.id,c]))
  const groups={}
  for (const [region,names] of Object.entries(paths)) {
    for (const name of names) {
      const matches=source.afterlight[region].filter(g=>g.name===name)
      if (!matches.length) throw Error('Unknown #748 group '+name)
      groups[name]=matches.map(g=>({visible:g.visible,members:g.members}))
    }
  }
  const links=cases.map(([ids,keys,reason])=>({
    views:ids.split(' '),reason,approval:'unverified',
    candidates:keys.map(key=>{
      const c=candidates.get('base:'+key)
      if (!c) throw Error('Missing #748 candidate '+key)
      const {id,observed,parts,sourceHash,confidence}=c
      return {id,observed,parts,sourceHash,confidence}
    })
  }))
  const digest=fingerprint()
  return {sha256:hash(bytes),revision:source.revision,input:source.inputDigest,current:digest,
    stale:source.inputDigest!==digest,links,groups}
}
module.exports={inventory}
