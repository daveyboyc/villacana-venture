import * as THREE from "three";
import { pilotMaterial } from "./common";

/**
 * Procedural PBR surfaces for the pilot. Every map (albedo, height for the derivative bump, roughness, AO,
 * clear coat) is computed in the fragment shader from world position, so nothing is downloaded and nothing tiles.
 * Colours are linear and matched by eye to the reference photos (IMG_2520, 2540, 2541, 2544, 2461, 2967, 2204).
 */

const WALL_UV = /* glsl */ `
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;

/** Lime-washed stucco: trowel undulation, grit, repaint patches, splash band at the foot, run-off under sills. */
export function stucco(tint = new THREE.Color(1, 1, 1), key = "stucco"): THREE.MeshStandardMaterial {
  return pilotMaterial({
    key,
    uniforms: { uTint: { value: tint } },
    surface: WALL_UV + /* glsl */ `
uniform vec3 uTint;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = wallUV(wp, wn);
  float big = fbm2(q * 0.33 + vPSeed * 17.0);
  float mid = fbm2(q * 2.1 + 5.0);
  float fine = vnoise2(q * 41.0);
  float trowel = fbm2(vec2(q.x * 0.9 + q.y * 0.4, q.y * 1.6) + 2.0);
  vec3 base = vec3(0.885, 0.875, 0.85) * uTint;
  base *= 0.96 + 0.06 * big;
  float patchy = smoothstep(0.56, 0.6, fbm2(q * 0.55 + 3.1 + vPSeed * 3.0));
  base *= mix(1.0, 1.025, patchy);
  float vert = step(abs(wn.y), 0.7);
  // rising damp: warm ochre tide mark at the foot with a darker splash band
  float footN = fbm2(vec2(q.x * 1.3, 0.0) + 9.0);
  float foot = 1.0 - smoothstep(0.02, 0.38 + 0.3 * footN, wp.y);
  float tide = smoothstep(0.05, 0.0, abs(wp.y - (0.38 + 0.3 * footN))) * 0.5;
  base = mix(base, vec3(0.6, 0.48, 0.32), (foot * 0.5 + tide * 0.35) * vert);
  base = mix(base, base * 0.7, (1.0 - smoothstep(0.0, 0.1, wp.y)) * vert * 0.6);
  // run-off streaks (ochre) under sills and copings
  float streakN = vnoise2(vec2(q.x * 4.1, q.y * 0.25 + vPSeed * 3.0));
  float streak = smoothstep(0.7, 0.95, streakN) * smoothstep(0.5, 2.6, wp.y) * vert;
  base = mix(base, base * vec3(0.84, 0.76, 0.62), streak * 0.4);
  // hairline cracks
  float cn = fbm2(q * 1.4 + 2.0);
  float crack = smoothstep(0.006, 0.0, abs(cn - 0.5)) * smoothstep(0.6, 0.7, fbm2(q * 0.7 + 7.0));
  base *= 1.0 - crack * 0.5;
  s.albedo = base;
  s.rough = 0.88 - 0.08 * patchy - 0.05 * trowel;
  s.height = trowel * 0.006 + mid * 0.004 + fine * 0.0008 + fbm2(q * 9.0) * 0.0018 - crack * 0.0016 - foot * 0.001 * fine;
  return s;
}`,
  });
}

/** White painted masonry: kerbs, nosings, planters, copings. */
export function paintedWhite(): THREE.MeshStandardMaterial {
  return pilotMaterial({
    key: "painted",
    surface: WALL_UV + /* glsl */ `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = wallUV(wp, wn);
  float n = fbm2(q * 3.0);
  float scuff = smoothstep(0.62, 0.8, fbm2(q * 7.0 + 4.0));
  vec3 c = vec3(0.82, 0.81, 0.78) * (0.95 + 0.07 * n);
  c = mix(c, vec3(0.5, 0.46, 0.42), scuff * 0.35);
  float foot = 1.0 - smoothstep(0.0, 0.08, wp.y);
  c = mix(c, c * vec3(0.7, 0.66, 0.6), foot * 0.6);
  s.albedo = c;
  s.rough = 0.72;
  s.height = vnoise2(q * 30.0) * 0.0008 + n * 0.001;
  return s;
}`,
  });
}

const TERRACOTTA_GLSL = /* glsl */ `
vec3 terracottaTile(vec2 p, float tsz, float salt, out float rough, out float h){
  Tile t = tileLattice(p, vec2(tsz), 0.0);
  float id = hash21(t.id + salt);
  float id2 = hash21(t.id + 17.3 + salt);
  vec3 c = mix(vec3(0.40, 0.155, 0.08), vec3(0.56, 0.24, 0.12), id);
  c *= 0.86 + 0.22 * id2;
  float mott = fbm2(p * 5.5 + id * 10.0);
  c *= 0.82 + 0.34 * mott;
  float chip = smoothstep(0.75, 0.9, vnoise2(p * 30.0 + id * 3.0)) * (1.0 - smoothstep(0.0, 0.02, t.edge));
  float grout = 1.0 - smoothstep(0.0035, 0.0075, t.edge);
  vec3 gc = vec3(0.17, 0.14, 0.11) * (0.85 + 0.2 * vnoise2(p * 40.0));
  c = mix(c, c * 0.72, chip);
  c *= 0.9 + 0.22 * hash21(t.id + 41.0 + salt);
  c = mix(c, gc, grout);
  rough = mix(0.42 + 0.3 * mott, 0.95, grout);
  float pores = vnoise2(p * 95.0);
  h = -grout * 0.0035 + (1.0 - grout) * (0.0012 * pores + 0.0016 * smoothstep(0.0, 0.025, t.edge)) - chip * 0.001;
  return c;
}
vec3 azulejo(vec2 u, float id){
  vec2 a = abs(u);
  float r = length(u);
  float star = smoothstep(0.03, 0.0, abs(max(a.x, a.y) - 0.34)) + smoothstep(0.035, 0.0, abs(a.x + a.y - 0.3 - 0.08 * id));
  float flower = smoothstep(0.16, 0.13, r) * (0.6 + 0.4 * cos(atan(u.y, u.x) * 8.0));
  float m = clamp(star + flower, 0.0, 1.0);
  vec3 blue = mix(vec3(0.03, 0.10, 0.42), vec3(0.06, 0.22, 0.55), id);
  vec3 white = vec3(0.78, 0.78, 0.74);
  vec3 c = mix(white, blue, m);
  c = mix(c, vec3(0.62, 0.42, 0.12), smoothstep(0.07, 0.03, r) * step(0.5, id));
  return c;
}
vec3 octagonDot(vec2 p, out float rough, out float h, out float glaze){
  float tsz = 0.24;
  vec2 q = p / tsz;
  vec2 id = floor(q);
  vec2 f = fract(q) - 0.5;
  vec2 a = abs(f);
  float oct = a.x + a.y;
  float cornerCut = 0.78;
  float isDot = step(cornerCut, oct);
  float edgeOct = min(0.5 - max(a.x, a.y), (cornerCut - oct) * 0.7071) * tsz;
  float hid = hash21(id);
  vec3 c = mix(vec3(0.46, 0.15, 0.06), vec3(0.62, 0.24, 0.10), hid);
  c *= 0.85 + 0.3 * fbm2(p * 7.0 + hid * 9.0);
  vec2 dc = (f - sign(f) * 0.5) / 0.22;
  vec2 dr = vec2(dc.x - dc.y, dc.x + dc.y) * 0.7071;
  float dotEdge = (0.5 - max(abs(dr.x), abs(dr.y))) * tsz * 0.22;
  vec2 cid = id + step(0.0, f);
  vec3 dotc = azulejo(dr, hash21(cid + 3.3));
  float de = isDot > 0.5 ? dotEdge : edgeOct;
  float grout = 1.0 - smoothstep(0.003, 0.007, de);
  c = mix(c, dotc, isDot);
  vec3 gc = vec3(0.16, 0.13, 0.1);
  c = mix(c, gc, grout);
  float wear = fbm2(p * 1.3);
  float sheen = smoothstep(0.55, 0.7, fbm2(p * 0.7 + 4.0));
  rough = mix(mix(0.22 + 0.22 * wear, 0.12, sheen), 0.95, grout);
  glaze = (1.0 - grout) * (0.7 + 0.3 * smoothstep(0.7, 0.3, wear));
  h = -grout * 0.0022 + (1.0 - grout) * 0.0008 * smoothstep(0.0, 0.03, de);
  return c;
}
vec3 pebbles(vec2 p, vec2 lp, out float rough, out float h){
  vec2 q = p / 0.028;
  vec2 i = floor(q);
  float md = 9.0, md2 = 9.0; vec2 mid = vec2(0.0);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(float(x), float(y));
    vec2 o = hash22(i + g) * 0.8 + 0.1;
    vec2 r = g + o - fract(q);
    float d = dot(r, r);
    if (d < md) { md2 = md; md = d; mid = i + g; } else if (d < md2) md2 = d;
  }
  float edge = sqrt(md2) - sqrt(md);
  float rr = length(lp);
  float ring = step(0.5, fract(rr * 4.5 + 0.15 * sin(atan(lp.y, lp.x) * 8.0)));
  float hv = hash21(mid);
  vec3 dark = vec3(0.06, 0.06, 0.065) * (0.8 + 0.4 * hv);
  vec3 pale = vec3(0.62, 0.6, 0.55) * (0.85 + 0.25 * hv);
  vec3 c = mix(dark, pale, ring);
  float mortar = 1.0 - smoothstep(0.05, 0.22, edge);
  c = mix(c, vec3(0.32, 0.30, 0.27), mortar);
  rough = mix(0.45, 0.9, mortar);
  h = (1.0 - mortar) * 0.004 * sqrt(clamp(edge, 0.0, 1.0));
  return c;
}
`;

export interface GroundUniforms {
  uLaneA: { value: THREE.Vector4[] };
  uLaneB: { value: THREE.Vector4[] };
  uRectA: { value: THREE.Vector4[] };
  uRectB: { value: THREE.Vector4[] };
  uRectC: { value: THREE.Vector4[] };
  uMatA: { value: THREE.Vector4[] };
  uPool: { value: THREE.Vector4[] };
  uDeck: { value: THREE.Vector4 };
  uFence: { value: THREE.Vector4 };
}

/**
 * One ground material for the whole site: picks terracotta lane squares, octagon-and-dot glaze, pebble mats,
 * travertine deck or bed soil from the lane / rect tables, so there are no overlapping coplanar floors.
 */
export function groundMaterial(u: GroundUniforms): THREE.MeshStandardMaterial {
  return pilotMaterial({
    key: "ground",
    physical: true,
    uniforms: u as unknown as Record<string, THREE.IUniform>,
    surface: TERRACOTTA_GLSL + /* glsl */ `
