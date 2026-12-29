import type { Place, Point } from "./shape";

/** Rows of docs/coverage/walk/report.json, or the same rows as the coverage dashboard keeps them. */
export type Edge = { id: string; kind?: string; points: (Point | null)[]; access?: string; classification?: string };
export type Site = {
  pools: { id: string; ring: number[][] }[];
  areas: { kind: string; name: string; ring: number[][] }[];
  places: { name: string; at: number[] }[];
  gardenGates: number[][];
  seafront: Record<string, unknown>;
};
export type Levels = { items: { id: string; type: string; at?: number[] | null; atAccuracy?: number | null }[] };

const GATES = ["walk:mp2-threshold", "walk:dali-gate"];
const tidy = (id: string) => id.replace(/^walk:/, "").replace(/^path-(segment|tunnel):/, "").replace(/^(place|parking|pool-surround|seafront|garden-gate):/, "").replaceAll("-", " ");

function edgeKind({ id, kind }: Edge): string {
  if (GATES.includes(id) || kind === "threshold" || kind === "closed-gate") return "gate";
  if (id.includes(":path-tunnel:") || kind === "path-tunnel") return "covered way";
  if (id.includes(":path-segment:") || kind === "path-segment" || kind === "base-street") return "route";
  return "join";
}

/** Every known route, join, gate, flight and destination, under the coverage audit's own IDs. Unplaced ones have no points. */
export function knownPlaces(edges: Edge[], site: Site, levels: Levels): Place[] {
  const list: Place[] = edges.map((edge) => ({
    id: edge.id, kind: edgeKind(edge), name: tidy(edge.id),
    points: edge.points.length && edge.points.every(Boolean) ? (edge.points as Point[]) : [],
    access: edge.access && edge.classification ? edge.classification : edge.access ?? "unknown",
  }));
  const add = (kind: string, group: string, key: string, points: number[][], closed = false) =>
    list.push({ id: `walk:${group}:${key}`, kind, name: tidy(key), points: points as Point[], closed, access: "unknown" });
  for (const g of site.gardenGates) add("gate", "garden-gate", g.join(","), [g]);
  for (const p of site.pools) add("destination", "pool-surround", p.id, p.ring, true);
  for (const a of site.areas) if (a.kind === "car_park") add("destination", "parking", a.name, a.ring, true);
  for (const p of site.places) add("destination", "place", p.name, [p.at]);
  for (const name of ["beach", "restaurant", "paseo"]) {
    const feature = site.seafront[name] as { points?: number[][]; ring?: number[][] };
    add("destination", "seafront", name, feature.points ?? feature.ring ?? [], !feature.points);
  }
  for (const item of levels.items) if (item.type === "steps" || item.type === "ramp")
    list.push({ id: "level:" + item.id, kind: "stairs", name: tidy(item.id), points: item.at ? [item.at as Point] : [], access: "unknown" });
  return list;
}
