import {createRequire} from "node:module";
import {execFileSync} from "node:child_process"
import {createHash} from "node:crypto"
import {deepStrictEqual} from "node:assert/strict"
const req=createRequire(process.cwd()+"/package.json")
const {createServer}=await import(req.resolve("vite"))
const THREE=await import(req.resolve("three"))
const orig=execFileSync("git",["show","77d20fee:src/loira-boundary.ts"],{encoding:"utf8"})
const vite=await createServer({plugins:[{name:"previous",enforce:"pre",resolveId(id){if(id==="/src/prior-loira.ts")return process.cwd()+id},load(id){if(id.endsWith("prior-loira.ts"))return orig}}],server:{middlewareMode:true,watch:null,hmr:false},optimizeDeps:{noDiscovery:true}})
try{
const variants=[]
for(const id of ["prior-loira","loira-boundary"]){
 const {addLoiraBoundary,loiraWallRings}=await vite.ssrLoadModule('/src/'+id+'.ts')
 const {TextureLoader,Texture}=await import(process.cwd()+"/node_modules/three/build/three.module.js")
 TextureLoader.prototype.load=()=>new Texture()
 const g=new THREE.Scene()
 addLoiraBoundary(g)
 g.updateMatrixWorld(true)
 const hash=createHash("sha256");hash.update(JSON.stringify(loiraWallRings()))
 let count=0
 g.traverse(o=>{if(o.isMesh){count++
   hash.update(JSON.stringify([o.name,o.matrixWorld.elements,o.material.color,o.material.roughness,o.receiveShadow,o.castShadow]))
   for(const attr of Object.values(o.geometry.attributes))hash.update(attr.array)
   if(o.geometry.index)hash.update(o.geometry.index.array)
 }})
 const rec={count,digest:hash.digest("hex")}
 console.log(id,rec);variants.push(rec)
}
deepStrictEqual(...variants)
}finally{await vite.close()}
