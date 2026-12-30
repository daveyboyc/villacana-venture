import { DoubleSide, Mesh, MeshStandardMaterial, Vector3 } from "three";
import { riserTexture } from "../../../main-pool-lawn";
import { surfaceTexture } from "../../../materials";
import { LOWER_POOL_Y } from "../../../pool-levels";
import type { BaseFamily } from "../../coverage/baseLoader";
import { skyFill } from "../../coverage/picasso";
import { MeshBuilder, type V3 } from "../../util/mesh";
import { toLocal, type P2 } from "../../util/geom";
import { guillermoPaving } from "../../../../data/jorge_lane.json";
import { axis } from "../J2/views";
import { rod } from "../W1/forms";
import { approach, approachY, flight, sections } from "./flight";

// IMG_2777. Follow Base's stair sections, including the fan at the bend.
// #791 already includes accessWallRings for both cheeks. The handrail is
// fixed to the high wall, clear of the protected centre of the flight.
export const steps: BaseFamily["build"] = (stage, _solids, shared) => {
  const treads = new MeshBuilder(), risers = new MeshBuilder(), walls = new MeshBuilder(), rail = new MeshBuilder();
  if (!("tallWall" in flight)) throw Error("Missing Enrique stair wall");
  const count = flight.count;
  // Keep a level tread across the width. The survey drops sharply
  // behind the high wall and is not the surface under the player's feet.
  const heights = sections.map(s => s.y);
  const at = (p: P2, i: number): V3 => [p[0], heights[i], p[1]];
  const hand = (p: P2, i: number) => {
    const [x,z] = sections[i].c;
    const v = new Vector3(...at([p[0]+(x-p[0])*0.16, p[1]+(z-p[1])*0.16],i));
    v.y += 0.9;
    return v;
  };
  treads.horizontal(approach, 0);
  for (let j = 0; j < treads.pos.length; j += 3)
    treads.pos[j+1] = approachY(treads.pos[j], treads.pos[j+2]);
  const { l, r } = sections[0];
  const lip = ([x,z]: P2): V3 => [x,approachY(x,z),z];
  risers.quadUV(lip(l),lip(r),at(r,0),at(l,0),[0,0],[1,0],[1,1],[0,1]);
  for (let i = 0; i < count; i++) {
    const a = sections[i], b = sections[i+1];
    treads.quadUV(at(a.l,i), at(a.r,i), at(b.r,i), at(b.l,i), a.l, a.r, b.r, b.l);
    risers.quadUV(at(b.l,i), at(b.r,i), at(b.r,i+1), at(b.l,i+1), [0,1],[1,1],[1,0],[0,0]);
    for (const side of ["l","r"] as const) {
      const p = a[side], q = b[side], dx = q[0]-p[0], dz = q[1]-p[1], length = Math.hypot(dx,dz);
      const high = side === (flight.tallWall.side === "west" ? "r" : "l");
      // The high wall meets the lane planter, which continues above
      // the rail for the last few steps.
      const belowLane = toLocal(axis,...q)[1] >= -guillermoPaving.to;
      const top = high ? (belowLane ? 0.8 : flight.tallWall.top + heights[0]) : heights[i] + 0.5;
      const x = (p[0]+q[0])/2 + (p[0]-a.c[0])*0.08;
      const z = (p[1]+q[1])/2 + (p[1]-a.c[1])*0.08;
      walls.obox(x,z,dx/length,dz/length,length+0.02,0.16,LOWER_POOL_Y-0.4,top);
    }
    rod(rail, hand(a.r,i), hand(b.r,i+1), 0.024, 0.024, 8);
    if (i % 4 === 0) {
      const grip = hand(a.r,i);
      rod(rail, grip, new Vector3(a.r[0],grip.y,a.r[1]), 0.016, 0.016, 6);
    }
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
