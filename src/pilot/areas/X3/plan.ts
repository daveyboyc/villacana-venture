import pathSteps from "../../../../data/picasso_path_steps.json";
import laneEdges from "../../../../data/cervantes_lane_edges.json";
import carPark from "../../../../data/picasso_car_park.json";
import carParkDetails from "../../../../data/picasso_car_park_details.json";
import westLawn from "../../../../data/picasso_west_lawn.json";
import streetLayout from "../../../../data/street_layout.json";
import beachLane from "../../../../data/picasso_beach_lane.json";
import formalGarden from "../../../../data/picasso_formal_garden.json";
import { siteY } from "../../../terrain";
import {
  clamp,
  distToPolyline,
  frameFrom,
  pointInPoly,
  toLocal,
  toWorld,
  type Frame,
  type P2,
} from "../../util/geom";
import { station as cervantesStation } from "../W1/plan";

// The white planter and its hedge share the same corner in the Cervantes frame.
export function thujaPlanter() {
  const bed = laneEdges.planters.find((b) => b.id === "cervantes-east-north-thuja-planter");
  if (!bed) throw new Error("Cervantes thuja planter is missing from data/cervantes_lane_edges.json");
  return bed;
}

/**
 * Shared B0/E1 pilot vertical datum offset from middle-pool survey datum (y_MP).
 * B0 zero = +0.54 m above middle pool in PNOA; E1 lower landing = -0.27 m (y_MP = +0.27 m).
 */
export const B0_OFFSET = -0.54;

/** Convert a middle-pool survey height (y_MP) into the shared B0/E1 pilot datum. */
export const toB0 = (yMP: number): number => yMP + B0_OFFSET;

/** Bounds of the X3 Picasso corridor for shadow fitting and ground plane extents. */
export const X3_BOUNDS = { x0: -125, x1: 36, z0: -86, z1: 103 };

/** Shadow box used when the player is east of Cervantes s~105 so B0/Elena shadows never dilute. */
export const X3_SHADOW_BOUNDS = { x0: -124, x1: 34, z0: -84, z1: 102 };

/** Tighter northern/car-park X3 shadow box (Cervantes east, Main Car Park, north entrance, upper Picasso). */
export const X3_CARPARK_SHADOW = { x0: -124, x1: -14, z0: -84, z1: 52 };

/** Tighter southern X3 shadow box (lower Calle Pintor Picasso, bin store, substation, tower, forecourt, beach lane). */
export const X3_SOUTH_SHADOW = { x0: -56, x1: 36, z0: 4, z1: 104 };

// Long car-park wall frame: origin at south end (-35.7, 23.9), +s south-east along wall line.
// In frameFrom, +across is (-az, ax) = SW (car-park side), so +east (road side) is -across.
const [wallN, wallS] = carPark.wall.points as [P2, P2];
export const WALL_LENGTH = Math.hypot(wallS[0] - wallN[0], wallS[1] - wallN[1]);
export const WALL_FRAME: Frame = frameFrom(wallS, [wallS[0] - wallN[0], wallS[1] - wallN[1]]);

/** Point in service-frontage / long-wall coordinates: +s SE of wall south end, +e NE (road side). */
export function servicePt(s: number, e: number): P2 {
  return toWorld(WALL_FRAME, s, -e);
}

/** Convert world (x, z) into (s SE from wall south end, e NE toward road). */
export function serviceLocal(x: number, z: number): P2 {
  const [s, c] = toLocal(WALL_FRAME, x, z);
  return [s, -c];
}

// West lawn & retaining wall frame: origin (-110.2, -57.2) toward (-61.5, 26.3).
// +across is (-az, ax) = SW = WEST (path side).
const wlOrigin = westLawn.frame.origin as P2;
const wlToward = westLawn.frame.toward as P2;
export const WEST_LAWN_FRAME: Frame = frameFrom(wlOrigin, [
  wlToward[0] - wlOrigin[0],
  wlToward[1] - wlOrigin[1],
]);

