import * as THREE from "three";
import { MeshBuilder } from "../util/mesh";
import { pilotMaterial } from "../render/materials/common";
import { TERRACOTTA_GLSL } from "../render/materials/surfaces";
import plan from "../../../data/elena_25.json";
import { frameFrom, toLocal, toWorld, type P2 } from "../util/geom";
import { BAY_DEPTH, BAY_WIDTH, lanePoint, rectRing, SOUTH_LANE } from "./site";
import { archWall, fbox } from "./tunnel";
import { tunnel, type TunnelBay } from "../../tunnel-kit";
import type { Builders } from "./architecture";

const { p, d } = lanePoint(SOUTH_LANE, plan.station);
// Depth runs from the lane centreline into the house.
const bay = frameFrom(p, [d[1], -d[0]]);
export const elena25Pot = (side: number) => toWorld(bay, plan.potDepth, side * plan.potSide);
export const threshold = .006;

/** Passage frame. Along starts at the street face, as in the Elena 18-36 passage. */
export const HALL_25 = frameFrom(toWorld(bay, plan.front, 0), [d[1], -d[0]]);
export const HALL_25_FLOOR = threshold;
export const ELENA_25_CEIL = plan.ceiling;
export const ELENA_25_LAMP = plan.lampAlong;
const LENGTH = plan.far - plan.front;
export const ELENA_25_COURT = {
  a0: LENGTH, a1: plan.court.gate - plan.front, end: plan.court.back - plan.front,
  gate: plan.court.gateHalf, half: plan.court.half, path: plan.court.path,
};
const offset = plan.doorWidth / 2 + 0.26 + BAY_WIDTH / 2;
export const ELENA_25_SIDES = [-1, 1].map(side => ({
  side, along: plan.doorAlong, width: plan.doorWidth, height: plan.doorHeight,
  bays: [plan.doorAlong - offset, plan.doorAlong + offset], window: plan.windowAlong,
}));
export const ELENA_25_TUNNEL = tunnel({
  width: 2 * plan.hallHalf, length: LENGTH, height: plan.ceiling - threshold, pattern: "octagon",
  bays: ELENA_25_SIDES.flatMap(({ side, along, width, bays, window }): TunnelBay[] => [
    ...bays.map(a => ({ side, kind: "entrance" as const, from: a - BAY_WIDTH / 2, to: a + BAY_WIDTH / 2 })),
    { side, kind: "door", from: along - width / 2 - .1, to: along + width / 2 + .1 },
    { side, kind: "window", from: window - .44, to: window + .44 },
  ]),
});

const [signX, signZ] = toWorld(HALL_25, plan.signAlong, plan.hallHalf);
export const elena25Sign = {
  x: signX, z: signZ, y: plan.signUp, nx: -HALL_25.cx, nz: -HALL_25.cz, text: "CALLE ELENA 25", w: plan.signWidth, darkTiles: true,
};

/** Clear run between the two arches, so the bay walls stop at their faces. */
export const ELENA_25_CLEAR: [number, number] = [plan.thickness, LENGTH - .3];
/** Lane beds beside the arch. Their agaves are wider than the bed and would pierce the piers. */
export function besideElena25(x: number, z: number) {
  const [depth, across] = toLocal(bay, x, z);
  return depth < plan.back && depth > 0 && Math.abs(across) < plan.halfSpan + 1.4;
}

export function atElena25(x: number, z: number) {
  const [depth, across] = toLocal(bay, x, z);
  return depth > SOUTH_LANE.hw && depth < plan.back && Math.abs(across) < plan.halfSpan;
}

/** The whole private passage and patio. Visitors look in from the lane and cannot enter. */
export function inElena25(x: number, z: number) {
  const [depth, across] = toLocal(bay, x, z);
  const { back, half, wide, span } = plan.court;
  return depth > SOUTH_LANE.hw && depth < back + .3 &&
    across > -half - .2 && across < (depth > wide ? span[1] : half) + .2;
}

// Lift only the two transverse faces, on the street and on the courtyard.
// The side walls, upper storey and collision polygon stay in place.
export function elena25WallBase(a: P2, b: P2) {
  const [x, u] = toLocal(bay, ...a), [y, v] = toLocal(bay, ...b);
  const lo = Math.min(Math.abs(u), Math.abs(v)), hi = Math.max(Math.abs(u), Math.abs(v));
  const near = (depth: number) => Math.abs(x - depth) < .08 && Math.abs(y - depth) < .08;
  const street = Math.min(x, y) > 1.93 && Math.max(x, y) < 2.05 && lo > 1.55 && hi < 1.65;
  const court = near(plan.far) && lo > 1.55 && hi < 1.8;
  return u * v < 0 && (street || court) ? plan.ceiling : -.02;
}

