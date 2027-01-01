import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { garden } from "../../../../data/south_pool_garden.json";
import { draw, hash, plainTileCanvas } from "../../../elena-walkway-canvas";
import type { Vec2 } from "../../../types";

function finishMap(image: HTMLCanvasElement) {
  const map = new T.CanvasTexture(image);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 8;
  return map;
}

// A second, bounded print on the original triangles. The lawn follows the
// survey and the tiles follow the ramp. Neither gets a second ray surface.
function printOn(
  material: T.MeshStandardMaterial, image: HTMLCanvasElement,
  [x, z]: number[], [dx, dz]: number[], width: number, depth: number,
) {
  const map = finishMap(image);
  const axes = new T.Matrix3().set(
    dx / width, dz / width, 0.5 - (x * dx + z * dz) / width,
    -dz / depth, dx / depth, 0.5 + (x * dz - z * dx) / depth,
    0, 0, 1,
  );
  material.customProgramCacheKey = () => "L3-print";
  material.onBeforeCompile = shader => {
    shader.uniforms.printMap = { value: map };
    shader.uniforms.printAxes = { value: axes };
    shader.vertexShader = "uniform mat3 printAxes; varying vec2 vPrint;\n" +
      shader.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
        vPrint = (printAxes * vec3(position.xz, 1.)).xy;`);
    shader.fragmentShader = "uniform sampler2D printMap; varying vec2 vPrint;\n" +
      shader.fragmentShader.replace("#include <map_fragment>", `#include <map_fragment>
        vec2 du = dFdx(vPrint), dv = dFdy(vPrint);
        if (all(lessThan(abs(vPrint - .5), vec2(.5)))) {
          diffuseColor.rgb = textureGrad(printMap, vPrint, du, dv).rgb;
        }`);
  };
  material.addEventListener("dispose", () => map.dispose());
  return material;
}

// IMG_2645 crops the left end. Infer one narrow margin around the existing
// frame and use the kit's plain clay squares with a pale stone perimeter.
export function seatPaving(turf: T.MeshStandardMaterial) {
  const seat = garden.find(p => p.id === "west-garden-seat")!;
  const angle = T.MathUtils.degToRad(seat.yaw);
  const image = draw(512, 320, g => {
    g.fillStyle = "#d6c8b1";
    g.fillRect(0, 0, 512, 320);
    g.drawImage(plainTileCanvas(8, 5), 10, 10, 492, 300);
    for (let i = 0; i < 8000; i++) {
      g.fillStyle = i % 2 ? "#edd0af33" : "#543e3022";
      g.fillRect(hash(i, 1) * 512, hash(i, 2) * 320, 2, 2);
    }
  });
  return printOn(turf, image, seat.at, [Math.cos(angle), -Math.sin(angle)], 2.12, 1.32);
}

// IMG_2980 and reverse IMG_2640. Slots across the side lane beside the
// flower, clear of the panel surround. Module count and ends inferred.
export function courtDrain(tile: T.MeshStandardMaterial, start: Vec2, end: Vec2) {
  const image = draw(1024, 64, g => {
    g.fillStyle = "#693229";
    g.fillRect(0, 0, 1024, 64);
    for (let i = 0; i < 8; i++) {
      g.fillStyle = "#994b3a";
      g.fillRect(i * 128 + 1, 2, 125, 60);
      for (let j = 0; j < 8; j++) {
        const x = i * 128 + 5 + j * 15;
        g.fillStyle = "#ce8662";
        g.fillRect(x, 8, 10, 49);
        g.fillStyle = "#361c1a";
        g.fillRect(x, 8, 8, 47);
      }
    }
  });
  const dx = end[0] - start[0], dz = end[1] - start[1], width = Math.hypot(dx, dz);
  return printOn(tile, image, [start[0] + dx / 2, start[1] + dz / 2], [dx / width, dz / width], width, 0.13);
}

// IMG_2977. The exposed broken edge is buff above a thin shadow on white
// render. Leave the toe, tread planes and all three riser heights untouched.
export function stoneNose() {
  const map = finishMap(draw(512, 64, g => {
    g.fillStyle = "#fff9ef";
    g.fillRect(0, 0, 512, 64);
    for (let x = 0; x < 512; x++) {
      const h = 15 + Math.sin(x * 0.11) + hash(x, 2) * 2;
      g.fillStyle = "#897a65";
      g.fillRect(x, 0, 1, h + 2);
      g.fillStyle = "#cbb694";
      g.fillRect(x, 0, 1, h);
      for (let j = 0; j < 12; j++) {
        g.fillStyle = j % 2 ? "#ffefcd75" : "#70564166";
        g.fillRect(x, hash(x, j) * h, 2, 1);
      }
    }
    g.fillStyle = "#776652";
    for (const x of [0, 102, 234, 312, 419]) g.fillRect(x, 0, 3, 16);
  }));
  map.wrapS = T.RepeatWrapping;
  return new T.MeshStandardMaterial({ map, roughness: 0.94 });
}

// One ceramic sheet for the gate lettering and the small house plates.
// A separate quad per line leaves the plaster visible between the tiles.
export function streetTiles() {
  const labels = ["67", "39", "CALLE", "DE", "JORGE", "57", "55", "63"];
  const map = finishMap(draw(384, 1024, g => {
    g.fillStyle = "#152542";
    g.fillRect(0, 0, 384, 1024);
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillStyle = g.strokeStyle = "#fff7e6";
    g.lineWidth = 5;
    labels.forEach((label, i) => {
      g.font = "bold 91px serif";
      g.strokeRect(9, i * 128 + 9, 366, 110);
      g.save();
      g.translate(192, i * 128 + 69);
      g.scale(310 / g.measureText(label).width, 1);
      g.fillText(label, 0, 0);
      g.restore();
    });
  }));
  const faces: T.BufferGeometry[] = [];
  function plate(frame: T.Matrix4, label: string, x: number, y: number, z: number) {
    const i = labels.indexOf(label);
    const face = new T.PlaneGeometry(label.length * 0.078, 0.142);
    const uv = face.attributes.uv, flip = frame.determinant() < 0;
    for (let j = 0; j < uv.count; j++)
      uv.setXY(j, flip ? 1 - uv.getX(j) : uv.getX(j), 1 - (i + 1 - uv.getY(j)) / labels.length);
    faces.push(face.translate(x, y, z).applyMatrix4(frame));
  }
  return { plate, mesh() {
    const mesh = new T.Mesh(mergeGeometries(faces)!, new T.MeshStandardMaterial({ map, side: T.DoubleSide }));
    mesh.name = "jorge-ceramics";
    mesh.receiveShadow = true;
    return mesh;
  }};
}
