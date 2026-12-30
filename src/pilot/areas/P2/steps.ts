import { DoubleSide, Mesh, MeshStandardMaterial, Vector3 } from "three";
import { riserTexture } from "../../../main-pool-lawn";
import { surfaceTexture } from "../../../materials";
import { accessSection, LOWER_POOL_Y } from "../../../pool-levels";
import { siteY } from "../../../terrain";
import type { BaseFamily } from "../../coverage/baseLoader";
import { skyFill } from "../../coverage/picasso";
import { MeshBuilder, type V3 } from "../../util/mesh";
import { toLocal, type P2 } from "../../util/geom";
import { guillermoPaving } from "../../../../data/jorge_lane.json";
import { axis } from "../J2/views";
import { rod } from "../W1/forms";
import { flight } from "./flight";

// IMG_2777. Follow Base's stair sections, including the fan at the bend.
// #791 already includes accessWallRings for both cheeks. The handrail is
// fixed to the high wall, clear of the protected centre of the flight.
export const steps: BaseFamily["build"] = (stage, _solids, shared) => {
  const treads = new MeshBuilder(), risers = new MeshBuilder(), walls = new MeshBuilder(), rail = new MeshBuilder();
  if (!("tallWall" in flight)) throw Error("Missing Enrique stair wall");
  const count = flight.count;
  // Keep a level tread across the width. The survey drops sharply
  // behind the high wall and is not the surface under the player's feet.
  const heights = Array.from({ length: count + 1 }, (_, i) =>
    siteY(...accessSection(flight, Math.min(1,(i+0.5)/count)).c) + 0.06 + LOWER_POOL_Y*i/count);
  const at = (p: P2, i: number): V3 => [p[0], heights[i], p[1]];
  const hand = (p: P2, i: number) => {
    const v = new Vector3(...at(p,i));
    v.y += 0.9;
    return v;
  };
  for (let i = 0; i < count; i++) {
    const a = accessSection(flight,i/count), b = accessSection(flight,(i+1)/count);
    treads.quadUV(at(a.l,i), at(a.r,i), at(b.r,i), at(b.l,i), a.l, a.r, b.r, b.l);
    risers.quadUV(at(b.l,i), at(b.r,i), at(b.r,i+1), at(b.l,i+1), [0,1],[1,1],[1,0],[0,0]);
    for (const side of ["l","r"] as const) {
      const p = a[side], q = b[side], dx = q[0]-p[0], dz = q[1]-p[1], length = Math.hypot(dx,dz);
      const high = side === (flight.tallWall.side === "west" ? "r" : "l");
      // The west toe passes underneath the upper Guillermo lane. End
      // the high return at its paving and follow the rail underneath.
      const belowLane = toLocal(axis,...q)[1] >= -guillermoPaving.to;
      const top = high && !belowLane ? flight.tallWall.top + heights[0]
        : heights[i] + (high ? 1.04 : 0.5);
      const x = (p[0]+q[0])/2 + (p[0]-a.c[0])*0.08;
      const z = (p[1]+q[1])/2 + (p[1]-a.c[1])*0.08;
      walls.obox(x,z,dx/length,dz/length,length+0.02,0.16,LOWER_POOL_Y-0.4,top);
    }
    rod(rail, hand(a.r,i), hand(b.r,i+1), 0.024, 0.024, 8);
  }
  const tile = riserTexture();
  tile.repeat.x = Math.round(flight.width/0.15);
  const paving = surfaceTexture("paving");
  shared.add(paving);
  for (const [name, geometry, color, map] of [
    ["treads", treads, 0xffffff, paving], ["risers", risers, 0xffffff, tile],
    ["cheeks", walls, 0xfffaf1, null], ["rail", rail, 0x242a26, null],
  ] as const) {
    const material = new MeshStandardMaterial({ color, map, side: DoubleSide, roughness: 0.8 });
    material.onBeforeCompile = skyFill;
    const mesh = new Mesh(geometry.build(), material);
    mesh.name = "enrique-" + name;
    mesh.castShadow = mesh.receiveShadow = true;
    stage.add(mesh);
  }
};
