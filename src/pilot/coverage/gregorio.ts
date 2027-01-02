import { BufferGeometry, Float32BufferAttribute, BoxGeometry, DoubleSide, EdgesGeometry, Group, MeshStandardMaterial, type Material, PlaneGeometry, InstancedMesh, Line, Matrix4, Mesh, Raycaster, Scene, Texture, Vector3, type Object3D } from "three";
import { indexGregorio } from "./gregorioAccess";
import { paving, matchAsphalt } from "./gregorioPaving";
import { palmBark } from "../../gregorio-finishes";
import { dressCrowns, gardenAndFittings } from "./gregorioGarden";
import { addGregorioRestaurant } from "../../gregorio-restaurant";
import { addGregorioSurroundings } from "../../gregorio-surroundings";
import { plantModel, plantYaw, type SpriteKind, type SpritePlacement } from "../../sprites";
import { batchStatic } from "../../static-batch";
import data from "../../../data/gregorio_surroundings.json";
import { BOOM_HEIGHT, BOOM_DEPTH, REST_POST } from "../../car-park-barrier";
import { distToPolyline, pointInPoly, lerp, type P2 } from "../util/geom";
import { MeshBuilder } from "../util/mesh";
import { polylineRibbon } from "../../mesh-kit";
import { siteY } from "../../terrain";
import { apronY, entrance, forward, shoulderDirection } from "./gregorioFloor";
import { B0_OFFSET, BOLIVIA_PTS, NORTH_ENTRANCE_RING } from "../areas/X3/plan";

// The Base triangles subdivide independently. Redraping their T-junctions
// over the steeper X3 transition opens cracks. Sample the same ribbon with
// shared vertices across each row, including the bend and both end edges.
function luzGrid() {
  const { points, width } = data.calleDeLaLuz;
  const ring = polylineRibbon(points as P2[], width);
  const across = 52, rows = 100;
  const grid = new PlaneGeometry(1, 1, across, rows * (points.length - 1));
  const { position, uv } = grid.attributes;
  for (let j = 0; j < position.count; j++) {
    const row = Math.floor(j / (across + 1)) / rows;
    const k = Math.min(points.length - 2, Math.floor(row));
    const t = row - k, u = (j % (across + 1)) / across;
    const b = ring.length - 1 - k;
    const coord = (axis: number) =>
      (1-u) * ((1-t) * ring[k][axis] + t * ring[k+1][axis]) +
      u * ((1-t) * ring[b][axis] + t * ring[b-1][axis]);
    const x = coord(0), z = coord(1);
    position.setXYZ(j, x, siteY(x,z) + 0.27, z);
    uv.setXY(j, x, z);
  }
  return grid;
}

// Fill only the exposed ground between the unkerbed end and X3's
// entrance polygon. The shoulder is inferred. Continue the Base asphalt finish,
// keep the separate inferred footprint and tuck the far edge below X3's existing paving.
function luzMargin(road: Mesh<PlaneGeometry>, grade: (x: number, z: number) => number) {
  const across = road.geometry.parameters.widthSegments;
  const rows = 32;
  const grid = new PlaneGeometry(1, 1, across, rows);
  const p = road.geometry.attributes.position;
  for (let i = 0; i <= across; i++) {
    const x = p.getX(i), z = p.getZ(i);
    const [ex,ez] = entrance(x,z,...forward);
    for (let j = 0; j <= rows; j++) {
      const u = lerp(ex,x,j/rows), v = lerp(ez,z,j/rows);
      const y = j === rows ? p.getY(i) : grade(u,v) - B0_OFFSET - (j === 0 ? 0.025 : 0);
      grid.attributes.position.setXYZ(j*(across+1)+i, u, y, v);
    }
  }
  grid.computeVertexNormals();
  const margin = new Mesh(grid, road.material);
  margin.name = "gregorio-luz-margin";
  margin.userData = { referenceSurface: true, noBatch: true, confidence: "inferred" };
  margin.receiveShadow = true;
  return margin;
}

