import * as T from "three";
import clipping, { type Polygon } from "polygon-clipping";
import boundary from "../../../data/walkable_boundary.json";
import backdrop from "../../../data/backdrop.json";
import map from "../../../public/map/skeleton.json";
import { centroid, pointInRing } from "../../geom";
import type { Skeleton, Vec2 } from "../../types";
import { groundRegion } from "../groundRegions";
import type { RegionId } from "../joins";

const ring = boundary.ring as Vec2[];
const site = map as unknown as Skeleton;

// One flat-shaded batch per build. No detailed builders, textures or collision objects.
class Batch {
  positions: number[] = [];
  colors: number[] = [];

  add(polygon: Polygon, tint: number, y = 0, height = 0) {
    for (const [outer, ...holes] of clipping.intersection([ring], polygon)) {
      const points = (loop: Vec2[]) => loop.map(([x, z]) => new T.Vector2(x, -z));
      const shape = new T.Shape(points(outer));
      for (const hole of holes) shape.holes.push(new T.Path(points(hole)));
      const geo = height
        ? new T.ExtrudeGeometry(shape, { depth: height, bevelEnabled: false })
        : new T.ShapeGeometry(shape).toNonIndexed();
      const { position, normal } = geo.rotateX(-Math.PI / 2).attributes;
      const top = new T.Color(tint);
      const wall = new T.Color(0xfff4dc);
      for (let i = 0; i < position.count; i++) {
        this.positions.push(position.getX(i), y + position.getY(i), position.getZ(i));
        const c = normal.getY(i) > 0.5 ? top : wall;
        const shade = c === top ? 1 : 0.72 - 0.24 * normal.getX(i);
        this.colors.push(c.r * shade, c.g * shade, c.b * shade);
      }
    }
  }

  path(points: Vec2[], width: number, tint: number) {
    for (let i = 1; i < points.length; i++) {
      const [x, z] = points[i - 1], [u, v] = points[i];
      const length = Math.hypot(u - x, v - z);
      if (!length) continue;
      const dx = (v - z) * width / (2 * length), dz = (x - u) * width / (2 * length);
      this.add([[[x + dx, z + dz], [x - dx, z - dz], [u - dx, v - dz], [u + dx, v + dz]]], tint, 0.3);
    }
  }

  mesh(name: string) {
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(this.positions, 3));
    geo.setAttribute("color", new T.Float32BufferAttribute(this.colors, 3));
    const mesh = new T.Mesh(geo, new T.MeshBasicMaterial({ vertexColors: true }));
    mesh.name = name;
    return mesh;
  }
}

export function buildResort() {
  const scene = new T.Scene();
  scene.background = new T.Color(0x143841);
  const batches: Record<RegionId, Batch> = {
    elena: new Batch(), eva: new Batch(), jorge: new Batch(), coast: new Batch(),
  };
  const ground = new Batch();
  ground.add([ring], 0x97b67b);
  for (const area of site.areas) {
    if (area.kind === "car_park") ground.add([area.ring], 0xb5ab98, 0.1);
  }
  const { beach, paseo } = site.seafront!;
  batches.coast.add([beach.ring], 0xeed2a1, 0.15);
  batches.coast.path(paseo.points, paseo.width, 0xfffae7);
  for (const { id, points, width, surface } of site.streets) {
    if (!points || !width) continue;
    const batch = id === "eva" || id === "teodoro-rojo" ? batches.eva
      : id === "jorge" || id === "guillermo" ? batches.jorge : batches.elena;
    batch.path(points, width, surface === "asphalt" ? 0x918b7f : 0xffedc6);
  }
  for (const pool of site.pools) {
    const batch = pool.id === "north" || pool.id === "middle" ? batches.elena : batches.coast;
    if (pool.deck) batch.add([pool.deck], 0xfff0d0, 0.4);
    batch.add([pool.ring], 0x00bcda, 0.5);
  }
  // Overlapping build extents share houses. Emit each registry part just once.
  for (const building of site.buildings) {
    if (!building.floors) continue;
    const { x, z } = centroid(building.ring);
    batches[groundRegion(x, z)].add([building.ring, ...(building.holes ?? [])],
      building.floors === 1 ? 0xd88a60 : 0xffdfb3, 0, building.floors * site.floorHeight);
  }
  scene.add(ground.mesh("boundary"));
  for (const [id, batch] of Object.entries(batches)) scene.add(batch.mesh(id));

  const trees = new T.InstancedMesh(new T.DodecahedronGeometry(1),
    new T.MeshLambertMaterial({ color: 0x437b50, flatShading: true }), backdrop.trees.length);
  trees.count = 0;
  for (const [, x, z, scale] of backdrop.trees as [string, number, number, number, string][]) {
    if (!pointInRing(x, z, ring)) continue;
    trees.setMatrixAt(trees.count++, new T.Matrix4().makeScale(2 * scale, 3 * scale, 2 * scale).setPosition(x, 3 * scale, z));
  }
  const sun = new T.DirectionalLight(0xffedd1, 2.6);
  sun.position.set(-1, 2, 1);
  scene.add(trees, sun, new T.AmbientLight(0xffffff, 1.5));
  return scene;
}
