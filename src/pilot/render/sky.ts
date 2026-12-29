import * as THREE from "three";
import { G } from "./globals";
import { LAT, LON } from "../area";
import { sunColour, sunPosition, sunVector, type SunPos } from "../util/solar";
import type { TimePreset } from "../config";

export interface SkyLook {
  when: string;
  horizon: [number, number, number];
  /** colour about 20 degrees up: keeps the warm-to-blue blend luminous instead of greying it */
  mid: [number, number, number];
  zenith: [number, number, number];
  glow: [number, number, number];
  ground: [number, number, number];
  /** multiplier on direct sun irradiance */
  sunPower: number;
  /** art-directed sun position (degrees) overriding the date */
  el?: number;
  az?: number;
  label: string;
}

/** Baked moments. Golden hour is 10 Oct 2026 19:10 CEST (elevation about 7.3 deg, azimuth about 256 deg). */
export const LOOKS: Record<TimePreset, SkyLook> = {
  golden: {
    when: "2026-10-10T17:10:00Z",
    label: "Golden hour",
    horizon: [1.0, 0.6, 0.3],
    mid: [0.36, 0.66, 1.0],
    zenith: [0.05, 0.3, 0.92],
    glow: [1.0, 0.52, 0.2],
    ground: [0.22, 0.15, 0.11],
    sunPower: 8.5,
    // low sun lined up with the Calle Elena walkway (axis 240 deg) so it rakes through the west arch
    el: 7.5,
    az: 241,
  },
  afternoon: {
    when: "2026-09-20T15:30:00Z",
    label: "Late afternoon",
    horizon: [0.98, 0.84, 0.66],
    mid: [0.6, 0.74, 0.95],
    zenith: [0.2, 0.42, 0.95],
    glow: [1.0, 0.72, 0.4],
    ground: [0.3, 0.24, 0.18],
    sunPower: 9.5,
  },
  midday: {
    when: "2026-10-10T11:00:00Z",
    label: "Photo light (midday)",
    horizon: [0.72, 0.84, 0.98],
    mid: [0.5, 0.68, 0.98],
    zenith: [0.2, 0.4, 0.88],
    glow: [1.0, 0.92, 0.78],
    ground: [0.34, 0.3, 0.25],
    sunPower: 11.0,
  },
};

/** URL overrides (?el=&az=) for lighting studies. */
export const SUN_OVERRIDE = { el: NaN, az: NaN };
/** Art-directed sun for the current photo view (set by the hero camera; NaN = use the look's own). */
export const HERO_SUN = { el: NaN, az: NaN };

export interface SkyState {
  preset: TimePreset;
  sun: SunPos;
  dir: THREE.Vector3;
  colour: THREE.Color;
}

export function applyLook(preset: TimePreset): SkyState {
  const look = LOOKS[preset];
  const sun = sunPosition(new Date(look.when), LAT, LON);
  if (look.el !== undefined && look.az !== undefined) {
    sun.elevation = look.el;
    sun.azimuth = look.az;
  }
  if (preset === "golden" && Number.isFinite(HERO_SUN.el) && Number.isFinite(HERO_SUN.az)) {
    sun.elevation = HERO_SUN.el;
    sun.azimuth = HERO_SUN.az;
  }
  if (Number.isFinite(SUN_OVERRIDE.el)) sun.elevation = SUN_OVERRIDE.el;
  if (Number.isFinite(SUN_OVERRIDE.az)) sun.azimuth = SUN_OVERRIDE.az;
  const v = sunVector(sun);
  const dir = new THREE.Vector3(v[0], v[1], v[2]).normalize();
  // golden hour keeps its amber even when a view lifts the sun a little for beams through openings
  // a warm (true golden-hour) view takes the deeper amber of a sun a few degrees lower still
  const c = sunColour(preset === "golden" ? Math.min(sun.elevation, G.uSkyWarm.value > 0 ? 5.5 : 8.5) : sun.elevation);
  const colour = new THREE.Color(c[0], c[1], c[2]);
  G.uSunDir.value.copy(dir);
  G.uSunColor.value.copy(colour);
  G.uSunIntensity.value = look.sunPower * (0.55 + 0.45 * Math.min(1, Math.sin((sun.elevation * Math.PI) / 180) * 3));
  G.uSkyHorizon.value.setRGB(...look.horizon);
  G.uSkyMid.value.setRGB(...look.mid);
  G.uSkyZenith.value.setRGB(...look.zenith);
  G.uSkyGlow.value.setRGB(...look.glow);
  G.uSkyGround.value.setRGB(...look.ground);
  return { preset, sun, dir, colour };
}

