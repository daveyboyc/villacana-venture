/**
 * Procedural Web Audio soundscape, no samples: cicadas, birdsong, breeze, distant sea, pool lap, surface-aware
 * footsteps, with two procedural convolution reverbs (passage and open court) cross-faded by where you stand.
 */
import type { Surface } from "../scene/world";

type Emitter = { x: number; z: number; kind: string };

function noiseBuffer(ctx: AudioContext, seconds: number, pink = false): AudioBuffer {
  const len = Math.floor(ctx.sampleRate * seconds);
  const b = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = b.getChannelData(ch);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      if (pink) {
        b0 = 0.99765 * b0 + w * 0.099;
        b1 = 0.963 * b1 + w * 0.2965;
        b2 = 0.57 * b2 + w * 1.0526;
        d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.18;
      } else d[i] = w;
    }
  }
  return b;
}

/** Bake a shoe landing on unglazed clay. The two contacts share the tile's
 * short, uneven resonances. Only the softer sole drags across the grain. */
function terracotta(ctx: AudioContext, noise: AudioBuffer, variant: number): AudioBuffer {
  const hz = ctx.sampleRate;
  const buffer = ctx.createBuffer(1, Math.ceil(hz * 0.19), hz);
  const out = buffer.getChannelData(0);
  const white = noise.getChannelData(0);
  const offset = Math.floor(variant * hz * 0.25);
  const pitch = 0.96 + 0.08 * Math.random();
  const sole = 0.038 + 0.023 * Math.random();

  // Damped modes of the shoe, the solid bed and the fired tile.
  function contact(delay: number, strength: number, heel: boolean) {
    const start = Math.floor(delay * hz);
    const modes = [
      [heel ? 125 : 175, 0.019, 0.085],
      [335, 0.011, 0.054],
      [820, 0.009, 0.046],
      [1540, 0.006, 0.034],
      [2780, 0.004, 0.022],
    ];
    for (const [frequency, decay, amplitude] of modes) {
      const phase = Math.random() * Math.PI * 2;
      // Damped sine recurrence keeps trigonometry out of the sample loop.
      const angle = 2 * Math.PI * frequency * pitch / hz;
      const fall = Math.exp(-1 / (hz * decay));
      const pole = 2 * fall * Math.cos(angle);
      let prev = strength * amplitude * Math.sin(phase - angle) / fall;
      let sample = strength * amplitude * Math.sin(phase);
      const end = Math.min(out.length, start + 8 * decay * hz);
      for (let i = start; i < end; i++) {
        out[i] += sample * Math.min(1, (i - start) / (0.001 * hz));
        const next = pole * sample - fall * fall * prev;
        prev = sample;
        sample = next;
      }
    }
  }
  contact(0, 1, true);
  contact(sole, 0.48 + 0.15 * Math.random(), false);
  let low = 0;
  const cutoff = 1 - Math.exp(-2 * Math.PI * 2300 / hz);
  const tapFall = Math.exp(-1 / (hz * 0.009));
  const scuffFall = Math.exp(-1 / (hz * 0.018));
  const dragStart = Math.round((sole - 0.012) * hz);
  let tap = 0.16, scuff = 0.092;
  for (let i = 0; i < out.length; i++) {
    low += cutoff * (white[offset + i] - low);
    out[i] += low * tap * Math.min(1, i / (0.0015 * hz));
    tap *= tapFall;
    if (i >= dragStart) {
      out[i] += low * scuff * (i - dragStart) / (0.018 * hz);
      scuff *= scuffFall;
    }
  }
  return buffer;
}

function impulse(ctx: AudioContext, seconds: number, early: number[]): AudioBuffer {
  const len = Math.floor(ctx.sampleRate * seconds);
  const b = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = b.getChannelData(ch);
    for (let i = 0; i < len; i++) {
      const t = i / ctx.sampleRate;
      d[i] = (Math.random() * 2 - 1) * Math.pow(1 - t / seconds, 3) * 0.5;
    }
    for (const e of early) {
      const i = Math.floor((e + ch * 0.0031) * ctx.sampleRate);
      if (i < len) d[i] += 0.6 * (1 - e / seconds);
    }
  }
  return b;
}

