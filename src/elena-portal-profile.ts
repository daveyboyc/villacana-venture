import fittings from "../data/elena_portal_fittings.json";
import { toWorld, type Frame } from "./pilot/util/geom";
import type { MeshBuilder, V3 } from "./pilot/util/mesh";

// IMG_2974. Estimated planted centreline and clipped profile in lane metres.
// Keep the shoot random calls in order for Afterlight's subsequent climbers.
export const portalHedge = Array.from({ length: 13 }, (_, i) => {
  const s = 18.65 + .10 * i;
  return { s, c: Math.max(1.04, 1.32 - .341 * (s - 18.55)) };
});

export function portalShoot(s: number, c: number, j: number, random: () => number): [number, number, number] {
  const angle = j * 2.4 + random() * .3;
  return [s + .105 * Math.cos(angle), c + .15 * Math.sin(angle), .43 + random() * .21];
}

// IMG_2806/2974. Same frosted lantern, iron scroll and support in both
// scenes. Only the concealed strap reach depends on the pier model.
// All dimensions and the inferred return on the masonry are provisional.
type IronBox = (a: number, b: number, c: number, d: number, y: number, top: number) => void;
export function portalLantern(f: Frame, metal: MeshBuilder, glass: MeshBuilder, iron: IronBox, strapEnd: number) {
  const { station, offset } = fittings.lantern;
  // The fixture sits beyond the end of the pier. Wrap the anchoring
  // strap round to the masonry and carry the lamp on a scrolled arm.
  iron(station-.044,station+.044,1.333,1.373,1.816,2.112);
  for (const h of [1.86,2.046]) iron(station-.018,strapEnd,1.35,1.389,h,h+.032);
  iron(station-.016,station+.016,offset-.016,1.35,1.971,2.001);
  iron(station-.021,station+.021,offset-.021,offset+.021,1.95,2.04);
  // A curled strip of flat iron in the plane of the bracket.
  const scroll = (i:number,j:number):V3 => {
    const t=i/28, a=t*Math.PI*1.7;
    const r=.128-.105*t+(j<2?.009:-.009);
    const [x,z]=toWorld(f,station+(j===0||j===3?.011:-.011),1.208+r*Math.cos(a));
    return [x,1.93-r*Math.sin(a),z];
  };
  for (let i=0;i<28;i++) for (let j=0;j<4;j++) {
    const k=(j+1)%4;
    metal.quad(scroll(i,j),scroll(i,k),scroll(i+1,k),scroll(i+1,j));
  }
  metal.quad(scroll(28,0),scroll(28,1),scroll(28,2),scroll(28,3));
  const lamp = (half:number,y:number,top:number) =>
    iron(station-half,station+half,offset-half,offset+half,y,top);
  lamp(.047,2.021,2.04);
  lamp(.081,2.04,2.066);
  lamp(.129,2.292,2.316);
  lamp(.032,2.36,2.381);
  lamp(.015,2.381,2.431);
  const shade = (m: MeshBuilder, y: number, r: number, h: number, R: number, trim: number) => {
    const corner = (i: number, radius: number, height: number, inset=0): V3 => {
      const u = i%4 < 2 ? 1 : -1, v = (i+1)%4 < 2 ? 1 : -1;
      const [x,z] = toWorld(f,station+u*radius-v*inset,offset+v*radius+u*inset);
      return [x,height,z];
    };
    for (let j=0;j<4;j++) {
      m.quad(corner(j,r,y),corner(j+1,r,y),corner(j+1,R,h),corner(j,R,h));
      if (trim) {
        for (const k of [j,j+1]) {
          const inset = k === j ? trim : -trim;
          const a=corner(k,r+.002,y), b=corner(k,r+.002,y,inset);
          const c=corner(k,R+.002,h,inset), d=corner(k,R+.002,h);
          if (inset>0) metal.quad(a,b,c,d);
          else metal.quad(b,a,d,c);
        }
      }
    }
  };
  shade(glass,2.065,.072,2.294,.112,.012);
  shade(metal,2.315,.121,2.369,.03,0);
  shade(metal,2.384,.014,2.404,.027,0);
  shade(metal,2.404,.027,2.428,.012,0);
}
