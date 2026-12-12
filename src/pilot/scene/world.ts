import * as THREE from "three";
import type { QualityPreset } from "../config";
import { pilotMaterial } from "../render/materials/common";

export interface World {
  group: THREE.Group;
}

export async function buildWorld(scene: THREE.Scene, progress: (p: number, t: string) => void, _q: QualityPreset): Promise<World> {
  void _q;
  progress(0.5, "Stub");
  const group = new THREE.Group();
  const mat = pilotMaterial({
    key: "stub",
    surface: `PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){ PS s = newPS(); s.albedo = vec3(0.7, 0.62, 0.5) * (0.85 + 0.3 * fbm3(wp * 3.0)); s.height = fbm3(wp * 40.0) * 0.004; return s; }`,
  });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(200, 200).rotateX(-Math.PI / 2), mat);
  ground.position.set(-160, 0, 50);
  ground.receiveShadow = true;
  group.add(ground);
  for (let i = 0; i < 6; i++) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(3, 6, 3), mat);
    b.position.set(-168 + i * 4, 3, 30);
    b.castShadow = true;
    b.receiveShadow = true;
    group.add(b);
  }
  scene.add(group);
  return { group };
}
