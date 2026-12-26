/** Pictures drawn for the Calle Elena walkway: tile floor, step tiles, ramp studs, pebble mat, signs and small tiles. */
type G = CanvasRenderingContext2D;
export function draw(w: number, h: number, paint: (g: G) => void): HTMLCanvasElement {
  const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d")!); return c;
}
export const hash = (a: number, b = 0) => { const f = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return f - Math.floor(f); };

const GROUT = "#bca797", BLUE = "#1f3a78", GLAZE = "#eeeadd";
const clay = (v: number) => `rgb(${134 + v * 24},${70 + v * 14},${52 + v * 12})`;

/** One 6.6 cm glazed insert, drawn in a unit square. */
type Motif = "crest" | "ship" | "lion" | "lily" | "castle" | "shield";
function motif(g: G, kind: Motif, x: number, y: number, s: number): void {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = GLAZE; g.fillRect(0, 0, 1, 1);
  g.fillStyle = g.strokeStyle = BLUE; g.lineWidth = 0.05; g.lineJoin = "round";
  const poly = (...p: number[]) => { g.beginPath(); for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.closePath(); g.fill(); };
  if (kind === "crest") {
    g.beginPath(); g.arc(0.5, 0.5, 0.45, 0, 7); g.fill();
    g.strokeStyle = GLAZE; g.beginPath(); g.arc(0.5, 0.5, 0.37, 0, 7); g.stroke();
    g.fillStyle = GLAZE;
    for (const [a, b, w, h] of [[0.3, 0.26, 0.1, 0.48], [0.45, 0.2, 0.1, 0.24], [0.45, 0.52, 0.1, 0.28], [0.6, 0.26, 0.1, 0.48]]) g.fillRect(a, b, w, h);
  } else if (kind === "ship") {
    poly(0.12, 0.6, 0.88, 0.6, 0.72, 0.82, 0.26, 0.82); poly(0.46, 0.14, 0.46, 0.54, 0.16, 0.54); poly(0.54, 0.2, 0.84, 0.54, 0.54, 0.54);
  } else if (kind === "lion") {
    poly(0.2, 0.86, 0.3, 0.6, 0.24, 0.4, 0.4, 0.34, 0.5, 0.12, 0.7, 0.16, 0.72, 0.32, 0.6, 0.38, 0.84, 0.44, 0.8, 0.54, 0.6, 0.52, 0.58, 0.66, 0.76, 0.86, 0.62, 0.86, 0.46, 0.7, 0.36, 0.86);
    g.beginPath(); g.moveTo(0.27, 0.62); g.quadraticCurveTo(0.05, 0.5, 0.16, 0.2); g.stroke();
  } else if (kind === "lily") {
    poly(0.5, 0.1, 0.62, 0.36, 0.54, 0.56, 0.46, 0.56, 0.38, 0.36); poly(0.42, 0.56, 0.2, 0.34, 0.14, 0.54, 0.34, 0.62); poly(0.58, 0.56, 0.8, 0.34, 0.86, 0.54, 0.66, 0.62); poly(0.3, 0.62, 0.7, 0.62, 0.7, 0.7, 0.3, 0.7); poly(0.45, 0.7, 0.55, 0.7, 0.6, 0.9, 0.4, 0.9);
  } else if (kind === "castle") {
    g.strokeRect(0.12, 0.12, 0.76, 0.76);
    for (let i = 0; i < 4; i++) g.fillRect(0.2 + i * 0.16, 0.24, 0.1, 0.14);
    g.fillRect(0.22, 0.42, 0.56, 0.1); g.fillRect(0.26, 0.56, 0.12, 0.22); g.fillRect(0.44, 0.56, 0.12, 0.22); g.fillRect(0.62, 0.56, 0.12, 0.22);
  } else {
    g.beginPath(); g.moveTo(0.18, 0.14); g.lineTo(0.82, 0.14); g.lineTo(0.82, 0.5); g.quadraticCurveTo(0.8, 0.78, 0.5, 0.9); g.quadraticCurveTo(0.2, 0.78, 0.18, 0.5); g.closePath(); g.stroke();
    g.fillRect(0.46, 0.2, 0.08, 0.62); g.fillRect(0.24, 0.42, 0.52, 0.08);
  }
  g.restore();
}