export const elena25Cover: [number,number,number,number,number,number,number,number] = [
  ...toWorld(HALL_25, LENGTH / 2, 0), bay.ax, bay.az, LENGTH / 2, plan.hallHalf + BAY_DEPTH, plan.ceiling, 2.4
];

/** Clipped shrubs along both patio beds, then the planting inside the gated patios (IMG_2508). */
export const elena25Shrubs = [
  ...[-1, 1].flatMap(side => [
    { a: LENGTH + .95, c: side * 1.62, y: .62, r: .55, flowers: false },
    { a: LENGTH + 1.95, c: side * 1.70, y: .74, r: .60, flowers: false },
    { a: LENGTH + 3.05, c: side * 1.68, y: .82, r: .60, flowers: false },
    { a: LENGTH + 4.15, c: side * 1.70, y: .78, r: .58, flowers: false },
    { a: LENGTH + 2.60, c: side * 2.25, y: 1.75, r: .55, flowers: true },
    { a: LENGTH + 4.20, c: side * 2.20, y: 2.00, r: .58, flowers: true },
  ]),
  ...[-.95, -.4, .45, 1.05, 1.8, 2.7, 3.6].map((c, i) => ({ a: ELENA_25_COURT.end - .5, c, y: .62 + .08 * (i % 2), r: .36, flowers: false })),
  ...[-1.0, -.2, .6, 1.4, 2.3, 3.3].map((c, i) => ({ a: ELENA_25_COURT.end + .1, c, y: 2.45 + .16 * (i % 2), r: .55, flowers: true })),
].map(({ a, c, ...rest }) => {
  const [x, z] = toWorld(HALL_25, a, c);
  return { x, z, ...rest };
});
/** The pots stand just inside the far arch. */
export const elena25FarPots = [-1, 1].map(side => toWorld(HALL_25, LENGTH - .72, side * 1.12));

function patio(B: Builders, floor: MeshBuilder) {
  const { a0, a1, end, half, path, gate } = ELENA_25_COURT;
  const H = HALL_25, { kerb, backHeight, neck, span, divider } = plan.court;
  const at = (depth: number) => depth - plan.front;
  const bedEnd = at(plan.court.bedEnd), wide = at(plan.court.wide);
  // Red tiles from the arch, through the gates and up to the middle wall.
  fbox(floor, H, a0, bedEnd, -half, half, -.02, threshold);
  // Back the joint under the arch so no pinholes show between the two floors.
  fbox(floor, H, a0 - .02, a0 + .02, -1.5, 1.5, -.02, threshold - .001);
  fbox(floor, H, bedEnd, wide, neck[0], neck[1], -.02, threshold);
  fbox(floor, H, wide, end, span[0], span[1], -.02, threshold);
  for (const side of [-1, 1]) {
    const run = (m: MeshBuilder, u: number, v: number, a: number, b: number, y0: number, y1: number) =>
      fbox(m, H, a, b, Math.min(side*u, side*v), Math.max(side*u, side*v), y0, y1);
    run(B.painted, path, path + .1, a0 + .35, bedEnd, 0, kerb);
    run(B.painted, path + .1, half, a0 + .35, a0 + .45, 0, kerb);
    run(B.painted, path + .1, half, bedEnd - .1, bedEnd, 0, kerb);
    run(B.coir, path + .1, half, a0 + .45, bedEnd - .1, 0, kerb - .03);
    // White walls join the gate piers to the houses.
    const edge = side < 0 ? -neck[0] : neck[1];
    run(B.painted, gate, edge, a1 - .1, a1 + .1, 0, 2.02);
    run(B.painted, gate, edge, a1 - .13, a1 + .13, 2.02, 2.08);
  }
  // One gate each: a wall from the centre pier separates the two patios.
  fbox(B.stucco, H, a1 + .13, end, -divider, divider, 0, 1.9);
  fbox(B.painted, H, a1 + .13, end, -divider - .03, divider + .03, 1.9, 1.96);
  // The middle wall backs onto the two Calle Alberto patios.
  fbox(B.painted, H, end - .95, end - .83, span[0], span[1], 0, .42);
  fbox(B.coir, H, end - .83, end, span[0], span[1], 0, .38);
  fbox(B.stucco, H, end, end + .2, span[0], span[1], 0, backHeight);
  fbox(B.painted, H, end - .03, end + .23, span[0], span[1], backHeight, backHeight + .06);
}

