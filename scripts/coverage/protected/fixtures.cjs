// These are controls, not claims on source objects or walkable destinations.
const heroes = require('./heroes.json')
const {notes,revision} = require('./notes.json')
const regions = {
  elena:['H1','elena','cervantes','middle-pool','north-pool','dali','north-lanes','picasso'],
  eva:['E2','eva'], jorge:['J2','seaward-lanes'], coast:['P2','south-pool','paseo','main-pool','barraka-beach']
}
const extra = [
  ['JG-west','north-lanes',[-115.75,-62,245.84,3],3131],
  ['JG-return','north-lanes',[-115.75,-62,65.84,-6],3130],
  ['Bolivia','north-lanes',[-96,-78.8,330,-5],3130],
  ['lawn','main-pool',[-13,119.2,337,-6],2764],
  ['deck','main-pool',[-5,87,281,-12],3077],
  ['deck-return','main-pool',[-21.4,105.6,150,-8],3077],
  ['Miguel-low','cervantes',[-170.60,67.90,94,-7],3094,1.65],
  ['Miguel-return','cervantes',[-165.80,65.05,220,-11],2468,2.22],
  ['hedge-west','middle-pool',[-138.05,84.9,19.7,2],2713],
  ['hedge-east','middle-pool',[-131.9,86.55,-31.9,2],2341],
  ['hedge-across','middle-pool',[-129.61,98.73,-19.04,2],2332]
]
const noteSources = [
  ['elena',2459],['elena',2330],['elena',2342],['elena',2459,721],
  ['elena',2330,722],['middle-pool',2331,723],['cervantes',3094,765],
  ['cervantes',2468,766],['elena',2330,767],['middle-pool',2331,768],
  ['middle-pool',2715,769],['middle-pool',2195,770]
]
function fromNote(n,i) {
  const [area,source,issue]=noteSources[i]
  const [x,y,z]=n.position, [dx,dy,dz]=n.direction
  const degrees=180/Math.PI
  const pose=[x,z,Math.atan2(dx,-dz)*degrees,Math.asin(dy)*degrees]
  return {id:'note'+n.number,area,pose,y,photo:'IMG_'+source,issue,
    original:'https://github.com/daveyboyc/villacana-venture/tree/'+revision+'/feedback/play-notes/'+n.folder,
    size:n.size,fov:n.fov}
}
function fixture(v) {
  const region=Object.keys(regions).find(k=>regions[k].includes(v.area))
  const start=regions[region][0]
  const map='/base?view=map&photo='+v.photo
  const entry=v.hero ? 'cam='+v.id : 'cam='+start+'&pose='+v.pose.join(',')
  return {region,size:[800,450],fov:62,...v,map,afterlight:'/afterlight?'+entry+'&q=performance&autostart=1',
    accessMap:'/coverage.html?layer=access#'+v.area,finishMap:'/coverage.html?layer=finish#'+v.area}
}
const views=[
  ...heroes.map(hero=>({id:hero.id,area:hero.area,hero,pose:[hero.x,hero.z,hero.yaw,hero.pitch],y:hero.y,photo:hero.photo})),
  ...extra.map(([id,area,pose,photo,y])=>({id,area,pose,photo:'IMG_'+photo,y})),
  ...notes.map(fromNote)
].map(fixture)
module.exports={views,regions,lights:['midday','golden'],modes:['layout','details','afterlight']}
