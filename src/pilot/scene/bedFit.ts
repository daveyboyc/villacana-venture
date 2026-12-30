import { Matrix4, SphereGeometry, Vector3 } from "three";
import { RISE } from "./site";
import type { BedSpot } from "./architecture";

// The kerb-to-frontage strip is narrower than the old 90 cm mound on
// Elena south and inside the garden gates. Keep the plants' height
// and spread along the row, fitting their depth around the same roots.
const moundRadius = .45;
export function narrowBed(b: BedSpot) {
  // Cervantes has wider beds but also larger shrubs and two projecting
  // gate piers on the south bank. These are route distances from Elena,
  // opposite to W1's west-to-east stationing.
  const cervantes = b.lane === "cervantes" && b.s > 34.5 && b.s < 46;
  if (!cervantes && b.width >= 2 * moundRadius) return;
  const frame = new Matrix4().makeBasis(
    new Vector3(b.nz, 0, -b.nx), new Vector3(0, 1, 0), new Vector3(b.nx, 0, b.nz)
  ).setPosition(b.x, 0, b.z);
  const local = frame.clone().invert();
  if (cervantes) {
    // Kerb backs at |o|=.87, posts at 1.697 and north wall at 1.89.
    // Keep the original along-row spread and move the whole south
    // cluster toward the centre of its narrower strip by 12 cm.
    const posts = b.nx > 0 && b.s > 39;
    if (posts) frame.setPosition(b.x - .12 * b.nx, 0, b.z - .12 * b.nz);
    // First surviving Miguel clump. Compress its soil, foliage and
    // blade bases together behind the new transverse rim (IMG_3094).
    const end = posts && Math.abs(b.s-40.152)<.02;
    if (end) frame.elements[13] = RISE;
    const fit = (radius: number) => frame.clone()
      .scale(new Vector3(end ? .35/radius : 1, 1, (posts ? .38 : .455) / radius)).multiply(local);
    return { cover: fit(.8), fan: fit(1.1) };
  }
  // At the east return the downpipe shoe projects .16 m into the bed.
  // Reserve that depth on the wall side, keeping the kerb side fixed.
  const shoe = b.lane === "elena-south" && b.nx > 0 && Math.abs(b.s - 27.37) < .05 ? .16 : 0;
  // The traced east hedge ends at station 9.85 with a 6 cm end wall.
  // Ease the first cluster away from that wall along the lane, keeping
  // its soil, leaves and roots together inside the first kerb section.
  const first = b.lane === "elena-south" && b.nx > 0 && Math.abs(b.s - 10.05) < .05;
  const shift = first ? .14 : 0;
  frame.setPosition(b.x - b.nx * shoe / 2 - b.nz * shift, 0, b.z - b.nz * shoe / 2 + b.nx * shift);
  const fit = (radius: number) => frame.clone()
    .scale(new Vector3(first ? .62 : 1, 1, (b.width - shoe) / (2 * radius))).multiply(local);
  // Agave blades are up to a metre long. Keep the fan along the wall.
  return { cover: fit(moundRadius), fan: fit(1.02) };
}

export function bedMound(b: BedSpot, base: number, height: number, narrow: ReturnType<typeof narrowBed>) {
  // Sink the open bottom of a narrow mound into the bed instead of
  // suspending it above grade. Keep the crown high enough for the stems.
  const foot = narrow ? -.005 : .08;
  const mound = new SphereGeometry(1, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2);
  mound.scale(Math.min(.6, b.width * .6), height, moundRadius);
  mound.rotateY(Math.atan2(b.nx, b.nz));
  mound.translate(b.x, base + foot, b.z);
  return narrow ? mound.applyMatrix4(narrow.cover) : mound;
}
