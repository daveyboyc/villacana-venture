import {createRequire} from "node:module";
const req=createRequire(process.cwd()+"/package.json")
const {Vector3,Raycaster,MeshBasicMaterial}=req("three")
const {createServer}=await import(req.resolve("vite"))
const vite=await createServer({server:{middlewareMode:true,watch:null,hmr:false},optimizeDeps:{noDiscovery:true}})
try{
const {buildX3}=await vite.ssrLoadModule('/src/pilot/areas/X3/index.ts')
const m=new Proxy({}, {get(t,k){return t[k]??=Object.assign(new MeshBasicMaterial(),{name:k})}})
const g=buildX3(m,m.terrain)
g.updateMatrixWorld(true)
const tagged=[],others=[]
g.traverse(o=>{if(o.isMesh) (o.userData.partId?tagged:others).push(o)})
console.log(tagged.length,others.length)
for(const o of tagged.filter(o=>/:wall$|:post-/.test(o.userData.partId))){
 const {width,height}=o.geometry.parameters, hits=[]
 for(const f of [-.48,-.25,0,.25,.48]){
 const p=o.localToWorld(new Vector3(f*width,-height/2,0))
 const ray=new Raycaster(p.clone().add(new Vector3(0,.5,0)),new Vector3(0,-1,0),0,2)
 const hit=ray.intersectObjects(others,false)
 hits.push(hit[0]?+(hit[0].point.y-p.y).toFixed(4):null)
 }
 console.log(o.userData.partId,hits)
}
const bed=others.find(o=>o.name==='loira-coping-bed')
const cap=tagged.find(o=>o.userData.partId==='juan-gris-pergola-west:wall')
const {width,height}=bed.geometry.parameters
let gaps=[]
for(let n=0;n<=50;n++){
 const p=bed.localToWorld(new Vector3((n/50-.5)*width,-height/2,0))
 const ray=new Raycaster(p.clone().add(new Vector3(0,.5,0)),new Vector3(0,-1,0),0,2)
 const hit=ray.intersectObjects(others.filter(o=>o!==bed),false)
 if(!hit.length)throw Error("Missing Loira below bed")
 gaps.push(hit[0].point.y-p.y)
}
console.log("Loira to bed overlap across 51 samples",Math.min(...gaps),Math.max(...gaps))
if(Math.min(...gaps)<=0)throw Error("Unsupported plaster")
}finally{await vite.close()}
