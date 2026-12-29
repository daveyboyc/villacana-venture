import * as THREE from "three";

// Metres per second at full keyboard or stick input.
const WALK_SPEED = 2.1;
const RUN_SPEED = 3.8;
const CROUCH_SPEED = 0.75;

export interface PlayerEnv {
  walkable: (x: number, z: number) => boolean;
  canStep?: (x: number, z: number, nx: number, nz: number) => boolean;
  slide?: (x: number, z: number) => [number, number] | undefined;
  groundY: (x: number, z: number) => number;
}

export interface Input {
  move: THREE.Vector2; // x strafe (+right), y forward
  run: boolean;
  crouch: boolean;
  lookDX: number; // radians this frame
  lookDY: number;
}

/** First-person walker: collision against the walkable map, smoothed steps, bodycam head motion. */
export class Player {
  x = 0;
  z = 0;
  yaw = 0; // radians, compass (0 = north / -z, clockwise)
  pitch = 0;
  eye = 1.62;
  y = 0;
  private vx = 0;
  private vz = 0;
  private phase = 0;
  private crouchT = 0;
  private yawVel = 0;
  private dip = 0;
  private lastGround = 0;
  onStep: ((speed: number) => void) | null = null;
  speed = 0;

  constructor(private env: PlayerEnv) {}

  teleport(x: number, z: number, yawDeg: number, pitchDeg: number, y?: number): void {
    this.x = x;
    this.z = z;
    this.yaw = (yawDeg * Math.PI) / 180;
    this.pitch = (pitchDeg * Math.PI) / 180;
    this.vx = this.vz = 0;
    this.lastGround = this.env.groundY(x, z);
    this.y = y !== undefined ? y - this.eye : this.lastGround;
  }

  update(dt: number, inp: Input, motion: number): void {
    this.yaw += inp.lookDX;
    this.pitch = Math.max(-1.35, Math.min(1.35, this.pitch - inp.lookDY));
    this.yawVel = this.yawVel * 0.85 + (inp.lookDX / Math.max(dt, 1e-3)) * 0.15;
    const crouchTarget = inp.crouch ? 1 : 0;
    this.crouchT += (crouchTarget - this.crouchT) * Math.min(1, dt * 8);
    const maxSpeed = inp.crouch ? CROUCH_SPEED : inp.run ? RUN_SPEED : WALK_SPEED;
    const fx = Math.sin(this.yaw);
    const fz = -Math.cos(this.yaw);
    const rx = Math.cos(this.yaw);
    const rz = Math.sin(this.yaw);
    let mx = fx * inp.move.y + rx * inp.move.x;
    let mz = fz * inp.move.y + rz * inp.move.x;
    const ml = Math.hypot(mx, mz);
    if (ml > 1) {
      mx /= ml;
      mz /= ml;
    }
    const tvx = mx * maxSpeed;
    const tvz = mz * maxSpeed;
    const acc = ml > 0.01 ? 7 : 9;
    this.vx += (tvx - this.vx) * Math.min(1, dt * acc);
    this.vz += (tvz - this.vz) * Math.min(1, dt * acc);
    const startX = this.x, startZ = this.z;
    const canMove = (x: number, z: number) =>
      this.env.walkable(x, z) && (this.env.canStep?.(this.x, this.z, x, z) ?? true);
    // sub-stepped collision with wall sliding
    const steps = Math.max(1, Math.ceil((Math.hypot(this.vx, this.vz) * dt) / 0.08));
    for (let i = 0; i < steps; i++) {
      const sx = (this.vx * dt) / steps;
      const sz = (this.vz * dt) / steps;
      const nx = this.x + sx;
      const nz = this.z + sz;
      if (canMove(nx, nz)) {
        this.x = nx;
        this.z = nz;
        continue;
      }
      // A rounded fitting can deflect a glancing step. Recheck its proposed
      // position against the whole world, including water and nearby posts.
      const slide = this.env.slide?.(nx, nz);
      if (slide && canMove(...slide)) {
        [this.x, this.z] = slide;
      } else if (canMove(nx, this.z)) {
        this.x = nx;
        this.vz *= 0.5;
      } else if (canMove(this.x, nz)) {
        this.z = nz;
        this.vx *= 0.5;
      } else {
        this.vx *= 0.2;
        this.vz *= 0.2;
      }
    }
    // Residual velocity against a wall must not trigger footsteps or camera bob.
    const travelled = Math.hypot(this.x - startX, this.z - startZ);
    this.speed = dt > 0 ? travelled / dt : 0;
    // stepped floor (walkway risers): ease toward the ground, dip a little on each step change
    const g = this.env.groundY(this.x, this.z);
    if (Math.abs(g - this.lastGround) > 0.05) this.dip = Math.min(0.05, this.dip + 0.025);
    this.lastGround = g;
    this.y += (g - this.y) * Math.min(1, dt * 10);
    this.dip *= Math.exp(-dt * 7);
    const prev = this.phase;
    this.phase += travelled * (inp.run ? 2.15 : 2.6);
    if (Math.floor(prev / Math.PI) !== Math.floor(this.phase / Math.PI) && this.speed > 0.3) this.onStep?.(this.speed);
    void motion;
  }

  /** Write the camera pose including bodycam bob, sway, breathing and roll lean. */
  apply(cam: THREE.PerspectiveCamera, motion: number, time: number): void {
    const eyeH = this.eye - (this.eye - 1.05) * this.crouchT;
    const m = motion;
    const amp = Math.min(1, this.speed / RUN_SPEED);
    const bob = Math.abs(Math.sin(this.phase)) * (0.022 + 0.03 * amp) * m * Math.min(1, this.speed / 0.6);
    const sway = Math.sin(this.phase) * 0.012 * m * Math.min(1, this.speed / 0.6);
    const breathe = Math.sin(time * 1.6) * 0.004 * m;
    const rx = Math.cos(this.yaw);
    const rz = Math.sin(this.yaw);
    cam.position.set(this.x + rx * sway, this.y + eyeH + bob + breathe - this.dip * m, this.z + rz * sway);
    cam.rotation.order = "YXZ";
    const roll = THREE.MathUtils.clamp(-this.yawVel * 0.012, -0.05, 0.05) * m + Math.sin(this.phase * 0.5) * 0.004 * m * amp;
    cam.rotation.set(this.pitch + Math.sin(time * 0.9) * 0.002 * m, -this.yaw, roll);
  }
}
