import type { Group } from "three";
import { garden } from "../areas/W1/garden";
import { buildEvaGarden } from "../areas/W2";
import type { Mats } from "./materials";
import { BOUNDS, BACKDROP } from "../area";
import { start as eastStart, end as eastEnd } from "../areas/E1/plan";
import { street } from "../areas/D2/plan";
import { point, seam } from "../areas/W1/plan";
import { at, end } from "../areas/W2/plan";
import { at as gate, sections as frontage } from "../areas/MP2/plan";
import type { P2 } from "../util/geom";
import { b0 } from "./b0Ground";
import type { SurfaceSection } from "./surfaceTable";

type Bounds = typeof BOUNDS;
export function extent(points: P2[], margin: number): Bounds {
  const xs = points.map((p) => p[0]),
    zs = points.map((p) => p[1]);
  return {
    x0: Math.min(...xs) - margin,
    x1: Math.max(...xs) + margin,
    z0: Math.min(...zs) - margin,
    z1: Math.max(...zs) + margin,
  };
}

function union(boxes: Bounds[]) {
  return extent(
    boxes.flatMap(({ x0, x1, z0, z1 }): P2[] => [
      [x0, z0],
      [x1, z1],
    ]),
    0,
  );
}

// Keep the actual oblique seam and road ends, not a snapped line between camera pins.
const joins = {
  cervantes: seam(0),
  west: point(2, 0),
  eva: at(0),
  east: at(end),
  south: gate(0, 0),
  alberto: point(eastStart, 0),
};
type Join = keyof typeof joins;
interface Section {
  id: string;
  bounds: Bounds;
  joins: Join[];
  surface?: SurfaceSection;
}

// Resident mesh floors use their own metric grids and consume no T1 slots.
export const sections: Section[] = [
  { id: "B0", bounds: BOUNDS, joins: ["cervantes", "east", "south", "alberto"], surface: b0 },
  { id: "E1", bounds: extent([joins.alberto, point(eastEnd, 0)], 6), joins: ["alberto"] },
  { id: "W1", bounds: extent([joins.west, joins.cervantes, point(29, -2)], 4), joins: ["west", "cervantes"] },
  {
    id: "D2",
    bounds: extent(
      [street(-2, -2), street(-2, 10.5), street(53, -2), street(53, 10.5), joins.west, joins.eva],
      3,
    ),
    joins: ["west", "eva"],
  },
  { id: "W2", bounds: extent([joins.eva, joins.east], 4), joins: ["eva", "east"] },
  {
    id: "MP2",
    bounds: extent(
      frontage.flatMap(({ a, b, l, r, t, s }) => [gate(a, l), gate(a, t), gate(b, r), gate(b, s)]),
      4,
    ),
    joins: ["south"],
  },
];
export const receivers = union(sections.map((s) => s.bounds));
// Preserve the former plane as a minimum horizon, including the east and
// north strips beyond BACKDROP and the X3 Picasso corridor that appear on direct starts.
const horizon = { x0: -245, x1: 60, z0: -105, z1: 145 };
export const groundBounds = union([
  horizon,
  BACKDROP,
  extent(
    [
      [receivers.x0, receivers.z0],
      [receivers.x1, receivers.z1],
    ],
    12,
  ),
]);
export const surfaces = sections.flatMap((s) => (s.surface ? [s.surface] : []));

// Paths, silhouettes, collision, cover and sound stay resident. Each garden owns
// its transient geometry and leaf material. Shared bark and pots outlive it.
export function streamDetails(parent: Group, mats: Mats, density: number) {
  const entries = [
    { id: "W1", build: () => garden(mats, density) },
    { id: "W2", build: () => buildEvaGarden(mats, density) },
  ];
  const ids = new Set(sections.map((s) => s.id));
  if (ids.size !== sections.length) throw Error("Duplicate section ID");
  for (const [name, [x, z]] of Object.entries(joins)) {
    const owners = sections.filter((s) => s.joins.includes(name as Join));
    if (owners.length !== 2 || owners.some(({ bounds: b }) => x < b.x0 || x > b.x1 || z < b.z0 || z > b.z1))
      throw Error("Unpaired or uncovered join " + name);
  }
  const slots = entries.map(({ id, build }) => {
    if (!ids.delete(id)) throw Error("Unknown or duplicate garden " + id);
    const bounds = sections.find((s) => s.id === id)!.bounds;
    let loaded: Group | undefined;
    function release() {
      loaded?.userData.dispose();
      loaded = undefined;
    }
    function update(x: number, z: number, direct: boolean) {
      const d = Math.hypot(Math.max(0, bounds.x0 - x, x - bounds.x1), Math.max(0, bounds.z0 - z, z - bounds.z1));
      if (!loaded && d <= 26) {
        loaded = build();
        parent.add(loaded);
        loaded.updateWorldMatrix(true, true);
      } else if (loaded && d > (direct ? 26 : 32)) {
        release();
      } else return false;
      return true;
    }
    return { update, release };
  });
  return {
    update(x: number, z: number, direct = false) {
      let changed = false;
      for (const slot of slots) if (slot.update(x, z, direct)) changed = true;
      return changed;
    },
    dispose() {
      for (const slot of slots) slot.release();
    },
  };
}
