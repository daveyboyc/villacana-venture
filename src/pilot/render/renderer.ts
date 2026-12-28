import * as THREE from "three";
import { PRESETS, type QualityPreset, type Settings } from "../config";
import { AOPass } from "./post/ao";
import { BloomPass } from "./post/bloom";
import { CompositePass } from "./post/composite";
import { ExposurePass } from "./post/exposure";
import { makePass, runPass } from "./post/fullscreen";
import { ShaftPass, type AirBox } from "./post/shafts";
import { SSRPass } from "./post/ssr";
import { inspectionPass } from "./inspection";
import { G } from "./globals";

export interface FrameParams {
  time: number;
  dt: number;
}

export interface Caps {
  webgl2: boolean;
  halfFloat: boolean;
  msaa: number;
  maxSamples: number;
}

const DEBUG_FRAG = /* glsl */ `
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;

/** Scene pass into an MRT half-float target, then AO, shafts, SSR, merge, bloom, exposure and the lens composite. */
export class Pipeline {
  renderer: THREE.WebGLRenderer;
  sceneRT!: THREE.WebGLRenderTarget;
  width = 2;
  height = 2;
  preset: QualityPreset = PRESETS.balanced;
  caps: Caps;
  private ao: AOPass | null = null;
  private shafts: ShaftPass | null = null;
  private ssr: SSRPass | null = null;
  private bloom!: BloomPass;
  private exposure = new ExposurePass();
  private comp!: CompositePass;
  private debugMat = makePass(DEBUG_FRAG, { tSrc: { value: null }, uMode: { value: 0 }, uScale: { value: 1 } });
  airs: AirBox[] = [];
  sun: THREE.DirectionalLight | null = null;
  sunColor = new THREE.Color(1, 1, 1);
  shaftGain = 1;
  flare = 1;
  /** world point of an art-directed glare (sunlit stonework) and its strength; null = none */
  glareWorld: THREE.Vector3 | null = null;
  glareAmt = 0;
  private glareV = new THREE.Vector3();
  /** warm aerial haze for open golden-hour views: density per metre at full warmth, colour as a multiple of the sun */
  hazeDensity = 0.03;
  hazeScale = 1.1;
  private setMergeHaze(): void {
    const w = G.uSkyWarm.value;
    const k = this.hazeScale;
    this.comp.setHaze(this.sunColor.r * k, this.sunColor.g * k * 0.8, this.sunColor.b * k * 0.5, w > 0 ? this.hazeDensity * w : 0);
  }
  private courtEnabled(s: Settings): boolean {
    return s.time === "midday" && s.tone === "filmic" && this.fixedExposure === null;
  }
  preRender: Array<(r: THREE.WebGLRenderer, scene: THREE.Scene, cam: THREE.PerspectiveCamera) => void> = [];
  view: "finished" | "clay" | "material" = "finished";
  private inspection = inspectionPass();
  debug: string | null = null;
  fixedExposure: number | null = null;
  /** per-view exposure bias (EV) added to the user's setting */
  viewEV = 0;
  private sunUV = new THREE.Vector3();
  private sunTmp = new THREE.Vector3();
  camera: THREE.PerspectiveCamera | null = null;

  constructor(canvas: HTMLCanvasElement, private settings: () => Settings) {
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance", stencil: false, alpha: false, preserveDrawingBuffer: false });
    this.renderer = renderer;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.shadowMap.autoUpdate = false;
    renderer.autoClear = true;
    renderer.setClearColor(0x000000, 1);
    const gl = renderer.getContext() as WebGL2RenderingContext;
    const isGL2 = typeof WebGL2RenderingContext !== "undefined" && gl instanceof WebGL2RenderingContext;
    this.caps = {
      webgl2: isGL2,
      halfFloat: !!gl.getExtension("EXT_color_buffer_half_float") || !!gl.getExtension("EXT_color_buffer_float"),
      msaa: 0,
      maxSamples: isGL2 ? (gl.getParameter(gl.MAX_SAMPLES) as number) : 0,
    };
  }

  setQuality(q: QualityPreset): void {
    this.preset = q;
    this.build();
  }

  /** Choose the internal resolution from the CSS size, the device pixel ratio and the preset's pixel cap. */
  fit(cssW: number, cssH: number, dpr: number, scaleExtra = 1): void {
    let w = cssW * dpr;
    let h = cssH * dpr;
    const cap = this.preset.maxPixels;
    const s = Math.min(1, Math.sqrt(cap / (w * h))) * scaleExtra;
    w = Math.max(2, Math.round(w * s));
    h = Math.max(2, Math.round(h * s));
    if (w === this.width && h === this.height && this.sceneRT) return;
    this.width = w;
    this.height = h;
    this.renderer.setPixelRatio(1);
    this.renderer.setSize(w, h, false);
    this.build();
  }

  private build(): void {
    const w = this.width;
    const h = this.height;
    const p = this.preset;
    const samples = Math.min(p.msaa, this.caps.maxSamples);
    this.caps.msaa = samples;
    this.sceneRT?.dispose();
    const depth = new THREE.DepthTexture(w, h);
    depth.type = THREE.UnsignedIntType;
    this.sceneRT = new THREE.WebGLRenderTarget(w, h, {
      type: THREE.HalfFloatType,
      format: THREE.RGBAFormat,
      count: 2,
      samples,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: true,
      depthTexture: depth,
      generateMipmaps: false,
    });
    this.sceneRT.textures[0].name = "hdr";
    this.sceneRT.textures[1].name = "gbuf";
    // The G-buffer is read with nearest-style semantics; linear filtering of oct-encoded normals is harmless at texel centres.
    const half = (s: number) => [Math.max(2, Math.round(w * s)), Math.max(2, Math.round(h * s))] as const;
    this.ao?.dispose();
    this.ao = null;
    if (p.gtao !== "off") {
      const [aw, ah] = half(p.gtao === "half" ? 0.5 : 1);
      this.ao = new AOPass(aw, ah);
    }
    this.shafts?.dispose();
    const [sw, sh] = half(p.rayScale);
    this.shafts = new ShaftPass(sw, sh, p.steps, this.airs);
    this.ssr?.dispose();
    this.ssr = null;
    if (p.ssr !== "off") {
      const [rw, rh] = half(p.ssr === "half" ? 0.5 : 1);
      this.ssr = new SSRPass(rw, rh, p.ssr === "full" ? 40 : 28);
    }
    if (!this.bloom) this.bloom = new BloomPass(w, h);
    else this.bloom.resize(w, h);
    if (!this.comp) this.comp = new CompositePass(w, h);
    else this.comp.resize(w, h);
    this.exposure.reset();
  }

  private shaftResV = new THREE.Vector2(1, 1);
  private shaftRes(): THREE.Vector2 {
    if (this.shafts) this.shaftResV.set(this.shafts.rt.width, this.shafts.rt.height);
    return this.shaftResV;
  }

  setAirBoxes(a: AirBox[]): void {
    this.airs = a;
    if (this.sceneRT) this.build();
  }

  /** Render one complete frame to the canvas. */
  render(scene: THREE.Scene, camera: THREE.PerspectiveCamera, f: FrameParams): void {
    const r = this.renderer;
    const s = this.settings();
    for (const hook of this.preRender) hook(r, scene, camera);
    this.camera = camera;
    G.uExpTex.value = this.exposure.texture;

    r.setRenderTarget(this.sceneRT);
    r.setClearColor(0x000000, 1);
    r.clear(true, true, true);
    G.uMaterialReview.value = this.view === "material";
    try {
      r.render(scene, camera);
    } finally {
      G.uMaterialReview.value = false;
    }

    const depth = this.sceneRT.depthTexture as THREE.Texture;
    const hdr = this.sceneRT.textures[0];
    const gbuf = this.sceneRT.textures[1];

    let aoTex: THREE.Texture | null = null;
    if (this.ao && s.ao) {
      this.ao.render(r, camera, depth, gbuf);
      aoTex = this.ao.rt.texture;
    }
    if (this.view !== "finished") {
      const u = this.inspection.uniforms;
      u.tSurface.value = hdr;
      u.tNormal.value = gbuf;
      u.tDepth.value = depth;
      u.tAO.value = aoTex;
      u.hasAO.value = !!aoTex;
      u.clay.value = this.view === "clay";
      runPass(r, this.inspection, null);
      return;
    }
    let shaftTex: THREE.Texture | null = null;
    if (this.shafts && s.shafts && this.sun) {
      if (this.shafts.render(r, camera, depth, this.sun, this.sunColor, this.shaftGain)) shaftTex = this.shafts.rt.texture;
    }
    let ssrTex: THREE.Texture | null = null;
    if (this.ssr && s.reflections) {
      this.ssr.render(r, camera, hdr, depth, gbuf);
      ssrTex = this.ssr.rt.texture;
    }
    this.setMergeHaze();
    this.comp.mergeInputs(r, hdr, gbuf, aoTex, shaftTex, ssrTex, depth, camera, this.shaftRes(), this.courtEnabled(s));
    this.finishFrom(this.comp.merged.texture, f, s);
    r.setRenderTarget(null);
  }

  /** Bloom, exposure and the lens composite from an HDR texture (used by the still accumulator too). */
  finishFrom(hdr: THREE.Texture, f: FrameParams, s: Settings): void {
    const r = this.renderer;
    this.bloom.render(r, hdr, this.width, this.height);
    this.exposure.render(r, this.comp.merged.texture, this.width, this.height, f.dt, this.sceneRT.textures[1]);
    if (this.debug) {
      const m = this.debugMat.uniforms;
      let tex: THREE.Texture = hdr;
      m.uMode.value = 0;
      if (this.debug === "ao" && this.ao) {
        tex = this.ao.rt.texture;
        m.uMode.value = 0;
      } else if (this.debug === "shafts" && this.shafts) {
        tex = this.shafts.rt.texture;
        m.uMode.value = 2;
        m.uScale.value = 1;
      } else if (this.debug === "g") {
        tex = this.sceneRT.textures[1];
        m.uMode.value = 2;
        m.uScale.value = 1;
      } else if (this.debug === "depth") {
        tex = this.sceneRT.depthTexture as THREE.Texture;
        m.uMode.value = 1;
      } else if (this.debug === "ssr" && this.ssr) {
        tex = this.ssr.rt.texture;
        m.uMode.value = 2;
      } else if (this.debug === "bloom") {
        tex = this.bloom.output;
        m.uMode.value = 2;
        m.uScale.value = 1;
      } else if (this.debug === "hdr") {
        tex = this.sceneRT.textures[0];
        m.uMode.value = 2;
        m.uScale.value = 0.3;
      }
      m.tSrc.value = tex;
      runPass(r, this.debugMat, null);
      return;
    }
    this.sunUV.set(0, 0, 0);
    if (this.sun && this.camera) {
      const dir = this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize();
      const p = dir.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);
      const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(this.camera.quaternion);
      if (fwd.dot(dir) > 0 && Math.abs(p.x) < 0.98 && Math.abs(p.y) < 0.98) this.sunUV.set(p.x * 0.5 + 0.5, p.y * 0.5 + 0.5, 1);
    }
    this.glareV.set(0, 0, 0);
    if (this.glareWorld && this.glareAmt > 0 && this.camera) {
      const gp = this.glareWorld.clone().project(this.camera);
      const toP = this.glareWorld.clone().sub(this.camera.position);
      const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(this.camera.quaternion);
      if (toP.dot(fwd) > 0 && Math.abs(gp.x) < 0.95 && Math.abs(gp.y) < 0.95) this.glareV.set(gp.x * 0.5 + 0.5, gp.y * 0.5 + 0.5, this.glareAmt);
    }
    this.comp.finish(r, hdr, this.bloom.output, this.exposure.texture, {
      court: this.courtEnabled(s),
      glare: this.glareV,
      gbuf: this.sceneRT.textures[1],
      sunUV: this.sunUV,
      sunCol: this.sunColor,
      flare: this.flare,
      ev: s.exposure + this.viewEV,
      bodycam: s.bodycam,
      sharp: s.sharpness,
      grain: s.grain ? 0.019 : 0,
      time: f.time,
      tone: s.tone === "neutral" ? 0 : 1,
      auto: this.fixedExposure === null,
    });
  }

  get mergedTexture(): THREE.Texture {
    return this.comp.merged.texture;
  }

  /** Run the scene, AO, shafts and merge only (for sub-frame accumulation); returns the merged HDR texture. */
  renderHDR(scene: THREE.Scene, camera: THREE.PerspectiveCamera): THREE.Texture {
    const r = this.renderer;
    const s = this.settings();
    for (const hook of this.preRender) hook(r, scene, camera);
    r.setRenderTarget(this.sceneRT);
    r.setClearColor(0x000000, 1);
    r.clear(true, true, true);
    r.render(scene, camera);
    const depth = this.sceneRT.depthTexture as THREE.Texture;
    const hdr = this.sceneRT.textures[0];
    const gbuf = this.sceneRT.textures[1];
    let aoTex: THREE.Texture | null = null;
    if (this.ao && s.ao) {
      this.ao.render(r, camera, depth, gbuf);
      aoTex = this.ao.rt.texture;
    }
    let shaftTex: THREE.Texture | null = null;
    if (this.shafts && s.shafts && this.sun && this.shafts.render(r, camera, depth, this.sun, this.sunColor, this.shaftGain)) shaftTex = this.shafts.rt.texture;
    let ssrTex: THREE.Texture | null = null;
    if (this.ssr && s.reflections) {
      this.ssr.render(r, camera, hdr, depth, gbuf);
      ssrTex = this.ssr.rt.texture;
    }
    this.setMergeHaze();
    this.comp.mergeInputs(r, hdr, gbuf, aoTex, shaftTex, ssrTex, depth, camera, this.shaftRes(), this.courtEnabled(s));
    return this.comp.merged.texture;
  }
}
