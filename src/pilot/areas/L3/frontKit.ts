import * as T from "three";
import { pointInRing } from "../../../geom";
import type { Skeleton, SkeletonBuilding, Vec2 } from "../../../types";
export * from "../../kit/frontKit";

// The planting and the wall skins share the same registry edge frame.
export type Axes = { at: (s: number, out: number) => Vec2; length: number; matrix: (y: number) => T.Matrix4 };
export function axes(a: Vec2, b: Vec2, inside: Vec2[]): Axes {
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]), t: Vec2 = [(b[0] - a[0]) / length, (b[1] - a[1]) / length];
  let n: Vec2 = [t[1], -t[0]];
  if (pointInRing((a[0] + b[0]) / 2 + n[0] * 0.3, (a[1] + b[1]) / 2 + n[1] * 0.3, inside)) n = [-n[0], -n[1]];
  return {
    length,
    at: (s, out) => [a[0] + t[0] * s + n[0] * out, a[1] + t[1] * s + n[1] * out],
    matrix: (y) => new T.Matrix4().makeBasis(new T.Vector3(t[0], 0, t[1]), new T.Vector3(0, 1, 0), new T.Vector3(n[0], 0, n[1])).setPosition(a[0], y, a[1]),
  };
}
export const edge = (b: SkeletonBuilding, i: number) => axes(b.ring[i], b.ring[(i + 1) % b.ring.length], b.ring);
export const frontEdge = (map: Skeleton, building: string, i: number) => edge(map.buildings.find((b) => b.id === building)!, i);
