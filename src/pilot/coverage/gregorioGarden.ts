import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { MeshSurfaceSampler } from "three/examples/jsm/math/MeshSurfaceSampler.js";
import { mulberry32 } from "../util/rng";
import { Details } from "../../gregorio-detail";
import { Planting } from "../kit/planting";
import { FrontKit, joinery } from "../kit/frontKit";
import data from "../../../data/gregorio_surroundings.json";

// Inferred trims live within the existing closed volumes. Fit them after
// the movement boundaries have been taken from the original sign and arrow.
function fittings(group: T.Group) {
  for (const frame of group.getObjectsByProperty("name", "gregorio-ne-window")) {
    const kit = new FrontKit();
    for (const edge of [-0.86, 0.54]) {
      joinery(kit, { s: [edge, edge + 0.32], foot: -0.66, spring: 0.66, crown: 0.66,
        leaves: 1, kind: "shutters" }, 0.21, 0.065);
    }
    const shutters = kit.meshes("gregorio-shutters");
    shutters.userData.confidence = "inferred";
    frame.add(shutters);
  }

  const d = new Details(), sign = data.monumentSign;
  const h = sign.height, end = sign.width / 2 + 0.28;
  const face = sign.depth / 2;
  const arrowX = -sign.width / 2 - 0.58;
  // Return the painted face to the wall and frame the existing board.
  d.box([sign.width - 0.16, h - 0.24, 0.016], [0, h / 2 + 0.02, face + 0.006], 0xeae1d1);
  for (const side of [-1, 1]) {
    d.box([0.031, h - 0.22, 0.04], [side * (sign.width / 2 - 0.08), h / 2 + 0.02, face + 0.015], 0xa86549);
    d.box([0.56, 0.012, 0.04], [arrowX, 0.86 + side * 0.134, 0.222], 0x35332f);
    d.box([0.012, 0.26, 0.04], [arrowX + side * 0.274, 0.86, 0.222], 0x35332f);
    for (let i = 0; i <= 17; i++) {
      const x = (end - 0.066) * (i / 8.5 - 1);
      d.rod([x, h, side * 0.43], [x, h + 0.34, 0], 0.059, [0xb76a45, 0xce8557, 0xa9593b][i % 3]);
    }
    d.box([1.97, 0.032, 0.04], [0, h / 2 + 0.02 + side * 0.7, 0.225], 0xa86549);
    for (const dy of [-0.11, 0.11]) {
      const x = -sign.width / 2 - 0.58 + side * 0.25;
      d.rod([x, 0.86 + dy, 0.238], [x, 0.86 + dy, 0.246], 0.012, 0x726b62);
    }
  }
  d.rod([-end, h + 0.34, 0], [end, h + 0.34, 0], 0.078, 0xd48a5d);
  d.finish(group.getObjectByName(sign.id)!, "gregorio-sign-trim");

  const { id, rest, pivot } = data.calleDeLaLuz.barrier;
  const arm = group.getObjectByName(id)!;
  const length = Math.hypot(rest[0] - pivot[0], rest[1] - pivot[1]);
  for (const dx of [-0.077, 0.077]) for (const dz of [-0.077, 0.077])
    d.rod([length + dx, 0, dz], [length + dx, 0.023, dz], 0.014, 0x635d58);
  d.box([0.287, 0.69, 0.01], [-0.19, 0.46, -0.05], 0x736f66);
  d.box([0.276, 0.679, 0.012], [-0.19, 0.46, -0.044], 0xedece7);
  d.box([0.019, 0.091, 0.017], [-0.086, 0.52, -0.035], 0x454341);
  d.finish(arm, "gregorio-barrier-fittings");
}