uniform vec4 uLaneA[8]; uniform vec4 uLaneB[8];
uniform vec4 uRectA[8]; uniform vec4 uRectB[8]; uniform vec4 uRectC[8];
uniform vec4 uMatA[4];
uniform vec4 uPool[5];
uniform vec4 uDeck;
uniform vec4 uFence;
vec3 lawn(vec2 p, out float rough, out float h){
  float n = fbm2(p * 0.8);
  float blades = vnoise2(p * vec2(160.0, 40.0)) * vnoise2(p * vec2(40.0, 170.0));
  float stripe = step(0.5, fract(p.x / 1.4 + 0.08 * sin(p.y * 0.3)));
  vec3 c = mix(vec3(0.08, 0.17, 0.035), vec3(0.16, 0.29, 0.06), n);
  c *= 0.86 + 0.2 * stripe;
  c *= 0.75 + 0.5 * blades;
  float dry = smoothstep(0.62, 0.8, fbm2(p * 0.35 + 6.0));
  c = mix(c, vec3(0.2, 0.18, 0.07), dry * 0.4);
  rough = 0.92;
  h = blades * 0.004 + n * 0.002;
  return c;
}
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 p = wp.xz;
  if (wp.y < 0.05) { for (int i = 0; i < 5; i++) { if (length(p - uPool[i].xy) < uPool[i].z - 0.04) discard; } }
  float kind = 0.0; vec2 lp = vec2(0.0); float edgeD = 9.0; float hw = 1.0;
  float best = 9.0;
  for (int i = 0; i < 8; i++) {
    if (uLaneB[i].x <= 0.0) continue;
    vec2 a = uLaneA[i].xy, b = uLaneA[i].zw;
    vec2 ab = b - a; float L = length(ab); vec2 d = ab / L;
    float t = clamp(dot(p - a, d), 0.0, L);
    vec2 cp = a + d * t;
    float dist = length(p - cp);
    float m = dist - uLaneB[i].x;
    if (m < best) { best = m; hw = uLaneB[i].x; float side = sign(d.x * (p.y - a.y) - d.y * (p.x - a.x)); lp = vec2(dot(p - a, d) + uLaneB[i].z, side * dist); kind = uLaneB[i].w; edgeD = -m; }
  }
  if (best > 0.0) kind = 0.0;
  for (int i = 0; i < 8; i++) {
    if (uRectC[i].x <= 0.0) continue;
    vec2 q = p - uRectA[i].xy;
    float a = dot(q, uRectA[i].zw);
    float c = dot(q, vec2(-uRectA[i].w, uRectA[i].z));
    if (a >= uRectB[i].x && a <= uRectB[i].y && c >= uRectB[i].z && c <= uRectB[i].w && wp.y > uRectC[i].y - 0.05) {
      kind = uRectC[i].x; lp = vec2(a, c); edgeD = min(min(a - uRectB[i].x, uRectB[i].y - a), min(c - uRectB[i].z, uRectB[i].w - c)); hw = 2.0;
    }
  }
  if (p.x > uDeck.x && p.x < uDeck.y && p.y > uDeck.z && p.y < uDeck.w && kind < 0.5) {
    // pale travertine inside the glass fence (plus a margin), manicured lawn beyond it
    bool inF = p.x > uFence.x - 0.9 && p.x < uFence.y + 0.9 && p.y > uFence.z - 0.9 && p.y < uFence.w + 0.9;
    kind = inF ? 3.0 : 4.0;
  }
  float rough = 0.9, h = 0.0, glaze = 0.0;
  vec3 c;
  if (kind > 0.5 && kind < 1.5) {
    c = terracottaTile(lp, 0.33, 0.0, rough, h);
    float wl = 1.0 - smoothstep(0.1, hw * 0.8, abs(lp.y));
    c *= mix(0.86, 1.06, wl);
    rough -= 0.12 * wl;
    float damp = (1.0 - smoothstep(0.0, 0.16, edgeD)) * smoothstep(0.35, 0.65, fbm2(p * 1.5));
    c *= 1.0 - 0.3 * damp;
    rough -= 0.25 * damp;
  } else if (kind > 1.5 && kind < 2.5) {
    c = octagonDot(lp, rough, h, glaze);
    if (edgeD < 0.26 && hw > 1.5) {
      // border: a row of blue-and-white azulejos set in from the wall, a terracotta strip at the wall
      vec2 bp = vec2(lp.x, edgeD);
      if (edgeD > 0.05) {
        vec2 tq = vec2(lp.x / 0.2, (edgeD - 0.05) / 0.2);
        vec2 tid = floor(tq);
        vec2 tf = fract(tq) - 0.5;
        vec3 az = azulejo(tf, step(0.5, hash21(tid + 7.0)));
        float te = min(0.5 - abs(tf.x), 0.5 - abs(tf.y)) * 0.2;
        float g2 = 1.0 - smoothstep(0.002, 0.005, te);
        c = mix(az, vec3(0.16, 0.13, 0.1), g2);
        rough = mix(0.1 + 0.1 * fbm2(lp * 3.0), 0.9, g2);
        glaze = 1.0 - g2;
        h = -g2 * 0.003;
      } else {
        float r2, h2; c = terracottaTile(bp * 2.0, 0.2, 9.0, r2, h2) * 0.8; rough = r2; h = h2; glaze = 0.3;
      }
    }
  } else if (kind > 2.5 && kind < 3.5) {
    Tile t = tileLattice(p, vec2(0.6, 0.6), 0.5);
    float id = hash21(t.id + 4.0);
    float vein = smoothstep(0.03, 0.0, abs(fbm2(vec2(p.x * 3.0 + id * 7.0, p.y * 0.6)) - 0.5));
    c = vec3(0.86, 0.8, 0.68) * (0.92 + 0.12 * id) * (0.93 + 0.12 * fbm2(p * 3.0 + id * 5.0));
    c = mix(c, vec3(0.72, 0.62, 0.48), vein * 0.35);
    float pit = smoothstep(0.74, 0.8, vnoise2(p * 60.0));
    c *= 1.0 - pit * 0.3;
    float grout = 1.0 - smoothstep(0.0025, 0.005, t.edge);
    c = mix(c, vec3(0.42, 0.38, 0.32), grout);
    rough = mix(0.55 - 0.1 * id, 0.9, grout);
    h = -grout * 0.0035 - pit * 0.0009 + vnoise2(p * 25.0) * 0.0006;
  } else if (kind > 3.5) {
    c = lawn(p, rough, h);
  } else {
    float n = fbm2(p * 3.5);
    c = vec3(0.15, 0.10, 0.065) * (0.7 + 0.6 * n);
    float leaf = smoothstep(0.7, 0.78, vnoise2(p * 13.0 + 3.0));
    c = mix(c, vec3(0.32, 0.22, 0.10), leaf * 0.6);
    rough = 0.97;
    h = n * 0.01 + vnoise2(p * 40.0) * 0.003;
  }
  for (int i = 0; i < 4; i++) {
    if (uMatA[i].z <= 0.0) continue;
    vec2 q = p - uMatA[i].xy;
    float ca = cos(uMatA[i].w), sa = sin(uMatA[i].w);
    vec2 m = vec2(ca * q.x + sa * q.y, -sa * q.x + ca * q.y);
    vec2 hlf = vec2(uMatA[i].z, uMatA[i].z * 0.68);
    if (abs(m.x) < hlf.x && abs(m.y) < hlf.y && wp.y > -0.05) {
      float pr, ph; vec3 pc = pebbles(p, m / hlf.y, pr, ph);
      float frame = step(min(hlf.x - abs(m.x), hlf.y - abs(m.y)), 0.06);
      c = mix(pc, vec3(0.70, 0.66, 0.58), frame); rough = mix(pr, 0.8, frame); h = ph; glaze = 0.0;
    }
  }
  if (kind > 0.5 && kind < 2.5) {
    vec2 cell = floor(p / 0.09);
    float hc = hash21(cell);
    float near = 1.0 - smoothstep(0.05, 0.45, edgeD);
    if (hc > 1.0 - 0.10 * near - 0.006) {
      vec2 o = hash22(cell) - 0.5;
      vec2 f = fract(p / 0.09) - 0.5 - o * 0.5;
      float r = length(f * vec2(1.0, 1.6 + hash11(hc * 9.0)));
      float petal = smoothstep(0.2, 0.14, r);
      vec3 pcol = mix(vec3(0.55, 0.03, 0.22), vec3(0.42, 0.10, 0.06), step(0.8, hash11(hc * 3.0)));
      c = mix(c, pcol, petal); rough = mix(rough, 0.6, petal); glaze *= 1.0 - petal; h += petal * 0.0006;
    }
  }
  if (kind > 0.5 && kind < 3.5) {
    // grit and wear in the margins, the odd dry leaf
    float near2 = 1.0 - smoothstep(0.0, 0.3, edgeD);
    float grit = vnoise2(p * 70.0) * fbm2(p * 4.0);
    c = mix(c, c * vec3(0.72, 0.68, 0.62), near2 * smoothstep(0.15, 0.4, grit) * 0.6);
    rough = mix(rough, 0.9, near2 * 0.5);
    vec2 lc = floor(p / 0.23);
    float hl = hash21(lc + 13.1);
    if (hl > 0.985 - 0.05 * near2) {
      vec2 o = hash22(lc + 2.0) - 0.5;
      float ang = hl * 40.0;
      vec2 f = fract(p / 0.23) - 0.5 - o * 0.4;
      f = vec2(cos(ang) * f.x - sin(ang) * f.y, sin(ang) * f.x + cos(ang) * f.y);
      float leafm = smoothstep(0.05, 0.0, length(f * vec2(1.0, 2.6)) - 0.12);
      vec3 lcol = mix(vec3(0.33, 0.2, 0.07), vec3(0.45, 0.32, 0.12), hash11(hl * 7.0));
      c = mix(c, lcol, leafm); rough = mix(rough, 0.85, leafm); glaze *= 1.0 - leafm; h += leafm * 0.0008;
    }
  }
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`,
  });
}

/** Terracotta treads (risers and nosings are painted white). */
export function terracotta(key = "terracotta"): THREE.MeshStandardMaterial {
  return pilotMaterial({
    key,
    surface: TERRACOTTA_GLSL + /* glsl */ `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float r, h;
  vec2 q = abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, vec2(-wn.z, wn.x)), wp.y);
  s.albedo = terracottaTile(q, 0.24, 3.0, r, h);
  s.rough = r; s.height = h;
  return s;
}`,
  });
}

/** Red studded rubber ramp (IMG_2459, IMG_2518). */
export function rubberRamp(): THREE.MeshStandardMaterial {
  return pilotMaterial({
    key: "rubber",
    surface: /* glsl */ `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`,
  });
}

/** Barrel (Roman) roof tiles along eaves and canopies, with lichen. uv: x across the slope, y up the slope (m). */
export function roofTiles(): THREE.MeshStandardMaterial {
  return pilotMaterial({
    key: "roof",
    surface: /* glsl */ `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float w = 0.21;
  float col = floor(uv.x / w);
  float u = fract(uv.x / w);
  float off = hash11(col + 0.5) * 0.3;
  float row = floor(uv.y / 0.36 + off);
  float v = fract(uv.y / 0.36 + off);
  float profile = sin(u * 3.14159);
  float cap = step(0.5, mod(col, 2.0));
  float hp = mix(profile * 0.45, profile, cap);
  float lip = smoothstep(0.85, 1.0, v) * 0.4;
  float id = hash21(vec2(col, row));
  vec3 c = mix(vec3(0.40, 0.16, 0.085), vec3(0.58, 0.28, 0.14), id);
  c *= 0.72 + 0.32 * hp;
  float lichen = smoothstep(0.55, 0.75, fbm2(wp.xz * 2.2 + wp.y));
  c = mix(c, vec3(0.42, 0.40, 0.30), lichen * 0.5);
  s.albedo = c;
  s.rough = 0.72;
  s.height = hp * 0.035 - lip * 0.01;
  s.ao = 0.55 + 0.45 * hp;
  return s;
}`,
  });
}

/** Varnished timber: doors, shutters, benches. */
export function timber(tone = new THREE.Color(0.28, 0.14, 0.07), key = "timber"): THREE.MeshStandardMaterial {
  return pilotMaterial({
    key,
    physical: true,
    uniforms: { uTone: { value: tone } },
    surface: /* glsl */ `
