import type { HeroCam } from "../../area";
import { at, axis } from "./plan";
import { toWorld } from "../../util/geom";

// Estimated compositions. Use the portrait capture script for a 68 degree vertical field.
export const evaViews: HeroCam[] = [
  [2706, 4.2, 59, -13, "Eva gardens"],
  [2708, 21.7, 62, -10, "Timber gate"],
  [2709, 28.6, 17, -23, "Eva porch"],
  [2710, 31.6, 49, -12, "Pool approach"],
  [2549, 21, 239, -11, "Toward Dalí"],
].map(([photo, s, yaw, pitch, label]) => {
  const [x, z] = at(Number(s));
  return {
    id: "W2-" + photo,
    label: String(label),
    photo: "IMG_" + photo,
    x,
    z,
    yaw: Number(yaw),
    pitch: Number(pitch),
    fov: 68,
    ev: 0.64,
    note: "Estimated framing on Calle Eva west",
  };
});

export const streetTiles = [
  { s: 11.45, c: -2.34, y: 2.29, nx: -axis.ax, nz: -axis.az },
  { s: 26.68, c: 1.04, y: 2.03, nx: -axis.cx, nz: -axis.cz },
].map(({ s, c, y, nx, nz }) => {
  const [x, z] = toWorld(axis, s, c);
  return { x, y, z, nx, nz, w: 0.69, text: "CALLE EVA" };
});
