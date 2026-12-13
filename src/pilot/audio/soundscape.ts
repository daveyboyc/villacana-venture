/**
 * Procedural Web Audio soundscape, no samples: cicadas, swifts, breeze, distant sea, pool lap, surface-aware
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
  private cicadas: { g: GainNode; p: PannerNode; x: number; z: number }[] = [];
  private poolGain!: GainNode;
  private poolPanner!: PannerNode;
  private nextSwift = 0;
  private enabled = true;
  constructor(private emitters: Emitter[], private pool: [number, number]) {}

  /** Must be called from a user gesture (iOS unlock). */
  start(): void {
    if (this.ctx) {
      void this.ctx.resume();
      return;
    }
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    this.ctx = ctx;
    this.noise = noiseBuffer(ctx, 3);
    this.pink = noiseBuffer(ctx, 6, true);
    const hp = ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 36;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18;
    comp.ratio.value = 3;
    this.master = ctx.createGain();
    this.master.gain.value = this.enabled ? 0.9 : 0;
    this.master.connect(hp).connect(comp).connect(ctx.destination);
    this.dry = ctx.createGain();
    this.dry.connect(this.master);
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
      g.gain.value = 0.05;
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.07;
      const lg = ctx.createGain();
      lg.gain.value = 0.035;
      lfo.connect(lg).connect(g.gain);
      lfo.start();
      src.connect(bp).connect(g).connect(this.dry);
    }
    // distant sea from the south: low-passed pink noise with a 9 s swell
    {
      const src = this.loop(this.pink, 0.6);
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 420;
      const g = ctx.createGain();
      g.gain.value = 0.05;
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.11;
      const lg = ctx.createGain();
      lg.gain.value = 0.03;
      lfo.connect(lg).connect(g.gain);
      lfo.start();
      const p = this.panner(-150, 0, 260, 60, 0.3);
      src.connect(lp).connect(g).connect(p).connect(this.dry);
    }
    // cicadas: noise at 4-7 kHz amplitude-modulated by fast pulse trains, swelling in and out, in trees and palms
    const picks = this.emitters.filter((e) => e.kind === "cicada");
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
      this.poolPanner = this.panner(this.pool[0], 0, this.pool[1], 3, 1.5);
      src.connect(bp).connect(this.poolGain).connect(this.poolPanner).connect(this.dry);
    }
    this.nextSwift = ctx.currentTime + 3;
  }

  /** Swift flock: 3-8 FM chirp voices on fast overhead paths. */
  private swifts(lx: number, lz: number): void {
    const ctx = this.ctx!;
    const n = 3 + Math.floor(Math.random() * 5);
    const t0 = ctx.currentTime;
    const a = Math.random() * Math.PI * 2;
    for (let i = 0; i < n; i++) {
      const dur = 1.2 + Math.random() * 1.2;
      const st = t0 + Math.random() * 1.2;
      const p = this.panner(lx + Math.cos(a) * 30, 14 + Math.random() * 6, lz + Math.sin(a) * 30, 6, 1);
      p.positionX.linearRampToValueAtTime(lx - Math.cos(a) * 30, st + dur);
      p.positionZ.linearRampToValueAtTime(lz - Math.sin(a) * 30, st + dur);
      for (let k = 0; k < 6; k++) {
        const ts = st + k * (dur / 6) + Math.random() * 0.05;
        const o = ctx.createOscillator();
        const f = 3600 + Math.random() * 2400;
        o.frequency.setValueAtTime(f, ts);
        o.frequency.exponentialRampToValueAtTime(f * 1.35, ts + 0.07);
        const m = ctx.createOscillator();
        m.frequency.value = 70 + Math.random() * 40;
        const mg = ctx.createGain();
        mg.gain.value = 600;
        m.connect(mg).connect(o.frequency);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0, ts);
        g.gain.linearRampToValueAtTime(0.03, ts + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0005, ts + 0.09);
        o.connect(g).connect(p);
        o.start(ts);
        m.start(ts);
        o.stop(ts + 0.1);
        m.stop(ts + 0.1);
      }
      p.connect(this.dry);
      p.connect(this.wetIn);
    }
  }

  /** Footstep shaped by the surface underfoot. */
  step(surface: Surface, speed: number, crouch: boolean): void {
    if (!this.ctx || !this.enabled) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    const f = ctx.createBiquadFilter();
    const body = ctx.createBiquadFilter();
    const g = ctx.createGain();
    const lvl = (crouch ? 0.4 : 1) * (0.5 + Math.min(0.5, speed / 5)) * (0.94 + Math.random() * 0.12);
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

  /** Per frame: listener pose, reverb zone, cicada swells, pool level, swift schedule. */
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
      c.g.gain.setTargetAtTime(0.05 * sw * sw * (1 - 0.6 * cover), t, 0.5);
    });
    const dp = Math.hypot(x - this.pool[0], z - this.pool[1]);
    this.poolGain.gain.setTargetAtTime(0.08 * Math.max(0, 1 - dp / 14), t, 0.4);
    if (t > this.nextSwift) {
      if (cover < 0.5) this.swifts(x, z);
      this.nextSwift = t + 10 + Math.random() * 20;
    }
  }
}
