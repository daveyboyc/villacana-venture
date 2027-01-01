import { Group, Mesh, Vector3 } from "three";
import plan from "../../../../data/streets/dali.json";
import { addStreetKit } from "../../kit/streets";
import type { Mats } from "../../scene/materials";
import { MeshBuilder, type V3 } from "../../util/mesh";
import { lerp } from "../../util/geom";
import { slab } from "../../util/solid";
import { lane, point } from "../W1/plan";
import { rod } from "../W1/forms";
import { paving } from "../W2/surfaces";
import { local, stripEdge } from "./plan";
import { climbers } from "./climbers";

type Ground = (x: number, z: number) => number;

// The access layer supplies the actual walking grade here. D2's road and
// W1's apron use different datums from the ground behind the parked cars.
// Keep the kit, footing samples and collision triangles in the same frame.
export function addDaliGarden(parent: Group, m: Mats, terrain: Ground) {
  const group = new Group();
  group.name = plan.scene;
  group.position.set(lane.ox, 0, lane.oz);
  group.rotation.y = Math.atan2(-lane.cz, lane.cx);
  const ground = (x: number, z: number) => terrain(...point(-z, x));
  addStreetKit(group, ground);
  group.name = "D2-garden";
  parent.add(group);

  const tile = new MeshBuilder(), lawn = new MeshBuilder(), lime = new MeshBuilder();
  const soil = new MeshBuilder(), iron = new MeshBuilder(), globe = new MeshBuilder();
  const clay = paving();
  const meshes = [
    ["tiles", tile, clay], ["grass", lawn, m.lawn], ["lime", lime, m.painted],
    ["earth", soil, m.soil], ["lamp", iron, m.ironGreen], ["glass", globe, m.lanternPane],
  ] as const;
  const west = -10.09, east = -11.52;
  // The surveyed bank in D2 ends at r=9.1. Continue its exact rim up to
  // the footway. Leave the existing Strelitzia, pads and lamp posts in situ.
  const r0 = local(...point(0, 1))[1], dr = local(...point(1, 0))[1];
  const verge = (x: number) => {
    const z = -(9.1 - x * r0) / dr;
    const [s] = local(...point(-z, x));
    return [x, stripEdge(s), z] as V3;
  };
  const y = (x: number, z: number) => x < 2
    ? lerp(0.57, ground(2, z), (x - 1.03) / 0.97)
    : ground(x, z);
  const v = (x: number, z: number, lift = 0): V3 => [x, y(x, z) + lift, z];
  // Four square tiles across with metric joints and a small margin. The
  // Eva grid turns to a different pitch at the steps, so use its lane end
  // throughout this strip, keeping the UV phase continuous across quads.
  function path(a: number, b: number, z0: number, z1: number) {
    const uv = (x: number, z: number): [number, number] => [8 + (z - east) * 1.25, x * 1.25 + 2];
    tile.quadUV(v(a,z0), v(b,z0), v(b,z1), v(a,z1),
      uv(a,z0), uv(b,z0), uv(b,z1), uv(a,z1));
  }
  function rim(a: number, b: number, z: number, width: number, h: number) {
    slab(lime, [v(a,z,h), v(b,z,h), v(b,z-width,h), v(a,z-width,h)], h + 0.09);
  }
  const end = 40.92;
  const cuts = [1.03, 2, 2.22];
  for (let i = 0; i < 194; i++) cuts.push(Math.min(end, 2.22 + (i + 1) * 0.2));
  for (let i = 1; i < cuts.length; i++) {
    const a = cuts[i - 1], b = cuts[i];
    for (let j = 0; j < 4; j++) path(a, b, lerp(west,east,j/4), lerp(west,east,(j+1)/4));
    if (a >= 2.22) {
      lawn.quad(verge(a), verge(b), v(b,west,0.045), v(a,west,0.045));
      rim(a,b,west+0.12,0.12,0.09);
      rim(a,b,west+0.107,0.094,0.103);
    }
    // Close the private side below the screen, including the backs of
    // closed doors when looking diagonally across from the two junctions.
    if (a >= 2) lawn.quad(v(a,east),v(b,east),v(b,-15.6),v(a,-15.6));
  }

  // IMG_2555, 3085. A thick cap returns over the wooden leaf. Small
  // kerbed pockets between doors leave a tile landing at each threshold.
  const doors = plan.pieces.filter(p => p.kind === "door");
  for (const {x} of doors) {
    const h = ground(x,-11.54);
    lime.box(x-.57,h+1.82,-11.72,x+.57,h+2.21,-11.53);
    lime.box(x-.68,h+2.2,-11.78,x+.68,h+2.27,-11.24);
    lime.box(x-.62,h+2.27,-11.75,x+.62,h+2.31,-11.28);
  }
  for (let i = 1; i < doors.length; i++) {
    const a = doors[i-1].x + 0.82, b = doors[i].x - 0.82;
    for (let x = a; x < b; x += 0.25) {
      const t = Math.min(x+0.25,b);
      rim(x,t,-11.17,0.065,0.098);
      soil.quad(v(x,-11.235,.065),v(t,-11.235,.065),v(t,east,.065),v(x,east,.065));
    }
    for (const x of [a,b-.065]) rim(x,x+.065,-11.23,.29,.098);
  }

  // IMG_3083. A single low, ribbed green light on a flared base beside
  // the kerb. Run the foot into the bank, below both visible ground skins.
  const x = 10.6, z = -9.79, h = ground(x,z);
  const p = (dy: number) => new Vector3(x,h+dy,z);
  rod(iron,p(-.4),p(.055),.119,.105,12);
  rod(iron,p(.055),p(.28),.084,.078,12);
  rod(globe,p(.275),p(.465),.077,.077,12);
  for (const t of [.06,.26,.46]) rod(iron,p(t),p(t+.018),.09,.09,12);
  for (const [name,b,material] of meshes) {
    const mesh = new Mesh(b.build(), material);
    mesh.name = "D2-garden-" + name;
    mesh.userData.walkSolid = b === iron || b === globe;
    mesh.receiveShadow = true;
    mesh.castShadow = b !== tile && b !== lawn;
    group.add(mesh);
  }
  climbers(group, m, plan.pieces.filter(p => p.kind === "vine"), ground);
}
