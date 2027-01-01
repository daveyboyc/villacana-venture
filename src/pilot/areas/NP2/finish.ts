import { Vector3 } from "three";
import { pilotMaterial } from "../../render/materials/common";
import { TERRACOTTA_GLSL } from "../../render/materials/surfaces";
import type { MeshBuilder, V3 } from "../../util/mesh";
import { rod } from "../W1/forms";

// IMG_2208 shows little patterned squares at the intersections. Keep the
// shared clay and joints, with an inferred cream and blue glazed insert.
export function patioTiles() {
  return pilotMaterial({
    key: "np2-courtyard",
    surface: TERRACOTTA_GLSL + `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 q = wp.xz - vec2(-187.,29.75);
  g_fw = pfwidth(q);
  float rough, h;
  s.albedo = terracottaTile(q,.24,3.,rough,h);
  vec2 p = abs(fract(q/.24+.5)-.5)*.24;
  float edge = max(p.x,p.y);
  float aa = max(.0006,g_fw*.55);
  float insert = (1.-smoothstep(.032-aa,.032+aa,edge))*resolved(.075);
  float rim = smoothstep(.024-aa,.024+aa,edge);
  float flower = 1.-smoothstep(.007-aa,.007+aa,length(p-vec2(.013,.006)));
  flower = max(flower,1.-smoothstep(.007-aa,.007+aa,length(p-vec2(.006,.013))));
  vec3 glaze = mix(vec3(.78,.72,.57),vec3(.035,.087,.17),max(rim,flower));
  s.albedo = mix(s.albedo,glaze,insert);
  s.rough = mix(rough,.31,insert);
  s.height = mix(h,.0008,insert);
  return s;
}`,
  });
}

type WallPoint = (a: number, o: number, y: number) => V3;

// Facing out of the courtyard is negative offset on both runs. IMG_2206
// and IMG_2208 show the latch glint. The hand and straps are inferred.
export function gateIronwork(at: WallPoint, c: number, h: number, height: number,
  iron: MeshBuilder, brass: MeshBuilder) {
  const point = (u: number, depth: number, y: number) => new Vector3(...at(c + u, -depth, y));
  for (const y of [0.35, height - 0.25]) {
    const pin = -h + 0.031;
    rod(iron, point(pin, .05, y - .075), point(pin, .05, y + .075), .019);
    for (const u of [pin + .055, pin + .18]) rod(iron, point(u, .04, y), point(u, .056, y), .012);
    rod(iron, point(pin, .046, y), point(pin + .24, .046, y), .022, .008);
  }
  const latch = h - .095;
  rod(iron, point(latch, .029, .78), point(latch, .029, .955), .024);
  rod(brass, point(latch, .024, .91), point(latch, .093, .91), .019);
  rod(brass, point(latch, .093, .91), point(latch - .13, .093, .898), .015, .01);
  rod(brass, point(latch, .044, .819), point(latch, .055, .819), .012);
}

// Surface finish only. Keep the shared furniture outlines, frame, spacing
// and collision. IMG_3168 shows a dark diamond weave. IMG_2206 shows a
// light circular bistro top, here an inset on the existing square support.
export function patioMetal() {
  return pilotMaterial({
    key: "np2-patio-metal",
    surface: `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float grain = vnoise(wp*95.);
  s.albedo = vec3(.024,.023,.022)*(.86+.3*grain);
  s.rough = .47+.18*grain;
  vec2 diag = (uv.xy + vec2(uv.y,-uv.x)) / .085;
  float fw = max(.01,pfwidth(diag));
  if (vPSeed > .5 && wp.y > .547 && wp.y < .89 && abs(wn.y) < .2) {
    vec2 cell = abs(fract(diag)-.5);
    float band = 1.-smoothstep(.045,.13+fw,min(cell.x,cell.y));
    float relief = mix(.32,band,1.-smoothstep(.18,.62,fw));
    s.albedo *= .38+2.5*relief;
    s.height = .002*relief;
  }
  if (vPSeed > 1.5 && wp.y > .73 && wn.y > .8) {
    float r = length(uv-.4);
    float aa = max(.001,pfwidth(uv));
    vec3 glaze = mix(vec3(.62,.56,.48),vec3(.2,.12,.07),smoothstep(.345-aa,.345+aa,r));
    s.albedo = mix(glaze,s.albedo,smoothstep(.38-aa,.38+aa,r));
  }
  return s;
}`,
  });
}