export function gardenAndFittings(group: T.Group, floors: T.Mesh[]) {
  fittings(group);
  const leaves = new Planting(640);
  const leafMat = new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide });
  function attach(parent: T.Object3D, geometry = leaves.takeGeometry()) {
    const mesh = new T.Mesh(geometry, leafMat);
    mesh.name = "gregorio-leaves";
    mesh.userData.confidence = "inferred";
    mesh.castShadow = mesh.receiveShadow = true;
    parent.add(mesh);
  }
  const undergrowth = new Planting(656);
  const facing: T.BufferGeometry[] = [];
  for (const bush of group.getObjectsByProperty("name", "gregorio-front-bed")) {
    leaves.cover(bush.position, bush.scale.clone().multiplyScalar(0.392));
    // The upper hemisphere alone leaves the whole front of the mound
    // bare at ramp height. Turn a second fan towards the low rock edge.
    undergrowth.cover(new T.Vector3(), new T.Vector3(0.397, 0.394, 0.396));
    facing.push(undergrowth.takeGeometry().rotateX(1.73)
      .scale(bush.scale.x, bush.scale.y, bush.scale.z).translate(...bush.position.toArray()));
    // Lower sprays facing the rocks break up the straight edge below
    // the flowers. Anchor each fan inside the existing planted strip.
    for (const side of [-1, 1]) {
      const root = bush.position.clone().add(new T.Vector3(side * 0.14, -0.126, 0.164));
      undergrowth.cover(root, new T.Vector3(0.19, 0.226 + 0.09 * Math.sin(4 * root.x), 0.216));
    }
    facing.push(undergrowth.takeGeometry());
  }
  attach(group.getObjectByName("gregorio-architecture")!, mergeGeometries([leaves.takeGeometry(), ...facing]));
  const verge = group.getObjectsByProperty("name", "gregorio-luz-hedge");
  // Clip the added sprays on the diagonal between successive stems. The
  // scaled mounds already fill almost the entire interval along the wall.
  for (const [i, bush] of verge.entries()) {
    leaves.hedge(new T.Vector3(), 0.76, true, true, true);
    leaves.cover(new T.Vector3(), new T.Vector3(0.474, 0.474, 0.474));
    const foliage = leaves.takeGeometry(), p = foliage.getAttribute("position");
    for (const neighbour of [verge[i - 1], verge[i + 1]]) {
      if (!neighbour) continue;
      const axis = neighbour.position.clone().sub(bush.position).setY(0);
      const reach = axis.length() * 0.42;
      axis.normalize();
      const point = new T.Vector3();
      for (let k = 0; k < p.count; k++) {
        point.fromBufferAttribute(p, k).multiply(bush.scale);
        const excess = point.dot(axis) - reach;
        if (excess <= 0) continue;
        point.addScaledVector(axis, -excess).divide(bush.scale);
        p.setXYZ(k, point.x, point.y, point.z);
      }
    }
    foliage.computeVertexNormals();
    attach(bush, foliage);
  }
  const front = group.getObjectByName("gregorio-se-facade")!;
  for (const at of [0.49, 11.02]) {
    leaves.vine(0, 0);
    attach(front, leaves.takeGeometry().rotateY(-Math.PI / 2).translate(at, 0, 1.25));
  }

  // Fork the three inherited broadleaf stems below the crown. Seed the
  // branches at their existing lawn supports, never on the public apron.
  const sprays: T.BufferGeometry[] = [];
  const d = new Details(), ray = new T.Raycaster();
  ray.ray.direction.set(0, -1, 0);
  for (const { kind, at: [x, z], scale } of data.planting.trees) {
    if (kind !== "tree") continue;
    ray.ray.origin.set(x, 40, z);
    const base = ray.intersectObjects(floors, false)[0];
    if (!base) continue;
    const y = base.point.y;
    for (let i = 0; i < 5; i++) {
      const a = i * 2.4 + x, dx = Math.cos(a) * scale, dz = Math.sin(a) * scale;
      const point = (reach: number, height: number, bend = 0): [number, number, number] =>
        [x + reach * dx - bend * dz, y + height * scale, z + reach * dz + bend * dx];
      const knee = point(0.37, 1.14 + i * 0.1), fork = point(0.81, 1.96 + i * 0.12, 0.19);
      d.rod(point(0.035, 0.09), knee, 0.15, 0x615042, 0.109);
      d.rod(knee, fork, 0.113, 0x655243, 0.084);
      for (const dir of [-1, 1]) {
        const tip = point(1.39, 2.76 + i * 0.19, dir * 0.56);
        d.rod(fork, tip, 0.081, 0x574537, 0.026);
        const crown = new T.DodecahedronGeometry(1, 1).scale(0.94, 0.65, 0.92);
        d.put(crown.rotateY(a).translate(...tip),
          dir === 1 ? 0x435d2c : 0x506737);
        // Tilt the lower layer down to dress the visible underside of
        // the forks. Use the live branch tip, including the site datum.
        leaves.cover(new T.Vector3(), new T.Vector3(0.45, 0.385, 0.48));
        sprays.push(leaves.takeGeometry().rotateX(Math.PI - 0.34).rotateY(a + dir)
          .scale(2.16, 1.82, 2.1).translate(...tip));
        // Turn the kit's ground cover outwards around each branch tip so
        // that the crown also reads as foliage when viewed from below.
        for (const side of [-1, 1]) {
          leaves.cover(new T.Vector3(), new T.Vector3(0.5, 0.53, 0.48));
          leaves.cover(new T.Vector3(), new T.Vector3(0.53, 0.49, 0.51));
          sprays.push(leaves.takeGeometry().rotateX(side * Math.PI / 2)
            .rotateY(a).scale(2.15, 1.56, 2.15).translate(...tip));
        }
      }
    }
  }
  const boughs = new T.Group();
  boughs.name = "gregorio-boughs";
  d.finish(boughs, "gregorio-branches");
  attach(boughs, mergeGeometries(sprays));
  group.add(boughs);
}

