import "./roam.css";
import { asset } from "./asset";
import starts from "./roam-starts.json";
import type { Skeleton, Vec2 } from "./types";

// The pilot has its own release cycle. Keep both renderers out of each other's bundles.
const pilot = new URL("https://daveyboyc.github.io/villacana-venture/pr-377/pilot.html");
// Vite's development proxy keeps the pilot in the same origin as the model.
if (import.meta.env.DEV || ["localhost","127.0.0.1"].includes(location.hostname)) {
  pilot.href = new URL(pilot.pathname, location.origin).href;
}
const params = new URLSearchParams(location.search);
const cam = params.get("cam");
const start = starts.find(s => s.cam === cam) ?? starts[0];
const select = document.querySelector("select")!;
for (const s of starts) select.add(new Option(s.name, s.cam));
select.value = start.cam;
select.onchange = () => location.assign("./roam.html?cam=" + select.value + (wantModel ? "&mode=model" : ""));
pilot.searchParams.set("cam", start.cam);
const frame = document.querySelector("iframe")!;
const inspect = document.querySelector<HTMLAnchorElement>("#inspect")!;
const locator = document.querySelector("figure")!;
const caption = document.querySelector("figcaption")!;
const toggle = document.querySelector<HTMLButtonElement>("#toggle")!;
const ctx = document.querySelector("canvas")!.getContext("2d")!;
document.querySelector<HTMLAnchorElement>("#direct")!.href = pilot.href;

