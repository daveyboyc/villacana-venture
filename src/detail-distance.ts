import * as THREE from "three";

/**
 * Draw distance for small pieces (Play mode): details appear as the player comes near and are
 * dropped again further away, so the resort can keep gaining detail without every piece being
 * drawn, and shadowed, from everywhere. Like an open-world game's streaming, but for a scene
 * that is built once: nothing is unloaded, pieces are only left out of the draw.
 *
 * How far a piece is drawn follows its size: roughly where it would shrink below a dozen pixels
 * (`PER_METRE` metres of draw distance per metre of radius), never nearer than `NEAREST` and,
 * for anything small enough to be culled at all, never further than `FURTHEST`. Pieces with a
 * radius of `STRUCTURE` metres or more (houses, walls, ground, pools) are always drawn. Small
 * pieces also stop casting shadows beyond `SHADOWS`.
 *
 * A static batch (src/static-batch.ts, built with `tiered`) holds pieces of one size band in one
 * square of ground; it is judged by its largest piece and drawn while any part of its square is
 * within that piece's distance. Instanced meshes are judged the same way.
 *
 * Authors can steer it per object: `userData.drawDistance` (metres) sets the distance for that
 * piece and everything under it, `userData.alwaysDraw` keeps a subtree out of it. Dynamic
 * objects, LODs (which pick their own level), and anything not frustum-culled are left alone.
 *
 * Only objects visible when first seen are managed, and an object something else has hidden
 * is left hidden. Raycasts still find hidden pieces, as they find batched originals.
 */
const PER_METRE = 85;
const NEAREST = 35;
const FURTHEST = 240;
const STRUCTURE = 4;
const SHADOWS = 45;
/** Seconds between passes, and how far the camera must move to force one sooner. */
const INTERVAL = 0.25;
const MOVED = 3;

type Piece = {
  object: THREE.Object3D;
  centre: THREE.Vector3;
  /** Radius of the area the object covers (a batch's or instanced mesh's whole extent). */
  extent: number;
  /** Draw distance from the edge of that area. */
  reach: number;
  shadowReach: number;
  castShadow: boolean;
  /** What this manager last set; a different value means someone else changed it. */
  shown: boolean;
  shadow: boolean;
  /** Visibility changed by other code: stop managing it. */
  released: boolean;
};

export type DetailDistance = {
  /** Call each frame; `active` false (Inspect) draws everything again. */
  update(camera: THREE.Camera, active: boolean, elapsed: number): void;
  stats(): { managed: number; hidden: number; noShadow: number };
};

export function createDetailDistance(scene: THREE.Scene, scale = 1): DetailDistance {
  const pieces: Piece[] = [];
  const seen = new WeakSet<THREE.Object3D>();
  const sphere = new THREE.Sphere(), scaleV = new THREE.Vector3();
  let childCount = -1, last = -Infinity, wasActive = false;
  const lastAt = new THREE.Vector3(Infinity, Infinity, Infinity);

  const add = (object: THREE.Object3D, override: number | undefined) => {
    const drawable = object as THREE.Mesh;
    if (!(drawable.isMesh || (object as THREE.Line).isLine || (object as THREE.Points).isPoints || (object as THREE.Sprite).isSprite)) return;
    if (!object.frustumCulled) return;
    const geometry = drawable.geometry as THREE.BufferGeometry | undefined;
    if (!geometry?.attributes?.position) return;
    if (!geometry.boundingSphere) geometry.computeBoundingSphere();
    if (!geometry.boundingSphere || !Number.isFinite(geometry.boundingSphere.radius)) return;
    object.getWorldScale(scaleV);
    const s = Math.max(Math.abs(scaleV.x), Math.abs(scaleV.y), Math.abs(scaleV.z));
    const instanced = object as THREE.InstancedMesh;
    let piece = geometry.boundingSphere.radius * s;
    if (instanced.isInstancedMesh) {
      if (!instanced.boundingSphere) instanced.computeBoundingSphere();
      sphere.copy(instanced.boundingSphere!).applyMatrix4(object.matrixWorld);
    } else sphere.copy(geometry.boundingSphere).applyMatrix4(object.matrixWorld);
    if (object.userData.batch) {
      // A batch made without size bands mixes sizes: treat it as structure.
      if (typeof object.userData.pieceRadius !== "number") return;
      piece = object.userData.pieceRadius;
    }
    if (override === undefined && piece >= STRUCTURE) return;
    const reach = (override ?? THREE.MathUtils.clamp(piece * PER_METRE, NEAREST, FURTHEST)) * scale;
    pieces.push({
      object, centre: sphere.center.clone(), extent: sphere.radius, reach,
      shadowReach: Math.min(reach, SHADOWS * scale), castShadow: object.castShadow,
      shown: true, shadow: object.castShadow, released: false,
    });
  };

  const scan = (object: THREE.Object3D, override: number | undefined) => {
    if (!object.visible || object.userData.dynamic || object.userData.alwaysDraw || (object as THREE.LOD).isLOD) return;
    const own = typeof object.userData.drawDistance === "number" ? object.userData.drawDistance : override;
    add(object, own);
    for (const child of object.children) scan(child, own);
  };

  /** New top-level pieces (details are added a step a frame while Play loads). */
  const rescan = () => {
    if (scene.children.length === childCount) return;
    childCount = scene.children.length;
    scene.updateMatrixWorld();
    for (const child of scene.children) if (!seen.has(child)) { seen.add(child); scan(child, undefined); }
  };

  const showAll = () => {
    for (const p of pieces) {
      if (p.released) continue;
      if (!p.shown && !p.object.visible) p.object.visible = true;
      if (!p.shadow && p.castShadow) p.object.castShadow = true;
      p.shown = true; p.shadow = p.castShadow;
    }
  };

  return {
    update(camera, active, elapsed) {
      if (!active) { if (wasActive) showAll(); wasActive = false; return; }
      const at = camera.position;
      if (wasActive && elapsed - last < INTERVAL && at.distanceToSquared(lastAt) < MOVED * MOVED) return;
      wasActive = true; last = elapsed; lastAt.copy(at);
      rescan();
      for (const p of pieces) {
        if (p.released) continue;
        if (p.object.visible !== p.shown) { p.released = true; continue; }
        const d = Math.max(0, at.distanceTo(p.centre) - p.extent);
        // A little slack the way out, so pieces at the edge do not flicker as the player sways.
        const show = d < (p.shown ? p.reach * 1.08 : p.reach);
        if (show !== p.shown) { p.object.visible = show; p.shown = show; }
        if (p.castShadow) {
          const shadow = show && d < p.shadowReach;
          if (shadow !== p.shadow) { p.object.castShadow = shadow; p.shadow = shadow; }
        }
      }
    },
    stats() {
      let hidden = 0, noShadow = 0;
      for (const p of pieces) { if (!p.shown) hidden++; if (p.castShadow && !p.shadow) noShadow++; }
      return { managed: pieces.length, hidden, noShadow };
    },
  };
}