export class Soundscape {
  ctx: AudioContext | null = null;
  private master!: GainNode;
  private dry!: GainNode;
  private wetIn!: GainNode;
  private wetOut!: GainNode;
  private passageSend!: GainNode;
  private courtSend!: GainNode;
  private noise!: AudioBuffer;
  private pink!: AudioBuffer;
  private tiles: AudioBuffer[] = [];
  private lastTile = 0;
  private cicadas: { g: GainNode; p: PannerNode; x: number; z: number }[] = [];
  private pools: Emitter[];
  private poolGain!: GainNode;
  private poolPanner!: PannerNode;
  private outside!: GainNode;
  private nextSong = 0;
  private nextVoice = 0;
  private birds: Emitter[];
  private whistle!: PeriodicWave;
  private enabled = true;
  constructor(emitters: Emitter[]) {
    this.pools = emitters.filter(e => e.kind === "pool");
    this.birds = emitters.filter(e => e.kind === "cicada");
  }

  /** Must be called from a user gesture (iOS unlock). */
  start(): void {
    if (!this.enabled) return;
    if (this.ctx) {
      if (this.ctx.state !== "running") void this.ctx.resume();
      return;
    }
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    this.ctx = ctx;
    void ctx.resume();
    this.noise = noiseBuffer(ctx, 3);
    this.pink = noiseBuffer(ctx, 6, true);
    this.tiles = Array.from({ length: 6 }, (_, i) => terracotta(ctx, this.noise, i));
    const hp = ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 36;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18;
    comp.ratio.value = 3;
    this.master = ctx.createGain();
    this.master.gain.value = 0;
    this.master.gain.setTargetAtTime(0.9, ctx.currentTime, 0.18);
    this.master.connect(hp).connect(comp).connect(ctx.destination);
    this.dry = ctx.createGain();
    this.dry.connect(this.master);
    this.outside = ctx.createGain();
    this.outside.connect(this.dry);
    this.wetIn = ctx.createGain();
    this.wetOut = ctx.createGain();
    this.wetOut.gain.value = 0.5;
    this.wetOut.connect(this.master);
    const passage = ctx.createConvolver();
    passage.buffer = impulse(ctx, 0.75, [0.009, 0.018, 0.027, 0.041, 0.055]);
    const court = ctx.createConvolver();
    court.buffer = impulse(ctx, 1.3, [0.03, 0.07]);
    this.passageSend = ctx.createGain();
    this.courtSend = ctx.createGain();
    this.passageSend.gain.value = 0;
    this.courtSend.gain.value = 0.25;
    this.wetIn.connect(this.passageSend).connect(passage).connect(this.wetOut);
    this.wetIn.connect(this.courtSend).connect(court).connect(this.wetOut);
    ctx.listener.positionY.value = 1.6;
    this.beds();
  }

  setEnabled(on: boolean): void {
    if (on && !this.enabled && this.ctx) this.nextSong = this.ctx.currentTime + 0.6;
    this.enabled = on;
    if (this.ctx) this.master.gain.setTargetAtTime(on ? 0.9 : 0, this.ctx.currentTime, 0.1);
  }

  private loop(buf: AudioBuffer, rate = 1): AudioBufferSourceNode {
    const s = this.ctx!.createBufferSource();
    s.buffer = buf;
    s.loop = true;
    s.playbackRate.value = rate;
    s.loopStart = Math.random() * 0.5;
    s.start(0, Math.random() * buf.duration);
    return s;
  }

