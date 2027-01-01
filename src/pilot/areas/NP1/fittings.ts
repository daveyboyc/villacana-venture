import { Vector3 } from "three";
import { toLocal, toWorld } from "../../util/geom";
import type { MeshBuilder } from "../../util/mesh";
import { rod } from "../W1/forms";
import { bar, lathe } from "./forms";
import { bays, floor, furniture, skin } from "./plan";

/** Finish existing NP1 fittings. Small profiles and fixings are inferred,
 * with no extra lamp, new opening or claims about the house number. */
export function finishFittings(white: MeshBuilder, wood: MeshBuilder, pieces: MeshBuilder, iron: number) {
  for (const { frame, door } of bays) {
    if (!door) continue;
    const [at] = toLocal(frame, ...door.at);
    const glazed = door.leaves === "glazed";
    // IMG_3169. Thin rolled rims above and below the slots on each
    // pierced white lantern, set into the existing 72 mm radius body.
    for (const offset of door.lanterns) {
      const centre = toWorld(frame, at - offset, -skin - (glazed ? .12 : 0) - .115);
      for (const h of [-.144, .116])
        lathe(white, centre, floor + 1.62 + h, [[.069, 0], [.079, .003], [.08, .011], [.07, .014]], 16);
    }
    if (!glazed) continue;
    // IMG_3170. Return a narrow timber bead around each existing pane,
    // inset within the rails. Iron handles bridge the dark pull plates.
    const foot = floor + (door.step ?? 0), plane = .2 - skin;
    const top = foot + door.height - door.rise - .14;
    pieces.seed = iron;
    for (const sign of [-1, 1]) {
      const centre = at + sign * .089, outer = at + sign * (door.width / 2 - .165);
      const l = Math.min(centre, outer), r = Math.max(centre, outer);
      for (const [lo, hi] of [[foot + .30, foot + .95], [foot + 1.01, top]]) {
        for (const s of [l, r])
          bar(wood, frame, s - .012, s + .012, plane + .005, plane + .045, lo, hi);
        for (const h of [lo, hi])
          bar(wood, frame, l + .012, r - .012, plane + .005, plane + .045, h - .012, h + .012);
      }
      const point = (h: number, depth: number) => {
        const [x, z] = toWorld(frame, at + sign * .05, plane - depth);
        return new Vector3(x, foot + h, z);
      };
      for (const h of [.995, 1.085]) rod(pieces, point(h, .027), point(h, .07), .008);
      rod(pieces, point(.986, .07), point(1.094, .07), .01);
    }
  }

  // IMG_2207 and 3167. A cloth tie drawn into the existing folded
  // parasol at the narrowing of the sleeve. Keep both ends attached.
  const parasol = furniture.find(item => item.kind === "wrapped-parasol");
  if (parasol) {
    pieces.seed = 2; // cream
    lathe(pieces, parasol.at, floor + 2.025,
      [[.098, 0], [.132, .004], [.134, .012], [.13, .041], [.096, .045]], 18);
    const [x, z] = parasol.at;
    for (const sign of [-1, 1])
      rod(pieces, new Vector3(x - .125, floor + 2.05, z),
        new Vector3(x - .17, floor + 1.92 + sign * .024, z + sign * .04), .013, .009);
  }
}
