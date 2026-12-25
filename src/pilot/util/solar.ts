const D2R = Math.PI / 180;

export interface SunPos {
  /** degrees above the horizon */
  elevation: number;
  /** degrees clockwise from north */
  azimuth: number;
}

/** Low-precision solar position (about 0.01 degree), enough for lighting. */
export function sunPosition(date: Date, latDeg: number, lonDeg: number): SunPos {
  const jd = date.getTime() / 86400000 + 2440587.5;
  const n = jd - 2451545.0;
  const L = (280.46 + 0.9856474 * n) % 360;
  const g = ((357.528 + 0.9856003 * n) % 360) * D2R;
  const lambda = (L + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * D2R;
  const eps = (23.439 - 0.0000004 * n) * D2R;
  const dec = Math.asin(Math.sin(eps) * Math.sin(lambda));
  const ra = Math.atan2(Math.cos(eps) * Math.sin(lambda), Math.cos(lambda));
  const gmst = (280.46061837 + 360.98564736629 * n) % 360;
  const ha = (gmst + lonDeg) * D2R - ra;
  const lat = latDeg * D2R;
  const sinEl = Math.sin(lat) * Math.sin(dec) + Math.cos(lat) * Math.cos(dec) * Math.cos(ha);
  const el = Math.asin(sinEl);
  const az = Math.atan2(Math.sin(ha), Math.cos(ha) * Math.sin(lat) - Math.tan(dec) * Math.cos(lat)) + Math.PI;
  return { elevation: el / D2R, azimuth: (((az / D2R) % 360) + 360) % 360 };
}

/** Scene axes: +x east, +z south, y up. Returns the unit vector towards the sun. */
export function sunVector(s: SunPos): [number, number, number] {
  const el = s.elevation * D2R;
  const az = s.azimuth * D2R;
  return [Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)];
}

/** Rough direct-sun colour after air-mass extinction (peak-normalised, linear). */
export function sunColour(elevationDeg: number): [number, number, number] {
  const el = Math.max(elevationDeg, 1.5);
  const m = 1 / (Math.sin(el * D2R) + 0.15 * Math.pow(el + 3.885, -1.253));
  const k = [0.115, 0.17, 0.27];
  const t = k.map((x) => Math.exp(-x * m));
  const mx = Math.max(...t);
  return [t[0] / mx, t[1] / mx, t[2] / mx];
}
