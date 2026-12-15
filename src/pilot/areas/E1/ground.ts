import { Shape, Path, ShapeGeometry, Vector2 } from "three";
import { point } from "../W1/plan";

// The shared plane would cover the downhill half. Keep the terrain cutout
// independent of the outer extent. Shape y maps to world -z on rotation.
export function insetGround({ x0, x1, z0, z1 }: { x0: number; x1: number; z0: number; z1: number }) {
  const shape = new Shape(
    [
      [x0, -z1],
      [x0, -z0],
      [x1, -z0],
      [x1, -z1],
    ].map(([x, y]) => new Vector2(x, y)),
  );
  shape.holes.push(
    new Path(
      [
        [71.7, -6],
        [130, -6],
        [130, 3],
        [71.7, 3],
      ].map(([s, o]) => {
        const [x, z] = point(s, o);
        return new Vector2(x, -z);
      }),
    ),
  );
  return new ShapeGeometry(shape).rotateX(-Math.PI / 2);
}
