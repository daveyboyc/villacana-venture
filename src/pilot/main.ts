import * as THREE from "three";
import "./ui/pilot.css";
import { BOUNDS, HEROES, findHero } from "./area";
import { IS_TOUCH, PRESETS, readParams } from "./config";
import { G } from "./render/globals";
import { Pipeline } from "./render/renderer";
import { Sky, applyLook, LOOKS, type SkyState } from "./render/sky";
import { fitSunShadow, installPCSS } from "./render/shadows";
import { SettingsStore } from "./settings";
import { buildWorld, type World } from "./scene/world";

installPCSS();

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

function setLoader(p: number, text: string): void {
  $("loader-bar").style.width = `${Math.round(p * 100)}%`;
  $("loader-text").textContent = text;
}

function fatal(msg: string): void {
  const f = $("fatal");
  f.hidden = false;
  f.innerHTML = `<div><h2>The pilot cannot start</h2><p>${msg}</p></div>`;
  $("loader").hidden = true;
}

const frameWait = () => new Promise<void>((r) => requestAnimationFrame(() => r()));

async function boot(): Promise<void> {
  const params = readParams();
  if (IS_TOUCH) document.body.classList.add("touch");
  const canvas = $<HTMLCanvasElement>("view");
  const store = new SettingsStore(params.time ? { time: params.time } : {});
  if (params.quality) store.value.quality = params.quality;
  else if (IS_TOUCH && !localStorage.getItem("villacana-pilot-settings-v1")) store.value.quality = SettingsStore.defaultQuality(true);

  let pipeline: Pipeline;
  try {
    pipeline = new Pipeline(canvas, () => store.value);
  } catch (e) {
    fatal(`WebGL 2 is required. ${(e as Error).message}`);
    return;
  }
  if (!pipeline.caps.webgl2 || !pipeline.caps.halfFloat) {
    fatal("This browser lacks WebGL 2 with half-float render targets.");
    return;
  }
  pipeline.debug = params.debug;
  const renderer = pipeline.renderer;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, 16 / 9, 0.06, 320);

  setLoader(0.05, "Lighting the sky");
  const sky = new Sky(renderer);
  scene.add(sky.dome);
  const sun = new THREE.DirectionalLight(0xffffff, 1);
  sun.castShadow = true;
  scene.add(sun, sun.target);
  pipeline.sun = sun;

  let skyState: SkyState = applyLook(store.value.time);
  const applyTime = (): void => {
    skyState = applyLook(store.value.time);
    sun.color.copy(skyState.colour);
    sun.intensity = G.uSunIntensity.value;
    pipeline.sunColor.copy(skyState.colour).multiplyScalar(G.uSunIntensity.value / 7);
    fitSunShadow(sun, skyState.dir, PRESETS[store.value.quality].shadowSize);
    renderer.shadowMap.needsUpdate = true;
    sky.refreshEnvironment(scene);
  };

  const q = PRESETS[store.value.quality];
  pipeline.setQuality(q);
  const dpr = Math.min(window.devicePixelRatio || 1, IS_TOUCH ? 2 : 2.5);
  const size = () => (params.w && params.h ? ([params.w, params.h] as const) : ([window.innerWidth, window.innerHeight] as const));
  const [cw, ch] = size();
  pipeline.fit(cw, ch, params.w ? 1 : dpr);
  applyTime();

  setLoader(0.2, "Building the lane");
  await frameWait();
  const world: World = await buildWorld(scene, (p, t) => setLoader(0.2 + 0.7 * p, t), q);
  void world;

  const hero = findHero(params.cam) ?? HEROES[0];
  camera.position.set(hero.x, hero.y ?? 1.6, hero.z);
  camera.rotation.order = "YXZ";
  camera.rotation.set((hero.pitch * Math.PI) / 180, -(hero.yaw * Math.PI) / 180, 0);
  camera.fov = hero.fov;
  camera.aspect = cw / ch;
  camera.updateProjectionMatrix();

  setLoader(0.95, "Compiling shaders");
  await renderer.compileAsync(scene, camera);
  setLoader(1, "Ready");
  $("loader").hidden = true;
  void LOOKS;
  void BOUNDS;

  let last = performance.now();
  const loop = (now: number): void => {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    G.uTime.value = now / 1000;
    sky.follow(camera);
    pipeline.render(scene, camera, { time: now / 1000, dt });
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
  (window as unknown as { __pilot: unknown }).__pilot = { camera, pipeline, scene, store };
}

boot().catch((e) => fatal(String(e && (e as Error).message ? (e as Error).message : e)));
