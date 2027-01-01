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

// Keep the MP1 seat spacing and the reviewed table and chair footprints.
// IMG_3168 shows open diamond backs rather than horizontal timber rails.
export function dining(f: import("./plan").Piece, iron: MeshBuilder, white: MeshBuilder) {
  const [x, z] = f.at, ux = Math.cos(f.angle), uz = Math.sin(f.angle);
  const at = (a: number, c: number, y: number) => new Vector3(x + ux * a - uz * c, y, z + uz * a + ux * c);
  const box = (a: number, c: number, w: number, d: number, y: number, top: number) => {
    const p = at(a, c, y);
    iron.obox(p.x, p.z, ux, uz, w, d, y, top);
  };
  const chair = (a: number, c: number, s: number, across = false) => {
    const p = (u: number, v: number, y: number) => across ? at(a + s * v, c + u, y) : at(a + u, c + s * v, y);
    const line = (l: Vector3, r: Vector3, width = .015) => rod(iron, l, r, width, width, 5);
    box(a, c, .44, .44, .42, .448);
    for (const u of [-.208, .208]) {
      line(p(u, -.19, 0), p(u, -.19, .62));
      line(p(u, .2, 0), p(u, .2, .87));
      line(p(u, -.19, .62), p(u, .2, .635));
    }
    for (const y of [.49, .87]) line(p(-.208, .2, y), p(.208, .2, y));
    // Clip each diagonal at both stiles and the rails.
    for (const dir of [-1, 1]) for (let i = -3; i <= 3; i++) {
      const d = i * .1, l = Math.max(-.2, -.19 - d), r = Math.min(.2, .19 - d);
      line(p(dir * l, .2, .68 + d + l), p(dir * r, .2, .68 + d + r), .009);
    }
  };
  if (f.kind === "bistro") {
    // IMG_2206. Round pale top and two dark seats beside the folded shade.
    rod(white, at(0, 0, .71), at(0, 0, .745), .4, .4, 20);
    rod(iron, at(0, 0, .03), at(0, 0, .71), .035);
    rod(iron, at(0, 0, 0), at(0, 0, .034), .23, .18, 10);
    for (const s of [-1, 1]) chair(s * .72, 0, s, true);
    return;
  }
  const long = f.chairs === 6, length = long ? 1.95 : 1.3;
  box(0, 0, length, .8, .71, .745);
  for (const s of [-1, 1]) {
    for (const side of [-1, 1]) box(side * (length / 2 - .08), s * .33, .05, .05, 0, .71);
    for (const a of long ? [-.62, 0, .62] : [-.32, .32]) chair(a, s * .72, s);
  }
}
