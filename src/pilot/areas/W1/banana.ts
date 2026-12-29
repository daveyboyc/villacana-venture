import { musa } from "./plan";
import { DoubleSide, Mesh, type MeshStandardMaterial } from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { asset } from "../../../asset";
import { pilotMaterial } from "../../render/materials/common";

// data/objects.json miguel-banana-1. Its 20 m chainage starts at the
// Dalí crossing, about 10 m along W1. Root on the soil bed behind the wall.
export async function miguelBanana() {
  const { scene } = await new GLTFLoader().loadAsync(asset("/models/plants/banana.glb"));
  scene.name = "miguel-banana-1";
  scene.position.set(musa.x, musa.soil - 0.012, musa.z);
  scene.rotation.y = (musa.turn * Math.PI) / 180;
  scene.traverse((mesh) => {
    if (!(mesh instanceof Mesh)) return;
    const source = mesh.material as MeshStandardMaterial;
    const leaf = source.name === "banana-leaf";
    // Sample the original sRGB atlas, including its torn alpha silhouette.
    // The pilot needs its own normal/roughness render target on every draw.
    mesh.material = pilotMaterial({
      key: source.name,
      params: { side: DoubleSide, map: source.map, alphaTest: source.alphaTest },
      translucency: leaf,
      alphaTest: source.alphaTest,
      // Carry the GLB's leaf transmission mask and fruit photograph over
      // to the pilot's higher daylight exposure range. Dead edges stay dark.
      uniforms: { uAtlas: { value: source.map }, uGlow: { value: source.emissiveMap ?? source.map } },
      surface: `
uniform sampler2D uAtlas;
uniform sampler2D uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s=newPS();
  vec4 texel=texture2D(uAtlas,uv);
  s.alpha=texel.a;
  s.emissive=texture2D(uGlow,uv).rgb*${(source.emissive.r * 8).toFixed(3)};
  s.trans=${leaf ? "0.6" : "0.0"};
  s.rough=0.62;
  return s;
}`,
    });
    mesh.castShadow = mesh.receiveShadow = true;
    source.normalMap?.dispose();
    mesh.material.addEventListener("dispose", () => source.emissiveMap?.dispose());
    source.dispose();
  });
  return scene;
}
