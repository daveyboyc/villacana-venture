/** Pilot area: Elena covered walkway, Elena/Cervantes junction, Calle Miguel arch, north pool. */

export const BOUNDS = { x0: -186, x1: -130, z0: 14, z1: 88 };
/** Wider box used for backdrop buildings and the shadow caster range. */
export const BACKDROP = { x0: -250, x1: -100, z0: -20, z1: 140 };
export const LAT = 36.4552;
export const LON = -5.05;
export const FLOOR_H = 3.0;

export interface HeroCam {
  id: string;
  label: string;
  photo: string;
  x: number;
  z: number;
  /** compass degrees */
  yaw: number;
  pitch: number;
  /** vertical field of view, degrees */
  fov: number;
  /** absolute eye height; otherwise floor + 1.55 */
  y?: number;
  note: string;
}

/**
 * Hero cameras. x, z and heading come from the phone pins in public/reference-index.json
 * (plus or minus 2 to 6 m); only H6 is a solved pose (data/photo_poses.json, IMG_2204, 0.79 m held-out).
 */
export const HEROES: HeroCam[] = [
  { id: "H1", label: "Into the sun", photo: "IMG_2520", x: -154.9, z: 37.4, yaw: 241, pitch: 2, fov: 50, note: "Walkway looking west, hand-set pin" },
  { id: "H2", label: "Portal steps", photo: "IMG_2459", x: -154.2, z: 38.7, yaw: 240, pitch: -14, fov: 52, note: "Steps beside the red ramp, hand-set pin" },
  { id: "H3", label: "Junction", photo: "IMG_2540", x: -151.0, z: 55.7, yaw: 245, pitch: 0, fov: 52, note: "Elena/Cervantes junction, unsolved pin" },
  { id: "H4", label: "Calle Miguel", photo: "IMG_2541", x: -170.6, z: 65.2, yaw: 160, pitch: 4, fov: 52, note: "Covered passage, unsolved pin" },
  { id: "H5", label: "Inner lane", photo: "IMG_2544", x: -168.3, z: 73.0, yaw: 146, pitch: 3, fov: 52, note: "Inner walk-through, unsolved pin" },
  { id: "H6", label: "North pool", photo: "IMG_2204", x: -170.29, z: 36.59, yaw: 333.3, pitch: -16.1, fov: 51.6, y: 8.55, note: "Solved pose (0.79 m held-out)" },
  { id: "H7", label: "Grille", photo: "IMG_2461", x: -150.0, z: 44.5, yaw: 210, pitch: 0, fov: 54, note: "Iron grille at hand distance" },
  { id: "H8", label: "Fan palm planter", photo: "IMG_2967", x: -142.3, z: 51.6, yaw: 264, pitch: 2, fov: 52, note: "Palms in the white planter, unsolved pin" },
];

export function findHero(id: string | null): HeroCam | null {
  if (!id) return null;
  const u = id.toUpperCase();
  return HEROES.find((h) => h.id === u) ?? null;
}

/** Elena covered walkway frame (data/elena_walkway.json): origin at the east portal, runs about 240 degrees. */
export const WALKWAY = {
  origin: [-154.925, 38.585] as [number, number],
  along: [-0.8685, 0.4956] as [number, number],
  length: 9.05,
  halfWidth: 1.65,
  floor: 0.4,
  stepRisers: [0, 0.5, 1.0],
  stepRise: 0.4 / 3,
  rampLength: 1.65,
};

/**
 * Calle Miguel passage: estimated. IMG_2541/2469 stand at (-170.6, 65.2) and (-169.1, 67.1) looking south-south-east,
 * so the passage is cut through the building south of Cervantes (registry 6265801UF1366N_part5) along that line.
 */
export const MIGUEL = {
  origin: [-171.05, 64.35] as [number, number],
  along: [0.3, 0.954] as [number, number],
  length: 8.2,
  halfWidth: 1.5,
  floor: 0.0,
  pocketLength: 6.0,
  pocketHalfWidth: 2.3,
};
