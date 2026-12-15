import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import map from "../../../../public/map/skeleton.json";
import { surfaceTexture } from "../../../materials";
import { bindCoastMaterials } from "../P2/materials";
import { buildMotes } from "../../scene/motes";
import type { World } from "../../scene/world";
import { axis, local } from "./views";
import { clay } from "./materials";

// Smoothed terrain samples. Keep the entire T level, then ease into the J2 datum.
const ease = T.MathUtils.smoothstep;
function grade(s: number, d: number) {
  return (
    -0.14 +
    0.2 * (1 - ease(s, -9, -1)) +
    0.23 * ease(s, 38, 53) +
    (-0.08 * ease(d, 1, 6) +
      0.1 * ease(d, 32, 55) -
      0.09 * ease(d, 56, 69) +
      0.174 * ease(d, 70, 79.2)) *
      (1 - ease(Math.abs(s), 1, 8))
  );
}
function walkable(x: number, z: number) {
  const [s, d] = local(x, z);
  return (
    (s > -16.1 && s < 52 && Math.abs(d) < (s < 0 ? 0.56 : 0.36)) ||
    (d > 0 && d < 79 && Math.abs(s) < 0.34)
  );
}
export function buildEva(scene: T.Scene): Omit<World, "arch" | "mats"> {
  const group = new T.Group();
  group.name = "E2";
  group.position.set(axis.ox, 0, axis.oz);
  group.rotation.y = -Math.atan2(axis.az, axis.ax);
  function mesh(
    name: string,
    geo: T.BufferGeometry,
    mat: T.Material,
    x = 0,
    y = 0,
    z = 0,
  ) {
    const m = new T.Mesh(geo, mat);
    m.name = name;
    m.position.set(x, y, z);
    m.receiveShadow = true;
    m.castShadow = name !== "course";
    group.add(m);
    return m;
  }
  const paint = (color: number) => new T.MeshStandardMaterial({ color });
  const stone = paint(0xb6ab98),
    white = paint(0xf9f6ef),
    square = clay(false),
    oct = clay(true);
  function sheet(
    a: number,
    b: number,
    c: number,
    e: number,
    mat: T.Material,
    pitch: number,
    offset = 0,
    step = 0.25,
  ) {
    const n = Math.ceil((b - a) / step),
      m = Math.ceil((e - c) / step);
    const geo = new T.PlaneGeometry(b - a, e - c, n, m)
      .rotateX(-Math.PI / 2)
      .translate((a + b) / 2, 0, (c + e) / 2);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const s = a + ((b - a) * (i % (n + 1))) / n,
        d = c + ((e - c) * Math.floor(i / (n + 1))) / m;
      p.setX(i, s);
      p.setZ(i, d);
      p.setY(i, grade(s, d) + offset);
      geo.attributes.uv.setXY(
        i,
        (s + (pitch === 0.4 ? 0.2 : 0)) / pitch / 8,
        (d - (pitch === 0.4 ? 1 : 0)) / pitch / 8 +
          (mat === oct || a === 2.15 ? 1 / 16 : 0),
      );
    }
    geo.computeVertexNormals();
    mesh(offset ? "ground" : "course", geo, mat);
  }
  sheet(
    -56,
    92,
    -46,
    116,
    new T.MeshStandardMaterial({
      map: surfaceTexture("turf"),
      color: 0x91a75d,
    }),
    0.65,
    -0.025,
    1,
  );
  // Each strip ends on the same section as its neighbour, with one UV origin.
  sheet(-17, 2.15, -0.86, 0.86, square, 0.43);
  for (const d of [-1, 0.86]) sheet(-17, 2.15, d, d + 0.14, stone, 0.43);
  sheet(-12.29, -11.43, -4.45, -1, square, 0.43);
  sheet(2.15, 16.77, -0.645, 0.645, square, 0.43);
  sheet(16.77, 52.25, -0.6, 0.6, oct, 0.24);
  sheet(-0.6, 0.6, 1, 46.2, square, 0.4);
  sheet(-0.6, 0.6, 46.2, 79.2, oct, 0.24);
  // Retain registry footprints and holes. Avoid generic garden/gate generation.
  for (const b of map.buildings) {
    const ring = (r: number[][]) =>
      r.map(([x, z]) => {
        const [s, d] = local(x, z);
        return new T.Vector2(s, -d);
      });
    const pts = ring(b.ring);
    if (
      !b.floors ||
      !pts.some((p) => p.x > -35 && p.x < 80 && p.y < 25 && p.y > -100)
    )
      continue;
    const shape = new T.Shape(pts);
    for (const h of b.holes ?? []) shape.holes.push(new T.Path(ring(h)));
    mesh(
      b.id,
      new T.ExtrudeGeometry(shape, {
        depth: 3 * b.floors + 1,
        bevelEnabled: false,
      }).rotateX(-Math.PI / 2),
      white,
      0,
      -1,
    );
  }
  function box(
    name: string,
    s: number,
    d: number,
    w: number,
    h: number,
    l: number,
    base: number,
    mat = white,
    r = 0.025,
  ) {
    return mesh(
      name,
      new RoundedBoxGeometry(w, h, l, 2, r),
      mat,
      s,
      grade(s, d) + base + h / 2,
      d,
    );
  }
  // Gate silhouette beyond the closed walking limit.
  for (const side of [-1, 1]) {
    box("pier", -16.35, side * 0.95, 0.37, 2.45, 0.4, -0.15);
    box("wing", -16.35, side * 2.225, 0.25, side < 0 ? 1.6 : 2.2, 2.15, -0.15);
  }
  box("lintel", -16.35, 0, 0.49, 0.19, 2.5, 2.2);
  box("return", -14.25, -3.22, 4.2, 1.6, 0.22, -0.15);
  // Details
  bindCoastMaterials(group);
  group.add(new T.HemisphereLight(0xfffaff, 0xe4caa8, 1.8));
  scene.add(group);
  return {
    group,
    groundY: (x, z) => grade(...local(x, z)),
    walkable,
    surfaceAt: () => "tile",
    coverAt: () => 0,
    airs: [],
    lights: [],
    emitters: [],
    motes: buildMotes([]),
  };
}
