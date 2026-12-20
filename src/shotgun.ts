import * as THREE from 'three';
import './shotgun.css';
import { asset } from './asset';
import { inspectionTargets, type InspectionTarget } from './inspection-targets';
import { createShotgunAudio } from './shotgun-audio';
import { ShotgunCycle, SHOTGUN_CAPACITY } from './shotgun-cycle';
import { createPlayNotes, type PlayNotesContextSnapshot } from './play-notes';
export { SHOTGUN_COOLDOWN } from './shotgun-cycle';

/** Arcade values, deliberately independent of the resort's measured geometry. */
export const PELLETS = [[0,0],[-.035,0],[.035,0],[0,-.035],[0,.035],[-.025,.025],[.025,.025],[.02,-.025]];

/** One ray stops at the nearest target or opaque surface, including batched originals. */
export function tracePellet(ray:THREE.Raycaster, targets:THREE.Object3D[], blockers:THREE.Object3D[]) {
  return ray.intersectObjects([...targets,...blockers],false)[0];
}

export type PlayToolMode = 'shotgun' | 'notes';

type Options={scene:THREE.Scene;camera:THREE.PerspectiveCamera;canvas:HTMLCanvasElement;
  centre:{x:number;z:number};groundY:(x:number,z:number)=>number;ignoreObject:THREE.Object3D;
  available:()=>boolean;resetInput:()=>void;resetPlayer:()=>void;
  cameraMode?:()=>'first'|'third';setCameraMode?:(mode:'first'|'third')=>void;
};

