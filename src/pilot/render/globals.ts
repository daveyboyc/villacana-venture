import * as THREE from "three";

/** Uniform objects shared (by reference) by every pilot material and pass. */
function emptyProbe(): THREE.Data3DTexture {
  const t = new THREE.Data3DTexture(new Uint16Array(4), 1, 1, 1);
  t.format = THREE.RGBAFormat;
  t.type = THREE.HalfFloatType;
  t.needsUpdate = true;
  return t;
}

export const G = {
  uTime: { value: 0 },
  uSunDir: { value: new THREE.Vector3(0, 1, 0) },
  uSunColor: { value: new THREE.Color(1, 1, 1) },
  uSunIntensity: { value: 5 },
  uSkyHorizon: { value: new THREE.Color(0.8, 0.6, 0.4) },
  uSkyZenith: { value: new THREE.Color(0.1, 0.2, 0.4) },
  uSkyMid: { value: new THREE.Color(0.6, 0.7, 0.8) },
  /** the visible dome is art-directed brighter than the light it casts, so it reads luminous behind sunlit walls */
  uSkyGain: { value: 2.2 },
  /** last frame's auto-exposure (1x1), so the visible dome can hold its displayed brightness */
  uExpTex: { value: null as THREE.Texture | null },
  uSkyGlow: { value: new THREE.Color(1, 0.5, 0.2) },
  uSkyGround: { value: new THREE.Color(0.2, 0.15, 0.1) },
  uBounce: { value: 1 },
  uProbeA: { value: emptyProbe() as THREE.Texture },
  uProbeB: { value: emptyProbe() as THREE.Texture },
  uProbeC: { value: emptyProbe() as THREE.Texture },
  uProbeD: { value: emptyProbe() as THREE.Texture },
  uProbeOrigin: { value: new THREE.Vector3(0, 0, 0) },
  uProbeSize: { value: new THREE.Vector3(1, 1, 1) },
  uProbeOn: { value: 0 },
  uPcss: { value: new THREE.Vector4(100, 0.02, 0.0092, 14) },
  uWind: { value: 1 },
  uFlash: { value: 0 },
  uCoverA: { value: [0, 1, 2, 3].map(() => new THREE.Vector4(0, 0, 1, 0)) },
  uCoverB: { value: [0, 1, 2, 3].map(() => new THREE.Vector4(0, 0, -100, 1)) },
  uGroundBounce: { value: new THREE.Color(0.25, 0.14, 0.08) },
  /** water-stain sources on the walls (x, z, top y, half width): under window sills and postboxes */
  uStains: { value: Array.from({ length: 24 }, () => new THREE.Vector4(0, 0, 0, 0)) },
  /** 0 normal golden hour, 1 a deeper amber sky band and warmer shade (the north pool view) */
  uSkyWarm: { value: 0 },
};

export type Globals = typeof G;
