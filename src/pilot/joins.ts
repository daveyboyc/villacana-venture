import { at as evaAt } from "./areas/E2/views";
import { at as jorgeAt } from "./areas/J2/views";
import { frameFrom, toLocal, toWorld, type Frame, type P2 } from "./util/geom";

/** The resort is four builds on one map. Only the one you stand in is drawn. */
export type RegionId = "elena" | "eva" | "jorge" | "coast";

/**
 * Where two builds meet: a straight line from a point in `a` to a point in `b`, crossed at `cross`.
 * Both builds are walkable along it a little past the crossing, so you keep your exact spot when they change.
 */
interface Join {
  a: RegionId;
  b: RegionId;
  frame: Frame;
  length: number;
  cross: number;
  /** half width of the linking strip that is walkable in both builds */
  strip: number;
  /** half width over which stepping past the crossing changes build */
  mouth: number;
}

function join(a: RegionId, from: P2, b: RegionId, to: P2, cross: P2, strip: number, mouth = strip + 0.3): Join {
  const frame = frameFrom(from, [to[0] - from[0], to[1] - from[1]]);
  return { a, b, frame, strip, mouth, length: toLocal(frame, ...to)[0], cross: toLocal(frame, ...cross)[0] };
}

export const joins: Join[] = [
  // From the stone path round the middle pool, through the open Eva gate (IMG_2340, IMG_2504). It starts on the stone:
  // a linking strip ignores solid things, and further back it would run through the hedge and the bin.
  join("elena", evaAt(-20.4, 0), "eva", evaAt(-13, 0), evaAt(-16.9, 0), 0.5),
  // Eva's far end opens straight onto Calle Pintor Picasso.
  join("elena", evaAt(56, 0), "eva", evaAt(47, 0), evaAt(51.4, 0), 0.36),
  // Teodoro stops 1 m short of the Jorge branch in both builds.
  join("eva", evaAt(0, 76), "jorge", jorgeAt(93.415, -2), [-60.1, 142.8], 0.34),
  // The south pool lawn is open to Jorge here: no wall or hedge in either build.
  join("jorge", jorgeAt(39, 0), "coast", jorgeAt(39, 6), jorgeAt(39, 2.4), 4),
  // Picasso beach lane meets the paseo.
  join("elena", [23.7, 90.4], "coast", [31.5, 99.8], [28.5, 96.2], 1, 3),
];

const reach = 0.7; // how far each build's strip runs past the crossing
const settle = 0.4; // hysteresis, so standing on the line does not flicker

/** Is this spot on a linking strip of the given build? */
export function onJoin(region: RegionId, x: number, z: number): boolean {
  return joins.some((j) => {
    if (region !== j.a && region !== j.b) return false;
    const [s, d] = toLocal(j.frame, x, z);
    if (Math.abs(d) > j.strip) return false;
    return region === j.a ? s >= 0 && s <= j.cross + reach : s >= j.cross - reach && s <= j.length;
  });
}

export interface Crossing {
  to: RegionId;
  /** the same spot, moved onto the linking strip if it lies outside it */
  spot: P2;
  /** a step back on this side, for when the next build cannot load */
  back: P2;
}

/** Has someone standing here in this build walked over into the next one? */
export function crossing(region: RegionId, x: number, z: number): Crossing | null {
  for (const j of joins) {
    if (region !== j.a && region !== j.b) continue;
    const [s, d] = toLocal(j.frame, x, z);
    if (s < 0 || s > j.length || Math.abs(d) > j.mouth) continue;
    const way = region === j.a ? 1 : -1;
    if ((s - j.cross) * way < settle) continue;
    const side = Math.max(-j.strip + 0.05, Math.min(j.strip - 0.05, d));
    return {
      to: way > 0 ? j.b : j.a,
      spot: toWorld(j.frame, s, side),
      back: toWorld(j.frame, j.cross - way * 0.8, side),
    };
  }
  return null;
}