/** Point in west-lawn frame: +s SE from north origin, +west SW toward Calle de Picasso path. */
export function westLawnPt(s: number, west: number): P2 {
  return toWorld(WEST_LAWN_FRAME, s, west);
}

export function westLawnLocal(x: number, z: number): P2 {
  return toLocal(WEST_LAWN_FRAME, x, z);
}

// Street polylines from data/street_layout.json
const streetById = (id: string): P2[] => {
  const found = streetLayout.streets.find((s) => s.id === id);
  if (!found) throw new Error("Missing street in street_layout.json: " + id);
  return found.points as P2[];
};

export const MAIN_PARKING_RING: P2[] = streetLayout.mainParkingRing as P2[];
export const PICASSO_ROAD_PTS: P2[] = streetById("picasso");
export const PICASSO_BEACH_PTS: P2[] = streetById("picasso-beach-lane");
export const PICASSO_ACCESS_PTS: P2[] = streetById("picasso-access");
export const BOLIVIA_PTS: P2[] = streetById("bolivia");

// Beach lane frame from (3.5, 70.0) to (27.9, 95.75): +s SE toward Paseo, +east NE (terrace side).
const blStart = PICASSO_BEACH_PTS[0];
const blEnd = PICASSO_BEACH_PTS[PICASSO_BEACH_PTS.length - 1];
export const BEACH_LANE_LENGTH = Math.hypot(blEnd[0] - blStart[0], blEnd[1] - blStart[1]);
export const BEACH_LANE_FRAME: Frame = frameFrom(blStart, [
  blEnd[0] - blStart[0],
  blEnd[1] - blStart[1],
]);

export function beachPt(s: number, east: number): P2 {
  return toWorld(BEACH_LANE_FRAME, s, -east);
}

export function beachLocal(x: number, z: number): P2 {
  const [s, c] = toLocal(BEACH_LANE_FRAME, x, z);
  return [s, -c];
}

// North entrance apron polygon (connects car park, entry/exit barriers, Calle Bolivia & Calle Pintor Picasso).
export const NORTH_ENTRANCE_RING: P2[] = [
  [-116.0, -61.5],
  [-114.5, -66.5],
  [-108.5, -72.0],
  [-104.0, -76.5],
  [-87.5, -84.0],
  [-82.0, -80.0],
  [-82.0, -62.5],
  [-90.0, -64.5],
  [-111.5, -53.8],
];

// South formal-garden plaza walkway polygon (south of accessible bays to office & E2 link).
export const SOUTH_PLAZA_RING: P2[] = [
  [-62.5, 34.5],
  [-40.5, 22.8],
  [-34.0, 29.0],
  [-45.0, 49.5],
  [-56.5, 50.0],
];

export const ISLAND_CENTRE: P2 = carPark.island.centre as P2;
export const ISLAND_RADIUS: number = carPark.island.radius;

export interface ParkedCarSpec {
  id: string;
  x: number;
  z: number;
  /** Heading in radians (0 = +x, atan2(dz, dx)). */
  angle: number;
  length: number;
  width: number;
  height: number;
  seed: number;
}

const WEST_CAR_ANGLE = Math.atan2(-WEST_LAWN_FRAME.cz, -WEST_LAWN_FRAME.cx); // facing east into car park
const SOUTH_CAR_ANGLE = Math.atan2(-WALL_FRAME.az, -WALL_FRAME.ax); // nose north-west into car park

// Centre-row frame matching data/picasso_car_park.json centreRow spine
const [cr0, cr1] = carPark.centreRow.points as [P2, P2];
const CENTRE_ROW_FRAME: Frame = frameFrom(cr0, [cr1[0] - cr0[0], cr1[1] - cr0[1]]);
const CENTRE_CAR_ANGLE = Math.atan2(CENTRE_ROW_FRAME.az, CENTRE_ROW_FRAME.ax);

// South accessible bays / plaza frame matching data/picasso_car_park.json southRow
const [sr0, sr1] = carPark.southRow.points as [P2, P2];
const SOUTH_ROW_FRAME: Frame = frameFrom(sr0, [sr1[0] - sr0[0], sr1[1] - sr0[1]]);

