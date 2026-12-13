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
    leaves: S.leaves("leaves", 0.55),
    bracts: S.leaves("bracts", 0.6),
    fronds: S.leaves("fronds", 0.5),
    bark: S.bark(),
    palmBark: S.bark(new THREE.Color(0.24, 0.19, 0.13), "palmbark"),
    pot: S.potClay(),
    ceramicBlue: S.ceramic(null, new THREE.Color(0.55, 0.62, 0.78), "ceramicBlue"),
    ceramicWhite: S.ceramic(null, new THREE.Color(0.8, 0.8, 0.76), "ceramicWhite"),
    coping: S.coping(),
    steel: S.steel(),
    water: S.water(),
    poolTile: S.poolTile(),
    fenceGlass: S.fenceGlass(),
    awning: S.awning(),
    lantern: S.lanternGlass(7),
    lanternPane: S.lanternPane(),
    bulb: S.lanternGlass(55),
    foliageCore: S.cloth(new THREE.Color(0.045, 0.1, 0.035), "foliagecore"),
    lawn: S.cloth(new THREE.Color(0.05, 0.11, 0.03), "lawncolour"),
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