// Carry the outer lip into X3 rather than closing it with a vertical face.
// Share all vertices along the two source edges. The material is inferred,
// and the heights come from the same terrain callback as the road.
function luzShoulder(road: Mesh<PlaneGeometry>, mouth: Mesh<PlaneGeometry>, grade: (x: number, z: number) => number) {
  const start = mouth.geometry.parameters.heightSegments;
  const rows = start + road.geometry.parameters.heightSegments / 2;
  const across = 64;
  const grid = new PlaneGeometry(1, 1, across, rows);
  for (let j = 0; j <= rows; j++) {
    const source = j < start ? mouth : road;
    const p = source.geometry.attributes.position;
    const k = (j < start ? j : j-start) * (source.geometry.parameters.widthSegments+1);
    const x = p.getX(k), z = p.getZ(k);
    const [ex,ez] = entrance(x,z,...shoulderDirection);
    for (let i = 0; i <= across; i++) {
      const t = i/across;
      const u = lerp(x,ex,t), v = lerp(z,ez,t);
      const y = grade(u,v) - B0_OFFSET - (i === across ? 0.03 : 0);
      grid.attributes.position.setXYZ(j*(across+1)+across-i,u,i ? y : p.getY(k),v);
    }
  }
  grid.computeVertexNormals();
  const shoulder = new Mesh(grid, mouth.material);
  shoulder.name = "gregorio-luz-shoulder";
  shoulder.userData = { ...mouth.userData };
  shoulder.receiveShadow = true;
  return shoulder;
}

// Most of the ribbon is on a single surveyed datum. Cache that offset
// only inside cells whose four corners agree. Keep sampling the actual
// walking function across mixed cells, including the X3 transition.
function localGrade(terrainY: (x: number, z: number) => number) {
  const corners = new Map<number, number>();
  function offset(x: number, z: number) {
    const key = x+65536*z;
    if (!corners.has(key)) corners.set(key,terrainY(x,z)-siteY(x,z));
    return corners.get(key)!;
  }
  return (x: number, z: number) => {
    const i = Math.floor(x), j = Math.floor(z);
    const a = offset(i,j), b = offset(i+1,j), c = offset(i,j+1), d = offset(i+1,j+1);
    return Math.max(a,b,c,d) - Math.min(a,b,c,d) < 1e-6 ? siteY(x,z)+a : terrainY(x,z);
  };
}

