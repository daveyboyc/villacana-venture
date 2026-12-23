import "./roam.css";
import { asset } from "./asset";
import starts from "./roam-starts.json";
import type { Skeleton, Vec2 } from "./types";
import { Soundscape } from "./roam-sound";
import { centroid } from "./geom";
import type { CameraSurface, RoamHost, RoamPose } from "./roam-camera";

const pilot = new URL("https://daveyboyc.github.io/villacana-venture/pr-377/pilot.html");
const params = new URLSearchParams(location.search);
const cam = params.get("cam");
let start = starts.find(s => s.cam === cam) ?? starts[0];
const select = document.querySelector("select")!;
for (const s of starts) select.add(new Option(s.name, s.cam));
select.value = start.cam;
const frame = document.querySelector("iframe")!;
const inspect = document.querySelector<HTMLAnchorElement>("#inspect")!;
const locator = document.querySelector("figure")!;
const caption = document.querySelector("figcaption")!;
const toggle = document.querySelector<HTMLButtonElement>("#toggle")!;
const ctx = document.querySelector("canvas")!.getContext("2d")!;
const direct = document.querySelector<HTMLAnchorElement>("#direct")!;
const controls = document.querySelector<HTMLElement>("#controls")!;
const stick = document.querySelector<HTMLElement>("#stick")!;
const knob = stick.querySelector("i")!;
const sound = document.querySelector<HTMLButtonElement>("#sound")!;
const copySpot = document.querySelector<HTMLButtonElement>("#copy-spot")!;
const hint = document.querySelector<HTMLElement>("#hint")!;

toggle.onclick = () => {
  locator.hidden = !locator.hidden;
  toggle.setAttribute("aria-pressed", String(!locator.hidden));
  controls.focus();
};

function path(points: Vec2[]) {
  const p = new Path2D();
  for (const [x,z] of points) p.lineTo(x,z);
  return p;
}

// Both scenes author x east, z south in metres. The display rotation of Map & photos
// is deliberately absent here. Trace the current model once, then pan the paths.
function atlas(s: Skeleton) {
  const houses = new Path2D(), pools = new Path2D(), paths = new Path2D();
  for (const b of s.buildings) {
    if (!b.floors || b.passage) continue;
    houses.addPath(path(b.ring));
    for (const hole of b.holes ?? []) houses.addPath(path(hole));
  }
  for (const pool of s.pools) pools.addPath(path(pool.ring));
  for (const road of s.boundaryReference?.roads ?? []) paths.addPath(path(road.points));
  if (s.seafront) paths.addPath(path(s.seafront.paseo.points));
  const sea = path(s.seafront?.sea.ring ?? []);
  return (x: number, z: number, yaw?: number) => {
    ctx.fillStyle = "#d4dfbf";
    ctx.fillRect(0,0,360,360);
    ctx.save();
    ctx.translate(180,180);
    ctx.scale(6,6);
    ctx.translate(-x,-z);
    ctx.fillStyle = "#76bbce";
    ctx.fill(sea);
    ctx.fill(pools);
    ctx.strokeStyle = "#fffdf7";
    ctx.lineWidth = 1.8;
    ctx.stroke(paths);
    ctx.fillStyle = "#c0ac90";
    ctx.fill(houses,"evenodd");
    ctx.strokeStyle = "#8a755c";
    ctx.lineWidth = .15;
    ctx.stroke(houses);
    ctx.restore();
    ctx.fillStyle = "#244438";
    ctx.font = "bold 28px system-ui";
    ctx.fillText("N",14,34);
    ctx.save();
    ctx.translate(180,180);
    ctx.beginPath();
    if (yaw === undefined) ctx.arc(0,0,13,0,Math.PI*2);
    else {
      ctx.rotate(yaw);
      ctx.moveTo(0,-22); ctx.lineTo(16,16); ctx.lineTo(0,10); ctx.lineTo(-16,16); ctx.closePath();
    }
    ctx.fillStyle = "#b63419";
    ctx.fill();
    ctx.strokeStyle = "white";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.restore();
  };
}

const afterlight = document.querySelector<HTMLButtonElement>("#afterlight")!;
const model = document.querySelector<HTMLButtonElement>("#model")!;
const status = document.querySelector<HTMLElement>("#status")!;
const error = document.querySelector<HTMLElement>("#error")!;
const degrees = 180/Math.PI;
let golden = params.get("mode") !== "model";
let surface: CameraSurface | undefined;
let pose: RoamPose | undefined;
let audio: Soundscape | undefined;
let draw: ReturnType<typeof atlas> | undefined;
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

function locate() {
  const {x,z} = pose ?? start;
  const heading = pose ? -(pose.yaw*degrees % 360) : 0;
  const coords = [x.toFixed(6),z.toFixed(6),28,65,heading.toFixed(3)];
  const resume = pose ? "&roam=" + start.cam + "&tilt=" + (pose.pitch*degrees).toFixed(3) : "";
  inspect.href = "./?view=overview&inspect=" + coords.join(",") + resume;
  const label = pose ? "Inspect here" : "Inspect start";
  if (inspect.title !== label) {
    inspect.title = label;
    caption.textContent = pose ? "Live · 60 m" : "Start point";
  }
  if (!locator.hidden) draw?.(x,z,pose?.yaw);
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
  draw = atlas(skeleton);
  audio = new Soundscape([
    ...skeleton.pools.map(p=>({...centroid(p.ring),kind:"pool"})),
    ...skeleton.props.filter(p=>/palm|tree|pollard/.test(p.kind)).map(p=>({x:p.x,z:p.z,kind:"cicada"})),
  ]);
  sound.disabled = false;
  copySpot.disabled = false;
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

// Capture on click. The address bar can still hold the original start pose.
// Construct a fresh URL so QA switches and unrelated parameters stay local.
copySpot.onclick = async () => {
  if (!pose) return;
  const url = new URL(location.pathname,location.origin);
  const {x,z,yaw,pitch} = pose;
  url.searchParams.set("cam",start.cam);
  if (!golden) url.searchParams.set("mode","model");
  url.searchParams.set("pose",[x,z,yaw*degrees%360,pitch*degrees].join(","));
  try {
    await navigator.clipboard.writeText(url.href);
    message("Link to this spot copied",2200);
  } catch {
    window.prompt("Copy the link to this spot",url.href);
  }
  controls.focus({preventScroll:true});
};

select.onchange = choose;
document.querySelector<HTMLButtonElement>("#reset")!.onclick = choose;
model.onclick = () => { golden = false; syncView(); };
afterlight.onclick = () => { golden = true; syncView(); };
inspect.addEventListener("click",locate);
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
