import { trackEvent } from "./analytics";

export type StrollTracker = {
  resetInspectAnchor: () => void;
  pause: () => void;
  visitArea: (id: string) => void;
  sample: (now: number, isOverview: boolean, px: number, pz: number, ox: number, oz: number) => void;
  flush: (reason: "periodic" | "hidden" | "pagehide", isOverview: boolean) => void;
};

/** Track time, distance walked/panned, and visited areas for periodic session summaries. */
export function createStrollTracker(initialArea: string | null): StrollTracker {
  let totalWalkDistanceM = 0;
  let totalInspectPanM = 0;
  let totalWalkSeconds = 0;
  let totalInspectSeconds = 0;
  let lastSummaryWalkDistanceM = 0;
  let lastSummaryInspectPanM = 0;
  let lastSummaryWalkSeconds = 0;
  let lastSummaryInspectSeconds = 0;
  let lastSummaryAreasCount = 0;
  let lastSampleMs = performance.now();
  let lastFlushMs = performance.now();
  let lastPlayerPos: [number, number] | null = null;
  let lastInspectPos: [number, number] | null = null;
  let wasPaused = false;
  let currentNamedArea: string | null = initialArea && initialArea !== "whole-resort" ? initialArea : null;
  const areasVisited = new Set<string>(currentNamedArea ? [currentNamedArea] : []);

  return {
    resetInspectAnchor() {
      lastInspectPos = null;
    },
    pause() {
      wasPaused = true;
      lastPlayerPos = null;
      lastInspectPos = null;
    },
    visitArea(id: string) {
      if (id && id !== "whole-resort") {
        currentNamedArea = id;
        areasVisited.add(id);
      } else {
        currentNamedArea = null;
      }
    },
    sample(now: number, isOverview: boolean, px: number, pz: number, ox: number, oz: number) {
      if (wasPaused) {
        wasPaused = false;
        lastSampleMs = now;
        lastPlayerPos = isOverview ? null : [px, pz];
        lastInspectPos = isOverview ? [ox, oz] : null;
        return;
      }
      if (now - lastSampleMs < 500) return;
      const elapsedSec = Math.min((now - lastSampleMs) / 1000, 1);
      lastSampleMs = now;
      if (isOverview) {
        totalInspectSeconds += elapsedSec;
        if (lastInspectPos) {
          const d = Math.hypot(ox - lastInspectPos[0], oz - lastInspectPos[1]);
          if (d < 40) totalInspectPanM += d;
        }
        lastInspectPos = [ox, oz];
        lastPlayerPos = null;
      } else {
        totalWalkSeconds += elapsedSec;
        if (lastPlayerPos) {
          const d = Math.hypot(px - lastPlayerPos[0], pz - lastPlayerPos[1]);
          if (d < 20) totalWalkDistanceM += d;
        }
        lastPlayerPos = [px, pz];
        lastInspectPos = null;
      }
      if (now - lastFlushMs >= 60_000) this.flush("periodic", isOverview);
    },
    flush(reason: "periodic" | "hidden" | "pagehide", isOverview: boolean) {
      const deltaSeconds = (totalWalkSeconds - lastSummaryWalkSeconds) + (totalInspectSeconds - lastSummaryInspectSeconds);
      const deltaWalkM = totalWalkDistanceM - lastSummaryWalkDistanceM;
      const deltaInspectM = totalInspectPanM - lastSummaryInspectPanM;
      if (deltaSeconds < 5 && deltaWalkM < 1 && deltaInspectM < 1 && areasVisited.size === lastSummaryAreasCount) return;
      lastSummaryWalkSeconds = totalWalkSeconds;
      lastSummaryInspectSeconds = totalInspectSeconds;
      lastSummaryWalkDistanceM = totalWalkDistanceM;
      lastSummaryInspectPanM = totalInspectPanM;
      lastSummaryAreasCount = areasVisited.size;
      lastFlushMs = performance.now();
      trackEvent("stroll_summary", {
        trigger: reason,
        active_seconds: Math.round(totalWalkSeconds + totalInspectSeconds),
        walk_seconds: Math.round(totalWalkSeconds),
        inspect_seconds: Math.round(totalInspectSeconds),
        walk_distance_m: Math.round(totalWalkDistanceM * 10) / 10,
        inspect_pan_m: Math.round(totalInspectPanM * 10) / 10,
        delta_seconds: Math.round(deltaSeconds),
        delta_walk_distance_m: Math.round(deltaWalkM * 10) / 10,
        delta_inspect_pan_m: Math.round(deltaInspectM * 10) / 10,
        areas_visited: [...areasVisited],
        areas_count: areasVisited.size,
        current_area: currentNamedArea,
        current_view: isOverview ? "overview" : "walk",
      });
    },
  };
}
