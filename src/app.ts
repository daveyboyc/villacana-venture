import "./app.css";
import starts from "./roam-starts.json";
import "./blueprint";
import { detectDeviceType, initAnalytics, trackEvent } from "./analytics";
import { asset } from "./asset";
import type { AssetsGallery } from "./assets-gallery";

import { bootstrapRelayFromUrl } from "./play-notes-store";
import { markPreview } from "./site-links";

if (new URLSearchParams(location.search).get("view") === "fps") bootstrapRelayFromUrl();
initAnalytics();
markPreview();

type View = "map" | "overview" | "walk" | "fps" | "assets";
const mapPage = document.querySelector<HTMLElement>("#map-page")!;
const scenePage = document.querySelector<HTMLElement>("#scene-page")!;
const assetsPage = document.querySelector<HTMLElement>("#assets-page")!;
const frame = document.querySelector<HTMLIFrameElement>("#resort-scene")!;
let assetsGallery: AssetsGallery | null = null;
let selectedPoint: number[] | null = null;
let currentView: View | null = null;
let frameRotation = 26;
void fetch(asset("/map/skeleton.json")).then(r=>r.json()).then(s=>{frameRotation=s.viewRotation;});

const roamLink = document.querySelector<HTMLAnchorElement>("#view-roam")!;
function updateRoamLink(url: URL, live = false) {
  const area = url.searchParams.get("area");
  let start = starts.find(s => s.area === area);
  const inspect = url.searchParams.get("inspect")?.split(",").map(Number);
  const scene = live && currentView === "overview" ? frame.contentDocument : null;
  const camera = scene?.querySelector<HTMLElement>('#scene[data-camera-view="overview"]')?.dataset;
  const centre = camera && scene?.querySelector<HTMLElement>("#overview-controls")?.dataset.centre;
  const livePoint = centre ? centre.split(",").map(Number) : undefined;
  // The orbit UI reports centimetres. Preserve the initial precise coordinates
  // on a round trip so rounding cannot put a camera beside a wall inside it.
  const unchanged = livePoint && inspect && livePoint.every((v,i)=>v===Number(inspect[i]?.toFixed(2)));
  const point = unchanged ? inspect : livePoint ?? (!area ? inspect : undefined);
  let pose = "";
  if (point && point.length >= 2 && point.every(Number.isFinite)) {
    const [x,z] = point;
    const distance = (s: typeof starts[number]) => Math.hypot(x-s.x,z-s.z);
    const nearest = starts.reduce((a,b) => distance(a) < distance(b) ? a : b);
    // Keep the selected reset point on a round trip. Panning away can select a nearer start.
    const source = starts.find(s => s.cam === url.searchParams.get("roam"));
    const returning = source && inspect && Math.hypot(x-inspect[0],z-inspect[1]) < 2;
    if (returning) start = source;
    else if (distance(nearest) < 30) start = nearest;
    if (url.searchParams.get("view") === "overview" && (returning || distance(nearest) < 30)) {
      const yaw = camera?.yaw ? Number(camera.yaw)*180/Math.PI : -(inspect?.[4] ?? 0);
      const tilt = returning ? Number(url.searchParams.get("tilt")) : 0;
      if (Number.isFinite(yaw) && Number.isFinite(tilt)) {
        pose = "&pose=" + [x,z,(yaw%360).toFixed(3),tilt].join(",");
      }
    }
  }
  roamLink.href = start ? "./afterlight?cam=" + start.cam + pose : "./afterlight";
  roamLink.title = "See " + (start ?? starts[0]).name + " in Afterlight";
}

// Sample the current orbit centre and bearing at activation, including open-in-new-tab.
for (const event of ["pointerdown","contextmenu","click"]) {
  roamLink.addEventListener(event, () => updateRoamLink(new URL(location.href),true));
}

function mapPoint(x:number,z:number) {
  const r = frameRotation * Math.PI / 180;
  return [x*Math.cos(r)-z*Math.sin(r), x*Math.sin(r)+z*Math.cos(r)].join(",");
}

