import { Shape, Path, ShapeGeometry, Vector2 } from "three";
import { point } from "../W1/plan";
import { X3_BOUNDS } from "../X3/plan";

// The shared y=0 plane would cover the downhill E1 and X3 Picasso stretches.
// Keep the terrain cutouts independent of the outer extent. Shape y maps to world -z on rotation.
export function insetGround({ x0, x1, z0, z1 }: { x0: number; x1: number; z0: number; z1: number }) {
  const shape = new Shape(
    [
      [x0, -z1],
      [x0, -z0],
      [x1, -z0],
      [x1, -z1],
    ].map(([x, y]) => new Vector2(x, y)),
  );
  // Single clean non-self-intersecting cutout covering E1 (s=71.7..123) and the X3 Picasso zone.
  const [e0x, e0z] = point(71.7, -6);
  const [e1x, e1z] = point(123, -6);
  const [e2x, e2z] = point(123, 3);
  const [e3x, e3z] = point(71.7, 3);
  const bx1 = Math.min(x1 - 2, X3_BOUNDS.x1);
  const bz0 = Math.max(z0 + 2, X3_BOUNDS.z0);
  const bz1 = Math.min(z1 - 2, X3_BOUNDS.z1);
  shape.holes.push(
    new Path(
      [
        [e0x, -e0z],
        [e1x, -e1z],
        [-124, 40],
        [-124, -bz0],
        [bx1, -bz0],
        [bx1, -bz1],
        [-64, -bz1],
        [-64, -52],
        [e2x, -e2z],
        [e3x, -e3z],
      ].map(([x, y]) => new Vector2(x, y)),
    ),
  );
  return new ShapeGeometry(shape).rotateX(-Math.PI / 2);
}
