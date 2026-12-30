import { Mesh, type Scene } from "three";
import { silviaLocal, silviaPlacement, silviaRect, silviaRotation, silviaWorld } from "../../silvia-map";
import { createSilviaTunnel, silviaPlan, silviaTunnel } from "../../silvia-tunnel";
import { outdoorPavingMaterial, outdoorPavingUv } from "../../silvia-outdoor-paving";
import { surfaceGeometry } from "../../smooth-path";
import { batchStatic } from "../../static-batch";
import { segmentStrip } from "../../mesh-kit";
import type { P2 } from "../util/geom";

type Ground = (x: number, z: number) => number;
const { length, half } = silviaPlan;
// The four-column MP2 paving already occupies the lane end of Base's
// silvia-outdoor-apron. Meet its outer edge, leaving the lane itself flat.
const east = -1.94, west = length + 2.5;

export function silviaMouth(x: number, z: number) {
  const [u,s] = silviaLocal(x,z);
  return s > east - 0.35 && s < 0 && Math.abs(u) < half - 0.24;
}

/** One profile for the drawn approaches, the walking surface and the
 * backing sheet. Only the exterior aprons slope. The arches stay level. */
export function silviaProfile(terrain: Ground) {
  const level = terrain(...silviaWorld(0,length/2));
  function grade(x: number, z: number) {
    const [u,s] = silviaLocal(x,z);
    if (Math.abs(u) > half + 0.01 || s < east - 0.35 || s > west) return;
    if (s < 0) return level * Math.max(0, 1 - s/east);
    if (s <= length) return level;
    return level + (terrain(...silviaWorld(u,west))-level)*(s-length)/(west-length);
  }
  function floorAbove(x: number, z: number) {
    const [u,s] = silviaLocal(x,z);
    // Any corner of a 1 m backing triangle can be up to a cell diagonal
    // outside the rotated slab. Include the recessed doorway floors too.
    const pad = Math.SQRT2;
    if (s >= -pad && s <= length+pad && Math.abs(u) < half+1.1+pad) return level;
  }
  return { level, grade, floorAbove };
}

export function buildSilvia(stage: Scene, solids: P2[][], terrain: Ground) {
  const { level, grade } = silviaProfile(terrain);
  // Keep the four single leaves, pebble inset, lamp and planted pots.
  // Replace both flat slab extensions with the graded outdoor paving.
  const silvia = createSilviaTunnel(true, undefined, false, 0);
  const [x,z] = silviaPlacement.entry;
  silvia.rotation.y = silviaRotation;
  silvia.position.set(x,level-0.05,z);
  batchStatic(silvia, 256);
  // The loader only draws and probes visible meshes. Keep its ray tests
  // on the merged surfaces instead of the editor's hidden source meshes.
  silvia.traverseVisible(o => {
    if (o instanceof Mesh && o.userData.batch) o.raycast = Mesh.prototype.raycast;
  });
  stage.add(silvia);
  for (const { at: [u,s], radius } of silviaTunnel.pots) {
    solids.push(segmentStrip(silviaWorld(u,s-radius-0.2),silviaWorld(u,s+radius+0.2),2*(radius+0.2)));
  }
  const material = outdoorPavingMaterial();
  for (const [a,b] of [[east,0],[length,west]]) {
    const geometry = surfaceGeometry([[silviaRect(-half,a,half,b)]],
      (x,z) => grade(x,z) ?? terrain(x,z), 0.004, 3);
    const { position, uv } = geometry.attributes;
    for (let i=0; i<position.count; i++)
      uv.setXY(i,...outdoorPavingUv(position.getX(i),position.getZ(i)));
    const apron = new Mesh(geometry,material);
    apron.name = a < 0 ? "silvia-east" : "silvia-west";
    stage.add(apron);
  }
}