toggle.onclick = () => {
  locator.hidden = !locator.hidden;
  toggle.setAttribute("aria-pressed", String(!locator.hidden));
  frame.focus();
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

type Pose = { x: number; z: number; yaw: number; pitch: number };
type Pilot = {
  player: Pose & { teleport(x:number, z:number, bearing:number, pitch:number): void };
  camera: { position: {y:number}; rotation: {z:number}; fov:number };
  world: { walkable(x:number,z:number): boolean; groundY(x:number,z:number): number };
  pipeline: { render(...args:unknown[]): void };
};

const afterlight = document.querySelector<HTMLButtonElement>("#afterlight")!;
const model = document.querySelector<HTMLButtonElement>("#model")!;
const status = document.querySelector<HTMLElement>("#status")!;
const error = document.querySelector<HTMLElement>("#error")!;
const degrees = 180/Math.PI;
let wantModel = params.get("mode") === "model";
let api: Pilot | undefined;
let modelFrame: HTMLIFrameElement | undefined;
let draw: ReturnType<typeof atlas> | undefined;
let messageTimer = 0;
let modelTimer = 0;
let restoreRender: (() => void) | undefined;

function message(text:string, duration = 0) {
  clearTimeout(messageTimer);
  status.textContent = text;
  status.hidden = !text;
  if (duration) messageTimer = window.setTimeout(() => status.hidden = true, duration);
}

function readRoamCamera() {
  if (!api) return;
  const { player, camera, world } = api;
  const { x, z, yaw, pitch } = player;
  const eye = camera.position.y - world.groundY(x,z);
  return { x, z, yaw, pitch, roll:camera.rotation.z, eye:Math.max(.9,Math.min(1.9,eye)), fov:camera.fov };
}
Object.assign(window, {readRoamCamera});

function locate() {
  const p = api?.player, {x,z} = p ?? start;
  const heading = p ? -(p.yaw*degrees % 360) : 0;
  const coords = [x.toFixed(2),z.toFixed(2),28,65,heading.toFixed(3)];
  const resume = p ? "&roam=" + encodeURIComponent(select.value) + "&tilt=" + (p.pitch*degrees).toFixed(3) : "";
  inspect.href = "./?view=overview&inspect=" + coords.join(",") + resume;
  const label = p ? "Inspect here" : "Inspect start";
  if (inspect.textContent !== label) {
    inspect.textContent = label;
    caption.textContent = p ? "Live · 60 m" : "Start point";
  }
  if (!locator.hidden) draw?.(x,z,p?.yaw);
}
inspect.addEventListener("click", locate);
locate();
void fetch(asset("/map/skeleton.json")).then(r => r.json()).then(s => {
  draw = atlas(s);
  locate();
}).catch(() => { locator.hidden = toggle.hidden = true; });

// Keep one input surface, one soundscape and one player. Only the canvas underneath
// the pilot HUD changes. The scene setup and all controls stay alive between flips.
function pausePilotPaint(pilot:Pilot) {
  if (restoreRender) return;
  const {pipeline} = pilot;
  const render = pipeline.render;
  pipeline.render = () => {};
  restoreRender = () => { pipeline.render = render; };
}

function restorePilot() {
  restoreRender?.();
  restoreRender = undefined;
  frame.contentDocument?.getElementById("model-overlay")?.remove();
  if (modelFrame) {
    modelFrame.hidden = true;
    // Wait for a fresh frame after moving in Afterlight.
    modelFrame.contentDocument?.querySelector("#scene")?.removeAttribute("data-roam-pose");
  }
}

function selectMode(on:boolean) {
  wantModel = on;
  model.setAttribute("aria-pressed",String(on));
  afterlight.setAttribute("aria-pressed",String(!on));
  const url = new URL(location.href);
  if (on) url.searchParams.set("mode","model");
  else url.searchParams.delete("mode");
  if (url.href !== location.href) history.replaceState(null,"",url);
  // The embedded Inspect renderer already pauses its loop while its host shows the map.
  document.body.dataset.appView = on ? "overview" : "map";
  clearTimeout(modelTimer);
  message("");
  if (!on) { restorePilot(); return; }
  if (!api) { message("Waiting for Afterlight…"); return; }
  pausePilotPaint(api);
  if (!modelFrame) {
    modelFrame = document.createElement("iframe");
    modelFrame.id = "model-scene";
    modelFrame.title = "Villacana 3D model";
    modelFrame.tabIndex = -1;
    modelFrame.src = asset("/slice.html") + "?view=overview&embedded=1&details=1&ao=0&compare=roam";
    frame.before(modelFrame);
    modelFrame.addEventListener("load", () => {
      modelFrame?.contentDocument?.querySelector("#scene")?.addEventListener("webglcontextlost", failModel);
    });
  }
  modelFrame.hidden = false;
  message("Loading the 3D model…");
  modelTimer = window.setTimeout(failModel, 180000);
  checkModel();
}

function checkModel() {
  const doc = frame.contentDocument;
  if (!wantModel || !api || !modelFrame || !doc || doc.getElementById("model-overlay")) return;
  const canvas = modelFrame.contentDocument?.querySelector<HTMLElement>("#scene");
  if (!canvas?.dataset.roamPose || canvas.dataset.ready !== "true") return;
  clearTimeout(modelTimer);
  const style = doc.createElement("style");
  style.id = "model-overlay";
  style.textContent = "html,body{background:transparent!important} #view{opacity:0} #btn-torch,#btn-save,#compare{display:none!important}";
  doc.head.append(style);
  message("");
}

function failModel() {
  selectMode(false);
  modelFrame?.remove();
  modelFrame = undefined;
  message("The 3D model couldn’t load. Afterlight is still available.",6000);
}

function switchTo(on:boolean) {
  frame.contentDocument?.querySelector<HTMLElement>("#panel:not([hidden]) #panel-close")?.click();
  if (on !== wantModel) selectMode(on);
  frame.focus();
}
function shortcut(event:KeyboardEvent) {
  if (event.code !== "KeyV" || event.repeat || event.altKey || event.ctrlKey || event.metaKey ||
      (event.target as HTMLElement)?.closest?.("input,select,textarea,[contenteditable]")) return;
  event.preventDefault();
  switchTo(!wantModel);
}
model.onclick = () => switchTo(true);
afterlight.onclick = () => switchTo(false);
window.addEventListener("keydown",shortcut);

// Restore a point selected in Inspect only if this pilot scene permits standing
// there. This avoids starting in walls, pools and unbuilt parts of the resort.
function resume(pilot: Pilot) {
  const request = params.get("pose");
  params.delete("pose");
  if (!request) return;
  const values = request.split(",").map(v => v.trim() ? Number(v) : NaN);
  const [x,z,heading,pitch] = values;
  if (values.length === 4 && values.every(Number.isFinite) && Math.abs(x)<400 && Math.abs(z)<400 &&
      Math.abs(heading)<=360 && Math.abs(pitch)<=78 && pilot.world.walkable(x,z)) {
    pilot.player.teleport(x,z,heading,pitch);
  } else {
    message("That point is outside the walkable area. Starting at " + start.name + ".",6500);
  }
}

function attachPilot() {
  const doc = frame.contentDocument;
  if (!doc || doc.URL === "about:blank" || doc.readyState !== "complete") return;
  error.hidden = !!doc.querySelector("#view") && !doc.querySelector("#fatal:not([hidden])");
  const win = frame.contentWindow as (Window & {__pilot?: Pilot});
  const current = win.__pilot;
  if (current === api) return;
  restorePilot();
  api = current;
  if (!api) return;
  win.addEventListener("keydown",shortcut);
  win.addEventListener("keydown", event => {
    if (wantModel && ["KeyF","KeyG","KeyP"].includes(event.code)) event.stopImmediatePropagation();
  },true);
  const activeCam = new URL(win.location.href).searchParams.get("cam");
  if (starts.some(s => s.cam === activeCam)) select.value = activeCam!;
  if (wantModel) selectMode(true);
  resume(api);
  frame.focus();
}

if (pilot.origin === location.origin) {
  selectMode(wantModel);
  window.setInterval(() => {
    attachPilot();
    checkModel();
    locate();
  },150);
} else {
  // No cross-origin pose access. Keep the existing standalone and Inspect links.
  document.querySelector<HTMLElement>(".switch")!.hidden = true;
  document.querySelector("kbd")!.hidden = true;
}
frame.src = pilot.href;
