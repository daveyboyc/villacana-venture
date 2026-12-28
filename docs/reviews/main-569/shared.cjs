// Run against a clean Vite checkout. Change only intercepted response bytes.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
async function verify(){
 const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE})
 try{
 for(const base of [true,false]){
 const page=await browser.newPage({viewport:{width:640,height:360},deviceScaleFactor:0.5})
 page.setDefaultTimeout(300000)
 let delta=0, points
 await page.route('**/map/skeleton.json',async route=>{
   const response=await route.fetch(), json=await response.json()
   points=['main','toddler'].map(id=>{
     const p=json.pools.find(p=>p.id===id).ring[3], original=[...p]
     p[0]+=delta
     return {id,original,edited:p}
   })
   await route.fulfill({response,json})
 })
 for(delta of [0,0.01]){
   const url=base?'/slice.html?view=overview&area=whole-resort&inspect=-17,93,54,63,22&debugScene=1&batch=0&details=0':'/afterlight?cam=P2M&q=performance&t=midday'
   await page.goto(process.argv[2]+url,{waitUntil:'domcontentloaded'})
   await page.waitForFunction(b=>b?!!window.villacanaScene:window.__pilot?.frames>=2,base)
   assert.equal(points.length,2)
   const results=await page.evaluate(({points,base})=>points.map(({id,original,edited})=>{
     const matches=[]
     const root=base?window.villacanaScene:window.__pilot.world.group
     root.traverse(o=>{
       if(!o.isMesh || (base?!(o.geometry.type==='ShapeGeometry'&&o.material.isShaderMaterial&&o.renderOrder===2):o.name!==id+'-water'))return
       const pos=o.geometry.attributes.position
       function has([x,z]){
        for(let i=0;i<pos.count;i++)if(Math.abs(pos.getX(i)-x)<1e-5&&Math.abs(pos.getZ(i)-z)<1e-5)return true
        return false
       }
       if(has(original)||has(edited))matches.push({original:has(original),edited:has(edited)})
     })
     return {id,original,edited,matches}
   }),{points,base})
   console.log(JSON.stringify({page:base?'Base':'Afterlight',delta,results}))
   for(const {matches} of results)assert.deepEqual(matches,[{original:delta===0,edited:true}])
 }
 await page.close()
 }
 }finally{await browser.close()}
}
verify().catch(e=>{console.error(e);process.exitCode=1})
