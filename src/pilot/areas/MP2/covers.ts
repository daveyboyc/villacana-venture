import { Mesh } from "three";
import plan from "../../../../data/middle_pool_garden.json";
import { lane } from "../../../../data/middle_pool.json";
import { pilotMaterial } from "../../render/materials/common";
import { MeshBuilder } from "../../util/mesh";
import { frameFrom, toWorld, type P2 } from "../../util/geom";

// IMG_2678 / IMG_2340. Draw directly on the tile and stone planes. Polygon
// offset keeps the metal legible without adding a lip to either walking grade.
export function eastCovers() {
  const b = new MeshBuilder();
  const axis = frameFrom(lane.to as P2, [
    lane.from[0] - lane.to[0],
    lane.from[1] - lane.to[1],
  ]);
  for (const { a, c, width, kind } of plan.eastCovers) {
    const circle = kind === "round";
    b.seed = circle ? 0 : kind === "stone" ? 1 : 2;
    const vertex = (u: number, v: number) => {
      const [x, z] = toWorld(axis, a + (u * width) / 2, c + (v * width) / 2);
      return b.vertex([x, a < 0.3 ? 0.024 : 0, z], [0, 1, 0], u, v);
    };
    const center = vertex(0, 0);
    const rim = circle
      ? Array.from({ length: 32 }, (_, i) => {
          const t = (i * Math.PI) / 16;
          return vertex(Math.cos(t), Math.sin(t));
        })
      : [vertex(-1, -1), vertex(1, -1), vertex(1, 1), vertex(-1, 1)];
    rim.forEach((p, i) => b.tri(center, rim[(i + 1) % rim.length], p));
  }
  const material = pilotMaterial({
    key: "MP2-service-lids",
    surface: `
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float d=vPSeed<.5 ? length(uv) : max(abs(uv.x),abs(uv.y));
  float fw=max(.001,pfwidth(uv));
  float band=1.-smoothstep(.014,.014+fw,abs(d-.91));
  vec2 tread=abs(fract(7.*vec2(uv.x+uv.y,uv.x-uv.y))-.5);
  float grip=smoothstep(.32,.45,max(tread.x,tread.y))*(1.-smoothstep(.02,.07,fw));
  vec3 face=vPSeed<.5 ? vec3(.135,.085,.07) : vPSeed<1.5 ? vec3(.37,.34,.29) : vec3(.047,.063,.069);
  s.albedo=mix(face,vec3(.11,.105,.092),smoothstep(.94,.96,d));
  s.albedo*=(.84+.22*vnoise(wp*130.)+.15*grip)*(1.-.87*band);
  float hole=length(vec2(abs(uv.x)-.68,uv.y));
  s.albedo*=.15+.85*smoothstep(.035,.045+fw,hole);
  s.rough=.71;
  return s;
}`,
  });
  material.polygonOffset = true;
  material.polygonOffsetFactor = -1;
  material.polygonOffsetUnits = -1;
  const mesh = new Mesh(b.build(), material);
  mesh.receiveShadow = true;
  mesh.name = "MP2-east-covers";
  return mesh;
}
