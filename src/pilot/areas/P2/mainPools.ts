import * as THREE from "three";
import { asset } from "../../../asset";
import { closestOnSegment } from "../../../geom";
import { poolSource } from "../../../pool-source";
import { surfaceGeometry } from "../../../smooth-path";
import type { Skeleton, Vec2 } from "../../../types";
import { nearestWall } from "../../../water";
import { mainDeck } from "../../coverage/mainDeck";
import { makeMats } from "../../scene/materials";
import { buildPools } from "../../scene/poolKit";
import { poolPlan } from "../../scene/poolPlan";
import { bbox } from "../../util/geom";

/** P2's isolated review circuit. Neither approach nor the private gate changes. */
export async function mainPools(map: Skeleton, inland: (x:number,z:number) => number) {
  const source = poolSource(map.pools);
  const ids = ["main", "toddler"];
  const water = ids.map(source.require);
  const image = await new THREE.ImageLoader().loadAsync(asset(map.cover.image));
  const canvas = document.createElement("canvas");
  canvas.width = image.width;
  canvas.height = image.height;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(image, 0, 0);
  const buildings = map.buildings.filter(b => b.floors && b.ring.length).map(b => b.ring);
  const deck = mainDeck(map.cover, ctx.getImageData(0,0,image.width,image.height), water, buildings);
  const outer = deck.polygons[0][0];
  const [x0,z0,x1,z1] = bbox(outer);
  const near = (x:number,z:number) => x >= x0 && x <= x1 && z >= z0 && z <= z1;
  const floor = inland(...water[0][0]);
  const mesh = new THREE.Mesh(surfaceGeometry(deck.polygons, () => floor, 0, 0),
    new THREE.MeshStandardMaterial({color: map.cover.classes.deck, roughness: 0.87}));
  mesh.name = "main-toddler-deck";
  mesh.receiveShadow = true;
  mesh.userData.evidence = "estimated";
  const fittings = map.props.filter(p => p.id.startsWith("main-pool-"));
  const ladders = fittings.filter(p => p.kind === "pool_ladder").map(({x,z}): [Vec2,Vec2,Vec2] => {
    const {q,t,n} = nearestWall(x,z,water)!;
    // Provisional rail dimensions. Use Base's projected wall point and inward normal.
    const at = (along:number, depth:number):Vec2 =>
      [q[0]+along*t[0]+depth*n[0],q[1]+along*t[1]+depth*n[1]];
    return [at(-0.25,-0.42), at(0.25,-0.42), at(0,0.26)];
  });
  const rings = fittings.filter(p => p.kind === "life_ring" && deck.contains(p.x,p.z))
    .map(({x,z}):Vec2 => [x,z]);
  const plans = water.map((ring,i) => {
    const [a,b,c,d] = bbox(ring);
    return poolPlan({
      id: ids[i], centre: [(a+c)/2,(b+d)/2], deck: outer, water: ring,
      // Optical depth estimates only, not surveyed swimming depths.
      depths: i ? [0.45,0.25] : [1.7,0.95],
      ...(i ? {} : {ladders,rings}),
    });
  });
  const kit = buildPools(makeMats(), plans);
  kit.group.name = "main-toddler-basins";
  kit.group.position.y = floor;
  const walk = (x:number,z:number) => near(x,z) && deck.contains(x,z) &&
    !plans.some(plan => plan.wet(x,z,0.24)) &&
    !kit.obstacles.some(o => Math.hypot(x-o.x,z-o.z) < o.r + 0.2) &&
    !outer.some(([a,b],i) => closestOnSegment(x,z,a,b,...outer[(i+1)%outer.length]).d < 0.23);
  return { mesh, basins: kit.group, floor, walk, near };
}
