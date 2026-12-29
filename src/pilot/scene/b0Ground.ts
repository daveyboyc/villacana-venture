import { Vector4 } from "three";
import walkway from "../../../data/elena_walkway.json";
import { toWorld, type Frame } from "../util/geom";
import { DECK, EVA, GATE, INNER, LANES, MIGUEL, RECTS, SOUTH, WALK } from "./site";
import { packSurfaces, type PebbleMat, type SurfaceSection } from "./surfaceTable";

function mat(id: string, f: Frame, a: number, c: number, along: number, across = along * 0.86): PebbleMat {
  const [x, z] = toWorld(f, a, c);
  return { id, x, z, angle: Math.atan2(f.az, f.ax), along, across };
}

const { along, across } = walkway.pebbleMat;
export const b0: SurfaceSection = {
  id: "B0",
  lanes: LANES,
  rectangles: RECTS,
  mats: [
    mat("walkway", WALK, (along[0] + along[1]) / 2, (across[0] + across[1]) / 2,
      (along[1] - along[0]) / 2, (across[1] - across[0]) / 2),
    mat("inner", INNER, 4.85, 0, 0.76),
    mat("miguel", MIGUEL, 4.9, 0, 0.8),
  ],
};

function axis(f: Frame) {
  return { value: new Vector4(f.ox, f.oz, f.ax, f.az) };
}

export function groundUniforms(sections: readonly SurfaceSection[]) {
  const table = packSurfaces(sections);
  return {
    ...table.uniforms,
    uElenaGrid: table.segment("B0", "elena-north", 0),
    // Third Cervantes span starts at the lower end of the rise.
    uCervantesRise: table.segment("B0", "cervantes", 2),
    uEva: axis(EVA),
    uSouth: axis(SOUTH),
    uGateway: axis(GATE),
    uDeck: { value: new Vector4(DECK.x0, DECK.x1, DECK.z0, DECK.z1) },
  };
}