/** GLSL shared by the dome, the cube capture and (mirrored in TS below) the GI bake. */
export const SKY_GLSL = /* glsl */ `
uniform float uSkyWarm;
uniform vec3 uSunDir; uniform vec3 uSkyHorizon; uniform vec3 uSkyMid; uniform vec3 uSkyZenith; uniform vec3 uSkyGlow; uniform vec3 uSkyGround;
vec3 skyRad(vec3 d) {
  float mu = max(dot(d, uSunDir), 0.0);
  float up = clamp(d.y, 0.0, 1.0);
  // three stops so the amber horizon passes through a luminous pale band into clear azure (never a grey-purple blend)
  vec2 sxz = normalize(uSunDir.xz + 1e-4);
  vec2 dxz = normalize(d.xz + 1e-4);
  float toward = dot(sxz, dxz) * 0.5 + 0.5;
  // away from the sun the horizon is a softer peach-gold; toward it a glowing amber. Never pink.
  vec3 hor = mix(uSkyHorizon * vec3(1.05, 1.08, 1.0), uSkyHorizon * 1.12, toward);
  // true golden hour: the whole horizon glows amber-orange, even away from the sun
  hor = mix(hor, uSkyHorizon * vec3(1.15, 0.98, 0.82), uSkyWarm * (1.0 - toward) * 0.8);
  // pale gold band just above the horizon: orange -> gold -> cyan-azure passes through no grey/lavender blend
  vec3 gold = mix(hor, vec3(1.0, 0.9, 0.62) * max(max(hor.r, hor.g), 0.6), 0.55);
  vec3 col = mix(hor, gold, smoothstep(0.0, 0.06 + 0.07 * uSkyWarm, up) * (1.0 - 0.35 * uSkyWarm));
  col = mix(col, uSkyMid, smoothstep(0.04 + 0.1 * uSkyWarm, 0.3 + 0.12 * uSkyWarm, up));
  col = mix(col, uSkyZenith, smoothstep(0.22 - 0.04 * uSkyWarm, 0.9 - 0.25 * uSkyWarm, up));
  float lowSky = 1.0 - 0.55 * clamp(d.y * 2.5, 0.0, 1.0);
  col += uSkyGlow * (pow(mu, 4.0) * 0.45 + pow(mu, 32.0) * 1.4 + pow(mu, 400.0) * 4.0) * lowSky;
  col = mix(col, uSkyGround, smoothstep(0.0, -0.1, d.y));
  return col;
}`;

/** TypeScript mirror of skyRad for the CPU probe bake. */
export function skyRadCPU(d: [number, number, number], look: SkyLook, sunDir: THREE.Vector3, out: [number, number, number]): void {
  const mu = Math.max(d[0] * sunDir.x + d[1] * sunDir.y + d[2] * sunDir.z, 0);
  const up = Math.min(Math.max(d[1], 0), 1);
  const ss = (a: number, b: number, x: number) => {
    const k = Math.min(Math.max((x - a) / (b - a), 0), 1);
    return k * k * (3 - 2 * k);
  };
  const t1 = ss(0.04, 0.3, up);
  const t2 = ss(0.22, 0.9, up);
  const lowSky = 1 - 0.55 * Math.min(Math.max(d[1] * 2.5, 0), 1);
  const g = (Math.pow(mu, 4) * 0.45 + Math.pow(mu, 32) * 1.4 + Math.pow(mu, 400) * 4) * lowSky;
  const gt = (() => {
    const x = Math.min(Math.max(d[1] / -0.1, 0), 1);
    return x * x * (3 - 2 * x);
  })();
  for (let i = 0; i < 3; i++) {
    let c = look.horizon[i] * (1 - t1) + look.mid[i] * t1;
    c = c * (1 - t2) + look.zenith[i] * t2 + look.glow[i] * g;
    c = c * (1 - gt) + look.ground[i] * gt;
    out[i] = c;
  }
}

const DOME_VERT = /* glsl */ `
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`;

