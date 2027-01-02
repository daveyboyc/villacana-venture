import { Group, Mesh, type MeshStandardMaterial } from "three";
import { canvasTexture } from "../../../materials";
import { MeshBuilder } from "../../util/mesh";
import { plateBands } from "./finish";
import { toLocal, toWorld } from "../../util/geom";
import { mulberry32 } from "../../util/rng";
import { alley, covers, gate, level, NORTH, STEP_IN } from "./plan";

type Surface = Mesh<Mesh["geometry"], MeshStandardMaterial>;

/** Surface work on the NP3-only meshes, keeping the original faces, slots,
 * tile grid, floor normals and collision. One draw per existing material. */
export function alleySurfaces(group: Group) {
  const mesh = (name: string) => group.getObjectByName("NP3-" + name) as Surface;
  firedClay(mesh("lane"));
  aggregate(mesh("gravel"), mesh("dark-margin"));
  ironCovers(mesh("covers"));
  const signs = mesh("notices"), faces = new MeshBuilder();
  const at = (c: number, t: number): [number, number, number] => {
    const [x, z] = toWorld(alley, -gate.half - 0.012, c);
    return [x, level(0) + 1.12 + t * 0.6, z];
  };
  for (const [a, b] of plateBands)
    faces.quadUV(at(1.85, a), at(2.15, a), at(2.15, b), at(1.85, b), [0, a], [1, a], [1, b], [0, b]);
  signs.geometry.dispose();
  signs.geometry = faces.build();
  signs.material.map?.dispose();
  signs.material.map = plates();
}

// IMG_3164–66. Keep the original eight-cell kit canvas. The dark pools of
// colour sit inside the tile lips, with flecks in the clay and mortar.
function firedClay(lane: Surface) {
  const map = lane.material.map!;
  const canvas = map.image as HTMLCanvasElement;
  const g = canvas.getContext("2d")!, r = mulberry32(3165);
  const d = canvas.width / 8;
  for (let x = 0; x < canvas.width; x += d) for (let y = 0; y < canvas.height; y += d) {
    g.save();
    g.translate(x + d / 2, y + d / 2);
    g.strokeStyle = "#49382e52";
    g.lineWidth = 2;
    g.strokeRect(-d / 2 + 3, -d / 2 + 3, d - 6, d - 6);
    g.fillStyle = r() < 0.48 ? "#edc6b425" : "#66362720";
    g.fillRect(-d / 2 + 4, -d / 2 + 4, d - 8, d - 8);
    // A few uneven darker patches like those in 3165. The clipped clay
    // face leaves the joints visible even where a patch reaches a corner.
    g.beginPath();
    g.rect(-d / 2 + 4, -d / 2 + 4, d - 8, d - 8);
    g.clip();
    if (r() < 0.61) {
      g.translate((r() - 0.5) * d * 0.65, (r() - 0.5) * d * 0.64);
      g.rotate(r() * 3);
      g.scale(0.64 + r() * 0.56, 0.32 + r() * 0.62);
      g.beginPath();
      const size = d * (0.12 + 0.22 * r());
      for (let i = 0; i < 38; i++) {
        const a = i * 2 * Math.PI / 38;
        const radius = size * (0.8 + 0.17 * Math.sin(3 * a) + 0.22 * r());
        g.lineTo(radius * Math.cos(a), radius * Math.sin(a));
      }
      g.closePath();
      g.globalAlpha = 0.32 + r() * 0.63;
      g.shadowColor = "#502d2026";
      g.shadowBlur = 6;
      g.fillStyle = "#53241b2e";
      g.fill();
      g.shadowBlur = 0;
      g.strokeStyle = "#f6d7c229";
      g.stroke();
    }
    g.restore();
  }
  for (let i = 0; i < 7800; i++) {
    g.fillStyle = r() < 0.66 ? "#371e1d72" : "#fff6e284";
    g.fillRect(r() * canvas.width, r() * canvas.height, 0.6 + r() * 1.5, 0.6 + r() * 1.5);
  }
  map.needsUpdate = true;
}

// One transparent wash over the two existing aggregate mixes. Its local UVs
// keep speckle and the packed margins aligned across the step in the walls.
function aggregate(...surfaces: Surface[]) {
  const map = canvasTexture(512, 1536, (g, w, h) => {
    const r = mulberry32(3159);
    const metres = h / (Math.abs(NORTH) - gate.half);
    const y = (s: number) => (s - NORTH) * metres;
    for (let i = 0; i < 58000; i++) {
      g.fillStyle = r() < 0.48 ? "#2a1b1770" : "#cdbda942";
      g.fillRect(r() * w, r() * h, r() * 1.4 + 0.4, r() * 1.4 + 0.4);
    }
    const side = (a: number, b: number, c: number, dir: number) => {
      const x = c * w / 2.75;
      const wash = g.createLinearGradient(x, 0, x + dir * 14, 0);
      wash.addColorStop(0, "#35211cbc");
      wash.addColorStop(1, "#61413500");
      g.fillStyle = wash;
      g.fillRect(x, y(a), dir * 14, y(b) - y(a));
    };
    const wide = -gate.half - 11 * 0.42;
    side(NORTH, wide, 0.74, -1);
    side(wide, -gate.half, 0.32, -1);
    side(NORTH, -gate.half - 6 * 0.42, 1.58, 1);
    side(-gate.half - 6 * 0.42, -gate.half - 0.42, 2, 1);
    side(-gate.half - 0.42, -gate.half, 1.58, 1);
    side(NORTH, STEP_IN, 0.53, 1);
    side(NORTH, STEP_IN, 2.2, -1);
    side(STEP_IN, -gate.half, 0, 1);
    side(STEP_IN, -gate.half, 2.75, -1);
    // The same batch contains the sill joints and cover beds past the gate.
    g.clearRect(0, 0, w, 2);
    g.clearRect(0, h - 2, w, 2);
  });
  for (const { geometry, material } of surfaces) {
    const p = geometry.getAttribute("position"), uv = geometry.getAttribute("uv");
    for (let i = 0; i < p.count; i++) {
      const [s, c] = toLocal(alley, p.getX(i), p.getZ(i));
      uv.setXY(i, c / 2.75, (-gate.half - s) / (-gate.half - NORTH));
    }
    material.map = map;
  }
}

