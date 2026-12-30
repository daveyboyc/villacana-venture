import { bindCoastMaterials } from "../areas/P2/materials";
import { Group, InstancedMesh, Mesh, Scene, Texture, type Material, type Object3D } from "three";
import { pointInPoly, type P2 } from "../util/geom";

/** Register builders by Base inventory module, not copies of the audit meshes.
 * A region owns its selection. Build off-scene so a rejected import or a partial
 * build cannot leave visible fragments or collision in the cached world. */
export interface BaseFamily {
  id: string;
  /** Hide an existing approximation only while its complete replacement is mounted. */
  fallback?: Object3D;
  /** Base metres to region metres. Omit for an adapter using a local ground function. */
  offsetY?: number;
  /** Blend fallback terrain into a local floor while this family is mounted. */
  floor?: (x: number, z: number, baseY: number) => number;
  /** Supply the second render target for ordinary Three.js materials. */
  standardMaterials?: boolean;
  build: (stage: Scene, solids: P2[][], shared: Set<object>) => void | Promise<void>;
  /** Region materials are borrowed, as are any other explicitly shared resources. */
  shared?: readonly object[];
}

function release(root: Group | Scene, keep: Set<object>) {
  const resources = new Set<{ dispose(): void }>();
  function collect(material: Material) {
    if (keep.has(material) || resources.has(material)) return;
    resources.add(material);
    for (const value of Object.values(material)) {
      if (value instanceof Texture && !keep.has(value)) resources.add(value);
    }
  }
  root.removeFromParent();
  root.traverse(o => {
    if (!(o instanceof Mesh)) return;
    if (o instanceof InstancedMesh) resources.add(o);
    if (!keep.has(o.geometry)) resources.add(o.geometry);
    if (Array.isArray(o.material)) o.material.forEach(collect);
    else collect(o.material);
  });
  for (const resource of resources) resource.dispose();
  root.clear();
}

export function baseLayer(parent: Object3D, families: BaseFamily[], search = globalThis.location?.search) {
  const params = new URLSearchParams(search);
  const disabled = new Set(params.getAll("disableFamily"));
  const floors = families.filter(f => f.floor);
  const active = new Map<string, { root: Group; fallbackVisible?: boolean; solids: P2[][]; shared: Set<object> }>();
  return {
    // The player serialises load and leave behind the region transition veil.
    async mount() {
      if (params.get("inheritance") === "off") return;
      for (const family of families) {
        if (disabled.has(family.id) || active.has(family.id)) continue;
        const stage = new Scene();
        const root = new Group();
        const shared = new Set(family.shared);
        const solids: P2[][] = [];
        try {
          await family.build(stage, solids, shared);
          if (!stage.children.length) throw Error("Empty Base family");
          root.userData.baseFamily = family.id;
          root.position.y = family.offsetY ?? 0;
          root.add(...stage.children);
          if (family.standardMaterials) bindCoastMaterials(root);
          parent.add(root);
          active.set(family.id, { root, solids, shared, fallbackVisible: family.fallback?.visible });
          if (family.fallback) family.fallback.visible = false;
        } catch (error) {
          release(root, shared);
          release(stage, shared);
          console.warn("Afterlight kept authored scene without " + family.id, error);
        }
      }
    },
    has(id: string) { return active.has(id); },
    floor(x: number, z: number, y: number) {
      for (const f of floors) if (active.has(f.id)) y = f.floor!(x, z, y);
      return y;
    },
    blocked(x: number, z: number) {
      for (const { solids } of active.values()) {
        if (solids.some(ring => pointInPoly(x, z, ring))) return true;
      }
      return false;
    },
    leave() {
      for (const family of families) {
        const entry = active.get(family.id);
        if (!entry) continue;
        if (family.fallback) family.fallback.visible = entry.fallbackVisible!;
        release(entry.root, entry.shared);
      }
      active.clear();
    },
  };
}
