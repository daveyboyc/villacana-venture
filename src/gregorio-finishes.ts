import * as T from "three";
import { hash2d as hash } from "./mesh-kit";

// The terrace and entrance piers use the same courses as the adjacent
// masonry, not one texture repeat stretched over each side of a box.
export function coursedBox(width: number, height: number, depth: number) {
  const box = new T.BoxGeometry(width, height, depth);
  const { position: p, uv, normal } = box.attributes;
  for (let i = 0; i < uv.count; i++) {
    const x = p.getX(i) + width / 2, z = p.getZ(i) + depth / 2;
    const u = normal.getX(i) > 0 ? width + depth - z : normal.getX(i) < 0 ? 2 * width + depth + z
      : normal.getZ(i) < 0 ? 2 * width + depth - x : x;
    uv.setXY(i, u, normal.getY(i) ? z : p.getY(i) + height / 2);
  }
  return box;
}

// Fine aggregate in the face of the stone, brick and clay. Preserve the
// hue of each block. Deterministic, so region remounts keep the same grain.
export function grain(g: CanvasRenderingContext2D, strength: number) {
  const { width, height } = g.canvas;
  const pixels = g.getImageData(0, 0, width, height);
  let state = 640;
  for (let i = 0; i < pixels.data.length; i += 4) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const noise = ((state >>> 24) / 255 - 0.5) * strength;
    for (let j = 0; j < 3; j++) pixels.data[i + j] += noise;
  }
  g.putImageData(pixels, 0, 0);
}

function surface(size: number, period: number, draw: (g: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  draw(canvas.getContext("2d")!);
  const tex = new T.CanvasTexture(canvas);
  tex.colorSpace = T.SRGBColorSpace;
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  tex.repeat.setScalar(1 / period);
  tex.anisotropy = 8;
  return tex;
}

// Unsolved restaurant and entrance photographs. Both show irregular split
// blocks in pale mortar. Course intervals and colours remain estimates.
export function stoneFinish(hall: boolean) {
  const tones = hall ? ["#bf9f7c", "#dbc8a8", "#cab594", "#b79978", "#d9bd97"]
    : ["#c8b38c", "#d8c6a3", "#b19b78", "#cab592", "#b4ab98", "#d2be98"];
  return surface(512, hall ? 2.6 : 2.2, g => {
    g.fillStyle = "#ded3bd";
    g.fillRect(0, 0, 512, 512);
    const courses = [0, 59, 112, 180, 228, 297, 354, 399, 462, 512];
    for (let j = 0; j < courses.length - 1; j++) {
      const y = courses[j], h = courses[j + 1] - y;
      const n = 5 + j % 3, offset = j % 2 ? -41 : 0;
      const edge = (i: number) => offset + 512 * i / n + (i % n ? 31 * (hash(i % n, j) - 0.5) : 0);
      for (let i = 0; i <= n; i++) {
        const x = edge(i), w = edge(i + 1) - x;
        const k = j * 31 + i % n;
        const chip = (s: number) => 2 + hash(k, s) * 6;
        g.beginPath();
        g.moveTo(x + chip(1), y + 2);
        g.lineTo(x + w - chip(2), y + 3);
        g.lineTo(x + w - 2, y + chip(3));
        g.lineTo(x + w - 3, y + h - chip(4));
        g.lineTo(x + w - chip(5), y + h - 3);
        g.lineTo(x + chip(6), y + h - 2);
        g.lineTo(x + 2, y + h - chip(7));
        g.lineTo(x + 3, y + chip(8));
        g.closePath();
        g.fillStyle = tones[Math.floor(hash(k, 15) * tones.length)];
        g.fill();
        const light = g.createLinearGradient(x, y, x + w * 0.1, y + h);
        light.addColorStop(0, "#fff3d699");
        light.addColorStop(0.17, "#e6d9ba18");
        light.addColorStop(0.8, "#6640290a");
        light.addColorStop(1, "#3c241977");
        g.fillStyle = light;
        g.fill();
        g.lineWidth = 1.6;
        g.strokeStyle = "#765d4470";
        g.stroke();
      }
    }
    grain(g, 38);
  });
}

// Fine sand finish on the ramps and threshold, with larger chips
// interspersed in the fine grain. Use metres from the extruded profile.
export function aggregate() {
  return surface(512, 1.25, g => {
    g.fillStyle = "#f4f1e9";
    g.fillRect(0,0,512,512);
    for (let i=0; i<5400; i++) {
      g.fillStyle = i%3 ? "#75675965" : "#ffffff";
      g.fillRect(hash(i,2)*512, hash(i,7)*512, 0.6+hash(i,3)*1.6, 1.3);
    }
    grain(g,47);
  });
}

// Opaque panes retain the closed shell. A diffuse sky/ground gradient
// separates the transom and jambs in shade without inventing an interior.
export function glazing() {
  return surface(256, 1, g => {
    const tint = g.createLinearGradient(0, 0, 0, 256);
    tint.addColorStop(0, "#243038");
    tint.addColorStop(0.36, "#75898d");
    tint.addColorStop(0.54, "#647678");
    tint.addColorStop(0.58, "#364343");
    tint.addColorStop(1, "#594e41");
    g.fillStyle = tint;
    g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 7; i++) {
      g.fillStyle = i % 2 ? "#c3cfce14" : "#111b260c";
      g.fillRect(31 * i, 0, i % 3 ? 12 : 4, 256);
    }
    // Muted silhouettes in reflected light, based on the line of palms
    // across the railing. Break up the horizon under the cream shades.
    g.fillStyle = "#20372e4d";
    for (let i=0; i<96; i++) {
      const x = hash(i,9)*256;
      g.beginPath();
      g.ellipse(x,144 + 6*Math.sin(x/33) - hash(i,2)*10,4,7,hash(i,4),0,2*Math.PI);
      g.fill();
    }
    const rim = g.createLinearGradient(0, 0, 256, 0);
    rim.addColorStop(0, "#121a21aa");
    rim.addColorStop(0.13, "#121a2100");
    rim.addColorStop(0.87, "#121a2100");
    rim.addColorStop(1, "#121a21aa");
    g.fillStyle = rim;
    g.fillRect(0, 0, 256, 256);
  });
}

