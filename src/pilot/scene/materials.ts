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
      surface: `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. Keep the two flush lids and the E1 aggregate unchanged.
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
    // Filter the finer grains before they become isolated bright pixels.
    float fleck = (vnoise(wp*490.)-.5)*(1.-smoothstep(.0009,.0027,footprint));
    float chip = (vnoise(wp*145.)-.5)*(1.-smoothstep(.003,.009,footprint));
    float mottling = vnoise(wp*19.);
    float edge = length(vec2(depth+.016,top));
    float wear = (1.-smoothstep(.003,.022,edge))*(.52+.48*mottling);
    float joint = min(across-.01,.78-across);
    float contact = 1.-smoothstep(0.,.035,min(joint,.047-top));
    s.albedo = vec3(.51,.45,.365)*(.91+.18*mottling+.34*chip+.42*fleck);
    s.albedo *= 1.+.13*wear-.16*contact;
    s.rough = .88-.16*wear;
    s.height = .00022*fleck+.00036*chip;
    return s;
  }
  float grit = vnoise(wp*410.);
  float stone = smoothstep(.20,.66,vnoise(wp*295.));
  s.albedo = mix(vec3(.138,.127,.11),vec3(.66,.64,.58),stone)*(.82+.40*grit);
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
  // Respect the same hole as the ground until #389 trims the skirts.
  if (abs(wp.y + 0.12) < 0.001 && readPool(wp.xz, wp.z > 82.0).r > 0.5) discard;
  PS s = newPS();
  float grain = vnoise2(wp.xz * 138.);
  // IMG_2342, 2511 and 2286. Lawn 1 is the near side of the door
  // path. Measure from junction-pollarded-1 along and across its turf.
  vec2 root = wp.xz-vec2(-154.30,59.95);
  vec2 p = vec2(dot(root,vec2(.47,.883)),dot(root,vec2(.883,-.47)));
  float footprint = pfwidth(wp.xz);
  if (abs(wp.y-.098)<.001 && p.x>-.5 && p.x<9.9 && p.y> -3.6 && p.y<1.6) {
    // Replace the four noise octaves here with uneven drying and two
    // crossing directions of short straw. Filter the tips at distance.
    float verge = vnoise2(p*1.46);
    float clump = vnoise2(p*8.7);
    float dry = smoothstep(.28,.69,.57*verge+.43*clump);
    float detail = 1.-smoothstep(.004,.014,footprint);
    float blade = vnoise2(p*vec2(42.,169.));
    float crossBlade = vnoise2(vec2(p.x+p.y,p.y-p.x)*vec2(113.,32.));
    float tips = mix(blade,crossBlade,smoothstep(.23,.74,clump));
    float straw = mix(.24,smoothstep(.50,.81,tips),detail);
    vec3 grass = mix(vec3(.108,.185,.047),vec3(.32,.211,.108),dry);
    grass = mix(grass,vec3(.56,.436,.218),straw*(.29+.43*dry));
    float contact = 1.-smoothstep(.084,.235,length(root)+.045*(clump-.5));
    s.albedo = mix(grass,vec3(.06,.042,.023),.82*contact)
      *(1.+.68*(grain-.5)*detail+.27*(clump-.5));
    s.rough = .94;
    s.height = detail*(.0016*grain+.0013*tips);
    return s;
  }
  float dry = smoothstep(0.36,0.77,fbm2(wp.xz*1.24)+0.15*(grain-0.52));
  s.albedo = mix(vec3(0.095,0.175,0.042),vec3(0.30,0.235,0.087),dry)*(0.68+0.58*grain);
  s.rough=0.94;
  s.height=grain*0.003;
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