// Kit leaf fans over the smooth, low-poly crown of the broadleaf model.
// Source the three existing poses by identity, including the two supplied
// by northLanes. Never modify its instances, materials or cached model.
export function dressCrowns(group: T.Group, stage: T.Scene) {
  const kit = new Planting(640);
  const random = mulberry32(640);
  const up = new T.Vector3(0, 1, 0);
  const point = new T.Vector3(), normal = new T.Vector3(), v = new T.Vector3();
  const turn = new T.Quaternion();
  const poses: T.Matrix4[] = [];
  let source: T.InstancedMesh | undefined;
  for (const parent of [stage, group]) {
    for (const mesh of parent.children) {
      if (!(mesh instanceof T.InstancedMesh) || mesh.name !== "plant:tree" ||
          mesh.material.name !== "broadleaf") continue;
      for (let i = 0; i < mesh.count; i++) {
        const matrix = new T.Matrix4();
        mesh.getMatrixAt(i, matrix);
        point.setFromMatrixPosition(matrix);
        if (!data.planting.trees.some(({ kind, at }) => kind === "tree" &&
          Math.hypot(point.x - at[0], point.z - at[1]) < 0.001)) continue;
        poses.push(matrix);
        source = mesh;
      }
    }
  }
  if (!source) return;
  // The bundled Three implementation supports a seeded generator, though
  // this version of its declaration file omits the setter.
  const sampler = new MeshSurfaceSampler(source) as MeshSurfaceSampler & {
    setRandomGenerator(fn: () => number): void;
  };
  sampler.setRandomGenerator(random);
  sampler.build();
  // Kit cover emits two triangles per leaf. Draw the kit at zero radius
  // then seat each pair on a sampled face, including the lower canopy.
  const origin = new T.Vector3();
  for (let i = 0; i < 52; i++) kit.cover(origin, origin);
  const foliage = kit.takeGeometry(), p = foliage.getAttribute("position");
  for (let i = 0; i < p.count; i += 6) {
    sampler.sample(point, normal);
    turn.setFromUnitVectors(up, normal);
    const size = 2.5 + random() * 1.6;
    for (let j = i; j < i + 6; j++) {
      v.fromBufferAttribute(p, j).multiplyScalar(size).applyQuaternion(turn).add(point);
      p.setXYZ(j, v.x, v.y, v.z);
    }
  }
  foliage.computeVertexNormals();
  const material = new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide });
  for (const matrix of poses) {
    const leaves = new T.Mesh(foliage, material);
    leaves.name = "gregorio-crown-sprays";
    leaves.userData.confidence = "inferred";
    leaves.receiveShadow = true;
    leaves.applyMatrix4(matrix);
    group.add(leaves);
  }
}