// terrainY samples the authored edge at discrete offsets. A coarse
// triangle straddling one of those steps bridges up to 14 cm of height.
// The margin needs the actual translated entrance edges and vertical
// risers. Keep the older bevel fitter for the other surfaces only.
function fitTransitions(mesh: Mesh, grade: (x: number, z: number) => number) {
  const original = mesh.geometry;
  const points = Array.from(original.attributes.position.array);
  const indices: number[] = [];
  const cuts = new Map<string, number[]>();
  function cut(i: number, j: number): number[] {
    const key = i + "," + j;
    const prior = cuts.get(key);
    if (prior) return prior;
    const x = points[3*i], z = points[3*i+2], y = points[3*i+1];
    const u = points[3*j], v = points[3*j+2];
    let lo = 0, hi = 1;
    for (let k = 0; k < 10; k++) {
      const t = (lo+hi)/2;
      if (Math.abs(grade(lerp(x,u,t),lerp(z,v,t)) - B0_OFFSET - y) < .06) lo = t;
      else hi = t;
    }
    // Keep both sampled endpoints clear of the short bevel after Float32
    // quantisation of world positions roughly 110 metres from the origin.
    const pad = Math.min(.25,.00005 / Math.hypot(x-u,z-v));
    lo = Math.min(1-2*pad,Math.max(pad,lo));
    hi = Math.max(2*pad,Math.min(1-pad,hi));
    const a = points.length/3;
    points.push(lerp(x,u,lo), y, lerp(z,v,lo), lerp(x,u,hi), points[3*j+1], lerp(z,v,hi));
    cuts.set(key,[a,a+1]);
    cuts.set(j + "," + i,[a+1,a]);
    return [a,a+1];
  }
  const contourDepth = 5;
  const margin = mesh.name === "gregorio-luz-margin";
  const shoulder = mesh.name === "gregorio-luz-shoulder";
  // Keep the existing refinement for the outer shoulder.
  function anchor(tri: number[], refine: number) {
    const [a,b,c] = tri.map(i => i*3);
    const x = points[a], z = points[a+2];
    const dx = points[b]-x, dz = points[b+2]-z, ex = points[c]-x, ez = points[c+2]-z;
    const det = dx*ez-dz*ex;
    const scale = 40; // four intervals per 100 mm Base ribbon cell
    let best = .0001, u = NaN, v = NaN;
    for (let i = Math.ceil(Math.min(x,points[b],points[c])*scale); i <= Math.max(x,points[b],points[c])*scale; i++) {
      for (let j = Math.ceil(Math.min(z,points[b+2],points[c+2])*scale); j <= Math.max(z,points[b+2],points[c+2])*scale; j++) {
        const r = ((i/scale-x)*ez-(j/scale-z)*ex) / det;
        const s = (dx*(j/scale-z)-dz*(i/scale-x)) / det;
        const inside = Math.min(r,s,1-r-s);
        if (inside > best) { best = inside; u = i/scale; v = j/scale; }
      }
    }
    if (!Number.isFinite(u)) return false;
    const mid = points.length/3;
    points.push(u,grade(u,v)-B0_OFFSET,v);
    for (let k = 0; k < 3; k++) fit([tri[k],tri[(k+1)%3],mid],refine,true);
    return true;
  }
  function fit(tri: number[], refine = contourDepth, anchored = false) {
    const high = tri.find(i => tri.every(j => i === j || Math.abs(points[3*i+1]-points[3*j+1]) > .065));
    // A curved band can enter and leave a child face whose three corners
    // share a datum. Complete all anchors in the original crossing.
    const crossing = high !== undefined && refine === contourDepth;
    if (shoulder && (anchored || crossing) && anchor(tri,refine)) return;
    if (high === undefined) { indices.push(...tri); return; }
    const i = tri.indexOf(high), b = tri[(i+1)%3], c = tri[(i+2)%3];
    const [d,e] = cut(high,b), [f,g] = cut(high,c);
    // At a turn the straight chord between cuts may miss the tip.
    // Test both sides of its midpoint and split only on a disagreement.
    // Interior splits leave each shared edge and its cached cuts intact.
    if (refine && Math.hypot(points[3*d]-points[3*f],points[3*d+2]-points[3*f+2]) > .001) {
      for (const [u,v] of [[d,f],[e,g]]) {
        const mean = (a: number[], n: number) => (a[3*u+n]+a[3*v+n])/2;
        const x = mean(points,0), z = mean(points,2);
        const y = grade(x,z)-B0_OFFSET;
        if (Math.abs(y-mean(points,1)) <= .065) continue;
        const mid = points.length/3;
        points.push(x,y,z);
        for (let k = 0; k < 3; k++) fit([tri[k],tri[(k+1)%3],mid],refine-1);
        return;
      }
    }
    indices.push(high,d,f, d,e,f, e,g,f, e,b,c, e,c,g);
  }
  // A single crossing face can span the round end of Bolivia AND the
  // straight X3 entrance. Trace the boundary inside the face. The offsets
  // are the search radii from extendGround. They select a side only.
  // Each height still comes from the walking callback on that side.
  const radii = [.1,.3,.6,.9,1.2];
  const [pole, next] = BOLIVIA_PTS;
  const hx = next[0]-pole[0], hz = next[1]-pole[1];
  const length2 = hx*hx+hz*hz;
  const radius = 2.3; // X3/plan.x3Walk, Bolivia pedestrian extent
  function inside(x: number, z: number) {
    const dx = x-pole[0], dz = z-pole[1];
    const t = Math.max(0,Math.min(1,(dx*hx+dz*hz)/length2));
    return (dx-hx*t)**2+(dz-hz*t)**2 <= radius*radius || pointInPoly(x,z,NORTH_ENTRANCE_RING);
  }
  function band(x: number, z: number) {
    for (const r of radii) {
      if (inside(x+r,z) || inside(x-r,z) || inside(x,z+r) || inside(x,z-r)) return r;
    }
    return Infinity;
  }
  // Bound the exposed arc in a triangular face. A complete disk of
  // radius reach around its centroid contains all three vertices.
  const [start,end] = NORTH_ENTRANCE_RING.slice(1,3);
  const run = end[0]-start[0], rise = end[1]-start[1];
  const slope = rise/run;
  const gap = (x: number, z: number) => end[1]+slope*(x-end[0])-z;
  function touchesEnd(x: number, z: number, reach: number, corner = false) {
    const dx = x-pole[0], dz = z-pole[1];
    const d = start[1]+slope*(x-start[0])-z;
    const along = dx*hx+dz*hz;
    for (const r of radii) {
      if (d < r-reach*Math.hypot(1,slope)) continue;
      const dist = Math.hypot(dx,dz)-radius;
      if (dist < -reach || dist > r+reach) continue;
      const u = Math.hypot(Math.abs(dx)-r,dz)-radius;
      const v = Math.hypot(dx,Math.abs(dz)-r)-radius;
      if (Math.abs(Math.min(u,v)) > reach) continue;
      if (corner && Math.abs(u-v) > 2*reach && Math.abs(d-r) > reach*Math.hypot(1,slope)) continue;
      if (along <= reach*Math.sqrt(length2)+r*Math.max(Math.abs(hx),Math.abs(hz))) return true;
    }
    return false;
  }
  const levels: number[] = [];
  function level(i: number) {
    return levels[i] ??= band(points[3*i],points[3*i+2]);
  }
  function splitEdge(i: number, j: number) {
    const x = (points[3*i]+points[3*j])/2, z = (points[3*i+2]+points[3*j+2])/2;
    const l = band(x,z), n = points.length/3;
    // Interpolate only within a single level. Never average across a rise.
    const y = level(i) === l && level(j) === l ? (points[3*i+1]+points[3*j+1])/2
      : level(i) === l ? points[3*i+1] : level(j) === l ? points[3*j+1] : grade(x,z)-B0_OFFSET;
    levels[n] = l;
    points.push(x,y,z);
    return n;
  }
  function trace(a: number, b: number, c: number, depth: number) {
    const la = level(a), lb = level(b), lc = level(c);
    const flat = la === lb && la === lc;
    const x = (points[a*3]+points[b*3]+points[c*3])/3, z = (points[a*3+2]+points[b*3+2]+points[c*3+2])/3;
    const reach = Math.max(...[a,b,c].map(i=>Math.hypot(points[3*i]-x,points[3*i+2]-z)));
    if (!margin && !depth && !touchesEnd(x,z,reach)) {
      if (!shoulder || flat) return false;
      const heights = [a,b,c].map(v=>points[3*v+1]);
      if (Math.max(...heights)-Math.min(...heights) < .065) return false;
    }
    if (flat && (depth >= 14 || !touchesEnd(x,z,reach,depth >= 2))) {
      indices.push(a,b,c);
      return true;
    }
    if (!flat) {
      const [i,j,k] = la === lb ? [c,a,b] : la === lc ? [b,c,a] : [a,b,c];
      const l = level(i);
      const straight = margin && !touchesEnd(x,z,reach);
      function edge(t: number) {
        const x = points[i*3], z = points[i*3+2], u = points[t*3], v = points[t*3+2];
        if (straight) {
          const r = Math.min(l,level(t));
          const blend = (r-gap(x,z))/(gap(u,v)-gap(x,z));
          return [lerp(x,u,blend),lerp(z,v,blend)];
        }
        let lo = 0, hi = 1;
        for (let step=0; step<(margin ? 32 : 21); step++) {
          const m = (lo+hi)/2;
          if (band(lerp(x,u,m),lerp(z,v,m)) === l) lo=m; else hi=m;
        }
        const pad = margin ? 0 : Math.min(.25,.0000008 / Math.hypot(x-u,z-v));
        const blend = Math.max(pad,Math.min(1-pad,(lo+hi)/2));
        return [lerp(x,u,blend),lerp(z,v,blend)];
      }
      const p = edge(j), q = edge(k);
      const mx = (p[0]+q[0])/2, mz = (p[1]+q[1])/2;
      const dx = points[3*i]-mx, dz = points[3*i+2]-mz;
      const epsilon = .0000008 / Math.max(.0000008,Math.hypot(dx,dz));
      if (depth >= 15 || (band(mx+dx*epsilon,mz+dz*epsilon) === l && band(mx-dx*epsilon,mz-dz*epsilon) !== l)) {
        const d=points.length/3;
        for (const [px,pz,y] of [[...p,i],[...p,j],[...q,i],[...q,k]]) points.push(px,points[3*y+1],pz);
        // Start both adjacent faces on the cut. At exact ties the edge
        // test then uses a cross product directly on the shared line.
        indices.push(d,d+2,i, d,d+1,d+2, d+1,d+3,d+2, d+1,j,k, d+1,k,d+3);
        return true;
      }
    }
    const ab=splitEdge(a,b), bc=splitEdge(b,c), ca=splitEdge(c,a);
    for (const [i,j,k] of [[a,ab,ca],[ab,b,bc],[ca,bc,c],[ab,bc,ca]]) trace(i,j,k,depth+1);
    return true;
  }
  const idx = original.index!;
  for (let k = 0; k < idx.count; k += 3) {
    const a=idx.getX(k),b=idx.getX(k+1),c=idx.getX(k+2);
    if (!trace(a,b,c,0)) fit([a,b,c]);
  }
  // Keep a local origin on each translated entrance edge. In this reach
  // the +Z probe gets to the entrance before +X (|slope| < 1). A cut
  // has to survive Float32 storage as a line, not just two close points.
  const pieces = new Map<number, number[]>();
  if (margin) {
    for (let i=0; i<indices.length; i+=3) {
      const tri = indices.slice(i,i+3);
      // Only faces with a vertex on a break need its reference frame.
      const r = radii.find(r => tri.some(n => Math.abs(gap(points[3*n],points[3*n+2])-r)<1e-9)) ?? 0;
      if (!pieces.has(r)) pieces.set(r,[]);
      pieces.get(r)!.push(...tri);
    }
  } else pieces.set(0,indices);

  for (const [r,faces] of pieces) {
    const part = r === pieces.keys().next().value ? mesh : new Mesh(original,mesh.material);
    if (part !== mesh) {
      part.name = mesh.name;
      part.userData = { ...mesh.userData };
      part.receiveShadow = true;
      mesh.parent!.add(part);
    }
    // pointInPoly compares X with the rounded intersection, equality
    // included. Here X and Z have the same binary64 spacing. Translate
    // (6,-6) units of that spacing to put the cut half a Z unit below
    // the line (6 * 11/12 - 6 = -1/2).
    const ulp = 2**(Math.floor(Math.log2(Math.abs(end[0])))-52);
    const ox = r ? end[0]+run*ulp : Math.round(pole[0]);
    const oz = r ? end[1]-r-run*ulp : Math.round(pole[1]);
    part.position.set(ox,0,oz);
    const local: number[] = [], normals: number[] = [];
    const vertices = new Map<number, number>();
    function vertex(i: number) {
      if (vertices.has(i)) return vertices.get(i)!;
      const n = local.length/3;
      vertices.set(i,n);
      const x = points[3*i], z = points[3*i+2];
      let dx = x-ox, dz = z-oz;
      if (r && Math.abs(dz-slope*dx) < 1e-9) {
        // A shared binary parameter preserves the exact 12:-11 ratio.
        const t = Math.round(dx/run * 2**21) / 2**21;
        dx = run*t;
        dz = rise*t;
      }
      local.push(dx,points[3*i+1],dz);
      normals.push(siteY(x-.1,z)-siteY(x+.1,z),.2,siteY(x,z-.1)-siteY(x,z+.1));
      return n;
    }
    const geo = new BufferGeometry();
    geo.setIndex(faces.map(vertex));
    geo.setAttribute("position",new Float32BufferAttribute(local,3));
    geo.setAttribute("normal",new Float32BufferAttribute(normals,3));
    geo.normalizeNormals();
    part.geometry = geo;
  }
  original.dispose();
}

