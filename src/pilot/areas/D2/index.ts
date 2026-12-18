import { buildParking } from "../D2P";
import { mulberry32 } from "../../util/rng";
import { slab } from "../../util/solid";
import { clamp } from "../../util/geom";
import * as THREE from "three";
import { pilotMaterial } from "../../render/materials/common";
import type { Mats } from "../../scene/materials";
import { MeshBuilder, type V3 } from "../../util/mesh";
import { point } from "../W1/plan";
import { at } from "../W2/plan";
import { mulch, paving } from "../W2/surfaces";
import { edgeAt, mouth, fork, grade, local, ramp, road, street } from "./plan";

// Dedicated metric mesh. No additions to the shared ground uniform tables.
export function buildD2(m: Mats) {
  const group = new THREE.Group();
  group.name = "D2";

  const asphalt = pilotMaterial({
    key: "dali-asphalt",
    surface: `
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  float grit=vnoise2(wp.xz*195.);
  float cloud=fbm2(wp.xz*1.9);
  float tar=vnoise2(wp.xz*33.);
  float wear=smoothstep(.32,.77,cloud+.22*(tar-.5));
  float line=abs(mod(uv.x-2.+1.24,2.48)-1.24);
  float ink=min(max(line-.035,max(2.12-uv.y,uv.y-6.4)),
                max(line-.22,abs(uv.y-2.12)-.04));
  float paint=(1.-smoothstep(-.012,.02,ink))*step(1.75,uv.x)*step(uv.x,44.42);
  s.albedo=mix(vec3(.123,.127,.134),vec3(.245,.235,.216),wear);
  s.albedo=mix(s.albedo,vec3(.73,.72,.68),paint*smoothstep(.15,.54,tar));
  s.albedo*=.68+.55*grit+.12*tar;
  s.rough=.93;
  s.height=.002*grit+.001*tar;
  return s;
}`,
  });
  asphalt.name = "asphalt";
  const batches = new Map<THREE.Material, MeshBuilder>();
  function batch(mat: THREE.Material) {
    if (!batches.has(mat)) batches.set(mat, new MeshBuilder());
    return batches.get(mat)!;
  }
  function v(s: number, r: number, y = grade(s)): V3 {
    const [x, z] = street(s, r);
    return [x, y, z];
  }
  // The inner edge follows the two oblique cuts exactly. Outside the two
  // crossings the road extension is sightline context only.
  const edges = [
    [-70, 2],
    [-2, 2],
    [...local(...point(2, -1.03))],
    [...local(...point(2, 1.03))],
    [2, 6.49],
    [44, 6.49],
    [...local(...at(0, -1))],
    [...local(...at(0, 1))],
    [...local(...at(0, 3.6))],
    [51, 2],
    [105, 2],
  ];
  for (let i = 1; i < edges.length; i++) {
    const [s, r] = edges[i - 1],
      [t, q] = edges[i];
    batch(asphalt).quadUV(
      v(s, -2.4),
      v(t, -2.4),
      v(t, q),
      v(s, r),
      [s, -2.4],
      [t, -2.4],
      [t, q],
      [s, r],
    );
    // Close the visible side below the bay and lane edges.
    batch(m.stucco).quad(v(s, r), v(t, q), v(t, q, 0), v(s, r, 0));
  }
  function block(
    mat: THREE.Material,
    a: number,
    b: number,
    l: number,
    r: number,
    lo: number,
    hi: number,
  ) {
    const [x, z] = street((a + b) / 2, (l + r) / 2);
    batch(mat).obox(x, z, road.ax, road.az, b - a, r - l, lo, hi);
  }
  // IMG_2269/70, 2277. White toe, low plinth and clipped outer hedge.
  for (let i = -70; i < 105; i++) {
    const y = grade(i);
    block(m.painted, i, i + 1, -2.46, -2.19, 0, y + 0.12);
    block(m.stucco, i, i + 1, -2.65, -2.4, y + 0.1, y + 0.42);
    // IMG_2269 and 2554 show the chain-link through short hedge gaps.
    // Retain the supporting plinth and screen beyond the exposed panels.
    if ((i >= 12 && i < 17) || (i >= 35 && i < 38)) continue;
    block(
      m.foliageCore,
      i,
      i + 1,
      -3.8,
      -2.36 + 0.035 * Math.sin(i * 2),
      y + 0.4,
      y + 1.96 + 0.05 * Math.sin(i),
    );
  }

  // Estimated eucalyptus screen behind the hedge (dali_car_park_details).
  // Cluster overlapping crowns around rooted trunks, outside the aisle.
  const random = mulberry32(2269);
  const crowns = new THREE.InstancedMesh(
    new THREE.IcosahedronGeometry(1, 1),
    m.foliageCore,
    16 * 22,
  );
  const crown = new THREE.Object3D();
  for (let i = 0; i < 16; i++) {
    const s = -64 + i * 11 + random() * 3;
    const h = 6 + random() * 5;
    block(m.bark, s - 0.17, s + 0.17, -5.78, -5.44, 0, h);
    for (let j = 0; j < 22; j++) {
      const angle = j * 2.4;
      const [x, z] = street(
        s + Math.min(2.4, j * 0.23) * Math.sin(angle),
        -5.6 + Math.min(2.4, j * 0.23) * Math.cos(angle),
      );
      crown.position.set(x, h - 1.6 + random() * 3.6, z);
      crown.scale.set(1.1 + random(), 1.35 + random() * 1.7, 1.1 + random());
      crown.rotation.set(0.22 * random(), angle, 0.33 * random());
      crown.updateMatrix();
      crowns.setMatrixAt(i * 22 + j, crown.matrix);
    }
  }
  crowns.name = "D2-west-screen";
  crowns.castShadow = crowns.receiveShadow = true;
  group.add(crowns);
  // Fill behind the finite original ground plane, below it wherever the
  // two overlap. These sightline skirts carry no collision or routes.
  for (const [s, t] of [
    [-160, -24],
    [50, 180],
  ]) {
    batch(m.lawn).quad(
      v(s, -35, -0.12),
      v(t, -35, -0.12),
      v(t, 48, -0.12),
      v(s, 48, -0.12),
    );
  }
  for (const [s, t] of [
    [-70, -2],
    [51, 105],
  ]) {
    batch(m.lawn).quad(v(s, 2), v(t, 2), v(t, 6.5), v(s, 6.5));
  }

  // Far planting beyond the straight sightlines. No inferred crossings.
  for (const s of [-69, 103]) {
    block(m.lawn, s - 1, s + 1, 2, 14, 0, 0.78);
    block(m.foliageCore, s - 1, s + 1, 2, 14, 0.79, 2.55);
  }
  // Thin bay kerb and grass shoulder. Keep the last stall short of Eva.
  for (let i = 2; i < 44; i++) {
    const y = grade(i);
    block(m.painted, i, i + 1, 6.46, 6.58, 0, y + 0.1);
    if (i >= 3 && i < 40) {
      // The strip falls toward the house path near Cervantes. Its step
      // diminishes to zero near station 35.5 (dali_strip_levels).
      const edge = (s: number) =>
        grade(s) - 0.23 * clamp((35.5 - s) / 16, 0, 1);
      slab(
        batch(m.lawn),
        [
          v(i, 6.58, y + 0.04),
          v(i + 1, 6.58, grade(i + 1) + 0.04),
          v(i + 1, 9.1, edge(i + 1)),
          v(i, 9.1, edge(i)),
        ],
        0,
        0,
      );
    }
  }

  // The three house-side lanterns in dali_street. Their positions are
  // estimates behind the walking line, not survey marks for the bays.
  for (const [x, z] of [
    [-186.42, 86.57],
    [-178.4, 102.68],
    [-173.2, 113.1],
  ]) {
    // Preserve longitudinal station, but the nominal 5.4 m offset now
    // falls inside a stall. Seat the base in turf beyond the 6.58 m kerb.
    const [s] = local(x, z);
    const r = 6.78,
      y = grade(s);
    block(
      m.stucco,
      s - 0.14,
      s + 0.14,
      r - 0.14,
      r + 0.14,
      y - 0.04,
      y + 0.052,
    );
    const post = (mat: THREE.Material, w: number, a: number, b: number) =>
      block(mat, s - w, s + w, r - w, r + w, y + a, y + b);
    post(m.ironBlack, 0.1, 0, 0.29);
    post(m.ironBlack, 0.049, 0.27, 2.65);
    post(m.ironBlack, 0.17, 2.65, 2.72);
    post(m.lanternPane, 0.135, 2.72, 3.09);
    for (const ds of [-0.14, 0.14])
      for (const dr of [-0.14, 0.14]) {
        block(
          m.ironBlack,
          s + ds - 0.013,
          s + ds + 0.013,
          r + dr - 0.013,
          r + dr + 0.013,
          y + 2.72,
          y + 3.09,
        );
      }
    post(m.ironBlack, 0.2, 3.09, 3.15);
    post(m.ironBlack, 0.13, 3.15, 3.2);
  }

  // Return the parking shoulder against the sides of the W1 inset.
  // The crest and its raised beds are W1's. Leave its transverse slot clear.
  for (const side of [-1, 1]) {
    const verge = (u: number, c: number, y: number): V3 => {
      const [x, z] = point(u, c * side);
      return [x, y, z];
    };
    const outside = side < 0 ? -2 : 2;
    const a = verge(2, 1.08, 0.87),
      b = verge(6.4, 1.1, 0.94);
    const c = v(outside, 6.49, 0.89),
      d = v(outside, 2, 0.87);
    // The road flares to the bay on the south side. Its triangular
    // shoulder starts at the corner, with no strip over the asphalt.
    if (side > 0) {
      const e = verge(6.4, 2.22, 0.938);
      slab(batch(m.lawn), [a, c, e, b], 0, 0);
    } else {
      slab(batch(m.lawn), [d, a, b, c], 0, 0);
    }
  }

  // IMG_2552, 2704. One recessed branch beside the island. The existing
  // Eva grate stays in W2. Only the head of the Patricia slope belongs here.
  const [a, b] = fork;
  const tile = batch(paving());
  function f(u: number, c: number, y = ramp(u, c)): V3 {
    const [x, z] = at(u, c);
    return [x, y, z];
  }
  const wall = batch(m.painted),
    earth = batch(mulch());
  const sections = [
    1, 1.07, 1.14, 1.21, 1.28, 1.35, 1.42, 1.49, 1.56, 3.6, 5.3,
  ];
  for (let i = 1; i < sections.length; i++) {
    const c = sections[i - 1],
      d = sections[i];
    const l = edgeAt(c),
      r = edgeAt(d);
    tile.quadUV(
      f(l, c),
      f(r, d),
      f(b, d),
      f(b, c),
      [l, c],
      [r, d],
      [b, d],
      [b, c],
    );
    if (d <= 3.6) {
      const soil = (u: number, t: number) => f(u, t, 0.88 - 0.001 * u);
      earth.quad(soil(mouth, c), soil(mouth, d), soil(r, d), i === 1 ? soil(r, d) : soil(l, c));
    }
    for (const [u, v] of [
      [l - 0.1, r - 0.1],
      [b, b],
    ]) {
      // The retaining wall stays high on the parking side of the descent.
      const top = (x: number, t: number) => f(x, t, 0.93);
      wall.quad(top(u, c), top(v, d), top(v + 0.1, d), top(u + 0.1, c));
      wall.quad(f(u, c, 0), f(v, d, 0), top(v, d), top(u, c));
      wall.quad(
        top(u + 0.1, c),
        top(v + 0.1, d),
        f(v + 0.1, d, 0),
        f(u + 0.1, c, 0),
      );
      if (i === 1)
        wall.quad(f(u, c, 0), top(u, c), top(u + 0.1, c), f(u + 0.1, c, 0));
      if (i === sections.length - 1)
        wall.quad(top(v, d), f(v, d, 0), f(v + 0.1, d, 0), top(v + 0.1, d));
    }
  }
  // Temporary visual return below the D2b handoff. Keep the lower
  // landing visible without enabling the unbuilt onward connection.
  slab(
    batch(m.lawn),
    [f(0, 5.3, 0.41), f(0, 10, 0.41), f(2.9, 10, 0.41), f(2.9, 5.3, 0.41)],
    0,
    0,
  );
  slab(
    batch(m.lawn),
    [
      f(0, 3.6, 0.83),
      f(0, 5.3, 0.83),
      f(a - 0.1, 5.3, 0.83),
      f(a - 0.1, 3.6, 0.83),
    ],
    0,
    0,
  );
  batch(m.stucco).quad(f(a, 5.3), f(a, 5.3, 0), f(b, 5.3, 0), f(b, 5.3));
  // Close the raised island and the cut soil at the descending fork.
  earth.quad(
    f(0, 3.6, 0.88),
    f(0, 3.6, 0),
    f(a - 0.1, 3.6, 0),
    f(a - 0.1, 3.6, 0.88),
  );
  earth.quad(f(0, 1, 0), f(0, 3.6, 0), f(0, 3.6, 0.88), f(0, 1, 0.88));
  for (const [mat, builder] of batches) {
    const mesh = new THREE.Mesh(builder.build(), mat);
    mesh.name = "D2-" + mat.name;
    mesh.receiveShadow = true;
    mesh.castShadow = mat !== asphalt && builder !== tile;
    group.add(mesh);
  }
  group.add(buildParking(m, group));
  return group;
}
