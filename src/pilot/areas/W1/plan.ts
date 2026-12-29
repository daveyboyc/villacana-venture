import { frameFrom, toLocal, toWorld, type P2 } from "../../util/geom";
import { cervantes } from "../../render/materials/paving";
import steps from "../../../../data/cervantes_elena_steps.json";

// Stations increase towards Elena, right offsets towards the south.
export const lane = frameFrom(cervantes.axis.origin as P2, cervantes.axis.along as P2);
export const station = (x: number, z: number) => toLocal(lane, x, z);
export const point = (s: number, o: number) => toWorld(lane, s, o);
export const b0Run = 30;
const f = frameFrom(steps.foot as P2, [steps.toward[0] - steps.foot[0], steps.toward[1] - steps.foot[1]]);
export const seam = (o: number) => toWorld(f, b0Run, -o);
export const join = station(...seam(0))[0];

// PNOA 1 m samples and IMG_2471. The drain is at the low end.
// No change to the three B0 risers. End exactly on the existing strip.
export const profile = [
  [2, 0.85],
  [6.4, 0.95],
  [cervantes.slot, 0.57],
  [cervantes.crossing, 0.57],
  [join, 0.6],
];
export function level(s: number) {
  for (let i = 1; i < profile.length; i++) {
    const [a, y] = profile[i - 1],
      [b, h] = profile[i];
    if (s <= b) return y + (h - y) * Math.max(0, (s - a) / (b - a));
  }
  return 0.6;
}
export function w1Ground(x: number, z: number) {
  const [s, o] = station(x, z);
  return s >= 2 && s < join && Math.abs(o) < 1.15 ? level(s) : undefined;
}
export function w1Walk(x: number, z: number) {
  const [s, o] = station(x, z);
  return s >= 2.2 && s < join + 0.35 && Math.abs(o) < (s <= 11.45 ? 0.78 : 0.69);
}
export function replaceBeds(x: number, z: number) {
  const [s, o] = station(x, z);
  return s < 25.6 && Math.abs(o) < 2.3;
}
export function replaceFront(x: number, z: number) {
  const [s, o] = station(x, z);
  return s > 14 && s < 25.7 && o > 0 && o < 2.25;
}

// Projecting grille and iron sill in IMG_3093. Inset the adult centre
// only within a shoulder radius of each projection.
export function atGrille(x: number, z: number) {
  const [s, o] = station(x, z);
  return (
    o > 0 &&
    o < 1.25 &&
    ((Math.abs(s - 17.48) < 0.93 && o > 0.67) || (Math.abs(s - 22.83) < 0.86 && o > 0.54))
  );
}

// Keep the legacy deterministic generation order while omitting a replaced
// feature. Only the appended draw indices / instances are rolled back.
export function checkpoint(lists: unknown[][]) {
  const lengths = lists.map((list) => list.length);
  return () =>
    lists.forEach((list, i) => {
      list.length = lengths[i];
    });
}

// data/objects.json. IMG_3092 puts the bud near eye level. Behind the
// wall only, infer a raised root bed near lane grade, not a surveyed patio.
export const musa = { x: -170.47, z: 63.99, turn: -45, soil: 0.6 };
