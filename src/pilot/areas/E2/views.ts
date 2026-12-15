import { frameFrom, toWorld, toLocal } from "../../util/geom";
import type { HeroCam } from "../../area";

export const axis = frameFrom([-100.46, 74.56], [45.08, -26.42]);
export const at = (s: number, d: number) => toWorld(axis, s, d);
export const local = (x: number, z: number) => toLocal(axis, x, z);
export const bounds = { x0: -125, x1: -46, z0: 38, z1: 154 };
function view(
  id: string,
  label: string,
  photo: number,
  s: number,
  d: number,
  yaw: number,
  pitch: number,
): HeroCam {
  const [x, z] = at(s, d);
  return {
    id,
    label,
    photo: "IMG_" + photo,
    x,
    z,
    yaw,
    pitch,
    fov: 62,
    note: "Provisional · separate from pool, Jorge and Picasso",
  };
}
export const evaViews = [
  view("E2", "Eva · east lawn", 2336, -11.96, 0, 59.6, -11),
  view("E2A", "Eva · pool gate", 2504, 0.045, 0, 239.6, -12),
  view("E2B", "Eva · bench", 2727, 38.4, 0, 235, -20),
  view("E2C", "Teodoro · inland", 2493, 0, 40, 329.6, -15),
  view("E2D", "Eva · paving", 2732, 18.8, 0, 218, -45),
  view("E2E", "Teodoro · gardens", 2235, 0, 78, 329.6, -12),
];
