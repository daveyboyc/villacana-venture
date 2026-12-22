import "./roam.css";
import { asset } from "./asset";
import starts from "./roam-starts.json";
import type { Skeleton, Vec2 } from "./types";

// The pilot has its own release cycle. Keep both renderers out of each other's bundles.
const pilot = new URL("https://daveyboyc.github.io/villacana-venture/pr-377/pilot.html");
const cam = new URLSearchParams(location.search).get("cam");
const start = starts.find(s => s.cam === cam) ?? starts[0];
const select = document.querySelector("select")!;
for (const s of starts) select.add(new Option(s.name, s.cam));
select.value = start.cam;
select.onchange = () => location.assign("./roam.html?cam=" + select.value);
pilot.searchParams.set("cam", start.cam);
const frame = document.querySelector("iframe")!;
const inspect = document.querySelector<HTMLAnchorElement>("#inspect")!;
const locator = document.querySelector("figure")!;
const caption = document.querySelector("figcaption")!;
const toggle = document.querySelector("button")!;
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

type Pose = { x: number; z: number; yaw: number };
let draw: ReturnType<typeof atlas> | undefined;
function locate(player?: Pose) {
  const {x,z} = player ?? start;
  inspect.href = "./?view=overview&inspect=" + [x.toFixed(2),z.toFixed(2),28,65].join(",");
  const label = player ? "Inspect here" : "Inspect start";
  if (inspect.textContent !== label) {
    inspect.textContent = label;
    caption.textContent = player ? "Live · 60 m" : "Start point";
  }
  if (!locator.hidden) draw?.(x,z,player?.yaw);
}
locate();
void fetch(asset("/map/skeleton.json")).then(r => r.json()).then(s => {
  draw = atlas(s);
  locate();
}).catch(() => { locator.hidden = toggle.hidden = true; });

// Only the shared Pages origin can read the pilot. On other hosts keep the
// labelled start pin and the standalone link, without assuming a live position.
if (pilot.origin === location.origin) {
  const error = document.querySelector<HTMLElement>("#error")!;
  window.setInterval(() => {
    const doc = frame.contentDocument;
    if (!doc || doc.URL === "about:blank" || doc.readyState !== "complete") return;
    error.hidden = !!doc.querySelector("#view") && !doc.querySelector("#fatal:not([hidden])");
    const api = (frame.contentWindow as Window & {__pilot?: {player: Pose}}).__pilot;
    const p = api?.player;
    locate(p && [p.x,p.z,p.yaw].every(Number.isFinite) ? p : undefined);
  }, 200);
}
frame.src = pilot.href;
