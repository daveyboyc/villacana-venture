import * as THREE from "three";
import { GROUND_BOUNCE, SUN_COLOUR, SUN_DIRECTION, SUN_INTENSITY } from "./finish-sky";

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

const PLAIN = "afterlight";

export class Coat {
  private undo = new Map<THREE.Material, () => void>();
  private tags = new Map<THREE.Material, string>();
  /** `tagFor` names the variant a material gets; when that changes (its picture has loaded) it is coated afresh. */
  constructor(private tagFor: (m: THREE.Material, o: THREE.Object3D) => string, private patchFor: (m: THREE.Material, tag: string) => Patch | null) {}

  /** Coats every material in the scene that is not coated yet; pieces that load late are caught next time. */
  apply(scene: THREE.Object3D): void {
    scene.traverse((o) => {
      const material = (o as THREE.Mesh).material as THREE.Material | THREE.Material[] | undefined;
      if (!material) return;
      if (Array.isArray(material)) material.forEach((m) => this.coat(m, o));
      else this.coat(material, o);
    });
  }

  remove(): void {
    for (const undo of this.undo.values()) undo();
    this.undo.clear(); this.tags.clear();
  }

  private coat(m: THREE.Material, o: THREE.Object3D): void {
    // A few pieces share a material: the first one seen decides, unless it was plain.
    const known = this.tags.get(m);
    if (known !== undefined && (known !== PLAIN || this.tagFor(m, o) === PLAIN)) return;
    this.undo.get(m)?.();
    const tag = this.tagFor(m, o), patch = this.patchFor(m, tag);
    this.tags.set(m, tag);
    if (!patch) { this.undo.set(m, () => {}); return; }
    // Own properties are put back as they were; inherited ones are uncovered, so batching still sees a plain material.
    const own = { compile: Object.hasOwn(m, "onBeforeCompile"), key: Object.hasOwn(m, "customProgramCacheKey") };
    const compile = m.onBeforeCompile, key = m.customProgramCacheKey, base = key.call(m);
    m.onBeforeCompile = (shader, renderer) => { compile.call(m, shader, renderer); patch(shader as unknown as Shader); };
    m.customProgramCacheKey = () => `${tag}|${m.transparent}|${base}`;
    m.needsUpdate = true;
    this.undo.set(m, () => {
      if (own.compile) m.onBeforeCompile = compile; else delete (m as Partial<THREE.Material>).onBeforeCompile;
      if (own.key) m.customProgramCacheKey = key; else delete (m as Partial<THREE.Material>).customProgramCacheKey;
      m.needsUpdate = true;
    });
  }
}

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

/**
 * Which of the pilot's surfaces a piece is, read from what the model already gives it: its picture, its
 * plant kind, or (for painted masonry) a plain matt white. Anything else keeps its own look.
 */
export const surfaceTag = (m: THREE.Material, o: THREE.Object3D): string => {
  if (m instanceof THREE.ShaderMaterial && m.uniforms.uShade && m.uniforms.uDeep) return `${PLAIN}:water`;
  if (m instanceof THREE.MeshBasicMaterial && ((m.map?.image as { src?: string } | undefined)?.src ?? "").includes("/mosaic")) return `${PLAIN}:basin`;
  if (!(m instanceof THREE.MeshStandardMaterial) || m.transparent) return PLAIN;
  if (o.userData.afterlightLeaves) return `${PLAIN}:grown`;
  if (o.userData.spriteKind || /leaves|leaf|frond|foliage/.test(`${o.name} ${m.name}`) || /^(hedge|broadleaf|feathery|pollard(-light)?$|sprout|strelitzia(-light)?$|yucca$|pine-needles|norfolk(-light)?$|eucalyptus(-light)?$)/.test(m.name)) return `${PLAIN}:leaf`;
  const picture = (m.map?.image as { src?: string } | undefined)?.src ?? "";
  if (picture.includes("/terracotta")) return `${PLAIN}:clay`;
  if (picture.includes("/plaster")) return `${PLAIN}:lime`;
  if (picture.includes("/roof-tiles")) return `${PLAIN}:roof`;
  if (Object.hasOwn(m, "customProgramCacheKey") && m.customProgramCacheKey().includes("mapped-turf-detail")) return `${PLAIN}:ground`;
  const c = m.color;
  if (!m.map && !m.metalness && m.roughness >= 0.85 && Math.min(c.r, c.g, c.b) > 0.68 && (o as THREE.Mesh).isMesh && !(o as THREE.InstancedMesh).isInstancedMesh) return `${PLAIN}:lime`;
  return PLAIN;
};