/**
 * Parked Mediterranean vehicles in photographed & aerial-estimated bay groups.
 * Shared between geometry (`planting.ts`) and collision (`x3Walk`) so visual footprints stay solid.
 */
export const PARKED_CARS: ParkedCarSpec[] = [
  // West row (north of Cervantes opening), facing east
  ...([8, 16, 26, 36, 48, 58, 68] as const).map((s, i) => {
    const [x, z] = westLawnPt(s, 0.35);
    return {
      id: `west-n-${i}`,
      x,
      z,
      angle: WEST_CAR_ANGLE,
      length: 4.15,
      width: 1.76,
      height: 1.44 + (i % 3) * 0.08,
      seed: 0.12 + i * 0.13,
    };
  }),
  // West row (south of Cervantes opening), facing east
  ...([83, 91] as const).map((s, i) => {
    const [x, z] = westLawnPt(s, 0.35);
    return {
      id: `west-s-${i}`,
      x,
      z,
      angle: WEST_CAR_ANGLE,
      length: 4.2,
      width: 1.78,
      height: 1.5,
      seed: 0.31 + i * 0.27,
    };
  }),
  // Centre row (nose-to-nose, aligned strictly to centreFrame 2.5 m bay midpoints, skipping palm pits)
  ...([6.25, 16.25, 28.75, 41.25, 53.75, 63.75] as const).map((s, i) => {
    const eastSide = i % 2 === 0;
    const [x, z] = toWorld(CENTRE_ROW_FRAME, s, eastSide ? -2.4 : 2.4);
    return {
      id: `centre-${i}`,
      x,
      z,
      angle: CENTRE_CAR_ANGLE + (eastSide ? Math.PI / 2 : -Math.PI / 2),
      length: 4.2,
      width: 1.78,
      height: 1.45 + (i % 2) * 0.12,
      seed: 0.08 + i * 0.17,
    };
  }),
  // South row (2 ordinary bays east of the accessible bays, IMG_3097/3099)
  {
    id: "south-0",
    x: -46.8,
    z: 25.6,
    angle: SOUTH_CAR_ANGLE,
    length: 4.25,
    width: 1.8,
    height: 1.52,
    seed: 0.22,
  },
  {
    id: "south-1",
    x: -44.2,
    z: 24.3,
    angle: SOUTH_CAR_ANGLE,
    length: 3.9,
    width: 1.72,
    height: 1.46,
    seed: 0.78,
  },
];

// Centre-row palm pits from data/picasso_car_park_details.json
export const CENTRE_PALM_PITS: P2[] = carParkDetails.centreRowPalms.items.map(
  (item) => item.at as P2,
);

// Bin yard solid exclusion footprint strictly flush with the long wall roadFace (never protruding into the street)
const BIN_YARD_RING: P2[] = [
  [-36.86, 27.53],
  [-44.13, 15.56],
  [-41.78, 14.14],
  [-34.3, 25.97],
];

// Gatehouse solid exclusion footprint (data/picasso_car_park.json)
const GATEHOUSE_RING: P2[] = [
  [-102.6, -65.2],
  [-100.8, -68.6],
  [-98.0, -67.1],
  [-99.8, -63.7],
];

// Formal garden parterre bed (data/picasso_formal_garden.json)
const PARTERRE_RING: P2[] = formalGarden.parterre.corners as P2[];

// Beach lane bollard
export const BEACH_BOLLARD: P2 = beachLane.mouth.bollard as P2;

/**
 * Continuous elevation in B0/E1 pilot datum across the entire X3 corridor.
 * Smoothly blends the 23 mm delta between E1's flat -0.27 m at s123 and PNOA siteY - 0.54.
 */
