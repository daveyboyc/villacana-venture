// Full scene paths as in #748, with one observation per rendered mesh.
// A batched object is one guard even when it contains many fittings.
const paths={
  elena:[
    'world/W1/W1-paving','world/W1/W1-timberDark','world/W1/W1-timberBench','world/W1/W1-pot',
    'world/W1/W1-steel','world/W1/W1-sign','world/architecture/elena-door-grilles',
    'world/architecture/elena-grille-shutter','world/props/elena-lawn-cover',
    'world/props/street-lanterns/street-lanterns-lamp','world/MP1-patios/MP1-patio-wood',
    'world/MP1-west-fronts/MP1-west-shutters','world/NP1-gateway-patio/NP1-shutters',
    'world/pool-gardens/np-shower-north-w','world/pool-gardens/np-shower-north-e'
  ],
  eva:['E2/cover','E2/gate bar','E2/street-lanterns/street-lanterns-lamp'],
  jorge:['J2/jorge-bench/jorge-bench-seat','J2/jorge-gateway-leaf','J2/jorge-guillermo-planter'],
  coast:['P2/paseo-white-lamp-1','P2/paseo-service-cover','P2/paseo-retaining-wall/paseo-retaining-wall-fence',
    'P2/barraka-facade/barraka-lettering','P2/dali-seaward-lamp',
    'P2/south-pool-fronts/front:6263501UF1366S_part1/front:6263501UF1366S_part1:lamp']
}

async function scan(names) {
  const world=window.__pilot.world.group
  world.updateMatrixWorld(true)
  const meshes=[]
  world.traverse(o=>{
    if (!o.geometry) return
    const parts=[]
    let visible=true
    for (let p=o;p;p=p.parent) {
      if (p.name) parts.unshift(p.name)
      visible &&= p.visible
    }
    const path=parts.join('/')
    if (!names.includes(path)) return
    const materials=[].concat(o.material)
    const g=o.geometry
    meshes.push({path,visible:visible&&materials.every(m=>m.visible&&m.opacity>0),
      vertices:g.attributes.position.count,indices:g.index?.count??0,
      instances:o.isInstancedMesh?o.count:1,range:g.drawRange,
      transform:o.matrixWorld.toArray(), buffers:[g.attributes.position,g.index,o.instanceMatrix].filter(Boolean)})
  })
  const digest=async attr=>{
    const bytes=await crypto.subtle.digest('SHA-256',attr.array)
    return Array.from(new Uint8Array(bytes),n=>n.toString(16).padStart(2,'0')).join('')
  }
  return Promise.all(meshes.map(async ({buffers,...props})=>({...props,hashes:await Promise.all(buffers.map(digest))})))
}

module.exports={paths,scan}