uniform vec3 uTone;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = uv;
  float grain = fbm2(vec2(q.x * 60.0, q.y * 2.5) + vPSeed * 31.0);
  float rings = sin(q.x * 140.0 + grain * 9.0) * 0.5 + 0.5;
  vec3 c = uTone * (0.75 + 0.35 * grain) * (0.9 + 0.12 * rings);
  float bleach = (1.0 - smoothstep(0.0, 0.5, wp.y)) * 0.25 + smoothstep(0.6, 0.85, fbm2(q * 3.0)) * 0.15;
  c = mix(c, c * 1.6 + 0.04, bleach);
  s.albedo = c;
  s.rough = 0.48 + 0.2 * grain;
  s.height = rings * 0.0004 + grain * 0.0008;
  s.clear = 0.35 * (1.0 - bleach);
  s.ccRough = 0.3;
  return s;
}`,
  });
}

/** Painted wrought iron (green grilles, black lanterns and railings) with chips. */
export function iron(colour: THREE.Color, key: string): THREE.MeshStandardMaterial {
  return pilotMaterial({
    key,
    uniforms: { uIron: { value: colour } },
    surface: /* glsl */ `
uniform vec3 uIron;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(wp * 7.0);
  float chip = smoothstep(0.68, 0.74, fbm3(wp * 23.0 + 3.0));
  vec3 c = uIron * (0.8 + 0.4 * n);
  c = mix(c, vec3(0.16, 0.07, 0.035), chip);
  s.albedo = c;
  s.rough = mix(0.42, 0.8, chip);
  s.height = n * 0.0006 - chip * 0.0004;
  return s;
}`,
  });
}

/** Window glass: dark, sharp reflections (the rooms behind are unlit at golden hour). */
export function glass(): THREE.MeshStandardMaterial {
  return pilotMaterial({
    key: "glass",
    physical: true,
    surface: /* glsl */ `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float dirt = fbm3(wp * 4.0);
  s.albedo = vec3(0.025, 0.028, 0.03) + vec3(0.03, 0.025, 0.02) * dirt;
  s.rough = 0.06 + 0.12 * dirt;
  s.clear = 1.0; s.ccRough = 0.03;
  return s;
}`,
  });
}

/** Frameless pool fence glass, transparent with a green edge tint. */
export function fenceGlass(): THREE.MeshStandardMaterial {
  const m = pilotMaterial({
    key: "fenceglass",
    transparent: true,
    surface: /* glsl */ `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec3 V = normalize(cameraPosition - wp);
  float f = pow(1.0 - abs(dot(V, wn)), 4.0);
  s.albedo = vec3(0.5, 0.68, 0.64);
  s.alpha = 0.14 + 0.55 * f;
  s.rough = 0.05;
  return s;
}`,
  });
  m.transparent = true;
  m.depthWrite = false;
  m.side = THREE.DoubleSide;
  return m;
}

/** Foliage: albedo comes from the per-instance colour; thin-leaf translucency and wind sway. */
export function leaves(key = "leaves", rough = 0.55): THREE.MeshStandardMaterial {
  const m = pilotMaterial({
    key,
    translucency: true,
    uniforms: { uLeafRough: { value: rough } },
    vertexBegin: /* glsl */ `
      vPSway = 0.0;
      {
        vec3 ip = vec3(0.0);
        #ifdef USE_INSTANCING
          ip = instanceMatrix[3].xyz;
        #endif
        float ph = dot(ip, vec3(0.7, 0.3, 0.5));
        float gust = 0.6 + 0.4 * sin(uTime * 0.45 + ip.x * 0.05);
        transformed += vec3(sin(uTime * 1.9 + ph * 3.0), sin(uTime * 2.7 + ph * 5.0) * 0.6, cos(uTime * 1.6 + ph * 2.0)) * 0.03 * uWind * gust * (0.3 + abs(position.y) * 2.0);
      }`,
    surface: /* glsl */ `