/**
 * The floor's square tiles, each row shifted by one small insert (IMG_2255, 2520, 2809). The pattern repeats
 * every 10 inserts; 20 are drawn so tones and motifs vary. Canvas right is west along the walkway and canvas
 * up is north, with the middle of one insert at the lower left corner.
 */
export const FLOOR_UNITS = 20;
export function elenaFloorCanvas(varied: boolean): HTMLCanvasElement {
  const n = FLOOR_UNITS, u = 60, size = n * u, joint = 4;
  return draw(size, size, (g) => {
    g.fillStyle = GROUT; g.fillRect(0, 0, size, size);
    const kinds: Motif[] = ["ship", "lion", "lily", "castle", "shield"];
    const at = (x: number, y: number, s: number, paint: (px: number, py: number, d: number) => void) => {
      // x, y in inserts, y north; drawn again across each edge so the picture repeats.
      for (const ox of [-n, 0, n]) for (const oy of [-n, 0, n]) {
        const px = (x + ox) * u, py = size - (y + oy + s) * u, d = s * u;
        if (px < size && py < size && px + d > 0 && py + d > 0) paint(px + joint / 2, py + joint / 2, d - joint);
      }
    };
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      // Insert corners stand on the lattice (3,1), (-1,3): every point with x + 7y a multiple of 10.
      if ((i + 7 * j) % 10 !== 0) continue;
      const v = hash(i + 1, j + 3);
      at(i - 0.5, j - 0.5, 1, (x, y, d) => motif(g, varied ? kinds[Math.floor(hash(i * 5 + 2, j * 3 + 7) * 5)] : "crest", x, y, d));
      at(i - 3.5, j - 0.5, 3, (x, y, d) => {
        g.fillStyle = clay(v); g.fillRect(x, y, d, d);
      });
    }
  });
}
/** Plain terracotta, `nx` by `ny` tiles to the picture. */
export function plainTileCanvas(nx = 4, ny = 4): HTMLCanvasElement {
  const size = 512, w = size / nx, h = size / ny;
  return draw(size, size, (g) => {
    g.fillStyle = GROUT; g.fillRect(0, 0, size, size);
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { g.fillStyle = clay(hash(i * 7 + j, 5)); g.fillRect(i * w + 1.5, j * h + 1.5, w - 3, h - 3); }
  });
}
/** Washed gravel set in grey mortar. */
export function gravelCanvas(): HTMLCanvasElement {
  return draw(256, 256, (g) => {
    g.fillStyle = "#aaa294"; g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 1500; i++) {
      const v = 128 + Math.floor(hash(i, 3) * 60); g.fillStyle = `rgb(${v + 6},${v},${v - 10})`;
      g.beginPath(); g.ellipse(hash(i, 1) * 256, hash(i, 2) * 256, 2 + hash(i, 4) * 2, 1.5 + hash(i, 5) * 1.5, hash(i, 6) * 3, 0, 7); g.fill();
    }
  });
}
/** Red studded rubber ramp matting. */
export function studCanvas(): HTMLCanvasElement {
  return draw(256, 256, (g) => {
    g.fillStyle = "#5c2428"; g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) {
      g.fillStyle = "#82343a"; g.fillRect(i * 16 + 2, j * 16 + 2, 12, 12);
      g.fillStyle = "#96494c"; g.fillRect(i * 16 + 2, j * 16 + 2, 12, 3);
    }
  });
}
/** Dark pebbles on edge in pale mortar: mitred border, ring and six-petal flower outlined in white pebbles (IMG_2457). */
export function pebbleCanvas(w: number, h: number): HTMLCanvasElement {
  return draw(w, h, (g) => {
    g.fillStyle = "#8f8c7e"; g.fillRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2, R = h * 0.4, edge = h * 0.09, step = h / 60;
    const pebble = (x: number, y: number, a: number, white: boolean, k: number) => {
      const v = hash(k, 3);
      g.fillStyle = white ? `rgb(${190 + v * 26},${186 + v * 24},${166 + v * 24})` : `rgb(${38 + v * 42},${40 + v * 40},${38 + v * 34})`;
      g.beginPath(); g.ellipse(x, y, step * (white ? 0.58 : 0.62 + v * 0.3), step * (white ? 0.36 : 0.3), a + (white ? 0 : (hash(k, 4) - 0.5) * 0.5), 0, 7); g.fill();
    };
    // Petals: six circles of the ring's radius centred on the ring, as a compass flower.
    const centres = Array.from({ length: 6 }, (_, i) => [cx + R * Math.cos(i * Math.PI / 3), cy + R * Math.sin(i * Math.PI / 3)]);
    let k = 0;
    for (let y = step / 2; y < h; y += step) for (let x = step / 2 + (Math.round(y / step) % 2) * step; x < w; x += step * 2) {
      const px = x + (hash(k, 1) - 0.5) * step * 0.9, py = y + (hash(k, 2) - 0.5) * step * 0.55; k++;
      const side = Math.min(px, w - px), end = Math.min(py, h - py), r = Math.hypot(px - cx, py - cy);
      let a = 0;
      if (Math.min(side, end) < edge) a = side < end ? Math.PI / 2 : 0;
      else if (r < R) { const inside = centres.filter(([qx, qy]) => Math.hypot(px - qx, py - qy) < R); a = Math.atan2(py - cy, px - cx) + (inside.length > 1 ? 0 : Math.PI / 2); }
      else a = Math.atan2(py - cy, px - cx) + Math.PI / 2;
      pebble(px, py, a, false, k);
    }
    const line = (pts: [number, number][]) => pts.forEach(([x, y], i) => { const q = pts[Math.min(i + 1, pts.length - 1)], p = pts[Math.max(0, i - 1)]; pebble(x, y, Math.atan2(q[1] - p[1], q[0] - p[0]), true, i + 900); });
    const arc = (qx: number, qy: number, a0: number, a1: number, r = R) => { const n = Math.ceil(Math.abs(a1 - a0) * r / (step * 1.25)); line(Array.from({ length: n + 1 }, (_, i) => [qx + r * Math.cos(a0 + (a1 - a0) * i / n), qy + r * Math.sin(a0 + (a1 - a0) * i / n)] as [number, number])); };
    arc(cx, cy, 0, Math.PI * 2);
    centres.forEach(([qx, qy], i) => arc(qx, qy, i * Math.PI / 3 + Math.PI * 2 / 3, i * Math.PI / 3 + Math.PI * 4 / 3));
    const run = (x0: number, y0: number, x1: number, y1: number) => { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / (step * 1.25)); line(Array.from({ length: n + 1 }, (_, i) => [x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n] as [number, number])); };
    run(edge, edge, w - edge, edge); run(edge, h - edge, w - edge, h - edge); run(edge, edge, edge, h - edge); run(w - edge, edge, w - edge, h - edge);
    for (const [x, y, sx, sy] of [[0, 0, 1, 1], [w, 0, -1, 1], [0, h, 1, -1], [w, h, -1, -1]]) run(x + sx * step, y + sy * step, x + sx * edge, y + sy * edge);
  });
}
/** Dark blue glazed letter tiles with white letters, one group per word. */
export function letterTilesCanvas(words: string[], h: number): HTMLCanvasElement {
  const tile = h * 0.6, gap = h * 0.28, n = words.join("").length, w = Math.round(n * tile + (words.length - 1) * gap);
  return draw(w, h, (g) => {
    g.fillStyle = "#f6f3ea"; g.fillRect(0, 0, w, h);
    g.textAlign = "center"; g.textBaseline = "middle"; g.font = `bold ${h * 0.86}px "Times New Roman", serif`;
    let x = 0;
    for (const word of words) {
      for (const letter of word) {
        g.fillStyle = "#16203a"; g.fillRect(x + 1, 1, tile - 2, h - 2);
        g.fillStyle = "#f6f3e6"; g.fillText(letter, x + tile / 2, h * 0.54, tile * 0.84); x += tile;
      }
      x += gap;
    }
  });
}
/** Blank house-name tiles: residents' names are not shown. */
export function blankPlaqueCanvas(rows: number, cols: number): HTMLCanvasElement {
  return draw(256, 64 * rows, (g) => {
    g.fillStyle = "#c9ccce"; g.fillRect(0, 0, 256, 64 * rows);
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const w = 256 / cols; g.fillStyle = "#f4f2ea"; g.fillRect(i * w + 2, j * 64 + 2, w - 4, 60);
      g.strokeStyle = "#2b3f6e"; g.lineWidth = 2; g.beginPath(); g.moveTo(i * w + 2, j * 64 + 7); g.lineTo((i + 1) * w - 2, j * 64 + 7); g.moveTo(i * w + 2, j * 64 + 57); g.lineTo((i + 1) * w - 2, j * 64 + 57); g.stroke();
    }
  });
}
/** Moulded white service hatch with its embossed AGUA POTABLE. */
export function hatchCanvas(): HTMLCanvasElement {
  return draw(256, 220, (g) => {
    g.fillStyle = "#f1efe8"; g.fillRect(0, 0, 256, 220);
    g.strokeStyle = "#b9b7ae"; g.lineWidth = 4; g.strokeRect(6, 6, 244, 208); g.strokeRect(24, 24, 208, 172);
    g.fillStyle = "#c4c2b9"; g.textAlign = "center"; g.font = "bold 34px Georgia, serif"; g.fillText("AGUA", 128, 100); g.fillText("POTABLE", 128, 146);
  });
}
/** A row of blue lion tiles, as round the door mats. */
export function lionTilesCanvas(): HTMLCanvasElement {
  return draw(512, 64, (g) => { for (let i = 0; i < 8; i++) { motif(g, "lion", i * 64, 0, 64); g.strokeStyle = "#b9b2a2"; g.lineWidth = 3; g.strokeRect(i * 64, 0, 64, 64); } });
}
export function doorMatCanvas(kind: string): HTMLCanvasElement {
  return draw(256, 160, (g) => {
    const base = kind === "dark" ? [46, 42, 40] : [122, 88, 52];
    g.fillStyle = `rgb(${base.join()})`; g.fillRect(0, 0, 256, 160);
    for (let i = 0; i < 5000; i++) { const v = (hash(i, 9) - 0.5) * 34; g.fillStyle = `rgb(${base.map((b) => Math.round(b + v)).join()})`; g.fillRect(hash(i, 1) * 256, hash(i, 2) * 160, 2, 3); }
    if (kind === "red-dots") { g.fillStyle = "#7d2430"; g.fillRect(125, 0, 6, 160); for (const [x, y, r] of [[128, 46, 24], [128, 118, 24]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } }
    // The photographed mat is lettered; the words cannot be read, so only its dark strokes are shown.
    if (kind === "lettered") { g.strokeStyle = "#2a211a"; g.lineWidth = 11; for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(26 + i * 38, 30 + j * 44); g.quadraticCurveTo(50 + i * 38, 22 + j * 44 + hash(i, j) * 30, 40 + i * 38, 54 + j * 44); g.stroke(); } }
  });
}
export function warningCanvas(): HTMLCanvasElement {
  return draw(128, 112, (g) => {
    g.clearRect(0, 0, 128, 112);
    g.fillStyle = "#1c1c1a"; g.beginPath(); g.moveTo(64, 2); g.lineTo(126, 110); g.lineTo(2, 110); g.fill();
    g.fillStyle = "#e8c21c"; g.beginPath(); g.moveTo(64, 16); g.lineTo(114, 103); g.lineTo(14, 103); g.fill();
    g.fillStyle = "#1c1c1a"; g.beginPath(); g.moveTo(70, 38); g.lineTo(50, 70); g.lineTo(64, 70); g.lineTo(56, 96); g.lineTo(80, 62); g.lineTo(66, 62); g.fill();
  });
}
