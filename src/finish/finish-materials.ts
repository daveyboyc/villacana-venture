import * as THREE from "three";
import { GROUND_BOUNCE } from "./finish-sky";

/**
 * Puts a finish over the materials a scene already has, and takes it off again. The model's own
 * materials, maps and geometry are never edited: only the shader three compiles from them.
 */
type Shader = { uniforms: Record<string, THREE.IUniform>; vertexShader: string; fragmentShader: string };
type Patch = (shader: Shader) => void;

const atEnd = (source: string, code: string): string => {
  const end = source.lastIndexOf("}");
  return `${source.slice(0, end)}${code}\n}${source.slice(end + 1)}`;
};

export class Coat {
  private undo = new Map<THREE.Material, () => void>();
  constructor(private tag: string, private patchFor: (m: THREE.Material) => Patch | null) {}

  /** Coats every material in the scene that is not coated yet; pieces that load late are caught next time. */
  apply(scene: THREE.Object3D): void {
    scene.traverse((o) => {
      const material = (o as THREE.Mesh).material as THREE.Material | THREE.Material[] | undefined;
      if (!material) return;
      if (Array.isArray(material)) material.forEach((m) => this.coat(m));
      else this.coat(material);
    });
  }

  remove(): void {
    for (const undo of this.undo.values()) undo();
    this.undo.clear();
  }

  private coat(m: THREE.Material): void {
    if (this.undo.has(m)) return;
    const patch = this.patchFor(m);
    if (!patch) { this.undo.set(m, () => {}); return; }
    // Own properties are put back as they were; inherited ones are uncovered, so batching still sees a plain material.
    const own = { compile: Object.hasOwn(m, "onBeforeCompile"), key: Object.hasOwn(m, "customProgramCacheKey") };
    const compile = m.onBeforeCompile, key = m.customProgramCacheKey, base = key.call(m);
    m.onBeforeCompile = (shader, renderer) => { compile.call(m, shader, renderer); patch(shader as unknown as Shader); };
    m.customProgramCacheKey = () => `${this.tag}|${m.transparent}|${base}`;
    m.needsUpdate = true;
    this.undo.set(m, () => {
      if (own.compile) m.onBeforeCompile = compile; else delete (m as Partial<THREE.Material>).onBeforeCompile;
      if (own.key) m.customProgramCacheKey = key; else delete (m as Partial<THREE.Material>).customProgramCacheKey;
      m.needsUpdate = true;
    });
  }
}

/** One matt colour, no pattern or relief: only shape, level and shadow are left to judge. Cut-outs and water keep their form. */
export const clayPatch = (m: THREE.Material): Patch | null => !(m instanceof THREE.MeshStandardMaterial) ? null : (s) => {
  s.fragmentShader = s.fragmentShader
    .replace("#include <normal_fragment_maps>", "")
    .replace("#include <emissivemap_fragment>", "totalEmissiveRadiance = vec3(0.0);")
    .replace("#include <lights_physical_fragment>", `
      // A little tone by the way a face points, so two walls meeting in the shade still read as a corner.
      vec3 clayFace = inverseTransformDirection(normal, viewMatrix);
      diffuseColor.rgb = vec3(0.42, 0.395, 0.365) * (0.92 + 0.08 * clayFace.y + 0.09 * dot(clayFace.xz, vec2(0.8, 0.6)));
      roughnessFactor = 1.0; metalnessFactor = 0.0;
      #include <lights_physical_fragment>`);
};

/** Depth range (m), metres per texel, sun width, search radius (texels) of the sun's shadow. */
export const SHADOW_SHAPE = { value: new THREE.Vector4(419, 0.02, 2 * Math.tan(THREE.MathUtils.degToRad(0.265)), 14) };

const OUT = "layout(location = 1) out highp vec4 gNormal;\n";
// Soft shadows that widen with distance from what casts them (pilot render/shadows.ts).
const SOFT_SHADOW = /* glsl */ `
uniform vec4 uShadowShape;
float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
  shadowCoord.xyz /= shadowCoord.w;
  shadowCoord.z += shadowBias;
  if (shadowCoord.x < 0.0 || shadowCoord.x > 1.0 || shadowCoord.y < 0.0 || shadowCoord.y > 1.0 || shadowCoord.z > 1.0) return 1.0;
  vec2 texel = 1.0 / shadowMapSize;
  float turn = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 6.2831853;
  mat2 rot = mat2(cos(turn), sin(turn), -sin(turn), cos(turn));
  float depth = 0.0, found = 0.0;
  for (int i = 0; i < 12; i++) {
    float f = float(i) + 0.5, th = f * 2.39996323;
    float d = unpackRGBAToDepth(texture2D(shadowMap, shadowCoord.xy + rot * vec2(cos(th), sin(th)) * sqrt(f / 12.0) * uShadowShape.w * texel));
    if (d < shadowCoord.z) { depth += d; found += 1.0; }
  }
  if (found < 0.5) return 1.0;
  float spread = clamp((shadowCoord.z - depth / found) * uShadowShape.x * uShadowShape.z * 0.5 / uShadowShape.y, 0.75, uShadowShape.w);
  float lit = 0.0;
  for (int i = 0; i < 20; i++) {
    float f = float(i) + 0.5, th = f * 2.39996323;
    lit += step(shadowCoord.z, unpackRGBAToDepth(texture2D(shadowMap, shadowCoord.xy + rot * vec2(cos(th), sin(th)) * sqrt(f / 20.0) * spread * texel)));
  }
  g_sunVis = lit / 20.0;
  return mix(1.0, g_sunVis, shadowIntensity);
}
float getShadowOrig(`;
const INDIRECT = /* glsl */ `
#if defined( RE_IndirectDiffuse )
  #if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
    iblIrradiance += getIBLIrradiance( geometryNormal ) * 0.55;
  #endif
  iblIrradiance += uGroundBounce * ( 0.3 - 0.25 * inverseTransformDirection( geometryNormal, viewMatrix ).y );
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
  radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
#endif
`;
const OCT = /* glsl */ `
float g_sunVis = 1.0;
vec2 octEnc(vec3 n){
  n /= (abs(n.x) + abs(n.y) + abs(n.z));
  return n.z >= 0.0 ? n.xy : (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0);
}
`;

/** Lights a material as Afterlight does, and writes the normal, roughness and sun visibility its passes read. */
export const afterlightPatch = (m: THREE.Material): Patch | null => {
  if ((m as THREE.ShaderMaterial).fragmentShader?.includes("gNormal")) return null;
  if (!(m instanceof THREE.MeshStandardMaterial)) {
    // Unlit pieces and water. Blended pieces write nothing, so what lies behind them keeps its values.
    const g = m.transparent ? "vec4(0.0)" : "vec4(0.0, 0.0, 1.0, 0.0)";
    return (s) => { s.fragmentShader = atEnd(OUT + s.fragmentShader, `gNormal = ${g};`); };
  }
  return (s) => {
    s.uniforms.uShadowShape = SHADOW_SHAPE;
    s.uniforms.uGroundBounce = { value: GROUND_BOUNCE };
    s.fragmentShader = atEnd(s.fragmentShader
      .replace("#include <common>", `#include <common>\n${OUT}uniform vec3 uGroundBounce;${OCT}`)
      .replace("#include <shadowmap_pars_fragment>", THREE.ShaderChunk.shadowmap_pars_fragment.replace("float getShadow(", SOFT_SHADOW))
      .replace("#include <lights_fragment_maps>", INDIRECT),
    `gNormal = vec4(octEnc(normal), material.roughness, ${m.transparent ? "0.0" : "g_sunVis"});`);
  };
};
