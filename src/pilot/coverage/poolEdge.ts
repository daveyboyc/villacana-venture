import {
  Box3, CanvasTexture, DoubleSide, Group, Mesh, MeshStandardMaterial,
  Scene, Raycaster, Vector3,
} from "three";
import type { Skeleton } from "../../types";
import map from "../../../public/map/skeleton.json";
import { rooms } from "../../../data/main_pool_lawn.json";
import { looseShrub } from "../../clipped-plants";
import { plantModel } from "../../sprites";
import { addShop } from "../../main-pool-lawn";
import { bindCoastMaterials } from "../areas/P2/materials";
import { kitModel } from "../../pool-kit";
import { poolGroundY } from "../../pool-levels";
import { restaurantLayout } from "../../restaurant-interiors";
import { siteY } from "../../terrain";
import { nearestWall } from "../../water";
import { basin } from "../scene/poolKit";
import { poolPlan } from "../scene/poolPlan";
import { coping, poolTile } from "../render/materials/surfaces";
import { mainDeck } from "./mainDeck";
import { bbox, polyCentroid, type P2 } from "../util/geom";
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

export const mainPool: BaseFamily["build"] = async (stage, solids, shared) => {
  const ids = ["main", "toddler"];
  const rings = ids.map(id => map.pools.find(p => p.id === id)!.ring as P2[]);
  const deck = ground(...rings[0][0]) + 0.06;
  const { finish, outer } = await mainDeck(map as unknown as Skeleton, rings, shared);
  // IMG_2762 and the right edge of IMG_2759. The two estimated Base
  // anchors sit on the draped lawn, above both the aerial and P2 backing.
  const turf = finish.getObjectByName("main-deck-surround")!;
  const bed = new Group();
  bed.name = rooms.id;
  bed.userData.evidence = "estimated";
  finish.add(bed);
  const down = new Raycaster(new Vector3(), new Vector3(0, -1, 0));
  for (const { kind, at: [x,z] } of rooms.plants) {
    down.ray.origin.set(x, 5, z);
    const hit = down.intersectObject(turf, false)[0];
    if (!hit) continue;
    const y = hit.point.y;
    if (kind === "strelitzia") {
      // Turn the broadest fan away from the kiosk corner. Keep the
      // clustered stems tall and the footprint clear of the plaster.
      place(bed, shared, await plantModel("bird_of_paradise"), "lawn-strelitzia",
        x, y - 0.02, z, 200 * Math.PI / 180, 0.5);
      bed.getObjectByName("lawn-strelitzia")!.scale.y = 0.75;
    } else if (kind === "silver") {
      // looseShrub scatters by area. Build at twice size for four times
      // the leaf density, then restore the Base envelope. The default dark
      // green interior reads almost black against the silver tips in shade.
      const shrub = looseShrub({
        width: 3, depth: 2.2, height: 0.9, seed: 17, leaf: "small",
        leafSize: [0.13, 0.09], greens: ["#a0a99b", "#879585", "#b3bcad"],
        inside: "#829184", stems: 6,
      });
      shrub.scale.setScalar(0.5);
      shrub.name = "lawn-silver-bush";
      shrub.position.set(x, y, z);
      bed.add(shrub);
    }
  }
  stage.add(finish);
  const basins = new Group();
  basins.name = "main-toddler-basins";
  basins.position.y = deck;
  stage.add(basins);
  const materials = { coping: coping(), poolTile: poolTile() };
  for (const [i, ring] of rings.entries()) {
    const [a,b,c,d] = bbox(ring);
    const id = ids[i] + "-pool";
    // As in #694, depths control optical absorption only. Keep the water
    // below the rolled lip but above #791's continuous backing at -35 mm.
    basin(basins, poolPlan({ id, water: ring, deck: outer, centre: [(a+c)/2,(b+d)/2],
      depths: i ? [0.45,0.25] : [1.7,0.95] }), materials, -0.023);
  }
  for (const n of [6, 7, 8, 12, 13, 14, 15, 16, 17]) {
    const prop = map.props.find(p => p.id === "main-pool-" + n)!;
    const { id, kind, x, z } = prop;
    const y = ground(x, z) + 0.06;
    if (kind === "bird_of_paradise") {
      await plant(finish, shared, kind, id, x, y, z);
      solids.push(trunk(x, z, 0.36));
    } else if (kind === "pool_ladder") {
      // Two rough markers miss the current ring by over two metres. Seat
      // the rails on the nearest face, +Z into the water as in Base.
      const { q, n } = nearestWall(x, z, rings)!;
      place(finish, shared, await kitModel("/models/pool/ladder.glb"), id,
        q[0], deck, q[1], Math.atan2(n[0], n[1]));
      solids.push(trunk(q[0] - n[0] * 0.32, q[1] - n[1] * 0.32, 0.52));
    } else if (kind === "life_ring") {
      const { q } = nearestWall(x, z, rings)!;
      place(finish, shared, await kitModel("/models/pool/life-ring.glb"), id,
        x, y, z, Math.atan2(q[0] - x, q[1] - z));
      solids.push(trunk(x, z, 0.35));
    }
  }
  // Basin materials already supply the normal attachment.
  bindCoastMaterials(finish);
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
