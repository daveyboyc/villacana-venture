import * as T from "three";

// Repeat eight tiles. The corner cuts and their glazed inserts share vertices.
export function clay(cut: boolean) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  const g = canvas.getContext("2d")!;
  let seed = 390;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  g.fillStyle = "#c5b7a4";
  g.fillRect(0, 0, 1024, 1024);
  function polygon(x: number, y: number, r: number, c: number, colour: string) {
    g.fillStyle = colour;
    g.beginPath();
    for (const [a, b] of [
      [-r, -c],
      [-c, -r],
      [c, -r],
      [r, -c],
      [r, c],
      [c, r],
      [-c, r],
      [-r, c],
    ])
      g.lineTo(x + a, y + b);
    g.closePath();
    g.fill();
  }
  for (let i = 0; i <= 8; i++)
    for (let j = 0; j <= 8; j++) {
      const x = i * 128,
        y = j * 128;
      polygon(
        x + 64,
        y + 64,
        cut ? 61 : 60,
        cut ? 26 : 60,
        `hsl(${14 + rand() * 7} 39% ${48 + rand() * 10}%)`,
      );
      if (cut) polygon(x, y, 32, 0, (i + j) % 2 ? "#ae7051" : "#c48c61");
    }
  for (let i = 0; i < 150000; i++) {
    g.fillStyle = rand() < 0.5 ? "#ffffff12" : "#411e1615";
    g.fillRect(rand() * 1024, rand() * 1024, 1 + rand() * 3, 1 + rand() * 3);
  }
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.anisotropy = 8;
  return new T.MeshStandardMaterial({ map, roughness: 0.84 });
}
