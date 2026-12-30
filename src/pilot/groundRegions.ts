import { local as eva } from "./areas/E2/views";
import { axis } from "./areas/J2/views";
import { toLocal } from "./util/geom";
import type { RegionId } from "./joins";

// The original five strips still own all authored crossings. Away from them
// load the next scene on open Base ground, before reaching its paving. These
// margins select scenery only. They must never grant access through a wall.
export function groundRegion(x: number, z: number, current?: RegionId, overlap = 0): RegionId {
  const [a, b] = eva(x, z);
  const [s, d] = toLocal(axis, x, z);
  const pad = (id: RegionId) => current === id ? overlap : -overlap;
  const j = pad("jorge");
  // Keep the strip beside Enrique's lower cheek in Jorge until the
  // walker is clear of the wall. The old seam ran down that narrow strip,
  // forcing a transfer before the bend and stranding its deck-side edge.
  const besideFlight = current === "jorge" && d > -28 && d < -22 && s > 136.16;
  // Keep a 25 cm overlap beyond the switch, wider than a player step
  // but short enough that the next row of the deck belongs to Elena.
  const halfWidth = besideFlight ? 4.75 + Math.min(j, 0.6) : 4 + j;
  if ((s > -4 - j && s < 140 + j && d > -6 - j && d < 2.4 + j) ||
      (Math.abs(s - 136.16) < halfWidth && d > -29 - j && d < 7 + j)) return "jorge";
  const c = pad("coast");
  if (d >= 2.4 - c || (x > 26 - c && z > 94 - c) || x > 33 - c) return "coast";
  const e = pad("eva");
  if ((a > -16.9 - e && a < 51.4 + e && Math.abs(b) < 5 + e) ||
      (Math.abs(a) < 5 + e && b >= 0)) return "eva";
  return "elena";
}
