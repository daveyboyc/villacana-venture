import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { carParkCar, type CarStyle } from "../../../car-park-cars";
import inventory from "../../../../data/dali_car_park_details.json";
import { pilotMaterial } from "../../render/materials/common";
import { grade, road, street } from "../D2/plan";

// IMG_2269, 2270, 2276 and 2554. Keep the crossing and tapered Eva end vacant.
// Combine the reference kit's parts by car so the pilot can still cull each one.
export function addVehicles(group: THREE.Group) {
  const finish = pilotMaterial({
    key: "dali-vehicle",
    params: { vertexColors: true },
    surface: `
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  s.albedo=vec3(1.);
  s.rough=uv.x;
  s.metal=uv.y;
  return s;
}`,
  });

  for (const item of inventory.parkedCars.items) {
    if (item.ring !== 1 || ![2, 5, 9, 13].includes(item.bay)) continue;
    const kit = carParkCar({style: item.style as CarStyle, color: item.color, modelUrl: ""});
    const parts: THREE.BufferGeometry[] = [];
    let tyreStart = -1, tyreCount = 0, vertexOffset = 0;
    kit.updateMatrixWorld(true);
    kit.traverse(child => {
      if (!(child instanceof THREE.Mesh)) return;
      const material: THREE.MeshStandardMaterial = child.material;
      // Never change the shared reference geometries or their material cache.
      const geo = child.geometry.index ? child.geometry.toNonIndexed() : child.geometry.clone();
      geo.applyMatrix4(child.matrixWorld);
      const count = geo.getAttribute("position").count;
      if (child.name.endsWith("-tyres")) {
        tyreStart = vertexOffset;
        tyreCount = count;
      }
      vertexOffset += count;
      const colors = new THREE.BufferAttribute(new Float32Array(count * 3), 3);
      const surface = new THREE.BufferAttribute(new Float32Array(count * 2), 2);
      for (let i = 0; i < count; i++) {
        const { r, g, b } = material.color;
        colors.setXYZ(i, r, g, b);
        surface.setXY(i, material.roughness, material.metalness);
      }
      geo.setAttribute("color", colors);
      geo.setAttribute("uv", surface);
      parts.push(geo);
    });
    const body = mergeGeometries(parts);
    for (const part of parts) part.dispose();
    if (!body) throw Error('Incompatible vehicle parts');
    body.computeBoundingBox();
    const box = body.boundingBox!;
    // Use compact variants to keep both bumpers inside the T and back kerb.
    const scale = Math.min(1, 4.18 / (box.max.x - box.min.x));
    body.scale(scale, scale, scale);
    const s = 2 + (item.bay + .5) * 2.48;
    const [x,z] = street(s, 4.29);
    const car = new THREE.Mesh(body, finish);
    car.userData.tyres = { start: tyreStart, count: tyreCount };
    car.name = "D2P-car-" + item.bay;
    car.rotation.y = Math.atan2(road.ax, road.az) + (item.reversed ? Math.PI : 0);
    // Positive local z points south for the nose-in orientation.
    car.rotateX(Math.atan((grade(2) - grade(44)) / 42) * (item.reversed ? -1 : 1));
    car.position.set(x, grade(s), z);
    car.castShadow = car.receiveShadow = true;
    group.add(car);
  }
}
