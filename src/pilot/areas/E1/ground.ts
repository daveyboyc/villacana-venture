import { Shape, Path, ShapeGeometry, Vector2 } from "three";
import { point } from "../W1/plan";

// The shared plane would cover the downhill half. Keep the plane's original
// local coordinates and cut only the inset occupied by the E1 terrain.
export function insetGround() {
  const shape = new Shape(
    [
      [-85, -85],
      [-85, 85],
      [85, 85],
      [85, -85],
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
        return new Vector2(x + 160, 50 - z);
      }),
    ),
  );
  return new ShapeGeometry(shape).rotateX(-Math.PI / 2);
}