// The pilot's surfaces (render/materials/common.ts, surfaces.ts, weathering.ts; 3882769). There each was a
// whole material placed by hand. Here each works on the colour the model already has, so tints read from the
// photos stay, and tile joints follow the paving picture. Left out: stains and damp the pilot painted at
// particular walls, because this model has no record of them.
const SURFACE = /* glsl */ `
float hash21(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float vnoise2(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x), mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm2(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { s += a * vnoise2(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }
// the same, leaving out each octave as it gets finer than the screen can show (w = pixels, in p's units)
float fbmSeen(vec2 p, float w){
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { s += a * mix(vnoise2(p), 0.5, smoothstep(0.12, 0.4, w)); p = p * 2.03 + 7.1; w *= 2.03; a *= 0.5; }
  return s;
}
float pixelMetres(vec2 p){ return max(length(dFdx(p)), length(dFdy(p))); }
vec3 reliefNormal(vec3 n, float h){
  vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), r1 = cross(sy, n), r2 = cross(n, sx);
  float det = dot(sx, r1);
  return normalize(abs(det) * n - sign(det) * (dFdx(h) * r1 + dFdy(h) * r2));
}
// p in metres on the paving picture: nine tiles to 3.2 m.
void firedClay(vec2 p, float w, inout vec3 c, inout float rough, inout float h){
  float pitch = 3.2 / 9.0, fw = pixelMetres(p), near = 1.0 - smoothstep(0.006, 0.02, fw), mid = 1.0 - smoothstep(0.03, 0.12, fw);
  vec2 q = p / pitch, id = floor(q), e = min(fract(q), 1.0 - fract(q)) * pitch;
  float edge = min(e.x, e.y), kiln = hash21(id), mott = fbm2(p * 5.5 + kiln * 10.0);
  float joint = (1.0 - smoothstep(0.004, 0.011 + fw, edge)) * mid;
  float worn = (1.0 - smoothstep(0.004, 0.03, edge)) * smoothstep(0.45, 0.8, vnoise2(p * 30.0 + kiln * 3.0)) * near * (1.0 - joint);
  vec3 tile = c * mix(vec3(0.78, 0.7, 0.66), vec3(1.16, 1.1, 1.04), kiln) * (0.8 + 0.4 * mott);
  tile = mix(tile, vec3(0.62, 0.42, 0.29), 0.3 * worn);
  tile = mix(tile, vec3(0.2, 0.165, 0.135), joint * 0.6);
  c = mix(c, tile, w);
  // glazed by feet and washing in the middle, dull at the joints
  rough = mix(rough, mix(0.42 + 0.3 * mott, 0.95, joint), w);
  h += w * (0.0014 * smoothstep(0.0, 0.025, edge) * mid - 0.0025 * joint * near + 0.0009 * vnoise2(p * 95.0) * near);
}
void limewash(vec3 wp, vec3 wn, inout vec3 c, inout float rough, inout float h){
  float wall = step(abs(wn.y), 0.7);
  vec2 q = wall > 0.5 ? vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y) : wp.xz;
  float fw = pixelMetres(q), fine = 1.0 - smoothstep(0.003, 0.01, fw);
  float big = fbm2(q * 0.33 + 5.0), blot = fbm2(q * 0.9 + 3.7), trowel = fbmSeen(vec2(q.x * 1.7 + sin(q.y * 2.1 + q.x * 0.7) * 0.35, q.y * 2.6 + sin(q.x * 1.9) * 0.3) + 2.0, fw * 2.6);
  float stroke = smoothstep(0.35, 0.75, fbmSeen(vec2(q.x * 3.2 + q.y * 1.1, q.y * 5.5 - q.x * 0.8) + 9.0, fw * 5.5));
  float fresh = smoothstep(0.5, 0.56, fbm2(q * 0.21 + 1.7)), pits = smoothstep(0.78, 0.9, vnoise2(q * 55.0 + 7.0)) * fine;
  c *= 0.93 + 0.12 * big;
  c = mix(c, c * vec3(0.94, 0.91, 0.86), smoothstep(0.42, 0.72, blot) * 0.7);
  c *= 1.0 + 0.04 * fresh;
  c *= 1.0 - 0.1 * pits;
  rough = clamp(0.97 - 0.16 * stroke - 0.08 * trowel + 0.06 * pits, 0.55, 1.0);
  h += 0.4 * (fbmSeen(q * 2.2 + 13.0, fw * 2.2) * 0.03 + trowel * 0.026 + stroke * 0.008) + fine * vnoise2(q * 48.0) * 0.0005 - pits * 0.0008;
}
void roofClay(vec3 wp, inout vec3 c, inout float rough){
  float tone = fbm2(wp.xz * 5.0 + wp.y * 3.0), lichen = smoothstep(0.52, 0.72, fbm2(wp.xz * 2.2 + wp.y));
  c *= 0.78 + 0.42 * tone;
  c = mix(c, vec3(0.42, 0.40, 0.30) * (0.6 + 0.6 * dot(c, vec3(0.6))), lichen * 0.35);
  rough = 0.74;
}
`;
const WORLD = "vec3 wp = (vec4(-vViewPosition, 0.0) * viewMatrix).xyz + cameraPosition; vec3 wn = inverseTransformDirection(normal, viewMatrix); float relief = 0.0;";
const APPLY: Record<string, string> = {
  clay: "firedClay(vMapUv * 3.2, 1.0, diffuseColor.rgb, roughnessFactor, relief);",
  // the ground's own mask says which part of it is terracotta, and which pool deck
  ground: "firedClay(turned, surfaces.g, diffuseColor.rgb, roughnessFactor, relief); roughnessFactor = mix(roughnessFactor, 0.62 + 0.25 * vnoise2(m * 3.0), surfaces.r);",
  lime: "limewash(wp, wn, diffuseColor.rgb, roughnessFactor, relief);",
  roof: "roofClay(wp, diffuseColor.rgb, roughnessFactor);",
  leaf: "float green = smoothstep(1.0, 1.25, diffuseColor.g / max(max(diffuseColor.r, diffuseColor.b), 1e-3)); diffuseColor.rgb *= mix(vec3(1.0), mix(vec3(0.78, 0.86, 0.8), vec3(1.2, 1.12, 0.9), vnoise2(wp.xz * 2.7 + wp.y * 1.9)), green);",
};
APPLY.grown = APPLY.leaf;
// Sunlight coming through a leaf from behind (the pilot's thin-leaf translucency).
const THROUGH = /* glsl */ `
#if NUM_DIR_LIGHTS > 0
  reflectedLight.directDiffuse += green * diffuseColor.rgb * vec3(1.05, 1.15, 0.55) * directionalLights[0].color * g_sunVis * max(dot(-normal, directionalLights[0].direction), 0.0) * 0.75 * RECIPROCAL_PI;
#endif
`;

