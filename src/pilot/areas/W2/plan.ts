import { eva } from "../../render/materials/paving";
import { frameFrom, toLocal, toWorld, type P2 } from "../../util/geom";

// eva-lane-west in eva_lane.json. Chainage increases NE, positive cross is SE.
export const axis = frameFrom([...eva.origin], [...eva.along]);
export const end = eva.end; // B0 station 3.45
export const stations = [0, 10, 18, 20.78, 22.212226, 23.61, 29.5, end];
export const offset = (s: number) => -0.88552083 * Math.max(0, (s - 29.5) / (end - 29.5));
// The Middle Pool frontage stands 15–16 cm in front of Eva's nominal
// rear wall here. Stay inside its nearest face (-2.11) as the path bends.
export const gateBedBack = -2.10;
export const gateBedCentre = (s: number) => (gateBedBack + offset(s) - 1.081) / 2;
export const at = (s: number, c = 0) => toWorld(axis, s, c + offset(s));
// Survey trends, translated to the B0 step datum. Hold the existing Miguel floor at its outlet.
const grades = [0.81, 0.8, 0.61, 0.6, 0.6, 0.6, 0.55, 0.5 + (0.1 * (eva.gate - eva.ramp.end)) / 13.2];
export function floor(s: number) {
  const i = Math.max(
    1,
    stations.findIndex((t) => t >= s),
  );
  return (
    grades[i - 1] +
    ((grades[i] - grades[i - 1]) * (s - stations[i - 1])) / (stations[i] - stations[i - 1])
  );
}
export function locate(x: number, z: number): P2 {
  const [s, c] = toLocal(axis, x, z);
  return [s, c - offset(s)];
}
export function height(x: number, z: number) {
  const [s, c] = locate(x, z);
  // Keep the old Eva stub gradient out of the level Miguel mouth.
  if (Math.abs(s - 22.212226) < 0.77 && c >= -2.1 && c < -1) return 0.6;
  if (s >= -1e-7 && s <= end && Math.abs(c) <= 1) return floor(s);
}
export function access(x: number, z: number) {
  const [s, c] = locate(x, z);
  if (s < -0.5 || s > end || Math.abs(c) > 1.5) return;
  // Restore passage through the two inset margins. Keep the side arch
  // narrower than the 2.83 m facade void to clear its existing piers.
  if (Math.abs(s - 22.212226) < 0.77 && c < -0.74) return true;
  return s >= -1e-7 && Math.abs(c) < (s > end - 0.45 ? 0.61 : 0.77);
}
export const cuts = [
  [11.48, 34.21, -3.5, 0.1],
  [24.2, 32.94, 0.1, 3.4],
].map(([a, b, c, d]) =>
  [
    [a, c],
    [b, c],
    [b, d],
    [a, d],
  ].map(([s, v]) => toWorld(axis, s, v)),
);
export function replaced(x: number, z: number) {
  const [s, c] = toLocal(axis, x, z);
  return s > 11 && s < 34.6 && c > -4.2 && c < 5.4;
}
