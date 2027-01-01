import { Color, Group, Mesh, Vector3 } from "three";
import { MeshBuilder } from "../../util/mesh";
import { plantSprays } from "../../util/planting";
import { mulberry32 } from "../../util/rng";
import { rod, xyz } from "../W1/forms";
import type { Mats } from "../../scene/materials";

// IMG_3085, 2555. Fan flowering leaders along the coping from the same
// ground roots as the kit vines. Keep the lane side of each cane shallow.
export function climbers(
  group: Group, mats: Mats, vines: { x: number; z: number }[],
  ground: (x: number, z: number) => number,
) {
  const rng = mulberry32(3085);
  const wood = new MeshBuilder(), leaves = new MeshBuilder();
  const red = new Color(0xb9184b), pink = new Color(0xf3469a);
  const dark = new Color(0x274a1a), light = new Color(0x72923a);
  leaves.addAttr("color", 3);
  const { climber } = plantSprays(rng, 0.5,
    (p,q,a,b) => rod(wood,p,q,a,b,3),
    (p,a,length,width,rise,sag,tint) => {
      const dx = Math.cos(a), dz = Math.sin(a);
      const flower = tint > 0.7;
      const color = (flower ? red.clone().lerp(pink, rng()) : dark.clone().lerp(light, tint)).toArray();
      const l = length * 1.4, w = width * 1.5;
      const tip = p.clone().add(new Vector3(dx*l, rise, dz*l));
      const mid = p.clone().lerp(tip,0.5);
      mid.y += sag * 0.5;
      const wing = new Vector3(-dz*w,0,dx*w);
      leaves.quad(xyz(p),xyz(mid.clone().sub(wing)),xyz(tip),xyz(mid.add(wing)),0,0,{color});
    });
  for (const {x,z} of vines) {
    const h = ground(x,z);
    const root = new Vector3(x,h-0.04,z+0.1);
    for (const side of [-1,1]) {
      const fork = new Vector3(x+0.18*side,h+1.8,z+0.08);
      const tip = new Vector3(x+side*(0.57+rng()*0.56),h+2.12+rng()*0.24,z+0.1);
      climber(root,fork,tip,1);
    }
  }
  const foliage = group.getObjectByName("street-kit:dali:plant") as Mesh;
  const flowers = new Mesh(leaves.build(), foliage.material);
  const stems = new Mesh(wood.build(), mats.bark);
  flowers.name = "D2-bougainvillea";
  stems.name = "D2-canes";
  flowers.castShadow = flowers.receiveShadow = stems.castShadow = stems.receiveShadow = true;
  group.add(flowers, stems);
}
