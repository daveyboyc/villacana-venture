import {
  Box3, CanvasTexture, Color, DoubleSide, Group, Mesh, MeshStandardMaterial,
  ShapeGeometry, type Scene,
} from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import map from "../../../public/map/skeleton.json";
import { addShop } from "../../main-pool-lawn";
import { shapeOf } from "../../mesh-kit";
import { kitModel } from "../../pool-kit";
import { poolGroundY } from "../../pool-levels";
import { restaurantLayout } from "../../restaurant-interiors";
import { siteY } from "../../terrain";
import { copingSlabs, nearestWall, outset, waterMaterial } from "../../water";
import { G } from "../render/globals";
import { polyCentroid, type P2 } from "../util/geom";
import { x3Y } from "../areas/X3/plan";
import type { BaseFamily } from "./baseLoader";
import { skyFill } from "./picasso";
import { place, plant, trunk } from "./poolObjects";

const ground = (x: number, z: number) => siteY(x, z) + poolGroundY(x, z);
function surface(color: number) {
  const mat = new MeshStandardMaterial({ color, side: DoubleSide, roughness: 0.76 });
  mat.onBeforeCompile = skyFill;
  return mat;
}

// Use only the registry edge needed to seat the fittings. #791 already
// excludes the water. Its continuous terrain sheet runs under this surface.
function poolEdge(stage: Scene, ring: P2[], y: number) {
  // Reuse Base's depth map and ripples, with the pilot clock and normal
  // attachment. Opaque water covers the uncut aerial beneath the coping.
  const water = waterMaterial(ring, new Color(0x176588), new Color(0x67c7ce));
  water.transparent = false;
  water.depthWrite = true;
  water.uniforms.uTime = G.uTime;
  water.fragmentShader = water.fragmentShader.replace("#include <fog_fragment>",
    "#include <fog_fragment>\n gl_FragColor.a = 1.; gNormal = vec4(.0,1.,.12,1.);");
  water.addEventListener("dispose", () => water.uniforms.uShade.value.dispose());
  const top = new Mesh(new ShapeGeometry(shapeOf(ring)).rotateX(-Math.PI / 2), water);
  top.name = "main-pool-water";
  top.position.y = y - 0.01;
  stage.add(top);
  const edge = new Mesh(new ShapeGeometry(shapeOf(outset(ring, 0.9), [ring])).rotateX(-Math.PI / 2), surface(0xd7c9b4));
  edge.name = "main-pool-edge";
  edge.position.y = y;
  edge.receiveShadow = true;
  stage.add(edge);
  const slabs = copingSlabs(ring);
  const coping = new Mesh(mergeGeometries(slabs), surface(0xeee5ce));
  slabs.forEach(g => g.dispose());
  coping.name = "main-pool-coping";
  coping.position.y = y;
  coping.receiveShadow = true;
  stage.add(coping);
}

export const mainPool: BaseFamily["build"] = async (stage, solids, shared) => {
  const ring = map.pools.find(p => p.id === "main")!.ring as P2[];
  const deck = ground(...ring[0]) + 0.06;
  poolEdge(stage, ring, deck);
  for (const n of [6, 7, 8, 14, 16, 17]) {
    const prop = map.props.find(p => p.id === "main-pool-" + n)!;
    const { id, kind, x, z } = prop;
    const y = ground(x, z);
    if (kind === "bird_of_paradise") {
      await plant(stage, shared, kind, id, x, y, z);
      solids.push(trunk(x, z, 0.36));
    } else if (kind === "pool_ladder") {
      // Both rough markers miss the current ring by over two metres. Seat
      // the rails on the nearest face, +Z into the water as in Base.
      const { q, n } = nearestWall(x, z, [ring])!;
      place(stage, shared, await kitModel("/models/pool/ladder.glb"), id,
        q[0], deck, q[1], Math.atan2(n[0], n[1]));
      solids.push(trunk(q[0] - n[0] * 0.32, q[1] - n[1] * 0.32, 0.52));
    } else if (kind === "life_ring") {
      const { q } = nearestWall(x, z, [ring])!;
      place(stage, shared, await kitModel("/models/pool/life-ring.glb"), id,
        x, y + 0.025, z, Math.atan2(q[0] - x, q[1] - z));
      solids.push(trunk(x, z, 0.35));
    }
  }
};

// Two columns beside one in IMG_2775. The individual lines are illegible.
function menuPaper(columns: number) {
  const card = document.createElement("canvas");
  card.width = 60 * columns;
  card.height = 160;
  const ctx = card.getContext("2d")!;
  ctx.fillStyle = "#fcfaf6";
  ctx.fillRect(0, 0, card.width, card.height);
  ctx.strokeStyle = "#847369";
  ctx.strokeRect(1, 1, card.width - 2, card.height - 2);
  ctx.fillStyle = "#675345";
  for (let x = 0; x < card.width; x += 60) {
    ctx.fillRect(x + 10, 10, 40, 4);
    for (let y = 22; y < 151; y += 7) {
      ctx.fillRect(x + 6, y, 26 + (y % 11), 1);
      ctx.fillRect(x + 48, y, 6, 1);
    }
  }
  return new CanvasTexture(card);
}

// IMG_2775–76. The estimated menu marker is out in the street. Keep the
// arrangement on the end wall of Enrique's wing, never on the stair cutout.
export function enrique(world: Group, stage: Scene, _solids: P2[][], shared: Set<object>) {
  const { wing } = restaurantLayout();
  if (!wing) throw Error("Missing Enrique passage");
  const b = map.buildings.find(b => b.id === wing.id)!;
  const [a, end] = b.ring;
  const x = (a[0] + end[0]) / 2, z = (a[1] + end[1]) / 2;
  const existing = world.getObjectByName(wing.id);
  // J2 and P2 expose the block. X3 batches the cut wing by material
  // at its single-storey datum (areas/X3/architecture.ts).
  const roof = existing ? new Box3().setFromObject(existing).max.y : x3Y(...polyCentroid(b.ring as P2[])) + 3.25;
  const panel = new Group();
  const front = addShop(panel, ground);
  const middle = new Box3().setFromObject(front).getCenter(front.position.clone()).x - front.position.x;
  front.position.set(-middle, 0, 0);
  for (const o of front.children) {
    if (!(o instanceof Mesh)) continue;
    if (o.name === "enrique-menu") {
      shared.add(o.material);
      o.material = surface(0xffffff);
      o.material.map = menuPaper(o.geometry.parameters.width > 0.4 ? 2 : 1);
    } else o.position.y -= 0.42; // keep the arm below the one-storey roof
    o.material.onBeforeCompile = skyFill;
  }
  panel.position.set(x, roof - map.floorHeight, z);
  panel.rotation.y = -Math.atan2(a[1] - end[1], a[0] - end[0]);
  stage.add(panel);
}
