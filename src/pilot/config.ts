/** Presets, default settings and URL parameters for the Villacana pilot. */

export type Quality = "performance" | "balanced" | "high" | "ultra";
export type TimePreset = "golden" | "afternoon" | "midday";
export type ToneCurve = "neutral" | "filmic";

export interface QualityPreset {
  label: string;
  maxPixels: number;
  rayScale: number;
  steps: number;
  reflectionScale: number;
  msaa: number;
  shadowSize: number;
  gtao: "off" | "half" | "full";
  ssr: "off" | "half" | "full";
  foliageDensity: number;
  giStep: number;
}

/** maxPixels / rayScale / steps / reflectionScale follow Afterlight's presets. */
export const PRESETS: Record<Quality, QualityPreset> = {
  performance: { label: "Performance", maxPixels: 975e3, rayScale: 0.333, steps: 25, reflectionScale: 0.35, msaa: 4, shadowSize: 2048, gtao: "off", ssr: "off", foliageDensity: 0.5, giStep: 2 },
  balanced: { label: "Balanced", maxPixels: 3.7e6, rayScale: 0.43, steps: 48, reflectionScale: 0.45, msaa: 4, shadowSize: 4096, gtao: "half", ssr: "half", foliageDensity: 0.8, giStep: 1 },
  high: { label: "Native", maxPixels: Infinity, rayScale: 0.5, steps: 64, reflectionScale: 0.56, msaa: 4, shadowSize: 4096, gtao: "half", ssr: "half", foliageDensity: 1, giStep: 1 },
  ultra: { label: "Ultra", maxPixels: Infinity, rayScale: 0.66, steps: 96, reflectionScale: 0.85, msaa: 4, shadowSize: 4096, gtao: "full", ssr: "full", foliageDensity: 1, giStep: 1 },
};

export interface Settings {
  exposure: number; // EV, -2..2
  bodycam: number; // 0..1
  motion: number; // body movement 0..1
  sharpness: number; // 0..1
  quality: Quality;
  time: TimePreset;
  bounce: boolean;
  shafts: boolean;
  reflections: boolean;
  ao: boolean;
  flashlight: boolean;
  sound: boolean;
  coverage: boolean;
  grain: boolean;
  tone: ToneCurve;
}

/** Afterlight defaults: grain .019, halo .032, fringe 6.2e-4, distort .103, sharpness .95, bodycam 1, motion 1. */
export const LENS = { grain: 0.019, halo: 0.032, fringe: 0, distort: 0.103 };

export const DEFAULTS: Settings = {
  exposure: 0,
  bodycam: 1,
  motion: 1,
  sharpness: 0.95,
  quality: "balanced",
  time: "golden",
  bounce: true,
  shafts: true,
  reflections: true,
  ao: true,
  flashlight: false,
  sound: true,
  coverage: false,
  grain: true,
  tone: "filmic",
};

export interface Params {
  cam: string | null;
  hud: boolean;
  quality: Quality | null;
  time: TimePreset | null;
  autostart: boolean;
  w: number | null;
  h: number | null;
  debug: string | null;
}

export function readParams(): Params {
  const q = new URLSearchParams(location.search);
  const quality = q.get("q") as Quality | null;
  const time = q.get("t") as TimePreset | null;
  const num = (k: string) => {
    const v = q.get(k);
    return v ? Number(v) : null;
  };
  return {
    cam: q.get("cam"),
    hud: q.get("hud") !== "0",
    quality: quality && quality in PRESETS ? quality : null,
    time: time === "golden" || time === "afternoon" || time === "midday" ? time : null,
    autostart: q.get("autostart") === "1" || q.has("cam"),
    w: num("w"),
    h: num("h"),
    debug: q.get("debug"),
  };
}

export const IS_TOUCH = typeof matchMedia !== "undefined" && matchMedia("(pointer: coarse)").matches;
