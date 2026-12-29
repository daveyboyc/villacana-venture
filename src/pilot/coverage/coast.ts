import { Box3, BoxGeometry, Group, Mesh, type Scene } from "three";
import facade from "../../../data/barraka_facade.json";
import { lounge } from "../../../data/barraka_frontage.json";
import { barrakaAccess } from "../../barraka-boardwalk";
import { addBarrakaDining } from "../../barraka-facade";
import { addBarrakaFrontage } from "../../barraka-frontage";
import { vergeRing } from "../../beach-verge";
import { pointInRing } from "../../geom";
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

export function buildTerrace(stage: Scene, solids: Vec2[][], sf: Seafront, y: Level) {
  protect(stage, sf);
  const { ring, terrace } = sf.restaurant;
  // Base's quad misses the fifth corner of its own fascia. Use the entire
  // mapped perimeter, retaining the estimated outline and 16 cm deck lift.
  const top = surfaceGeometry([[terrace]], y, 0.16, 4);
  addBarrakaDeck(stage, terrace, ring, y, true, top);
  const dining = new Group();
  dining.name = "barraka-dining";
  dining.userData = { sourceId: facade.facade.id, confidence: "estimated", evidence: facade.facade.evidence };
  stage.add(dining);
  const deckY = (x: number, z: number) => y(x, z) + 0.16;
  addBarrakaDining(stage, dining, ring, 0, terrace, deckY);

  for (const piece of dining.children) {
    const { x, z } = piece.position;
    if (piece.name !== "barraka-terrace-rail") {
      piece.position.y = pointInRing(x, z, terrace) ? deckY(x, z) : floor(y, x, z);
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

export function buildLounge(stage: Scene, solids: Vec2[][], sf: Seafront, y: Level) {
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
    const { x, z } = piece.position;
    piece.position.y += floor(y, x, z) - bounds.setFromObject(piece, true).min.y;
  }
  batchStatic(garden);
}
