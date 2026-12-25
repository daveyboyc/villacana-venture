/** The site's two addresses (vite.config.ts serves them) and what passes between them: where you stand and which way you look. */

const DEGREES = 180 / Math.PI;
/** How far back Base looks at the spot, and how steeply down. */
const BASE_VIEW = [28, 65];

export type Standing = { x: number; z: number; yaw: number; pitch: number };

/** Base, looking at the spot where you stand in Afterlight. "roam" and "tilt" let its Afterlight link return you exactly. */
export function baseHref({ x, z, yaw, pitch }: Standing, cam: string | null): string {
  const heading = -((yaw * DEGREES) % 360);
  const back = cam ? "&roam=" + encodeURIComponent(cam) + "&tilt=" + (pitch * DEGREES).toFixed(3) : "";
  return "./base?view=overview&details=1&inspect=" + [x.toFixed(6), z.toFixed(6), ...BASE_VIEW, heading.toFixed(3)].join(",") + back;
}

/** Afterlight, standing at this spot. "cam" picks which part of the resort it builds. */
export function afterlightHref({ x, z, yaw, pitch }: Standing, cam: string | null): string {
  const pose = [x.toFixed(3), z.toFixed(3), ((yaw * DEGREES) % 360).toFixed(2), (pitch * DEGREES).toFixed(2)].join(",");
  return "./afterlight?" + (cam ? "cam=" + encodeURIComponent(cam) + "&" : "") + "pose=" + pose;
}

/** Reads "pose=x,z,heading,tilt" (metres and degrees), or null if it is missing or makes no sense. */
export function readPose(search: string): [number, number, number, number] | null {
  const values = (new URLSearchParams(search).get("pose") ?? "").split(",").map(v => v.trim() ? Number(v) : NaN);
  const [x, z, heading, tilt] = values;
  const sound = values.length === 4 && values.every(Number.isFinite) && Math.abs(x) < 400 && Math.abs(z) < 400
    && Math.abs(heading) <= 360 && Math.abs(tilt) <= 78;
  return sound ? [x, z, heading, tilt] : null;
}

/** Marks a pull request's own copy of the site, so it is not mistaken for the live one. */
export function markPreview(): void {
  const number = /\/pr-(\d+)\//.exec(location.pathname)?.[1];
  if (!number) return;
  const label = document.createElement("div");
  label.id = "preview-label";
  label.textContent = "Preview " + number + " · not live";
  label.style.cssText = "position:fixed;left:50%;bottom:4px;transform:translateX(-50%);z-index:50;pointer-events:none;white-space:nowrap;"
    + "padding:3px 10px;border-radius:999px;background:#8a2f12;color:#fff;font:600 12px system-ui,sans-serif";
  document.body.append(label);
}
