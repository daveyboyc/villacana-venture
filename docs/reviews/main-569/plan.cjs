const {chromium}=require('playwright'),fs=require('node:fs')
async function plan(){
 const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE})
 try {
 const page=await browser.newPage()
 await page.goto(process.argv[2]+'/map/ground.json')
 const url=await page.evaluate(async()=>{
   const {mainDeck}=await import('/src/pilot/coverage/mainDeck.ts')
   const map=await(await fetch('/map/skeleton.json')).json()
   const canvas=document.createElement('canvas'),c=canvas.getContext('2d')
   const photo=new Image();photo.src=map.cover.image;await photo.decode()
   canvas.width=photo.width;canvas.height=photo.height;c.drawImage(photo,0,0)
   const rings=['main','toddler'].map(id=>map.pools.find(p=>p.id===id).ring)
   const deck=mainDeck(map.cover,c.getImageData(0,0,photo.width,photo.height),rings,map.buildings.filter(b=>b.floors&&b.ring.length).map(b=>b.ring))
   canvas.width=960;canvas.height=920
   c.fillStyle='#f5f6f3';c.fillRect(0,0,960,920)
   const x=v=>48+(v+38)*20,y=v=>100+(v-71)*20
   function shape(rings,fill,stroke){
     c.beginPath()
     for(const line of rings){line.forEach(([u,v],i)=>i?c.lineTo(x(u),y(v)):c.moveTo(x(u),y(v)));c.closePath()}
     c.fillStyle=fill;c.fill('evenodd');c.strokeStyle=stroke;c.stroke()
   }
   for(const poly of deck.polygons)shape(poly,'#ead6af','#a87528')
   for(const r of rings)shape([r],'#8dd5de','#00647b')
   function label(txt,X,Y,size=17){c.font=size+'px sans-serif';c.fillStyle='#142d40';c.fillText(txt,X,Y)}
   label('Main Pool  /  Base outlines and estimated deck',40,43,27)
   label('East +X, south +Z   ·   grid in metres   ·   diagnostic camera P2M   ·   no approach certified',40,74)
   for(let i=-35;i<=5;i+=5){
     c.fillStyle='#17394226';c.fillRect(x(i),100,1,765);label(i,x(i)-9,889)
     if(i<=0){c.fillRect(48,y(i+110),860,1);label(i+110,10,y(i+110)+5)}
   }
   label('Main',x(-20),y(91),22);label('Toddler',x(-11.6),y(83))
   for(const p of map.props.filter(p=>p.id.startsWith('main-pool-')&&['pool_ladder','life_ring'].includes(p.kind))){
    c.fillStyle=p.kind==='life_ring'?'#b83f29':'#172841';c.beginPath();c.arc(x(p.x),y(p.z),6,0,2*Math.PI);c.fill()
    label(p.kind==='life_ring'?'Ring':'Ladder',x(p.x)+9,y(p.z)-5,15)
   }
   c.fillStyle='#952476';c.fillRect(x(-4.85)-5,y(87.3)-5,10,10);label('P2M',x(-4.85)+10,y(87.3)+5)
   label('Fitting markers show Base source points before projection to the pool wall.',48,914,15)
   return canvas.toDataURL()
 })
 fs.writeFileSync(__dirname+'/plan.png',Buffer.from(url.split(',')[1],'base64'))
 }finally{await browser.close()}
}
plan()
