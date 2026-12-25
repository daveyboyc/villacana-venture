import * as THREE from "three";

/**
 * Afterlight's golden hour, from the pilot (render/sky.ts and util/solar.ts, 3882769): a low sun at
 * 241 degrees, along the Calle Elena walkway. Like the pilot's north pool view, the sun is 15 degrees up,
 * so it still reaches roofs and ground seen from above, but has the deep amber colour of one at 5.5 degrees,
 * under a warmer sky (WARM, the pilot's uSkyWarm). Scene axes: +x east, +z south, y up.
 */
const rad = THREE.MathUtils.degToRad, azimuth = rad(241), elevation = rad(15);
export const SUN_DIRECTION = new THREE.Vector3(Math.sin(azimuth) * Math.cos(elevation), Math.sin(elevation), -Math.cos(azimuth) * Math.cos(elevation));
export const SUN_COLOUR = new THREE.Color(1, 0.66, 0.32);
/** How far the sky, the shade and the grade lean from clear blue to amber, 0 to 1. */
export const WARM = 0.2;
export const SUN_INTENSITY = 8.5 * (0.55 + 0.45 * Math.min(1, Math.sin(elevation) * 3));
/** Warm light returned by the sunlit terracotta. */
export const GROUND_BOUNCE = (() => {
  const k = SUN_INTENSITY * Math.sin(elevation) ** 0.6 * 0.42 * (1 + 0.9 * WARM);
  return new THREE.Color().setRGB(SUN_COLOUR.r * 0.4 * k, SUN_COLOUR.g * 0.26 * k, SUN_COLOUR.b * 0.17 * k);
})();

const VERT = /* glsl */ `
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`;

const FRAG = /* glsl */ `
#ifdef VISIBLE
layout(location = 1) out highp vec4 gNormal;
uniform sampler2D uExpTex;
#endif
varying vec3 vDir;
uniform vec3 uSunDir; uniform vec3 uSunColor;
const float WARM = ${WARM.toFixed(2)};
const vec3 HORIZON = vec3(1.0, 0.6, 0.3); const vec3 MID = vec3(0.36, 0.66, 1.0); const vec3 ZENITH = vec3(0.05, 0.3, 0.92);
const vec3 GLOW = vec3(1.0, 0.52, 0.2); const vec3 GROUND = vec3(0.22, 0.15, 0.11);
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
void main(){
  vec3 d = normalize(vDir);
  float mu = max(dot(d, uSunDir), 0.0), up = clamp(d.y, 0.0, 1.0);
  float toward = dot(normalize(uSunDir.xz), normalize(d.xz + 1e-4)) * 0.5 + 0.5;
  // amber horizon, a pale gold band, then clear azure
  vec3 hor = mix(HORIZON * vec3(1.05, 1.08, 1.0), HORIZON * 1.12, toward);
  hor = mix(hor, HORIZON * vec3(1.15, 0.98, 0.82), WARM * (1.0 - toward) * 0.8);
  vec3 gold = mix(hor, vec3(1.0, 0.9, 0.62) * max(max(hor.r, hor.g), 0.6), 0.55);
  vec3 col = mix(hor, gold, smoothstep(0.0, 0.06 + 0.07 * WARM, up) * (1.0 - 0.35 * WARM));
  col = mix(col, MID, smoothstep(0.04 + 0.1 * WARM, 0.3 + 0.12 * WARM, up));
  col = mix(col, ZENITH, smoothstep(0.22 - 0.04 * WARM, 0.9 - 0.25 * WARM, up));
  col += GLOW * (pow(mu, 4.0) * 0.45 + pow(mu, 32.0) * 1.4 + pow(mu, 400.0) * 4.0) * (1.0 - 0.55 * clamp(d.y * 2.5, 0.0, 1.0));
  col = mix(col, GROUND, smoothstep(0.0, -0.1, d.y));
  #ifdef VISIBLE
    // the visible sky stays luminous however hard the exposure closes for a sunlit floor
    col *= 2.2;
    col *= clamp(0.42 / (max(texture2D(uExpTex, vec2(0.5)).r, 1e-3) * luma(ZENITH * 2.2)), 0.85, 1.35);
    col += uSunColor * (smoothstep(0.99996, 0.999985, mu) * 60.0 + pow(mu, 900.0) * 3.0);
    gNormal = vec4(0.0);
  #else
    // the light that fills the shade comes mostly from the open blue sky
    col = mix(col, vec3(luma(col)) * vec3(0.82, 0.95, 1.2), 0.55 * (1.0 - 0.75 * WARM));
    col *= mix(vec3(1.0), vec3(1.1, 0.98, 0.84), WARM);
  #endif
  gl_FragColor = vec4(col, 1.0);
}`;

/** The sky dome, and the same sky captured once as image-based light. */
export class GoldenSky {
  readonly dome: THREE.Mesh;
  readonly environment: THREE.Texture;
  readonly exposure: THREE.IUniform = { value: null };

  constructor(renderer: THREE.WebGLRenderer) {
    const geometry = new THREE.IcosahedronGeometry(1, 3);
    const material = (visible: boolean) => new THREE.ShaderMaterial({
      vertexShader: VERT, fragmentShader: FRAG, defines: visible ? { VISIBLE: "1" } : {},
      uniforms: { uSunDir: { value: SUN_DIRECTION }, uSunColor: { value: SUN_COLOUR }, uExpTex: this.exposure },
      side: THREE.BackSide, depthWrite: false, depthTest: false, toneMapped: false,
    });
    this.dome = new THREE.Mesh(geometry, material(true));
    this.dome.name = "afterlight-sky";
    this.dome.renderOrder = -1000;
    this.dome.frustumCulled = false;
    this.dome.raycast = () => {};
    const capture = new THREE.Scene(), inside = new THREE.Mesh(geometry, material(false));
    inside.frustumCulled = false;
    capture.add(inside);
    const cube = new THREE.WebGLCubeRenderTarget(128, { type: THREE.HalfFloatType, generateMipmaps: false });
    new THREE.CubeCamera(0.1, 10, cube).update(renderer, capture);
    const pmrem = new THREE.PMREMGenerator(renderer);
    this.environment = pmrem.fromCubemap(cube.texture).texture;
    pmrem.dispose();
    cube.dispose();
  }

  follow(camera: THREE.Camera): void {
    this.dome.position.copy(camera.position);
    this.dome.scale.setScalar(100);
  }
}
