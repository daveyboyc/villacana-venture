import { buildLanternCctv } from "../../eva-west-frontages";
import { Group, Matrix4, Vector3 } from "three";
import { streetLanterns as sites } from "../../../data/street_lanterns";
import { instanceLanternPosts, LANTERN_HEIGHT } from "../../lantern-post";
import { resolveCoverage } from "../coverage/registry";
import { bindCoastMaterials } from "../areas/P2/materials";
import { grade, local, road } from "../areas/D2/plan";
import { lower } from "../areas/E1/plan";
import { point, lane } from "../areas/W1/plan";
import { at, axis, floor } from "../areas/W2/plan";
import { x3Y } from "../areas/X3/plan";
import { toWorld, type P2 } from "../util/geom";
import { SOUTH } from "./site";

type Placement = { id: string; matrix: Matrix4; evidence: string[] };
export const inheritStreetLanterns = typeof location === "undefined" || new URLSearchParams(location.search).get("inheritance") !== "off";

function post(id: string, [x,z]: number[], y: number, yaw: number, evidence: string[], height = 3.5): Placement {
  const scale = height / LANTERN_HEIGHT;
  const matrix = new Matrix4().makeRotationY(yaw).scale(new Vector3(scale, scale, scale)).setPosition(x, y, z);
  return { id, matrix, evidence };
}

function batch(placements: Placement[]) {
  const records = resolveCoverage(placements.map(({ id, evidence }) => ({
    sourceId: id, source: "data/street_lanterns.ts", evidence, access: "unknown",
    confidence: evidence.length ? "estimated" : "inferred",
    parts: ["post","frame","roof","lamp","glass"].map(part => ({ id: id + ":" + part, collision: false })),
  })));
  const group = instanceLanternPosts(placements);
  group.userData.coverage = records;
  bindCoastMaterials(group);
  return group;
}

/** B0 and its adjoining areas share world coordinates. Attach outside the
 * streamed foliage batches so crossing a detail boundary cannot duplicate a post. */
export function addElenaPosts(parent: Group) {
  if (!inheritStreetLanterns) return;
  const { south, west, further, corner, entrance, evaWest, camera } = sites;
  const yaw = -Math.atan2(lane.az, lane.ax);
  const evaYaw = -Math.atan2(axis.az, axis.ax);
  const [x,z] = corner.at, [px,pz] = entrance.at;
  const posts = [
    // Retain the local silhouette measured against the hedge in the south views.
    post(south.id, toWorld(SOUTH, south.s, south.o), 0.108, -Math.atan2(SOUTH.az, SOUTH.ax),
      ["IMG_2196.jpg","IMG_2330.jpg","IMG_2358.jpg"], 3.237),
    post(west.id, point(west.s, west.o), 1.054, yaw, west.evidence, 3.2),
    post(further.id, point(further.s, further.o), lower, yaw, ["IMG_2446.jpg"], further.height),
    post(corner.id, corner.at, x3Y(x,z) + 0.46, yaw, corner.evidence, corner.height),
    post(entrance.id, entrance.at, x3Y(px,pz) + 0.04, yaw, ["IMG_3131.jpg"]),
  ];
  for (const l of evaWest) {
    const p = at(l.s, l.c);
    const y = floor(l.s) + 0.07;
    posts.push(post(l.id, p, y, evaYaw, l.evidence));
    if (camera.id === l.id + "-cctv") {
      const head = buildLanternCctv();
      head.name = camera.id;
      head.position.set(p[0], y + camera.heightAboveLawn, p[1]);
      head.rotation.y = Math.atan2(axis.ax, axis.az) + 0.45;
      bindCoastMaterials(head);
      parent.add(head);
    }
  }
  parent.add(batch(posts));
  // D2's active bays and the two flanking strips share the road grade.
  // The outermost two records land on backdrop ground beyond the strips.
  parent.add(batch(sites.dali.map(l => {
    const [s] = local(...l.at as P2);
    const y = s < -70 ? 0 : s > 105 ? -0.12 : grade(s);
    return post(l.id, l.at, y, -Math.atan2(road.az, road.ax), l.evidence, l.height);
  })));
}

export function addEvaPosts(parent: Group, local: (x: number, z: number) => P2, grade: (s: number, d: number) => number) {
  if (!inheritStreetLanterns) return;
  const lawn = sites.evaLawn;
  const [s,d] = local(...lawn.at as P2);
  // The inherited lawn point falls within E2's low planted return.
  parent.add(batch([
    post(lawn.id, [s, d], grade(s, d) + 0.129, 0, lawn.evidence),
    ...sites.evaEast.map(l => post(l.id, [l.s, l.d], grade(l.s, l.d) - 0.025, 0, l.evidence)),
  ]));
}

/** Batch after J2 adapts each Base transform to the local Guillermo course.
 * Rollback leaves the original Base meshes in place, including their CCTV. */
export function batchJorgePosts(parent: Group, lawnY: (x: number, z: number) => number) {
  if (!inheritStreetLanterns) return;
  const originals = parent.children.filter(o => o.userData.lanternPost);
  const posts = originals.map(o => {
    // Guillermo's draped Base datum was below J2's separate lawn backing.
    o.position.y = lawnY(o.position.x, o.position.z);
    o.updateMatrix();
    const id = o.userData.streetId as string;
    const evidence = id.startsWith("guillermo") ? ["IMG_2773.jpg", "IMG_2774.jpg"]
      : id === "jorge-west" ? ["IMG_2280.jpg", "IMG_2697.jpg"]
      : id === "jorge-plinth" ? ["IMG_2597.jpg"] : ["IMG_2234.jpg"];
    return { id, matrix: o.matrix.clone(), evidence };
  });
  const result = batch(posts);
  parent.remove(...originals);
  parent.add(result);
}
