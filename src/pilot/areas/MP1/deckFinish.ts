import { middle } from "../../scene/poolPlan";

// IMG_2332 and IMG_2195 show fine transverse cuts, not a running bond.
// Estimate the spacing on the registered outer curve. Each cut follows its
// local inward normal. The existing deck mask clips it at the water and lawn.
const count = 30;
const { deck, centre } = middle;
const station = (i: number) => deck[Math.round((((i + count) % count) / count) * deck.length) % deck.length];
const cuts = Array.from({ length: count }, (_, i) => {
  const [x, z] = station(i);
  const a = station(i - 1), b = station(i + 1);
  const dx = b[0] - a[0], dz = b[1] - a[1];
  const span = Math.hypot(dx, dz);
  return `vec4(${[x, z, dx / span, dz / span].map((v) => v.toFixed(6)).join(",")})`;
});

// The ring starts due north and is sampled clockwise at equal angles.
// The longest cut (east indentation) spans less than two stations in
// azimuth. Limit the search to five neighbours, including across the wrap.
export const deckFinish = /* glsl */ `
      const vec4 cuts[${count}] = vec4[${count}](${cuts.join(",")});
      vec2 localDeck = p - vec2(${centre.join(",")});
      float angle = atan(localDeck.x, -localDeck.y);
      int station = int(floor(angle * ${count / (2 * Math.PI)} + .5)) + ${count};
      float gap = 1.;
      for (int j = -2; j <= 2; ++j) {
        vec4 cut = cuts[(station + j) % ${count}];
        gap = min(gap, abs(dot(p - cut.xy, cut.zw)));
      }
      float pixel = max(.001, g_fw);
      float joint = (1. - smoothstep(.0006, .0018 + .55 * pixel, gap)) * min(1., .004 / pixel);
      float wash = fbm2(localDeck * 1.6) - .5;
      float sand = (vnoise2(p * 46.) - .5) * resolved(.025);
      float grit = (vnoise2(p * 158.) - .5) * resolved(.009);
      float pores = smoothstep(.26, .49, grit + .25 * sand);
      c = vec3(.88, .795, .644) * (1. + .12 * wash + .08 * sand + .14 * grit - .20 * pores);
      c *= 1. - .62 * joint;
      rough = .76 + .08 * pores + .09 * joint;
      h = .001 * wash + .00035 * sand + .0003 * grit - .0006 * pores - .0012 * joint;
`;
