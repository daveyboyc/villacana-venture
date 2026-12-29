const assert=require('node:assert/strict')
const {views}=require('./fixtures.cjs')

async function checkMaps(api,browser,url) {
  const errors=[]
  const areas=new Map(views.map(v=>[v.area,v]))
  const photos=new Set(views.map(v=>v.photo))
  for (const touch of [false,true]) {
    const page=await api.auditPage(browser,touch,errors)
    for (const [area,v] of areas) {
      for (const layer of ['access','finish']) {
        await page.goto(url+v[layer+'Map'])
        await page.waitForFunction(([id,layer])=>
          document.querySelector('#area')?.value===id && document.querySelector('#layer')?.value===layer,
          [area,layer],{timeout:30000})
      }
    }
    const refs=await page.evaluate(async()=> (await (await fetch('/reference-index.json')).json()).references.map(r=>r.id))
    for (const photo of photos) assert(refs.includes(photo+'.jpg'),'missing map reference '+photo)
    console.log(touch?'touch':'desktop',areas.size*2,'layer selections,',photos.size,'indexed photos')
    await page.close()
  }
  assert.deepEqual(errors,[])
}
module.exports={checkMaps}
