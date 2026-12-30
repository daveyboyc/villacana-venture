import * as THREE from "three";
import "./ui/pilot.css";
import { mountCoverage } from "./ui/coverage";
import { HEROES, findHero, type HeroCam } from "./area";
import { IS_TOUCH, PRESETS, readParams, type Quality, type Settings } from "./config";
import { G } from "./render/globals";
import { Pipeline } from "./render/renderer";
import { HERO_SUN, Sky, SUN_OVERRIDE, applyLook, type SkyState } from "./render/sky";
import { fitSunShadow, installPCSS } from "./render/shadows";
import { SettingsStore } from "./settings";
import { miguelBanana } from "./areas/W1/banana";
import { buildWorld, type World } from "./scene/world";
import { Player, type Input } from "./camera/player";
import { Soundscape } from "./audio/soundscape";
import { LANES, laneProject, inRect, RECTS, DECK } from "./scene/site";
import { bounds as evaBounds, evaViews } from "./areas/E2/views";
import { bounds as jorgeBounds, jorgeViews } from "./areas/J2/views";
import { coastBounds, coastViews } from "./areas/P2/views";
import { mountNotes } from "../notes-tool";
import type { PlayNotesController } from "../play-notes";
import { bootstrapRelayFromUrl } from "../play-notes-store";
import { afterlightHref, baseHref, markPreview, readPose } from "../site-links";
import { MAIN_PARKING_RING, NORTH_ENTRANCE_RING, X3_CARPARK_SHADOW, X3_SOUTH_SHADOW, serviceLocal } from "./areas/X3/plan";
import { EAST_ROW_BOUNDS, SOUTHEAST_ROW_BOUNDS, eastRowReview, findX3View, juanGrisReview, NORTH_COURT_BOUNDS, northCourtReview, northLanesReview, x3Views } from "./areas/X3/views";
import { pointInPoly } from "./util/geom";
import { passageShadow } from "./coverage/passages";
import { groundPatch } from "./groundPatch";
import { MAX_GROUND_STEP } from "../base-walk";
import { extendGround } from "./baseGround";
import { groundRegion } from "./groundRegions";
import { crossing, type RegionId } from "./joins";
import { mountBoundary } from "../walkable-boundary";

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

function setLoader(p: number, text: string): void {
  $("loader-bar").style.width = Math.round(p * 100) + "%";
  $("loader-text").textContent = text;
}

function fatal(msg: string): void {
  const f = $("fatal");
  f.hidden = false;
  f.innerHTML = "<div><h2>The pilot cannot start</h2><p>" + msg + "</p></div>";
  $("loader").hidden = true;
}

const frameWait = () => new Promise<void>((r) => requestAnimationFrame(() => r()));

function placeName(x: number, z: number): string {
  if (inRect(RECTS[1], x, z) || inRect(RECTS[2], x, z)) return "Calle Elena · covered walkway";
  if (inRect(RECTS[3], x, z)) return "Calle Miguel · covered passage";
  if (x > -139 && x < -118 && z > 85.2) return "Middle pool";
  if (x > DECK.x0 && x < DECK.x1 && z > DECK.z0 && z < DECK.z1) return "North pool";
  if (x > 2 && z > 68) return "Picasso beach lane · provisional";
  if (pointInPoly(x, z, MAIN_PARKING_RING) || pointInPoly(x, z, NORTH_ENTRANCE_RING)) {
    return "Main car park · provisional";
  }
  if (x > -92 && serviceLocal(x, z)[1] > 0.2) return "Calle Pintor Picasso · provisional";
  if (x > -88 && z > -65 && z < 52) return "Calle de Picasso · provisional";
  let best = "";
  let bd = 9;
  for (const l of LANES) {
    const d = laneProject(l, x, z).d;
    if (d < bd) {
      bd = d;
      best = l.name;
    }
  }
  return best;
}

/** The four builds that make up the resort (joins.ts says where they meet). */
const REGIONS: Record<RegionId, { views: HeroCam[]; bounds?: typeof evaBounds; name: string; place?: string; restart: string }> = {
  elena: { views: [...HEROES, ...x3Views], name: "Calle Elena", restart: "Back at the walkway steps" },
  eva: { views: evaViews, bounds: evaBounds, name: "Eva and Teodoro", place: "Eva · Teodoro · provisional", restart: "Back at the Eva lawn" },
  jorge: { views: jorgeViews, bounds: jorgeBounds, name: "Calle Jorge", place: "Jorge · provisional", restart: "Back at the Jorge bench" },
  coast: { views: coastViews, bounds: coastBounds, name: "the Paseo", place: "Paseo · provisional", restart: "Back at the Dalí gate" },
};
type Build = Omit<World, "arch" | "mats">;