// IMG_3130 and the Loira approach show asphalt beyond the sett header.
// Limit the inferred apron to the width of this driveway. Follow the
// walking datum, feathering the three free edges into the aerial backing.
function loiraApron(road: Mesh, grade: (x: number, z: number) => number) {
  const [a,b] = data.drivewayForecourt.ring;
  const length = Math.hypot(b[0]-a[0], b[1]-a[1]);
  const across = 48, rows = 18;
  const grid = new PlaneGeometry(1,1,across,rows);
  const { position, uv } = grid.attributes;
  for (let i=0; i<position.count; i++) {
    const u = (i % (across+1))/across;
    const t = Math.floor(i/(across+1))/rows;
    const depth = t * 2.7 - 0.03;
    const x = lerp(a[0],b[0],u) - depth*(b[1]-a[1])/length;
    const z = lerp(a[1],b[1],u) + depth*(b[0]-a[0])/length;
    const rim = Math.min(u*length,(1-u)*length,(1-t)*2.7);
    const inset = 0.012 + 0.043 * Math.max(0,1-rim/0.35);
    position.setXYZ(i,x,grade(x,z)-B0_OFFSET-inset,z);
    uv.setXY(i,x,z);
  }
  grid.computeVertexNormals();
  const mesh = new Mesh(grid,road.material);
  mesh.name = "gregorio-loira-apron";
  mesh.userData = { confidence: "inferred", referenceSurface: true, noBatch: true };
  mesh.receiveShadow = true;
  return mesh;
}