  private panner(x: number, y: number, z: number, ref = 3, roll = 1.2): PannerNode {
    const p = this.ctx!.createPanner();
    p.panningModel = "HRTF";
    p.distanceModel = "inverse";
    p.refDistance = ref;
    p.rolloffFactor = roll;
    p.positionX.value = x;
    p.positionY.value = y;
    p.positionZ.value = z;
    return p;
  }

  private beds(): void {
    const ctx = this.ctx!;
    // breeze in leaves: band-passed pink noise with a slow gust LFO
    {
      const src = this.loop(this.pink, 1);
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 1400;
      bp.Q.value = 0.4;
      const g = ctx.createGain();
      g.gain.value = 0.016;
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.07;
      const lg = ctx.createGain();
      lg.gain.value = 0.009;
      lfo.connect(lg).connect(g.gain);
      lfo.start();
      src.connect(bp).connect(g).connect(this.outside);
    }
    // Two stretches of southern shoreline with different wave periods.
    // The crest brightens briefly, then the softer wash recedes.
    for (const [x, period, rate] of [[-214, 8.3, 0.67], [-75, 11.8, 0.84]]) {
      const wash = ctx.createBiquadFilter();
      wash.type = "lowpass";
      wash.frequency.value = 750;
      wash.Q.value = -3;
      const level = ctx.createGain();
      level.gain.value = 0.037;
      const swell = ctx.createOscillator();
      swell.frequency.value = 1 / period;
      const depth = ctx.createGain();
      depth.gain.value = 0.022;
      swell.connect(depth).connect(level.gain);
      const foam = ctx.createGain();
      foam.gain.value = 420;
      swell.connect(foam).connect(wash.frequency);
      swell.start();
      this.loop(this.pink, rate).connect(wash).connect(level)
        .connect(this.panner(x, 0, 250, 85, 0.35)).connect(this.outside);
    }
    this.trees(this.birds);
    // pool: gurgle and lap near the coping
    {
      const src = this.loop(this.noise, 0.5);
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 600;
      bp.Q.value = 3;
      this.poolGain = ctx.createGain();
      this.poolGain.gain.value = 0.0;
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.6;
      const lg = ctx.createGain();
      lg.gain.value = 300;
      lfo.connect(lg).connect(bp.frequency);
      lfo.start();
      this.poolPanner = this.panner(0, 0, 0, 4.5, 1.1);
      src.connect(bp).connect(this.poolGain).connect(this.poolPanner).connect(this.dry);
    }
    this.whistle = ctx.createPeriodicWave([0, 0, 0, 0], [0, 1, 0.085, 0.025]);
    this.nextSong = ctx.currentTime + 0.65;
  }

  /** Cicadas: noise at 4-7 kHz amplitude-modulated by fast pulse trains, swelling in and out, in trees and palms. */
  private trees(picks: Emitter[]): void {
    const ctx = this.ctx!;
    const chosen: Emitter[] = [];
    for (const e of picks) if (chosen.every((c) => Math.hypot(c.x - e.x, c.z - e.z) > 12)) chosen.push(e);
    for (const e of chosen.slice(0, 7)) {
      const src = this.loop(this.noise, 1);
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 4200 + Math.random() * 2500;
      bp.Q.value = 6;
      const am = ctx.createGain();
      am.gain.value = 0;
      const pulse = ctx.createOscillator();
      pulse.type = "square";
      pulse.frequency.value = 55 + Math.random() * 60;
      const pg = ctx.createGain();
      pg.gain.value = 0.5;
      pulse.connect(pg).connect(am.gain);
      pulse.start();
      const swell = ctx.createGain();
      swell.gain.value = 0;
      const p = this.panner(e.x, 3.5, e.z, 2.5, 1.4);
      src.connect(bp).connect(am).connect(swell).connect(p);
      p.connect(this.dry);
      p.connect(this.wetIn);
      this.cicadas.push({ g: swell, p, x: e.x, z: e.z });
    }
  }