export function elena25Mouth(B: Builders, group: THREE.Group) {
  const { front, halfSpan, opening, spring, rise, thickness, ceiling, hallHalf } = plan;
  const H = HALL_25;
  const lining = new MeshBuilder();
  const top = ceiling + .35;
  const arches = [
    archWall(bay, front, halfSpan, -.01, top, opening, spring, thickness, rise),
    archWall(H, LENGTH - .3, 1.72, -.01, top, plan.farOpening, plan.farSpring, .32),
  ];
  // The box builder leaves undersides open, so add the soffit as its own face.
  fbox(lining, H, thickness, LENGTH, -halfSpan, halfSpan, ceiling, top);
  lining.horizontal(rectRing(H, thickness, LENGTH, -hallHalf - .3, hallHalf + .3), ceiling, false);
  // IMG_2507/8. The small blue inserts meet plain lane clay without a step.
  fbox(lining, bay, SOUTH_LANE.hw, plan.far, -halfSpan, halfSpan, -.02, threshold);
  patio(B, lining);
  const [m0, m1, m2, m3] = plan.mat;
  const hall = new THREE.Mesh(lining.build(), pilotMaterial({
    key: "elena-25-hall",
    surface: TERRACOTTA_GLSL + `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  g_fw = pfwidth(uv);
  if (wn.y > .9 && wp.y < .01) {
    vec2 rel = wp.xz - vec2(${H.ox}, ${H.oz});
    vec2 at = vec2(dot(rel, vec2(${H.ax}, ${H.az})), dot(rel, vec2(${H.cx}, ${H.cz})));
    float glaze;
    if (at.x > ${m0} && at.x < ${m1} && at.y > ${m2} && at.y < ${m3}) {
      // IMG_2508: a dark river-pebble mat set flush in the tiles.
      vec2 q = at / .03, cell = floor(q);
      float near = 9., next = 9.; vec2 id = cell;
      for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
        vec2 g = cell + vec2(float(x), float(y));
        vec2 r = g + .1 + .8*hash22(g) - q;
        float l = dot(r, r);
        if (l < near) { next = near; near = l; id = g; } else if (l < next) next = l;
      }
      float detail = 1. - smoothstep(.01, .03, g_fw);
      float gap = 1. - smoothstep(.05, .22, sqrt(next) - sqrt(near));
      float tone = mix(.4, hash21(id), detail);
      s.albedo = mix(mix(vec3(.10,.098,.09), vec3(.31,.30,.28), tone), vec3(.30,.27,.23), gap*detail*.7);
      s.rough = .8;
    } else {
      s.albedo = elenaTile(at, false, s.rough, s.height, glaze);
    }
  } else {
    s.albedo = vec3(.81,.78,.73);
  }
  return s;
}`
  }));
  hall.name = "elena-25-hall";
  hall.castShadow = true;
  hall.receiveShadow = true;
  group.add(hall);
  // Butt the mouldings against the street face without intersecting the piers.
  for (const side of [-1, 1]) {
    const centre = side * (halfSpan + opening) / 2;
    const half = (halfSpan - opening) / 2;
    fbox(B.painted, bay, front - .045, front - .002,
      centre - half - .035, centre + half + .035, spring - .05, spring + .015);
    // The band returns through the reveal (IMG_2507).
    fbox(B.painted, bay, front, front + thickness, Math.min(side*(opening-.035), side*(opening-.006)),
      Math.max(side*(opening-.035), side*(opening-.006)), spring - .05, spring - .004);
    // Woody stems carry the patio bougainvillea.
    for (const [a, c, y] of [[LENGTH + 2.6, 2.25, 1.75], [LENGTH + 4.2, 2.2, 2.0]])
      fbox(B.timberDark, H, a - .025, a + .025, side*c - .025, side*c + .025, 0, y);
    fbox(B.painted, bay, front - .01, front,
      centre - half - .018, centre + half + .018, 0, .32);
    // Plaster band at the springing of the far arch, on both faces.
    const o = plan.farOpening, y = plan.farSpring;
    const u = Math.min(side*(o-.04), side*hallHalf), v = Math.max(side*(o-.04), side*hallHalf);
    for (const [a, b] of [[LENGTH - .36, LENGTH - .3], [LENGTH + .02, LENGTH + .08]]) {
      fbox(B.painted, H, a, b, u, v, y - .05, y + .03);
      B.painted.horizontal(rectRing(H, a, b, u, v), y - .05, false);
    }
    // Wall returns between the street arch and the first recessed door.
    fbox(B.painted, H, thickness, .9, Math.min(side*hallHalf, side*halfSpan), Math.max(side*hallHalf, side*halfSpan), 0, ceiling);
  }
  return arches;
}
