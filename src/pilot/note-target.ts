import type { RaycastHitSummary } from "../play-notes-store";
import { northGarden, northLawn, northPatio, northPathRings } from "./areas/MP1/northGarden";
import { REGISTRY } from "./data/registry";
import { LANES, RECTS, laneProject, rectRing } from "./scene/site";
import { pointInPoly, type P2 } from "./util/geom";

const areas: Record<string, string> = {
  W1: "cervantes", W2: "eva", D2: "dali", E1: "north-lanes", E2: "eva",
  J2: "seaward-lanes", L3: "south-pool", P2: "paseo", B3: "barraka-beach",
  X3: "picasso", NP1: "north-pool", NP2: "north-pool", MP1: "middle-pool", MP2: "middle-pool",
};

/** Narrow aggregate meshes with the same plan used to build them. Never promote
 * a material name, a nearby camera anchor or an instance index to a physical ID. */
export function resolveTarget(hit: RaycastHitSummary) {
  const { meshName: name, groupPath: path, point: [x, , z] } = hit;
  const inside = (ring: P2[]) => pointInPoly(x, z, ring);
  function owner(area: string | null, file: string, id?: string) {
    hit.ownerArea ??= area;
    hit.ownerFile ??= "src/pilot/" + file + ".ts";
    hit.featureId ??= id ?? null;
  }

  if (path.includes("inherited-juan-gris")) {
    owner("north-lanes", "coverage/juanGris");
  } else if (path.includes("MP1-patios")) {
    let id: string | undefined;
    if (name === "MP1-patio-lawns") {
      if (inside(northGarden)) id = "middle-pool-north-garden";
      else if (northLawn.some(([outer, ...holes]) => inside(outer) && !holes.some(inside))) id = "middle-pool-north-lawn";
    } else if (name === "MP1-patio-stone" && northPathRings.some(inside)) id = "middle-pool-north-path";
    else if (name === "MP1-patio-tiles" && inside(northPatio)) id = "middle-pool-north-front-patio";
    owner("middle-pool", "areas/MP1/patios", id);
    if (id) hit.sourceFile ??= "data/ground_plan_middle_pool.json";
  } else if (path.includes("MP1-west-fronts")) {
    owner("middle-pool", "areas/MP1/westFronts");
  } else if (path.includes("Eva-steps")) {
    owner("eva", "areas/W2/steps");
  } else if (path.includes("pool-gardens")) {
    const pool = /^(north|middle)-(water|coping|mosaic)$/.exec(name);
    owner(pool ? pool[1] + "-pool" : null, "scene/poolKit", pool?.[1]);
  } else if (name === "ground" && path.includes("world")) {
    const rect = RECTS.find(r => r.y === 0 && inside(rectRing(r.f, r.a0, r.a1, r.c0, r.c1)));
    const lanes = LANES.filter(l => laneProject(l, x, z).d <= l.hw);
    const id = rect?.id ?? (lanes.length === 1 ? lanes[0].id : undefined);
    const area = id?.startsWith("elena-") || id?.startsWith("walk") ? "elena"
      : id === "pool-link" ? "north-pool" : id === "eva-west" ? "eva" : id ? "cervantes" : null;
    owner(area, id ? "scene/site" : "scene/world", id);
  } else if (path.includes("architecture")) {
    // Walls are clipped unions. Keep a registry ID only inside a single footprint.
    const parts = name === "stucco" ? REGISTRY.filter(b => inside(b.ring) && !b.holes.some(inside)) : [];
    owner(null, "scene/architecture", parts.length === 1 ? parts[0].id : undefined);
  } else if (path.includes("foliage") || path.includes("props")) {
    owner(null, path.includes("foliage") ? "scene/foliage" : "scene/props");
  } else {
    const section = path.map(n => n.split("-")[0]).find(n => Object.hasOwn(areas, n) && n !== "MP1");
    if (section) owner(areas[section], "areas/" + section + "/index");
  }
  const building = path.map(n => n.replace(/^building:/, "")).find(n => REGISTRY.some(b => b.id === n));
  hit.featureId ??= building ?? null;
  hit.ownerFile ??= hit.sourceFile ?? null;
}
