import { setupLocator } from "./roam-navigation";
import "./roam.css";
import { asset } from "./asset";
import starts from "./roam-starts.json";
import type { Skeleton } from "./types";
import { Soundscape } from "./roam-sound";
import { centroid } from "./geom";
import type { CameraSurface, RoamHost, RoamPose } from "./roam-camera";

const pilot = new URL("./pilot.html", location.href);
const params = new URLSearchParams(location.search);
const cam = params.get("cam");
// People use /afterlight and /base. This page is for developers and tests only, so it needs "compare".
if (!params.has("compare")) location.replace("./afterlight" + (cam ? "?cam=" + encodeURIComponent(cam) : ""));
let start = starts.find(s => s.cam === cam) ?? starts[0];
const select = document.querySelector("select")!;
for (const s of starts) select.add(new Option(s.name, s.cam));
select.value = start.cam;
const frame = document.querySelector("iframe")!;
const direct = document.querySelector<HTMLAnchorElement>("#direct")!;
const controls = document.querySelector<HTMLElement>("#controls")!;
const stick = document.querySelector<HTMLElement>("#stick")!;
const knob = stick.querySelector("i")!;
const sound = document.querySelector<HTMLButtonElement>("#sound")!;
const hint = document.querySelector<HTMLElement>("#hint")!;

const afterlight = document.querySelector<HTMLButtonElement>("#afterlight")!;
const model = document.querySelector<HTMLButtonElement>("#model")!;
const status = document.querySelector<HTMLElement>("#status")!;
const error = document.querySelector<HTMLElement>("#error")!;
const degrees = 180/Math.PI;
let golden = params.get("mode") !== "model";
let surface: CameraSurface | undefined;
let pose: RoamPose | undefined;
let audio: Soundscape | undefined;
const {locate,load} = setupLocator(controls,()=>({start,pose}));
let messageTimer = 0;
let distance = 0;
let last = 0;
let crouched = false;
const keys = new Set<string>();
const stickInput = {x:0,y:0};
let looking: number | undefined, walking: number | undefined;

function message(text:string, duration = 0) {
  clearTimeout(messageTimer);
  status.textContent = text;
  status.hidden = !text;
  if (duration) messageTimer = window.setTimeout(() => status.hidden = true, duration);
}

function syncView() {
  if (pose) pose.golden = golden;
  model.setAttribute("aria-pressed",String(!golden));
  afterlight.setAttribute("aria-pressed",String(golden));
  const url = new URL(location.href);
  if (!golden) url.searchParams.set("mode","model");
  else url.searchParams.delete("mode");
  if (url.searchParams.get("cam") !== start.cam) {
    url.searchParams.set("cam",start.cam);
    url.searchParams.delete("pose");
  }
  pilot.searchParams.set("cam",start.cam);
  direct.href = pilot.href;
  if (url.href !== location.href) history.replaceState(null,"",url);
  locate();
  controls.focus({preventScroll:true});
}

function resetInput() {
  keys.clear();
  looking = walking = undefined;
  stickInput.x = stickInput.y = 0;
  knob.style.transform = "";
  last = 0;
}

function place(request:string|null = null) {
  if (!surface) return;
  let {x,z,yaw,pitch,fov} = start;
  const values = request?.split(",").map(v => v.trim() ? Number(v) : NaN);
  if (values && values.length === 4 && values.every(Number.isFinite) && Math.abs(values[2]) <= 360 &&
      Math.abs(values[3]) <= 78 && surface.walkable(values[0],values[1])) {
    [x,z,yaw,pitch] = values;
  } else if (request) {
    message("That point is blocked. Starting at " + start.name + ".",5000);
  }
  if (!surface.walkable(x,z)) {
    message("This start is blocked. Returning to Calle Elena.",5000);
    start = starts[0];
    select.value = start.cam;
    ({x,z,yaw,pitch,fov} = start);
    if (!surface.walkable(x,z)) { fail(); return; }
  }
  resetInput();
  distance = 0;
  crouched = false;
  pose = {x,z,yaw:yaw/degrees,pitch:pitch/degrees,fov,eye:1.62,golden};
  syncView();
}

function look(dx:number,dy:number) {
  if (!pose) return;
  pose.yaw += dx;
  pose.pitch = Math.max(-1.35, Math.min(1.35,pose.pitch-dy));
  hint.hidden = true;
}

function readRoamCamera() {
  if (!pose || !surface) return;
  const now = performance.now()/1000;
  const dt = last ? Math.min(.1,now-last) : 0;
  last = now;
  const axis = (positive:string,negative:string) => Number(keys.has(positive))-Number(keys.has(negative));
  const turn = axis("ArrowRight","ArrowLeft"), tilt = axis("ArrowDown","ArrowUp");
  if (turn || tilt) look(turn*dt*1.6,tilt*dt);
  const u = axis("KeyD","KeyA")+stickInput.x, v = axis("KeyW","KeyS")+stickInput.y;
  const speed = crouched ? .75 : keys.has("ShiftLeft") || keys.has("ShiftRight") ? 3.8 : 2.1;
  const stride = dt*speed/Math.max(1,Math.hypot(u,v));
  const {x,z,yaw} = pose;
  const floor = surface.groundY(x,z);
  if (u || v) {
    const c = Math.cos(yaw), s = Math.sin(yaw);
    const next = surface.step(x,z,(u*c+v*s)*stride,(u*s-v*c)*stride);
    pose.x = next.x;
    pose.z = next.z;
    distance += Math.hypot(next.x-x,next.z-z);
    hint.hidden = true;
  }
  const y = surface.groundY(pose.x,pose.z);
  pose.eye += floor-y;
  pose.eye += ((crouched ? 1.05 : 1.62)-pose.eye)*Math.min(1,dt*10);
  if (audio?.ctx && audio.ctx.state === "running") {
    const covered = surface.roof(pose.x,pose.z);
    if (distance >= .85) audio.step(covered ? "glaze" : "tile",speed,crouched);
    audio.update(pose.x,y+pose.eye,pose.z,yaw,Number(covered),now);
  }
  if (distance >= .85) distance %= .85;
  return pose;
}

