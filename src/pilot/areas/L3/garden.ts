import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { garden } from "../../../../data/south_pool_garden.json";
import { candelabraCactus } from "../../../candelabra-cactus";
import { standardMaterial } from "../../../materials";
import { segmentStrip } from "../../../mesh-kit";
import { dragonTree } from "../../../spiky-trees";
import type { Vec2 } from "../../../types";

// Metres across and deep. A crown can overhang the lawn, but all four
// stems at the foot of the yucca must remain inside the solid footprint.
const size = {
  yucca: [0.68, 0.54], cactus: [0.74, 0.58], bollard: [0.19, 0.19],
  chair: [0.78, 0.84], bench: [1.64, 0.84],
};
export const gardenFootprints = garden.map(({ at: [x, z], yaw, kind }) => {
  const [width, depth] = size[kind as keyof typeof size];
  const angle = T.MathUtils.degToRad(yaw);
  const end = (s: number): Vec2 => [x + s * Math.cos(angle), z - s * Math.sin(angle)];
  return segmentStrip(end(-width / 2), end(width / 2), depth);
});

function part(geometry: T.BufferGeometry, color: number, roughness = 0.85) {
  const mesh = new T.Mesh(geometry, standardMaterial({ color, roughness }));
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.userData.walkSolid = true;
  return mesh;
}

// Dark green flanged base, collar and rounded opal cap in IMG_2977 and 2644.
function bollard() {
  const body = new T.LatheGeometry([
    [0.095, -0.04], [0.095, 0.04], [0.082, 0.055], [0.071, 0.28],
    [0.078, 0.29], [0.078, 0.31], [0, 0.31],
  ].map(([r, y]) => new T.Vector2(r, y)), 16);
  const cap = new T.CapsuleGeometry(0.069, 0.14, 5, 10).translate(0, 0.37, 0);
  return new T.Group().add(part(body, 0x203f36), part(cap, 0xffefae, 0.41));
}

// IMG_2645, padded panels in a slim dark frame. IMG_3034 has a
// light woven armchair tucked between the hedge and the turret.
function seat(double: boolean, floor: (x: number, z: number) => number) {
  const frame: T.BufferGeometry[] = [], pads: T.BufferGeometry[] = [];
  const width = double ? 1.56 : 0.7;
  for (const x of [-width / 2, width / 2]) {
    for (const z of [-0.28, 0.28]) {
      // Keep the arms level while each foot meets its own patch of lawn.
      const leg = new T.BoxGeometry(0.035, 0.68, 0.04).rotateX(z < 0 ? -0.09 : 0).translate(x, 0.30, z);
      const v = leg.attributes.position;
      for (let i = 0; i < v.count; i++)
        if (v.getY(i) < 0) v.setY(i, floor(v.getX(i), v.getZ(i)) - 0.02);
      leg.computeVertexNormals();
      frame.push(leg);
    }
    frame.push(new T.BoxGeometry(0.057, 0.044, 0.72).translate(x, 0.64, 0));
    if (!double) for (let i = 0; i < 15; i++)
      frame.push(new T.CylinderGeometry(0.016, 0.016, 0.36, 6).translate(x, 0.45, -0.3 + i * 0.042));
  }
  for (const z of [-0.28, 0.28]) frame.push(new T.BoxGeometry(width, 0.06, 0.04).translate(0, 0.3, z));
  for (const x of double ? [-0.38, 0.38] : [0]) {
    const w = double ? 0.745 : 0.65;
    pads.push(new RoundedBoxGeometry(w, 0.13, 0.72, 2, 0.05).translate(x, 0.39, 0));
    for (const y of [0.60, 0.87])
      pads.push(new RoundedBoxGeometry(w, 0.28, 0.14, 2, 0.05).rotateX(-0.18).translate(x, y, -0.24 - (y - 0.6) * 0.18));
  }
  return new T.Group().add(part(mergeGeometries(frame), double ? 0x292526 : 0xb7a585), part(mergeGeometries(pads), 0xeee8d6));
}

function yucca() {
  const plant = new T.Group();
  // Three spreading stems and a much lower rosette under them (IMG_2644).
  for (const [i, [x, z, tilt, height]] of [
    [-0.19, 0, 0.23, 3.9], [0.02, -0.1, 0.04, 4.18], [0.2, 0, -0.25, 3.82], [0, 0.14, -0.12, 1.96],
  ].entries()) {
    const stem = dragonTree({ height, leaf: 0.97, heads: 1, seed: 2644 + i, fork: 0.32 });
    // Thin only the woody radii, keeping every endpoint at its leaf cluster.
    for (const mesh of stem.children) if (mesh instanceof T.Mesh && mesh.name !== "dragon-tree-leaves") {
      mesh.scale.set(0.43, 1, 0.43);
      mesh.userData.walkSolid = true;
    }
    stem.rotation.z = tilt;
    stem.position.set(x, 0, z);
    plant.add(stem);
  }
  return plant;
}

export function gardenObjects(ground: (x: number, z: number) => number) {
  const group = new T.Group();
  group.name = "south-garden-objects";
  for (const { id, kind, yaw, at: [x, z] } of garden) {
    const angle = T.MathUtils.degToRad(yaw), y = ground(x, z);
    const floor = (u: number, v: number) =>
      ground(x + u * Math.cos(angle) + v * Math.sin(angle), z - u * Math.sin(angle) + v * Math.cos(angle)) - y;
    const object = kind === "yucca" ? yucca() :
      kind === "cactus" ? candelabraCactus({ height: 4.55, spread: 1.78, seed: 2349, trunks: 3 }) :
      kind === "bollard" ? bollard() : seat(kind === "bench", floor);
    object.name = id;
    object.rotation.y = angle;
    object.position.set(x, y - (kind === "cactus" ? 0.035 : 0), z);
    group.add(object);
  }
  return group;
}