function setView(view: View, history = true): void {
  const url = new URL(location.href); url.searchParams.set("view", view);
  if (view !== "fps") url.searchParams.delete("roamPose");
  if (history) window.history.pushState(null, "", url);
  if (currentView !== null && currentView !== view) {
    trackEvent("view_switched", {
      from_view: currentView,
      to_view: view,
      area: url.searchParams.get("area"),
      photo: url.searchParams.get("photo"),
    });
  }
  updateRoamLink(url);
  currentView = view;
  frame.contentWindow?.postMessage({type:"villacana-controls-reset"},location.origin);
  document.body.dataset.appView = view;
  mapPage.hidden = view !== "map";
  scenePage.hidden = view === "map" || view === "assets";
  assetsPage.hidden = view !== "assets";
  for (const mode of ["map", "overview", "walk", "fps", "assets"] as const) document.querySelector(`#view-${mode}`)!.setAttribute("aria-pressed", String(mode === view));
  if (view === "assets") {
    document.querySelectorAll<HTMLDialogElement>("dialog[open]").forEach(d => d.close());
    void import("./assets-gallery").then(({ AssetsGallery }) => {
      if (currentView !== "assets") return;
      assetsGallery ??= new AssetsGallery(assetsPage);
      assetsGallery.open(new URL(location.href).searchParams);
    });
  } else {
    assetsGallery?.close();
  }
  if (view !== "map" && view !== "assets") {
    const scene = new URL(asset("/slice.html"), location.href);
    scene.searchParams.set("pool", "north,middle,south,main");
    scene.searchParams.set("embedded", "1");
    if(url.searchParams.has("photo"))scene.searchParams.set("photo",url.searchParams.get("photo")!);
    scene.searchParams.set("view", view === "overview" ? "overview" : "walk");
    const phone=navigator.maxTouchPoints>0&&matchMedia("(max-width:900px), (max-height:500px)").matches;
    if(view==="overview"&&phone&&!url.searchParams.has("details"))scene.searchParams.set("details","1");
    // Preserve old bookmarked scene focus/coordinates when opening the canonical app.
    for (const key of ["details", "at", "look", "study", "place", "camera", "area", "scorecard", "wallGuides", "wall", "finish"]) if (url.searchParams.has(key)) scene.searchParams.set(key, url.searchParams.get(key)!);
    if (view === "overview" && url.searchParams.has("inspect") && !url.searchParams.has("area")) {
      scene.searchParams.set("inspect", url.searchParams.get("inspect")!);
    }
    if (view === "fps") {
      for (const key of ["photo", "at", "look", "study", "place", "scorecard", "area"]) scene.searchParams.delete(key);
      scene.searchParams.set("pool", "north,middle,south,main");
      // Game accepts at/look in the map's rotated frame. Roam uses east/south metres.
      const pose = url.searchParams.get("roamPose")?.split(",").map(v=>v.trim()?Number(v):NaN);
      if (pose?.length===3 && pose.every(Number.isFinite)) {
        const [x,z,yaw] = pose;
        if (Math.abs(x)<400 && Math.abs(z)<400 && Math.abs(yaw)<=2*Math.PI) {
          scene.searchParams.set("at", mapPoint(x,z));
          scene.searchParams.set("look", mapPoint(x+Math.sin(yaw),z-Math.cos(yaw)));
        }
      }
      const camera = url.searchParams.get("camera");
      scene.searchParams.set("camera", camera === "first" || camera === "third" ? camera : "first");
      scene.searchParams.set("weapon", "shotgun");
      if (url.searchParams.get("mode") === "notes") scene.searchParams.set("mode", "notes");
      // Draw distance for small pieces (src/detail-distance.ts): ?lod=0 off, ?lod=1.5 further.
      const lod = url.searchParams.get("lod");
      if (lod) scene.searchParams.set("lod", lod);
      scene.searchParams.set("details", "1");
    }
    if (selectedPoint && view === "overview" && !url.searchParams.has("area") && !scene.searchParams.has("inspect")) {
      scene.searchParams.set("focus", mapPoint(selectedPoint[0],selectedPoint[1]));
    }

    // The finish changes in place, so on its own it is no reason to load the model again.
    const model = (href: string) => { if (!href) return ""; const u = new URL(href); u.searchParams.delete("finish"); return u.href; };
    if (model(frame.src) !== model(scene.href)) frame.src = scene.href;
    document.querySelectorAll<HTMLDialogElement>("dialog[open]").forEach(d => d.close());
  }
  window.dispatchEvent(new Event("resize"));
}
for (const view of ["map", "overview", "walk", "fps", "assets"] as const) document.querySelector(`#view-${view}`)!.addEventListener("click", () => setView(view));
// Arrow keys and WASD move the 3D view even while focus is on the page around it.
for (const type of ["keydown", "keyup"] as const) window.addEventListener(type, e => {
  if (scenePage.hidden || e.metaKey || e.ctrlKey || e.altKey || !/^(Arrow(Up|Down|Left|Right)|Key[WASD])$/.test(e.code)) return;
  if ((e.target as HTMLElement).closest?.("input,textarea,select,[contenteditable]") || document.querySelector("dialog[open]")) return;
  const scene = frame.contentWindow as (Window & typeof globalThis) | null, body = frame.contentDocument?.body;
  if (!scene || !body) return;
  body.dispatchEvent(new scene.KeyboardEvent(type, { code: e.code, key: e.key, bubbles: true, cancelable: true }));
  if (e.code.startsWith("Arrow")) e.preventDefault();
});
window.addEventListener('visit-silvia',()=>{
  const url=new URL(location.href);url.searchParams.delete('study');url.searchParams.delete('at');url.searchParams.delete('look');url.searchParams.set('area','silvia-north');url.searchParams.set('place','silvia');url.searchParams.set('details','1');window.history.replaceState(null,'',url);
  trackEvent("area_jumped", { area_id: "silvia-north", area_name: "Silvia tunnel", source: "silvia_shortcut" });
  setView('overview');
});
const requestedView=():View=>{
  const url=new URL(location.href),mode=url.searchParams.get('view');
  return mode==='map'||mode==='walk'||mode==='fps'||mode==='assets'?mode:mode==='overview'||!url.searchParams.has('photo')?'overview':'map';
};
window.addEventListener("popstate", () => setView(requestedView(),false));
window.addEventListener("reference-selected", ((event: CustomEvent<{ id: string; label: string; point: number[] | null; camera: number[] | null }>) => {
  selectedPoint = event.detail.point;
  const el = document.querySelector<HTMLElement>("#app-selected")!;
  el.textContent = event.detail.id.replace(/\.jpg$/, ""); el.title = event.detail.label;
  if(!scenePage.hidden && event.detail.id)setView(document.body.dataset.appView as View,false);
}) as EventListener);
window.addEventListener("patio-wall-inspect", ((event: CustomEvent<{point:number[];id:string}>) => {
  selectedPoint = event.detail.point;
  const url = new URL(location.href);
  url.searchParams.delete("inspect");
  url.searchParams.set("wallGuides", "1");url.searchParams.set("wall",event.detail.id);
  for (const key of ["photo", "area", "at", "look", "study", "place", "camera"]) url.searchParams.delete(key);
  url.searchParams.set("details", "0");
  window.history.replaceState(null, "", url);
  setView("overview");
}) as EventListener);
window.addEventListener("reference-view", ((event: CustomEvent<View>) => {
  if(event.detail==='overview'){const url=new URL(location.href);url.searchParams.delete('inspect');url.searchParams.delete('area');window.history.replaceState(null,'',url);}
  setView(event.detail);
}) as EventListener);
window.addEventListener("message", event => {
  if (event.origin !== location.origin || event.source !== frame.contentWindow) return;
  if(event.data?.type==='villacana-wall-guides'){
    const url=new URL(location.href);url.searchParams.set('wallGuides',event.data.on?'1':'0');
    if(typeof event.data.wall==='string'&&event.data.wall)url.searchParams.set('wall',event.data.wall);else url.searchParams.delete('wall');
    history.replaceState(null,'',url);
  }
  if(event.data?.type==='villacana-finish'){
    const url=new URL(location.href),{finish,details,inspect}=event.data;
    if(finish==='afterlight')url.searchParams.set('finish',finish);else url.searchParams.delete('finish');
    if(typeof details==='boolean'&&typeof inspect==='string'){
      url.searchParams.set('details',details?'1':'0');url.searchParams.set('inspect',inspect);
      for(const key of ['area','photo','at','look','place'])url.searchParams.delete(key);
      window.history.replaceState(null,'',url);
      setView('overview',false);
    }else window.history.replaceState(null,'',url);
  }
  if(event.data?.type==='villacana-inspect-area' && typeof event.data.area==='string'){
    const url = new URL(location.href);
    url.searchParams.set("area",event.data.area);
    url.searchParams.delete("inspect");
    url.searchParams.delete("roam");
    url.searchParams.delete("tilt");
    updateRoamLink(url);
    url.searchParams.set("view","overview");
    window.history.replaceState(null,"",url);
    if (currentView !== null && currentView !== "overview") {
      trackEvent("view_switched", {
        from_view: currentView,
        to_view: "overview",
        area: event.data.area,
        photo: url.searchParams.get("photo"),
      });
    }
    currentView = "overview";
    document.body.dataset.appView='overview';
    document.querySelector('#view-overview')!.setAttribute('aria-pressed','true');document.querySelector('#view-walk')!.setAttribute('aria-pressed','false');document.querySelector('#view-fps')!.setAttribute('aria-pressed','false');
  }
  if(event.data?.type==='villacana-camera'&&['first','third'].includes(event.data.mode)){
    const url=new URL(location.href);url.searchParams.set('camera',event.data.mode);window.history.replaceState(null,'',url);
  }
  if(event.data?.type==='villacana-play-tool'&&['shotgun','notes'].includes(event.data.mode)){
    const url=new URL(location.href);
    if(event.data.mode==='notes')url.searchParams.set('mode','notes');else url.searchParams.delete('mode');
    window.history.replaceState(null,'',url);
  }
  if (event.data?.type === "villacana-map") {
    setView("map");
    if(typeof event.data.photo === "string") window.dispatchEvent(new CustomEvent("reference-open", {detail:event.data.photo}));
  }
});
const initialView = requestedView();
const initialParams = new URLSearchParams(location.search);
trackEvent("session_started", {
  entry: "app",
  initial_view: initialView,
  device_type: detectDeviceType(),
  viewport_width: window.innerWidth,
  viewport_height: window.innerHeight,
  initial_area: initialParams.get("area"),
  initial_photo: initialParams.get("photo"),
});
setView(initialView,false);
