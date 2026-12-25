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
export interface Basin {
  id: string;
  centre: P2;
  water: P2[];
  deck: P2[];
  /** Deep and shallow depth below the waterline. */
  depths: P2;
  steps?: { start: P2; forward: P2; bend?: P2 };
  ladders?: [P2, P2, P2][];
  showers?: P2[];
  drains?: P2[];
  covers?: P2[];
  rings?: P2[];
}

export function poolPlan(spec: Basin) {
  // Outward coping normals assume positive signed area in x/z.
  const ring = spec.water;
  const area = THREE.ShapeUtils.area(ring.map(([x,z]) => new THREE.Vector2(x,z)));
  if (!Number.isFinite(area) || !area || ring.some(([x,z],i) => {
    const [u,v] = ring[(i+1)%ring.length];
    const [a,b] = ring[(i+2)%ring.length];
    return (u === x && v === z) || (a === x && b === z);
  })) throw Error("Invalid water outline: " + spec.id);
  const water = area < 0 ? [...ring].reverse() : ring;
  return { ...spec, water, wet: contains(water), apron: contains(spec.deck) };
}
export type PoolPlan = ReturnType<typeof poolPlan>;

// IMG_2204 and IMG_2195. Ladder anchors from o2, o3, o28.
// Submerged midpoints retain the pilot estimates.
// Individually mounted life rings o5, o6, np-life-ring-west, o29 and o30.
export const north = poolPlan({
  id: "north", centre: [-176.66,20.09], water: northWater, deck: northDeck, depths: [1.78,0.90],
  ladders: [
    [[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],
    [[-172.45,17.46],[-172.0,17.43],[-172.72,16.35]],
  ],
  steps: { start: [-179.26,17.59], forward: [0.44,0.898] },
  rings: [[-181.36,16],[-170.94,16.86],[-178.35,24.68]],
});
export const middle = poolPlan({
  id: "middle", centre: [-128.57,91.95], water: middleWater, deck: middleDeck, depths: [1.78,0.90],
  ladders: [[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],
  steps: { start: [-125.17,87.38], forward: [0.25,0.968], bend: [-124.56,89.45] },
  // IMG_2193, 2194 and 2679. East lobe shower positions estimated within about 1 m.
  showers: [[-121.7,90.21],[-121.7,90.59]],
  // IMG_2332 and 2713. Dark drain and separate pale inspection cover.
  drains: [[-136.5,93]], covers: [[-135.1,93.7]],
  rings: [[-121.37,89.15],[-135.77,95.35]],
});
export const inPool = north.wet;
export const inMiddlePool = middle.wet;
export function onPoolDeck(x: number, z: number): boolean {
  return north.apron(x,z) || middle.apron(x,z);
}

function brushes(ctx: CanvasRenderingContext2D) {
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
  return { draw, edge };
}

/** Draw the deck and water in world metres under the caller's atlas transform. */
export function paintPool(ctx: CanvasRenderingContext2D, { deck, water }: PoolPlan) {
  ctx.save();
  const { draw, edge } = brushes(ctx);
  draw(deck,"#00ff00");
  edge(0.08,"rgba(0,255,115,0.29)");
  draw(water,"#ffff00");
  // Leave a narrow margin under the bullnose to hide mask filtering.
  edge(0.055,"#00ff00");
  ctx.globalCompositeOperation = "lighter";
  for(let k=0;k<8;k++) edge(0.72+k*0.03,"#00000e");
  ctx.restore();
}

// Share the immutable atlas between the ground and overlapping context turf.
let atlas: THREE.CanvasTexture | undefined;
export const poolLookup = `
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;

/** Two adjacent 24 m tiles. Red and green distinguish water and deck
 * (full intensity) from path and lawn (quarter). Blue shades both rims. */
export function poolMask(): THREE.CanvasTexture {
  if (atlas) return atlas;
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "black";
  ctx.fillRect(0,0,2048,1024);
  const scale = 1024 / 24;
  const { draw, edge } = brushes(ctx);
  for (const [offset,x,z,plan] of [
    [0,-189,8,north], [1024,-141,80,middle],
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
        // The paving at the foot of the raised patio by the Elena gateway: left out until the patio itself
        // (data/raised_terraces.json north-pool-gateway-patio) is built here, or it lies alone in the lawn.
        if (item.id === "north-pool-patio-front-paving") continue;
        if (item.outline) draw(item.outline as P2[],"#400000");
        for (const line of item.lines ?? []) {
          ctx.beginPath();
          for (const [x,z] of line) ctx.lineTo(x,z);
          edge(item.width!,"#400000");
        }
      }
    }
    paintPool(ctx, plan);
    ctx.restore();
  }
  const result = new THREE.CanvasTexture(canvas);
  result.flipY = false;
  result.generateMipmaps = false;
  result.minFilter = THREE.LinearFilter;
  atlas = result;
  return result;
}
