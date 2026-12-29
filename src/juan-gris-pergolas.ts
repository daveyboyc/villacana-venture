import * as THREE from "three";
import { plasterMaterial } from "./materials";
import { buildJuanGrisPergolas } from "./shared/juanGrisPergolas";

export { juanGrisPergolas, juanGrisPergolaPostRings } from "./shared/juanGrisPergolas";

export function addJuanGrisPergolas(scene: THREE.Scene, ground: (x: number, z: number) => number): void {
  const timber = new THREE.MeshStandardMaterial({ color: "#352b29", roughness: 0.9 });
  const plaster = plasterMaterial("#fffdf5");
  scene.add(buildJuanGrisPergolas(ground, { timber, plaster }));
}
