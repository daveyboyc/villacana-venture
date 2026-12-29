import { toWorld, type Frame, type P2 } from "./geom";
import type { MeshBuilder, V3 } from "./mesh";
import { slab, wallPanel } from "./solid";

type Finishes = Record<"lime" | "tile" | "wood" | "iron", MeshBuilder>;
type Opening = {
  station: number; base: number; face: number; depth: number;
  width: number; height: number; jamb: number; lintel: number;
} & (
  | { kind: "passage"; archRise: number }
  | { kind: "door"; reveal: number; rise: number; steps: number; tread: number; panels: number }
  | { kind: "window"; reveal: number; sillHeight: number; projection: number; grille: number; slats: number; bars: number }
);

function positive(...values: number[]) {
  if (!values.every(n => n > 0 && Number.isFinite(n))) throw Error("Invalid joinery dimension");
}
function count(n: number) {
  if (!Number.isInteger(n) || n < 1 || n > 128) throw Error("Invalid joinery count");
}

// Stations run along the frontage. Across increases into the building.
// Both level and pitched sections have a closed underside and two end returns.
function section(frame: Frame) {
  const point = (s: number, c: number, y: number): V3 => {
    const [x, z] = toWorld(frame, s, c);
    return [x, y, z];
  };
  return (mesh: MeshBuilder, l: number, r: number, front: number, back: number,
    bottom: number, top: number, rearTop = top) => {
    positive(r - l, back - front, top - bottom, rearTop - bottom);
    slab(mesh, [point(l, front, top), point(l, back, rearTop),
      point(r, back, rearTop), point(r, front, top)], top - bottom, bottom);
  };
}

// Owns one whole bay, replacing its backing wall. The caller owns the schedule,
// ground and collision. Height includes the arch rise but excludes the lintel.
export function frontage(m: Finishes, frame: Frame, o: Opening) {
  const { station: s, face: f, base, width, height, depth, jamb, lintel } = o;
  positive(width, height, depth, jamb, lintel);
  const l = s - width / 2, r = s + width / 2;
  const y = base + (o.kind === "window" ? o.sillHeight : o.kind === "door" ? o.rise : 0);
  const head = y + height, top = head + lintel;
  const box = section(frame);
  const edge: P2[] = [[l - jamb, base], [r + jamb, base], [r + jamb, top], [l - jamb, top]];
  if (o.kind === "passage") {
    if (!(o.archRise >= 0 && o.archRise < height)) throw Error("Invalid spring line");
    const curve: P2[] = [];
    const segments = o.archRise ? 32 : 1;
    for (let i = 0; i <= segments; i++) {
      const a = Math.PI * i / segments;
      curve.push([s - width / 2 * Math.cos(a), head - o.archRise * (1 - Math.sin(a))]);
    }
    edge.splice(1, 0, [l, base], ...curve, [r, base]);
    wallPanel(m.lime, frame, f, f + depth, edge);
    return;
  }

  const leaf = f + o.reveal;
  positive(o.reveal - .045, depth - o.reveal - .05, width - .18, height - .2);
  if (o.kind === "door") {
    positive(o.rise, o.tread);
    count(o.steps);
    count(o.panels);
    positive((height - .14) / o.panels - .035, o.rise / o.steps - .025);
  } else {
    positive(o.sillHeight - .035, o.grille - .018, o.projection - o.grille, (height - .16) / o.slats - .018);
    count(o.slats);
    count(o.bars);
    positive(width / (o.bars + 1) - .02);
  }
  // Drop the wall opening by exactly the tile thickness. The sill replaces
  // this strip through the full reveal and bears the opaque timber leaf.
  const seat = y - .025;
  wallPanel(m.lime, frame, f, f + depth, edge, [[[l, seat], [r, seat], [r, head], [l, head]]]);
  box(m.tile, l, r, f - (o.kind === "window" ? o.projection : o.tread), f + depth, seat, y);
  box(m.wood, l, r, leaf, leaf + .05, y, head);
  for (const a of [l, r - .065]) box(m.wood, a, a + .065, leaf - .04, leaf, y, head);
  for (const b of [y, head - .07]) box(m.wood, l + .065, r - .065, leaf - .04, leaf, b, b + .07);

  if (o.kind === "door") {
    const pitch = (height - .14) / o.panels;
    for (let i = 0; i < o.panels; i++) {
      const b = y + .07 + pitch * i;
      box(m.wood, l + .09, r - .09, leaf - .018, leaf, b + .0175, b + pitch - .0175);
    }
    for (let i = 0; i < o.steps; i++) {
      const front = f - (i + 1) * o.tread;
      const h = y - i * o.rise / o.steps;
      box(m.lime, l, r, front, front + o.tread, base, h - .025);
      if (i) box(m.tile, l, r, front, front + o.tread, h - .025, h);
    }
  } else {
    const pitch = (height - .16) / o.slats;
    for (let i = 0; i < o.slats; i++) {
      const b = y + .08 + pitch * i;
      box(m.wood, l + .065, r - .065, leaf - .035, leaf, b, b + .008, b + pitch * .84);
    }
    for (const b of [y + .06, head - .09]) box(m.iron, l, r, f - o.grille + .018, f + .02, b, b + .03);
    for (let i = 1; i <= o.bars; i++) {
      const x = l + i * width / (o.bars + 1);
      box(m.iron, x - .009, x + .009, f - o.grille, f - o.grille + .018, y, head);
    }
  }
}

// Ramp width is clear between the raised cheeks. Toe thickness is below grade.
export function porchRamp(m: Pick<Finishes, "tile" | "lime">, frame: Frame, o: {
  station: number; face: number; base: number; width: number; run: number;
  rise: number; cheek: number; kerb: number;
}) {
  const { station, face, base, width, run, rise, cheek, kerb } = o;
  positive(width, run, rise, cheek, kerb);
  const box = section(frame);
  const l = station - width / 2, r = station + width / 2;
  box(m.tile, l, r, face - run, face, base - .025, base, base + rise);
  for (const x of [l - cheek, r])
    box(m.lime, x, x + cheek, face - run, face, base - .025, base + kerb, base + rise + kerb);
}
