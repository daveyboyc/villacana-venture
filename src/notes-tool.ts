import * as THREE from "three";
import type { RaycastHitSummary } from "./play-notes-store";
import type { P2 } from "./pilot/util/geom";
import type { Settings } from "./pilot/config";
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

  // These modules are resident in Afterlight. Base never needs to load them.
  const resolveTarget = source === "afterlight" ? loadTargetResolver().catch(() => null) : undefined;
  const captureSnapshot = (): PlayNotesContextSnapshot => {
    draw?.();
    const shot = picture(canvas), dir = camera.getWorldDirection(new THREE.Vector3());
    const { position, view } = standing();
    // Use the running preset, including hero changes and unsaved URL overrides.
    const pilot = (window as Window & { __pilot?: { store: { value: Settings } } }).__pilot;
    const settings = source === "afterlight" ? pilot?.store.value : undefined;
    const urls = links();
    if (settings) {
      const replay = new URL(urls.openUrl);
      replay.searchParams.set("t", settings.time);
      replay.searchParams.set("q", settings.quality);
      urls.openUrl = replay.href;
    }
    return {
      source,
      resolveTarget,
      cleanDataUrl: shot.url,
      capture: {
        width: shot.width, height: shot.height,
        orientation: shot.width === shot.height ? "square" : shot.width > shot.height ? "landscape" : "portrait",
        timeOfDay: settings?.time, quality: settings?.quality,
      },
      viewport: {
        width: window.innerWidth, height: window.innerHeight,
        devicePixelRatio: window.devicePixelRatio || 1,
        mobile: window.innerWidth <= 760 || (navigator.maxTouchPoints > 0 &&
          window.matchMedia("(max-width: 900px), (max-height: 500px)").matches),
      },
      cameraPosition: camera.position.toArray(),
      cameraQuaternion: camera.quaternion.toArray() as [number, number, number, number],
      cameraLookAt: view === "overview" ? position : camera.position.clone().add(dir).toArray(),
      cameraDirection: dir.toArray(),
      cameraFov: camera.getEffectiveFOV(),
      focalLengthMm: camera.getFocalLength() * camera.zoom,
      cameraAspect: camera.aspect,
      yawDeg: ((Math.atan2(dir.x, -dir.z) * 180) / Math.PI + 360) % 360,
      pitchDeg: (Math.asin(dir.y) * 180) / Math.PI,
      view,
      playerPosition: position,
      area: areaAt(position[0], position[2]),
      links: urls,
    };
  };
  const notes = createPlayNotes({ scene, hud, ignoreObject, captureSnapshot, resetInput, onBusyChange });
  notes.setEnabled(true);
  return notes;
}