// Base draws the driveway beside raised Loira asphalt. X3 drops its terrain
// under roads. Close the exposed section along the actual draped edges
// without extending the paving or moving the walking surface.
function closeEdges(floors: Mesh[]) {
  const sides = new MeshBuilder();
  const [a,b] = data.calleDeLaLuz.points;
  const atMouth = (x: number, z: number) =>
    Math.abs((x-a[0]) * (b[0]-a[0]) + (z-a[1]) * (b[1]-a[1])) < 0.001;
  for (const floor of floors) {
    const edges = new EdgesGeometry(floor.geometry, 180);
    const p = edges.getAttribute("position");
    for (let i = 0; i < p.count; i += 2) {
      const x = p.getX(i), z = p.getZ(i), u = p.getX(i+1), v = p.getZ(i+1);
      // The two grids share this row. Neither needs an internal skirt.
      if (atMouth(x,z) && atMouth(u,v)) continue;
      if (floor.name === data.calleDeLaLuz.id || floor.name === "gregorio-luz-margin") {
        const edge = (a[0]-x)*forward[1] - (a[1]-z)*forward[0];
        if (edge < -data.calleDeLaLuz.width/2 + 0.02 && z > b[1]-2) continue;
      }
      sides.quad([x, p.getY(i), z], [u, p.getY(i+1), v],
        [u, siteY(u,v) - 0.6, v], [x, siteY(x,z) - 0.6, z]);
    }
    edges.dispose();
  }
  const rim = new Mesh(sides.build(), new MeshStandardMaterial({ color: "#82776a", side: DoubleSide }));
  rim.name = "gregorio-surface-edges";
  rim.receiveShadow = true;
  return rim;
}

