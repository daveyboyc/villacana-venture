import { BufferGeometry, Color, DoubleSide, Float32BufferAttribute, Group, Mesh, Vector3 } from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { Planting } from "../../kit/planting";
import { toLocal, toWorld } from "../../util/geom";
import type { MeshBuilder } from "../../util/mesh";
import { wallPanel } from "../../util/solid";
import { rod } from "../W1/forms";
import { pilotMaterial } from "../../render/materials/common";
import { archBand, bar, lathe } from "./forms";
import { bays, floor, skin } from "./plan";
import { plantReturns } from "./beds";
import { finishFittings } from "./fittings";
import { finishReturns } from "./returns";

// One inferred group. The photos locate the bays and lanterns, but the hedge
// hides the floor along the house. Keep the pots within the existing 0.48 m
// house exclusion, clear of the projecting east bay, shutters and both sills.
export function dressPatio(group: Group, white: MeshBuilder, wood: MeshBuilder, pieces: MeshBuilder, clay: number, iron: number) {
  finishReturns(white);
  const leaves = new Planting(3167);
  const [west, east] = bays;
  const petals: number[] = [], colours: number[] = [];

  // Sparse clusters of cupped flowers. The reds are taken from the hedge
  // in IMG_2207. Species and planting against the house are inferred.
  function flower(tip: Vector3, phase: number) {
    for (let j = 0; j < 5; j++) {
      const a = phase + j * Math.PI * .4;
      const point = (angle: number, r: number, h: number) =>
        tip.clone().add(new Vector3(Math.cos(angle) * r, h, Math.sin(angle) * r));
      const l = point(a - .77, .027, .016), r = point(a + .77, .027, .016);
      const end = point(a, .042, .023 + .012 * Math.cos(a));
      const c = new Color(j % 2 ? 0xdc263d : 0xf1484b);
      for (const p of [tip, r, end, end, l, tip]) {
        petals.push(p.x, p.y, p.z);
        colours.push(c.r, c.g, c.b);
      }
    }
  }

  function pot(bay: typeof west, along: number, offset: number, radius: number, height: number, flowering: boolean) {
    const centre = toWorld(bay.frame, along, -offset);
    const h = height, r = radius;
    pieces.seed = clay;
    lathe(pieces, centre, floor, [
      [r * .59, 0], [r * .61, .018], [r * .6, .032],
      [r * .89, h - .056], [r, h - .05], [r, h - .008],
      [r * .96, h], [r * .79, h], [r * .76, h - .035],
    ], 20);
    pieces.seed = iron;
    lathe(pieces, centre, floor + h - .03, [[r * .78, 0], [0, 0]], 20);

    const root = new Vector3(centre[0], floor + h - .03, centre[1]);
    // The kit spreads individual blades beyond its mound. Start the
    // lowest leaves above the rolled lip, with stems rooted in the soil.
    const crown = root.clone().add(new Vector3(0, .11, 0));
    leaves.cover(crown, new Vector3(r * .86, r * .7, r * .86));
    for (let j = 0; j < 5; j++) {
      const angle = j * 2.4 + along;
      const tip = crown.clone().add(new Vector3(
        Math.sin(angle) * r * .69, h * (.22 + .34 * Math.cos(angle) ** 2), Math.cos(angle) * r * .69,
      ));
      pieces.seed = 7; // dark green in the NP1 pieces palette
      rod(pieces, root, tip, .006, .003, 4);
      if (j % 2 === 0) leaves.cover(crown.clone().lerp(tip, .5), new Vector3(r * .66, r * .64, r * .66));
      leaves.cover(tip, new Vector3(r * .61, r * .58, r * .61));
      if (flowering && j !== 2) {
        const bud = tip.clone().add(new Vector3(.023 * Math.sin(angle), r * .96, .025 * Math.cos(angle)));
        rod(pieces, tip, bud, .003, .002, 4);
        flower(bud, angle);
      }
    }
  }
  pot(west, .43, .31, .15, .335, true);
  pot(west, .805, .28, .118, .20, false);
  pot(east, .43, .31, .15, .27, true);

  plantReturns(leaves, pieces, clay, iron, petals, colours, flower);
  finishFittings(white, wood, pieces, iron);

  const blooms = new BufferGeometry();
  blooms.setAttribute("position", new Float32BufferAttribute(petals, 3));
  blooms.setAttribute("color", new Float32BufferAttribute(colours, 3));
  blooms.computeVertexNormals();
  const foliage = mergeGeometries([leaves.takeGeometry(), blooms]);
  // Receive the same indirect sky light as the courtyard, including in
  // deep shade beside the doors. Leaves and petals share one draw.
  const count = foliage.attributes.position.count;
  foliage.setAttribute("aSeed", new Float32BufferAttribute(new Float32Array(count), 1));
  foliage.setAttribute("uv", new Float32BufferAttribute(new Float32Array(count * 2), 2));
  const mesh = new Mesh(foliage, pilotMaterial({
    key: "NP1-pot-leaves",
    params: { vertexColors: true, side: DoubleSide },
    translucency: true,
    surface: `PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
      PS s = newPS();
      s.albedo = vec3(.96 + .22 * vnoise(wp * 55.));
      s.rough = .74;
      s.trans = .45;
      return s;
    }`,
  }));
  mesh.name = "NP1-pot-leaves";
  mesh.userData = { walkSolid: false, confidence: "inferred" };
  mesh.castShadow = mesh.receiveShadow = true;
  group.add(mesh);

  for (const { frame, door, windows } of bays) {
    if (!door) continue;
    const [at] = toLocal(frame, ...door.at);
    // IMG_3167/3169. Fine white brows over the pair, leaving the column
    // between them clear. The single upper light already has its own hood.
    if (windows.length === 2) for (const w of windows)
      wallPanel(white, frame, -skin - .035, -skin + .005,
        archBand(w.at, floor + 5.24, w.width, .17, .042));

    // Small moulded feet to the existing white pierced lanterns. Follow the
    // proud east wall, not the back plane of the recessed glazing.
    const face = -skin - (door.leaves === "glazed" ? .12 : 0);
    for (const offset of door.lanterns) {
      const s = at - offset, y = floor + 1.62;
      bar(white, frame, s - .073, s + .073, face - .011, face + .003, y - .15, y + .226);
      for (const h of [y - .16, y + .219])
        bar(white, frame, s - .081, s + .081, face - .023, face, h, h + .019);
    }
    if (door.leaves !== "louvred") continue;
    // Inferred ironwork fixed into the outer stiles and centre rails.
    pieces.seed = iron;
    const plane = .16 - skin;
    for (const side of [-1, 1]) {
      const edge = at + side * (door.width / 2 - .03);
      for (const y of [.21, .96, 1.65])
        bar(pieces, frame, edge - .014, edge + .014, plane - .017, plane + .004, floor + y, floor + y + .085);
      const s = at + side * .032, y = floor + .96;
      bar(pieces, frame, s - .019, s + .019, plane - .009, plane + .004, y - .092, y + .092);
      const p = (a: number, c: number) => {
        const [x, z] = toWorld(frame, s, plane - c);
        return new Vector3(x, y + a, z);
      };
      for (const a of [-.063, .063]) rod(pieces, p(a, .008), p(a, .057), .011);
      rod(pieces, p(-.072, .057), p(.072, .057), .012);
    }
  }
}
