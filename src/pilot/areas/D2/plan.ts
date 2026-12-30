import { clamp, frameFrom, toLocal, toWorld } from "../../util/geom";
import { point, station } from "../W1/plan";
import { floor, locate } from "../W2/plan";

// dali_cervantes roads[0], stations south from the Cervantes axis.
// Positive r points inland. Preserve both existing meshes at their exact ends.
export const road = frameFrom(point(0, 0), [22.77, 45.73]);
export const street = (s: number, r = 0) => toWorld(road, s, -r);
export function local(x: number, z: number) {
  const [s, w] = toLocal(road, x, z);
  return [s, -w] as const;
}
export const grade = (s: number) => 0.85 - 0.04 * clamp((s - 2) / 42, 0, 1);
export const stripEdge = (s: number) => grade(s) - 0.23 * clamp((35.5 - s) / 16, 0, 1);
export function stripSurface(x: number, z: number) {
  const [s, r] = local(x, z);
  return stripEdge(s) + (grade(s) + 0.04 - stripEdge(s)) * clamp((9.1 - r) / (9.1 - 6.58), 0, 1);
}
export const fork = [1.35, 2.8] as const;
// IMG_2552 shows a rounded turn around the island. The radius is estimated.
export const mouth = fork[0] - 0.38;
export const edgeAt = (c: number) => {
  const t = clamp((1.56 - c) / 0.56, 0, 1);
  return fork[0] - (fork[0] - mouth) * t * t;
};
export const ramp = (a: number, c: number) =>
  floor(a) - 0.39 * clamp((c - 1) / 4.3, 0, 1);

// Undefined leaves the neighbour's existing ground and collision in charge.
export function daliHeight(x: number, z: number) {
  const [s, r] = local(x, z);
  if (s < -2 || s > 53 || r < -2.4 || r > 10.5) return;
  if (s > 44) {
    const [a, c] = locate(x, z);
    if (a >= edgeAt(c) && a <= fork[1] && c >= 1 && c <= 5.3) return ramp(a, c);
    if (a <= 0 && Math.abs(c) <= 1) return grade(s);
  }
  if (r <= 1.85 || (station(x, z)[0] <= 2 && s < 2)) return grade(s);
}

export function daliWalk(x: number, z: number) {
  const [s, r] = local(x, z);
  if (s < -1.45 || s > 53 || r < -1.83 || r > 10.5) return false;
  if (s < 47.75 && r < 1.72) return true;
  if (s < 2) {
    const [a, c] = station(x, z);
    return a < 2.35 && Math.abs(c) < 0.77;
  }
  if (s < 44) return false;
  const [a, c] = locate(x, z);
  return (
    (a <= 0.05 && Math.abs(c) < 0.76) ||
    (a > edgeAt(c) + 0.2 && a < fork[1] - 0.2 && c > 0.65 && c < 5.05)
  );
}
