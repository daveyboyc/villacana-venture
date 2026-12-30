import * as T from "three";
import boundary from "../../../data/walkable_boundary.json";
import type { Player } from "../camera/player";
import "./zoom.css";

export function mountZoom(renderer: T.WebGLRenderer, player: Player, pause: () => (() => void) | undefined) {
  const panel = document.createElement("div");
  panel.id = "zoom-trial";
  const toggle = document.createElement("button");
  toggle.textContent = "− Zoom out";
  toggle.title = "Zoom out or back in (Z)";
  const stats = document.createElement("output");
  const marker = document.createElement("span");
  marker.id = "zoom-position";
  marker.hidden = true;
  panel.append(toggle, stats);
  document.getElementById("hud")!.append(panel);
  document.body.append(marker);

  // The walking pipeline submits multiple passes. Reset only once per complete frame.
  renderer.info.autoReset = false;
  let walkLoad = 0, mapLoad = 0, tapped = 0, start = 0;
  let since = 0, frames = 0;
  const sample = (now: number) => {
    if (since && now - since < 500) {
      frames++;
      return;
    }
    const ms = since ? (now - since) / (frames + 1) : 0;
    since = now;
    frames = 0;
    const { render, memory } = renderer.info;
    const heap = (performance as Performance & { memory?: { usedJSHeapSize: number } }).memory?.usedJSHeapSize;
    stats.textContent = [
      `Load ${walkLoad} ms` + (mapLoad ? ` · Map ${mapLoad} ms` : ""),
      ms ? `${ms.toFixed(1)} ms/frame · ${(1000 / ms).toFixed(1)} fps` : "Sampling…",
      `${render.calls} calls · ${render.triangles} tris`,
      `JS heap ${heap ? Math.round(heap / 1048576) + " MiB" : "n/a"}`,
      `${memory.geometries} geo · ${memory.textures} tex`,
    ].join("\n");
  };
  document.addEventListener("visibilitychange", () => { since = 0; });

  const camera = new T.OrthographicCamera(-1, 1, 1, -1, 1, 2000);
  const bounds = new T.Box2().setFromPoints(boundary.ring.map(([x, z]) => new T.Vector2(x, z)));
  const centre = bounds.getCenter(new T.Vector2());
  const size = bounds.getSize(new T.Vector2());
  const position = new T.Vector3();
  let scene: T.Scene | undefined;
  let resume: (() => void) | undefined;
  let closing = false;
  const walkSpace = renderer.outputColorSpace;
  const finish = () => {
    renderer.outputColorSpace = walkSpace;
    document.body.classList.remove("zoom-open");
    marker.hidden = true;
    toggle.textContent = "− Zoom out";
    toggle.disabled = closing = false;
    since = 0;
    resume?.();
    resume = undefined;
  };
  toggle.onclick = async () => {
    if (resume) {
      closing = toggle.disabled = true;
      start = 0;
      return;
    }
    resume = pause();
    if (!resume) return;
    document.body.classList.add("zoom-open");
    toggle.disabled = true;
    toggle.textContent = "Loading…";
    tapped = performance.now();
    start = 0;
    since = 0;
    try {
      scene ??= (await import("./resort")).buildResort();
      renderer.outputColorSpace = T.SRGBColorSpace;
      toggle.textContent = "+ Zoom in";
      marker.hidden = false;
    } catch (error) {
      console.warn("Overview unavailable", error);
      finish();
      toggle.textContent = "Retry zoom";
    }
  };
  window.addEventListener("keydown", e => {
    if (!e.repeat && !e.altKey && !e.ctrlKey && !e.metaKey && e.code === "KeyZ") toggle.click();
    if (resume && e.code === "Escape") toggle.click();
  });

  return {
    walk(now: number) {
      walkLoad ||= Math.round(performance.now());
      sample(now);
    },
    overview(now: number) {
      if (!resume || !scene) return;
      // Fit the whole north-up outline even on rotation. Zoom around the visitor,
      // then ease the centre towards the site's centre as the view widens.
      const aspect = innerWidth / innerHeight;
      // Leave room for the readout above the map on portrait, beside it on landscape.
      const left = aspect >= 1 ? Math.min(260, innerWidth / 2) : 0;
      const top = aspect < 1 ? Math.min(210, innerHeight / 2) : 0;
      const full = 1.12 * innerHeight * Math.max(size.x / (innerWidth - left), size.y / (innerHeight - top));
      start ||= now;
      const t = T.MathUtils.smoothstep(now - start, 0, 750);
      const fraction = closing ? 1 - t : t;
      const span = 45 * (full / 45) ** fraction;
      const pan = (span - 45) / (full - 45);
      const x = T.MathUtils.lerp(player.x, centre.x - left * full / (2 * innerHeight), pan);
      const z = T.MathUtils.lerp(player.z, centre.y - top * full / (2 * innerHeight), pan);
      camera.left = -aspect;
      camera.right = aspect;
      camera.zoom = 2 / span;
      camera.updateProjectionMatrix();
      camera.position.set(x, 800, z + 400);
      camera.lookAt(x, 0, z);
      renderer.info.reset();
      renderer.render(scene, camera);
      position.set(player.x, 0, player.z).project(camera);
      marker.style.left = (1 + position.x) * 50 + "%";
      marker.style.top = (1 - position.y) * 50 + "%";
      marker.style.transform = `translate(-50%, -50%) rotate(${player.yaw}rad)`;
      mapLoad ||= Math.round(performance.now() - tapped);
      sample(now);
      if (t === 1) {
        if (closing) finish();
        else toggle.disabled = false;
      }
    },
  };
}
