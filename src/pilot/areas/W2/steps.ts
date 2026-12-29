import { Group, Mesh } from "three";
import sw from "../../../../data/middle_pool_steps.json";
import { pilotMaterial } from "../../render/materials/common";
import type { Mats } from "../../scene/materials";
import { EVA } from "../../scene/site";
import { MeshBuilder } from "../../util/mesh";

// Only the leading 51 mm replace the upper-lane material. Retain all
// three surveyed breaks, including the shared edge at cross +0.02.
export const nose = 0.051;

export function evaSteps(m: Mats) {
  const group = new Group();
  group.name = "Eva-steps";
  group.position.set(EVA.ox, 0, EVA.oz);
  group.rotation.y = Math.atan2(-EVA.az, EVA.ax);
  const body = new MeshBuilder(),
    stone = new MeshBuilder();
  const [l, r] = sw.across;
  sw.risers.forEach((a, i) => {
    const end = sw.risers[i + 1] ?? sw.end;
    const h = (0.5 * (i + 1)) / sw.risers.length;
    const seat = h - nose;
    body.box(a, 0, l, end, seat, r);
    // The continuation is capped by the existing world-space flagstones.
    stone.box(a, seat, l, a + nose, h, r);
    stone.quad([a + nose, seat, l], [a + nose, h, l], [end, h, l], [end, seat, l]);
    stone.quad([end, seat, r], [end, h, r], [a + nose, h, r], [a + nose, seat, r]);
    stone.quad([end, seat, l], [end, h, l], [end, h, r], [end, seat, r]);
  });
  // Exposed outside cheek and the short inside return before the first riser.
  function cheek(c: number, run: number, side: number) {
    const v = (x: number, y: number) => body.vertex([x, y, c], [0, 0, side], x, y);
    const a = v(0, 0),
      b = v(run, 0),
      d = v(run, (0.5 * run) / sw.end);
    body.tri(a, side > 0 ? b : d, side > 0 ? d : b);
  }
  cheek(-0.64, sw.end, -1);
  cheek(l, sw.risers[0], 1);
  // Close the wider landing shoulders back to the deck.
  for (const [left, right] of [
    [-1.05, -0.64],
    [r, 1.05],
  ]) {
    body.quad([sw.end, 0, left], [sw.end, 0, right], [sw.end, 0.5, right], [sw.end, 0.5, left]);
  }
  const rock = pilotMaterial({
    key: "eva-stone",
    surface: `
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  float grit=vnoise2(uv*180.);
  float patchy=fbm2(uv*18.);
  float chips=smoothstep(.57,.8,vnoise2(uv*64.)+.12*grit);
  s.albedo=mix(vec3(.105,.098,.083),vec3(.50,.464,.39),patchy)*(.65+.54*grit);
  s.albedo*=1.-.46*chips;
  s.height=.003*patchy+.001*grit-.003*chips;
  s.rough=.92;
  return s;
}`,
  });
  for (const mesh of [new Mesh(body.build(), m.painted), new Mesh(stone.build(), rock)]) {
    mesh.name = mesh.material === rock ? "Eva-stone" : "Eva-risers";
    mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
  }
  return group;
}
