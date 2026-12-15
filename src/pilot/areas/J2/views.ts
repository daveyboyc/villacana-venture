import type { HeroCam } from "../../area";
import { frameFrom, toWorld } from "../../util/geom";
import { streets } from "../../../../data/street_layout.json";

const [a, b] = streets.find((r) => r.id === "jorge")!.points;
export const axis = frameFrom([a[0], a[1]], [b[0] - a[0], b[1] - a[1]]);
export const at = (s: number, d: number) => toWorld(axis, s, d);
export const bounds = { x0: -140, x1: -15, z0: 100, z1: 198 };
function view(
  id: string,
  label: string,
  photo: number,
  s: number,
  d: number,
  yaw: number,
  pitch: number,
  note: string,
): HeroCam {
  const [x, z] = at(s, d);
  return { id, label, photo: "IMG_" + photo, x, z, yaw, pitch, fov: 62, note };
}
export const jorgeViews = [
  view(
    "J2",
    "Jorge · bench",
    2182,
    117,
    0,
    240,
    -12,
    "Private thresholds opposite the bench",
  ),
  view("J2A", "Jorge · west", 2697, 1, 0, 60, -8, "Flagstones and gateway"),
  view(
    "J2B",
    "Teodoro · turn",
    2234,
    97,
    0,
    254,
    -19,
    "Drain and octagon branch",
  ),
  view(
    "J2C",
    "Guillermo · inland",
    2773,
    136.16,
    1.6,
    330,
    -14,
    "Squares into octagons",
  ),
  view(
    "J2D",
    "Guillermo · seaward",
    2823,
    136.16,
    -6,
    150,
    -16,
    "Return to the junction, truncated south of Jorge",
  ),
  view(
    "J2E",
    "Jorge · planter",
    2230,
    111,
    0,
    39,
    -32,
    "Reverse diagnostic of the first brick sill",
  ),
];
