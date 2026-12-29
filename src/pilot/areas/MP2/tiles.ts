import { axis, local, paving, sections, doorway } from "./plan";
import gate from "../../../../data/middle_pool_south_gate.json";
import { gl } from "../../render/materials/paving";

// Apply the map sections to the existing ground. No extra ribbon, step,
// lane uniform or duplicate floor. Interpolate the three internal joints.
const [entry, afterReturn] = sections;
const [gateA, gateC] = local(gate.center[0], gate.center[1]);
export const frontageTiles = `
  vec2 offsetMP=wp.xz-vec2(${gl(axis.ox)},${gl(axis.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${gl(axis.ax)},${gl(axis.az)})),
               dot(offsetMP,vec2(${gl(axis.cx)},${gl(axis.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${gl(gateA + gate.paving.along[0])} && mp.x<${gl(sections[0].a)} &&
       mp.y>=${gl(gateC + gate.paving.across[0])} && mp.y<=${gl(gateC + gate.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${sections
      .map(
        ({ a, b, l, r, t, s }) => `
    if(mp.x>=${gl(a)} && mp.x<${gl(b)}) bounds=mix(vec2(${gl(l)},${gl(t)}),vec2(${gl(r)},${gl(s)}),(mp.x-${gl(a)})/${gl(b - a)});`,
      )
      .join("")}
    bool apron=mp.x>=${gl(doorway.along[0])} && mp.x<${gl(doorway.along[1])} && mp.y<${gl(doorway.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${gl(paving.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${gl(afterReturn.a)} && mp.x<${gl(afterReturn.b)})
        right=mix(${gl(entry.s)},right,smoothstep(${gl(afterReturn.a)},${gl(afterReturn.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${gl(paving.columns)}*pitch/(right-bounds.x),mp.x-${gl(sections[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`;