uniform float uLeafRough;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float vein = smoothstep(0.03, 0.0, abs(uv.x - 0.5)) * 0.25;
  s.albedo = vec3(1.0) * (0.86 + 0.22 * vnoise2(uv * 6.0 + vPSeed * 40.0)) * (1.0 + vein);
  s.rough = uLeafRough;
  s.trans = 0.75;
  s.height = vein * 0.0004;
  return s;
}`,
  });
  m.side = THREE.DoubleSide;
  return m;
}

/** Bark for trunks and branches. */
export function bark(colour = new THREE.Color(0.2, 0.15, 0.11), key = "bark"): THREE.MeshStandardMaterial {
  return pilotMaterial({
    key,
    uniforms: { uBark: { value: colour } },
    surface: /* glsl */ `
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`,
  });
}

/** Unglazed terracotta pots with salt bloom. */
export function potClay(): THREE.MeshStandardMaterial {
  return pilotMaterial({
    key: "pot",
    surface: /* glsl */ `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(wp * 6.0);
  float salt = smoothstep(0.55, 0.8, fbm3(wp * 3.0 + 7.0));
  vec3 c = vec3(0.52, 0.22, 0.11) * (0.8 + 0.35 * n);
  c = mix(c, vec3(0.7, 0.66, 0.6), salt * 0.45);
  s.albedo = c;
  s.rough = 0.85;
  s.height = vnoise(wp * 50.0) * 0.0008;
  return s;
}`,
  });
}

/** Glazed ceramic (blue-and-white pots, sign tiles); an optional canvas map is laid over it as a decal. */
export function ceramic(map: THREE.Texture | null = null, base = new THREE.Color(0.78, 0.78, 0.74), key = "ceramic"): THREE.MeshStandardMaterial {
  return pilotMaterial({
    key,
    physical: true,
    params: map ? { map } : {},
    uniforms: { uCer: { value: base } },
    surface: /* glsl */ `
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`,
  });
}

/** Cream travertine coping and stone trim. */
export function coping(): THREE.MeshStandardMaterial {
  return pilotMaterial({
    key: "coping",
    surface: /* glsl */ `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(wp * 3.0);
  float pit = smoothstep(0.72, 0.8, vnoise(wp * 70.0));
  float vein = smoothstep(0.02, 0.0, abs(fbm3(vec3(wp.x * 2.0, wp.y * 10.0, wp.z * 2.0)) - 0.5));
  vec3 c = vec3(0.78, 0.71, 0.58) * (0.9 + 0.15 * n);
  c *= 1.0 - pit * 0.25 - vein * 0.08;
  s.albedo = c;
  s.rough = 0.6 - 0.1 * n;
  s.height = -pit * 0.001 + n * 0.0015;
  return s;
}`,
  });
}

/** Brushed stainless steel: pool ladders, fence posts. */
export function steel(): THREE.MeshStandardMaterial {
  return pilotMaterial({
    key: "steel",
    surface: /* glsl */ `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`,
  });
}

/** Pool water: refracted mosaic floor with depth absorption, animated caustics and ripple normals. */
export function water(): THREE.MeshStandardMaterial {
  return pilotMaterial({
    key: "water",
    physical: true,
    surface: /* glsl */ `
