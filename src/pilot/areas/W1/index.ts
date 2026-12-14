import { garden } from "./garden";
import { fittings } from "./detail";
import * as THREE from "three";
import { MeshBuilder } from "../../util/mesh";
import type { Mats } from "../../scene/materials";
import { lane, point, level, profile, seam, join } from "./plan";

type V = [number, number, number];
export type Box = (mat: keyof Mats, a: number, b: number, l: number, r: number, y: number, h: number) => void;
export const windows = [
  // IMG_3091 south wall recess, IMG_2273 & 3093 projecting grilles.
  { s: 14.25, face: 0.99, width: 0.84, sill: 1.42, head: 2.46 },
  { s: 17.48, face: 1.13, width: 1.33, sill: 1.13, head: 2.86 },
  { s: 22.83, face: 0.97, width: 1.18, sill: 1.13, head: 2.86 },
];

export function buildW1(M: Mats, ground: THREE.Material) {
  const group = new THREE.Group();
  group.name = "W1";
  const batches = new Map<keyof Mats, MeshBuilder>();
  function batch(key: keyof Mats) {
    if (!batches.has(key)) batches.set(key, new MeshBuilder());
    return batches.get(key)!;
  }
  const box: Box = (key, a, b, l, r, y, h) => {
    const [x, z] = point((a + b) / 2, (l + r) / 2);
    batch(key).obox(x, z, lane.ax, lane.az, b - a, r - l, y, h);
  };
  function add(name: string, b: MeshBuilder, mat: THREE.Material, cast = true) {
    const mesh = new THREE.Mesh(b.build(), mat);
    mesh.name = name;
    mesh.receiveShadow = true;
    mesh.castShadow = cast;
    group.add(mesh);
  }
  const v = (s: number, o: number, h: number): V => {
    const [x, z] = s === join ? seam(o) : point(s, o);
    return [x, h, z];
  };
  const path = new MeshBuilder();
  for (let i = 1; i < profile.length; i++) {
    const [a, y] = profile[i - 1],
      [b, h] = profile[i];
    const half = i === 4 ? 1.12 : 1.03;
    path.quad(v(a, -half, y), v(a, half, y), v(b, half, h), v(b, -half, h));
    for (const side of [-1, 1]) {
      const o = half * side;
      const face = [v(a, o, 0), v(b, o, 0), v(b, o, h), v(a, o, y)];
      if (side < 0) face.reverse();
      batch("stucco").quad(face[0], face[1], face[2], face[3]);
    }
  }
  // Aggregate strip under the smaller red grate, IMG_2471.
  path.quad(v(10.06, -1.5, 0.574), v(10.06, -1.03, 0.574), v(11.5, -1.03, 0.57), v(11.5, -1.5, 0.57));
  add("W1-paving", path, ground, false);
  // Kerb and raised lawn bounding the incline only. Leave the Dalí footway open.
  box("stucco", 6.4, 10.09, 1, 1.1, 0, 0.98);
  box("lawn", 6.4, 10, 1.1, 2.22, 0.86, 0.938);
  box("painted", 9.99, 10.09, 1.1, 2.22, 0, 0.98);
  box("stucco", 6.4, 10.06, -2.38, -1.01, 0, 1.055);
  box("stucco", 6.4, 9.12, -2.38, -1.01, 1.05, 1.38);
  box("soil", 6.46, 9.04, -2.32, -1.09, 1.38, 1.391);
  box("stucco", 8.84, 9.16, -1.93, -1.01, 1.38, 1.98);
  for (const side of [-1, 1]) {
    const l = side < 0 ? -1.08 : 0.99,
      r = l + 0.09;
    const kerb = batch("painted");
    const lo = level(2) + 0.023,
      hi = level(6.4) + 0.023;
    kerb.quad(v(2, l, lo), v(2, r, lo), v(6.4, r, hi), v(6.4, l, hi));
    for (const [a, b, o] of [
      [2, 6.4, r],
      [6.4, 2, l],
    ])
      kerb.quad(v(a, o, 0), v(b, o, 0), v(b, o, level(b) + 0.023), v(a, o, level(a) + 0.023));
    kerb.quad(v(2, r, 0), v(2, l, 0), v(2, l, lo), v(2, r, lo));
  }
  box("ironBlack", 10.045, 10.155, -0.91, 0.045, 0.565, 0.578);
  box("terracotta", 10.07, 10.29, -1.28, -1.04, 0.53, 0.578);

  // Existing B0 wall starts at station 13.50. No conjectural gates.
  box("stucco", 11.5, 13.5, -2.11, -1.89, 0, 2.3);
  box("stucco", 11.5, 11.7, -3.12, -2.11, 0, 2.3);
  box("soil", 11.5, 25.64, -1.9, -0.93, 0, 0.69);
  box("painted", 11.5, 24.95, -1, -0.9, 0, 0.735);
  // Return to the existing narrower bed without a broken white edge.
  const kerb = batch("painted");
  const toe = v(24.95, -0.9, 0.735),
    heel = v(24.95, -1, 0.735);
  const end = v(25.78, -0.758, 0.8),
    back = v(25.78, -0.878, 0.8);
  kerb.quad(heel, toe, end, back);
  kerb.quad(toe, v(24.95, -0.9, 0), v(25.78, -0.758, 0), end);
  kerb.quad(heel, back, v(25.78, -0.878, 0), v(24.95, -1, 0));
  batch("soil").quad(v(24.95, -1, 0.69), v(25.78, -0.878, 0.69), v(25.78, -1, 0.69), v(24.95, -1.01, 0.69));
  box("painted", 11.5, 11.6, -1.89, -1, 0, 0.735);

  // Build reveals against the registry shell clipped at o=1.9 by B0.
  // End the last bay on the actual s=25.655 Miguel jamb.
  function bay(i: number, a: number, b: number, top: number) {
    const { s, face, width, sill, head } = windows[i];
    const l = s - width / 2,
      r = s + width / 2,
      back = i === 0 ? 1.26 : 1.91;
    box("stucco", a, l, face, back, 0, top);
    box("stucco", r, b, face, back, 0, top);
    box("stucco", l, r, face, back, 0, sill);
    box("stucco", l, r, face, back, head, top);
    box("timberDark", l, r, face + 0.12, face + 0.18, sill, head);
    if (i) box("painted", a, b, face - 0.05, face, 0, 0.81);
  }
  bay(0, 11.52, 15.42, 2.49);
  bay(1, 15.42, 19.72, 6.26);
  bay(2, 19.72, 25.65, 6.26);
  box("stucco", 11.52, 11.72, 1.26, 3.28, 0, 2.49);
  garden(group, batch);
  fittings(group, box, batch, windows);
  // Materials supplied by B0 are shared. Only dispose W1-owned resources.
  group.userData.dispose = () => {
    group.removeFromParent();
    group.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return;
      child.geometry.dispose();
      if (child.name === "W1-garden" || child.name === "W1-sign") {
        child.material.map?.dispose();
        child.material.dispose();
      }
    });
  };
  for (const [key, b] of batches) add("W1-" + key, b, M[key]);
  return group;
}
