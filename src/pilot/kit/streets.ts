import type { Group } from "three";
import type { Skeleton } from "../../types";
import { pointInRing } from "../../geom";
import { streetKit, type Placement, type Piece } from "./index";

type Front = { building: string; edge: number; bays: Piece[]; upperOnly?: boolean; mirror?: boolean };
type Street = { street: string; scene: string; confidence: "inferred"; fronts: Front[]; pieces: Placement[] };
const plans = Object.values(
  import.meta.glob<Street>("../../../data/streets/*.json", { eager: true, import: "default" }),
);

/** Mount in scene metres. Resolve each bay from the live registry rather than
 * copying corners to a second map. Only replace explicitly claimed edges. */
export function addStreetKit(
  group: Group,
  ground: (x: number, z: number) => number,
  registry?: { map: Skeleton; local: (x: number, z: number) => number[]; protectedEdges: ReadonlySet<string> },
) {
  const edges = new Set<string>();
  for (const plan of plans) {
    if (plan.scene !== group.name) continue;
    const pieces = [...plan.pieces];
    for (const row of plan.fronts) {
      const key = row.building + ":" + row.edge;
      if (!registry || edges.has(key) || registry.protectedEdges.has(key))
        throw Error("Unavailable street edge " + key);
      const { ring } = registry.map.buildings.find((b) => b.id === row.building)!;
      const [ax, az] = ring[row.edge],
        [bx, bz] = ring[(row.edge + 1) % ring.length];
      const [a, b] = registry.local(ax, az),
        [c, d] = registry.local(bx, bz);
      const length = Math.hypot(c - a, d - b);
      const width = length / row.bays.length;
      const inward = pointInRing(
        (ax + bx) / 2 + ((az - bz) * 0.05) / length,
        (az + bz) / 2 + ((bx - ax) * 0.05) / length,
        ring,
      );
      const yaw = (Math.atan2(b - d, c - a) * 180) / Math.PI + (inward ? 180 : 0);
      row.bays.forEach((kind, i) => {
        const t = (i + 0.5) / row.bays.length;
        pieces.push({
          kind,
          x: a + (c - a) * t,
          z: b + (d - b) * t,
          yaw,
          width: width - 0.08,
          upperOnly: row.upperOnly,
          mirror: !!row.mirror !== (i % 2 === 1),
        });
      });
      edges.add(key);
    }
    group.add(streetKit(plan.street, pieces, ground));
  }
  return edges;
}
