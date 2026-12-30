import { Box3, BoxGeometry, Group, Mesh, Raycaster, Vector3, type Object3D, type Scene } from "three";
import facade from "../../../data/barraka_facade.json";
import { lounge } from "../../../data/barraka_frontage.json";
import { barrakaAccess, barrakaSections } from "../../barraka-boardwalk";
import { addBarrakaDining } from "../../barraka-facade";
import { addBarrakaFrontage } from "../../barraka-frontage";
import { vergeRing } from "../../beach-verge";
import { centroid, pointInRing } from "../../geom";
import { addBarrakaDeck } from "../../seafront";
import { outlineRing, surfaceGeometry } from "../../smooth-path";
import { batchStatic } from "../../static-batch";
import type { Seafront, Vec2 } from "../../types";

type Level = (x: number, z: number) => number;

function protect(stage: Scene, sf: Seafront) {
  stage.userData.protectedRoutes = [barrakaAccess, { id: "paseo", ...sf.paseo }];
}

// The same grass and sand offsets as addBeachVerge and addSeaside.
function floor(y: Level, x: number, z: number) {
  return y(x, z) + (pointInRing(x, z, vergeRing) ? 0.05 : -0.03);
}

// The estimated terrace crosses the final boardwalk by up to 10 cm.
// Clip its aisle-facing edge to the protected side of the boards, including
// the route guard's 15 cm margin and half the width of the top rail.
function clearAisle(terrace: Vec2[]): Vec2[] {
  const { a, left } = barrakaSections().at(-1)!;
  const half = barrakaAccess.width / 2;
  const nx = (left[0] - a[0]) / half, nz = (left[1] - a[1]) / half;
  return terrace.map(([x, z]) => {
    const inset = Math.max(0, half + 0.15 + 0.04 - ((x - a[0]) * nx + (z - a[1]) * nz));
    return [x + nx * inset, z + nz * inset];
  });
}

// Use the same radius as Base's route guard at the final position. An
// axis-aligned box around a turned chair can reach across the paseo edge.
function footprint(piece: Object3D): Vec2[] {
  const { x, z } = piece.position;
  const radius = piece.userData.footprintRadius + 0.14; // inside the guard's 15 cm margin
  if (!Number.isFinite(radius)) throw Error("Missing footprint for " + piece.name);
  return Array.from({ length: 12 }, (_, i) =>
    [x + radius * Math.cos(i * Math.PI / 6), z + radius * Math.sin(i * Math.PI / 6)]);
}

