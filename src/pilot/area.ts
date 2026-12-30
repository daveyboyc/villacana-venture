import { view as eastView } from "./areas/E1/plan";
import { at as gatePoint } from "./areas/MP2/plan";
import { evaViews } from "./areas/W2/views";
/** Pilot area: Elena covered walkway, Elena/Cervantes junction, Calle Miguel arch, north pool. */

export const BOUNDS = { x0: -186, x1: -117, z0: 10, z1: 126 };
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
  /** light preset this view was composed for (default golden hour) */
  time?: "golden" | "afternoon" | "midday";
  /** art-directed golden-hour sun for this view (degrees); default is the look's own sun */
  sunEl?: number;
  sunAz?: number;
  /** exposure bias for this view (EV), e.g. to open the shade of a backlit lane */
  ev?: number;
  /** 0..1: deepen the amber horizon band and warm the shade (true golden hour for open views) */
  warm?: number;
  /** multiplier on the sunbeam in-scatter for this view */
  shafts?: number;
  /** screen point (uv, origin bottom-left) of sunlit stonework that gets a small starburst glare, and its strength */
  glare?: [number, number, number];
  note: string;
}

/**
 * Hero cameras. x, z and heading come from the phone pins in public/reference-index.json
 * (plus or minus 2 to 6 m); the solved IMG_2204 view is upstairs, distinct from the H8 deck camera.
 */