const DOME_FRAG = /* glsl */ `
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${SKY_GLSL}
float h1(float x){ return fract(sin(x*127.1)*43758.5453); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
float ridge(float a){
  float s = 0.0; float amp = 1.0;
  for(int i=0;i<4;i++){ float f = pow(2.0, float(i)) * 3.0; s += amp * (sin(a*f + h1(float(i))*6.28) * 0.5 + 0.5); amp *= 0.5; }
  return s;
}
void main(){
  vec3 d = normalize(vDir);
  vec3 col = skyRad(d) * uSkyGain;
  #ifdef MRT
    // the open sky keeps a luminous, saturated blue on screen however hard the iris closes for a sunlit floor
    float ev = max(texture2D(uExpTex, vec2(0.5)).r, 1e-3);
    float zl = luma(uSkyZenith * uSkyGain);
    col *= clamp(0.42 / (ev * zl), 0.85, 1.35);
  #endif
  float mu = dot(d, uSunDir);
  #ifdef DISC
    float disc = smoothstep(0.99996, 0.999985, mu);
    col += uSunColor * (disc * uDisc + pow(max(mu, 0.0), 900.0) * 3.0);
  #endif
  #ifdef ENVCOOL
    // the light that fills the shade comes mostly from the open blue sky: cool and desaturate the capture
    float el0 = luma(col);
    col = mix(col, vec3(el0) * vec3(0.82, 0.95, 1.2), 0.55 * (1.0 - 0.75 * uSkyWarm));
    col *= mix(vec3(1.0), vec3(1.1, 0.98, 0.84), uSkyWarm);
  #endif
  #ifdef MOUNTAINS
    float az = atan(d.x, -d.z);
    float r = 0.018 + 0.055 * ridge(az) * (0.4 + 0.6 * smoothstep(-1.0, 0.0, -d.z));
    float rim = smoothstep(r, r - 0.012, d.y) * step(0.0, d.y + 0.01);
    vec3 haze = mix(uSkyHorizon, uSkyZenith, 0.25) * 0.72;
    col = mix(col, haze * vec3(0.8, 0.82, 0.92), rim * 0.82);
  #endif
  gl_FragColor = vec4(col, 1.0);
  #ifdef MRT
    gNormal = vec4(0.0);
  #endif
}`;

export function makeDomeMaterial(mrt: boolean, disc: boolean): THREE.ShaderMaterial {
  const defines: Record<string, string> = {};
  if (mrt) defines.MRT = "1";
  else defines.ENVCOOL = "1";
  if (disc) {
    defines.DISC = "1";
    defines.MOUNTAINS = "1";
  }
  const frag = mrt ? DOME_FRAG : DOME_FRAG.replace("layout(location = 1) out highp vec4 gNormal;", "");
  return new THREE.ShaderMaterial({
    vertexShader: DOME_VERT,
    fragmentShader: frag,
    defines,
    uniforms: {
      uSunDir: G.uSunDir,
      uSunColor: G.uSunColor,
      uSkyHorizon: G.uSkyHorizon,
      uSkyMid: G.uSkyMid,
      uSkyGain: mrt ? G.uSkyGain : { value: 1 },
      uExpTex: G.uExpTex,
      uSkyZenith: G.uSkyZenith,
      uSkyGlow: G.uSkyGlow,
      uSkyGround: G.uSkyGround,
      uSkyWarm: G.uSkyWarm,
      uDisc: { value: 60 },
    },
    side: THREE.BackSide,
    depthWrite: false,
    depthTest: false,
    toneMapped: false,
  });
}

/** Sky dome following the camera plus a cube capture for the image-based lighting. */
export class Sky {
  dome: THREE.Mesh;
  private cubeRT: THREE.WebGLCubeRenderTarget;
  private cubeCam: THREE.CubeCamera;
  private capScene = new THREE.Scene();
  private pmrem: THREE.PMREMGenerator;
  envRT: THREE.WebGLRenderTarget | null = null;

  constructor(private renderer: THREE.WebGLRenderer) {
    const geo = new THREE.IcosahedronGeometry(1, 3);
    this.dome = new THREE.Mesh(geo, makeDomeMaterial(true, true));
    this.dome.renderOrder = -1000;
    this.dome.frustumCulled = false;
    const cap = new THREE.Mesh(geo, makeDomeMaterial(false, false));
    cap.frustumCulled = false;
    this.capScene.add(cap);
    this.cubeRT = new THREE.WebGLCubeRenderTarget(128, { type: THREE.HalfFloatType, generateMipmaps: false });
    this.cubeCam = new THREE.CubeCamera(0.1, 10, this.cubeRT);
    this.pmrem = new THREE.PMREMGenerator(renderer);
  }

  /** Re-capture the sky into the PMREM environment (after the look changes). */
  refreshEnvironment(scene: THREE.Scene): void {
    this.cubeCam.update(this.renderer, this.capScene);
    const rt = this.pmrem.fromCubemap(this.cubeRT.texture);
    if (this.envRT) this.envRT.dispose();
    this.envRT = rt;
    scene.environment = rt.texture;
  }

  follow(camera: THREE.Camera): void {
    this.dome.position.copy(camera.position);
    this.dome.scale.setScalar(100);
  }
}