  /** Another build has loaded: its trees and pools join the ones already heard. */
  add(emitters: Emitter[]): void {
    const birds = emitters.filter(e => e.kind === "cicada");
    this.birds.push(...birds);
    this.pools.push(...emitters.filter(e => e.kind === "pool"));
    if (this.ctx) this.trees(birds);
  }

  /** A mellow fluted call and a higher answering trill. Place each phrase
   * in nearby foliage, with its position fixed as the listener moves. */
  private song(x: number, z: number): void {
    const ctx = this.ctx!;
    const voice = this.nextVoice;
    this.nextVoice = 1 - voice;
    const nearby = this.birds.filter(e => {
      const d = Math.hypot(x - e.x, z - e.z);
      return d > 5 && d < 17;
    });
    const perch = nearby[Math.floor(Math.random() * nearby.length)] ?? this.birds[0];
    if (!perch) { this.nextSong = Infinity; return; }
    const p = this.panner(perch.x, 4.4, perch.z, 8, 0.65);
    p.connect(this.outside);
    const pitch = 0.91 + Math.random() * 0.18;
    let t = ctx.currentTime + 0.04;
    // Each note bends in three stages, with a quick attack and soft tail.
    const note = (seconds: number, start: number, peak: number, end: number, volume: number) => {
      const o = ctx.createOscillator();
      o.setPeriodicWave(this.whistle);
      const dur = seconds * (0.9 + Math.random() * 0.2);
      o.frequency.setValueAtTime(start * pitch, t);
      o.frequency.exponentialRampToValueAtTime(peak * pitch, t + dur * 0.32);
      o.frequency.exponentialRampToValueAtTime(end * pitch, t + dur * 0.86);
      o.frequency.exponentialRampToValueAtTime(end * pitch * 0.92, t + dur);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, t);
      const peakGain = volume * (2 + Math.random() * 0.5);
      g.gain.linearRampToValueAtTime(peakGain, t + 0.012);
      g.gain.exponentialRampToValueAtTime(peakGain * 0.65, t + dur * 0.62);
      g.gain.linearRampToValueAtTime(0, t + dur);
      o.connect(g).connect(p);
      o.start(t);
      o.stop(t + dur);
      t += dur + 0.008 + Math.random() * 0.014;
    };
    if (!voice) {
      note(0.19, 1740, 2310, 2100, 0.021);
      note(0.10, 2040, 1790, 1590, 0.016);
      t += 0.08 + Math.random() * 0.12;
      note(0.13, 1470, 1690, 2590, 0.019);
      if (Math.random() < 0.7) note(0.15, 2610, 2490, 1780, 0.014);
    } else {
      note(0.095, 2980, 3550, 2460, 0.012);
      t += 0.10;
      const n = 3 + Math.floor(Math.random() * 4);
      for (let i = 0; i < n; i++) {
        const f = 3420 - i * 95;
        note(0.062, f, f * 1.15, f * 0.75, 0.012 - i * 0.001);
      }
    }
    this.nextSong = t + 2.2 + Math.random() * 4.8;
  }

  /** Footstep shaped by the surface underfoot. */
  step(surface: Surface, speed: number, crouch: boolean): void {
    if (!this.ctx || !this.enabled) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const src = ctx.createBufferSource();
    const g = ctx.createGain();
    const lvl = (crouch ? 0.4 : 1) * (0.5 + Math.min(0.5, speed / 5)) * (0.94 + Math.random() * 0.12);
    if (surface === "tile") {
      const skip = 1 + Math.floor(Math.random() * (this.tiles.length - 1));
      this.lastTile = (this.lastTile + skip) % this.tiles.length;
      src.buffer = this.tiles[this.lastTile];
      src.playbackRate.value = 0.97 + Math.random() * 0.06;
      g.gain.value = 0.54 * lvl;
      src.connect(g).connect(this.dry);
      g.connect(this.wetIn);
      src.start(t);
      return;
    }
    src.buffer = this.noise;
    const f = ctx.createBiquadFilter();
    const body = ctx.createBiquadFilter();
    let dec = 0.06;
    switch (surface) {
      case "glaze":
        f.type = "bandpass"; f.frequency.value = 3200; f.Q.value = 1.5; dec = 0.09; break;
      case "pebble":
        f.type = "bandpass"; f.frequency.value = 2200; f.Q.value = 0.6; dec = 0.12; break;
      case "rubber":
        f.type = "lowpass"; f.frequency.value = 320; f.Q.value = 0.7; dec = 0.08; break;
      case "deck":
        f.type = "bandpass"; f.frequency.value = 1500; f.Q.value = 1; dec = 0.05; break;
      default:
        f.type = "bandpass"; f.frequency.value = 2400; f.Q.value = 1.1; dec = 0.06;
    }
    body.type = "peaking";
    body.frequency.value = 350;
    body.gain.value = 8;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.32 * lvl, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.001, t + dec);
    src.playbackRate.value = 0.94 + Math.random() * 0.12;
    src.connect(f).connect(body).connect(g);
    g.connect(this.dry);
    g.connect(this.wetIn);
    src.start(t, Math.random() * 2, dec + 0.02);
    if (surface === "pebble") {
      for (let k = 1; k < 3; k++) {
        const s2 = ctx.createBufferSource();
        s2.buffer = this.noise;
        const g2 = ctx.createGain();
        g2.gain.setValueAtTime(0, t + k * 0.025);
        g2.gain.linearRampToValueAtTime(0.12 * lvl, t + k * 0.025 + 0.003);
        g2.gain.exponentialRampToValueAtTime(0.001, t + k * 0.025 + 0.04);
        s2.connect(f);
        s2.connect(g2).connect(this.dry);
        s2.start(t + k * 0.025, Math.random() * 2, 0.05);
      }
    }
  }

  /** Per frame: listener pose, reverb zone, cicada swells, pool level, bird calls. */
  update(x: number, y: number, z: number, yaw: number, cover: number, time: number): void {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const l = ctx.listener;
    const t = ctx.currentTime;
    if (l.positionX) {
      l.positionX.setTargetAtTime(x, t, 0.05);
      l.positionY.setTargetAtTime(y, t, 0.05);
      l.positionZ.setTargetAtTime(z, t, 0.05);
      l.forwardX.setTargetAtTime(Math.sin(yaw), t, 0.05);
      l.forwardY.value = 0;
      l.forwardZ.setTargetAtTime(-Math.cos(yaw), t, 0.05);
      l.upX.value = 0;
      l.upY.value = 1;
      l.upZ.value = 0;
    }
    this.passageSend.gain.setTargetAtTime(0.9 * cover, t, 0.3);
    this.courtSend.gain.setTargetAtTime(0.25 * (1 - cover), t, 0.3);
    this.cicadas.forEach((c, i) => {
      const sw = Math.max(0, Math.sin(time * (0.09 + i * 0.013) + i * 2.1));
      c.g.gain.setTargetAtTime(0.019 * sw * sw * (1 - 0.6 * cover), t, 0.5);
    });
    // The two decks are farther apart than the audible range, so the
    // single lap source changes position in the quiet stretch between them.
    let dp = Infinity;
    let nearest: Emitter | undefined;
    for (const pool of this.pools) {
      const distance = Math.hypot(x - pool.x, z - pool.z);
      if (distance < dp) {
        dp = distance;
        nearest = pool;
      }
    }
    if (nearest) {
      this.poolPanner.positionX.value = nearest.x;
      this.poolPanner.positionZ.value = nearest.z;
    }
    this.poolGain.gain.setTargetAtTime(0.08 * Math.max(0, 1 - dp / 14), t, 0.4);
    this.outside.gain.setTargetAtTime(1 - cover * 0.59, t, 0.32);
    if (this.enabled && t >= this.nextSong) this.song(x, z);
  }
}