/** Read the rendered plans for picking only. No shape or placement is defined here. */
export async function loadTargetResolver() {
  const [garden, registry, site, geom, pools] = await Promise.all([
    import("./pilot/areas/MP1/northGarden"), import("./pilot/data/registry"),
    import("./pilot/scene/site"), import("./pilot/util/geom"), import("./pilot/scene/poolPlan"),
  ]);
  const { northGarden, northLawn, northPatio, northPathRings } = garden;
  const { REGISTRY } = registry;
  const { LANES, RECTS, laneProject, rectRing } = site;
  const { pointInPoly } = geom;
  const areas: Record<string, string> = {
    W1: "cervantes", W2: "eva", D2: "dali", E1: "cervantes", E2: "eva",
    J2: "seaward-lanes", L3: "south-pool", P2: "paseo", B3: "barraka-beach",
    X3: "picasso", NP1: "north-pool", NP2: "north-pool", MP1: "middle-pool", MP2: "middle-pool",
  };

  /** Narrow aggregate meshes with the same plan used to build them. Never promote
   * a material name, a nearby camera anchor or an instance index to a physical ID. */
  function resolveTarget(hit: RaycastHitSummary, intersection?: THREE.Intersection) {
    const { meshName: name, groupPath: path, point: [x, , z] } = hit;
    const inside = (ring: P2[]) => pointInPoly(x, z, ring);
    function owner(area: string | null, file: string, id?: string) {
      hit.ownerArea ??= area;
      hit.ownerFile ??= "src/pilot/" + file + ".ts";
      hit.featureId ??= id ?? null;
    }

    if (path.includes("inherited-juan-gris")) {
      owner("north-lanes", "coverage/juanGris");
    } else if (path.includes("MP1-patios")) {
      let id: string | undefined;
      if (name === "MP1-patio-lawns") {
        if (inside(northGarden)) id = "middle-pool-north-garden";
        else if (northLawn.some(([outer, ...holes]) => inside(outer) && !holes.some(inside))) id = "middle-pool-north-lawn";
      } else if (name === "MP1-patio-stone" && northPathRings.some(inside)) id = "middle-pool-north-path";
      else if (name === "MP1-patio-tiles" && inside(northPatio)) id = "middle-pool-north-front-patio";
      owner("middle-pool", "areas/MP1/patios", id);
      if (id) hit.sourceFile ??= "data/ground_plan_middle_pool.json";
    } else if (path.includes("MP1-west-fronts")) {
      owner("middle-pool", "areas/MP1/westFronts");
    } else if (path.includes("Eva-steps")) {
      owner("eva", "areas/W2/steps");
    } else if (path.includes("pool-gardens")) {
      const pool = /^(north|middle)-(water|coping|mosaic)$/.exec(name);
      owner(pool ? pool[1] + "-pool" : null, "scene/poolKit", pool?.[1]);
    } else if (name === "ground" && path.includes("world")) {
      const deck = [pools.north, pools.middle].find(pool => pool.apron(x, z) && !pool.wet(x, z));
      if (deck) {
        owner(deck.id + "-pool", "scene/poolPlan", deck.id);
        hit.sourceFile ??= "src/pilot/scene/poolRings.ts";
        return;
      }
      const rect = RECTS.find(r => r.y === 0 && inside(rectRing(r.f, r.a0, r.a1, r.c0, r.c1)));
      const lanes = LANES.filter(l => laneProject(l, x, z).d <= l.hw);
      const id = rect?.id ?? (lanes.length === 1 ? lanes[0].id : undefined);
      const area = id?.startsWith("elena-") || id?.startsWith("walk") ? "elena"
        : id === "pool-link" ? "north-pool" : id === "eva-west" ? "eva" : id ? "cervantes" : null;
      owner(area, id ? "scene/site" : "scene/world", id);
    } else if (path.includes("architecture")) {
      owner(null, "scene/architecture");
      if (name === "stucco" && !hit.featureId && intersection?.face) {
        // The surface lies on a registry edge. Sample 5 cm into the wall in
        // world space, keeping the recorded hit on the original surface.
        const normalMatrix = new THREE.Matrix3().getNormalMatrix(intersection.object.matrixWorld);
        const outward = intersection.face.normal.clone().applyNormalMatrix(normalMatrix);
        const probe = intersection.point.clone().addScaledVector(outward, -0.05);
        const contains = (ring: P2[]) => pointInPoly(probe.x, probe.z, ring);
        const parts = REGISTRY.filter(b => contains(b.ring) && !b.holes.some(contains));
        hit.featureId = parts.length === 1 ? parts[0].id : null;
        return;
      }
    } else if (path.includes("foliage") || path.includes("props")) {
      owner(null, path.includes("foliage") ? "scene/foliage" : "scene/props");
    } else {
      const section = [...path].reverse().map(n => n.split("-")[0]).find(n => Object.hasOwn(areas, n) && n !== "MP1");
      if (section) owner(areas[section], "areas/" + section + "/index");
    }
    const building = path.map(n => n.replace(/^building:/, "")).find(n => REGISTRY.some(b => b.id === n));
    hit.featureId ??= building ?? null;
    hit.ownerFile ??= hit.sourceFile ?? null;
  }

  // The ground shader discards the floor over water. A CPU ray otherwise
  // selects that invisible triangle before the water or a submerged tread.
  function visibleSurface(name: string, { x, y, z }: THREE.Vector3) {
    return name !== "ground" || y >= 0.05 || !(pools.north.wet(x, z) || pools.middle.wet(x, z));
  }
  return { resolveTarget, visibleSurface };
}
