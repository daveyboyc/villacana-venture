import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { loadCatalogGlb } from "./catalog";

export type PropPlace = { x: number; y: number; z: number; turn?: number; scale?: number; potOnly?: boolean };

const isSmallScreen = () => matchMedia("(max-width:700px), (max-height:500px)").matches;

function standInGeometry(kind: "parasol" | "sun_lounger" | "plant_pot"): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  if (kind === "parasol") {
    parts.push(new THREE.CylinderGeometry(0.03, 0.03, 2.3, 8).translate(0, 1.15, 0));
    parts.push(new THREE.ConeGeometry(1.5, 0.5, 8).translate(0, 2.45, 0));
  } else if (kind === "sun_lounger") {
    parts.push(new THREE.BoxGeometry(0.6, 0.06, 1.3).translate(0, 0.32, 0.25));
    parts.push(new THREE.BoxGeometry(0.6, 0.06, 0.75).rotateX(0.85).translate(0, 0.58, -0.65));
  } else {
    parts.push(new THREE.CylinderGeometry(0.32, 0.22, 0.5, 10).translate(0, 0.25, 0));
  }
  return mergeGeometries(parts.map((p) => (p.index ? p.toNonIndexed() : p).deleteAttribute("uv")), false)!;
}

const clonedOverrideMaterials = new Map<string, THREE.Material>();

function resolveOverrideMaterial(
  mat: THREE.Material,
  overrides?: Record<string, string>,
): THREE.Material {
  if (!overrides || !(mat.name in overrides)) return mat;
  const hex = overrides[mat.name];
  const key = `${mat.uuid}:${hex}`;
  let cloned = clonedOverrideMaterials.get(key);
  if (!cloned) {
    cloned = mat.clone();
    if ((cloned as THREE.MeshStandardMaterial).color) {
      (cloned as THREE.MeshStandardMaterial).color.set(hex);
    }
    clonedOverrideMaterials.set(key, cloned);
  }
  return cloned;
}

export function addReusableProps(
  scene: THREE.Object3D,
  kind: "parasol" | "sun_lounger" | "plant_pot",
  modelPath: string,
  places: PropPlace[],
  standInMaterial: THREE.Material,
  name: string,
  materialOverrides?: Record<string, string>,
): void {
  if (!places.length) return;
  const up = new THREE.Vector3(0, 1, 0);
  const one = new THREE.Vector3(1, 1, 1);
  const matrices = places.map(
    ({ x, y, z, turn, scale }) =>
      new THREE.Matrix4().compose(
        new THREE.Vector3(x, y, z),
        new THREE.Quaternion().setFromAxisAngle(up, turn ?? 0),
        scale ? new THREE.Vector3(scale, scale, scale) : one,
      ),
  );
  const rough = new THREE.InstancedMesh(standInGeometry(kind), standInMaterial, places.length);
  matrices.forEach((m, i) => rough.setMatrixAt(i, m));
  rough.castShadow = true;
  rough.receiveShadow = true;
  rough.name = name;
  scene.add(rough);

  if (isSmallScreen()) return;

  void loadCatalogGlb(modelPath).then((model) => {
    if (!model || !rough.parent) return;
    const parent = rough.parent;
    const live = new THREE.Matrix4();
    model.traverse((o) => {
      const source = o as THREE.Mesh;
      if (!source.isMesh) return;
      const mat = Array.isArray(source.material)
        ? source.material.map((m) => resolveOverrideMaterial(m, materialOverrides))
        : resolveOverrideMaterial(source.material, materialOverrides);
      const part = new THREE.InstancedMesh(source.geometry, mat, places.length);
      for (let i = 0; i < places.length; i++) {
        rough.getMatrixAt(i, live);
        part.setMatrixAt(i, live.clone().multiply(source.matrixWorld));
        if (places[i].potOnly && /^(schefflera|pot-stem)/.test((source.material as THREE.Material).name)) part.setMatrixAt(i, new THREE.Matrix4().makeScale(0, 0, 0).setPosition(live.elements[12], live.elements[13], live.elements[14]));
      }
      part.computeBoundingSphere();
      part.castShadow = true;
      part.receiveShadow = true;
      part.name = name;
      if (rough.userData.noDrape) part.userData.noDrape = true;
      parent.add(part);
    });
    parent.remove(rough);
  });
}