function connectRoam(world:CameraSurface, skeleton:Skeleton) {
  surface = world;
  load(skeleton);
  audio = new Soundscape([
    ...skeleton.pools.map(p=>({...centroid(p.ring),kind:"pool"})),
    ...skeleton.props.filter(p=>/palm|tree|pollard/.test(p.kind)).map(p=>({x:p.x,z:p.z,kind:"cicada"})),
  ]);
  sound.disabled = false;
  message("");
  place(new URL(location.href).searchParams.get("pose"));
  window.setInterval(locate,180);
}
Object.assign(window,{readRoamCamera,connectRoam} satisfies Pick<RoamHost,"readRoamCamera"|"connectRoam">);

function choose() {
  start = starts.find(s=>s.cam===select.value) ?? start;
  const url = new URL(location.href);
  url.searchParams.delete("pose");
  history.replaceState(null,"",url);
  if (surface) place();
  else syncView();
}

select.onchange = () => {
  // Starts where the original Afterlight is more complete open there.
  if (starts.find(s=>s.cam===select.value)?.world === "map") choose();
  else location.assign("./roam.html?cam=" + select.value + "&compare=1" + (golden ? "" : "&mode=model"));
};
document.querySelector<HTMLButtonElement>("#reset")!.onclick = choose;
model.onclick = () => { golden = false; syncView(); };
afterlight.onclick = () => { golden = true; syncView(); };
sound.disabled = true;
sound.onclick = () => {
  if (!audio) return;
  const on = sound.getAttribute("aria-pressed") !== "true";
  audio.setEnabled(on);
  if (on) audio.start();
  sound.setAttribute("aria-pressed",String(on));
  controls.focus();
};

window.addEventListener("keydown", e=>{
  if (e.altKey || e.ctrlKey || e.metaKey || e.target === select) return;
  if (!e.repeat && e.code==="KeyV") { golden = !golden; syncView(); }
  if (!e.repeat && e.code==="KeyR") choose();
  if (!e.repeat && e.code==="KeyC") crouched = !crouched;
  if (e.code.startsWith("Arrow")) e.preventDefault();
  keys.add(e.code);
});
window.addEventListener("keyup",e=>keys.delete(e.code));
window.addEventListener("blur",resetInput);
document.addEventListener("visibilitychange",()=>{
  resetInput();
  if (document.hidden) void audio?.ctx?.suspend();
  else if (sound.getAttribute("aria-pressed")==="true") void audio?.ctx?.resume();
});

let lastX = 0, lastY = 0;
function moveStick(e:PointerEvent) {
  const box = stick.getBoundingClientRect();
  const x = e.clientX-box.left-box.width/2, y = e.clientY-box.top-box.height/2;
  const radius = box.width*.33;
  const d = Math.max(radius,Math.hypot(x,y));
  stickInput.x = x/d; stickInput.y = -y/d;
  knob.style.transform = 'translate('+x/d*radius+'px,'+y/d*radius+'px)';
}
controls.onpointerdown = e=>{
  if (e.button!==0) return;
  controls.focus();
  if (stick.contains(e.target as Node) && walking===undefined) {
    walking = e.pointerId;
    moveStick(e);
  } else if (looking===undefined) {
    looking = e.pointerId;
    lastX = e.clientX; lastY = e.clientY;
  } else return;
  controls.setPointerCapture(e.pointerId);
};
controls.onpointermove = e=>{
  if (e.pointerId === walking) moveStick(e);
  if (e.pointerId === looking) {
    look((e.clientX-lastX)*.004,(e.clientY-lastY)*.004);
    lastX = e.clientX; lastY = e.clientY;
  }
};
controls.addEventListener("lostpointercapture",e=>{
  if (e.pointerId === looking) looking = undefined;
  if (e.pointerId === walking) {
    walking = undefined;
    stickInput.x = stickInput.y = 0;
    knob.style.transform = "";
  }
});

function fail() {
  error.hidden = false;
  message("");
}
frame.addEventListener("load",()=>{
  const win = frame.contentWindow;
  win?.addEventListener("error",fail);
  frame.contentDocument?.querySelector("#scene")?.addEventListener("webglcontextlost",fail);
});
window.setTimeout(()=>{ if (!surface) fail(); },180000);
syncView();
message("Loading Villacana…");
frame.src = asset("/slice.html") + "?view=overview&embedded=1&details=1&ao=0&compare=roam";
