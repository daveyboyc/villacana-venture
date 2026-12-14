import { Vector4 } from "three";
import type { Lane, RectArea } from "./site";

export const limits = { segments: 24, rectangles: 8, mats: 4, air: 4 } as const;

export function checkCapacity(table: string, count: number, limit: number) {
  if (count > limit) throw new RangeError(`Pilot ${table}: ${count} entries exceed capacity ${limit}`);
}

export interface PebbleMat {
  id: string;
  x: number;
  z: number;
  angle: number;
  along: number;
  across: number;
}

export interface SurfaceSection {
  id: string;
  lanes: readonly Lane[];
  rectangles: readonly RectArea[];
  mats: readonly PebbleMat[];
}

function vectors(length: number) {
  return { value: Array.from({ length }, () => new Vector4(0, 0, 0, 0)) };
}

// Resolve by section and feature, never by an offset into the packed GPU table.
// Keep the declared order of rectangles (last overlay wins).
function byId<T extends { id: string }>(items: readonly T[], scope: string) {
  const index = new Map<string, T>();
  for (const item of items) {
    if (!item.id || index.has(item.id)) throw Error(`Invalid or duplicate ${scope} ID: ${item.id}`);
    index.set(item.id, item);
  }
  return index;
}

export function packSurfaces(input: readonly SurfaceSection[]) {
  const sections = byId(input, "section");
  const lanes = new Map<string, Map<string, Lane>>();
  let segments = 0, rectangles = 0, mats = 0;
  for (const section of sections.values()) {
    lanes.set(section.id, byId(section.lanes, section.id + " lane"));
    byId(section.rectangles, section.id + " rectangle");
    byId(section.mats, section.id + " mat");
    for (const lane of section.lanes) {
      if (lane.pts.length < 2) throw Error(`Empty lane ${section.id}/${lane.id}`);
      segments += lane.pts.length - 1;
    }
    rectangles += section.rectangles.length;
    mats += section.mats.length;
  }
  checkCapacity("lane segments", segments, limits.segments);
  checkCapacity("rectangles", rectangles, limits.rectangles);
  checkCapacity("mats", mats, limits.mats);

  const uLaneA = vectors(limits.segments), uLaneB = vectors(limits.segments);
  const uRectA = vectors(limits.rectangles), uRectB = vectors(limits.rectangles), uRectC = vectors(limits.rectangles);
  const uMatA = vectors(limits.mats), uMatAcross = { value: new Vector4(0, 0, 0, 0) };
  let li = 0, ri = 0, mi = 0;
  for (const section of sections.values()) {
    // Stable tie break for equal-distance lane overlaps.
    const index = lanes.get(section.id)!;
    for (const id of [...index.keys()].sort()) {
      const lane = index.get(id)!;
      let distance = 0;
      for (let i = 1; i < lane.pts.length; i++) {
        const [x, z] = lane.pts[i - 1], [bx, bz] = lane.pts[i];
        const length = Math.hypot(bx - x, bz - z);
        if (!(length > 0 && Number.isFinite(length) && lane.hw > 0))
          throw Error(`Invalid segment ${section.id}/${id}/${i - 1}`);
        uLaneA.value[li].set(x, z, bx, bz);
        uLaneB.value[li++].set(lane.hw, lane.front, distance, lane.kind);
        distance += length;
      }
    }
    for (const r of section.rectangles) {
      uRectA.value[ri].set(r.f.ox, r.f.oz, r.f.ax, r.f.az);
      uRectB.value[ri].set(r.a0, r.a1, r.c0, r.c1);
      uRectC.value[ri++].set(r.kind, r.y, 0, 0);
    }
    for (const m of section.mats) {
      uMatA.value[mi].set(m.x, m.z, m.along, m.angle);
      uMatAcross.value.setComponent(mi++, m.across);
    }
  }
  function segment(section: string, id: string, i: number) {
    const pts = lanes.get(section)?.get(id)?.pts;
    if (!pts?.[i] || !pts[i + 1]) throw Error(`Missing paving axis ${section}/${id}/${i}`);
    return { value: new Vector4(...pts[i], ...pts[i + 1]) };
  }
  return { segment, uniforms: { uLaneA, uLaneB, uRectA, uRectB, uRectC, uMatA, uMatAcross } };
}