// The two painted planes stand 25 mm proud of the white frieze. Fill
// behind them and return the lower edge, keeping Base's exact face planes.
// These sections and the hardware brackets are inferred, not surveyed.
function mounts(group: Group, terrainY: (x: number, z: number) => number) {
  const white = new MeshStandardMaterial({ color: "#f4f2ec" });
  for (const name of ["gregorio-sign-se", "gregorio-sign-ne"]) {
    const face = group.getObjectByName(name) as Mesh<PlaneGeometry>;
    const { width, height } = face.geometry.parameters;
    const backing = new Mesh(new BoxGeometry(width, height, 0.026), white);
    backing.position.z = -0.014;
    const lip = new Mesh(new BoxGeometry(width + 0.024, 0.012, 0.04), white);
    lip.position.set(0, -height / 2 - 0.006, -0.011);
    // Siblings retain the same frame through static batching.
    for (const part of [backing, lip]) {
      part.applyMatrix4(face.matrix);
      face.parent!.add(part);
    }
  }

  // Gallery entrance. The white drainage facing belongs to the existing
  // stone return, inside its coping. The Loira backing covers much of the
  // first course here. Follow the visible grade along the toe in Base metres.
  const ep = data.entrancePier;
  const pier = group.getObjectByName(ep.id)!;
  const run = Math.hypot(ep.returnTo[0] - ep.at[0], ep.returnTo[1] - ep.at[1]);
  const start = ep.size / 2;
  const shoe = new BoxGeometry(run - start, 0.32, 0.029);
  const vertices = shoe.attributes.position;
  for (let i = 0; i < vertices.count; i++) {
    const x = vertices.getX(i) + (run + start) / 2;
    const foot = new Vector3(x, 0, 0.181).applyMatrix4(pier.matrixWorld);
    const y = terrainY(foot.x, foot.z) - B0_OFFSET - foot.y;
    vertices.setXYZ(i, x, y + vertices.getY(i), 0.181 + vertices.getZ(i));
  }
  shoe.computeVertexNormals();
  const facing = new Mesh(shoe, white);
  facing.name = "gregorio-drain-return";
  facing.userData.confidence = "inferred";
  facing.receiveShadow = true;
  pier.add(facing);

  const { id, pivot, rest } = data.calleDeLaLuz.barrier;
  const arm = group.getObjectByName(id)!;
  const length = Math.hypot(rest[0] - pivot[0], rest[1] - pivot[1]);
  // The boom stays level across the crossfall. Bed the rest plate into
  // the road and attach the sensor and hub to the post and cabinet.
  const steel = new MeshStandardMaterial({ color: "#514d48", roughness: 0.65 });
  const pad = new Mesh(new BoxGeometry(REST_POST.plate, 0.1, REST_POST.plate), steel);
  pad.position.set(length, -0.05, 0);
  const sensor = new Mesh(new BoxGeometry(0.07, 0.015, 0.06), steel);
  sensor.position.set(length - REST_POST.size / 2, 0.49 - 0.0075, 0);
  const hub = new Mesh(new BoxGeometry(0.16, 0.05, 0.16), steel);
  hub.position.set(-0.04, BOOM_HEIGHT + BOOM_DEPTH / 2 - 0.06 - 0.025, -0.09);
  arm.add(pad, sensor, hub);
}

