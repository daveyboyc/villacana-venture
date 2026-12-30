import * as THREE from "three";
import { refine, siteY } from "./terrain";
import type { Vec2 } from "./types";

/**
 * 2D Shape in the XZ ground plane (shape y is −z), so ShapeGeometry / ExtrudeGeometry
 * rotated by −π/2 around X sits directly on world (x, z).
 */
export function shapeOf(ring: Vec2[], holes: Vec2[][] = []): THREE.Shape {
  const shape = new THREE.Shape(ring.map(([x, z]) => new THREE.Vector2(x, -z)));
  for (const hole of holes) {
    shape.holes.push(new THREE.Path(hole.map(([x, z]) => new THREE.Vector2(x, -z))));
  }
  return shape;
}

/** Four-corner collision/footprint rectangle of `thickness` metres centred on segment a → b. */
export function segmentStrip(a: Vec2, b: Vec2, thickness: number): Vec2[] {
  const dx = b[0] - a[0];
  const dz = b[1] - a[1];
  const len = Math.hypot(dx, dz) || 1;
  const nx = (dz / len) * (thickness / 2);
  const nz = (-dx / len) * (thickness / 2);
  return [
    [a[0] + nx, a[1] + nz],
    [b[0] + nx, b[1] + nz],
    [b[0] - nx, b[1] - nz],
    [a[0] - nx, a[1] - nz],
  ];
}

/** Ribbon polygon of `width` metres centred along a polyline. */
export function polylineRibbon(points: Vec2[], width: number): Vec2[] {
  const half = width / 2;
  const left: Vec2[] = [];
  const right: Vec2[] = [];
  for (let i = 0; i < points.length; i++) {
    const prev = points[Math.max(0, i - 1)];
    const next = points[Math.min(points.length - 1, i + 1)];
    const dx = next[0] - prev[0];
    const dz = next[1] - prev[1];
    const len = Math.hypot(dx, dz) || 1;
    const nx = (-dz / len) * half;
    const nz = (dx / len) * half;
    left.push([points[i][0] + nx, points[i][1] + nz]);
    right.push([points[i][0] - nx, points[i][1] - nz]);
  }
  return [...left, ...right.reverse()];
}

/**
 * Flat horizontal polygon mesh with world-metre UVs, refined onto `heightAt` (default `siteY`)
 * so `terrain.ts` clips every surface along the exact 2 m survey grid diagonals.
 * Pass a numeric `heightOrLift` to refine against `siteY` and shift `mesh.position.y` by that lift,
 * or pass a height function `(x, z) => number` to bake elevations directly into vertices.
 */
export function drapedSurface(
  ring: Vec2[],
  heightOrLift: number | ((x: number, z: number) => number),
  material: THREE.Material,
  name: string,
): THREE.Mesh {
  const raw = new THREE.ShapeGeometry(shapeOf(ring));
  raw.rotateX(-Math.PI / 2);
  const pos = raw.getAttribute("position");
  const uvs = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    uvs[i * 2] = pos.getX(i);
    uvs[i * 2 + 1] = pos.getZ(i);
  }
  raw.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  const heightFn = typeof heightOrLift === "function" ? heightOrLift : siteY;
  const geo = refine(raw, heightFn, new THREE.Matrix4());
  if (geo !== raw) raw.dispose();
  const mesh = new THREE.Mesh(geo, material);
  if (typeof heightOrLift === "number") mesh.position.y = heightOrLift;
  mesh.name = name;
  mesh.receiveShadow = true;
  mesh.userData.noDrape = true;
  mesh.userData.structural = true;
  return mesh;
}

/** Deterministic 2D hash in [0, 1). */
export function hash2d(x: number, z: number): number {
  const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

/** Base ground-cover cell, before the cover and clearance tests. */
export function scatterPoint(x: number, z: number, step: number) {
  return {
    x: x + (hash2d(x, z) - 0.5) * step * 0.9,
    z: z + (hash2d(z, x) - 0.5) * step * 0.9,
    scale: 0.75 + hash2d(x + 7, z) * 0.5,
  };
}
