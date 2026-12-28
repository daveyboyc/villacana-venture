import * as THREE from "three";
import { asset } from "../../../asset";
import { closestOnSegment } from "../../../geom";
import { addDeck } from "../../../main-pool-lawn";
import { surfaceTexture } from "../../../materials";
import { addPoolFittings } from "../../../pool-kit";
import { LOWER_POOL_Y } from "../../../pool-levels";
import { deckSlabCanvas } from "../../../slice-ground";
import { refine, siteYLowered } from "../../../terrain";
import { fittingAnchor, poolSource } from "../../../pool-source";
import { surfaceGeometry } from "../../../smooth-path";
import type { Skeleton, Vec2 } from "../../../types";
import { mainDeck } from "../../coverage/mainDeck";
import { makeMats } from "../../scene/materials";
import { buildPools } from "../../scene/poolKit";
import { poolPlan } from "../../scene/poolPlan";
import { bbox } from "../../util/geom";

// The Base sheet is draped on the lowered side of the survey, even at a step.
function ground(polygons: Vec2[][][], metres: number, degrees = 0) {
  const flat = surfaceGeometry(polygons, () => LOWER_POOL_Y, 0, 0);
  const geometry = refine(flat, siteYLowered, new THREE.Matrix4());
  if (geometry !== flat) flat.dispose();
  const angle = degrees * Math.PI / 180, c = Math.cos(angle), s = Math.sin(angle);
  const pos = geometry.getAttribute("position"), uv = geometry.getAttribute("uv");
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = -pos.getZ(i);
    uv.setXY(i, (c*x - s*z)/metres, (s*x + c*z)/metres);
  }
  return geometry;
}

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
  const [x0,z0,x1,z1] = bbox(deck.polygons.flat(2));
  const near = (x:number,z:number) => x >= x0 && x <= x1 && z >= z0 && z <= z1;
  const floor = inland(...water[0][0]);
  const groundY = (x:number,z:number) => LOWER_POOL_Y + siteYLowered(x,z);
  const slabs = new THREE.CanvasTexture(deckSlabCanvas());
  slabs.colorSpace = THREE.SRGBColorSpace;
  slabs.wrapS = slabs.wrapT = THREE.RepeatWrapping;
  slabs.anisotropy = 8;
  const mesh = new THREE.Mesh(ground(deck.polygons, 4.8, map.viewRotation),
    new THREE.MeshStandardMaterial({map: slabs, roughness: 0.9}));
  mesh.name = "main-toddler-deck";
  mesh.receiveShadow = true;
  mesh.userData.evidence = "estimated";
  const backing = new THREE.Mesh(ground(deck.surround, 1.6),
    new THREE.MeshStandardMaterial({color: 0x87945b, map: surfaceTexture("turf"), roughness: 0.95}));
  backing.name = "main-deck-surround";
  backing.receiveShadow = true;
  mesh.add(backing);
  const finish = new THREE.Group();
  addDeck(finish, water[0], water[1], groundY, map.props);
  mesh.add(finish);
  const fittings = map.props.filter(p => !p.ownModel && p.id.startsWith("main-pool-"));
  const places = (kind: string) => fittings.filter(p => p.kind === kind)
    .map(p => fittingAnchor(p, water, groundY));
  const ladders = places("pool_ladder"), rings = places("life_ring");
  const steel = new THREE.MeshStandardMaterial({color: "#c9d1d6", roughness: 0.25, metalness: 0.8});
  // Finish the Base kit swap before P2 binds the materials for deferred rendering.
  const loaded = await Promise.all([
    addPoolFittings(mesh, "ladder", ladders, steel),
    addPoolFittings(mesh, "life-ring", rings, steel),
  ]);
  if (!loaded.every(Boolean)) console.warn("Main pool kit unavailable, using Base stand-in", loaded);
  // The two socket positions are from scripts/build_pool_kit.py, ladder().
  const obstacles = ladders.flatMap(({x,z,turn}) => [-0.25,0.25].map(side => ({
    x: x + side*Math.cos(turn) - 0.53*Math.sin(turn),
    z: z - side*Math.sin(turn) - 0.53*Math.cos(turn), r: 0.09,
  }))).concat(rings.map(({x,z}) => ({x,z,r:0.13})));
  const plans = water.map((ring,i) => {
    const [a,b,c,d] = bbox(ring);
    return poolPlan({
      id: ids[i], centre: [(a+c)/2,(b+d)/2], deck: outer, water: ring,
      // Optical depth estimates only, not surveyed swimming depths.
      depths: i ? [0.45,0.25] : [1.7,0.95],
    });
  });
  const kit = buildPools(makeMats(), plans);
  kit.group.name = "main-toddler-basins";
  kit.group.position.y = floor;
  const walk = (x:number,z:number) => near(x,z) && deck.contains(x,z) &&
    !plans.some(plan => plan.wet(x,z,0.24)) &&
    !obstacles.some(o => Math.hypot(x-o.x,z-o.z) < o.r + 0.2) &&
    !deck.polygons.some(poly => poly.some(ring => ring.some(([a,b],i) =>
      closestOnSegment(x,z,a,b,...ring[(i+1)%ring.length]).d < 0.23)));
  return { mesh, basins: kit.group, floor, groundY, walk, near, obstacles, loaded };
}
