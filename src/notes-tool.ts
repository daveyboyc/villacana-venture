import * as THREE from "three";
import { asset } from "./asset";
import { inspectionTargets, type InspectionTarget } from "./inspection-targets";
import { createPlayNotes, type PlayNotesContextSnapshot, type PlayNotesController } from "./play-notes";

/** Longest side of a saved picture. Afterlight can draw far larger, which phones struggle to upload. */
const LONGEST = 1920;

/** The canvas as a PNG, made smaller if it is very large. Call it in the frame that drew the canvas. */
function picture(canvas: HTMLCanvasElement): { url: string; width: number; height: number } {
  const scale = Math.min(1, LONGEST / Math.max(canvas.width, canvas.height));
  if (scale === 1) return { url: canvas.toDataURL("image/png"), width: canvas.width, height: canvas.height };
  const small = document.createElement("canvas");
  small.width = Math.round(canvas.width * scale);
  small.height = Math.round(canvas.height * scale);
  small.getContext("2d")!.drawImage(canvas, 0, 0, small.width, small.height);
  return { url: small.toDataURL("image/png"), width: small.width, height: small.height };
}

type Options = {
  /** Which of the two views the note is about. */
  source: "afterlight" | "base";
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  canvas: HTMLCanvasElement;
  /** Not part of the resort: the walking figure in Base, the sky in Afterlight. */
  ignoreObject: THREE.Object3D;
  /** The spot being looked at (Base) or stood on (Afterlight). */
  standing: () => { position: [number, number, number]; view: PlayNotesContextSnapshot["view"] };
  /** Links that open this view again, and the same spot in Base. */
  links: () => { openUrl: string; inspectUrl: string };
  resetInput: () => void;
  /** Draws the scene now, for a view whose canvas may already have been cleared. */
  draw?: () => void;
  onBusyChange?: (busy: boolean) => void;
};

/** The Note button, for either view: takes a picture, lets you mark it and say what is wrong, and saves where you were. */
export function mountNotes({ source, scene, camera, canvas, ignoreObject, standing, links, resetInput, draw, onBusyChange }: Options): PlayNotesController {
  const hud = document.createElement("section");
  hud.id = "notes-tool";
  hud.dataset.source = source;
  hud.setAttribute("aria-label", "Notes");
  document.body.append(hud);

  let areas: InspectionTarget[] = [];
  void fetch(asset("/map/skeleton.json")).then((r) => r.json()).then((s) => { areas = inspectionTargets(s); })
    .catch(() => { /* The note still carries its coordinates. */ });
  const areaAt = (x: number, z: number) => {
    let best = { id: "whole-resort", name: "Whole resort", distanceM: 0 }, least = Infinity;
    for (const t of areas) {
      if (t.id === "whole-resort") continue;
      for (const [px, pz] of t.points) {
        const d = Math.hypot(px - x, pz - z);
        if (d < least) { least = d; best = { id: t.id, name: t.name, distanceM: Number(d.toFixed(1)) }; }
      }
    }
    return best;
  };

  const captureSnapshot = (): PlayNotesContextSnapshot => {
    draw?.();
    const shot = picture(canvas), dir = camera.getWorldDirection(new THREE.Vector3());
    const { position, view } = standing();
    return {
      source,
      cleanDataUrl: shot.url,
      imageWidth: shot.width,
      imageHeight: shot.height,
      cameraPosition: camera.position.toArray(),
      cameraQuaternion: camera.quaternion.toArray() as [number, number, number, number],
      cameraLookAt: view === "overview" ? position : camera.position.clone().add(dir).toArray(),
      cameraDirection: dir.toArray(),
      cameraFov: camera.fov,
      cameraAspect: camera.aspect,
      yawDeg: ((Math.atan2(dir.x, -dir.z) * 180) / Math.PI + 360) % 360,
      pitchDeg: (Math.asin(dir.y) * 180) / Math.PI,
      view,
      playerPosition: position,
      area: areaAt(position[0], position[2]),
      links: links(),
    };
  };
  const notes = createPlayNotes({ scene, hud, ignoreObject, captureSnapshot, resetInput, onBusyChange });
  notes.setEnabled(true);
  return notes;
}