// The pilot's pool water (surfaces.ts `water`): wind ripples, wandering caustics, a reflection of the low sky
// and the sunlit house fronts, and sun glints. Colour, depth and outline stay the model's own.
const WATER_NOISE = /* glsl */ `
float hash21(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float vnoise2(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x), mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm2(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { s += a * vnoise2(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }
float ripple(vec2 p, float t){
  return sin(dot(p, vec2(0.9, 0.45)) * 1.7 + t * 0.9) * 0.004 + (fbm2(p * 1.3 + vec2(t * 0.16, t * 0.07)) - 0.5) * 0.02
    + (fbm2(p * 3.4 + vec2(-t * 0.25, t * 0.21)) - 0.5) * 0.009;
}
float ridge(vec2 p){ return 1.0 - abs(vnoise2(p) * 2.0 - 1.0); }
float caustic(vec2 p, float t){
  vec2 w = vec2(fbm2(p * 0.7 + vec2(t * 0.11, 0.0)), fbm2(p * 0.7 + vec2(3.7, t * 0.09))) * 1.6;
  return pow(ridge(p * 1.1 + w + t * 0.05), 5.0) * 0.65 + pow(ridge(p * 2.3 - w * 0.8 + 5.1 - t * 0.07), 6.0) * 0.35;
}
`;
const WATER = /* glsl */ `
  float fw = max(length(dFdx(p)), length(dFdy(p))), near = 1.0 - smoothstep(0.012, 0.06, fw);
  float h0 = ripple(p, uTime);
  vec3 wave = normalize(vec3(-(ripple(p + vec2(0.03, 0.0), uTime) - h0) / 0.03 * 2.2 * mix(0.1, 1.0, near), 1.0, -(ripple(p + vec2(0.0, 0.03), uTime) - h0) / 0.03 * 2.2 * mix(0.1, 1.0, near)));
  vec3 bent = refract(-v, vec3(0.0, 1.0, 0.0), 1.0 / 1.33);
  vec2 floorAt = p + bent.xz / max(-bent.y, 0.25) * mix(0.3, 1.1, depth);
  float light = caustic(floorAt * 1.6, uTime) * (1.0 - smoothstep(0.03, 0.2, fw * 1.6));
  // red goes first with depth, then green
  vec3 body = mix(uShallow, uDeep, depth) * mix(vec3(0.62, 0.8, 0.85), vec3(0.12, 0.42, 0.62), depth) * (0.6 + 0.6 * light);
  float F = 0.02 + 0.98 * pow(1.0 - clamp(dot(v, wave), 0.0, 1.0), 5.0);
  vec3 back = reflect(-v, wave);
  float up = max(back.y, 0.0), around = atan(back.z, back.x);
  // fronts seen with the sun behind the viewer are lit; those against it are in blue shade
  float lit = smoothstep(0.3, -0.5, dot(normalize(SUN_FROM.xz), normalize(back.xz)));
  vec3 sky = mix(mix(vec3(1.0, 0.66, 0.4), vec3(0.78, 0.8, 0.82), lit), vec3(0.3, 0.42, 0.72), smoothstep(0.03, 0.4, up)) * 0.8;
  vec3 fronts = mix(vec3(0.4, 0.46, 0.58), vec3(0.95, 0.86, 0.74), lit) * (0.82 + 0.18 * vnoise2(vec2(around * 14.0, 0.0)));
  body = body * (1.0 - 0.6 * F) + mix(sky, fronts, 1.0 - smoothstep(0.15, 0.2, up)) * SUN_POWER * 0.1 * F;
  float crest = vnoise2(p * 6.0 + vec2(uTime * 0.7, -uTime * 0.5)) * vnoise2(p * 9.5 - vec2(uTime * 0.4, uTime * 0.6));
  float spark = smoothstep(0.6, 0.7, crest) * smoothstep(0.66, 0.8, vnoise2(p * 17.0 + vec2(-uTime * 0.9, uTime * 0.8))) * (1.0 - smoothstep(0.03, 0.09, fw));
  float graze = 1.0 - abs(v.y), sunward = 0.6 + 0.4 * max(dot(normalize(SUN_FROM.xz), normalize(-v.xz)), 0.0);
  body += SUN_LIGHT * vec3(1.0, 0.72, 0.36) * spark * (0.5 + 2.2 * graze * graze) * 0.8 * sunward;
  gl_FragColor = vec4(body, clamp(mix(0.72, 0.94, depth) + F, 0.0, 1.0));
`;
const glsl = (v: THREE.Vector3 | THREE.Color): string => `vec3(${v.toArray().slice(0, 3).map((n) => n.toFixed(5)).join(", ")})`;
const waterPatch: Patch = (s) => {
  s.fragmentShader = atEnd(OUT + s.fragmentShader
    .replace("void main() {", `#define SUN_LIGHT ${glsl(SUN_COLOUR.clone().multiplyScalar(SUN_INTENSITY))}\n#define SUN_POWER ${SUN_INTENSITY.toFixed(3)}\n#define SUN_FROM ${glsl(SUN_DIRECTION)}\n${WATER_NOISE}\nvoid main() {`)
    .replace("#include <tonemapping_fragment>", `${WATER}\n#include <tonemapping_fragment>`), "gNormal = vec4(0.0);");
};

