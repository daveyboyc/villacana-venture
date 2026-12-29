import { DoubleSide, Group, Mesh, ShapeUtils, Vector2, Vector3 } from "three";
import { pilotMaterial } from "../../render/materials/common";
import type { Mats } from "../../scene/materials";
import { MeshBuilder, type V3 } from "../../util/mesh";
import { toWorld } from "../../util/geom";
import { hashString, mulberry32 } from "../../util/rng";
import { plantSprays } from "../../util/planting";
import { slab } from "../../util/solid";
import { rod, xyz } from "../W1/forms";
import { buildSouthGate } from "./gate";
import { at, beds, fronts } from "./plan";

// Positive-winding, orthogonal footprints in gate metres. Offset each
// corner by its two inward normals, including the 70 mm return at a=2.4.
function planter(bed: (typeof beds)[number], wall: MeshBuilder, cap: MeshBuilder, soil: MeshBuilder) {
  const ring = bed.outline,
    n = ring.length;
  function contour(inset: number, y: number): V3[] {
    return ring.map(([a, c], i) => {
      const prev = ring[(i + n - 1) % n],
        next = ring[(i + 1) % n];
      const [x, z] = at(a - inset * Math.sign(next[1] - prev[1]), c + inset * Math.sign(next[0] - prev[0]));
      return [x, y, z];
    });
  }
  const h = bed.height,
    d = bed.wall,
    surface = h - 0.052;
  const foot = contour(0.012, 0),
    lip = contour(0.012, h - 0.04);
  const under = contour(0, h - 0.04),
    rim = contour(0, h);
  const inside = contour(d, h),
    dirt = contour(d, surface);
  // One continuous shell. No overlapping caps at the stepped face.
  function join(b: MeshBuilder, lo: V3[], hi: V3[]) {
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      b.quad(lo[i], hi[i], hi[j], lo[j]);
    }
  }
  join(wall, foot, lip);
  join(cap, lip, under);
  join(cap, under, rim);
  join(cap, rim, inside);
  join(wall, inside, dirt);
  function fill(b: MeshBuilder, points: V3[], up: number) {
    const ids = points.map((v) => b.vertex(v, [0, up, 0], v[0], v[2]));
    for (const [i, j, k] of ShapeUtils.triangulateShape(
      points.map(([x, , z]) => new Vector2(x, z)),
      [],
    ))
      b.tri(ids[i], ids[up > 0 ? k : j], ids[up > 0 ? j : k]);
  }
  fill(soil, dirt, 1);
  fill(wall, foot, -1);
  return surface;
}

function grille(o: (typeof fronts)[number], wood: MeshBuilder, iron: MeshBuilder, sill: MeshBuilder) {
  const { width, bottom, height, projection, bars, mid, frame } = o;
  // Face is the exact registry segment, normal toward the lane (negative across).
  function block(b: MeshBuilder, l: number, r: number, inset: number, out: number, y: number, top: number) {
    const v = (a: number, c: number): V3 => {
      const [x, z] = toWorld(frame, mid + a, -c);
      return [x, top, z];
    };
    slab(b, [v(l, out), v(l, inset), v(r, inset), v(r, out)], top - y);
  }
  const w = width / 2,
    p = projection,
    h = bottom + height;
  block(sill, -w - 0.07, w + 0.07, 0, p + 0.035, bottom - 0.055, bottom);
  block(wood, -w, w, 0, 0.038, bottom, h);
  for (const a of [-w, 0, w]) block(wood, a - 0.025, a + 0.025, 0.038, 0.073, bottom, h);
  for (let y = bottom + 0.045; y < h - 0.05; y += 0.088)
    for (const side of [-1, 1]) {
      const a = (side * w) / 2;
      block(wood, a - w / 2 + 0.028, a + w / 2 - 0.028, 0.038, 0.06, y, y + 0.078);
    }
  for (let i = 0; i < bars; i++) {
    const x = -w + (i * width) / (bars - 1);
    block(iron, x - 0.012, x + 0.012, p - 0.012, p + 0.012, bottom, h);
  }
  for (const side of [-1, 1]) {
    const x = side * w;
    block(iron, x - 0.012, x + 0.012, p / 2 - 0.012, p / 2 + 0.012, bottom, h);
    for (const y of [bottom + 0.04, bottom + 0.48, h - 0.1])
      block(iron, x - 0.016, x + 0.016, 0.065, p - 0.012, y, y + 0.03);
  }
  for (const y of [bottom + 0.04, bottom + 0.48, h - 0.1])
    block(iron, -w - 0.025, w + 0.025, p + 0.012, p + 0.04, y, y + 0.03);
}

