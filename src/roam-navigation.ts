import type { Skeleton, Vec2 } from "./types";
import type starts from "./roam-starts.json";
type Pose = {x:number;z:number;yaw:number;pitch:number};
const degrees = 180/Math.PI;
const game = document.querySelector<HTMLAnchorElement>("#game")!;
const inspect = document.querySelector<HTMLAnchorElement>("#inspect")!;
const locator = document.querySelector("figure")!;
const caption = document.querySelector("figcaption")!;
const toggle = document.querySelector<HTMLButtonElement>("#toggle")!;
const ctx = document.querySelector("canvas")!.getContext("2d")!;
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

let draw: ReturnType<typeof atlas> | undefined;

export function setupLocator(focus:HTMLElement, current:()=>{start:typeof starts[number];pose?:Pose}) {
  toggle.onclick = () => {
    locator.hidden = !locator.hidden;
    toggle.setAttribute("aria-pressed", String(!locator.hidden));
    focus.focus();
  };

  function locate() {
    const {start,pose} = current();
    const {x,z} = pose ?? start;
    const heading = pose ? -(pose.yaw*degrees % 360) : 0;
    const coords = [x.toFixed(6),z.toFixed(6),28,65,heading.toFixed(3)];
    const resume = pose ? "&roam=" + start.cam + "&tilt=" + (pose.pitch*degrees).toFixed(3) : "";
    const yaw = pose ? pose.yaw % (2*Math.PI) : start.yaw/degrees;
    game.href = "./?view=fps&roamPose=" + [x,z,yaw].join(",");
    inspect.href = "./?view=overview&details=1&inspect=" + coords.join(",") + resume;
    const label = pose ? "Inspect here" : "Inspect start";
    if (inspect.title !== label) {
      inspect.title = label;
      caption.textContent = pose ? "Live · 60 m" : "Start point";
    }
    if (!locator.hidden) draw?.(x,z,pose?.yaw);
  }

  for (const link of [inspect,game]) {
    link.addEventListener("pointerdown",locate);
    link.addEventListener("click",locate);
  }

  return {
    locate,
    load(skeleton:Skeleton) { draw = atlas(skeleton); locate(); },
    hide() { locator.hidden = toggle.hidden = true; }
  };
}