// IMG_3167. Cast chequer, recessed cartouches and two small circular seals.
// Map the six existing pads in plan so the raised frames and slots still show.
function ironCovers(mesh: Surface) {
  const p = mesh.geometry.getAttribute("position"), uv = mesh.geometry.getAttribute("uv");
  for (let i = 0; i < p.count; i++) {
    const [s, c] = toLocal(alley, p.getX(i), p.getZ(i));
    const n = covers.findIndex(([a, b, l, w]) => Math.abs(s - a) <= l / 2 + 0.001 && Math.abs(c - b) <= w / 2 + 0.001);
    const [a, b, l, w] = covers[n];
    const tile = n === 3 || n === 4 ? 1 : n === 2 ? 2 : 0;
    uv.setXY(i, (tile + 0.5 + (c - b) / w) / 3, 0.5 + (s - a) / l);
  }
  mesh.material.map = canvasTexture(768, 168, (g, w, h) => {
    g.fillStyle = "#692e39";
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 3; i++) {
      g.save();
      g.translate(256 * i, 0);
      for (let y = 12; y < h - 10; y += 7) for (let x = 9; x < 248; x += 7) {
        if (i === 1 || (x > 67 && x < 189 && y < 54)) continue;
        g.fillStyle = "#421525";
        g.fillRect(x, y, 5, 5);
        g.fillStyle = "#995960";
        g.fillRect(x, y, 4, 3);
      }
      g.lineWidth = 3;
      g.strokeStyle = "#481829";
      if (i === 1) {
        g.translate(128, h / 2);
        for (const radius of [38, 60, 69]) {
          g.beginPath(); g.arc(0, 0, radius, 0, Math.PI * 2); g.stroke();
        }
        for (let j = 0; j < 24; j++) {
          g.rotate(Math.PI / 12);
          g.fillStyle = "#974f59";
          g.fillRect(-3, 43, 6, 12);
        }
      } else {
        g.strokeRect(68, 13, 120, 39);
        g.fillStyle = "#843e4c";
        g.fillRect(71, 16, 114, 33);
      }
      g.restore();
    }
  });
}

// IMG_3166. Keep the header and the two readable captions. The body of
// the upper notice is deliberately suggested, without inventing wording.
function plates() {
  return canvasTexture(512, 1024, (g, w, h) => {
    g.fillStyle = "#d7d5ce"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#f2f1ec";
    g.fillRect(7, 6, 498, 594);
    g.fillRect(5, 645, 502, 372);
    g.fillStyle = "#38343b"; g.textAlign = "center";
    g.font = "bold 34px sans-serif";
    g.fillText("COMUNIDAD VILLACANA", 256, 71, 440);
    g.fillRect(40, 80, 432, 3);
    for (let i = 0; i < 25; i++) if (![6, 12, 13, 20].includes(i)) {
      const margin = 40 + (i * 53) % 69;
      g.fillRect(margin, 107 + i * 18, 512 - 2 * margin, 6);
    }
    const circle = (x: number, y: number, r: number) => {
      g.beginPath(); g.arc(x, y, r, 0, 2 * Math.PI); g.fill();
    };
    const line = (width: number, ...points: number[]) => {
      g.lineWidth = width; g.beginPath(); g.moveTo(points[0], points[1]);
      for (let i = 2; i < points.length; i += 2) g.lineTo(points[i], points[i + 1]);
      g.stroke();
    };
    g.lineCap = "round"; g.lineJoin = "round";
    for (const [i, text] of [["OBLIGATORIO", "LLEVAR A LOS", "PERROS SUJETOS"],
      ["ES OBLIGATORIO", "RECOGER LOS", "EXCREMENTOS"]].entries()) {
      g.save();
      g.translate(i ? 379 : 133, 772);
      g.fillStyle = "#1e2e62"; circle(0, 0, 110);
      g.fillRect(-118, 119, 236, 112);
      g.strokeStyle = g.fillStyle = "#fffbeb";
      g.font = "bold 28px sans-serif";
      text.forEach((label, j) => g.fillText(label, 0, 150 + 33 * j, 220));
      if (!i) {
        circle(-36, -65, 13);
        line(23, -36,-39, -38,4);
        line(13, -67,4, -40,-39, -9,-14, 22,-10);
        line(15, -68,53, -38,2, -9,55);
        line(4, 18,-10, 53,15);
      } else {
        line(17, -72,-60, -43,-31, -36,-10);
        line(9, -34,-16, -23,16, -30,43, -48,18, -37,-12);
        circle(-32, 58, 6); circle(-44, 61, 5);
      }
      line(21, 13,27, 51,26, 57,9, 69,11);
      for (const x of [10, 45]) line(7, x-4,51, x+3,30, x+11,51);
      line(6, 12,27, -1,12);
      g.restore();
    }
    for (const x of [18, 494]) for (const y of [18, 586, 657, 1004]) {
      g.fillStyle = "#767575"; circle(x, y, 5);
    }
  });
}