export function createShotgun({scene,camera,canvas,centre,groundY,ignoreObject,available,resetInput,resetPlayer,cameraMode,setCameraMode}:Options){
  const initialTool=new URLSearchParams(location.search).get('mode');
  const onToolChange=(mode:PlayToolMode)=>{
    const url=new URL(location.href);
    if(mode==='notes')url.searchParams.set('mode','notes');else url.searchParams.delete('mode');
    history.replaceState(null,'',url);
    if(parent!==window)parent.postMessage({type:'villacana-play-tool',mode},location.origin);
  };
  const abort=new AbortController(),signal=abort.signal;
  const hud=document.createElement('section');hud.id='shotgun-hud';hud.dataset.shots='0';hud.dataset.hits='0';
  hud.innerHTML=`
    <div class="sg-top"><span>VILLACANA <small>WHOLE RESORT</small></span><div><button id="sg-mode" aria-pressed="false" aria-label="Switch between shotgun and screenshot notes mode">Notes</button><button id="sg-camera" aria-pressed="false" aria-label="Switch camera view">3rd person</button><button id="sg-mute" aria-pressed="false" aria-label="Mute shotgun sound">Sound on</button><button id="sg-pause">Pause</button></div></div>
    <div id="sg-crosshair" aria-hidden="true">＋</div><div id="sg-hit" aria-hidden="true">×</div>
    <div id="sg-weapon" aria-hidden="true"><div class="sg-viewmodel">
      <svg id="sg-flash" viewBox="0 0 120 130" shape-rendering="crispEdges"><path fill="#a52c10" d="M54 0h12v24h12V12h12v30h18v12h12v18h-18v12h12v12H84v18H72v16H48v-16H36V96H6V84h12V72H0V54h18V42h18V12h12v18h6Z"/><path fill="#ff9d22" d="M54 12h12v30h12V30h6v24h24v12H90v18h12v6H78v18H66v12H54v-12H42V90H18v-6h12V66H12V54h24V36h6v12h12Z"/><path fill="#fff4bd" d="M54 42h12v18h12v12h12v6H78v12H66v12H54V90H42V78H30v-6h12V60h12Z"/></svg>
      <img class="sg-sprite" src="${asset('/art/shotgun-doom.png')}" alt="" draggable="false" width="1086" height="1448" />
      <span id="sg-shell" aria-hidden="true"></span>
    </div></div>
    <div class="sg-bottom"><span>SHOTGUN <b id="sg-ammo">8/8</b><small>SHELLS</small></span><span id="sg-status" role="status">Ready</span><span><b id="sg-score">0 / 3</b><small>TARGETS</small></span></div>
    <button id="sg-reload" aria-label="Reload shotgun" disabled>RELOAD</button>
    <button id="sg-fire" aria-label="Fire shotgun" disabled>FIRE</button>
    <div id="sg-menu"><div class="sg-card"><span class="sg-kicker">VILLACANA / WHOLE RESORT</span><h1>Explore &amp; Play</h1><p id="sg-instructions">Left thumb to move. Drag the scene to aim.<br>Tap FIRE, or switch to <strong>Notes mode</strong> to screenshot, highlight &amp; save feedback straight to GitHub.<br><small>Keyboard: WASD · drag to aim · F fire · R reload · N Notes mode · C capture note · V 1st/3rd person · Esc pause</small></p><p id="sg-message">Loading resort…</p><button id="sg-start" disabled>Loading…</button><button id="sg-menu-notes">Switch to Notes mode (no gun)</button><button id="sg-menu-camera">Switch to 3rd person (no gun)</button><button id="sg-reset">Restart targets & position</button><a href="./?view=overview" target="_top">Back to Inspect</a></div></div>`;
  document.body.append(hud);document.body.classList.add('shotgun-mode');
  const el=<T extends HTMLElement=HTMLElement>(id:string)=>hud.querySelector<T>('#'+id)!;
  const menu=el('sg-menu'),start=el<HTMLButtonElement>('sg-start'),fire=el<HTMLButtonElement>('sg-fire'),status=el('sg-status'),weapon=el('sg-weapon'),hitMarker=el('sg-hit');
  const crosshair=el('sg-crosshair'),bottomBar=hud.querySelector<HTMLElement>('.sg-bottom')!;
  const cameraBtn=el<HTMLButtonElement>('sg-camera'),menuCameraBtn=el<HTMLButtonElement>('sg-menu-camera');
  const modeBtn=el<HTMLButtonElement>('sg-mode'),menuNotesBtn=el<HTMLButtonElement>('sg-menu-notes');
  let paused=true,disposed=false,shots=0,hits=0,muted=false,hitTime=0,impactTime=0;
  let playTool:PlayToolMode=initialTool==='notes'?'notes':'shotgun';
  let blockers:THREE.Object3D[]|null=null;
  const cycle=new ShotgunCycle();
  let lastTick=performance.now(),emptyUntil=0;
  const reload=el<HTMLButtonElement>('sg-reload');
  const getCamera=():'first'|'third'=>cameraMode?cameraMode():'first';
  const isThirdPerson=()=>getCamera()==='third';
  const isNotesMode=()=>playTool==='notes';
  const audio=createShotgunAudio(state=>{
    hud.dataset.audio=state;
    if(state==='error')el('sg-mute').textContent='Sound unavailable';
  });
  const group=new THREE.Group();group.name='fps-practice-targets';group.userData.dynamic=true;group.userData.noDrape=true;scene.add(group);
  const targetTexture=document.createElement('canvas');targetTexture.width=targetTexture.height=128;
  const ctx=targetTexture.getContext('2d')!;
  for(const [r,color] of [[63,'#351a17'],[57,'#ffcd69'],[47,'#a52d22'],[32,'#ffcd69'],[19,'#a52d22'],[7,'#fff0bd']] as const){ctx.fillStyle=color;ctx.beginPath();ctx.arc(64,64,r,0,Math.PI*2);ctx.fill();}
  const texture=new THREE.CanvasTexture(targetTexture);texture.colorSpace=THREE.SRGBColorSpace;
  const material=new THREE.MeshBasicMaterial({map:texture,side:THREE.DoubleSide});
  const geometry=new THREE.CircleGeometry(.7,24);
  const targets=[[-2.2,-1.4],[0,1.1],[2.2,-1.4]].map(([dx,dz],i)=>{
    const t=new THREE.Mesh(geometry,material);t.name=`fps-target-${i+1}`;t.userData.fpsTarget=true;
    t.position.set(centre.x+dx,groundY(centre.x,centre.z)+1.65,centre.z+dz);group.add(t);return t;
  });
  const impactGeometry=new THREE.BufferGeometry();const impactPositions=new Float32Array(PELLETS.length*3);impactGeometry.setAttribute('position',new THREE.BufferAttribute(impactPositions,3));impactGeometry.setDrawRange(0,0);
  const impactMaterial=new THREE.PointsMaterial({color:'#ffe9a0',size:.12,transparent:true,depthWrite:false});
  const impacts=new THREE.Points(impactGeometry,impactMaterial);impacts.userData.dynamic=true;impacts.frustumCulled=false;group.add(impacts);
  const ray=new THREE.Raycaster();ray.far=60;

  let areas:InspectionTarget[]=[];
  void fetch(asset('/map/skeleton.json'),{signal}).then(r=>r.json()).then(data=>{
    areas=inspectionTargets(data);
  }).catch(()=>{ /* Keep whole-resort coordinates when the map is unavailable. */ });
  const nearestAreaAt=(x:number,z:number)=>{
    let best:{id:string;name:string;distanceM:number}={id:'whole-resort',name:'Whole resort',distanceM:0};
    let bestDist=Infinity;
    for(const t of areas){
      if(t.id==='whole-resort'||!t.points.length)continue;
      let d=Infinity;
      for(const [px,pz] of t.points){const h=Math.hypot(px-x,pz-z);if(h<d)d=h;}
      if(d<bestDist){bestDist=d;best={id:t.id,name:t.name,distanceM:Number(d.toFixed(1))};}
    }
    return best;
  };
  // The avatar mesh is lowered by 10 cm in Player.update. The first-person
  // camera is 1.6 m above ground and can move while the avatar is hidden.
  const playerPoint=()=>getCamera()==='first'
    ? camera.position.clone().sub(new THREE.Vector3(0,1.6,0))
    : ignoreObject.position.clone().add(new THREE.Vector3(0,.1,0));
  const currentArea=()=>{
    const {x,z}=playerPoint();
    return {...nearestAreaAt(x,z),x,z};
  };
  const captureSnapshot=():PlayNotesContextSnapshot=>{
    const dir=camera.getWorldDirection(new THREE.Vector3());
    const player=playerPoint();
    const look=getCamera()==='first'?camera.position.clone().add(dir):player.clone().add(new THREE.Vector3(0,1.3,0));
    return {
      cleanDataUrl:canvas.toDataURL('image/png'),
      imageWidth:canvas.width,imageHeight:canvas.height,
      cameraPosition:camera.position.toArray(),
      cameraQuaternion:camera.quaternion.toArray(),
      cameraLookAt:look.toArray(),cameraDirection:dir.toArray(),
      cameraFov:camera.fov,cameraAspect:camera.aspect,
      yawDeg:(Math.atan2(-dir.x,-dir.z)*180/Math.PI+360)%360,
      pitchDeg:Math.asin(-dir.y)*180/Math.PI,view:getCamera(),
      playerPosition:player.toArray(),
      area:nearestAreaAt(player.x,player.z),
    };
  };
  const playNotes=createPlayNotes({
    scene,camera,canvas,hud,ignoreObject,ignoreGroup:group,
    captureSnapshot,currentArea,
    resetInput,
    onBusyChange:()=>sync(),
  });
  playNotes.setEnabled(isNotesMode());

  const active=()=>!disposed&&!paused&&!playNotes.isBusy()&&available()&&!document.hidden;
  const sync=()=>{
    const third=isThirdPerson();
    const notesOn=isNotesMode();
    const gunHidden=third||notesOn;
    hud.dataset.shots=String(shots);hud.dataset.hits=String(hits);hud.dataset.state=paused?'paused':'playing';
    hud.dataset.ammo=String(cycle.ammo);hud.dataset.action=cycle.phase;
    hud.dataset.camera=third?'third':'first';
    hud.dataset.playTool=playTool;
    document.body.dataset.playCamera=third?'third':'first';
    document.body.dataset.playTool=playTool;
    el('sg-score').textContent=`${hits} / 3`;el('sg-ammo').textContent=`${cycle.ammo}/${SHOTGUN_CAPACITY}`;
    weapon.dataset.action=cycle.phase;
    weapon.classList.toggle('sg-reloading',!gunHidden&&cycle.reloading);weapon.classList.toggle('sg-loading',!gunHidden&&cycle.phase==='loading');
    modeBtn.textContent=notesOn?'Shotgun':'Notes';modeBtn.setAttribute('aria-pressed',String(notesOn));
    menuNotesBtn.textContent=notesOn?'Switch to Shotgun mode':'Switch to Notes mode (no gun)';
    cameraBtn.hidden=!setCameraMode;menuCameraBtn.hidden=!setCameraMode;
    cameraBtn.textContent=third?'1st person':'3rd person';cameraBtn.setAttribute('aria-pressed',String(third));
    menuCameraBtn.textContent=third?'Switch to 1st person':'Switch to 3rd person (no gun)';
    weapon.hidden=gunHidden;
    crosshair.hidden=gunHidden;
    hitMarker.hidden=gunHidden||hitTime===0;
    fire.hidden=gunHidden;
    reload.hidden=gunHidden;
    bottomBar.hidden=gunHidden;
    group.visible=!gunHidden;
    reload.disabled=gunHidden||!active()||!cycle.canReload;reload.textContent=cycle.reloading?'LOADING':'RELOAD';
    reload.classList.toggle('sg-empty',cycle.ammo===0&&!cycle.reloading);
    if(gunHidden)fire.disabled=true;
  };
  const setPlayTool=(next:PlayToolMode)=>{
    if(playTool===next)return;
    playTool=next;
    if(next==='notes'){
      cycle.cancelReload();audio.stop();weapon.classList.remove('sg-firing');
      hitTime=0;impactTime=0;impactGeometry.setDrawRange(0,0);
    }
    playNotes.setEnabled(next==='notes');
    onToolChange(next);
    sync();
  };
  const togglePlayTool=()=>setPlayTool(isNotesMode()?'shotgun':'notes');
  const toggleCamera=()=>{
    if(!setCameraMode)return;
    const next=isThirdPerson()?'first':'third';
    setCameraMode(next);
    if(next==='third'){
      cycle.cancelReload();audio.stop();weapon.classList.remove('sg-firing');
      hitTime=0;impactTime=0;impactGeometry.setDrawRange(0,0);
    }
    sync();
  };
  const pause=(stopAudio=true)=>{paused=true;cycle.cancelReload();if(stopAudio)audio.stop();resetInput();menu.hidden=false;fire.disabled=true;start.textContent=shots?'Resume':isNotesMode()?'Start Notes mode':'Start playing';sync();};
  function requestShot(){
    if(isThirdPerson()||isNotesMode()||!active())return;
    audio.unlock();
    const result=cycle.fire();
    if(result==='empty'){if(performance.now()>emptyUntil){audio.play('empty');emptyUntil=performance.now()+300;}status.textContent='EMPTY · RELOAD';return;}
    if(result!=='fire')return;
    lastTick=performance.now();audio.stop();audio.play('fire');shoot();sync();
  }
  function requestReload(){
    if(isThirdPerson()||isNotesMode()||!active()||!cycle.reload())return;
    lastTick=performance.now();
    audio.unlock();audio.stop();audio.play('reload-open');
    weapon.classList.remove('sg-firing');status.textContent='Opening…';sync();
  }
  function collectBlockers(){
    const list:THREE.Object3D[]=[];
    scene.traverse(o=>{
      if(!(o instanceof THREE.Mesh)||o.userData.batch||o.userData.fpsTarget)return;
      for(let p:THREE.Object3D|null=o;p;p=p.parent)if(p===ignoreObject||p===group)return;
      const mats=Array.isArray(o.material)?o.material:[o.material];
      if(mats.some(m=>!m.transparent&&m.opacity>=1&&m.alphaTest===0&&!(m instanceof THREE.ShaderMaterial)))list.push(o);
    });return list;
  }
  function shoot(){
    shots++;let count=0,hit=false;
    blockers??=collectBlockers();scene.updateMatrixWorld(true);
    // Spread is in camera space, so portrait and landscape have the same cone.
    for(const [dx,dy] of PELLETS){
      ray.set(camera.position,new THREE.Vector3(dx,dy,-1).normalize().applyQuaternion(camera.quaternion));
      const contact=tracePellet(ray,targets.filter(t=>t.visible),blockers);
      if(!contact)continue;
      if(contact.object.userData.fpsTarget){contact.object.visible=false;hits++;hit=true;}
      impactPositions.set(contact.point.toArray(),count++*3);
    }
    impactGeometry.attributes.position.needsUpdate=true;impactGeometry.setDrawRange(0,count);impactTime=.2;
    weapon.classList.remove('sg-firing');void weapon.offsetWidth;weapon.classList.add('sg-firing');
    if(hit)hitTime=.22;
    status.textContent=hits===3?'All targets hit!':hit?'HIT!':'PUMP…';sync();
    if(hits===3){pause(false);el('sg-message').textContent=`All 3 targets hit in ${shots} shots. Restart for another round.`;start.textContent='Keep exploring';}
  }
  start.addEventListener('click',()=>{if(!available())return;paused=false;lastTick=performance.now();audio.unlock();resetInput();menu.hidden=true;fire.disabled=isThirdPerson()||isNotesMode();sync();},{signal});
  fire.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();requestShot();},{signal});
  // Keyboard/assistive activation has no preceding pointer event.
  fire.addEventListener('click',e=>{if(e.detail===0)requestShot();},{signal});
  reload.addEventListener('click',requestReload,{signal});
  modeBtn.addEventListener('click',togglePlayTool,{signal});
  menuNotesBtn.addEventListener('click',()=>{togglePlayTool();if(available()&&isNotesMode()){paused=false;lastTick=performance.now();resetInput();menu.hidden=true;sync();}},{signal});
  cameraBtn.addEventListener('click',toggleCamera,{signal});
  menuCameraBtn.addEventListener('click',toggleCamera,{signal});
  el('sg-pause').addEventListener('click',()=>pause(),{signal});
  el('sg-reset').addEventListener('click',()=>{
    pause();resetPlayer();shots=hits=0;cycle.reset();hitTime=impactTime=0;emptyUntil=0;lastTick=performance.now();targets.forEach(t=>t.visible=true);impactGeometry.setDrawRange(0,0);weapon.classList.remove('sg-firing');status.textContent='Ready';el('sg-message').textContent='Eight shells. Unlimited reserve. Tap RELOAD to refill.';start.textContent='Start playing';sync();
  },{signal});
  el('sg-mute').addEventListener('click',()=>{muted=!muted;audio.mute(muted);el('sg-mute').setAttribute('aria-pressed',String(muted));el('sg-mute').textContent=muted?'Sound off':'Sound on';},{signal});
  window.addEventListener('keydown',e=>{
    if(e.target instanceof Element&&e.target.closest('input,textarea,select'))return;
    if(playNotes.isBusy())return;
    if(e.code==='Escape')pause();
    if(e.code==='KeyN'&&!e.repeat&&!e.metaKey&&!e.ctrlKey&&!e.altKey){e.preventDefault();togglePlayTool();}
    if(e.code==='KeyV'&&!e.repeat){e.preventDefault();toggleCamera();}
    if(e.code==='KeyR'&&!e.repeat){e.preventDefault();requestReload();}
    if(e.code==='KeyF'&&!e.repeat){e.preventDefault();requestShot();}
  },{signal});
  let mouseDown:{x:number;y:number}|null=null;
  canvas.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0)mouseDown={x:e.clientX,y:e.clientY};},{signal});
  canvas.addEventListener('pointerup',e=>{if(e.pointerType==='mouse'&&mouseDown&&Math.hypot(e.clientX-mouseDown.x,e.clientY-mouseDown.y)<5)requestShot();mouseDown=null;},{signal});
  canvas.addEventListener('pointercancel',()=>{mouseDown=null;},{signal});
  window.addEventListener('blur',()=>{if(!playNotes.isBusy())pause();},{signal});
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&!playNotes.isBusy())pause();},{signal});
  window.addEventListener('message',e=>{if(e.origin===location.origin&&e.source===parent&&e.data?.type==='villacana-controls-reset')pause();},{signal});
  const dispose=()=>{if(disposed)return;disposed=true;abort.abort();playNotes.dispose();group.removeFromParent();geometry.dispose();material.dispose();texture.dispose();impactGeometry.dispose();impactMaterial.dispose();audio.dispose();hud.remove();document.body.classList.remove('shotgun-mode');delete document.body.dataset.playCamera;delete document.body.dataset.playTool;};
  window.addEventListener('pagehide',e=>{if(e.persisted)pause();else dispose();},{signal});
  sync();
  return {playing:active,dispose,update(dt:number,moving:boolean){
    if(disposed)return;
    const now=performance.now(),elapsed=Math.max(0,(now-lastTick)/1000);lastTick=now;
    const ready=available(),third=isThirdPerson(),notesOn=isNotesMode();start.disabled=!ready;fire.disabled=third||notesOn||!active();
    if(!ready&&!paused&&!playNotes.isBusy())pause();
    if(ready&&start.textContent==='Loading…'){start.textContent=notesOn?'Start Notes mode':'Start playing';el('sg-message').textContent=notesOn?'Walk up to an issue, tap SNAP (or press C), highlight it, and press Enter to autosave to GitHub.':'Eight shells. Unlimited reserve. Tap RELOAD to refill.';}
    for(const t of targets)t.quaternion.copy(camera.quaternion);
    if(notesOn){
      hitTime=0;impactTime=0;impactGeometry.setDrawRange(0,0);
      weapon.style.setProperty('--sway','0px');
      playNotes.updateHudReadout();
      sync();
      return;
    }
    if(third){
      hitTime=0;impactTime=0;impactGeometry.setDrawRange(0,0);
      weapon.style.setProperty('--sway','0px');
      sync();
      return;
    }
    if(active()){
      for(const cue of cycle.advance(elapsed))audio.play(cue);
      if(active())status.textContent=cycle.reloading?`Loading ${cycle.ammo}/${SHOTGUN_CAPACITY}`:cycle.phase==='pump'?'PUMP…':cycle.ammo===0?'EMPTY · RELOAD':hits===3?'All targets hit!':'Ready';
    }
    sync();
    hitTime=Math.max(0,hitTime-dt);hitMarker.hidden=hitTime===0;
    impactTime=Math.max(0,impactTime-dt);impactMaterial.opacity=impactTime/.2;
    if(impactTime===0)impactGeometry.setDrawRange(0,0);
    weapon.style.setProperty('--sway',active()&&moving?`${Math.sin(performance.now()*.009)*3}px`:'0px');
  }};
}