// Queen palm leaf scars. Use the local height in the unscaled GLB so
// the rings follow each trunk through instancing without editing the cache.
export function palmBark(mesh: T.InstancedMesh) {
  const geometry = mesh.geometry.clone(), position = geometry.attributes.position;
  const uv = new T.BufferAttribute(new Float32Array(position.count * 2), 2);
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i), z = position.getZ(i);
    uv.setXY(i, x + 0.7 * z, position.getY(i) + 0.04 * z);
  }
  geometry.setAttribute("uv", uv);
  mesh.geometry = geometry;
  const bark = surface(256, 1, g => {
    g.fillStyle = "#957357";
    g.fillRect(0, 0, 256, 256);
    for (let j = 0; j < 8; j++) {
      const y = j * 32 + 5 * hash(j, 15);
      const strip = g.createLinearGradient(0, y, 0, y + 28);
      strip.addColorStop(0, "#483a2d");
      strip.addColorStop(0.14, "#6b5944");
      strip.addColorStop(0.21, "#b6a384");
      strip.addColorStop(1, "#8d745a");
      g.fillStyle = strip;
      g.fillRect(0, y, 256, 28);
      for (let k = 0; k < 23; k++) {
        g.fillStyle = k % 2 ? "#40201047" : "#ffe1b338";
        g.fillRect(256 * hash(k, j), y + hash(j, k) * 13, 2, hash(k, j + 9) * 18);
      }
    }
    grain(g, 61);
  });
  mesh.material = new T.MeshStandardMaterial({ name: "palm-trunk", map: bark, roughness: 0.94 });
}
