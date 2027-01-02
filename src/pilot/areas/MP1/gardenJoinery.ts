import { Matrix4, type Group } from "three";
import west from "../../../../data/middle_pool_west_fronts.json";
import { REGISTRY } from "../../data/registry";
import { FrontKit, archHood, band, hood, lantern, railing } from "../../kit/frontKit";
import type { P2 } from "../../util/geom";
import { bindCoastMaterials } from "../P2/materials";

// The three edges behind the trees already have joinery on their
// centrelines. Face out from each actual wall, including the slight turns.
function centre(a: P2, b: P2) {
  return new Matrix4().makeRotationY(-Math.atan2(b[1] - a[1], b[0] - a[0]))
    .setPosition((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2);
}

export function gardenJoinery(group: Group) {
  const kit = new FrontKit();
  const north = REGISTRY.find(b => b.id === "6265601UF1366N_part1")!.ring;
  // IMG_2332, 2505, 2713. Inferred mouldings around the existing
  // openings, leaving both awnings, their arms and the grilles exposed.
  kit.on(centre(north[69], north[68]));
  band(kit, [-1.07, 1.07], [3.19, 3.32], 0, 0.16);
  lantern(kit, 1.25, 1.72, -0.005, "black");

  kit.on(centre(north[68], north[67]));
  for (const sign of [-1, 1]) {
    const x = sign * 0.89;
    kit.box("white", [x - 0.09, x + 0.09], [0.01, 2.42], [-0.012, 0.156]);
    kit.box("white", [x - 0.11, x + 0.11], [0.012, 0.21], [-0.01, 0.19]);
  }
  hood(kit, [-1.11, 1.11], 2.48, 0.23, 0, 0.19);
  // The shelf below the closed shutters carries a low returned guard.
  kit.box("white", [-0.72, 0.72], [3.34, 3.44], [-0.01, 0.34]);
  railing(kit, "iron", [[-0.67, 0], [-0.67, 0.3], [0.67, 0.3], [0.67, 0]], [3.44, 4.13]);
  archHood(kit, [-0.75, 0.75], 5, 5.18, -0.008);

  kit.on(centre(north[67], north[66]));
  archHood(kit, [-0.77, 0.77], 2.11, 2.31, -0.01);
  for (const x of [-0.71, 0.71]) {
    kit.box("white", [x - 0.055, x + 0.055], [0.74, 2.12], [-0.01, 0.105]);
  }
  hood(kit, [-0.85, 0.85], 5.01, 0.18, 0);
  lantern(kit, 1.18, 1.62, -0.005, "black");

  // One unlit wall fitting below the centre brace of the west balcony,
  // inferred from the neighbouring shutter bays in IMG_2679 and 2680.
  const ring = REGISTRY.find(b => b.id === west.building)!.ring;
  const [a, b] = west.fronts.find(f => f.id === "balcony-house")!.corners;
  kit.on(centre(ring[a], ring[b]));
  lantern(kit, 0, 1.81, -0.005, "black");

  const trim = kit.meshes("MP1-garden-joinery");
  bindCoastMaterials(trim);
  group.add(trim);
}
