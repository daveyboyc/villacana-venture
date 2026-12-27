import * as THREE from "three";
import north from "../../../data/elena_north.json";
import { frameFrom, toLocal, toWorld, type P2 } from "../util/geom";
import { mulberry32, range } from "../util/rng";
import { GATE, WALK, WALK_FLOOR } from "./site";

type Leaves = { add(pose: THREE.Matrix4, tint: THREE.Color): void };
type Twig = (x: number, y: number, z: number, tx: number, ty: number, tz: number,
  radius: number, tipRadius: number) => void;

/** Append to the existing hedge and bark batches just after the six clipped
 * walkway crowns. Shoot lengths, colour and trimming are provisional. */
export function addElenaPlantFinish(hedge: Leaves, density: number,
  cores: THREE.BufferGeometry[], twig: Twig): void {
  const d = Math.min(1, density);
  const pose = new THREE.Matrix4(), scale = new THREE.Vector3();
  const turn = new THREE.Euler(), rotation = new THREE.Quaternion();
  const bud = new THREE.Vector3(), tone = new THREE.Color();
  // Opposed, broad leaves with a shorter, upright pair at the centre.
  // The whole shoot shares a tint; older leaves are darker underneath.
  function flush(root: THREE.Vector3, yaw: number, pitch: number, length: number,
    light: number, random: () => number) {
    const olive = random();
    for (let j = 0; j < 5; j++) {
      const side = j % 2 ? -1 : 1;
      const tilt = pitch + (j < 2 ? .38 : j < 4 ? .02 : -.46);
      const azimuth = yaw + side * (j < 2 ? 1.25 : j < 4 ? .59 : .13);
      turn.set(tilt, azimuth, side * range(random, .12, .56), "YXZ");
      const size = length * range(random, .82, 1.12) * (j === 4 ? .78 : 1);
      pose.compose(root, rotation.setFromEuler(turn), scale.set(1.16 * size, size, size));
      tone.setRGB(.044 + olive * .048, .116 + olive * .056, .027 + olive * .01);
      hedge.add(pose, tone.multiplyScalar(light * (.74 + .13 * j) * range(random, .84, 1.14)));
    }
  }

  // IMG_2459. Pick actual vertices on the two potted shrubs, concentrating
  // the pale new tips on the shoulders facing the light from the courtyard.
  const pots = mulberry32(2459);
  for (const crown of cores.slice(-6, -4)) {
    const points = crown.getAttribute("position");
    for (let i = 0; i < 240 * d; i++) {
      bud.fromBufferAttribute(points, Math.floor(pots() * points.count));
      const [a, c] = toLocal(WALK, bud.x, bud.z);
      const height = bud.y - WALK_FLOOR;
      if (a > 8.43 || height < .62 || Math.abs(c) < .57 || Math.abs(c) > 1.48) continue;
      const sky = THREE.MathUtils.smoothstep(height, .73, 1.26);
      const yaw = Math.atan2(bud.x - WALK.ox - WALK.ax * 8.25 - WALK.cx * Math.sign(c),
        bud.z - WALK.oz - WALK.az * 8.25 - WALK.cz * Math.sign(c));
      flush(bud, yaw, 1.45 - .77 * sky, range(pots, .058, .093), .46 + .84 * sky, pots);
    }
  }

  // IMG_2974. New shoots on the lane face of the same thirteen stems
  // below the grille in addElenaGrilleClimber. Leave the kerb exposed.
  const { from, to } = north.lane;
  const f = frameFrom(from as P2, [to[0] - from[0], to[1] - from[1]]);
  const hedgeRng = mulberry32(2974);
  const outward = Math.atan2(-f.cx, -f.cz);
  for (let i = 0; i < 13; i++) {
    const s = 18.65 + .10 * i, c = Math.max(1.04, 1.32 - .341 * (s - 18.55));
    const [x, z] = toWorld(f, s, c);
    for (let j = 0; j < 9 * d; j++) {
      const y = .29 + .345 * ((j * .618 + hedgeRng() * .23) % 1);
      const depth = range(hedgeRng, .105, .177) * (y > .56 ? .67 : 1);
      const [tx, tz] = toWorld(f, s + range(hedgeRng, -.065, .065), c - depth);
      twig(x, Math.min(.32, y - .024), z, tx, y, tz, .004, .0015);
      const yaw = outward + range(hedgeRng, -.54, .54);
      flush(bud.set(tx, y, tz), yaw, 1.88 - 1.78 * y, range(hedgeRng, .061, .087),
        .22 + 1.52 * y, hedgeRng);
      flush(bud.lerp(new THREE.Vector3(x, Math.min(.32, y - .024), z), .25),
        yaw + .68, 1.34, .074, .23 + .88 * y, hedgeRng);
    }
  }

  // The nearest stem stands 135 mm back from the short return kerb.
  // Fan its low branches towards the arch to cover the bare soil above
  // the rim, keeping the ends inside the pier and the lane edge clear.
  const front = mulberry32(297419);
  const [x, z] = toWorld(f, 19.85, 1.04);
  const facing = Math.atan2(f.ax, f.az);
  const root = new THREE.Vector3(x, .265, z);
  for (let j = 0; j < Math.ceil(32 * Math.sqrt(d)); j++) {
    const t = (j * .618 + front() * .14) % 1;
    const y = .255 + .338 * t;
    const c = range(front, .89, 1.005);
    const s = range(front, 19.936, 19.98) - .045 * t * t;
    const [tx, tz] = toWorld(f, s, c);
    twig(x, root.y, z, tx, y, tz, .005, .0017);
    flush(bud.set(tx, y, tz), facing, 1.46 - .81 * t, range(front, .071, .087),
      .67 + .67 * t, front);
    flush(bud.lerp(root, .32), outward, 1.26, .079, .53 + .41 * t, front);
  }

  // IMG_2974 / 2806. A clipped skirt rises into taller glossy leaves
  // beyond the lamp. Use the first four west troughs in architecture.
  // Heights and shade are estimates. Keep the barred bay between the
  // second and third troughs open, and the gate end low.
  const edge = new THREE.Vector3();
  const profiles = [
    // centre, crown height above paving, brightness, lean
    [1.30, .84, 1.03, .04], [2.20, 1.13, .90, -.08],
    [4.70, 1.39, .86, .09], [5.60, 1.73, .72, .04],
  ];
  for (const [a, height, light, lean] of profiles) {
    const [rx, rz] = toWorld(GATE, a, 1.09);
    const forkY = .36 + .18 * (height - .4);
    twig(rx, .308, rz, rx, forkY, rz, .034, .022);
    // A pair of low, interlocking lobes and a taller offset leader.
    // Each gets a closed shaded interior and sprays rooted on its faces.
    const lobes = [
      [-.195, .56, .204, .151, .14],
      // Tuck the shoulder under the second leader, clear of the sill at 2.47.
      [a === 2.20 ? .016 : .188, .59, a === 2.20 ? .094 : .197, .163, .148],
      [lean, .58 + (height - .58) * .5, .255, .172, (height - .58) * .5],
    ];
    for (const [index, [offset, y, radius, width, rise]] of lobes.entries()) {
      const shoots = mulberry32(280600 + Math.round(a * 10) * 3 + index);
      const [cx, cz] = toWorld(GATE, a + offset, 1.068);
      twig(rx, forkY, rz, cx, y, cz, .017, .009);
      const mass = new THREE.IcosahedronGeometry(1, 1);
      const points = mass.getAttribute("position");
      for (let k = 0; k < points.count; k++) {
        const u = points.getX(k), v = points.getY(k), w = points.getZ(k);
        const ripple = 1 + .084 * Math.sin(6*u + 5*v + 3*w + a);
        const [px, pz] = toWorld(GATE, a + offset + radius*u*ripple + lean*v*.35,
          1.068 + width*w*ripple);
        points.setXYZ(k, px, y + rise*v*ripple, pz);
      }
      mass.computeVertexNormals();
      cores.push(mass);
      const count = Math.ceil((24 + rise * 72) * Math.sqrt(d));
      for (let j = 0; j < count; j++) {
        const k = 3 * Math.floor(shoots() * points.count / 3);
        bud.fromBufferAttribute(points, k).lerp(edge.fromBufferAttribute(points, k+1), shoots());
        bud.lerp(edge.fromBufferAttribute(points, k+2), 1 - Math.sqrt(shoots()));
        const v = (bud.y - y) / rise;
        const yaw = Math.atan2(bud.x - cx, bud.z - cz);
        const size = range(shoots, .079, .113);
        flush(bud, yaw, 1.33 - .83*v, size, light * (.94 + .39*v), shoots);
      }
    }
  }

  // IMG_2974. Only a narrow clipped edge fits between the last two
  // trough rims and the grille sill. Their actual depth is provisional.
  const jade = mulberry32(297465);
  for (const centre of [6.5, 7.4]) {
    for (let j = 0; j < 6; j++) {
      const station = centre + (j - 2.5) * .126;
      const [x,z] = toWorld(GATE, station, .841);
      const y = range(jade,.442,.476);
      twig(x,.31,z,x,y,z,.007,.004);
      const crown = new THREE.IcosahedronGeometry(1,1)
        .scale(.079,.086,.012).rotateY(-Math.atan2(GATE.az,GATE.ax)).translate(x,y,z);
      cores.push(crown);
      const points = crown.getAttribute("position");
      for (let k = 0; k < Math.ceil(18 * Math.sqrt(d)); k++) {
        const i = 3 * Math.floor(jade() * points.count / 3);
        bud.fromBufferAttribute(points,i).lerp(edge.fromBufferAttribute(points,i+1),jade());
        const lift = (bud.y - y) / .086;
        flush(bud,outward,1.14 - .62*lift,.018,.95 + .38*lift,jade);
      }
    }
  }

  // IMG_2974. A tangled broadleaf vine spills over the patio wall on
  // the near side of the timber doors. Follow the same lane frame and
  // door anchor as architecture. The hidden branches are provisional.
  const patio = north.walls.find(w => w.id === "elena-north-patio-east")!;
  const door = patio.doors[0];
  const lane = frameFrom([GATE.ox,GATE.oz],[f.ax,f.az]);
  const mid = toLocal(lane,door.at[0],door.at[1])[0];
  const point = (s: number, depth: number, height: number) => {
    const [x,z] = toWorld(lane,mid+s,-depth);
    return new THREE.Vector3(x,patio.height+height,z);
  };
  const wood = (p: THREE.Vector3, q: THREE.Vector3, radius: number) =>
    twig(p.x,p.y,p.z,q.x,q.y,q.z,radius,.65*radius);
  const vine = mulberry32(297418);
  const growth = mulberry32(297436);
  const joints = [
    point(-.68,1.18,.43), point(-.21,1.13,.50), point(.27,1.17,.433),
    point(.65,1.15,.435), point(1.14,1.13,.245), point(1.58,1.14,.35),
    point(1.97,1.15,.23), point(2.41,1.13,.37),
  ];
  // Start behind the wall cap, leaving the timber and twin rises visible.
  wood(point(1.27,1.17,-.19),joints[4],.034);
  for (let i = 1; i < joints.length; i++) {
    wood(joints[i-1],joints[i],.022);
    for (let j = 0; j < 7; j++) {
      const base = joints[i-1].clone().lerp(joints[i],(j+vine())/7);
      const aboveDoor = i <= 4;
      const elbow = base.clone().addScaledVector(new THREE.Vector3(f.ax,0,f.az),range(vine,-.12,.12));
      elbow.y += range(vine,.035,.18);
      const tip = elbow.clone().addScaledVector(new THREE.Vector3(f.cx,0,f.cz),range(vine,.08,.245));
      tip.y = Math.max(patio.height + (aboveDoor ? .435 : .19), elbow.y + range(vine,-.27,.18));
      wood(base,elbow,.009);
      wood(elbow,tip,.006);
      for (let k = 0; k < Math.ceil(7*Math.sqrt(d)); k++) {
        bud.copy(elbow).lerp(tip,growth());
        const sky = THREE.MathUtils.smoothstep(bud.y-patio.height,.24,.69);
        flush(bud,outward+Math.PI+range(growth,-1.54,1.54),range(growth,.78,1.99),
          range(growth,.085,.118),.72+.90*sky,growth);
      }
    }
  }

  // The older runner lies against the coping. Bend its ends down the
  // street face only beyond the ceramic plates. The twin hood rises
  // 250 mm above its base, so the gate-side sprays sit higher.
  const lower = mulberry32(297419);
  const curtain = [
    point(-1.70,1.04,.391), point(-1.13,1.01,.46), point(-.73,1.04,.405),
    point(-.22,1.06,.42), point(.29,1.015,.401), point(.796,1.02,.39),
    point(.87,.98,.16), point(1.18,.96,.111), point(1.51,1.035,.189),
    point(1.94,.955,.12), point(2.22,.96,.192), point(2.53,1.028,.117),
  ];
  wood(joints[4],curtain[7],.029);
  for (let i = 1; i < curtain.length; i++) {
    const a = curtain[i-1], b = curtain[i];
    wood(a,b,.015);
    for (let j = 0; j < 7; j++) {
      const base = a.clone().lerp(b,(j+.5)/7);
      const [s] = toLocal(lane,base.x,base.z);
      const hood = s < mid+.795;
      const height = hood ? .38 : .123;
      const tip = point(s-mid + range(lower,-.039,.039),range(lower,.912,1.22),
        height + range(lower,0,hood ? .125 : .207));
      wood(base,tip,.007);
      for (let k = 0; k < Math.ceil(5*Math.sqrt(d)); k++) {
        bud.copy(base).lerp(tip,(k+1)/5);
        const size = Math.min(.093, (bud.y-patio.height-(hood ? .30 : .055))*.8);
        flush(bud,outward+Math.PI+range(lower,-1.25,1.25),range(lower,.61,2.21),
          size,range(lower,.75,1.40),lower);
      }
    }
  }
  for (const [index, offset, drop] of [[7,1.08,.095],[8,1.39,.205],[9,1.91,.132],[10,2.31,.242]]) {
    const lip = point(offset,.814,.104);
    const end = point(offset+.064,.811,-drop);
    wood(curtain[index],lip,.008);
    wood(lip,end,.005);
    for (let i=0; i<=14; i++) {
      bud.copy(lip).lerp(end,i/14);
      flush(bud,outward+Math.PI+range(lower,-1.5,1.5),range(lower,1.64,2.61),
        .033,range(lower,.72,1.29),lower);
    }
  }
}