export function x3Y(x: number, z: number): number {
  let y = siteY(x, z) + B0_OFFSET;
  const [cs, co] = cervantesStation(x, z);
  if (cs >= 122 && cs <= 130 && Math.abs(co) <= 4) {
    // E1 sits at -0.270 m at s=123; blend the small survey offset cleanly over 5 m.
    const t = clamp((128 - cs) / 5, 0, 1);
    const e1Y = -0.27;
    y = y + (e1Y - y) * t * clamp((4 - Math.abs(co)) / 1.5, 0, 1);
  }
  return y;
}

// Share the inferred Picasso slabs with ground.ts. IMG_3202 shows flush
// paving at Cervantes, so the lower Base flight is absent in both consumers.
export const picassoFlights = pathSteps.flights
  .filter((flight) => flight.id !== "picasso-path-cervantes-steps")
  .map(({ foot, toward, end, across, risers }) => {
    const frame = frameFrom(foot as P2, [toward[0] - foot[0], toward[1] - foot[1]]);
    const yLow = x3Y(...toWorld(frame, 0, 0));
    const yHigh = x3Y(...toWorld(frame, end, 0));
    const totalRise = Math.max(0.05, yHigh - yLow);
    // The built slab reaches the path edge, beyond the nominal -0.86 m.
    const c0 = -0.95;
    const c1 = across[1];
    const tops = risers.map((_, i) => {
      if (i + 1 === risers.length) return yHigh + 0.008;
      const [ex, ez] = toWorld(frame, risers[i + 1], (c0 + c1) * 0.5);
      const linearTop = yLow + (totalRise * (i + 1)) / risers.length + 0.008;
      return Math.max(linearTop, x3Y(ex, ez) + 0.008);
    });
    return { frame, end, risers, c0, c1, yLow, yHigh, tops };
  });

/** True when (x, z) lies inside the X3 terrain / walking area east of E1 s123. */
export function inX3Zone(x: number, z: number): boolean {
  const [cs, co] = cervantesStation(x, z);
  if (cs >= 123 && cs <= 143 && Math.abs(co) <= 5.5) return true;
  if (x >= X3_BOUNDS.x0 && x <= X3_BOUNDS.x1 && z >= X3_BOUNDS.z0 && z <= X3_BOUNDS.z1) {
    if (pointInPoly(x, z, MAIN_PARKING_RING)) return true;
    if (pointInPoly(x, z, NORTH_ENTRANCE_RING)) return true;
    if (pointInPoly(x, z, SOUTH_PLAZA_RING)) return true;
    if (distToPolyline(x, z, PICASSO_ACCESS_PTS) <= 5.5) return true;
    if (distToPolyline(x, z, PICASSO_ROAD_PTS) <= 7.5) return true;
    if (distToPolyline(x, z, PICASSO_BEACH_PTS) <= 6.5) return true;
    if (distToPolyline(x, z, BOLIVIA_PTS) <= 6.0) return true;
  }
  return false;
}

/**
 * Height override delegated from E1/plan.ts -> site.ts groundY().
 * Raises kerbed west footways (+0.12 m) and the southern formal-garden plaza (+0.28 m over 2 azulejo risers).
 */