export function buildTerrace(stage: Scene, solids: Vec2[][], sf: Seafront, y: Level) {
  protect(stage, sf);
  const { ring } = sf.restaurant;
  const terrace = clearAisle(sf.restaurant.terrace);
  // Sand beside the last plank has a wider walking envelope. Keep it
  // outside the dining floor even when coming back from the far side.
  solids.push(terrace);
  // Base's quad misses the fifth corner of its own fascia. Use the entire
  // perimeter with the same 16 cm deck lift.
  const top = surfaceGeometry([[terrace]], y, 0.16, 4);
  addBarrakaDeck(stage, terrace, ring, y, true, top);
  const dining = new Group();
  dining.name = "barraka-dining";
  dining.userData = { sourceId: facade.facade.id, confidence: "estimated", evidence: facade.facade.evidence };
  stage.add(dining);
  // The analytic beach profile changes steeply at the landward corner.
  // Seat the fittings on the actual triangulated surface, just inside
  // the boundary so floating-point rounding cannot miss an edge.
  const deck = stage.getObjectsByProperty("name", "barraka-deck").find(o => o instanceof Mesh)!;
  const centre = centroid(terrace);
  const down = new Raycaster(new Vector3(), new Vector3(0, -1, 0));
  const deckY = (x: number, z: number) => {
    down.ray.origin.set(x + (centre.x - x) * 0.0001, 20, z + (centre.z - z) * 0.0001);
    return down.intersectObject(deck, false)[0]?.point.y ?? y(x, z) + 0.16;
  };
  addBarrakaDining(stage, dining, ring, 0, terrace, deckY);

  // The end chair lands in the first terracotta pot. Keep that pot at
  // its Base position and slide the table just clear of it and the menu.
  const [potX, potZ, radius] = lounge.pots[0] as [number, number, number, string];
  for (const piece of dining.children.slice()) {
    const distance = Math.hypot(piece.position.x - potX, piece.position.z - potZ);
    if (piece.name === "barraka-seat-chair" && distance < radius) {
      piece.removeFromParent();
      continue;
    }
    if (piece.name === "barraka-seat-table") {
      const box = new Box3().setFromObject(piece, true);
      if (box.distanceToPoint(new Vector3(potX, piece.position.y, potZ)) < radius)
        piece.position.x += potX + radius + 0.06 - box.min.x;
    }
    const { x, z } = piece.position;
    if (piece.name !== "barraka-terrace-rail") {
      piece.position.y = pointInRing(x, z, terrace) ? deckY(x, z) : floor(y, x, z);
      solids.push(footprint(piece));
      continue;
    }
    // Base seats a whole run at its midpoint. Follow the falling deck at
    // every post and along both boards, keeping the posts vertical.
    const rail = piece.children as Mesh<BoxGeometry>[];
    const length = rail[0].geometry.parameters.width;
    const end = (s: number): Vec2 => [x + s * Math.cos(piece.rotation.y), z - s * Math.sin(piece.rotation.y)];
    solids.push(outlineRing([end(-length / 2), end(length / 2)], 0.12, [true, true]));
    for (const part of rail) {
      const { width, height, depth } = part.geometry.parameters;
      if (width < 1) {
        part.position.y += deckY(...end(part.position.x)) - piece.position.y;
        continue;
      }
      part.geometry.dispose();
      part.geometry = new BoxGeometry(width, height, depth, Math.ceil(width));
      const pos = part.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++)
        pos.setY(i, pos.getY(i) + deckY(...end(pos.getX(i))) - piece.position.y);
      part.geometry.computeVertexNormals();
    }
  }
  batchStatic(dining);
}

export function buildLounge(stage: Scene, solids: Vec2[][], sf: Seafront, y: Level, coast: Group) {
  protect(stage, sf);
  // P2 already draws the crossing. The old distance-to-paving estimate is
  // disputed, so retain the Base post positions and the complete route guard.
  addBarrakaFrontage(stage, y, false);
  const garden = stage.getObjectByName(lounge.id)!;
  garden.userData.sourceId = lounge.id;
  garden.userData.confidence = "estimated";
  const fence = garden.getObjectByName(lounge.rope.id)!;
  const posts = lounge.rope.posts as Vec2[];
  if (fence.children.length !== 2 * posts.length - 1) throw Error("Incomplete Barraka rope");
  solids.push(outlineRing(posts, 0.12, [true, true]));
  const bounds = new Box3();
  for (const piece of garden.children) {
    if (piece === fence) continue;
    solids.push(footprint(piece));
    const { x, z } = piece.position;
    piece.position.y += floor(y, x, z) - bounds.setFromObject(piece, true).min.y;
  }
  // Compare individual pieces before batching. Keep B3's verge intact
  // on rollback, family failure and visits with the lounge disabled.
  const seats = garden.children.filter(o => o !== fence).map(o => new Box3().setFromObject(o, true));
  const covered = coast.getObjectByName("barraka-front-shrubs")!.children.filter(plant => {
    if (!plant.visible || !["loose-shrub", "beach-agave"].includes(plant.name)) return false;
    bounds.setFromObject(plant, true);
    return seats.some(box => box.intersectsBox(bounds));
  });
  batchStatic(garden);
  // The loader reparents this direct stage child into the family root,
  // then removes it again when it clears that root on leave.
  const frontage = garden.parent!;
  frontage.addEventListener("added", () => { for (const plant of covered) plant.visible = false; });
  frontage.addEventListener("removed", () => { for (const plant of covered) plant.visible = true; });
}
