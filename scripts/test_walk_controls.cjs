const {chromium,webkit}=require('playwright');const assert=require('node:assert/strict');const fs=require('node:fs');
(async()=>{const {createServer}=await import('vite');const styles=fs.readFileSync('slice.html','utf8').match(/<style>([\s\S]*?)<\/style>/)[1];
const fixture=`<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><style>${styles}</style><canvas id="scene"></canvas><button id="walk-pad"><span class="walk-thumb"></span></button><button id="jump">Jump</button><button id="overview">Overview</button><script type="module">
import {bindWalkControls} from '/src/walk-controls.ts';import {Player} from '/src/player.ts';import {Solids,CoastField} from '/src/geom.ts';
const input={moveX:0,moveZ:0,run:false,jump:false,lookDx:0,lookDy:0,zoom:0,interact:false},player=new Player(),world={solids:new Solids([]),coast:new CoastField([[-100,100],[100,100]],[0,0]),pools:[],bounds:{minX:-100,maxX:100,minZ:-100,maxZ:100},groundHeight:()=>.06};let overview=false,panMode=true,pan=0,panX=0,panY=0,lookX=0,lookY=0,zoom=0;
const pad=document.querySelector('#walk-pad');pad.addEventListener('pointerdown',e=>pad.dataset.pointerId=e.pointerId);
const controls=bindWalkControls({canvas:document.querySelector('canvas'),pad,input,isOverview:()=>overview,isPan:()=>panMode,pan:(x,y)=>{pan+=Math.hypot(x,y);panX+=x;panY+=y;},toggleOverview:()=>{overview=!overview}});
window.setPanMode=v=>{panMode=v;};window.resetStats=()=>{pan=panX=panY=lookX=lookY=zoom=0;};
window.report={};function tick(){controls.read();if(!overview)player.update(1/60,input,world,0);lookX+=input.lookDx;lookY+=input.lookDy;zoom+=input.zoom;window.report={at:[player.x,player.z],move:[input.moveX,input.moveZ],overview,pan,panX,panY,lookX,lookY,zoom};input.lookDx=input.lookDy=input.zoom=0;requestAnimationFrame(tick)}tick();</script>`;
const server=await createServer({server:{host:'127.0.0.1',port:0,strictPort:false},logLevel:'error',plugins:[{name:'walk-fixture',configureServer(s){s.middlewares.use('/__walk-controls',(_req,res)=>{res.setHeader('Content-Type','text/html');res.end(fixture)})}}]});await server.listen();const name=process.env.WALK_BROWSER||'chromium',browser=await (name==='webkit'?webkit:chromium).launch(name==='webkit'?{}:{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,args:['--no-sandbox']});try{const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:name!=='webkit'});const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.httpServer.address().port+'/__walk-controls');await page.waitForFunction(()=>window.report?.at);const read=()=>page.evaluate(()=>window.report);const pad=page.locator('#walk-pad');const box=await pad.boundingBox(),x=box.x+box.width/2,y=box.y+box.height/2;const hold=async()=>{await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x,y-38);await page.waitForFunction(()=>window.report.move[1]>.8)};const stopped=()=>page.waitForFunction(()=>window.report.move.every(v=>v===0));
const start=await read();await hold();await page.waitForFunction(z=>window.report.at[1]<z-.3,start.at[1]);await page.mouse.up();await stopped();
for(const [dx,dy,axis,sign] of [[0,38,1,1],[-38,0,0,-1],[38,0,0,1],[30,-30,1,-1]]){
 const before=await read();await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x+dx,y+dy);
 await page.waitForFunction(({before,axis,sign})=>(window.report.at[axis]-before[axis])*sign>.2,{before:before.at,axis,sign});await page.mouse.up();await stopped();
}
await hold();const id=Number(await pad.getAttribute('data-pointer-id'));await pad.dispatchEvent('pointercancel',{pointerId:id});await stopped();await page.mouse.up();
await hold();await page.evaluate(()=>dispatchEvent(new Event('blur')));await stopped();await page.mouse.up();
await hold();await page.evaluate(()=>postMessage({type:'villacana-controls-reset'},location.origin));await stopped();await page.mouse.up();
const beforeKey=await read();await page.locator('canvas').click({position:{x:300,y:250}});await page.keyboard.down('w');await page.waitForFunction(z=>window.report.at[1]<z-.3,beforeKey.at[1]);await page.keyboard.up('w');await stopped();
await page.locator('#overview').click();await page.waitForFunction(()=>window.report.overview);await page.mouse.move(290,300);await page.mouse.down();await page.mouse.move(310,320);await page.mouse.up();await page.waitForFunction(()=>window.report.pan>0);await page.mouse.wheel(0,100);await page.waitForFunction(()=>window.report.zoom>0);
if(name==='chromium'){
 const cdp=await page.context().newCDPSession(page);
 const touch=(type,points)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:points.map(([id,x,y])=>({id,x,y,radiusX:4,radiusY:4,force:1}))});
 // Desktop mouse respects Orbit switch, whereas one-finger touch still pans.
 await page.evaluate(()=>{window.setPanMode(false);window.resetStats();});
 await page.mouse.move(250,350);await page.mouse.down();await page.mouse.move(280,350);await page.mouse.up();
 await page.waitForFunction(()=>window.report.lookX>0);assert.equal((await read()).pan,0);
 await page.evaluate(()=>window.resetStats());
 await touch('touchStart',[[1,200,400]]);await touch('touchMove',[[1,260,350]]);await touch('touchEnd',[]);
 await page.waitForFunction(()=>window.report.pan>0);
 const panned=await read();assert(panned.panX>0&&panned.panY>0);assert.equal(panned.lookX,0);assert.equal(panned.lookY,0);
 // Two-finger vertical drag tilts, clockwise twist turns clockwise, pinch zooms.
 await page.evaluate(()=>window.resetStats());
 await touch('touchStart',[[1,100,400],[2,280,400]]);await touch('touchMove',[[1,100,320],[2,280,320]]);await touch('touchEnd',[]);
 await page.waitForFunction(()=>window.report.lookY<0);
 const tilted=await read();assert.equal(tilted.pan,0);assert(Math.abs(tilted.lookX)<1);
 await page.evaluate(()=>window.resetStats());
 await touch('touchStart',[[1,120,400],[2,270,400]]);await touch('touchMove',[[1,147,343],[2,243,457]]);await touch('touchEnd',[]);
 await page.waitForFunction(()=>window.report.lookX<0);
 assert.equal((await read()).pan,0);
 await page.evaluate(()=>window.resetStats());
 await touch('touchStart',[[1,120,400],[2,270,400]]);await touch('touchMove',[[1,160,400],[2,230,400]]);await touch('touchEnd',[]);
 await page.waitForFunction(()=>window.report.zoom>0);
 assert.equal((await read()).pan,0);
}
assert.deepEqual(errors,[]);const result={engine:name,padMovesActualPlayer:true,allDirectionsAndDiagonal:true,cancelStops:true,blurStops:true,appNavigationStops:true,keyboardWorks:true,overviewPanAndZoom:true,errors};fs.mkdirSync('docs/reviews/mobile-walk-camera',{recursive:true});fs.writeFileSync('docs/reviews/mobile-walk-camera/controls-'+name+'.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));}finally{await browser.close();await server.close()}})().catch(e=>{console.error(e);process.exit(1)});