// Exterior context across Loira. Stay in Base metres until north-lanes-outdoors
// applies its offset. Index only the mounted public approach and dining floors.
export async function addGregorio(stage: Scene, shared: Set<object>, terrain: Object3D[], existing: number[][], solids: P2[][], terrainY: (x: number, z: number) => number) {
  const site = new Scene();
  const plants = new Map<SpriteKind, SpritePlacement[]>();
  function collect(_: Scene, kind: SpriteKind, rows: SpritePlacement[]) {
    // Keep the five already inherited stems. The new lawns cover their roots.
    const extra = rows.filter(p => !existing.some(([x,z]) => x === p.x && z === p.z));
    plants.set(kind, [...plants.get(kind) ?? [], ...extra]);
  }
  addGregorioRestaurant(site, collect);
  addGregorioSurroundings(site, collect);
  const group = new Group();
  group.name = "gregorio-exterior";
  group.add(...site.children);
  group.updateMatrixWorld(true);
  mounts(group, terrainY);
  // The sign's small camper arrow projects past the plinth on the Loira
  // side. Block the actual oriented parts, leaving the space between free.
  const sign = group.getObjectByName(data.monumentSign.id)!;
  sign.traverse(part => {
    if (!(part instanceof Mesh)) return;
    part.geometry.computeBoundingBox();
    const { min, max } = part.geometry.boundingBox!;
    // The projecting camper arrow is narrower than the player. Keep the
    // same shoulder clearance as drawnSolids at its board and post so
    // there is no stranded foothold between the sign and the boundary.
    const pad = part.parent === sign ? 0.04 : 0.23;
    solids.push([[min.x-pad,min.z-pad], [max.x+pad,min.z-pad],
      [max.x+pad,max.z+pad], [min.x-pad,max.z+pad]].map(([u,v]): P2 => {
      const { x, z } = new Vector3(u,0,v).applyMatrix4(part.matrixWorld);
      return [x,z];
    }));
  });
  const floors = [data.drivewayForecourt, data.swRaisedLawn, data.neLawnIsland, data.calleDeLaLuz]
    .map(f => group.getObjectByName(f.id) as Mesh);
  for (const floor of floors) {
    floor.userData.referenceSurface = true;
    floor.userData.noBatch = true;
  }
  floors[3].geometry.dispose();
  floors[3].geometry = luzGrid();
  // Use the raised bed itself as the solid, including the open tip between returns.
  solids.push(data.neLawnIsland.ring as P2[]);
  const grade = localGrade(terrainY);
  for (const floor of [floors[0], floors[3]]) {
    const position = floor.geometry.attributes.position;
    for (let j = 0; j < position.count; j++) {
      position.setY(j, apronY(position.getX(j), position.getZ(j), position.getY(j), grade));
    }
    floor.geometry.computeVertexNormals();
    floor.geometry.computeBoundingSphere();
  }
  // Keep the painted blocks and barrier on their road after draping.
  const luz = data.calleDeLaLuz;
  for (const part of floors[3].parent!.children) {
    const { x, z } = part.position;
    const kerb = part instanceof Mesh && part.geometry instanceof BoxGeometry &&
      distToPolyline(x,z,luz.yellowWhiteKerb as P2[]) < 0.001;
    if (kerb || part.name === luz.barrier.id) {
      const road = siteY(x,z) + 0.27;
      part.position.y += apronY(x,z,road,terrainY) - road;
    }
  }
  const road = floors[3] as Mesh<PlaneGeometry>;
  const margin = luzMargin(road, grade);
  const shoulder = luzShoulder(road, margin, grade);
  const apron = loiraApron(road, grade);
  group.add(margin, shoulder, apron, closeEdges([...floors, margin, apron]));
  for (const surface of [road, margin, shoulder]) fitTransitions(surface, grade);
  indexGregorio(group, terrainY);
  paving(group, floors[0], road);
  gardenAndFittings(group, floors);
  const ray = new Raycaster();
  ray.ray.direction.set(0, -1, 0);
  const models = await Promise.all([...plants.keys()].map(kind => plantModel(kind)));
  let i = 0;
  for (const [kind, rows] of plants) {
    const model = models[i++];
    if (!model) throw Error("Missing Gregorio model " + kind);
    const poses = rows.map(({x,z,scale = 1}) => {
      ray.ray.origin.set(x, 40, z);
      const floor = ray.intersectObjects(floors, false)[0];
      const ground = ray.intersectObjects(terrain, false)[0];
      const y = Math.max(floor?.point.y ?? -Infinity, (ground?.point.y ?? -Infinity) - B0_OFFSET);
      if (!isFinite(y)) throw Error("Missing Gregorio support " + [x,z]);
      return new Matrix4().makeRotationY(plantYaw(x,z)).scale(new Vector3(scale,scale,scale)).setPosition(x,y,z);
    });
    model.traverse(o => {
      if (!(o instanceof Mesh)) return;
      shared.add(o.geometry);
      const mesh = new InstancedMesh(o.geometry, o.material, rows.length);
      if (kind === "palm" && o.material.name === "palm-trunk") palmBark(mesh);
      mesh.name = "plant:" + kind;
      mesh.userData.confidence = "estimated";
      poses.forEach((m,j) => mesh.setMatrixAt(j, new Matrix4().multiplyMatrices(m,o.matrixWorld)));
      group.add(mesh);
    });
  }

  dressCrowns(group, stage);

  // Skip the Inspect outline. Preserve extrusion groups intact (a partial
  // material batch would double-draw shared stone walls alongside the roofs).
  const outlines: Line[] = [];
  group.traverse(o => {
    if (o instanceof Line) outlines.push(o);
    if (o instanceof Mesh && Array.isArray(o.material)) o.userData.noBatch = true;
  });
  for (const line of outlines) line.removeFromParent();
  batchStatic(group);
  // Base and GLTF caches outlive region transitions. Bind MRT only on copies.
  const copies = new Map<Material, Material>();
  group.traverse(o => {
    if (!(o instanceof Mesh)) return;
    const materials = [o.material].flat().map(m => {
      if (!copies.has(m)) {
        for (const value of Object.values(m)) if (value instanceof Texture) shared.add(value);
        copies.set(m, m.clone());
      }
      return copies.get(m)!;
    });
    o.material = Array.isArray(o.material) ? materials : materials[0];
  });
  matchAsphalt(group, road, terrain);
  stage.add(group);
}
