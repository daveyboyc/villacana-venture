import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { draw, elenaFloorCanvas, hash, pebbleCanvas, plainTileCanvas } from "../../../elena-walkway-canvas";
import { silviaPavingMaterial } from "../../../silvia-paving";
import { passageRect } from "../../../south-pool-passage";
import { surfaceGeometry } from "../../../smooth-path";
import { panels } from "../../../../data/south_pool_arcade_floor.json";

// Keep the 4:1 Silvia paving grid and worn clay. The small blue-and-white
// ceramics in IMG_2979 and 2980 have several different heraldic designs.
export function arcadePaving() {
  const material = silviaPavingMaterial();
  const canvas: HTMLCanvasElement = material.map!.image;
  const g = canvas.getContext("2d")!;
  const motifs = elenaFloorCanvas(true);
  const unit = canvas.width / 17;
  // Interior insert centres in the 20-unit source repeat, x + 7y ≡ 0 mod 10.
  const faces = [[3,1], [6,2], [9,3], [12,4], [15,5], [8,6], [11,7], [4,8]];
  for (let i = 0; i < 17; i++) for (let j = 0; j < 17; j++) {
    if ((i - 3 + 13 * (j - 4)) % 17 !== 0) continue;
    const [x, y] = faces[Math.floor(hash(i, j) * faces.length)];
    g.drawImage(motifs, x * 60 - 28, (20-y) * 60 - 28, 56, 56,
      i * unit + 2, j * unit + 2, unit - 4, unit - 4);
  }
  return material;
}

const size = 512;

// IMG_2980 shows eight pale leaves with a small round hub. Keep the kit's
// mitred dark border but replace the six-lobed centre inside its stone ring.
function flower() {
  const c = pebbleCanvas(size, size);
  const g = c.getContext("2d")!;
  const r = size * 0.388;
  g.translate(size / 2, size / 2);
  g.beginPath();
  g.arc(0, 0, r, 0, Math.PI * 2);
  g.clip();
  g.fillStyle = "#766d62";
  g.fillRect(-r, -r, 2*r, 2*r);
  // Stagger the stones on successive arcs. Their direction changes at
  // each petal edge, from radial pale stones to tangential dark infill.
  for (let row = 1; row <= 23; row++) {
    const radius = 8.6 * row;
    const count = Math.round(2 * Math.PI * radius / 8.8);
    for (let i = 0; i < count; i++) {
      const k = row * 200 + i;
      const a = (i + 0.5 * (row % 2) + hash(k, 1) * 0.3) * 2 * Math.PI / count;
      const d = radius + 2.4 * (hash(k, 2) - 0.5);
      const leaf = Math.cos(4*a) ** 2 > (d / r) ** 1.55;
      const pale = leaf && hash(k, 3) > 0.22;
      const v = Math.floor(hash(k, 4) * 47 + (pale ? 155 : 35));
      g.fillStyle = `rgb(${v+10},${v+4},${v-6})`;
      g.beginPath();
      g.ellipse(d * Math.cos(a), d * Math.sin(a), 4.1 + hash(k, 5), 2.6 + hash(k, 6),
        a + (leaf ? 0 : Math.PI/2) + 0.55 * (hash(k, 7) - 0.5), 0, Math.PI * 2);
      g.fill();
    }
  }
  g.beginPath();
  g.arc(0, 0, 9, 0, Math.PI * 2);
  g.fillStyle = "#d1bea1";
  g.fill();
  return c;
}

// A flush cut in the existing sloping tile surface, never a raised decal.
// All three panels share one atlas and draw. The shaded ends are less
// legible than the court. Their exact motifs remain estimates.
export function arcadePanels(ground: (x: number, z: number) => number,
  local: (x: number, z: number) => number[]) {
  const stones = flower();
  const border = plainTileCanvas(6, 6);
  const atlas = draw(size, size * panels.length, g => {
    panels.forEach(({ wear }, i) => {
      g.save();
      g.translate(0, size * i);
      g.drawImage(border, 0, 0, size, size);
      const edge = size / 12;
      g.drawImage(stones, edge, edge, size - edge*2, size - edge*2);
      g.fillStyle = `rgba(161,149,126,${wear})`;
      g.fillRect(edge, edge, size - edge*2, size - edge*2);
      g.restore();
    });
  });
  const map = new T.CanvasTexture(atlas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 8;
  const holes = panels.map(({ station, width }) => {
    const h = width / 2;
    return passageRect(station - h, station + h, -h, h);
  });
  const pieces = holes.map((ring, i) => {
    const geo = surfaceGeometry([[ring]], ground, 0, 0);
    const { position, uv } = geo.attributes;
    const { station, width } = panels[i];
    for (let j = 0; j < position.count; j++) {
      const [s, q] = local(position.getX(j), position.getZ(j));
      uv.setXY(j, 0.5 + q / width, 1 - (i + 0.5 - (s - station) / width) / panels.length);
    }
    return geo;
  });
  return { holes, geometry: mergeGeometries(pieces)!,
    material: new T.MeshStandardMaterial({ map, color: 0xe3d9ca, roughness: 0.96 }) };
}
