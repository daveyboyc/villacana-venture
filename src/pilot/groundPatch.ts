import * as THREE from "three";
import image from "../../public/map/ground.json";
import { asset } from "../asset";
import { bbox, distToPolyline, pointInPoly } from "./util/geom";
import { LOWER_POOL_Y, lowerPoolRing, poolTerraceRing } from "../pool-levels";
import { underFlight } from "./areas/P2/flight";
import { bindCoastMaterials } from "./areas/P2/materials";
import type { World } from "./scene/world";

type Build = Pick<World, "group" | "onBase" | "terrainY" | "floorAbove">;

/** A single reusable patch in map coordinates. Keep the regular authored
 * scenery unmodified. Its large flat backing sheets would bury lower terrain. */
export function groundPatch(scene: THREE.Scene) {
  let patch: THREE.Mesh<THREE.PlaneGeometry> | undefined;
  let last: Build | undefined;
  let cx = Infinity, cz = Infinity;
  let backing: THREE.Object3D | undefined;
  let silviaStrip: THREE.Object3D | undefined;
  const span = 48;
  const [west, north, east, south] = bbox(poolTerraceRing);
  const rim = [...poolTerraceRing, poolTerraceRing[0]];
  const guard = Math.SQRT2; // diagonal of one metre of the backing grid
  const cache = new Map<number, number>();
  const create = () => {
    const texture = new THREE.TextureLoader().load(asset(image.image));
    texture.colorSpace = THREE.SRGBColorSpace;
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(span, span, span, span).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ map: texture, vertexColors: true }),
    );
    mesh.name = "base-walk-ground";
    mesh.geometry.setAttribute("color", new THREE.BufferAttribute(new Float32Array(mesh.geometry.attributes.position.count * 3), 3));
    const group = new THREE.Group();
    group.add(mesh);
    bindCoastMaterials(group);
    scene.add(group);
    return mesh;
  };
  return (world: Build, x: number, z: number) => {
    if (last !== world) {
      if (backing) backing.visible = true;
      if (silviaStrip) silviaStrip.visible = false;
      backing = world.group.children.find(o => o.name === (world.group.name === "J2" ? "lawn" : "ground"));
      // J2 ends its own tiled branch at 5 m. Farther up Silvia the survey
      // strip crosses the lawn at an angle. Show that strip with its survey
      // backing only, preserving the independent coast scene and walk limits.
      silviaStrip = world.group.name === "J2" ? world.group.getObjectByName("lane-silvia-south") : undefined;
      last = world;
      cache.clear();
      cx = Infinity;
    }
    const active = !!world.onBase?.(x, z);
    if (backing) backing.visible = !active;
    if (silviaStrip) silviaStrip.visible = active;
    if (patch) patch.visible = active;
    if (!active || (Math.abs(x - cx) <= 5 && Math.abs(z - cz) <= 5)) return;
    patch ??= create();
    cx = Math.round(x);
    cz = Math.round(z);
    const { position, uv, color } = patch.geometry.attributes;
    const next = new Map<number, number>();
    const steps = world.group.getObjectByName("enrique-treads");
    for (let i = 0; i < position.count; i++) {
      const px = cx + i % (span + 1) - span / 2;
      const pz = cz + Math.floor(i / (span + 1)) - span / 2;
      const key = px + 65536 * pz;
      const floor = world.floorAbove?.(px, pz) ?? Infinity;
      const y = cache.get(key) ?? Math.min(world.terrainY!(px, pz), floor - 0.12);
      next.set(key, y);
      // The terrace roof already supports the upper walk. Run the 1 m
      // sheet underneath its solid so interpolation cannot pull triangles
      // up the outside wall across the west ladder. Keep the stair cutout.
      const nearRoof = px >= west-guard && px <= east+guard && pz >= north-guard && pz <= south+guard;
      // One high neighbour can lift the interior of a triangle through
      // the deck. Pad on the lowered side only, leaving the street intact.
      const underRoof = nearRoof && (pointInPoly(px, pz, poolTerraceRing) ||
        (pointInPoly(px, pz, lowerPoolRing) && distToPolyline(px, pz, rim) <= guard));
      const underSteps = steps && underFlight(px, pz, guard);
      position.setXYZ(i, px, (underRoof || underSteps ? Math.min(y, LOWER_POOL_Y) : y) - 0.035, pz);
      const u = (px - image.minX) / (image.maxX - image.minX);
      const v = (image.maxZ - pz) / (image.maxZ - image.minZ);
      uv.setXY(i, u, v);
      // The existing aerial stops short of the bridge and entrance road.
      const shade = u < 0 || u > 1 || v < 0 || v > 1 ? 0.7 : 1;
      color.setXYZ(i, shade, shade, shade);
    }
    cache.clear();
    next.forEach((y, k) => cache.set(k, y));
    position.needsUpdate = uv.needsUpdate = color.needsUpdate = true;
    patch.geometry.computeBoundingSphere();
  };
}
