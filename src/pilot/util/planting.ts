import { Vector3 as Vec } from "three";
import type { Rng } from "./rng";

const radial = (a: number, d: number, h: number) => new Vec(d * Math.cos(a), h, d * Math.sin(a));
type Stem = (a: Vec, b: Vec, base: number, end: number, sides?: number) => void;
type Blade = (
  root: Vec,
  angle: number,
  length: number,
  width: number,
  rise: number,
  sag: number,
  tint: number,
) => void;

// Stem tips are shared verbatim with the next branch and its leaf fan.
export function plantSprays(rng: Rng, density: number, stem: Stem, blade: Blade) {
  function spray(base: Vec, tip: Vec, flower: number) {
    stem(base, tip, 0.005, 0.0015, 3);
    const hue = rng() * 0.5;
    for (let j = 0; j < 11; j++) {
      const a = j * 2.4 + tip.x * 0.9;
      // Keep terminal leaves and branch locations stable at every quality.
      const visible = j % 2 === 0 || density >= 0.75;
      const length = 0.06 + rng() * 0.085,
        width = 0.023 + rng() * 0.025;
      const rise = 0.035 + rng() * 0.086,
        sag = 0.045 + rng() * 0.075;
      const tint = hue + 0.18 * rng();
      if (visible) blade(base.clone().lerp(tip, j / 10), a, length, width, rise, sag, tint);
    }
    if (flower && rng() < 0.34)
      for (let k = 0; k < 6; k++) blade(tip, k * 1.047, 0.044, 0.03, 0.055 + rng() * 0.029, 0.025, flower);
  }
  function shrub(root: Vec, s: number, h: number, r: number, flower = 0) {
    for (let i = 0; i < 8; i++) {
      const a = i * 2.4 + s;
      const fork = root.clone().add(radial(a, r * 0.58, h * (0.34 + rng() * 0.31)));
      stem(root, fork, 0.017, 0.006, 5);
      for (let j = 0; j < 5; j++) {
        const t = a + j * 0.91 - 1.82;
        const end = fork.clone().add(radial(t, r * (0.34 + rng() * 0.45), h * (0.08 + rng() * 0.35)));
        spray(fork, end, flower);
      }
    }
  }
  function climber(root: Vec, fork: Vec, crown: Vec, flower: number) {
    stem(root, fork, 0.026, 0.017);
    stem(fork, crown, 0.018, 0.009);
    for (let j = 0; j < 8; j++) {
      const a = crown.clone().lerp(fork, rng() ** 2);
      const c = a.clone().add(radial(2.4 * j, 0.19 + rng() * 0.24, rng() * 0.45 - 0.12));
      stem(a, c, 0.009, 0.004, 4);
      for (let t = 0; t < 4; t++)
        spray(c, c.clone().add(radial(t * 1.57, 0.12 + rng() * 0.15, rng() * 0.43 - 0.22)), flower);
    }
  }
  function tree(root: Vec, crotch: Vec, leaders: readonly Vec[]) {
    stem(root, crotch, 0.133, 0.085, 9);
    for (const p of leaders) stem(crotch, p, 0.078, 0.051, 9);
    for (let j = 0; j < 13; j++) {
      const base = leaders[j % leaders.length];
      const elbow = base.clone().add(radial(j * 2.4, 0.23 + rng() * 0.23, 0.04 + rng() * 0.2));
      const tip = elbow.clone().add(radial(j * 2.4 + 0.38, 0.39 + rng() * 0.64, 0.11 + rng() * 0.84));
      stem(base, elbow, 0.042, 0.03);
      stem(elbow, tip, 0.03, 0.013);
      for (let k = 0; k < 12; k++) {
        const twig = tip.clone().add(radial(k * 2.4, 0.52, rng() * 0.83 - 0.31));
        stem(tip, twig, 0.014, 0.004, 4);
        for (let n = 0; n < 6; n++) spray(twig, twig.clone().add(radial(n, 0.28, rng() * 0.55 - 0.26)), 0);
      }
    }
  }
  return { climber, shrub, tree };
}