float caustic(vec2 p, float t){
  vec2 q = p;
  float c = 0.0;
  for (int i = 0; i < 3; i++) {
    q += vec2(sin(q.y * 1.7 + t * 0.9 + float(i)), cos(q.x * 1.5 - t * 0.7 + float(i) * 1.3)) * 0.42;
    c += 0.09 / (0.05 + abs(sin(q.x * 2.1) + sin(q.y * 2.3)));
  }
  return clamp(c * 0.35 - 0.25, 0.0, 2.5);
}
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 p = wp.xz;
  float t = uTime;
  float h = 0.0;
  h += sin(dot(p, vec2(1.3, 0.7)) * 3.1 + t * 1.4) * 0.0035;
  h += sin(dot(p, vec2(-0.6, 1.1)) * 4.7 + t * 1.9) * 0.0025;
  h += sin(dot(p, vec2(0.2, -1.3)) * 8.3 + t * 2.6) * 0.0012;
  h += (fbm2(p * 2.5 + vec2(t * 0.22, t * 0.17)) - 0.5) * 0.012;
  vec3 V = normalize(wp - cameraPosition);
  vec3 R = refract(V, vec3(0.0, 1.0, 0.0), 1.0 / 1.33);
  float depth = 1.05 + 0.55 * smoothstep(3.5, 0.0, length(p - vec2(-177.4, 20.15)));
  vec2 fp = p + R.xz / max(-R.y, 0.25) * depth;
  Tile tt = tileLattice(fp, vec2(0.025), 0.0);
  vec3 tile = mix(vec3(0.42, 0.74, 0.86), vec3(0.62, 0.88, 0.94), hash21(tt.id));
  tile = mix(tile, vec3(0.08, 0.2, 0.55), step(0.985, hash21(tt.id + 9.0)));
  float gr = 1.0 - smoothstep(0.0012, 0.0025, tt.edge);
  tile = mix(tile, vec3(0.8, 0.85, 0.85), gr * 0.35);
  // stepped entry in the north lobe: two white-edged travertine steps, much shallower
  vec2 lobe = vec2(-177.4, 20.15 - 2.45);
  float lr = length(fp - lobe);
  float inLobe = step(fp.y, lobe.y + 0.4);
  float step1 = inLobe * step(lr, 2.6) * step(1.95, lr);
  float step2 = inLobe * step(lr, 1.95) * step(1.35, lr);
  float sedge = inLobe * (smoothstep(0.05, 0.0, abs(lr - 1.95)) + smoothstep(0.05, 0.0, abs(lr - 1.35))) * step(lr, 2.6);
  tile = mix(tile, vec3(0.86, 0.85, 0.8), max(step1, step2) * 0.85);
  tile = mix(tile, vec3(0.95), sedge);
  depth = mix(depth, 0.3, step1);
  depth = mix(depth, 0.6, step2);
  float cs = caustic(fp * 1.6, t);
  vec3 absorb = exp(-vec3(0.55, 0.10, 0.07) * depth * 1.6);
  s.albedo = tile * absorb * (0.65 + 1.1 * cs);
  s.rough = 0.035;
  s.height = h;
  return s;
}`,
  });
}

/** Pool basin mosaic for the visible strip of wall above the water. */
export function poolTile(): THREE.MeshStandardMaterial {
  return pilotMaterial({
    key: "pooltile",
    physical: true,
    surface: /* glsl */ `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = vec2(uv.x, wp.y);
  Tile t = tileLattice(q, vec2(0.025), 0.0);
  vec3 c = mix(vec3(0.38, 0.66, 0.78), vec3(0.55, 0.82, 0.9), hash21(t.id));
  c = mix(c, vec3(0.06, 0.15, 0.45), step(-0.08, wp.y) * step(wp.y, -0.02));
  float gr = 1.0 - smoothstep(0.0012, 0.0024, t.edge);
  c = mix(c, vec3(0.75), gr * 0.5);
  s.albedo = c;
  s.rough = 0.25;
  s.clear = 1.0; s.ccRough = 0.05;
  s.height = -gr * 0.0008;
  return s;
}`,
  });
}

/** Warm emissive lantern glass (lit at dusk). */
export function lanternGlass(strength = 6): THREE.MeshStandardMaterial {
  return pilotMaterial({
    key: "lanternglass",
    uniforms: { uGlow: { value: strength } },
    surface: /* glsl */ `
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`,
  });
}

/** Amber lantern glass: see-through so the bulb shows, with a faint warm glow of its own. */
export function lanternPane(): THREE.MeshStandardMaterial {
  const m = pilotMaterial({
    key: "lanternpane",
    transparent: true,
    surface: /* glsl */ `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec3 V = normalize(cameraPosition - wp);
  float f = pow(1.0 - abs(dot(V, wn)), 3.0);
  float seed = fbm3(wp * 30.0);
  s.albedo = vec3(0.9, 0.62, 0.3);
  s.alpha = 0.28 + 0.4 * f + 0.1 * seed;
  s.rough = 0.12;
  s.emissive = vec3(1.0, 0.55, 0.22) * (0.9 + 0.5 * seed) * (0.96 + 0.04 * sin(uTime * 9.0));
  return s;
}`,
  });
  m.transparent = true;
  m.depthWrite = false;
  m.side = THREE.DoubleSide;
  return m;
}

/** Woven canvas (lounger cushions) and plain painted colours. */
export function cloth(colour: THREE.Color, key: string): THREE.MeshStandardMaterial {
  return pilotMaterial({
    key,
    uniforms: { uCloth: { value: colour } },
    surface: /* glsl */ `
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`,
  });
}
