import { gl } from "../../render/materials/paving";
import { TERRACOTTA_GLSL } from "../../render/materials/surfaces";
import { floorAxis, terraceFloor } from "./plan";

const { stoneFront, lawnEast, patio } = terraceFloor;

/**
 * Lawn and terracotta over the west terrace's crazy paving, at the edges in plan.ts (`finishAt`). Painted on the one
 * terrace floor, so furniture shading, joins and draw calls stay as they are. Call it with the stone already in `s`.
 */
export const westFloorGLSL = TERRACOTTA_GLSL + /* glsl */ `
void westFloor(vec3 wp, inout PS s){
  vec2 axis = vec2(${floorAxis.map(gl).join(",")});
  vec2 p = vec2(dot(wp.xz, axis), dot(wp.xz, vec2(-axis.y, axis.x)));
  g_fw = pfwidth(wp.xz);
  float aa = max(.004, g_fw);
  // Broken stone ends raggedly against the grass, tiles in a straight cut line.
  float ragged = .16 * (vnoise2(p * 2.6) - .5) + .07 * (vnoise2(p * 9.) - .5);
  float stone = max(p.x - ${gl(lawnEast)}, min(${gl(stoneFront)} - p.y, p.x - ${gl(patio.a[1])})) + ragged;
  float clay = min(min(p.x - ${gl(patio.a[0])}, ${gl(patio.a[1])} - p.x), ${gl(patio.front)} - p.y);
  float onClay = clamp(.5 + clay / aa, 0., 1.);
  float turf = (1. - onClay) * (1. - clamp(.5 + stone / aa, 0., 1.));
  // The pool lawn's colours. Grass thins to bare soil against either paving.
  float grain = vnoise2(wp.xz * 138.);
  float dry = smoothstep(.36, .77, fbm2(wp.xz * 1.24) + .15 * (grain - .52));
  vec3 grass = mix(vec3(.095, .175, .042), vec3(.30, .235, .087), dry) * (.68 + .58 * grain);
  float edge = min(-stone, -clay) - .05 * vnoise2(p * 21.);
  grass = mix(vec3(.105, .078, .048), grass, smoothstep(-.02, .035, edge));
  s.albedo = mix(s.albedo, grass, turf);
  s.rough = mix(s.rough, .94, turf);
  s.height = mix(s.height, .003 * grain, turf);
  if (onClay > 0.) {
    float r, h;
    vec2 q = p - vec2(${gl(patio.a[1])}, ${gl(patio.front)});
    vec3 tile = terracottaTile(q, ${gl(patio.tile)}, 22.04, r, h) * vec3(.95, .80, .76);
    s.albedo = mix(s.albedo, tile, onClay);
    s.rough = mix(s.rough, max(r, .62), onClay);
    s.height = mix(s.height, h, onClay);
  }
}
`;
