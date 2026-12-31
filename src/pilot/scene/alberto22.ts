import * as THREE from "three";
import data from "../../../data/alberto_passage.json";
import { MeshBuilder } from "../util/mesh";
import { frameFrom, toLocal, toWorld, type P2 } from "../util/geom";
import { BAY_DEPTH, rectRing } from "./site";
import { archWall, fbox, tunnelEnd } from "./tunnel";
import { farImposts, gatedPatios, passageMaterial, passageSides, passageTunnel, patioShrubs, threshold } from "./elena25";
import type { Builders } from "./architecture";

// The Calle Alberto end of the Elena 25 passage (IMG_2792, IMG_2793). It mirrors that hall and its
// gated patios, and enters by a studded ramp beside tiled steps like the Elena 18-36 walkway.
const plan = data.passage;
const { origin, along, width } = data.frame;
const inward = data.frame.in as P2;
/** Along runs from the facade line into the house. Positive across is on the right when entering. */
export const HALL_22 = frameFrom([origin[0] + along[0] * width / 2, origin[1] + along[1] * width / 2], inward);
export const HALL_22_FLOOR = plan.ground + plan.rise;
export const ALBERTO_22_CEIL = HALL_22_FLOOR + plan.ceiling;
export const ALBERTO_22_LAMP = plan.lampAlong;
export const ALBERTO_22_GATE = { along: plan.court.gate, half: plan.court.gateHalf };
export const ALBERTO_22_SIDES = passageSides(plan);
export const ALBERTO_22_TUNNEL = passageTunnel(plan, plan.length, plan.ceiling);

export const ALBERTO_22_CLEAR: [number, number] = [plan.thickness, plan.length - .3];
const START = plan.risers[0];
const [signX, signZ] = toWorld(HALL_22, plan.sign.along, plan.entryHalf);
export const alberto22Sign = {
  x: signX, z: signZ, y: HALL_22_FLOOR + plan.sign.up, nx: -HALL_22.cx, nz: -HALL_22.cz,
  text: plan.sign.text, w: plan.sign.width, darkTiles: true,
};

/** The recess in the facade, where generated openings give way to the arch. */
export function atAlberto22(x: number, z: number) {
  const [a, c] = toLocal(HALL_22, x, z);
  return a > -.1 && a < plan.back + .7 && Math.abs(c) < plan.halfSpan;
}
/** The generated meter box beside the downpipe would sit across the right pier. The photos show none. */
export function atAlberto22Pier(x: number, z: number) {
  const [a, c] = toLocal(HALL_22, x, z);
  return Math.abs(a) < .3 && Math.abs(c) < plan.halfSpan + .5;
}
/** Steps, hall and patios. Visitors look in from the lane and cannot enter. */
export function inAlberto22(x: number, z: number) {
  const [a, c] = toLocal(HALL_22, x, z);
  const { back, half, wide, span } = plan.court;
  if (a < START - .05 || a > back + .3) return false;
  if (a < plan.length) return Math.abs(c) < plan.halfSpan + .1;
  return c > (a > wide ? span[0] : -half) - .2 && c < half + .2;
}
/** Keep the one-metre terrain sheet under the tiles. The pad covers triangles that reach past the walls. */
export function alberto22FloorAbove(x: number, z: number) {
  const [a, c] = toLocal(HALL_22, x, z), { back, half, span } = plan.court;
  return a > .6 && a < back + 1.5 && c > span[0] - 1.5 && c < half + 1.5 ? HALL_22_FLOOR : undefined;
}
// Lift only the recess wall and the courtyard wall over the passage.
export function alberto22WallBase(p: P2, q: P2) {
  const [a, u] = toLocal(HALL_22, ...p), [b, v] = toLocal(HALL_22, ...q);
  const lo = Math.min(Math.abs(u), Math.abs(v)), hi = Math.max(Math.abs(u), Math.abs(v));
  const near = (depth: number) => Math.abs(a - depth) < .1 && Math.abs(b - depth) < .1;
  return u * v < 0 && lo > 1.4 && hi < 1.8 && (near(plan.back) || near(plan.length)) ? ALBERTO_22_CEIL : undefined;
}
export const alberto22Cover: [number,number,number,number,number,number,number,number] = [
  ...toWorld(HALL_22, plan.length / 2, 0), HALL_22.ax, HALL_22.az, plan.length / 2, plan.hallHalf + BAY_DEPTH, ALBERTO_22_CEIL, 2.4
];
export const alberto22FarPots = [-1, 1].map(side => toWorld(HALL_22, plan.length - .72, side * 1.12));
/** IMG_2792/3: a round jade in front and a tall big-leaved plant behind it, on the left of the steps. */
export const alberto22Jade = toWorld(HALL_22, .12, -.82);
export const alberto22BigLeaf = toWorld(HALL_22, .75, -.93);
// The bougainvillea on the middle wall is planted once, from the Elena side.
export const alberto22Shrubs = patioShrubs(HALL_22, plan.length, plan.court.back, -1, false)
  .map(s => ({ ...s, y: s.y + HALL_22_FLOOR }));