export function x3Height(x: number, z: number): number | undefined {
  if (!inX3Zone(x, z)) return undefined;
  for (const { frame, end, risers, c0, c1, tops } of picassoFlights) {
    const [along, across] = toLocal(frame, x, z);
    if (across < c0 || across >= c1 || along >= end) continue;
    for (let i = risers.length - 1; i >= 0; i--) {
      if (along >= risers[i]) return tops[i];
    }
  }
  let y = x3Y(x, z);
  // Raised kerbed west footway along service frontage including recess and wider south apron
  const [ss, se] = serviceLocal(x, z);
  if (ss >= -0.8 && ss <= 27.0) {
    const innerE = ss >= 2.0 && ss <= 10.2 ? -2.4 : 0.0;
    const outerE = ss >= 14.0 ? 2.6 : 1.65;
    if (se >= innerE && se <= outerE) {
      y += 0.12 * clamp((27.0 - ss) / 2.2, 0, 1);
    }
  }
  // Raised kerbed west footway along beach lane
  const [bs, be] = beachLocal(x, z);
  if (bs >= 0.0 && bs <= BEACH_LANE_LENGTH && be >= -2.95 && be <= -1.65) {
    y += 0.12;
  }
  // Southern formal-garden plaza: rises +0.28 m over the 2 azulejo risers / kerb ramp (sc = 1.95..3.25),
  // then blends smoothly back to +0.02 m by sc = 5.65 matching ground.ts plazaY & courtyardRing.
  if (pointInPoly(x, z, SOUTH_PLAZA_RING)) {
    const [, sc] = toLocal(SOUTH_ROW_FRAME, x, z);
    if (sc >= 1.95 && sc <= 3.25) {
      y += 0.28 * clamp((sc - 1.95) / 1.3, 0, 1);
    } else if (sc > 3.25) {
      const decay = clamp((sc - 3.25) / 2.4, 0, 1);
      y += 0.28 * (1 - decay) + 0.02 * decay;
    }
  }
  return y;
}

// Both X3 booms pivot on a flange beside the cabinet. Keep the rendered
// angle and the walking footprint together, in the frame of that flange.
function barrier(spec: typeof carPark.barriers[number], raisedAngleDeg: number) {
  const pivot = spec.pivot as P2;
  const restPost = spec.restPost as P2;
  const axis = frameFrom(pivot, [restPost[0] - pivot[0], restPost[1] - pivot[1]]);
  const offset = 0.21;
  const [ox, oz] = toWorld(axis, 0, offset);
  const frame = { ...axis, ox, oz };
  const rest: P2 = [restPost[0] + axis.cx * offset, restPost[1] + axis.cz * offset];
  const pivY = x3Y(...pivot);
  const restY = x3Y(...restPost);
  // Preserve the existing end clearances and length along the grade.
  const armLen = Math.hypot(rest[0] - ox - axis.ax * 0.07, rest[1] - oz - axis.az * 0.07, restY - pivY);
  const angle = (raisedAngleDeg * Math.PI) / 180;
  return { pivot, frame, rest, pivY, restY, armLen, angle, start: -0.04, halfWidth: 0.024 };
}

export const ENTRY_BARRIER = barrier(carPark.barriers[0], 0);
export const EXIT_BARRIER = barrier(carPark.barriers[1], 68);

function inLoweredArm(x: number, z: number, boom: typeof ENTRY_BARRIER): boolean {
  if (boom.angle > 0) return false;
  const [along, across] = toLocal(boom.frame, x, z);
  const margin = 0.28; // Same shoulder clearance as parked cars.
  return along >= boom.start - margin && along <= boom.armLen + margin &&
    Math.abs(across) <= boom.halfWidth + margin;
}

/** Check whether (x, z) hits any parked vehicle footprint (with pedestrian shoulder margin). */
function inParkedCar(x: number, z: number, margin = 0.28): boolean {
  for (const car of PARKED_CARS) {
    const dx = x - car.x;
    const dz = z - car.z;
    const ca = Math.cos(car.angle);
    const sa = Math.sin(car.angle);
    const along = dx * ca + dz * sa;
    const across = -dx * sa + dz * ca;
    if (
      Math.abs(along) < car.length * 0.5 + margin &&
      Math.abs(across) < car.width * 0.5 + margin
    ) {
      return true;
    }
  }
  return false;
}

/**
 * Continuous two-way walkability across Cervantes east (s123+), Calle de Picasso,
 * the Main Car Park, Calle Pintor Picasso, and the Beach Lane to the Paseo mouth.
 */