const [gateX,gateZ]=gatePoint(-1.45,0);
const [returnX,returnZ]=gatePoint(12,.14);
export const HEROES: HeroCam[] = [
  { id: "H1", label: "Calle Elena", photo: "IMG_2520", x: -155.33, z: 38.82, yaw: 240.29, pitch: -10, fov: 65, shafts: 0.32, ev: 0.45, note: "Covered walkway from the portal steps, looking west to the arch" },
  { id: "H2", label: "Portal steps", photo: "IMG_2459", x: -153.56, z: 38.15, yaw: 240.29, pitch: -21, fov: 65, shafts: 0.32, ev: 0.45, note: "White-nosed steps and the red ramp at the walkway portal" },
  { id: "H3", label: "Junction", photo: "IMG_2540", x: -146.3, z: 53.25, yaw: 239, pitch: 0, fov: 62, ev: 0.2, note: "Elena/Cervantes junction, looking west along Cervantes" },
  { id: "H4", label: "Calle Miguel", photo: "IMG_2541", x: -170.18, z: 70.26, yaw: 162, pitch: -5, fov: 62, ev: 0.45, note: "Inside the Calle Miguel covered passage" },
  { id: "H5", label: "Calle Miguel arch", photo: "IMG_2544", x: -168.75, z: 74.6, yaw: 342, pitch: 2, fov: 62, sunEl: 29, sunAz: 12, ev: 0.25, shafts: 2.0, glare: [0.385, 0.5, 0.6], note: "Looking back north through the Calle Miguel arch" },
  { id: "H6", label: "Elena north", photo: "IMG_2974", x: -153.77, z: 38.905, yaw: 325, pitch: -8, fov: 67, note: "Calle Elena from the walkway mouth toward the north pool" },
  { id: "H7", label: "Grille", photo: "IMG_2461", x: -149.75, z: 43.65, yaw: 238, pitch: -2, fov: 62, note: "Green twisted-iron grille and shutters at hand distance" },
  { id: "H8", label: "North pool", photo: "IMG_2204", x: -183.1, z: 24.6, yaw: 78, pitch: -7, fov: 62, sunEl: 15, sunAz: 215, warm: 0.28, ev: -0.1, note: "North pool from the west deck: open water, stone coping and sunlit houses beyond" },
  { id: "H9", label: "Elena doorways", photo: "IMG_2537", x: -158.10, z: 42.68, yaw: 330.29, pitch: -13, fov: 62, shafts: 0.32, ev: 0.45, note: "Across the hallway from one recessed entrance to its opposite" },
  { id: "H10", label: "Pool garden gate", photo: "IMG_3165", x: -157.55, z: 31.29, yaw: 330, pitch: -7, fov: 62, ev: 0.3, note: "Open iron gates from Calle Elena onto the stone path" },
  { id: "H11", label: "Cervantes steps", photo: "IMG_2286", x: -151.8, z: 56.7, yaw: 239, pitch: -11, fov: 62, ev: 0.25, note: "Three risers and the ramp towards Miguel" },
  { id: "H12", label: "Elena corner", photo: "IMG_2800", x: -145.35, z: 52.76, yaw: 308, pitch: -4, fov: 62, ev: 0.3, note: "Fan palms and street tiles at the turn into Elena" },
  { id: "H13", label: "Miguel inner lane", photo: "IMG_2544", x: -168.75, z: 74.6, yaw: 155, pitch: -6, fov: 62, ev: 0.25, note: "From the passage towards the inner lane" },
  { id: "H14", label: "Elena south", photo: "IMG_2330", x: -153.55, z: 58.01, yaw: 148, pitch: -7, fov: 62, ev: 0.24, note: "From the Cervantes junction past the two lawns towards the middle pool" },
  { id: "H15", label: "Middle pool entrance", photo: "IMG_2331", x: -138.37, z: 82.54, yaw: 145, pitch: -6, fov: 62, ev: 0.22, note: "Elena through the open pergola onto stone paving" },
  { id: "H16", label: "Middle pool", photo: "IMG_2195", x: -136.5, z: 93, yaw: 78, pitch: -11, fov: 62, sunEl: 26, sunAz: 228, note: "From the west path across the water" },
  { id: "H17", label: "North pool garden", photo: "IMG_2204", x: -170, z: 21.5, yaw: 278, pitch: -12, fov: 62, sunEl: 24, sunAz: 213, note: "From the lawn looking west over the north pool" },
  { id: "H18", label: "Miguel turn", photo: "IMG_2469", x: -168.25, z: 66.52, yaw: 198, pitch: -3, fov: 62, ev: 0.26, note: "Approach to the passage from Cervantes" },
  { id: "H19", label: "Miguel courtyard", photo: "IMG_2546", x: -156.5, z: 95.9, yaw: 149, pitch: -4, fov: 62, ev: 0.34, note: "The second arch, estimated from the courtyard outline and photo pins" },
  { id: "H20", label: "Eva steps", photo: "IMG_2333", x: -133.55, z: 99.15, yaw: 239, pitch: -11, fov: 62, note: "From the middle pool towards the stone steps and open gate" },
  { id: "H21", label: "Elena lawn corner", photo: "IMG_2342", x: -152.46, z: 58.47, yaw: 229, pitch: -47, fov: 62, ev: 0.42, time: "midday", note: "Look across the drain towards the rounded lawn rim" },
  { id: "H22", label: "Elena ramp detail", photo: "IMG_2328", x: -152.11, z: 57.02, yaw: 239, pitch: -22, fov: 65, ev: 0.42, time: "midday", note: "Tile courses, inspection covers and the three steps" },
  { id: "W1", label: "Cervantes west", photo: "IMG_2468", x: -169.795210, z: 67.423385, yaw: 239.2, pitch: -11, fov: 62, ev: 0.25, time: "midday", note: "Estimated view along Cervantes" },
  { id: "W1E", label: "Cervantes east", photo: "IMG_2274", x: -180.182720, z: 73.824325, yaw: 59, pitch: -8, fov: 62, ev: 0.25, time: "midday", note: "Estimated view along Cervantes" },
  { id: "D2", label: "Pintor Dalí south", photo: "IMG_2269", x: -194.62, z: 82.22, yaw: 153.53, pitch: -8, fov: 62, time: "midday", note: "From Cervantes toward Eva, estimated along the aisle" },
  { id: "D2R", label: "Pintor Dalí north", photo: "IMG_2270", x: -174.072065, z: 123.487328, yaw: 333.53, pitch: -9, fov: 62, time: "midday", note: "From the Eva turn back toward Cervantes" },
  { id: "D2E", label: "Eva turn", photo: "IMG_2552", x: -171.9, z: 123.35, yaw: 59, pitch: -16, fov: 62, time: "midday", note: "Looking into Eva past the last bay, estimated" },
  ...evaViews,
  { id: "E1", label: "Alberto approach", photo: "IMG_2449", ...eastView(89,0), yaw: 59.2, pitch: -22, fov: 62, time: "midday", note: "Reverse approach down Cervantes, estimated" },
  { id: "E1R", label: "Alberto steps", photo: "IMG_2448", ...eastView(97,0), yaw: 239.2, pitch: -20, fov: 62, time: "midday", note: "Two steps beside the tiled ramp, estimated" },
  { id: "E1S", label: "Cervantes seat", photo: "IMG_3203", ...eastView(122,.48), yaw: 259, pitch: -21, fov: 62, time: "midday", note: "Private brick steps at the seat pillar, estimated" },
  { id: "MP1", label: "West planter steps", photo: "IMG_2331", x: -137, z: 88.24, yaw: 249, pitch: -17, fov: 62, time: "midday", note: "Side flight and upper bank, estimated from the fork" },
  { id: "MP1R", label: "West planter return", photo: "IMG_2331", x: -142.29, z: 90.88, yaw: 70, pitch: -19, fov: 62, time: "midday", note: "Reverse check looking down towards the middle pool" },
  { id: "MP2", label: "South gate gardens", photo: "IMG_2334", x: gateX, z: gateZ, yaw: 148.56, pitch: -12, fov: 62, y: 1.62, time: "midday", note: "Estimated sightline along the three planted borders" },
  { id: "MP2R", label: "Garden lane return", photo: "IMG_2334", x: returnX, z: returnZ, yaw: 329, pitch: -11, fov: 62, y: 1.62, time: "midday", note: "Reverse check from the provisional Silvia approach" },
  // Walking-height checks on the tourist circuit. The named photos
  // identify the subject from a higher station, not these viewpoints.
  { id: "NP1", label: "North patios", photo: "IMG_2205", x: -173.77, y: 1.62, z: 14.33, yaw: 350, pitch: 4, fov: 62, ev: .3, note: "From the pool apron towards the pollard and the three private patios" },
  { id: "NP2", label: "West terrace", photo: "IMG_2204", x: -182.98, y: 1.62, z: 21.72, yaw: 343, pitch: 6, fov: 62, ev: .3, note: "From the return circuit towards the striped shade and raised garden" },
  { id: "NP3", label: "Patio alley", photo: "IMG_2204", x: -173.77, y: 1.62, z: 14.33, yaw: 316, pitch: 5, fov: 62, ev: .3, note: "Left from the pollard towards the parasol and alley mouth" },
  { id: "NP4", label: "West garden stair", photo: "IMG_2204", x: -182.98, y: 1.62, z: 21.72, yaw: 302, pitch: -2, fov: 62, ev: .3, note: "The tiled private stair from the public apron" },
  { id: "NP5", label: "Elena front garden", photo: "IMG_3167", x: -174.6, y: 1.62, z: 25.8, yaw: 133, pitch: 5, fov: 48, ev: .3, note: "From the pool path towards the raised private terrace beside Calle Elena" },
  { id: "NP6", label: "Elena patio steps", photo: "IMG_3170", x: -162.35, y: 1.62, z: 22.56, yaw: 170, pitch: -8, fov: 55, ev: .3, note: "Looking back to the arched gate, curved bed and flight beside the yucca" },
  { id: "NP7", label: "Gateway flowers", photo: "IMG_3169", x: -165.09, y: 1.62, z: 18.70, yaw: 165, pitch: -4, fov: 60, ev: .3, note: "From the fork towards the yucca, low border and arched entrance to Calle Elena" },
  { id: "NP8", label: "North alley gate", photo: "IMG_3165", x: -185.52, y: 1.95, z: 3.9, yaw: 151, pitch: -12, fov: 68, ev: .3, note: "Down the alley to the arched gate and the pool, tiled steps and old bougainvillea on the right" },
  { id: "NP9", label: "North alley gate, pool side", photo: "IMG_2204", x: -180.2, y: 1.62, z: 14, yaw: 331, pitch: -2, fov: 62, ev: 0, note: "The gate from the pool path, with both leaves open" },
  { id: "NP10", label: "Calle Isabel gate", photo: "IMG_2205", x: -166.2, y: 1.62, z: 12.4, yaw: 37, pitch: -3, fov: 58, ev: .2, note: "From the pool path to the open iron gate, the creeper wall and the steps beside the hedge" },
  { id: "NP11", label: "West path and tiled stair", photo: "IMG_2206", x: -187.3, y: 1.62, z: 25.2, yaw: 4, pitch: -5, fov: 62, ev: .2, note: "Along the curved white wall to the tiled stair, with the lawn and pool on the right" },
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
