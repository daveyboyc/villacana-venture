import * as THREE from "three";
import { AOPass } from "./finish-ao";
import { BloomPass } from "./finish-bloom";
import { CompositePass } from "./finish-composite";
import { ExposurePass } from "./finish-exposure";
import { Coat, SHADOW_SHAPE, afterlightPatch, surfaceTag } from "./finish-materials";
import { GrownLeaves } from "./finish-leaves";
import { ReflectPass, noReflection } from "./finish-reflect";
import { WATER_SHADOW } from "./finish-water";
import { GoldenSky, SUN_COLOUR, SUN_DIRECTION, SUN_INTENSITY } from "./finish-sky";

/** False when the browser cannot draw to half-float targets. */
export const canAfterlight = (r: THREE.WebGLRenderer): boolean => r.extensions.has("EXT_color_buffer_float") || r.extensions.has("EXT_color_buffer_half_float");

/**
 * The Afterlight pilot's renderer (#377, render/, 3882769) over the measured model: golden-hour sky and
 * sun, soft shadows, occlusion, bloom, auto exposure and film curve. It borrows the scene for one frame
 * at a time and puts its sun, sky and light back, so the daylight model is unchanged underneath.
 */
export class Afterlight {
  private coat = new Coat(surfaceTag, afterlightPatch);
  private sky: GoldenSky;
  private leaves: GrownLeaves;
  private target!: THREE.WebGLRenderTarget;
  private ao: AOPass | null = null;
  private reflect: ReflectPass | null = null;
  private bloom!: BloomPass;
  private composite!: CompositePass;
  private exposure = new ExposurePass();
  private size = new THREE.Vector2();
  private width = 0;
  private height = 0;
  private frame = 0;
  private last = performance.now();
  private sunUV = new THREE.Vector3();
  private flare = SUN_COLOUR.clone().multiplyScalar(SUN_INTENSITY / 7);

  constructor(private renderer: THREE.WebGLRenderer, private scene: THREE.Scene, private sun: THREE.DirectionalLight, private fill: THREE.HemisphereLight, private phone: boolean) {
    this.sky = new GoldenSky(renderer);
    this.sky.dome.visible = false;
    scene.add(this.sky.dome);
    this.leaves = new GrownLeaves(phone);
    scene.add(this.leaves.group);
  }

