import * as THREE from "three";
import "./ui/pilot.css";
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
import {
  MAIN_PARKING_RING,
  NORTH_ENTRANCE_RING,
  X3_CARPARK_SHADOW,
  X3_SOUTH_SHADOW,
  serviceLocal,
} from "./areas/X3/plan";
import { findX3View, x3Views } from "./areas/X3/views";
import { pointInPoly } from "./util/geom";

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

async function boot(): Promise<void> {
  const params = readParams();
  const coast = coastViews.find(h => h.id === params.cam?.toUpperCase());
  const eva = evaViews.find(h => h.id === params.cam?.toUpperCase());
  const jorge = jorgeViews.find(h => h.id === params.cam?.toUpperCase());
  const START = eva ? evaViews[0] : jorge ? jorgeViews[0] : coast ? coastViews[0] : HEROES[0];
  // P2 and J2 use standard Three materials, without the pilot-only shader hooks.
  if (!eva && !coast && !jorge) installPCSS();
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

  let heroShafts = START.shafts ?? 1;
  let heroWarm = START.warm ?? 0;
  // The old all-lanes fit projects several chair legs onto one texel.
  // Include the surrounding two-storey casters for both sun directions.
  const poolBounds = { x0:-203, x1:-137, z0:-4, z1:47 };
  let nearNorthPool = false;
  let x3ShadowZone: 0 | 1 | 2 = 0;
  pipeline.viewEV = START.ev ?? 0;
  let skyState: SkyState = applyLook(store.value.time);
  const shadowBounds = () =>
    eva
      ? evaBounds
      : jorge
      ? jorgeBounds
      : coast
      ? coastBounds
      : nearNorthPool
      ? poolBounds
      : x3ShadowZone === 1
      ? X3_CARPARK_SHADOW
      : x3ShadowZone === 2
      ? X3_SOUTH_SHADOW
      : undefined;
  const wantSkyWarm = () => (x3ShadowZone > 0 && store.value.time === "golden" ? 0.85 : heroWarm);
  const applyTime = (): void => {
    G.uSkyWarm.value = wantSkyWarm();
    skyState = applyLook(store.value.time);
    sun.color.copy(skyState.colour);
    sun.intensity = G.uSunIntensity.value;
    pipeline.sunColor.copy(skyState.colour).multiplyScalar(G.uSunIntensity.value / 7);
    pipeline.shaftGain = (store.value.time === "golden" ? 3.45 : 1.0) * heroShafts;
    pipeline.flare = store.value.time === "midday" ? 0.5 : 1;
    fitSunShadow(sun, skyState.dir, PRESETS[store.value.quality].shadowSize, shadowBounds());
    renderer.shadowMap.needsUpdate = true;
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

  setLoader(0.15, eva ? "Building Eva and Teodoro" : jorge ? "Building Calle Jorge" : coast ? "Building the Paseo" : "Building Calle Elena");
  await frameWait();
  // Decode the single photographed plant alongside world construction.
  const banana = eva || jorge || coast ? null : miguelBanana().catch((error) => {
    console.warn("Miguel banana unavailable", error);
    return null;
  });
  const world: Omit<World, "arch" | "mats"> = eva
    ? await (await import("./areas/E2")).buildEva(scene)
    : jorge
    ? await (await import("./areas/J2")).buildJorge(scene)
    : coast
    ? await (await import("./areas/P2")).buildCoast(scene)
    : await buildWorld(scene, (p, t) => setLoader(0.15 + 0.7 * p, t), q);
  const plant = await banana;
  if (plant) world.group.getObjectByName("W1")?.add(plant);
  pipeline.setAirBoxes(world.airs);
  renderer.shadowMap.needsUpdate = true;

  const player = new Player({ walkable: world.walkable, groundY: world.groundY });
  function updateSections(direct = false) {
    const inX3 =
      !eva &&
      !jorge &&
      !coast &&
      (x3ShadowZone > 0
        ? player.x > -103 || player.z < -15
        : player.x > -95 || player.z < -25);
    const wantZone: 0 | 1 | 2 = !inX3
      ? 0
      : x3ShadowZone === 2
      ? player.z > 22 && player.x > -48
        ? 2
        : 1
      : player.z > 28 && player.x > -42
      ? 2
      : 1;
    // Keep the same projection through the gate and on both sides of
    // the fork. Hysteresis prevents repeated map rebuilds at a boundary.
    const pad = nearNorthPool ? 3 : 0;
    const pool = !eva && !jorge && !coast && !inX3 &&
      player.x > -195-pad && player.x < -143+pad && player.z > 1-pad && player.z < 37+pad;
    if (wantZone !== x3ShadowZone || pool !== nearNorthPool) {
      nearNorthPool = pool;
      const prevInX3 = x3ShadowZone > 0;
      x3ShadowZone = wantZone;
      if (prevInX3 !== (wantZone > 0) && G.uSkyWarm.value !== wantSkyWarm()) {
        applyTime();
      } else {
        fitSunShadow(sun, skyState.dir, PRESETS[store.value.quality].shadowSize, shadowBounds());
        renderer.shadowMap.needsUpdate = true;
      }
    }
    if (world.sections?.update(player.x, player.z, direct)) renderer.shadowMap.needsUpdate = true;
  }
  const sound = new Soundscape(world.emitters);
  sound.setEnabled(store.value.sound);
  const hero = eva ?? jorge ?? coast ?? findHero(params.cam) ?? findX3View(params.cam);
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
  goHero(hero ?? START, !!hero);
  player.apply(camera, 0, 0);

  setLoader(0.92, "Compiling shaders");
  await renderer.compileAsync(scene, camera);
  setLoader(1, "Ready");
  $("loader").hidden = true;

  // ---------- state, input ----------
  type Mode = "title" | "play" | "pause";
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
  const setMode = (m: Mode) => {
    mode = m;
    title.hidden = m !== "title";
    hud.hidden = m === "title" || !params.hud;
    panel.hidden = m !== "pause";
    if (m !== "play" && document.pointerLockElement) document.exitPointerLock();
  };
  setMode(mode);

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
    goHero(START);
    setMode("play");
    lock();
    showToast(eva ? "Back at the Eva lawn" : jorge ? "Back at the Jorge bench" : coast ? "Back at the Dalí gate" : "Back at the walkway steps");
  });
  document.addEventListener("pointerlockchange", () => {
    if (!document.pointerLockElement && mode === "play" && !IS_TOUCH) setMode("pause");
  });
  canvas.addEventListener("click", () => {
    if (mode === "play" && !document.pointerLockElement) lock();
  });
  window.addEventListener("keydown", (e) => {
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
  const toggles: [string, keyof Settings][] = [["t-bounce", "bounce"], ["t-shafts", "shafts"], ["t-reflections", "reflections"], ["t-flashlight", "flashlight"], ["t-sound", "sound"], ["t-grain", "grain"]];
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
      // Until D2 connects the areas, switch scenes only by explicit camera selection.
      if (evaViews.includes(h) !== !!eva || coastViews.includes(h) !== !!coast || jorgeViews.includes(h) !== !!jorge) {
        const url = new URL(location.href);
        url.searchParams.set("cam", h.id);
        location.assign(url);
        return;
      }
      goHero(h);
      setMode("play");
      lock();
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
  window.addEventListener("resize", refit);

  // ---------- loop ----------
  let last = performance.now();
  let frames = 0;
  let fps = 0;
  let fpsT = 0;
  let fpsN = 0;
  let lastPlace = "";
  let placeT = 0;
  const api = { camera, pipeline, scene, store, world, player, frames: 0, fps: 0, openPanel, goHero, updateSections };
  (window as unknown as { __pilot: unknown }).__pilot = api;
  const loop = (now: number): void => {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    const t = now / 1000;
    G.uTime.value = t;
    const s = store.value;
    G.uBounce.value += ((s.bounce ? 1 : 0) - G.uBounce.value) * Math.min(1, dt * 6);
    torch.intensity = s.flashlight ? 14 : 0;
    if (mode === "play" && !frozen) {
      const k = (c: string) => (keys.has(c) ? 1 : 0);
      inp.move.set(k("KeyD") - k("KeyA") + stick.x, k("KeyW") + k("ArrowUp") - k("KeyS") - k("ArrowDown") - stick.y);
      inp.lookDX += (k("ArrowRight") - k("ArrowLeft")) * dt * 1.8;
      inp.run = keys.has("ShiftLeft") || keys.has("ShiftRight") || touchRun || Math.hypot(stick.x, stick.y) > 0.95;
      inp.crouch = crouchToggle;
      player.update(dt, inp, s.motion);
    } else if (mode === "title") {
      inp.lookDX = Math.sin(t * 0.15) * 0.0006;
      inp.lookDY = 0;
      inp.move.set(0, 0);
      player.update(dt, inp, s.motion);
    }
    inp.lookDX = 0;
    inp.lookDY = 0;
    player.apply(camera, frozen ? 0 : s.motion, t);
    updateSections();
    sky.follow(camera);
    sound.update(camera.position.x, camera.position.y, camera.position.z, player.yaw, world.coverAt(player.x, player.z), t);
    if (mode === "play" && params.hud) {
      const pn = eva ? "Eva · Teodoro · provisional" : jorge ? "Jorge · provisional" : coast ? "Paseo · provisional" : placeName(player.x, player.z);
      if (pn !== lastPlace) {
        lastPlace = pn;
        placeT = t;
        $("place").textContent = pn;
      }
      $("place").style.opacity = t - placeT < 3.5 ? "1" : "0";
    }
    world.motes.group.visible = s.shafts;
    world.motes.bind(sun, pipeline.height / (2 * Math.tan((camera.fov * Math.PI) / 360)));
    pipeline.render(scene, camera, { time: t, dt });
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
