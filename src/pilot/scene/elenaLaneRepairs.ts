import north from "../../../data/elena_north.json";
import { frameFrom, toWorld, type P2 } from "../util/geom";
import type { MeshBuilder } from "../util/mesh";
import type { Builders } from "./architecture";

/**
 * Provisional returns between existing wall ends, measured in the pilot
 * from the pool end of Elena. Stations increase toward Cervantes, positive
 * offsets are west. Only the wall junctions are inferred. No public opening
 * is closed. Refit these positions if the traced garden wall replaces the
 * current lane generator (its east face is about 1.35 m nearer the path).
 */
export function addElenaLaneRepairs(B: Pick<Builders,"stucco"|"painted"|"timberDark"|"ironG"|"terra">): void {
  const { from, to } = north.lane;
  const f = frameFrom(from as P2, [to[0] - from[0], to[1] - from[1]]);
  const box = (m: MeshBuilder, a: number, b: number, c: number, d: number, low: number, high: number) => {
    const [x,z] = toWorld(f, (a+b)/2, (c+d)/2);
    m.obox(x,z,f.ax,f.az,b-a,d-c,low,high);
  };

  // IMG_2200/2201, 2363 and 2974. The east gateway wing ends at offset
  // -1.00, the garden wall starts at -2.00. Retain the photographed dark
  // shutter and grille facing down the lane. Window size comes from the
  // trace, fitted to the shorter space between the built wall ends.
  box(B.stucco,19.46,19.68,-2.15,-.935,-.02,1.89);
  box(B.painted,19.43,19.71,-2.19,-.915,1.89,1.96);
  const { sill, height, width } = north.gardenWindow;
  const left = -1.50-width/2, right = -1.50+width/2;
  const head = sill+height;
  box(B.timberDark,19.675,19.715,left,right,sill,head);
  for (let i=0; i<24; i++) {
    const y = sill + i*height/24;
    box(B.timberDark,19.713,19.73,left+.025,right-.025,y,y+height/24-.007);
  }
  box(B.painted,19.66,19.84,left-.045,right+.045,sill-.075,sill-.021);
  box(B.terra,19.66,19.855,left-.053,right+.053,sill-.021,sill+.005);
  for (let k=0;k<=6;k++) {
    const c = left + .02 + k*(width-.04)/6;
    box(B.ironG,19.782,19.802,c-.009,c+.009,sill,head);
  }
  for (const y of [sill+.05,head-.055]) {
    box(B.ironG,19.798,19.822,left,right,y,y+.023);
    for (const c of [left+.02,right-.02]) box(B.ironG,19.672,19.8,c-.012,c+.012,y,y+.023);
  }

  // IMG_2363. Stitch the 0.10 m sliver at the west gateway jamb into
  // the house. Stay on the private side of the existing wing.
  box(B.stucco,10.655,10.855,2.38,2.58,-.02,2.01);
  box(B.painted,10.625,10.885,2.37,2.58,2.01,2.075);

  // IMG_2455 and 2800. Narrow return from the generated low wall into
  // the taller plaque wall. Their ends are 40 mm apart longitudinally.
  box(B.stucco,32.965,33.115,2.045,2.335,-.02,1.84);
  box(B.painted,32.96,33.13,2.025,2.35,1.84,1.945);

  // IMG_2540. Return the white wall around the garden corner behind
  // the planting. Join the two perpendicular runs, including their coping.
  box(B.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845);
  box(B.painted,36.53,37.065,-2.71,-2.04,1.845,1.965);
  // The segmented Cervantes wall has a second 1 cm slit at its kink.
  box(B.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855);
  box(B.painted,36.84,37.18,-3.56,-3.445,1.855,1.975);
}
