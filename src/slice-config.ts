import type { Vec2 } from "./types";

export type WalkingView = "first" | "third";

export type InspectQuery = {
  x: number;
  z: number;
  distance: number;
  pitch: number;
  yaw: number;
};

export type SliceConfig = {
  embedded: boolean;
  phoneInspect: boolean;
  shotgunMode: boolean;
  layoutOnly: boolean;
  isAutomated: boolean;
  isSilviaStudy: boolean;
  poolIds: string[];
  initialView: "overview" | "walk";
  viewParam: string | null;
  placeParam: string | null;
  initialArea: string | null;
  selectedPhoto: string | null;
  cameraParam: WalkingView | null;
  exportParam: string | null;
  checkSurface: string | null;
  debugScene: boolean;
  batchParam: string | null;
  lodScale: number;
  inspectQuery: InspectQuery | null;
  rawAt: string | null;
  rawLook: string | null;
  rawFocus: string | null;
};

export function isValidWalkingView(v: string | null): v is WalkingView {
  return v === "first" || v === "third";
}

/** Parse all URL query parameters for slice.html once at startup. */
export function parseSliceConfig(search: string, phoneInspect: boolean): SliceConfig {
  const q = new URLSearchParams(search);
  const embedded = q.get("embedded") === "1";
  const shotgunMode = q.get("weapon") === "shotgun";
  const detailMode = q.get("details");
  const layoutOnly = detailMode === "1" ? false : detailMode === "0" ? true : !phoneInspect;
  const isSilviaStudy = q.get("study") === "silvia";
  const isAutomated = q.has("photocam") || q.has("export") || isSilviaStudy;
  const askedPool = q.get("pool");
  const wholeResort = !askedPool && (q.get("area") === "whole-resort" || q.get("view") === "overview" || phoneInspect);
  const poolIds = (askedPool ?? (wholeResort ? "north,middle,south,main" : "north")).split(",");
  const viewParam = q.get("view");
  const initialView: "overview" | "walk" = viewParam === "walk" ? "walk" : "overview";
  const rawCamera = q.get("camera");

  let inspectQuery: InspectQuery | null = null;
  const inspectNums = q.get("inspect")?.split(",").map(Number);
  if (inspectNums && inspectNums.length >= 2 && inspectNums.every(Number.isFinite)) {
    inspectQuery = {
      x: inspectNums[0],
      z: inspectNums[1],
      distance: inspectNums[2] ?? 40,
      pitch: ((inspectNums[3] ?? 50) * Math.PI) / 180,
      yaw: (-(inspectNums[4] ?? 0) * Math.PI) / 180,
    };
  }

  return {
    embedded,
    phoneInspect,
    shotgunMode,
    layoutOnly,
    isAutomated,
    isSilviaStudy,
    poolIds,
    initialView,
    viewParam,
    placeParam: q.get("place"),
    initialArea: q.get("area"),
    selectedPhoto: q.get("photo"),
    cameraParam: isValidWalkingView(rawCamera) ? rawCamera : null,
    exportParam: q.get("export"),
    checkSurface: q.get("checkSurface"),
    debugScene: q.has("debugScene"),
    batchParam: q.get("batch"),
    lodScale: Number(q.get("lod") ?? 1),
    inspectQuery,
    rawAt: q.get("at"),
    rawLook: q.get("look"),
    rawFocus: q.get("focus"),
  };
}

/** Decode a turned-frame `x,z` query value into world metres using `viewRotation` degrees. */
export function parseTurnedSpot(raw: string | null, viewRotation: number): Vec2 | undefined {
  const v = raw?.split(",").map(Number);
  if (!v || v.length !== 2 || !v.every(Number.isFinite)) return undefined;
  const turn = (viewRotation * Math.PI) / 180;
  return [v[0] * Math.cos(turn) + v[1] * Math.sin(turn), -v[0] * Math.sin(turn) + v[1] * Math.cos(turn)];
}