  private fit(): void {
    this.renderer.getDrawingBufferSize(this.size);
    // The pilot's Performance and Balanced pixel budgets; the last pass scales to the canvas.
    const scale = Math.min(1, Math.sqrt((this.phone ? 975e3 : 3.7e6) / (this.size.x * this.size.y)));
    const w = Math.max(2, Math.round(this.size.x * scale)), h = Math.max(2, Math.round(this.size.y * scale));
    if (w === this.width && h === this.height) return;
    this.width = w; this.height = h;
    this.target?.depthTexture?.dispose();
    this.target?.dispose();
    const depth = new THREE.DepthTexture(w, h);
    depth.type = THREE.UnsignedIntType;
    this.target = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, count: 2, samples: this.phone ? 2 : 4, depthTexture: depth, generateMipmaps: false });
    this.ao?.dispose();
    this.ao = this.phone ? null : new AOPass(Math.round(w / 2), Math.round(h / 2));
    this.reflect?.dispose();
    this.reflect = this.phone ? null : new ReflectPass(Math.round(w / 2), Math.round(h / 2));
    if (this.bloom) { this.bloom.resize(w, h); this.composite.resize(w, h); }
    else { this.bloom = new BloomPass(w, h); this.composite = new CompositePass(w, h); }
    this.exposure.reset();
  }

  /** `draw` is the renderer's own render, for the one pass over the model. */
  render(camera: THREE.PerspectiveCamera, draw: THREE.WebGLRenderer["render"]): void {
    const { renderer, scene, sun, fill } = this, shadow = sun.shadow, box = shadow.camera;
    this.fit();
    if (this.frame++ % 10 === 0) { this.leaves.gather(scene); this.coat.apply(scene); } else this.coat.arrivals(scene);
    this.leaves.follow(camera);
    const daylight = {
      position: sun.position.clone(), target: sun.target.position.clone(), colour: sun.color.clone(), power: sun.intensity,
      bias: shadow.bias, normalBias: shadow.normalBias, span: box.right, near: box.near, far: box.far,
      fill: fill.intensity, fog: scene.fog, background: scene.background, environment: scene.environment, strength: scene.environmentIntensity,
    };
    const dome = scene.getObjectByName("sky-dome"), domeShown = dome?.visible ?? false;
    const span = (metres: number) => { Object.assign(box, { left: -metres, right: metres, top: metres, bottom: -metres }); box.updateProjectionMatrix(); };
    // The daylight rig has already centred its shadow on what the view looks at. Keep that ground point
    // and the same reach, with this sun; low light throws long shadows, so allow a little more.
    const reach = Math.min(260, daylight.span * 1.15), texel = (2 * reach) / shadow.mapSize.x;
    sun.position.copy(sun.target.position).addScaledVector(SUN_DIRECTION, 400);
    sun.color.copy(SUN_COLOUR); sun.intensity = SUN_INTENSITY;
    box.near = 1; box.far = 800; span(reach);
    shadow.bias = -0.05 / 799; shadow.normalBias = texel * 2.6;
    SHADOW_SHAPE.value.x = 799; SHADOW_SHAPE.value.y = texel;
    fill.intensity = 0;
    WATER_SHADOW.map.value = shadow.map?.texture ?? null; WATER_SHADOW.on.value = shadow.map ? 1 : 0; WATER_SHADOW.matrix.value = shadow.matrix;
    scene.fog = null; scene.background = null; scene.environment = this.sky.environment; scene.environmentIntensity = 1;
    if (dome) dome.visible = false;
    this.sky.dome.visible = true;
    this.leaves.group.visible = true;
    this.sky.follow(camera);
    this.sky.exposure.value = this.exposure.texture;
    try {
      renderer.setRenderTarget(this.target);
      renderer.clear(true, true, true);
      draw.call(renderer, scene, camera);
      const g = this.target.textures[1], now = performance.now();
      if (this.ao) this.ao.render(renderer, camera, this.target.depthTexture!, g, THREE.MathUtils.clamp(camera.position.distanceTo(daylight.target) * 0.025, 1.1, 4));
      this.reflect?.render(renderer, camera, this.target.textures[0], this.target.depthTexture!, g);
      this.composite.mergeInputs(renderer, this.target.textures[0], g, this.ao?.rt.texture ?? null, this.reflect?.rt.texture ?? noReflection);
      const hdr = this.composite.merged.texture;
      this.bloom.render(renderer, hdr, this.width, this.height);
      this.exposure.render(renderer, hdr, this.width, this.height, Math.min(0.5, (now - this.last) / 1000), g);
      this.last = now;
      const at = SUN_DIRECTION.clone().multiplyScalar(300).add(camera.position).project(camera);
      this.sunUV.set(at.x * 0.5 + 0.5, at.y * 0.5 + 0.5, camera.getWorldDirection(new THREE.Vector3()).dot(SUN_DIRECTION) > 0 && Math.abs(at.x) < 0.98 && Math.abs(at.y) < 0.98 ? 1 : 0);
      // From above it is nearly all roofs and ground, which a sun this low only grazes: open up as the view tilts down.
      const down = THREE.MathUtils.smoothstep(-camera.getWorldDirection(new THREE.Vector3()).y, 0.25, 0.8);
      this.composite.finish(renderer, this.bloom.output, this.exposure.texture, g, this.sunUV, this.flare, 0.45 + 0.5 * down);
    } finally {
      renderer.setRenderTarget(null);
      sun.position.copy(daylight.position); sun.target.position.copy(daylight.target);
      sun.color.copy(daylight.colour); sun.intensity = daylight.power;
      shadow.bias = daylight.bias; shadow.normalBias = daylight.normalBias;
      box.near = daylight.near; box.far = daylight.far; span(daylight.span);
      fill.intensity = daylight.fill;
      scene.fog = daylight.fog; scene.background = daylight.background; scene.environment = daylight.environment; scene.environmentIntensity = daylight.strength;
      if (dome) dome.visible = domeShown;
      this.sky.dome.visible = false;
      this.leaves.group.visible = false;
    }
  }

  /** Back to the model's own materials. */
  leave(): void { this.coat.remove(); this.frame = 0; }
}
