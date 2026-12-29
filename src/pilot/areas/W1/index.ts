import { slab, wallPanel, wallRun } from "../../util/solid";
import { fittings, hoodHalfWidth } from "./detail";
import * as THREE from "three";
import { MeshBuilder } from "../../util/mesh";
import type { Mats } from "../../scene/materials";
import { musa, lane, point, level, profile, seam, join } from "./plan";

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
  const v = (s: number, o: number, h: number): V => {
    const [x, z] = s === join ? seam(o) : point(s, o);
    return [x, h, z];
  };
  const box: Box = (key, a, b, l, r, y, h) => {
    if (key === "coping") {
      slab(batch(key), [v(a, l, h), v(a, r, h), v(b, r, h), v(b, l, h)], h - y);
      return;
    }
    const [x, z] = point((a + b) / 2, (l + r) / 2);
    // obox leaves the soffit open. Close projecting pieces locally.
    if (y > 0) batch(key).quad(v(a, l, y), v(b, l, y), v(b, r, y), v(a, r, y));
    batch(key).obox(x, z, lane.ax, lane.az, b - a, r - l, y, h);
  };
  function add(name: string, b: MeshBuilder, mat: THREE.Material, cast = true) {
    const mesh = new THREE.Mesh(b.build(), mat);
    mesh.name = name;
    mesh.userData.walkSolid = mat === M.stucco;
    mesh.receiveShadow = true;
    mesh.castShadow = cast;
    group.add(mesh);
  }
  const path = new MeshBuilder();
  for (let i = 1; i < profile.length; i++) {
    const [a, y] = profile[i - 1],
      [b, h] = profile[i];
    const half = i === 4 ? 1.12 : 1.03;
    path.quad(v(a, -half, y), v(a, half, y), v(b, half, h), v(b, -half, h));
    for (const side of [-1, 1]) {
      if (side < 0 && a === 10.1) continue;
      const o = half * side;
      const face = [v(a, o, 0), v(b, o, 0), v(b, o, h), v(a, o, y)];
      if (side < 0) face.reverse();
      batch("stucco").quad(face[0], face[1], face[2], face[3]);
    }
  }
  // Aggregate strip under the smaller red grate, IMG_2471.
  // Put the shoulder exactly on the slot datum. The planter terminates here.
  const fascia = batch("stucco");
  path.quad(v(10.1, -1.5, 0.57), v(10.1, -1.03, 0.57), v(11.5, -1.03, 0.57), v(11.5, -1.5, 0.57));
  fascia.quad(v(11.5, -1.5, 0), v(10.1, -1.5, 0), v(10.1, -1.5, 0.57), v(11.5, -1.5, 0.57));
  function endFace(s: number, l: number, r: number, h: number) {
    fascia.quad(v(s, l, 0), v(s, r, 0), v(s, r, h), v(s, l, h));
  }
  endFace(2, -1.03, 1.03, 0.85);

  endFace(11.5, -1.12, -1.5, 0.57);
  endFace(11.5, 1.03, 1.12, 0.57);
  add("W1-paving", path, ground, false);
  // Kerb and raised lawn bounding the incline only. Leave the Dalí footway open.
  box("stucco", 6.4, 10.09, 1, 1.1, 0, 0.98);
  box("lawn", 6.4, 9.99, 1.1, 2.22, 0, 0.938);
  box("painted", 9.99, 10.09, 1.1, 2.22, 0, 0.98);
  // IMG_3086: the lamp stands on a small pad within turf. The white
  // edge turns behind the red outlet instead of filling the whole bed.
  box("stucco", 6.4, 9.12, -2.38, -1.01, 0, 1.05);
  box("stucco", 9.12, 10.1, -1.11, -1.01, 0, 1.055);
  box("stucco", 10, 10.1, -2.38, -1.11, 0, 1.055);
  box("lawn", 9.12, 10, -2.38, -1.11, 0, 1.018);
  box("coping", 9.4, 9.76, -2.06, -1.70, 1.014, 1.054);
  box("stucco", 6.4, 9.12, -2.38, -1.01, 1.05, 1.38);
  box("soil", 6.46, 9.04, -2.32, -1.09, 1.38, 1.391);
  box("stucco", 8.84, 9.16, -1.93, -1.01, 1.38, 1.98);
  box("stucco", 9.12, 9.16, -1.93, -1.11, 1.017, 1.38);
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
    kerb.quad(v(2, l, 0), v(2, r, 0), v(2, r, lo), v(2, l, lo));
    kerb.quad(v(6.4, r, 0), v(6.4, l, 0), v(6.4, l, hi), v(6.4, r, hi));
  }
  box("ironBlack", 10.045, 10.155, -0.91, 0.045, 0.565, 0.578);
  box("terracotta", 10.102, 10.29, -1.28, -1.04, 0.53, 0.578);

  // Existing B0 wall starts at station 13.50. No conjectural gates.
  box("stucco", 11.5, 13.5, -2.11, -1.89, 0, 2.3);
  box("stucco", 11.5, 11.7, -3.12, -2.11, 0, 2.3);
  // #383: one closed shell per material, with no internal faces at
  // station 24.95. The level soil continues beneath the rising rim to B0.
  const section = (s: number, left: number, right: number, top: number) =>
    ({ left: point(s, left), right: point(s, right), base: 0, top });
  wallRun(batch("painted"), [
    section(11.5, -0.99, -0.91, 0.707),
    section(24.95, -0.99, -0.91, 0.707),
    section(25.78, -0.878, -0.758, 0.8),
  ]);
  wallRun(batch("soil"), [
    section(11.5, -1.9, -0.94, 0.69),
    section(24.95, -1.9, -0.94, 0.69),
    section(25.78, -1.9, -0.82, 0.69),
    section(29.65, -1.9, -0.82, 0.69),
  ]);
  box("painted", 11.49, 11.6, -1.89, -0.99, 0, 0.707);
  // Capped returns on both sides of the crossing. Keep clear of the shutter hood.
  box("coping", 11.46, 11.76, -3.15, -1.855, 2.3, 2.35);
  box("coping", 11.76, 13.5, -2.14, -1.855, 2.3, 2.35);
  box("coping", 11.49, 11.75, 0.96, 3.31, 2.49, 2.535);
  box("coping", 11.75, 13.652, 0.96, 1.29, 2.49, 2.535);
  box("coping", 14.848, 15.42, 0.96, 1.29, 2.49, 2.535);

  // Build reveals against the registry shell clipped at o=1.9 by B0.
  // End the last bay on the actual s=25.655 Miguel jamb.
  function bay(i: number, a: number, b: number, top: number) {
    const { s, face, width, sill, head } = windows[i];
    const l = s - width / 2,
      r = s + width / 2,
      back = i === 0 ? 1.26 : 1.91;
    if (i === 0) {
      // The stepped hood owns the soffit. Stop the jambs at its base.
      wallPanel(batch("stucco"), lane, face, back, [
        [a, 0], [b, 0], [b, top], [s + hoodHalfWidth, top], [s + hoodHalfWidth, head],
        [r, head], [r, sill], [l, sill], [l, head], [s - hoodHalfWidth, head],
        [s - hoodHalfWidth, top], [a, top],
      ]);
    } else {
      wallPanel(batch("stucco"), lane, face, back,
        [[a, 0], [b, 0], [b, top], [a, top]],
        [[[l, sill], [r, sill], [r, head], [l, head]]]);
    }
    box("timberDark", l, r, face + 0.12, face + 0.18, sill, head);
    if (i) box("painted", a, b, face - 0.05, face, 0, 0.81);
  }
  bay(0, 11.52, 15.42, 2.49);
  bay(1, 15.42, 19.72, 6.26);
  bay(2, 19.72, 25.65, 6.26);
  box("stucco", 11.52, 11.72, 1.26, 3.28, 0, 2.49);
  // Local earth bank seats the pseudostem without raising the private
  // garden floor or changing the public path. The foot meets the y=0 plane.
  const bed = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 1.05, musa.soil, 20), M.soilMound);
  bed.name = "W1-Musa-bed";
  bed.position.set(musa.x, musa.soil / 2, musa.z);
  bed.receiveShadow = true;
  group.add(bed);
  fittings(group, box, batch, windows);
  // Materials supplied by B0 are shared. Only dispose W1-owned resources.
  group.userData.dispose = () => {
    group.removeFromParent();
    group.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return;
      child.geometry.dispose();
      if (child.name.startsWith("banana-") || child.name === "W1-sign") {
        child.material.map?.dispose();
        child.material.dispose();
      }
    });
  };
  for (const [key, b] of batches) add("W1-" + key, b, M[key]);
  return group;
}