export function buildMP2(M: Mats, density: number) {
  const group = new Group();
  group.name = "MP2";
  const builders = new Map<keyof Mats, MeshBuilder>();
  function batch(k: keyof Mats) {
    if (!builders.has(k)) builders.set(k, new MeshBuilder());
    return builders.get(k)!;
  }
  const leaves = new MeshBuilder(),
    wood = batch("bark");
  // Folded blades start on the twig centre line. Strap leaves rise directly
  // from the soil between the mixed border shrubs, as in IMG_2334.
  function leaf(root: Vector3, a: number, len: number, w: number, rise: number, sag: number, tint: number) {
    const dir = new Vector3(Math.cos(a), 0, Math.sin(a)),
      side = new Vector3(-dir.z, 0, dir.x);
    leaves.seed = tint;
    const blade = (t: number, f: number) =>
      xyz(
        root
          .clone()
          .addScaledVector(dir, len * t)
          .addScaledVector(side, w * f)
          .add(new Vector3(0, rise * t - sag * t * t - 0.26 * w * Math.abs(f), 0)),
      );
    for (const sign of [-1, 1]) {
      leaves.quad(blade(0, 0), blade(0.48, 0), blade(0.48, sign), blade(0, sign * 0.03));
      leaves.quad(blade(0.48, 0), blade(1, 0), blade(1, sign * 0.035), blade(0.48, sign));
    }
  }
  for (const bed of beds) {
    const soil = planter(bed, batch("stucco"), batch("coping"), batch("soilMound"));
    const p = bed.planting;
    for (let i = 0, a = p.along[0]; a <= p.along[1] + 1e-6; a += p.spacing, i++) {
      const rng = mulberry32(hashString(bed.id + "-" + i));
      const [x, z] = at(a, p.across);
      const root = new Vector3(x, soil - 0.009, z);
      if (p.kind === "mixed" && i % 2) {
        for (let j = 0; j < 30; j++)
          leaf(
            root,
            j * 2.4,
            0.09 + 0.16 * rng(),
            0.012 + 0.015 * rng(),
            0.34 + 0.37 * rng(),
            0.075 + 0.22 * rng(),
            0.35 + 0.35 * rng(),
          );
      } else {
        const growth = plantSprays(rng, density, (u, v, r, t, n) => rod(wood, u, v, r, t, n), leaf);
        // Taper the first crown beside the private gap, including full-density leaves.
        const radius = p.scale * (bed.id === "south-lane-right-far-bed" && i === 0 ? 0.42 : 0.68);
        growth.shrub(root, rng() * 6.28, p.scale * p.heightScale * (0.93 + 0.16 * rng()), radius);
      }
    }
  }
  for (const o of fronts) grille(o, batch("timberDark"), batch("ironBlack"), batch("terracotta"));
  const mat = pilotMaterial({
    key: "MP2-leaf",
    translucency: true,
    surface: `
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`,
  });
  mat.side = DoubleSide;
  function add(k: string, b: MeshBuilder, m: import("three").Material) {
    const obj = new Mesh(b.build(), m);
    obj.name = "MP2-" + k;
    obj.userData.walkSolid = m === M.stucco;
    obj.castShadow = obj.receiveShadow = true;
    group.add(obj);
  }
  add("leaves", leaves, mat);
  for (const [k, b] of builders) add(k, b, M[k]);
  const south = buildSouthGate(M);
  group.add(south);
  group.userData.dispose = () => {
    group.removeFromParent();
    for (const child of [...group.children, ...south.children]) if (child instanceof Mesh) child.geometry.dispose();
    mat.dispose();
  };
  return group;
}
