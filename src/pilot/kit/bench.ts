import * as THREE from "three";
import { standardMaterial } from "../../materials";

/** Schematic of the blue, yellow and green azulejo on IMG_2232. Not a copy of the tile. */
function tile(): THREE.CanvasTexture {
  const s = 512, g = document.createElement("canvas"); g.width = g.height = s;
  const c = g.getContext("2d")!;
  c.fillStyle = "#f6f1e4"; c.fillRect(0, 0, s, s);
  c.strokeStyle = "#1a4e86"; c.lineWidth = 22; c.strokeRect(14, 14, s - 28, s - 28);
  c.strokeStyle = "#d7a31a"; c.lineWidth = 8; c.strokeRect(42, 42, s - 84, s - 84);
  c.save(); c.translate(s / 2, s / 2);
  for (let i = 0; i < 4; i++) {
    c.rotate(Math.PI / 2);
    c.strokeStyle = "#1a4e86"; c.lineWidth = 16; c.lineCap = "round";
    c.beginPath(); c.arc(78, -70, 46, 0.4, Math.PI * 1.55); c.stroke();
    c.beginPath(); c.arc(86, -78, 18, 0, Math.PI * 2); c.stroke();
    c.fillStyle = "#e2b423"; c.beginPath(); c.ellipse(0, -86, 18, 40, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#2c6b3c"; c.beginPath(); c.ellipse(46, -40, 14, 26, 0.9, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#1a4e86"; c.beginPath(); c.ellipse(36, -96, 10, 16, 0.4, 0, Math.PI * 2); c.fill();
  }
  c.fillStyle = "#1a4e86"; c.beginPath(); c.arc(0, 0, 26, 0, Math.PI * 2); c.fill();
  c.fillStyle = "#e2b423"; c.beginPath(); c.arc(0, 0, 11, 0, Math.PI * 2); c.fill();
  c.restore();
  const t = new THREE.CanvasTexture(g); t.colorSpace = THREE.SRGBColorSpace; return t;
}
/** Broad centre arch with a lower rounded hump each side. IMG_2232, not a zigzag. */
function crest(t: number): number {
  const u = Math.min(1, Math.max(0, (t - 0.06) / 0.88));
  const centre = Math.pow(Math.sin(Math.PI * u), 0.72) * 0.32;
  const leftU = (t - 0.2) / 0.11, rightU = (t - 0.8) / 0.11;
  const left = Math.exp(-leftU * leftU) * 0.07;
  const right = Math.exp(-rightU * rightU) * 0.07;
  return 0.7 + centre + left + right;
}
export function benchMesh(L = 1.45): THREE.Group {
  const g = new THREE.Group(); g.name = "jorge-bench";
  // Painted render, not the mottled wall plaster. IMG_2231/2232 are bright white.
  const white = standardMaterial({ color: "#f7f5f0", roughness: 0.82 });
  const blue = standardMaterial({ color: "#1a3c6e", roughness: 0.45 });
  const backD = 0.4, seatD = 0.42;
  const back = new THREE.Shape();
  back.moveTo(-L / 2, 0); back.lineTo(-L / 2, 0.62);
  for (let i = 0; i <= 48; i++) back.lineTo(-L / 2 + (i / 48) * L, crest(i / 48));
  back.lineTo(L / 2, 0); back.closePath();
  const slab = new THREE.Mesh(new THREE.ExtrudeGeometry(back, { depth: backD, bevelEnabled: false }), white);
  slab.name = "jorge-bench-back"; slab.castShadow = true; g.add(slab);
  const seat = new THREE.Mesh(new THREE.BoxGeometry(L - 0.04, 0.38, seatD), white);
  seat.position.set(0, 0.25, backD + seatD / 2 - 0.06); seat.castShadow = seat.receiveShadow = true; seat.name = "jorge-bench-seat";
  g.add(seat);
  const skirt = new THREE.Mesh(new THREE.BoxGeometry(L + 0.02, 0.055, backD + seatD), blue);
  skirt.position.set(0, 0.028, (backD + seatD) / 2); skirt.name = "jorge-bench-skirting"; g.add(skirt);
  const hatch = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.22, 0.34), standardMaterial({ color: "#eceae4", roughness: 0.7 }));
  hatch.position.set(-L / 2 - 0.004, 0.72, backD * 0.45); hatch.name = "jorge-bench-hatch"; g.add(hatch);
  const azulejo = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.34), new THREE.MeshStandardMaterial({ map: tile(), roughness: 0.35 }));
  azulejo.position.set(0, 0.74, backD + 0.012); azulejo.name = "jorge-bench-tile"; g.add(azulejo);
  return g;
}
