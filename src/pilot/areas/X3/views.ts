import type { HeroCam } from "../../area";
import { x3Y } from "./plan";

/**
 * Frozen X3 camera poses for matched midday/golden review and robot-tourist comparison.
 * All coordinates live in the shared B0/E1 world (y_B0 = siteY - 0.54).
 */
export const x3Views: HeroCam[] = [
  {
    id: "X3A",
    label: "Cervantes → Car Park",
    photo: "IMG_2444",
    x: -88.5,
    z: 19.0,
    yaw: 59,
    pitch: -8,
    fov: 62,
    time: "midday",
    note: "Approach from E1 s123 east along Cervantes across Calle de Picasso into the main car park",
  },
  {
    id: "X3B",
    label: "Cervantes east reverse",
    photo: "IMG_3202",
    x: -75.2,
    z: 11.0,
    yaw: 239,
    pitch: -10,
    fov: 62,
    time: "midday",
    note: "Reverse from the car-park opening looking WSW back into Calle Cervantes",
  },
  {
    id: "X3C",
    label: "Car park north entrance",
    photo: "IMG_3131",
    x: -107.8,
    z: -61.9,
    yaw: 258,
    pitch: -12,
    fov: 62,
    time: "midday",
    note: "North entry barrier, bollard, asphalt apron, brick path and white plinth",
  },
  {
    id: "X3D",
    label: "Main car park island",
    photo: "IMG_3100",
    x: -42.5,
    z: 22.0,
    yaw: 312,
    pitch: -8,
    fov: 62,
    time: "midday",
    note: "Looking NW from the bin store across the hedged palm & euphorbia island",
  },
  {
    id: "X3E",
    label: "South bays & garden",
    photo: "IMG_3098",
    x: -56.0,
    z: 21.5,
    yaw: 168,
    pitch: -12,
    fov: 62,
    time: "midday",
    note: "Accessible bays, blue-white azulejo risers onto the terracotta plaza and formal garden",
  },
  {
    id: "X3F",
    label: "Bin store & hotel",
    photo: "IMG_3099",
    x: -48.5,
    z: 20.8,
    yaw: 94,
    pitch: -6,
    fov: 62,
    time: "midday",
    note: "Car-park face of the bin store with overhanging bougainvillea and 4-storey hotel behind",
  },
  {
    id: "X3G",
    label: "Picasso long wall",
    photo: "IMG_3125",
    x: -36.2,
    z: 15.3,
    yaw: 326,
    pitch: -5,
    fov: 62,
    time: "midday",
    note: "Calle Pintor Picasso looking NW along the long white wall and cypress hedge",
  },
  {
    id: "X3H",
    label: "Bin door & substation",
    photo: "IMG_3124",
    x: -25.0,
    z: 32.5,
    yaw: 308,
    pitch: -8,
    fov: 62,
    time: "midday",
    note: "Service road looking NW past the kerbed footway, substation, recess wall and bin door",
  },
  {
    id: "X3I",
    label: "Service road to sea",
    photo: "IMG_3105",
    x: -31.5,
    z: 26.5,
    yaw: 145,
    pitch: -6,
    fov: 62,
    time: "midday",
    note: "Looking SE down Calle Pintor Picasso past the hotel wing and utility row toward the tower",
  },
  {
    id: "X3J",
    label: "Picasso forecourt & tower",
    photo: "IMG_3118",
    x: 4.5,
    z: 70.5,
    yaw: 315,
    pitch: -5,
    fov: 62,
    time: "midday",
    note: "Forecourt looking NW at the white 3-slit tower, 90 MILES block and hotel wing",
  },
  {
    id: "X3K",
    label: "Beach lane mouth",
    photo: "IMG_2613",
    x: 27.6,
    z: 98.1,
    yaw: 321,
    pitch: -11,
    fov: 62,
    time: "midday",
    note: "Paseo handoff looking NNW across the drain grate, blue bollard (right), west footway and east eaves",
  },
  {
    id: "X3L",
    label: "E1–X3 paving seam",
    photo: "IMG_2444",
    x: -89.8,
    z: 19.7,
    y: x3Y(-89.8, 19.7) + 0.38,
    yaw: 59,
    pitch: -24,
    fov: 62,
    time: "midday",
    note: "Low oblique construction seam check across the E1 s123 paving and level handoff",
  },
];

export function findX3View(id: string | null): HeroCam | null {
  if (!id) return null;
  const u = id.toUpperCase();
  if (u === "X3") return x3Views[0];
  return x3Views.find((v) => v.id === u) ?? null;
}

