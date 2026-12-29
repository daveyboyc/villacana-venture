import type { Material } from "three";
import { B0_OFFSET } from "../areas/X3/plan";
import type { P2 } from "../util/geom";
import type { BaseFamily } from "./baseLoader";

/**
 * A block of registry houses taken from Base: masses, openings, balconies and porches, plus the
 * ground they stand on. A new block is a list of IDs and a rectangle. The method follows
 * northCourt.ts (#790), which can use this once both are on main.
 */
export interface HouseBlock {
  id: string;
  /** Registry parts Afterlight does not draw. Listed one by one, so nothing is ever drawn twice. */
  shells: readonly string[];
  /** Zero-storey registry parts are tiled floors, never solid walls. */
  patios?: readonly string[];
  /** Parts whose masses Afterlight already draws with blank walls. Only Base's openings are added. */
  frontsOnly?: readonly string[];
  /** New ground. `open` names the side that meets existing terrain; the other three bank down. */
  ground: { x0: number; x1: number; z0: number; z1: number; open: "x0" | "z1" };
}

/** The east end of the row behind the car park, registry parcels 6465512 to 6465514 (#757). */
export const eastRow: HouseBlock = {
  id: "east-row",
  shells: [
    "6465511UF1366N_part2", // X3 stops at parts starting west of x = 44; the gap table calls this one uncertain
    "6465512UF1366N_part1", "6465512UF1366N_part2",
    "6465513UF1366N_part1", "6465513UF1366N_part2",
    "6465514UF1366N_part1", "6465514UF1366N_part2",
  ],
  // X3 draws these neighbours, but gives no openings to walls east of x = 34.
  frontsOnly: [
    "6465509UF1366N_part1", "6465509UF1366N_part2",
    "6465510UF1366N_part1", "6465510UF1366N_part2",
    "6465511UF1366N_part1",
  ],
  // X3's terrain stops at x = 36, with the neighbours above already standing past its edge.
  ground: { x0: 36, x1: 72, z0: -46, z1: -10, open: "x0" },
};

/** Behind the hotel. X3 stops at x = 44 for shells and x = 34 for openings. */
export const southeastRow: HouseBlock = {
  id: "southeast-row",
  shells: [
    "6465541UF1366N_part1", "6465541UF1366N_part2",
    "6465542UF1366N_part2", "6465543UF1366N_part2", "6465544UF1366N_part2",
    "6465545UF1366N_part2", "6465546UF1366N_part2", "6465547UF1366N_part2",
  ],
  patios: [
    "6465542UF1366N_part1", "6465543UF1366N_part1", "6465544UF1366N_part1",
    "6465545UF1366N_part1", "6465546UF1366N_part1", "6465547UF1366N_part1",
    "6465548UF1366N_part1", "6465549UF1366N_part1", "6465550UF1366N_part1",
  ],
  frontsOnly: ["6465548UF1366N_part2", "6465549UF1366N_part2", "6465550UF1366N_part2"],
  ground: { x0: 36, x1: 92, z0: eastRow.ground.z1, z1: 50, open: "x0" },
};

function houses(block: HouseBlock, offsetY: number): BaseFamily {
  return {
    id: block.id + "-houses", offsetY, standardMaterials: true,
    build: async (stage, solids: P2[][], shared) => (await import("./houseBlock")).buildHouses(block, stage, solids, shared),
  };
}

/** P2 has its own inland ground at Base datum and none of X3's neighbouring shells. */
export function coastHouses(block: HouseBlock): BaseFamily {
  return houses({ ...block, shells: [...block.shells, ...(block.frontsOnly ?? [])], frontsOnly: [] }, 0);
}

/**
 * Two families, because the pilot's terrain material must not go through the standard-material binder.
 * The builders load on demand, so a failed download leaves the authored scene in place.
 */
export function houseBlockFamilies(block: HouseBlock, terrain: Material): BaseFamily[] {
  return [
    {
      id: block.id + "-ground", offsetY: B0_OFFSET, shared: [terrain],
      build: async (stage) => void stage.add(...(await import("./houseBlock")).buildGround(block, terrain)),
    },
    houses(block, B0_OFFSET),
  ];
}