/** Lights a material as Afterlight does, and writes the normal, roughness and sun visibility its passes read. */
export const afterlightPatch = (m: THREE.Material, tag: string = PLAIN): Patch | null => {
  if ((m as THREE.ShaderMaterial).fragmentShader?.includes("gNormal")) return null;
  if (tag === `${PLAIN}:water`) return waterPatch;
  if (!(m instanceof THREE.MeshStandardMaterial)) {
    // Unlit pieces and water. Blended pieces write nothing, so what lies behind them keeps its values.
    const g = m.transparent ? "vec4(0.0)" : "vec4(0.0, 0.0, 1.0, 0.0)";
    // Pool tiles are drawn unlit in their daylight colour: bring them down to this light.
    const dusk = tag === `${PLAIN}:basin` ? "gl_FragColor.rgb *= vec3(0.5, 0.52, 0.56); " : "";
    return (s) => { s.fragmentShader = atEnd(OUT + s.fragmentShader, `${dusk}gNormal = ${g};`); };
  }
  const surface = tag.split(":")[1], leafy = surface === "leaf" || surface === "grown";
  return (s) => {
    if (surface) {
      s.fragmentShader = s.fragmentShader
        .replace("void main() {", `${SURFACE}\nvoid main() {`)
        .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>\n${WORLD}\n${APPLY[surface]}\n${leafy || surface === "roof" ? "" : "normal = reliefNormal(normal, relief);"}`);
      if (surface === "leaf") {
        s.vertexShader = s.vertexShader.replace("void main() {", "attribute float aCard;\nvarying float vCard;\nvoid main() {\n  vCard = aCard;");
        s.fragmentShader = s.fragmentShader.replace("void main() {", "varying float vCard;\nvoid main() {\n  if (length(vViewPosition) < vCard) discard;");
      }
      if (leafy) s.fragmentShader = s.fragmentShader.replace("#include <lights_fragment_end>", `#include <lights_fragment_end>\n${THROUGH}`);
      // grown leaves carry the rounded normal of the plant they sit on, whichever side is seen
      if (surface === "grown") s.fragmentShader = s.fragmentShader.replace("#include <normal_fragment_begin>", "#include <normal_fragment_begin>\nnormal *= faceDirection;");
    }
    s.uniforms.uShadowShape = SHADOW_SHAPE;
    s.uniforms.uGroundBounce = { value: GROUND_BOUNCE };
    s.fragmentShader = atEnd(s.fragmentShader
      .replace("#include <common>", `#include <common>\n${OUT}uniform vec3 uGroundBounce;${OCT}`)
      .replace("#include <shadowmap_pars_fragment>", THREE.ShaderChunk.shadowmap_pars_fragment.replace("float getShadow(", SOFT_SHADOW))
      .replace("#include <lights_fragment_maps>", INDIRECT),
    `gNormal = vec4(octEnc(normal), material.roughness, ${m.transparent ? "0.0" : "g_sunVis"});`);
  };
};