/** Off-route inspection of the inherited east row houses (#757). */
export const EAST_ROW_BOUNDS = { x0: 28, x1: 76, z0: -50, z1: -8 };
export const SOUTHEAST_ROW_BOUNDS = { x0: 30, x1: 95, z0: 8, z1: 52 };
export function eastRowReview(id?: string): HeroCam | null {
  const poses: Record<string, [number, number, number, number]> = {
    SESOUTH: [72, 47, 0, 0],
    SENORTH: [71, 19, 174, 0],
    SEWEST: [45, 33, 6, 0],
    SEGAP: [58, 28, 307, 0],
    ERSOUTH: [57, -20, 8, 2],
    ERNORTH: [66, -48, 215, 2],
    ERGAP: [51.5, -23, 25, 2],
    EREAST: [75, -30, 262, 2],
    ERWEST: [40, -14, 45, 2],
  };
  if (!id || !Object.hasOwn(poses, id)) return null;
  const [x, z, yaw, pitch] = poses[id];
  return {
    id, x, z, yaw, pitch, y: x3Y(x, z) - 0.1 + 1.62, fov: 62, time: "midday",
    label: id.startsWith("SE") ? "South-east row" : "East row", photo: "",
    note: "Diagnostic eye height only. No matched photograph of these fronts. Openings are Base's generated ones.",
  };
}

// Off-route inspection only. These never enter the visitor menu or establish
// a new start, walking surface or surveyed camera.
export function juanGrisReview(id?: string): HeroCam | null {
  const poses: Record<string, [number, number, number, number, number]> = {
    JG3153: [-193.3, -15.5, 236.1, -11, 0.27],
    JG3155: [-193.75, -15.87, 243, -20, 0.27],
    JGREVERSE: [-202.1, -12.45, 65, -8, 0.27],
    JGPATIO: [-207.56, -3.51, 292, -23, 0.048],
    JGOCTAGON: [-204.15, -5.55, 296, -27, 0.048],
  };
  if (!id || !Object.hasOwn(poses, id)) return null;
  const [x, z, yaw, pitch, lift] = poses[id];
  return {
    id, x, z, yaw, pitch, y: x3Y(x, z) + lift + 1.62, fov: 62, time: "midday",
    label: "Juan Gris west", photo: id === "JG3155" ? "IMG_3155" : "IMG_3153",
    note: "Diagnostic eye height only. Photos show the lane, patios behind the wall are inferred.",
  };
}

/** Off-route inspection of the inherited north courtyard houses (#757). NCAPPROACH alone is on walkable ground. */
export const NORTH_COURT_BOUNDS = { x0: -36, x1: 38, z0: -124, z1: -72 };
export function northCourtReview(id?: string): HeroCam | null {
  const poses: Record<string, [number, number, number, number]> = {
    NCNORTH: [1.5, -86.5, 338, 6],
    NCEAST: [-4, -88, 78, 3],
    NCREAR: [25, -101, 285, 4],
    NCWEST: [-9, -84, 262, 2],
    NCAPPROACH: [-87, -82, 100, 3],
  };
  if (!id || !Object.hasOwn(poses, id)) return null;
  const [x, z, yaw, pitch] = poses[id];
  return {
    id, x, z, yaw, pitch, y: x3Y(x, z) - 0.1 + 1.62, fov: 62, time: "midday",
    label: "North courtyard", photo: "",
    note: "Diagnostic eye height only. No photograph shows these fronts. Openings are Base's generated ones.",
  };
}

// Diagnostic starts only. The public route does not extend onto this ground.
export function northLanesReview(id?: string): HeroCam | null {
  const poses: Record<string, [number, number, number]> = {
    NLWEST: [-204, -26, 142],
    NLEAST: [-157, -35, 69],
    NLLOIRA: [-169, -39, 68],
    NLBOLIVIA: [-102, -76, 336],
    NLCROWNS: [-103.5, -74.5, 308],
    NLSEAMS: [-100, -72, 315],
  };
  if (!id || !Object.hasOwn(poses, id)) return null;
  const [x, z, yaw] = poses[id];
  return {
    id, x, z, yaw, pitch: 0, y: x3Y(x, z) - 0.1 + 1.62, fov: 62, time: "midday",
    label: "North lanes", photo: "", note: "Inspection only. Generated house openings and estimated planting.",
  };
}
