import * as THREE from "three";
import { buildLoiraWall, wallData } from "./shared/loiraGeometry";
import { barrierRings } from "./boundaries";
import { plasterMaterial, surfaceTexture } from "./materials";
import { siteY } from "./terrain";

export const loiraWall = wallData;
export const loiraWallRings = () => barrierRings([{ ...loiraWall, solid: true }]);

export function addLoiraBoundary(scene: THREE.Scene): void {
  const plaster = plasterMaterial("#fffdf5");
  const iron = new THREE.MeshStandardMaterial({ color: "#302e2c", roughness: 0.68 });
  const tile = new THREE.MeshStandardMaterial({ map: surfaceTexture("paving"), color: "#ba8068", roughness: 0.88 });

  scene.add(buildLoiraWall(siteY, { plaster, iron, tile }));
}
