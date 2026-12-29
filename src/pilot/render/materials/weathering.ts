import { Vector2, Vector3, Vector4 } from "three";
import { pilotMaterial } from "./common";

export interface Grade {
  /** World (x,z) and floor elevation in metres at either end of a run. */
  start: [number, number, number];
  end: [number, number, number];
}

function gradeUniforms({ start: [x, z, y], end: [u, v, h] }: Grade) {
  const dx = u - x, dz = v - z;
  const length2 = dx * dx + dz * dz;
  if (!(length2 > 0)) throw Error("A weathering grade needs distinct plan points");
  return {
    uGrade: { value: new Vector4(x, z, dx / length2, dz / length2) },
    uLevels: { value: new Vector2(y, h - y) },
  };
}

const gradeGLSL = /* glsl */ `
uniform vec4 uGrade;
uniform vec2 uLevels;
float localHeight(vec3 wp){
  float t = clamp(dot(wp.xz-uGrade.xy,uGrade.zw),0.,1.);
  return wp.y-(uLevels.x+t*uLevels.y);
}
`;

/** Share one profile around the whole return. Intensities are fractions.
 * Cap is the world height of the overhang's underside, independent of grade. */
export function limewash(grade: Grade, cap: number, damp: number, runoff: number, grain: number) {
  return pilotMaterial({
    key: "weather-lime",
    uniforms: {
      ...gradeUniforms(grade),
      uCap: { value: cap },
      uWear: { value: new Vector3(damp, runoff, grain).clampScalar(0, 1) },
    },
    surface: /* glsl */ `
${gradeGLSL}
uniform vec3 uWear;
uniform float uCap;
PS pilotSurface(vec3 wp, vec2 uv, vec3 n){
  PS s = newPS();
  float above = max(0.,localHeight(wp));
  // Use the same volume on opposing faces, even across separate meshes.
  float px = max(length(dFdx(wp)),length(dFdy(wp)));
  float fine = (vnoise(wp*195.)-.5)*(1.-smoothstep(.002,.009,px))*uWear.z;
  float wash = fbm3(wp*2.1);
  float drag = vnoise(wp*vec3(27.,3.,27.));
  float wall = 1.-smoothstep(.35,.9,abs(n.y));
  float foot = (1.-smoothstep(.0,.08+.29*wash,above))*(.42+.58*drag)*uWear.x;
  float depth = uCap-wp.y;
  float reach = .17+1.14*vnoise2(wp.xz*6.);
  float streak = smoothstep(.54,.83,vnoise2(wp.xz*47.+.45*drag));
  streak *= 1.-smoothstep(.006,.032,px);
  float rain = smoothstep(-.02,.02,depth)*(1.-smoothstep(.0,reach,depth))
               *(.18+.82*streak)*(.45+.55*drag)*uWear.y;
  s.albedo = vec3(.916,.897,.858)*(.94+.10*wash+.074*fine);
  s.albedo *= 1.-wall*(foot+rain*.65)*vec3(.44,.51,.58);
  s.height = .00135*wash+.00056*fine+.00033*drag;
  s.rough = .87+.08*wash;
  s.ao = 1.-.34*wall*exp(-above*31.);
  return s;
}`,
  });
}

/** Call after the tile colour and relief, before any ceramic inserts.
 * Pass metres from the mortar edge (negative inside mortar) and pixel width. */
export const clayWearGLSL = /* glsl */ `
void wearClay(inout PS s, vec3 wp, float edge, float px, float strength){
  float abrasion = vnoise(wp*61.);
  float rim = smoothstep(-px,.002+px,edge)
              *(1.-smoothstep(.002,.007+.012*abrasion,edge))
              *(1.-smoothstep(.006,.022,px));
  float worn = rim*smoothstep(.21,.76,abrasion)*clamp(strength,0.,1.);
  s.albedo = mix(s.albedo,vec3(.76,.506,.319),.64*worn);
  s.height -= .00076*worn;
  s.rough = mix(s.rough,.88,worn);
}
`;

/** Lifted ribs polish first. relief gives the base and crown heights
 * of a casting above its local grade, in metres. */
export function castIron(grade: Grade, relief: [number, number], oxidation: number) {
  if (!(relief[1] > relief[0])) throw Error("Casting crown must be above its base");
  return pilotMaterial({
    key: "weather-casting",
    uniforms: {
      ...gradeUniforms(grade),
      uRelief: { value: new Vector2(...relief) },
      uOxide: { value: Math.min(1, Math.max(0, oxidation)) },
    },
    surface: /* glsl */ `
${gradeGLSL}
uniform vec2 uRelief;
uniform float uOxide;
PS pilotSurface(vec3 wp, vec2 uv, vec3 n){
  PS s = newPS();
  float px = max(length(dFdx(wp)),length(dFdy(wp)));
  float fleck = (vnoise(wp*153.)-.5)*(1.-smoothstep(.003,.013,px));
  float pits = fbm3(wp*22.);
  float rub = smoothstep(uRelief.x,uRelief.y,localHeight(wp));
  float oxide = smoothstep(.08,.54,pits+.13*fleck)*uOxide*(1.-.55*rub);
  s.albedo = mix(vec3(.221,.145,.114),vec3(.209,.068,.049),oxide)*(.9+.27*pits+.21*fleck);
  s.metal = mix(.31,.06,oxide);
  s.rough = mix(.48,.87,oxide);
  s.height = .00049*pits+.00034*fleck;
  return s;
}`,
  });
}