async function boot(): Promise<void> {
  bootstrapRelayFromUrl();
  markPreview();
  const params = readParams();
  const wanted = params.cam?.toUpperCase();
  let region = (["eva", "jorge", "coast"] as const).find((id) => REGIONS[id].views.some((h) => h.id === wanted)) ?? "elena" as RegionId;
  const pose = readPose(location.search);
  if (pose && !wanted) region = groundRegion(pose[0], pose[1]);
  const start = () => REGIONS[region].views[0];
  installPCSS();
  {
    const q = new URLSearchParams(location.search);
    if (q.get("el")) SUN_OVERRIDE.el = Number(q.get("el"));
    if (q.get("az")) SUN_OVERRIDE.az = Number(q.get("az"));
  }
  if (IS_TOUCH) document.body.classList.add("touch");
  if (!params.hud) document.body.classList.add("nohud");
  const canvas = $<HTMLCanvasElement>("view");
  const store = new SettingsStore(params.time ? { time: params.time } : {});
  if (params.quality) store.value.quality = params.quality;
  else if (IS_TOUCH && !localStorage.getItem("villacana-pilot-settings-v2")) store.value.quality = SettingsStore.defaultQuality(true);
  if (params.cam || !params.hud) store.value.flashlight = false;

  let pipeline: Pipeline;
  try {
    pipeline = new Pipeline(canvas, () => store.value);
  } catch (e) {
    fatal("WebGL 2 is required. " + (e as Error).message);
    return;
  }
  if (!pipeline.caps.webgl2 || !pipeline.caps.halfFloat) {
    fatal("This browser lacks WebGL 2 with half-float render targets.");
    return;
  }
  pipeline.debug = params.debug;
  const renderer = pipeline.renderer;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(62, 16 / 9, 0.05, 400);
  scene.add(camera);

  setLoader(0.05, "Lighting the sky");
  const sky = new Sky(renderer);
  scene.add(sky.dome);
  const sun = new THREE.DirectionalLight(0xffffff, 1);
  sun.castShadow = true;
  scene.add(sun, sun.target);
  pipeline.sun = sun;
  const torch = new THREE.SpotLight(0xfff1dc, 0, 22, 0.42, 0.55, 1.6);
  torch.position.set(0.12, -0.18, 0);
  torch.target.position.set(0, -0.3, -4);
  camera.add(torch, torch.target);

  let heroShafts = start().shafts ?? 1;
  let heroWarm = start().warm ?? 0;
  /** Picasso has its own two shadow boxes: 1 the car park, 2 the south end. 0 is anywhere else. */
  // Keep both rows of casters around the North Pool in the shadow map.
  const poolBounds = { x0:-203, x1:-137, z0:-4, z1:47 };
  let nearNorthPool = false;
  let passage: ReturnType<typeof passageShadow>;
  let x3ShadowZone: 0 | 1 | 2 = 0;
  pipeline.viewEV = start().ev ?? 0;
  let skyState: SkyState = applyLook(store.value.time);
  const eastRow = !params.hud ? eastRowReview(wanted) : null;
  const northCourt = !params.hud ? northCourtReview(wanted) : null;
  const north = !params.hud ? northLanesReview(wanted) : null;
  const review = north ?? eastRow ?? northCourt ?? (!params.hud ? juanGrisReview(wanted) : null);
  // The off-route western row lies outside the ordinary visitor shadow boxes.
  const rowBounds = eastRow?.id.startsWith("SE") ? SOUTHEAST_ROW_BOUNDS : EAST_ROW_BOUNDS;
  const reviewBounds = north ? { x0: -235, x1: -75, z0: -110, z1: -5 } : eastRow ? rowBounds : northCourt ? NORTH_COURT_BOUNDS : review ? { x0: -229, x1: -187, z0: -22, z1: 10 } : undefined;
  const shadowBounds = () => REGIONS[region].bounds ?? reviewBounds ?? passage?.bounds ?? (nearNorthPool ? poolBounds : [undefined, X3_CARPARK_SHADOW, X3_SOUTH_SHADOW][x3ShadowZone]);
  const refitShadow = (): void => {
    fitSunShadow(sun, skyState.dir, PRESETS[store.value.quality].shadowSize, shadowBounds());
    renderer.shadowMap.needsUpdate = true;
  };
  const wantSkyWarm = () => (x3ShadowZone > 0 && store.value.time === "golden" ? 0.85 : heroWarm);
  const applyTime = (): void => {
    G.uSkyWarm.value = wantSkyWarm();
    skyState = applyLook(store.value.time);
    sun.color.copy(skyState.colour);
    sun.intensity = G.uSunIntensity.value;
    pipeline.sunColor.copy(skyState.colour).multiplyScalar(G.uSunIntensity.value / 7);
    pipeline.shaftGain = (store.value.time === "golden" ? 3.45 : 1.0) * heroShafts;
    pipeline.flare = store.value.time === "midday" ? 0.5 : 1;
    refitShadow();
    sky.refreshEnvironment(scene);
    // warm bounce off the sunlit terracotta, scaled by the light hitting the ground
    const se = Math.max(0.1, Math.sin((skyState.sun.elevation * Math.PI) / 180));
    const k = G.uSunIntensity.value * Math.pow(se, 0.6) * 0.42 * (1 + 0.9 * G.uSkyWarm.value);
    G.uGroundBounce.value.setRGB(skyState.colour.r * 0.4 * k, skyState.colour.g * 0.26 * k, skyState.colour.b * 0.17 * k);
  };

  const q = PRESETS[store.value.quality];
  pipeline.setQuality(q);
  const dprFor = () => Math.min(window.devicePixelRatio || 1, IS_TOUCH ? 2 : 2);
  const size = () => (params.w && params.h ? ([params.w, params.h] as const) : ([window.innerWidth, window.innerHeight] as const));
  const refit = () => {
    const [w, h] = size();
    pipeline.fit(w, h, params.w ? 1 : dprFor());
    camera.aspect = w / h;
    camera.fov = w < h ? 78 : 62;
    camera.updateProjectionMatrix();
  };
  refit();
  applyTime();

  setLoader(0.15, "Building " + REGIONS[region].name);
  await frameWait();
  const buildElena = async (): Promise<Build> => {
    // Decode the single photographed plant alongside world construction.
    const banana = miguelBanana().catch((error) => {
      console.warn("Miguel banana unavailable", error);
      return null;
    });
    const built = await buildWorld(scene, (p, t) => setLoader(0.15 + 0.7 * p, t), PRESETS[store.value.quality]);
    const plant = await banana;
    if (plant) built.group.getObjectByName("W1")?.add(plant);
    return built;
  };
  const builders: Record<RegionId, () => Promise<Build>> = {
    elena: buildElena,
    eva: async () => (await import("./areas/E2")).buildEva(scene),
    jorge: async () => (await import("./areas/J2")).buildJorge(scene),
    coast: async () => (await import("./areas/P2")).buildCoast(scene),
  };
  /** Each build is made once, on the first visit, and widened along its joins to the others. */
  const builds: Partial<Record<RegionId, Build>> = {};
  const load = async (id: RegionId): Promise<Build> => {
    const known = builds[id];
    if (known) {
      await known.base?.mount();
      return known;
    }
    const built = await builders[id]();
    await extendGround(id, built);
    return (builds[id] = built);
  };
  let world = await load(region);
  pipeline.setAirBoxes(world.airs);
  renderer.shadowMap.needsUpdate = true;

  // The neighbouring build can own a wall or a higher floor in the overlap.
  // Once loaded, test it before moving or showing another transition.
  const accepts = (next: Build, x: number, z: number) =>
    next.walkable(x, z) && Math.abs(world.groundY(x, z) - next.groundY(x, z)) <= MAX_GROUND_STEP;
  const player = new Player({
    walkable: (x, z) => world.walkable(x, z),
    canStep: (x, z, nx, nz) => {
      if (!world.canStep!(x, z, nx, nz)) return false;
      const to = world.transfer?.(nx, nz);
      return !to || !builds[to] || accepts(builds[to], nx, nz);
    },
    groundY: (x, z) => world.groundY(x, z),
    slide: (x, z) => world.slide?.(x, z),
  });
  const support = groundPatch(scene);
  function updateSections(direct = false) {
    support(world, player.x, player.z);
    const inX3 = region === "elena" && (x3ShadowZone > 0 ? player.x > -103 || player.z < -15 : player.x > -95 || player.z < -25);
    const south = x3ShadowZone === 2 ? player.z > 22 && player.x > -48 : player.z > 28 && player.x > -42;
    const zone = !inX3 ? 0 : south ? 2 : 1;
    // Hysteresis prevents repeated map rebuilds near the edge.
    const pad = nearNorthPool ? 3 : 0;
    const pool = region === "elena" && !inX3 &&
      player.x > -195-pad && player.x < -143+pad && player.z > 1-pad && player.z < 37+pad;
    const nextPassage = region === "elena" && world.base?.has("covered-passages")
      ? passageShadow(player.x, player.z, direct ? undefined : passage) : undefined;
    if (zone !== x3ShadowZone || pool !== nearNorthPool || nextPassage !== passage) {
      passage = nextPassage;
      nearNorthPool = pool;
      x3ShadowZone = zone;
      if (G.uSkyWarm.value !== wantSkyWarm()) applyTime();
      else refitShadow();
    }
    if (world.sections?.update(player.x, player.z, direct)) renderer.shadowMap.needsUpdate = true;
  }
  const sound = new Soundscape(world.emitters);
  sound.setEnabled(store.value.sound);
  let hero: HeroCam | null = REGIONS[region].bounds ? REGIONS[region].views.find((h) => h.id === wanted)! : findHero(params.cam) ?? findX3View(params.cam) ?? review;
  const goHero = (h: HeroCam, light = true) => {
    player.teleport(h.x, h.z, h.yaw, h.pitch, h.y);
    updateSections(true);
    // photo views carry the light they were composed for (the pool is only sunlit before the sun drops behind the west houses)
    const want = h.time ?? "golden";
    if (light) pipeline.viewEV = h.ev ?? 0;
    const el = h.sunEl ?? NaN;
    const az = h.sunAz ?? NaN;
    if (light) heroWarm = h.warm ?? 0;
    const warm = light ? wantSkyWarm() : G.uSkyWarm.value;
    const sunChanged = !(Object.is(HERO_SUN.el, el) && Object.is(HERO_SUN.az, az)) || warm !== G.uSkyWarm.value;
    G.uSkyWarm.value = warm;
    if (light) {
      heroShafts = h.shafts ?? 1;
      pipeline.shaftGain = (store.value.time === "golden" ? 3.45 : 1.0) * heroShafts;
      HERO_SUN.el = el;
      HERO_SUN.az = az;
    }
    if (light && ((!params.time && store.value.time !== want) || sunChanged)) {
      if (!params.time) store.value.time = want;
      applyTime();
      const sel = document.getElementById("s-time") as HTMLSelectElement | null;
      if (sel) sel.value = want;
    }
    // art-directed glare: pin the hero's screen point to a world point 11 m out along that view ray
    pipeline.glareWorld = null;
    pipeline.glareAmt = 0;
    if (light && h.glare) {
      player.apply(camera, 0, 0);
      camera.updateMatrixWorld();
      const p = new THREE.Vector3(h.glare[0] * 2 - 1, h.glare[1] * 2 - 1, 0.5).unproject(camera);
      const dir = p.sub(camera.position).normalize();
      pipeline.glareWorld = camera.position.clone().addScaledVector(dir, 11);
      pipeline.glareAmt = h.glare[2];
    }
    const img = $<HTMLImageElement>("compare");
    img.src = "photos-ref/" + h.photo + ".jpg";
  };
  const initialView = hero ?? start();
  goHero(initialView, !!hero);
  // Arriving from Base at a particular spot: stand there if this scene has ground there, else stay at the view.
  const posed = !!pose && world.walkable(pose[0], pose[1]);
  if (posed) {
    player.teleport(...pose);
    pipeline.glareWorld = null;
    pipeline.glareAmt = 0;
    updateSections(true);
  }
  for (const link of document.querySelectorAll<HTMLAnchorElement>(".to-base")) {
    const aim = () => { link.href = baseHref(player, hero?.id ?? null); };
    for (const event of ["pointerdown", "contextmenu", "focus", "click"]) link.addEventListener(event, aim);
  }
  player.apply(camera, 0, 0);

  setLoader(0.92, "Compiling shaders");
  await renderer.compileAsync(scene, camera);
  setLoader(1, "Ready");
  $("loader").hidden = true;

  // ---------- state, input ----------
  type Mode = "title" | "play" | "pause" | "map";
  let mode: Mode = params.autostart || !params.hud ? "play" : "title";
  const fixedCam = !!hero && (!params.hud || params.autostart);
  let frozen = fixedCam && !params.hud;
  const keys = new Set<string>();
  const inp: Input = { move: new THREE.Vector2(), run: false, crouch: false, lookDX: 0, lookDY: 0 };
  let crouchToggle = false;
  let touchRun = false;
  const stick = { id: -1, x: 0, y: 0, cx: 0, cy: 0 };
  const look = { id: -1, x: 0, y: 0 };
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  const sens = 0.0022;

  const hud = $("hud");
  const panel = $("panel");
  const title = $("title");
  const showToast = (t: string) => {
    const el = $("toast");
    el.textContent = t;
    el.classList.add("show");
    clearTimeout((showToast as unknown as { h: number }).h);
    (showToast as unknown as { h: number }).h = window.setTimeout(() => el.classList.remove("show"), 1800);
  };
  let notes: PlayNotesController | undefined;
  const setMode = (m: Mode) => {
    mode = m;
    notes?.setEnabled(m === "play" && params.hud);
    title.hidden = m !== "title";
    hud.hidden = m === "title" || !params.hud;
    panel.hidden = m !== "pause";
    if (m !== "play" && document.pointerLockElement) document.exitPointerLock();
  };
  setMode(mode);
  const replay = new URLSearchParams(location.search);
  if (params.hud && replay.get("coverageView") === "1") {
    const requested = replay.has("pose") ? "pose" : wanted || initialView.id;
    const target = posed ? pose : [initialView.x, initialView.z];
    const shifted = Math.hypot(player.x - target[0], player.z - target[1]) > 0.05;
    const fallback = shifted || (replay.has("pose") ? !posed : !!wanted && !hero);
    const notice = document.createElement("button");
    notice.id = "coverage-replay";
    notice.textContent = `${fallback ? "Fallback" : "Replay"} · ${requested.slice(0, 24)} → ${posed ? "pose" : initialView.id} (${player.x.toFixed(2)}, ${player.z.toFixed(2)}) · Dismiss`;
    notice.onclick = () => notice.remove();
    hud.append(notice);
  }
  if (pose && !posed) showToast("You can't stand at that spot in Afterlight yet");

  // Camera links skip Explore. Unlock Web Audio on the first play gesture
  // and allow the same gestures to resume a context suspended by mobile OSes.
  const unlockSound = () => {
    if (mode === "play" && store.value.sound) sound.start();
  };
  window.addEventListener("click", unlockSound);
  window.addEventListener("pointerdown", unlockSound);
  window.addEventListener("touchend", unlockSound, { passive: true });

  const lock = () => {
    if (IS_TOUCH || !params.hud) return;
    try {
      const r = canvas.requestPointerLock() as unknown as Promise<void> | undefined;
      if (r && typeof r.catch === "function") r.catch(() => undefined);
    } catch {
      /* drag fallback */
    }
  };
  $("explore").addEventListener("click", () => {
    frozen = false;
    setMode("play");
    lock();
  });
  const openPanel = () => setMode("pause");
  $("title-gear").addEventListener("click", openPanel);
  $("btn-pause").addEventListener("click", openPanel);
  $("panel-close").addEventListener("click", () => setMode(title.hidden || mode !== "title" ? "play" : "title"));
  $("btn-resume").addEventListener("click", () => {
    setMode("play");
    lock();
  });
  $("btn-restart").addEventListener("click", () => {
    goHero(start());
    setMode("play");
    lock();
    showToast(REGIONS[region].restart);
  });
  document.addEventListener("pointerlockchange", () => {
    if (!document.pointerLockElement && mode === "play" && !IS_TOUCH && !notes?.isBusy()) setMode("pause");
  });
  canvas.addEventListener("click", () => {
    if (mode === "play" && !document.pointerLockElement) lock();
  });
  window.addEventListener("keydown", (e) => {
    if (mode === "map" || notes?.isBusy()) return;
    if (!e.repeat) unlockSound();
    keys.add(e.code);
    if (e.code === "Escape") {
      if (mode === "pause") {
        setMode("play");
        lock();
      } else if (mode === "play") setMode("pause");
    }
    if (mode !== "play") return;
    if (e.code === "KeyF" && !e.shiftKey) {
      store.set("flashlight", !store.value.flashlight);
      showToast(store.value.flashlight ? "Torch on" : "Torch off");
    }
    if (e.code === "KeyF" && e.shiftKey) void document.documentElement.requestFullscreen?.();
    if (e.code === "KeyG") {
      store.set("bounce", !store.value.bounce);
      showToast(store.value.bounce ? "Bounced light on" : "Bounced light off");
    }
    if (e.code === "KeyC") crouchToggle = !crouchToggle;
    if (e.code === "KeyP") saveStill();
  });
  window.addEventListener("keyup", (e) => keys.delete(e.code));
  window.addEventListener("blur", () => keys.clear());
  document.addEventListener("mousemove", (e) => {
    if (mode !== "play") return;
    if (document.pointerLockElement === canvas) {
      inp.lookDX += e.movementX * sens;
      inp.lookDY += e.movementY * sens;
    } else if (dragging) {
      inp.lookDX += (e.clientX - lastX) * sens * 1.4;
      inp.lookDY += (e.clientY - lastY) * sens * 1.4;
      lastX = e.clientX;
      lastY = e.clientY;
    }
  });
  canvas.addEventListener("mousedown", (e) => {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
  });
  window.addEventListener("mouseup", () => (dragging = false));
  // touch: left thumbstick element, drag anywhere else to look
  const stickEl = $("stick");
  const knob = stickEl.querySelector("i") as HTMLElement;
  stickEl.addEventListener("touchstart", (e) => {
    const t = e.changedTouches[0];
    const r = stickEl.getBoundingClientRect();
    stick.id = t.identifier;
    stick.cx = r.left + r.width / 2;
    stick.cy = r.top + r.height / 2;
    stick.x = (t.clientX - stick.cx) / (r.width / 2);
    stick.y = (t.clientY - stick.cy) / (r.height / 2);
    e.preventDefault();
  }, { passive: false });
  const moveTouch = (e: TouchEvent) => {
    for (const t of Array.from(e.changedTouches)) {
      if (t.identifier === stick.id) {
        const r = stickEl.getBoundingClientRect();
        let x = (t.clientX - stick.cx) / (r.width / 2);
        let y = (t.clientY - stick.cy) / (r.height / 2);
        const l = Math.hypot(x, y);
        if (l > 1) {
          x /= l;
          y /= l;
        }
        stick.x = x;
        stick.y = y;
        knob.style.transform = "translate(" + x * 34 + "px," + y * 34 + "px)";
      } else if (t.identifier === look.id) {
        inp.lookDX += (t.clientX - look.x) * 0.0048;
        inp.lookDY += (t.clientY - look.y) * 0.0048;
        look.x = t.clientX;
        look.y = t.clientY;
      }
    }
    e.preventDefault();
  };
  const endTouch = (e: TouchEvent) => {
    for (const t of Array.from(e.changedTouches)) {
      if (t.identifier === stick.id) {
        stick.id = -1;
        stick.x = stick.y = 0;
        knob.style.transform = "";
      }
      if (t.identifier === look.id) look.id = -1;
    }
  };
  canvas.addEventListener("touchstart", (e) => {
    if (mode !== "play") return;
    const t = e.changedTouches[0];
    if (look.id < 0) {
      look.id = t.identifier;
      look.x = t.clientX;
      look.y = t.clientY;
    }
    e.preventDefault();
  }, { passive: false });
  window.addEventListener("touchmove", moveTouch, { passive: false });
  window.addEventListener("touchend", endTouch);
  window.addEventListener("touchcancel", endTouch);
  $("btn-crouch").addEventListener("click", () => (crouchToggle = !crouchToggle));
  $("btn-run").addEventListener("click", () => {
    touchRun = !touchRun;
    $("btn-run").classList.toggle("on", touchRun);
  });
  $("btn-torch").addEventListener("click", () => store.set("flashlight", !store.value.flashlight));

  // ---------- panel bindings ----------
  const sliders: [keyof Settings, (v: number) => string][] = [
    ["exposure", (v) => (v >= 0 ? "+" : "") + v.toFixed(1) + " EV"],
    ["bodycam", (v) => Math.round(v * 100) + "%"],
    ["motion", (v) => Math.round(v * 100) + "%"],
    ["sharpness", (v) => Math.round(v * 100) + "%"],
  ];
  for (const [k, fmt] of sliders) {
    const s = $<HTMLInputElement>("s-" + k);
    const o = $<HTMLOutputElement>("o-" + k);
    s.value = String(store.value[k]);
    o.textContent = fmt(Number(s.value));
    s.addEventListener("input", () => {
      store.set(k, Number(s.value) as never);
      o.textContent = fmt(Number(s.value));
    });
  }
  const seg = $("s-quality");
  const markQ = () => seg.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b.dataset.q === store.value.quality));
  markQ();
  seg.querySelectorAll("button").forEach((b) =>
    b.addEventListener("click", () => {
      const qq = b.dataset.q as Quality;
      store.set("quality", qq);
      pipeline.setQuality(PRESETS[qq]);
      refit();
      applyTime();
      markQ();
      showToast(PRESETS[qq].label);
    }),
  );
  const timeSel = $<HTMLSelectElement>("s-time");
  timeSel.value = store.value.time;
  timeSel.addEventListener("change", () => {
    store.set("time", timeSel.value as Settings["time"]);
    applyTime();
  });
  const toggles: [string, keyof Settings][] = [["t-bounce", "bounce"], ["t-shafts", "shafts"], ["t-reflections", "reflections"], ["t-flashlight", "flashlight"], ["t-sound", "sound"], ["t-coverage", "coverage"], ["t-grain", "grain"]];
  for (const [id, k] of toggles) {
    const el = $<HTMLInputElement>(id);
    el.checked = !!store.value[k];
    el.addEventListener("change", () => store.set(k, el.checked as never));
  }
  store.on((s, k) => {
    for (const [id, kk] of toggles) if (kk === k) $<HTMLInputElement>(id).checked = !!s[kk];
    if (k === "sound") {
      sound.setEnabled(s.sound);
      if (s.sound) sound.start();
    }
  });
  const pv = $("photo-views");
  for (const h of [...HEROES, ...x3Views, ...coastViews, ...jorgeViews, ...evaViews]) {
    const b = document.createElement("button");
    b.innerHTML = "<b>" + h.id + "</b>" + h.label;
    b.title = h.note + " (" + h.photo + ")";
    b.addEventListener("click", () => {
      setMode("play");
      lock();
      const owner = (Object.keys(REGIONS) as RegionId[]).find((id) => REGIONS[id].views.includes(h))!;
      if (owner === region) goHero(h);
      else void enter(owner, () => goHero(h));
    });
    pv.appendChild(b);
  }
  const cmp = $<HTMLInputElement>("t-compare");
  cmp.addEventListener("change", () => ($("compare").hidden = !cmp.checked));

  const saveStill = () => {
    pipeline.render(scene, camera, { time: performance.now() / 1000, dt: 1 / 60 });
    const url = canvas.toDataURL("image/jpeg", 0.92);
    const a = document.createElement("a");
    const d = new Date();
    const pad = (n: number) => String(n).padStart(2, "0");
    a.download = "villacana-" + d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) + "T" + pad(d.getHours()) + "-" + pad(d.getMinutes()) + "-" + pad(d.getSeconds()) + ".jpg";
    a.href = url;
    a.click();
    showToast("Still saved");
  };
  $("btn-save").addEventListener("click", saveStill);
  const resetInput = () => {
    keys.clear();
    dragging = false;
    stick.id = look.id = -1;
    stick.x = stick.y = inp.lookDX = inp.lookDY = 0;
    knob.style.transform = "";
  };
  const pauseForMap = () => {
    if (moving || notes?.isBusy() || (mode !== "play" && mode !== "pause")) return;
    const previous = mode;
    resetInput();
    // Stop residual walking velocity without rounding the pose through URL coordinates.
    if (player.speed) {
      const { x, y, z, yaw, pitch } = player;
      player.teleport(x, z, 0, 0);
      Object.assign(player, { y, yaw, pitch, speed: 0 });
    }
    setMode("map");
    return () => setMode(previous);
  };
  const coverage = params.hud && mountCoverage(pauseForMap);
  if (params.hud) {
    notes = mountNotes({
      source: "afterlight",
      scene,
      camera,
      canvas,
      ignoreObject: sky.dome,
      standing: () => ({ position: [player.x, player.y, player.z], view: "first" }),
      links: () => ({
        openUrl: new URL(afterlightHref(player, hero?.id ?? null), location.href).href,
        inspectUrl: new URL(baseHref(player, hero?.id ?? null), location.href).href,
      }),
      resetInput,
      draw: () => pipeline.render(scene, camera, { time: performance.now() / 1000, dt: 1 / 60 }),
      // Give the mouse back while a note is being marked and written.
      onBusyChange: (busy) => { if (busy && document.pointerLockElement) document.exitPointerLock(); },
    });
    notes.setEnabled(mode === "play");
  }
  window.addEventListener("resize", refit);

  // ---------- walking from one build to the next ----------
  const veil = $("veil");
  let moving = false;
  let veilAt = 0;
  const pause = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
  /** Fade out, do something out of sight, fade back in. The walk stands still meanwhile. */
  const behindVeil = async (label: string, work: () => Promise<void> | void): Promise<void> => {
    if (moving) return;
    moving = true;
    veilAt = performance.now();
    veil.textContent = label;
    veil.classList.add("on");
    try {
      await pause(200);
      await work();
    } finally {
      moving = false;
      veil.classList.remove("on");
    }
  };
  const enter = (to: RegionId, place: () => void, fail?: () => void, sameGround = false): Promise<void> =>
    behindVeil(builds[to] ? "" : "Opening " + REGIONS[to].name, async () => {
      let next: Build;
      try {
        const first = !builds[to];
        next = await load(to);
        if (first) sound.add(next.emitters);
      } catch (error) {
        console.warn("Could not open " + to, error);
        fail?.();
        showToast("Could not open " + REGIONS[to].name + ". Check your connection");
        return;
      }
      if (sameGround && !accepts(next, player.x, player.z)) {
        if (next !== world) {
          next.base?.leave();
          scene.remove(next.group);
        }
        return;
      }
      // Keep the current families alive if the destination failed to open.
      if (next !== world) world.base?.leave();
      scene.remove(world.group);
      scene.add(next.group);
      world = next;
      region = to;
      hero = start(); // links and notes made here reopen this build
      nearNorthPool = false;
      x3ShadowZone = 0;
      pipeline.glareWorld = null;
      pipeline.glareAmt = 0;
      pipeline.setAirBoxes(world.airs);
      applyTime(); // refits the shadow, and leaves Picasso's warm sky behind
      place();
      updateSections(true);
      player.apply(camera, 0, 0);
      await renderer.compileAsync(scene, camera);
      renderer.shadowMap.needsUpdate = true;
    });
  const face = (x: number, z: number) => player.teleport(x, z, (player.yaw * 180) / Math.PI, (player.pitch * 180) / Math.PI);
  const walkOver = (): void => {
    if (moving) return;
    const { x, z } = player;
    const step = crossing(region, x, z);
    if (step) {
      if (world.walkable(...step.spot)) void enter(step.to, () => face(...step.spot), () => face(...step.back));
    } else {
      const to = world.transfer?.(x, z);
      if (to && (!builds[to] || accepts(builds[to], x, z))) void enter(to, () => face(x, z), undefined, true);
    }
  };

  // ---------- loop ----------
  const boundary = mountBoundary(scene, location.search, params.hud);
  const zoom = params.hud && replay.get("zoom") === "1"
    ? await import("./overview").then(m => m.mountZoom(renderer, player, () => mode === "play" ? pauseForMap() : undefined))
      .catch(() => showToast("Zoom trial unavailable"))
    : undefined;
  let last = performance.now();
  let frames = 0;
  let fps = 0;
  let fpsT = 0;
  let fpsN = 0;
  let lastPlace = "";
  let placeT = 0;
  const api = {
    camera, pipeline, scene, store, player, frames: 0, fps: 0, openPanel, goHero, updateSections,
    get world() { return world; },
    get region() { return region; },
    get moving() { return moving; },
    builds: () => builds,
  };
  (window as unknown as { __pilot: unknown }).__pilot = api;
  const loop = (now: number): void => {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    if (mode === "map" || (moving && veil.classList.contains("on") && now - veilAt > 200)) {
      zoom?.overview(now);
      requestAnimationFrame(loop);
      return;
    }
    const t = now / 1000;
    G.uTime.value = t;
    const s = store.value;
    G.uBounce.value += ((s.bounce ? 1 : 0) - G.uBounce.value) * Math.min(1, dt * 6);
    torch.intensity = s.flashlight ? 14 : 0;
    if (moving) {
      player.speed = 0;
    } else if (mode === "play" && !frozen && !boundary?.held) {
      const k = (c: string) => (keys.has(c) ? 1 : 0);
      inp.move.set(k("KeyD") - k("KeyA") + stick.x, k("KeyW") + k("ArrowUp") - k("KeyS") - k("ArrowDown") - stick.y);
      inp.lookDX += (k("ArrowRight") - k("ArrowLeft")) * dt * 1.8;
      inp.run = keys.has("ShiftLeft") || keys.has("ShiftRight") || touchRun || Math.hypot(stick.x, stick.y) > 0.95;
      inp.crouch = crouchToggle;
      player.update(dt, inp, s.motion);
      walkOver();
    } else if (mode === "title") {
      inp.lookDX = Math.sin(t * 0.15) * 0.0006;
      inp.lookDY = 0;
      inp.move.set(0, 0);
      player.update(dt, inp, s.motion);
    }
    inp.lookDX = 0;
    inp.lookDY = 0;
    player.apply(camera, frozen ? 0 : s.motion, t);
    boundary?.aim(camera);
    updateSections();
    sky.follow(camera);
    sound.update(camera.position.x, camera.position.y, camera.position.z, player.yaw, world.coverAt(player.x, player.z), t);
    if (coverage) coverage(s.coverage === true && mode !== "title", player.x, player.z);
    if (mode === "play" && params.hud) {
      const pn = REGIONS[region].place ?? placeName(player.x, player.z);
      if (pn !== lastPlace) {
        lastPlace = pn;
        placeT = t;
        $("place").textContent = pn;
      }
      $("place").style.opacity = t - placeT < 3.5 ? "1" : "0";
    }
    world.motes.group.visible = s.shafts;
    world.motes.bind(sun, pipeline.height / (2 * Math.tan((camera.fov * Math.PI) / 360)));
    if (zoom) renderer.info.reset();
    pipeline.render(scene, camera, { time: t, dt });
    zoom?.walk(now);
    frames++;
    fpsN++;
    fpsT += dt;
    if (fpsT > 1) {
      fps = fpsN / fpsT;
      fpsN = 0;
      fpsT = 0;
    }
    api.frames = frames;
    api.fps = Math.round(fps);
    requestAnimationFrame(loop);
  };
  player.onStep = (spd) => sound.step(world.surfaceAt(player.x, player.z), spd, inp.crouch);
  requestAnimationFrame(loop);
}

boot().catch((e) => fatal(String(e && (e as Error).message ? (e as Error).message : e)));