export function x3Walk(x: number, z: number): boolean {
  if (x < X3_BOUNDS.x0 || x > X3_BOUNDS.x1 || z < X3_BOUNDS.z0 || z > X3_BOUNDS.z1) {
    return false;
  }
  let ok = false;

  // 1. Cervantes east continuation from E1 s123 across Calle de Picasso & west-wall opening into car park
  const [cs, co] = cervantesStation(x, z);
  if (cs >= 122.3 && cs <= 141.5 && Math.abs(co) < (cs < 134 ? 0.68 : 1.55)) {
    ok = true;
  }

  // 2. Calle de Picasso west footpath (north plinth through Cervantes to formal garden / E2 join)
  if (!ok && distToPolyline(x, z, PICASSO_ACCESS_PTS) <= 0.85) {
    ok = true;
  }

  // 3. Main car park asphalt & north entrance apron
  if (!ok && (pointInPoly(x, z, MAIN_PARKING_RING) || pointInPoly(x, z, NORTH_ENTRANCE_RING))) {
    ok = true;
  }

  // 4. Formal garden terracotta plaza (between accessible bays, community office & E2)
  if (!ok && pointInPoly(x, z, SOUTH_PLAZA_RING)) {
    ok = true;
  }

  // 5. Calle Bolivia & Calle Pintor Picasso road + west kerbed footway
  if (
    !ok &&
    (distToPolyline(x, z, BOLIVIA_PTS) <= 2.3 || distToPolyline(x, z, PICASSO_ROAD_PTS) <= 2.75)
  ) {
    ok = true;
  }

  // 6. Picasso beach lane roadway + west footway stopping cleanly at Paseo mouth grate & apron
  const [bs, be] = beachLocal(x, z);
  if (!ok && bs >= -1.5 && bs <= BEACH_LANE_LENGTH + 2.5 && be >= -2.7 && be <= 1.65) {
    ok = true;
  }

  return ok && !x3Blocked(x, z);
}

export function x3Blocked(x: number, z: number) {
  if (x < X3_BOUNDS.x0 || x > X3_BOUNDS.x1 || z < X3_BOUNDS.z0 || z > X3_BOUNDS.z1) return false;
  // Solid exclusions:
  // Long east wall (never pass through the wall between car park and Calle Pintor Picasso!)
  const [ws, we] = serviceLocal(x, z);
  if (ws >= -WALL_LENGTH - 0.25 && ws <= 0.35 && Math.abs(we) < 0.45) return true;

  // West retaining wall (solid except at the 4 m Cervantes opening s = 74.5..78.5)
  const [wls, wlw] = westLawnLocal(x, z);
  const inCervantesGap = wls >= 74.7 && wls <= 78.3;
  if (!inCervantesGap && wls >= 0.5 && wls <= 105.5 && Math.abs(wlw - 3.2) < 0.42) {
    return true;
  }

  // Circular palm island
  if (Math.hypot(x - ISLAND_CENTRE[0], z - ISLAND_CENTRE[1]) < ISLAND_RADIUS + 0.35) {
    return true;
  }

  // Centre-row palm kerb pits
  for (const [px, pz] of CENTRE_PALM_PITS) {
    if (Math.hypot(x - px, z - pz) < 0.85) return true;
  }

  // Bin yard, gatehouse, formal parterre bed, parked cars, X3I service dumpsters, beach-lane bollard
  if (pointInPoly(x, z, BIN_YARD_RING)) return true;
  if (pointInPoly(x, z, GATEHOUSE_RING)) return true;
  if (inLoweredArm(x, z, ENTRY_BARRIER) || inLoweredArm(x, z, EXIT_BARRIER)) return true;
  if (pointInPoly(x, z, PARTERRE_RING)) return true;
  if (inParkedCar(x, z)) return true;
  for (const [dx0, dz0] of [
    [-10.1, 49.2],
    [-9.1, 50.6],
  ] as P2[]) {
    const rx = x - dx0;
    const rz = z - dz0;
    const along = rx * WALL_FRAME.ax + rz * WALL_FRAME.az;
    const across = -rx * WALL_FRAME.az + rz * WALL_FRAME.ax;
    if (Math.abs(along) < 0.78 + 0.28 && Math.abs(across) < 0.56 + 0.28) return true;
  }
  if (Math.hypot(x - BEACH_BOLLARD[0], z - BEACH_BOLLARD[1]) < 0.48) return true;

  return false;
}
