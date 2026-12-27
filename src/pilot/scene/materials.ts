import { pilotMaterial } from "../render/materials/common";
import { poolMask, poolLookup } from "./poolPlan";
import { RAMP, RISERS } from "./site";
import * as THREE from "three";
import * as S from "../render/materials/surfaces";

/** Every material in the pilot, created once and shared. */
export function makeMats() {
  return {
    stucco: S.stucco(),
    stuccoWarm: S.stucco(new THREE.Color(1.0, 0.97, 0.92), "stuccoWarm"),
    painted: S.paintedWhite(),
    glass: S.glass(),
    timber: S.timber(new THREE.Color(0.3, 0.15, 0.07), "timber"),
    timberDark: S.timber(new THREE.Color(0.16, 0.085, 0.045), "timberDark"),
    timberBench: S.timber(new THREE.Color(0.11, 0.07, 0.045), "timberBench"),
    ironGreen: S.iron(new THREE.Color(0.035, 0.085, 0.055), "ironGreen"),
    ironBlack: S.iron(new THREE.Color(0.018, 0.018, 0.02), "ironBlack"),
    terracotta: S.terracotta(),
    rubber: S.rubberRamp(),
    roof: S.roofTiles(),
    leaves: S.leaves("leaves", 0.72),
    bracts: S.leaves("bracts", 0.6),
    fronds: S.leaves("fronds", 0.5),
    bark: S.bark(),
    palmBark: S.bark(new THREE.Color(0.24, 0.19, 0.13), "palmbark"),
    pot: S.potClay(),
    ceramicBlue: S.ceramic(null, new THREE.Color(0.55, 0.62, 0.78), "ceramicBlue"),
    ceramicWhite: S.ceramic(null, new THREE.Color(0.8, 0.8, 0.76), "ceramicWhite"),
    coping: S.coping(),
    steel: S.steel(),
    poolTile: S.poolTile(),
    awning: S.awning(),
    lantern: S.lanternGlass(7),
    lanternPane: S.lanternPane(),
    bulb: S.lanternGlass(55),
    foliageCore: S.foliageInterior(),
    brass: S.brass(),
    lawnLime: pilotMaterial({
      key: "elena-rim",
      surface: `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = vnoise(wp*185.);
  float mottling = fbm2(wp.xz*13.+wp.y*5.);
  float stain = (1.-smoothstep(.015,.095,uv.y+.025*(mottling-.5)))*(1.-max(0.,wn.y));
  float chips = smoothstep(.65,.83,.7*grain+.3*mottling);
  float dirt = smoothstep(.49,.73,mottling+.24*(grain-.5))*(1.-smoothstep(.02,.082,uv.y));
  s.albedo = mix(vec3(.88,.835,.75),vec3(.32,.265,.19),min(1.,.78*stain+chips*.38+.54*dirt))
             *(.8+.22*mottling+.14*grain);
  s.rough=.91;
  s.height=.00075*grain+.0011*mottling-.001*chips;
  return s;
}`,
    }),
    junctionStone: pilotMaterial({
      key: "elena-aggregate",
      surface: S.RISE_PLASTER + `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${RAMP.ox},${RAMP.oz});
  vec2 axis = vec2(${RAMP.ax},${RAMP.az});
  float across = dot(offset,vec2(-axis.y,axis.x));
  float course = floor(wp.y*5.+.5);
  float station = course < 1.5 ? ${RISERS[0]} : (course < 2.5 ? ${RISERS[1]} : ${RISERS[2]});
  float depth = dot(offset,axis)-station;
  float top = .2*course+.004-wp.y;
  if (course >= 1. && course <= 3. && top > -.001 && top < .048
      && across > .009 && across < .781 && depth > -.017 && depth < .096) {
    // Only the upward face exposes the aggregate. The vertical lip
    // carries the same cream render as the riser directly below it.
    if (abs(wn.y) < .1) return risePlaster(across,.204-top,course,footprint);
    // Filter the finer grains before they become isolated bright pixels.
    float fleck = (vnoise(wp*490.)-.5)*(1.-smoothstep(.0009,.0027,footprint));
    float chip = (vnoise(wp*145.)-.5)*(1.-smoothstep(.003,.009,footprint));
    float mottling = vnoise(wp*19.);
    float gravel = (vnoise(wp*79.)-.5)*(1.-smoothstep(.005,.016,footprint));
    float edge = length(vec2(depth+.016,top));
    float wear = (1.-smoothstep(.003,.022,edge))*(.52+.48*mottling);
    float joint = min(across-.01,.78-across);
    float contact = 1.-smoothstep(0.,.035,min(joint,.047-top));
    s.albedo = vec3(.51,.46,.38)*(.87+.26*mottling+.61*gravel+.54*chip+.44*fleck);
    s.albedo *= 1.+.13*wear-.16*contact;
    s.rough = .88-.16*wear;
    s.height = .00022*fleck+.00036*chip+.00054*gravel;
    return s;
  }
  float grit = vnoise(wp*410.);
  float stone = smoothstep(.20,.66,vnoise(wp*295.));
  // IMG_2328/2539/2540. Filter only the two pebbled lid tops.
  // The fine grains average .499 and .622 after the stone threshold.
  // Retain a little larger-scale variation as the fine chips disappear.
  float lidTone = 1.;
  float bay = min(abs(across+.535),abs(across+.175));
  if (wn.y>.99 && abs(wp.y-.006)<.0001 && abs(dot(offset,axis)+.84)<.1641 && bay<.1641) {
    // IMG_2328. Save the broad binder variation for distant views.
    // At arm's length the aggregate itself carries the contrast.
    float distant = mix(.06,1.,smoothstep(.018,.036,footprint));
    float patchiness = (vnoise(wp*16.)-.5)*(1.-smoothstep(.026,.090,footprint))*distant;
    // Staining inside the iron. Spread the same falloff over a wider
    // strip at grazing angles, preserving its integrated darkness.
    float inset = .164-max(bay,abs(dot(offset,axis)+.84));
    float width = .016+.20*footprint;
    float stain = (1.-smoothstep(0.,width,inset))*.011/width;
    lidTone = (.78+.67*patchiness)*(1.-stain);
    grit = mix(grit,.499,smoothstep(.001,.005,footprint));
    // Provisional 6, 13 and 23 mm grain clusters, fixed in world space.
    // Overlap the fades to avoid a flat band between successive scales.
    float fineFade = smoothstep(.004,.011,footprint);
    float chipFade = smoothstep(.012,.024,footprint);
    float fine = smoothstep(.20,.66,vnoise(wp*166.))-.622;
    float chips = smoothstep(.20,.66,vnoise(wp*76.))-.622;
    float pebbles = (smoothstep(.20,.66,vnoise(wp*43.))-.622)*(1.-smoothstep(.011,.041,footprint));
    float filtered = .622+.86*(1.-fineFade*fineFade)*fine
      +fineFade*(1.-chipFade*chipFade)*chips+chipFade*pebbles;
    stone = mix(stone,clamp(filtered,0.,1.),smoothstep(.0015,.005,footprint));
  }
  s.albedo = mix(vec3(.138,.127,.11),vec3(.66,.64,.58),stone)*(.82+.40*grit)*lidTone;
  s.rough=.94;
  s.height=.001*(grit+stone);
  return s;
}`,
    }),
    lawn: pilotMaterial({
      key: "elena-turf",
      uniforms: { uPoolPlan: { value: poolMask() } },
      surface: `
${poolLookup}
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  // D2's sightline skirts sit 4 cm above the water behind the ground.
  // The red mask stops short of the wall to support the bullnose at
  // grade. Below it that 27.5 mm overlap leaves grass inside the basin.
  // Cut the hidden turf back under the North rim only.
  if (abs(wp.y + 0.12) < 0.001) {
    bool middle = wp.z > 82.;
    vec3 plan = readPool(wp.xz, middle);
    if (plan.r > .5 || (!middle && plan.b > .33)) discard;
  }
  PS s = newPS();
  float pixel = length(fwidth(wp.xz));
  float grain = vnoise2(wp.xz * 138.);
  float dry = smoothstep(0.36,0.77,fbm2(wp.xz*1.24)+0.15*(grain-0.52));
  s.albedo = mix(vec3(0.095,0.175,0.042),vec3(0.30,0.235,0.087),dry)*(0.68+0.58*grain);
  s.rough=0.94;
  s.height=grain*0.003;
  // IMG_2342, 2511 and 2286. Lawn 1 is the near side of the door
  // path. Measure from junction-pollarded-1 along and across its turf.
  vec2 root = wp.xz-vec2(-154.30,59.95);
  vec2 p = vec2(dot(root,vec2(.47,.883)),dot(root,vec2(.883,-.47)));
  if (abs(wp.y-.098)<.001 && p.x>-.5 && p.x<9.9 && p.y> -3.6 && p.y<1.6) {
    // Keep fine turf relief between the sparse tufts. Warm only the
    // existing dry patches and darken the soil at the standard's foot.
    s.albedo *= 1.+vec3(.072,-.024,.055)*dry;
    // IMG_2342. Close to the channel, breaks of straw and bare earth
    // interrupt the green. Filter the cut ends at walking distance.
    float patchWeight = 1.-smoothstep(1.35,2.95,length(root));
    if (patchWeight>0.) {
      float clump = vnoise2(p*9.3+.34);
      float straw = (vnoise2(p*vec2(41.,69.))-.5)*(1.-smoothstep(.009,.035,pixel));
      float broken = smoothstep(.29,.72,.34*dry+.54*clump+.42*straw);
      vec3 stubble = mix(vec3(.10,.081,.045),vec3(.34,.218,.104),clump);
      vec3 cut = mix(s.albedo,stubble,.19+.57*broken);
      s.albedo = mix(s.albedo,cut*(1.+.85*straw),patchWeight);
      s.height += .0021*straw*patchWeight;
    }
    float contact = 1.-smoothstep(.084,.235,length(root)+.035*(dry-.5));
    s.albedo = mix(s.albedo,vec3(.060,.043,.026),.72*contact);
  }
  return s;
}`,
    }),
    cushion: S.cloth(new THREE.Color(0.72, 0.68, 0.6), "cushion"),
    lounger: S.cloth(new THREE.Color(0.75, 0.74, 0.72), "loungerframe"),
    lifeRing: S.cloth(new THREE.Color(0.75, 0.12, 0.06), "lifering"),
    lifeRingWhite: S.cloth(new THREE.Color(0.8, 0.8, 0.78), "liferingw"),
    soil: S.cloth(new THREE.Color(0.12, 0.08, 0.05), "soil"),
    timberGreen: S.timber(new THREE.Color(0.035, 0.11, 0.06), "timberGreen"),
    coir: S.coir(),
    hose: S.cloth(new THREE.Color(0.03, 0.22, 0.06), "hose"),
    soilMound: S.soilMound(),
  };
}

export type Mats = ReturnType<typeof makeMats>;
