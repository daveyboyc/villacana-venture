import gardens from "../../../data/ground_plan_north_pool.json";
import * as THREE from "three";
import { NORTH_POOL_RING } from "../data/registry";
import { bbox, distToSeg, pointInPoly, type P2 } from "../util/geom";
import { middleDeck, middleWater, northDeck } from "./poolRings";

export { middleDeck, middleWater, northDeck };
export const northWater = NORTH_POOL_RING;

// One plan for rendered water, collision, deck and lawn scatter. Test the box
// before walking the outline, especially for the thousands of grass instances.
function contains(ring: P2[]) {
  const [x0, z0, x1, z1] = bbox(ring);
  return (x: number, z: number, margin = 0): boolean => {
    if (x < x0-margin || x > x1+margin || z < z0-margin || z > z1+margin) return false;
    if (pointInPoly(x,z,ring)) return true;
    if (margin > 0) {
      for (let i=0, j=ring.length-1; i<ring.length; j=i++) {
        if (distToSeg(x,z,...ring[j],...ring[i]) < margin) return true;
      }
    }
    return false;
  };
}
export const inPool = contains(northWater);
export const inMiddlePool = contains(middleWater);
const northOutline = contains(northDeck);
const middleOutline = contains(middleDeck);
export function onPoolDeck(x: number, z: number): boolean {
  return northOutline(x,z) || middleOutline(x,z);
}

/** Two adjacent 24 m tiles. Red and green distinguish water and deck
 * (full intensity) from path and lawn (quarter). Blue shades both rims. */
export function poolMask(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "black";
  ctx.fillRect(0,0,2048,1024);
  const scale = 1024 / 24;
  function draw(ring: P2[], fill: string) {
    ctx.beginPath();
    for (const [x,z] of ring) ctx.lineTo(x,z);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }
  function edge(width: number, color: string) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }
  for (const [offset,x,z,water,deck] of [
    [0,-189,8,northWater,northDeck], [1024,-141,80,middleWater,middleDeck],
  ] as const) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(offset,0,1024,1024);
    ctx.clip();
    ctx.setTransform(scale,0,0,scale,offset-x*scale,-z*scale);
    ctx.lineJoin = "round";
    if (!offset) {
      const lawn = gardens.surfaces.find(s => s.id === "north-pool-lawn")!;
      draw(lawn.outline as P2[],"#004000");
      for (const item of gardens.surfaces) {
        if (item.finish !== "crazy-paving") continue;
        if (item.outline) draw(item.outline as P2[],"#400000");
        for (const line of item.lines ?? []) {
          ctx.beginPath();
          for (const [x,z] of line) ctx.lineTo(x,z);
          edge(item.width!,"#400000");
        }
      }
    }
    draw(deck,"#00ff00");
    edge(0.1,"rgba(0,255,115,0.42)");
    draw(water,"#ffff00");
    // Leave a narrow margin under the bullnose to hide mask filtering.
    edge(0.055,"#00ff00");
    ctx.globalCompositeOperation = "lighter";
    for(let k=0;k<8;k++) edge(0.72+k*0.03,"#00000e");
    ctx.restore();
  }
  const result = new THREE.CanvasTexture(canvas);
  result.flipY = false;
  result.generateMipmaps = false;
  result.minFilter = THREE.LinearFilter;
  return result;
}