export function alberto22Mouth(B: Builders, group: THREE.Group) {
  const H = HALL_22, F = HALL_22_FLOOR, G = plan.ground, ceiling = ALBERTO_22_CEIL, top = ceiling + .35;
  const { halfSpan, opening, thickness, length, hallHalf, entryHalf, entryEnd, risers, split, rampEnd, plinth } = plan;
  const spring = G + plan.spring;
  const lining = new MeshBuilder();
  const arches = [
    archWall(H, 0, halfSpan, -.02, top, opening, spring, thickness, plan.archRise),
    archWall(H, length - .3, 1.74, -.01, top, plan.farOpening, F + plan.farSpring, .32),
  ];
  fbox(lining, H, thickness, length, -halfSpan, halfSpan, ceiling, top);
  lining.horizontal(rectRing(H, thickness, length, -hallHalf - .3, hallHalf + .3), ceiling, false);
  // Two tiled steps beside the red studded ramp, as at Elena 18-36.
  const entry = frameFrom(toWorld(H, START, 0), [H.ax, H.az]);
  tunnelEnd(B, entry, { ...ALBERTO_22_TUNNEL, half: entryHalf, entry: { rise: F, risers, rampLength: rampEnd - START, split } }, {
    rise: plan.rise, risers: risers.map(a => a - START), rampLength: rampEnd - START, split,
  });
  fbox(B.painted, H, START, risers[1] + .04, -entryHalf - .001, -entryHalf + .02, 0, G + plan.rise / 2);
  // The lane sheet dips a little below the plan level here. Carry the step and ramp fronts down into it.
  fbox(B.painted, H, START, START + .04, -entryHalf + .02, entryHalf, 0, G);
  const flank = (a: number, y: number): [number, number, number] => {
    const [x, z] = toWorld(H, a, entryHalf);
    return [x, y, z];
  };
  const slope = (a: number) => G + .005 + (plan.rise - .005) * (a - START) / (rampEnd - START);
  B.painted.quad(flank(0, slope(0)), flank(START, slope(START)), flank(START, 0), flank(0, 0));
  // One face over the joint in the first riser, which let slivers of the lit step through.
  fbox(B.painted, H, START - .004, START + .001, -entryHalf - .001, split, 0, G + plan.rise / 2);
  fbox(lining, H, risers[1] + .04, rampEnd, -hallHalf, split, -.02, F + threshold);
  fbox(lining, H, rampEnd, length, -hallHalf, hallHalf, -.02, F + threshold);
  gatedPatios(B, lining, H, 0, { ...plan.court, start: length }, F);
  farImposts(B, H, length, plan.farOpening, hallHalf, F + plan.farSpring);
  const hall = new THREE.Mesh(lining.build(), passageMaterial("alberto-22-hall", H, plan.mat, F));
  hall.name = "alberto-22-hall";
  hall.castShadow = hall.receiveShadow = true;
  group.add(hall);
  for (const side of [-1, 1]) {
    const band = (a: number, b: number, u: number, v: number, y0: number, y1: number) =>
      fbox(B.painted, H, a, b, Math.min(side*u, side*v), Math.max(side*u, side*v), y0, y1);
    // The entry walls stand proud of the door bays. The name tiles and hatch are on the right one.
    band(thickness, entryEnd, entryHalf, halfSpan, 0, ceiling);
    // Square pier: heavier foot and projecting impost, both returned through the reveal.
    for (const [y0, y1, out] of [[0, G + plinth, .035], [spring - .05, spring + .035, .055]]) {
      band(-.03 - out, -.0004, opening - out, halfSpan + .02, y0, y1);
      band(0, thickness, opening - out, opening - .006, y0, Math.min(y1, spring - .004));
    }
  }
  const h = plan.hatch, y = F + h.up;
  fbox(B.painted, H, h.along - h.width/2, h.along + h.width/2, entryHalf - .018, entryHalf, y - h.height/2, y + h.height/2);
  // A shadow gap round the white door, so frame and door read apart (IMG_2792, IMG_2793).
  const door = (m: MeshBuilder, inset: number, proud: number) => fbox(m, H, h.along - h.width/2 + inset, h.along + h.width/2 - inset,
    entryHalf - proud, entryHalf - .017, y - h.height/2 + inset, y + h.height/2 - inset);
  door(B.ironB, .024, .0195);
  door(B.painted, .032, .0215);
  return arches;
}
