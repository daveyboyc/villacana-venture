import * as THREE from "three";
import type { Afterlight } from "./finish-afterlight";
import { Coat, clayPatch } from "./finish-materials";

/**
 * Clay, Details, Afterlight: three looks at the one measured model, chosen in Inspect or with ?finish=.
 * Clay is Layout in one plain colour, for judging shape and level before any detail goes on. Details is
 * the model as built. Afterlight is the same scene in the pilot's golden-hour light. Presentation only:
 * no geometry, height, collision or data is read or changed here. See docs/FINISHES.md.
 */
export type Finish = "clay" | "afterlight" | null;
const read = (value: string | null): Finish => (value === "clay" || value === "afterlight" ? value : null);

export function finishSwitch(scene: THREE.Scene): void {
  const query = new URLSearchParams(location.search), canvas = document.querySelector<HTMLCanvasElement>("#scene");
  // Play, Roam's comparison and the exports keep their own look.
  if (!canvas || query.get("weapon") === "shotgun" || query.has("compare") || query.has("export")) return;
  const detailed = document.body.dataset.details === "1", phone = matchMedia("(max-width:900px), (max-height:500px)").matches;
  let wanted = read(query.get("finish")), shown: Finish = null, failed = false;
  let renderer: THREE.WebGLRenderer | undefined, view: THREE.PerspectiveCamera | undefined;
  let golden: Afterlight | undefined, loading = false, frame = 0;
  const clay = new Coat("clay", clayPatch), routes = new Set<THREE.Material>();

  const bar = document.createElement("div");
  bar.id = "finish-switch"; bar.hidden = true;
  bar.setAttribute("role", "group"); bar.setAttribute("aria-label", "Model finish");
  const style = document.createElement("style");
  style.textContent = `#finish-switch{position:fixed;bottom:calc(16px + env(safe-area-inset-bottom));right:12px;z-index:4;display:flex;background:#fffdf8;border:1px solid #c9bfae;border-radius:10px;overflow:hidden}
    #finish-switch[hidden]{display:none}#finish-switch button{min-height:44px;padding:8px 12px;border:0;border-right:1px solid #c9bfae;background:none;color:#263b32;font:14px system-ui;cursor:pointer}
    #finish-switch button:last-child{border-right:0}#finish-switch button[aria-pressed="true"]{background:#235f94;color:white}#finish-switch button:disabled{opacity:.5;cursor:default}
    body.mobile-inspect #finish-switch{right:auto;left:50%;transform:translateX(-50%);bottom:calc(12px + env(safe-area-inset-bottom))}`;
  document.head.append(style);
  const buttons = (["clay", "details", "afterlight"] as const).map((id) => {
    const b = document.createElement("button");
    b.type = "button"; b.dataset.finish = id; b.textContent = id[0].toUpperCase() + id.slice(1);
    b.title = { clay: "Shape and levels only, in one plain colour", details: "The model with its materials and details", afterlight: "The same model in golden-hour light" }[id];
    b.addEventListener("click", () => choose(id));
    bar.append(b);
    return b;
  });
  document.body.append(bar);
  const mark = () => {
    const on = wanted ?? (detailed ? "details" : null);
    for (const b of buttons) b.setAttribute("aria-pressed", String(b.dataset.finish === on));
  };
  mark();
  // The Layout / Details chip means the model's own colours.
  document.querySelector<HTMLAnchorElement>("#layout-details")?.addEventListener("click", (e) => {
    const link = e.currentTarget as HTMLAnchorElement, url = new URL(link.href);
    url.searchParams.delete("finish"); link.href = url.href;
  });

  function choose(id: "clay" | "details" | "afterlight"): void {
    const next = read(id), needsDetails = id !== "clay", embedded = parent !== window;
    if (needsDetails === detailed) {
      wanted = next; mark();
      const url = new URL(location.href);
      if (next) url.searchParams.set("finish", next); else url.searchParams.delete("finish");
      history.replaceState(null, "", url);
      if (embedded) parent.postMessage({ type: "villacana-finish", finish: next }, location.origin);
      return;
    }
    // Clay stands on Layout and the others on Show details, which are built differently: reopen at the same view.
    const at = document.querySelector<HTMLElement>("#overview-controls")!.dataset;
    const inspect = `${at.centre},${at.distance},${((Number(at.pitch) * 180) / Math.PI).toFixed(1)},${at.bearing}`;
    if (embedded) { parent.postMessage({ type: "villacana-finish", finish: next, details: needsDetails, inspect }, location.origin); return; }
    const url = new URL(location.href);
    url.searchParams.set("view", "overview"); url.searchParams.set("details", needsDetails ? "1" : "0"); url.searchParams.set("inspect", inspect);
    for (const key of ["area", "focus"]) url.searchParams.delete(key);
    if (next) url.searchParams.set("finish", next); else url.searchParams.delete("finish");
    location.assign(url);
  }

  function takeOff(): void {
    if (shown === "clay") { clay.remove(); for (const m of routes) m.visible = true; routes.clear(); }
    if (shown === "afterlight") golden?.leave();
    shown = null; frame = 0;
  }
  function giveUp(error: unknown): void {
    console.error(error);
    takeOff();
    failed = true; wanted = null; mark();
    const b = buttons[2];
    b.disabled = true; b.title = "Afterlight is not available in this browser";
  }
  async function loadAfterlight(r: THREE.WebGLRenderer): Promise<void> {
    if (loading || golden) return;
    loading = true;
    try {
      const { Afterlight, canAfterlight } = await import("./finish-afterlight");
      const sun = scene.children.find((o) => o instanceof THREE.DirectionalLight), fill = scene.children.find((o) => o instanceof THREE.HemisphereLight);
      if (!canAfterlight(r) || !sun || !fill) throw new Error("Afterlight needs half-float targets and the model's daylight.");
      golden = new Afterlight(r, scene, sun, fill, phone);
    } catch (error) { giveUp(error); }
    loading = false;
  }

  /** Settles which finish this frame has. Waits for the details, so the batches they are merged into stay whole. */
  function settle(r: THREE.WebGLRenderer): void {
    bar.hidden = canvas!.dataset.cameraView !== undefined && canvas!.dataset.cameraView !== "overview";
    const next = canvas!.dataset.ready === "true" && !failed ? wanted : null;
    if (next === "afterlight" && !golden) void loadAfterlight(r);
    const ready = next === "afterlight" && !golden ? null : next;
    if (ready !== shown) { takeOff(); shown = ready; }
    if (shown === "clay" && frame++ % 10 === 0) {
      clay.apply(scene);
      // The route markers are map ink, not structure.
      if (!routes.size) scene.traverse((o) => { if (o.name.startsWith("route:")) routes.add((o as THREE.Mesh).material as THREE.Material); });
      for (const m of routes) m.visible = false;
    }
    canvas!.dataset.finish = shown ?? "none";
  }

  /**
   * The renderer belongs to the model, which hands it over with the first frame. From then on each frame
   * passes through here: clay only changes how materials compile, and Afterlight replaces the frame's last
   * draw to the screen, whether that is the model itself or the end of the daylight occlusion passes.
   */
  function connect(r: THREE.WebGLRenderer): void {
    const draw = r.render;
    let inside = false;
    r.render = function (what: THREE.Object3D, camera: THREE.Camera) {
      if (inside) { draw.call(r, what, camera); return; }
      const model = what === scene, toScreen = r.getRenderTarget() === null;
      if (model) { view = camera as THREE.PerspectiveCamera; settle(r); }
      if (shown !== "afterlight" || !golden || !view) { draw.call(r, what, camera); return; }
      if (!toScreen) return; // the daylight passes would only be painted over
      inside = true;
      try { golden.render(view, draw); } catch (error) { giveUp(error); } finally { inside = false; }
    } as THREE.WebGLRenderer["render"];
  }
  const before = scene.onBeforeRender;
  scene.onBeforeRender = function (...args) {
    before.apply(scene, args);
    if (renderer) return;
    renderer = args[0];
    connect(renderer);
    scene.onBeforeRender = before;
  };
}
