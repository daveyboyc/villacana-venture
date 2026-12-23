import * as THREE from "three";

// The pilot's golden preset (render/sky.ts and util/solar.ts). The west arch
// lies along the sun's 241° bearing. Map north is -Z and east is +X.
const azimuth = THREE.MathUtils.degToRad(241);
const elevation = THREE.MathUtils.degToRad(7.5);
const sunDirection = new THREE.Vector3(
  Math.sin(azimuth) * Math.cos(elevation), Math.sin(elevation), -Math.cos(azimuth) * Math.cos(elevation),
);

// Adapt the pilot's linear sky palette and glow to the model's existing dome.
// There is no additional render pass or screen-space tint on the buildings.
const goldenSky = /* glsl */ `
uniform vec3 sunDirection;
varying vec3 vDir;
void main() {
  vec3 d = normalize(vDir);
  float mu = max(0.0, dot(d, sunDirection));
  vec3 sky = mix(vec3(1.0, 0.60, 0.30), vec3(1.0, 0.87, 0.58), smoothstep(0.0, 0.07, d.y));
  sky = mix(sky, vec3(0.36, 0.66, 1.0), smoothstep(0.05, 0.32, d.y));
  sky = mix(sky, vec3(0.05, 0.30, 0.92), smoothstep(0.22, 0.90, d.y));
  float halo = 0.45 * pow(mu, 4.0) + 1.4 * pow(mu, 32.0) + 4.0 * pow(mu, 400.0);
  sky += vec3(1.0, 0.52, 0.20) * (halo + 12.0 * smoothstep(0.99996, 0.999985, mu));
  gl_FragColor = vec4(sky, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

/** Switch the Roam model's existing lights and sky between daylight and Afterlight. */
export function createRoamAtmosphere(scene: THREE.Scene) {
  const sun = scene.children.find(o => o instanceof THREE.DirectionalLight);
  const fill = scene.children.find(o => o instanceof THREE.HemisphereLight);
  const dome = scene.getObjectByName("sky-dome");
  if (!sun || !fill || !(dome instanceof THREE.Mesh) || !(dome.material instanceof THREE.ShaderMaterial)) {
    throw new Error("The Roam model needs its daylight rig and sky dome.");
  }

  const daylight = dome.material;
  const sunset = daylight.clone();
  sunset.uniforms = { sunDirection: { value: sunDirection } };
  sunset.fragmentShader = goldenSky;
  const haze = new THREE.Fog("#ffdbb5", 5, 138);
  const sunColor = sun.color.clone(), sunPower = sun.intensity;
  const skyColor = fill.color.clone(), groundColor = fill.groundColor.clone(), skyPower = fill.intensity;

  // setupLook recentres the shadow camera just before rendering. Apply the
  // low sun after that move and restore the original position afterwards.
  // A water reflection may render the same scene inside the outer pass.
  const before = scene.onBeforeRender, after = scene.onAfterRender;
  const position = new THREE.Vector3();
  let depth = 0;
  let environment = scene.environmentIntensity;
  const begin: THREE.Scene["onBeforeRender"] = (...args) => {
    before.call(scene, ...args);
    if (depth++ !== 0) return;
    position.copy(sun.position);
    sun.position.copy(sun.target.position).addScaledVector(sunDirection, 160);
    sun.updateMatrixWorld();
    // The model loads its HDR asynchronously, so sample its current intensity
    // each frame. Never replace the texture or overwrite a late daylight value.
    environment = scene.environmentIntensity;
    scene.environmentIntensity *= 0.62;
  };
  const end: THREE.Scene["onAfterRender"] = (...args) => {
    if (--depth === 0) {
      scene.environmentIntensity = environment;
      sun.position.copy(position);
      sun.updateMatrixWorld();
    }
    after.call(scene, ...args);
  };

  const daylightFog = scene.fog;
  let enabled = false;
  return (active: boolean) => {
    if (active === enabled) return;
    enabled = active;
    scene.onBeforeRender = active ? begin : before;
    scene.onAfterRender = active ? end : after;
    scene.fog = active ? haze : daylightFog;
    dome.material = active ? sunset : daylight;
    if (active) {
      // Direct light after atmospheric extinction at 7.5°. Cool sky fill
      // and warm ground bounce keep the shaded tiles and plaster legible.
      sun.color.setRGB(1, 0.671, 0.324);
      sun.intensity = 5.75;
      fill.color.set("#d3e2ff");
      fill.groundColor.set("#ffc598");
      fill.intensity = 0.90;
    } else {
      sun.color.copy(sunColor);
      sun.intensity = sunPower;
      fill.color.copy(skyColor);
      fill.groundColor.copy(groundColor);
      fill.intensity = skyPower;
    }
  };
}
