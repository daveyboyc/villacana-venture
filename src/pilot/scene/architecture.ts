import { northPatios, northPatioStone, northPatioY, southPatioY, westPatioY } from "./northPatios";
import { addElenaRepairs, ELENA_EAST_RISE_SCALE } from "./elenaRepairs";
import { addElenaGrilleClimber, addElenaLaneRepairs, gateLeaf, gateTroughs } from "./elenaLaneRepairs";
import { fronts as gardenFronts } from "../areas/MP2/plan";
import { lime } from "../areas/W2/surfaces";
import { cuts, replaced, axis as evaAxis } from "../areas/W2/plan";
import { buildSouth, gardenRim, lawns } from "./south";
import { middleDeck } from "./poolPlan";
import { checkpoint, replaceBeds, replaceFront } from "../areas/W1/plan";
import garden from "../../../data/cervantes_garden_door.json";
import poolFronts from "../../../data/north_pool_frontages.json";
import plainFronts from "../../../data/plain_fronts.json";
import north from "../../../data/elena_north.json";
import walls from "../../../data/lane_walls.json";
import details from "../../../data/elena_north_corner_details.json";
import walkway from "../../../data/elena_walkway.json";
import gate from "../../../data/elena_gated_entry.json";
import * as THREE from "three";
import polygonClipping, { type MultiPolygon, type Polygon } from "polygon-clipping";
import { REGISTRY } from "../data/registry";
import { BOUNDS } from "../area";
import { MeshBuilder, normal } from "../util/mesh";
import { mulberry32, hashString, type Rng } from "../util/rng";
import { pointInPoly, signedArea, frameFrom, toLocal, toWorld, type Frame, type P2 } from "../util/geom";
import {
  EVA_LANE, INNER, INNER_LENGTH, MIGUEL_START, MIDDLE_C, SIDE_STAIR, SOUTH_LANE, GATE, GATE_S, RAMP, RISE, RUN, RISERS, groundY, BAY_DEPTH, BAY_WIDTH, ELENA_SIDES, THRESHOLD, DECK, LANES, MIGUEL, MIGUEL_CEIL, MIGUEL_HW, MIGUEL_LEN, POOL_C, RECTS, WALK, WALK_CEIL, WALK_COURT, WALK_FLOOR, WALK_GARDEN, WALK_HW, WALK_LEN,
  inRect, laneProject, laneRings, rectRing, type Lane,
} from "./site";
import type { Mats } from "./materials";
import { mergeGeoms } from "./foliage";
import { G } from "../render/globals";
import { pilotMaterial } from "../render/materials/common";
import { ceramic } from "../render/materials/surfaces";

/** Smooth turned iron parts (lantern caps, finials, chain links) collected while building, merged at the end. */
let IRON_SMOOTH: THREE.BufferGeometry[] = [];
/** Half-round pantile mouths along the eaves, merged at the end. */
let TILE_MOUTHS: THREE.BufferGeometry[] = [];

function latheAt(profile: [number, number][], x: number, y: number, z: number, seg = 28): THREE.BufferGeometry {
  const g = new THREE.LatheGeometry(profile.map(([r, h]) => new THREE.Vector2(r, h)), seg);
  g.translate(x, y, z);
  return g;
}

export interface EdgeInfo {
  p: P2;
  q: P2;
  d: P2;
  n: P2;
  len: number;
  H: number;
  kind: "lane" | "pool" | "back";
  lane?: Lane;
}

export interface LanternSpot {
  x: number;
  y: number;
  z: number;
  hanging: boolean;
}

export interface ClimberSpot {
  /** wall base start / end, outward normal, wall top height */
  p: P2;
  q: P2;
  n: P2;
  top: number;
  base?: number;
  stemAt?: number;
  shadeHost?: boolean;
}

export interface BedSpot {
  x: number;
  z: number;
  /** unit normal pointing from the lane toward the frontage */
  nx: number;
  nz: number;
  width: number;
  lane: string;
  s: number;
}

export interface Architecture {
  group: THREE.Group;
  masses: MultiPolygon;
  lanterns: LanternSpot[];
  climbers: ClimberSpot[];
  beds: BedSpot[];
  signs: { x: number; y: number; z: number; nx: number; nz: number; text: string; w: number; h?: number; darkTiles?: boolean }[];
  /** lamp bulbs inside the lantern cages */
  bulbs: { x: number; y: number; z: number }[];
}

/** Is the point on any walkable paving (lanes within their walk range, rects, the pool deck)? */
export function onPaving(x: number, z: number, margin = 0): boolean {
  for (const l of LANES) {
    const pr = laneProject(l, x, z);
    if (pr.d <= l.hw + margin) return true;
  }
  for (const r of RECTS) if (inRect(r, x, z, margin)) return true;
  if (x > DECK.x0 - margin && x < DECK.x1 + margin && z > DECK.z0 - margin && z < DECK.z1 + margin) return true;
  return false;
}

/** Clearance buffers carved out of the registry footprints: lanes plus their beds, passages, courts and the deck. */
function clipBuffers(): Polygon[] {
  const polys: Polygon[] = [];
  for (const l of LANES) for (const r of laneRings(l, l.front)) polys.push([close(r)]);
  polys.push([close(rectRing(WALK, -2.6, WALK_LEN + 0.01, -WALK_HW - 0.3, WALK_HW + 0.3))]);
  for (const { side, bays } of ELENA_SIDES) for (const mid of bays) {
    polys.push([close(rectRing(WALK, mid - BAY_WIDTH / 2 - 0.04, mid + BAY_WIDTH / 2 + 0.04,
      side * (WALK_HW + 0.25), side * (WALK_HW + BAY_DEPTH + 0.12)))]);
  }
  polys.push([close(rectRing(WALK, WALK_COURT.a0, WALK_COURT.a1, -WALK_COURT.hw, WALK_COURT.hw))]);
  polys.push([close(rectRing(WALK, WALK_GARDEN.a0 - 0.01, WALK_GARDEN.a1 + 0.3, -WALK_GARDEN.hw - 0.32, WALK_GARDEN.hw + 0.32))]);
  polys.push([close(rectRing(MIGUEL, -1.0, MIGUEL_LEN + 1.05, -MIGUEL_HW - 0.3, MIGUEL_HW + 0.3))]);
  polys.push([close([[DECK.x0, DECK.z0], [DECK.x1, DECK.z0], [DECK.x1, DECK.z1], [DECK.x0, DECK.z1]])]);
  for (const ring of lawns) polys.push([close(ring)]);
  polys.push([close(middleDeck)]);
  polys.push([close(rectRing(SIDE_STAIR,-0.4,4.55,-0.6,0.6))]);
  polys.push([close(rectRing(INNER,-1.2,INNER_LENGTH+1.3,-1.65,1.65))]);
  // junction plaza
  const j: P2[] = [];
  for (let k = 0; k < 20; k++) j.push([-145.08 + Math.cos((k / 20) * Math.PI * 2) * 3.2, 52.69 + Math.sin((k / 20) * Math.PI * 2) * 3.2]);
  polys.push([close(j)]);
  return polys;
}

function close(r: P2[]): P2[] {
  const out = r.map((p) => [p[0], p[1]] as P2);
  const a = out[0];
  const b = out[out.length - 1];
  if (a[0] !== b[0] || a[1] !== b[1]) out.push([a[0], a[1]]);
  return out;
}

export function insideMasses(m: MultiPolygon, x: number, z: number): boolean {
  for (const poly of m) {
    if (!pointInPoly(x, z, poly[0] as P2[])) continue;
    let inHole = false;
    for (let i = 1; i < poly.length; i++) if (pointInPoly(x, z, poly[i] as P2[])) inHole = true;
    if (!inHole) return true;
  }
  return false;
}

type Box6 = (mb: MeshBuilder, u0: number, u1: number, o0: number, o1: number, y0: number, y1: number) => void;

function edgeBox(e: { p: P2; d: P2; n: P2 }): Box6 {
  return (mb, u0, u1, o0, o1, y0, y1) => {
    const uc = (u0 + u1) / 2;
    const oc = (o0 + o1) / 2;
    const cx = e.p[0] + e.d[0] * uc + e.n[0] * oc;
    const cz = e.p[1] + e.d[1] * uc + e.n[1] * oc;
    mb.obox(cx, cz, e.d[0], e.d[1], Math.abs(u1 - u0), Math.abs(o1 - o0), y0, y1);
  };
}

// IMG_2204 and IMG_2206. Follow build_north_pool_kit.py's ribbed
// tank profile, merging the ribs and lids into the closed silhouette.
function northRoofTanks(B: Builders) {
  const fixture = poolFronts.roofFixtures.find(f => f.id === "np-nw-roof-water-tanks")!;
  const [x,z] = fixture.at;
  const turn = fixture.turn * Math.PI / 180;
  const c = Math.cos(turn), s = Math.sin(turn);
  const datum = fixture.height + .963 - .82; // siteY at the fixture minus North Pool datum
  // Provisional skirt between the local roof (6.19193) and the registered stand.
  B.painted.obox(x,z,c,-s,1.98,.96,6.19,datum+.14);
  const profile: [number,number][] = [
    [.41,.14],[.43,.16],[.43,.432],[.442,.432],[.442,.468],[.43,.468],
    [.43,.832],[.442,.832],[.442,.868],[.43,.868],[.43,1.12],
    [.36,1.19],[.18,1.24],[.16,1.24],[.15,1.29],
  ];
  const point = (u:number,d:number) => new THREE.Vector3(x+c*u+s*d,datum+.30,z-s*u+c*d);
  const count = 18;
  for (const u of [-.48,.48]) {
    const centre = point(u,0);
    const body = latheAt(profile,centre.x,datum,centre.z,count);
    const {position:p,normal:n,uv} = body.attributes;
    const start = B.painted.vertexCount;
    for (let i=0;i<p.count;i++)
      B.painted.vertex([p.getX(i),p.getY(i),p.getZ(i)], [n.getX(i),n.getY(i),n.getZ(i)], uv.getX(i),uv.getY(i));
    const index = body.index!;
    for (let i=0;i<index.count;i+=3)
      B.painted.tri(start+index.getX(i),start+index.getX(i+1),start+index.getX(i+2));
    body.dispose();
    for (const [r,h,up] of [[.41,.14,false],[.15,1.29,true]] as const) {
      const rim = Array.from({length:count},(_,i):P2 => {
        const t = 2*Math.PI*i/count;
        return [centre.x+r*Math.sin(t),centre.z+r*Math.cos(t)];
      });
      B.painted.horizontal(rim,datum+h,up);
    }
  }
  const pipe = [point(-.48,.41), point(-.48,.50), point(.48,.50), point(.48,.41)];
  for (const elbow of pipe.slice(1,3))
    IRON_SMOOTH.push(new THREE.SphereGeometry(.025,8,6).translate(elbow.x,elbow.y,elbow.z));
  for (let i=1;i<pipe.length;i++)
    IRON_SMOOTH.push(new THREE.TubeGeometry(new THREE.LineCurve3(pipe[i-1],pipe[i]),1,.022,8,false));
}

export interface Builders {
  /** plain fired clay (no tile grout): the continuous drip course of tile ends along every eave */
  eaveClay: MeshBuilder;
  stucco: MeshBuilder;
  painted: MeshBuilder;
  glass: MeshBuilder;
  timber: MeshBuilder;
  timberDark: MeshBuilder;
  ironG: MeshBuilder;
  ironB: MeshBuilder;
  terra: MeshBuilder;
  roof: MeshBuilder;
  lantern: MeshBuilder;
  ceramic: MeshBuilder;
  rubber: MeshBuilder;
  soffit: MeshBuilder;
  pane: MeshBuilder;
  awning: MeshBuilder;
  shutterG: MeshBuilder;
  coir: MeshBuilder;
  hose: MeshBuilder;
}

/** Striped canvas awning over a ground-floor bay: sloped sheet plus a front valance. */
function awningOver(B: Builders, e: { p: P2; d: P2; n: P2 }, u0: number, u1: number, y: number, out: number): void {
  const P = (u: number, o: number): [number, number] => [e.p[0] + e.d[0] * u + e.n[0] * o, e.p[1] + e.d[1] * u + e.n[1] * o];
  const a = P(u0, 0.02);
  const b = P(u1, 0.02);
  const c = P(u1, out);
  const d = P(u0, out);
  const yl = y - out * 0.38;
  B.awning.quad([a[0], y, a[1]], [d[0], yl, d[1]], [c[0], yl, c[1]], [b[0], y, b[1]]);
  B.awning.quad([d[0], yl, d[1]], [d[0], yl - 0.2, d[1]], [c[0], yl - 0.2, c[1]], [c[0], yl, c[1]]);
  // iron arms
  const box = edgeBox(e);
  for (const u of [u0 + 0.05, u1 - 0.05]) box(B.ironB, u - 0.01, u + 0.01, 0.0, out, yl - 0.02, yl);
}

/** Timber balcony with dark iron railings under a terracotta pantile canopy on timber brackets (IMG_2204). */
function timberBalcony(B: Builders, e: EdgeInfo, uc: number, y: number, w: number): void {
  const box = edgeBox(e);
  const hw = w / 2;
  windowUnit(B, box, uc, 0.85, y + 0.1, y + 2.15);
  box(B.timberDark, uc - hw, uc + hw, 0, 0.95, y - 0.12, y);
  for (const u of [uc - hw + 0.1, uc, uc + hw - 0.1]) box(B.timberDark, u - 0.05, u + 0.05, 0, 0.85, y - 0.3, y - 0.12);
  box(B.timber, uc - hw, uc + hw, 0.88, 0.95, y + 0.95, y + 1.0);
  for (let u = uc - hw + 0.04; u <= uc + hw - 0.03; u += 0.12) box(B.ironB, u - 0.009, u + 0.009, 0.9, 0.92, y, y + 0.95);
  for (const s of [-1, 1]) {
    box(B.timber, uc + s * hw - 0.035, uc + s * hw + 0.035, 0.0, 0.95, y + 0.95, y + 1.0);
    for (let o = 0.08; o < 0.9; o += 0.12) box(B.ironB, uc + s * hw - 0.009, uc + s * hw + 0.009, o - 0.009, o + 0.009, y, y + 0.95);
  }
  // IMG_2204 x488–590. The iron balcony has a bare plaster hood.
  if (westIronBay(e)) return;
  // pantile canopy
  const P = (u: number, o: number): [number, number] => [e.p[0] + e.d[0] * u + e.n[0] * o, e.p[1] + e.d[1] * u + e.n[1] * o];
  const yt = y + 2.55;
  const a = P(uc - hw - 0.15, 0.0);
  const b = P(uc + hw + 0.15, 0.0);
  const c = P(uc + hw + 0.15, 1.15);
  const d = P(uc - hw - 0.15, 1.15);
  const sl = Math.hypot(1.15, 0.42);
  B.roof.quadUV([d[0], yt - 0.42, d[1]], [c[0], yt - 0.42, c[1]], [b[0], yt, b[1]], [a[0], yt, a[1]], [0, 0], [w + 0.3, 0], [w + 0.3, sl], [0, sl]);
  B.soffit.quad([a[0], yt - 0.05, a[1]], [b[0], yt - 0.05, b[1]], [c[0], yt - 0.46, c[1]], [d[0], yt - 0.46, d[1]]);
  box(B.terra, uc - hw - 0.15, uc + hw + 0.15, 1.08, 1.15, yt - 0.5, yt - 0.42);
  for (const s of [-1, 1]) {
    box(B.timberDark, uc + s * (hw + 0.05) - 0.05, uc + s * (hw + 0.05) + 0.05, 0, 1.05, yt - 0.5, yt - 0.42);
    box(B.timberDark, uc + s * (hw + 0.05) - 0.04, uc + s * (hw + 0.05) + 0.04, 0, 0.08, yt - 1.1, yt - 0.42);
  }
}

/** Hand-drawn approximation of the cobalt lion and corner flourishes
 * in IMG_2523 and 2537. The clay insert in the hall is a separate design. */
function lionGlaze(): THREE.Material {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  g.fillStyle = "#eee0c3";
  g.fillRect(0,0,128,128);
  g.fillStyle = g.strokeStyle = "#142354";
  g.lineJoin = g.lineCap = "round";
  // Upright profile facing right, forked paws and a curled tail.
  g.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z"));
  g.lineWidth = 7;
  g.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89"));
  g.lineWidth = 4;
  g.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48"));
  g.fillStyle = "#ecdfbd";
  g.fillRect(77,34,4,3);
  g.translate(64,64);
  for (let i=0;i<4;i++) {
    g.rotate(Math.PI/2);
    g.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));
  }
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return pilotMaterial({key:"elena-lion",physical:true,params:{map},
    surface: `PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`});
}

/** Small wrought-iron pendant shared by the two covered passages. */
function pendant(B: Builders, f: Frame, a: number, ceiling: number, panes = B.pane): void {
  const base = ceiling - 0.51;
  const [x, z] = toWorld(f, a, 0);
  for (const da of [-0.077, 0.077]) for (const c of [-0.077, 0.077])
    fbox(B.ironB, f, a + da - 0.006, a + da + 0.006, c - 0.006, c + 0.006, base, base + 0.245);
  if (f === WALK) {
    // IMG_2690: turned rim and socket visible through the unlit glass.
    IRON_SMOOTH.push(latheAt([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]], x, base+.202,z));
    for (const [h,r] of [[.252,.132],[.28,.084],[.345,.019]]) {
      IRON_SMOOTH.push(new THREE.TorusGeometry(r,.004,6,24).rotateX(Math.PI/2).translate(x,base+h,z));
    }
    // Four separate upright panes. A transparent lid coplanar with the
    // turned metal cap exposed its radial triangles at grazing angles.
    const corners = rectRing(f, a - .074, a + .074, -.074, .074);
    for (let i = 0; i < corners.length; i++) {
      const [x0, z0] = corners[i], [x1, z1] = corners[(i + 1) % corners.length];
      panes.quad([x0,base,z0], [x1,base,z1], [x1,base+.244,z1], [x0,base+.244,z0]);
    }
    B.ironB.horizontal(rectRing(f, a - .083, a + .083, -.083, .083), base + .244, false);
    // IMG_2690: the foot narrows to a turned tip. Close the housing with
    // bevels so its underside catches light even looking straight up.
    let rim = rectRing(f, a-.09, a+.09, -.09, .09);
    let y = base-.012;
    for (const [r, drop] of [[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]) {
      const next = rectRing(f,a-r,a+r,-r,r);
      for (let i=0; i<4; ++i) {
        const j=(i+1)%4;
        B.ironB.quad([rim[i][0],y,rim[i][1]], [rim[j][0],y,rim[j][1]],
          [next[j][0],base-drop,next[j][1]], [next[i][0],base-drop,next[i][1]]);
      }
      rim=next;
      y=base-drop;
    }
    B.ironB.horizontal(rim,y,false);
  } else {
    fbox(B.pane, f, a - 0.074, a + 0.074, -0.074, 0.074, base, base + 0.245);
  }
  fbox(B.ironB, f, a - 0.09, a + 0.09, -0.09, 0.09, base - 0.012, base + 0.01);
  IRON_SMOOTH.push(latheAt([[0,0],[0.134,0],[0.13,0.014],[0.07,0.041],[0.02,0.095],[0.011,0.106],[0.011,0.23],[0.054,0.245],[0.06,0.265]], x, base + 0.245, z));
  if (f === WALK) {
    IRON_SMOOTH.push(latheAt([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],x,base-.07,z));
  } else IRON_SMOOTH.push(latheAt([[0,0],[0.015,0.012],[0.013,0.032],[0.083,0.06],[0.09,0.068]], x, base - 0.07, z));
}

/** Ajar shutter leaf hinged at u = hinge (opening toward +u when dir = 1), opened by ang radians off the wall. */
function shutterAjar(B: Builders, e: { p: P2; d: P2; n: P2 }, hinge: number, w: number, y0: number, y1: number, ang: number, dir: number): void {
  const du: P2 = [e.d[0] * Math.cos(ang) * dir + e.n[0] * Math.sin(ang), e.d[1] * Math.cos(ang) * dir + e.n[1] * Math.sin(ang)];
  const hx = e.p[0] + e.d[0] * hinge + e.n[0] * 0.03;
  const hz = e.p[1] + e.d[1] * hinge + e.n[1] * 0.03;
  const cx = hx + du[0] * (w / 2);
  const cz = hz + du[1] * (w / 2);
  const dd: P2 = [du[0] * dir, du[1] * dir];
  B.timber.obox(cx, cz, dd[0], dd[1], w, 0.035, y0, y0 + 0.06);
  B.timber.obox(cx, cz, dd[0], dd[1], w, 0.035, y1 - 0.06, y1);
  for (const s of [-1, 1]) B.timber.obox(cx + du[0] * s * (w / 2 - 0.025), cz + du[1] * s * (w / 2 - 0.025), dd[0], dd[1], 0.05, 0.035, y0, y1);
  for (let y = y0 + 0.08; y < y1 - 0.08; y += 0.055) B.timber.obox(cx, cz, dd[0], dd[1], w - 0.08, 0.026, y, y + 0.035);
}

/** Louvred shutter panel (slats as thin boxes) between u0..u1, y0..y1, standing o0..o0+0.04 off the wall. */
function shutter(B: Builders, box: Box6, u0: number, u1: number, y0: number, y1: number, o0: number, mb: MeshBuilder = B.timber): void {
  const t = 0.035;
  box(mb, u0, u0 + 0.05, o0, o0 + t, y0, y1);
  box(mb, u1 - 0.05, u1, o0, o0 + t, y0, y1);
  box(mb, u0, u1, o0, o0 + t, y0, y0 + 0.06);
  box(mb, u0, u1, o0, o0 + t, y1 - 0.06, y1);
  for (let y = y0 + 0.08; y < y1 - 0.08; y += 0.055) box(mb, u0 + 0.04, u1 - 0.04, o0 + 0.005, o0 + t - 0.004, y, y + 0.035);
}

/** Projecting window grille (reja) with a cornice and a tile ledge (IMG_2461, IMG_2686). */
function reja(B: Builders, box: Box6, uc: number, w: number, y0: number, y1: number, depth: number, insetMounts = false): void {
  const hw = w / 2 + 0.06;
  const bar = 0.016;
  // The west court frame is mounted directly in the two plaster cheeks.
  const seat = insetMounts ? -.005 : .01;
  for (let u = uc - hw + 0.05; u <= uc + hw - 0.04; u += 0.105) box(B.ironG, u - bar / 2, u + bar / 2, depth - bar, depth, y0 - 0.02, y1 + 0.02);
  for (const y of [y0 + 0.05, (y0 + y1) / 2, y1 - 0.05]) {
    box(B.ironG, uc - hw, uc + hw, depth - bar * 1.4, depth + 0.004, y - 0.012, y + 0.012);
    box(B.ironG, uc - hw - 0.01, uc - hw + 0.01, seat, depth, y - 0.01, y + 0.01);
    box(B.ironG, uc + hw - 0.01, uc + hw + 0.01, seat, depth, y - 0.01, y + 0.01);
  }
  if (insetMounts) {
    for (const u of [uc-hw,uc+hw])
      box(B.ironG,u-.008,u+.008,depth-bar,depth,y0-.02,y1+.02);
  } else for (let y = y0 + 0.2; y < y1 - 0.1; y += 0.3) {
    box(B.ironG, uc - hw - 0.008, uc - hw + 0.008, 0.02, depth, y - 0.008, y + 0.008);
    box(B.ironG, uc + hw - 0.008, uc + hw + 0.008, 0.02, depth, y - 0.008, y + 0.008);
  }
  box(B.painted, uc - hw - 0.08, uc + hw + 0.08, 0, depth + 0.07, y1 + 0.03, y1 + 0.1);
  box(B.painted, uc - hw - 0.04, uc + hw + 0.04, 0, depth + 0.04, y1 + 0.1, y1 + 0.15);
  box(B.terra, uc - hw - 0.05, uc + hw + 0.05, 0, depth + 0.05, y0 - 0.1, y0 - 0.03);
}

/** Water-stain sources (x, z, top y, half width) collected while building; the nearest go to the stucco shader. */
let STAINS: [number, number, number, number][] = [];
function stainAt(box: Box6, uc: number, y: number, hw: number): void {
  const cap = { obox: (cx: number, cz: number, _ux: number, _uz: number, _lu: number, _lv: number, y0: number) => STAINS.push([cx, cz, y0, hw]) };
  box(cap as unknown as MeshBuilder, uc - 0.01, uc + 0.01, 0, 0.002, y, y + 0.01);
}

function windowUnit(B: Builders, box: Box6, uc: number, w: number, y0: number, y1: number): void {
  const hw = w / 2;
  stainAt(box, uc, y0 - 0.11, hw + 0.08);
  const rv = 0.17; // reveal depth: the glass sits this far behind the face of the surround
  box(B.glass, uc - hw, uc + hw, -0.02, 0.006, y0, y1);
  // deep painted reveal (jambs and head) standing proud of the wall
  box(B.painted, uc - hw - 0.12, uc - hw, 0, rv, y0 - 0.02, y1 + 0.12);
  box(B.painted, uc + hw, uc + hw + 0.12, 0, rv, y0 - 0.02, y1 + 0.12);
  box(B.painted, uc - hw - 0.12, uc + hw + 0.12, 0, rv, y1, y1 + 0.12);
  // plaster band framing the reveal
  box(B.painted, uc - hw - 0.17, uc + hw + 0.17, 0, rv - 0.03, y1 + 0.12, y1 + 0.17);
  // timber casement cross
  box(B.timberDark, uc - 0.02, uc + 0.02, 0.0, 0.02, y0, y1);
  box(B.timberDark, uc - hw, uc + hw, 0.0, 0.02, y0 + (y1 - y0) * 0.62, y0 + (y1 - y0) * 0.62 + 0.04);
  // projecting terracotta sill with a white drip below
  box(B.terra, uc - hw - 0.14, uc + hw + 0.14, 0, rv + 0.07, y0 - 0.06, y0);
  box(B.painted, uc - hw - 0.1, uc + hw + 0.1, 0, rv - 0.02, y0 - 0.11, y0 - 0.06);
}

function door(B: Builders, box: Box6, uc: number, w: number, rng: Rng): void {
  const hw = w / 2;
  const h = 2.12;
  const wood = rng() < 0.7 ? B.timber : B.timberDark;
  box(wood, uc - hw, uc + hw, -0.04, 0.0, 0.0, h);
  const leaves = w > 1.15 ? 2 : 1;
  const lw = w / leaves;
  for (let k = 0; k < leaves; k++) {
    const l0 = uc - hw + k * lw;
    for (let r = 0; r < 3; r++) {
      const py0 = 0.18 + r * 0.64;
      box(wood, l0 + 0.09, l0 + lw - 0.09, 0.0, 0.022, py0, py0 + 0.52);
    }
    box(B.ironB, l0 + lw * (k === 0 ? 0.85 : 0.15) - 0.015, l0 + lw * (k === 0 ? 0.85 : 0.15) + 0.015, 0.0, 0.06, 1.0, 1.06);
  }
  // thick dark-timber frame, recessed inside a deep painted reveal
  box(B.timberDark, uc - hw - 0.09, uc - hw, -0.04, 0.1, 0.0, h + 0.09);
  box(B.timberDark, uc + hw, uc + hw + 0.09, -0.04, 0.1, 0.0, h + 0.09);
  box(B.timberDark, uc - hw - 0.09, uc + hw + 0.09, -0.04, 0.1, h, h + 0.09);
  box(B.painted, uc - hw - 0.24, uc - hw - 0.09, 0, 0.2, 0.0, h + 0.24);
  box(B.painted, uc + hw + 0.09, uc + hw + 0.24, 0, 0.2, 0.0, h + 0.24);
  box(B.painted, uc - hw - 0.24, uc + hw + 0.24, 0, 0.2, h + 0.09, h + 0.24);
  box(B.terra, uc - hw - 0.05, uc + hw + 0.05, 0, 0.34, 0.0, 0.11);
  // blank ceramic house-number tile (no names)
  box(B.ceramic, uc + hw + 0.32, uc + hw + 0.54, 0, 0.015, 1.55, 1.72);
  // coir doormat on the threshold, with a darker bound edge
  box(B.coir, uc - hw + 0.08, uc + hw - 0.08, 0.36, 0.86, 0.0, 0.018);
  box(B.timberDark, uc - hw + 0.06, uc + hw - 0.06, 0.34, 0.36, 0.0, 0.02);
  // light switch beside the frame, a small conduit box above it
  box(B.painted, uc - hw - 0.4, uc - hw - 0.32, 0, 0.025, 1.18, 1.28);
  box(B.painted, uc - hw - 0.385, uc - hw - 0.335, 0, 0.012, 1.28, 2.2);
  // wall postbox on alternate doors
  if (rng() < 0.55) {
    box(B.ironG, uc + hw + 0.3, uc + hw + 0.58, 0, 0.1, 1.0, 1.32);
    stainAt(box, uc + hw + 0.44, 1.0, 0.13);
    box(B.ironB, uc + hw + 0.34, uc + hw + 0.54, 0.1, 0.106, 1.24, 1.26);
  }
}

/** Small terracotta-slot wall vent (air brick). */
function vent(B: Builders, box: Box6, uc: number, y: number): void {
  box(B.painted, uc - 0.13, uc + 0.13, 0, 0.03, y - 0.08, y + 0.08);
  for (let k = -2; k <= 2; k++) box(B.ironB, uc - 0.1, uc + 0.1, 0.0, 0.035, y + k * 0.028 - 0.006, y + k * 0.028 + 0.006);
}

/** Round downpipe with brackets and a shoe at the foot. */
function downpipe(B: Builders, box: Box6, u: number, H: number): void {
  box(B.painted, u - 0.045, u + 0.045, 0.04, 0.13, 0.12, H - 0.15);
  for (let y = 0.6; y < H - 0.3; y += 1.2) box(B.ironB, u - 0.06, u + 0.06, 0.0, 0.05, y, y + 0.03);
  box(B.painted, u - 0.05, u + 0.12, 0.04, 0.16, 0.0, 0.14);
  box(B.painted, u - 0.11, u + 0.11, 0.0, 0.2, H - 0.22, H - 0.12);
  // grey utility junction box beside the pipe, with water stain running under it
  box(B.painted, u + 0.16, u + 0.42, 0, 0.09, 0.55, 0.88);
}

/** The two registry edges seen above the stepped garden door in IMG_2196 and 2287. */
function gardenUpper(p: P2, q: P2): "loggia" | "casements" | undefined {
  if (Math.hypot(p[0]+158.36,p[1]-52.25) < .001 && Math.hypot(q[0]+161.82,q[1]-54.33) < .001) return "loggia";
  if (Math.hypot(p[0]+154.24,p[1]-50.96) < .001 && Math.hypot(q[0]+157.84,q[1]-53.13) < .001) return "casements";
}

// Recess the pair into 6265201UF1366N_part4. Provisional widths and arch
// rise from IMG_2196. The climber hides the sills, kept near the old level.
function gardenCasements(B: Builders, e: Pick<EdgeInfo,"p"|"d"|"n"|"len"|"H">, loggia: boolean): void {
  const box = edgeBox(e);
  const pt = (u: number, y: number, o = 0): [number,number,number] =>
    [e.p[0]+u*e.d[0]+o*e.n[0], y, e.p[1]+u*e.d[1]+o*e.n[1]];
  const sill = loggia ? 3.01 : 3.45, spring = loggia ? 5.035 : 4.62, rise = .10, back = -.17;
  const width = loggia ? .84 : .76, right = loggia ? .11 : .98, left = right+width+(loggia ? .30 : .18);
  const face = (a: number, b: number, bottomA: number, bottomB = bottomA, top = e.H) => {
    B.stucco.quadUV(pt(b,bottomB),pt(a,bottomA),pt(a,top),pt(b,top),
      [e.len-b,bottomB],[e.len-a,bottomA],[e.len-a,top],[e.len-b,top]);
  };
  face(0,e.len,-.02,-.02,sill);
  face(0,right,sill);
  face(right+width,left,sill);
  face(left+width,e.len,sill);
  for (const a of [right,left]) {
    const b = a+width;
    B.stucco.quad(pt(a,sill,back),pt(a,sill),pt(a,spring),pt(a,spring,back));
    B.stucco.quad(pt(b,sill),pt(b,sill,back),pt(b,spring,back),pt(b,spring));
    box(B.painted,a,b,back,.018,sill-.036,sill);
    B.painted.quad(pt(a,sill-.036),pt(a,sill-.036,.018),pt(b,sill-.036,.018),pt(b,sill-.036));
    const crown = (t: number) => spring+4*rise*t*(1-t);
    for (let i=0;i<12;i++) {
      const u = a+width*i/12, v = a+width*(i+1)/12;
      const y = crown(i/12), z = crown((i+1)/12);
      face(u,v,y,z);
      B.stucco.quad(pt(u,y,back),pt(u,y),pt(v,z),pt(v,z,back));
      B.timberDark.quad(pt(v,spring-.04,back),pt(u,spring-.04,back),pt(u,y,back),pt(v,z,back));
    }
    B.glass.quad(pt(b,sill,back),pt(a,sill,back),pt(a,spring-.04,back),pt(b,spring-.04,back));
    box(B.timberDark,a,b,back,-.08,spring-.055,spring-.024);
    B.timberDark.quad(pt(a,spring-.055,back),pt(a,spring-.055,-.08),pt(b,spring-.055,-.08),pt(b,spring-.055,back));
    for (const u of [a,b-.032]) box(B.timberDark,u,u+.032,back,-.08,sill,spring-.055);

    // The inner leaf of the right opening folds out in both views. Follow
    // IMG_2196 for the closed pair on the left. Each blade slopes outwards.
    const leaf = loggia ? .385 : .345, lo = sill+.014, hi = spring-.059;
    for (const inner of [false,true]) {
      const angle = !loggia && inner && a === right ? 80*Math.PI/180 : 0;
      const c = Math.cos(angle), s = Math.sin(angle);
      const origin = inner ? b-.033-leaf*c : a+.033;
      const depth = -.073+leaf*s;
      const panel = (u: number,y: number,o: number) => pt(origin+u*c+o*s,y,depth-u*s+o*c);
      const [x,,z] = panel(0,0,0);
      const wood = edgeBox({p:[x,z],d:[e.d[0]*c-e.n[0]*s,e.d[1]*c-e.n[1]*s],
        n:[e.n[0]*c+e.d[0]*s,e.n[1]*c+e.d[1]*s]});
      const hinge = inner ? b-.033 : a+.033;
      for (const y of [lo+.12,hi-.17]) box(B.ironB,hinge-.011,hinge+.011,-.092,-.052,y,y+.05);
      const rail = .036;
      const bar = (u: number,v: number,y: number,h: number) => {
        wood(B.timber,u,v,-.019,.019,y,h);
        B.timber.quad(panel(u,y,-.019),panel(u,y,.019),panel(v,y,.019),panel(v,y,-.019));
      };
      bar(0,rail,lo,hi);
      bar(leaf-rail,leaf,lo,hi);
      const mid = (lo+hi)/2;
      const blades = loggia ? 21 : 11;
      for (const [y,h] of [[lo,lo+.05],[mid-.03,mid+.03],[hi-.05,hi]]) bar(rail,leaf-rail,y,h);
      for (const base of [lo+.05,mid+.03]) {
        for (let i=0;i<blades;i++) {
          const y = base+.003+i*(loggia ? .0425 : .041);
          const u = rail, v = leaf-rail;
          B.timber.quad(panel(v,y,.015),panel(u,y,.015),panel(u,y+.032,-.014),panel(v,y+.032,-.014));
          B.timberDark.quad(panel(u,y,.015),panel(v,y,.015),panel(v,y+.026,-.014),panel(u,y+.026,-.014));
          B.timberDark.quad(panel(u,y+.026,-.014),panel(v,y+.026,-.014),panel(v,y+.032,-.014),panel(u,y+.032,-.014));
        }
      }
    }
  }
}

// IMG_2196 and 2287 face the loggia. IMG_2368 and 2369 show its tile
// slope and guard from the side. Keep the deck within the two existing
// returns (1.02 and 1.08 m). The hidden floor and rear pitch are estimates.
function gardenLoggia(B: Builders, e: EdgeInfo): void {
  const box = edgeBox(e);
  const point = (u: number, y: number, o: number): [number,number,number] =>
    [e.p[0]+u*e.d[0]+o*e.n[0], y, e.p[1]+u*e.d[1]+o*e.n[1]];
  const block = (m: MeshBuilder,u: number,v: number,i: number,o: number,y: number,h: number) => {
    box(m,u,v,i,o,y,h);
    m.quad(point(u,y,i),point(u,y,o),point(v,y,o),point(v,y,i));
  };
  const floor = 2.96, beam = 5.16, end = e.len-.095;
  // The far return is skewed 136 mm over 1.074 m. Trim the deck and
  // canopy to that line so the back corners close without square wings.
  const edge = (o: number) => e.len-.126*o;
  const deck = (m: MeshBuilder, y: number, h: number) => {
    const rim = (z: number) => [point(0,z,0),point(e.len,z,0),
      point(edge(.945),z,.945),point(0,z,.945)] as const;
    const [a,b,c,d] = rim(y), [p,q,r,s] = rim(h);
    m.quad(a,d,c,b);
    m.quad(p,q,r,s);
    m.quad(c,d,s,r);
    m.quad(d,a,p,s);
    m.quad(b,c,r,q);
  };
  deck(B.painted,floor-.17,floor-.025);
  deck(B.terra,floor-.025,floor);
  block(B.timberDark,0,end,.77,.895,beam,beam+.105);
  block(B.painted,0,end,.79,.946,beam+.105,beam+.21);
  block(B.painted,0,end,.93,.967,beam+.116,beam+.139);
  const posts = [.19,1.31,2.52,end-.19];
  for (const u of posts) {
    block(B.timber,u-.05,u+.05,.78,.88,floor,beam-.068);
    for (const [y,w] of [[-.068,.079],[-.043,.114],[-.018,.15]])
      block(B.timberDark,u-w,u+w,.763,.895,beam+y,beam+Math.min(0,y+.025));
  }
  const guard = (u: number,v: number) => {
    block(B.timber,u,v,.803,.863,floor+.845,floor+.89);
    block(B.timber,u,v,.807,.859,floor+.055,floor+.09);
    const count = Math.ceil((v-u)/.115);
    for (let k=1;k<count;k++) {
      const x = u+(v-u)*k/count;
      box(B.timberDark,x-.012,x+.012,.818,.848,floor+.09,floor+.845);
    }
  };
  let start = 0;
  for (const u of posts) {
    guard(start,u-.05);
    start = u+.05;
  }
  guard(start,end);

  // Sloped white soffit and rolled clay over a lime-bedded edge.
  const depth = .99, rearY = e.H-.09, drip = beam+.21;
  const rear = (u: number) => point(u*e.len/edge(depth),rearY-.085,0);
  const front = (u: number) => point(u,drip-.085,depth);
  B.soffit.quad(rear(0),front(0),front(edge(depth)),rear(edge(depth)));
  for (let i=0;i<17;i++) {
    const pitch = edge(depth)/17;
    const profile = (j: number) => .038*(1-Math.cos(j*Math.PI/3));
    for (let j=0;j<6;j++) {
      const u = (i+j/6)*pitch, v = (i+(j+1)/6)*pitch;
      const a = profile(j), b = profile(j+1);
      const p = point(u*e.len/edge(depth),rearY+a,0), q = point(v*e.len/edge(depth),rearY+b,0);
      const r = point(v,drip+b,depth), s = point(u,drip+a,depth);
      B.eaveClay.quad(p,q,r,s);
      const lipU = point(u,drip+a-.032,depth), lipV = point(v,drip+b-.032,depth);
      B.eaveClay.quad(lipV,lipU,s,r);
      B.painted.quad(front(v),front(u),lipU,lipV);
      if (!i && !j) B.painted.quad(front(u),rear(u),p,s);
      if (i===16 && j===5) B.painted.quad(rear(v),front(v),r,q);
    }
  }
}

/** Side / rear walls that still face open ground: shuttered windows with deep reveals and sills, upper casements. */
function detailBack(B: Builders, e: EdgeInfo, rng: Rng): void {
  const box = edgeBox(e);
  const L = e.len;
  if (L < 2.4) return;
  const bays = Math.max(1, Math.floor((L - 0.6) / 2.7));
  const step = L / bays;
  // Replace only the ground opening on the two mapped garden faces.
  const fitted = gardenFronts.some(({ facade }) =>
    [e.p, e.q].every(([x, z]) => facade.some(([u, v]) => Math.hypot(x - u, z - v) < 0.001)));
  const twoStorey = e.H > 4.5;
  for (let b = 0; b < bays; b++) {
    const uc = step * (b + 0.5);
    const r = rng();
    // Keep the shutter draw even on replaced bays so later façades stay stable.
    const closed = r < 0.62 && rng() < 0.55;
    if (!fitted && r < 0.62) {
      windowUnit(B, box, uc, 0.8, 1.0, 2.0);
      if (closed) {
        // closed green louvred shutters
        shutter(B, box, uc - 0.41, uc - 0.01, 1.01, 1.99, 0.03, B.shutterG);
        shutter(B, box, uc + 0.01, uc + 0.41, 1.01, 1.99, 0.03, B.shutterG);
      } else {
        // shutters folded back flat against the wall either side
        shutter(B, box, uc - 0.98, uc - 0.56, 1.01, 1.99, 0.0, B.shutterG);
        shutter(B, box, uc + 0.56, uc + 0.98, 1.01, 1.99, 0.0, B.shutterG);
      }
    } else if (!fitted && r < 0.8) {
      windowUnit(B, box, uc, 0.5, 1.45, 1.95);
      reja(B, box, uc, 0.5, 1.45, 1.95, 0.1);
    }
    if (twoStorey && rng() < 0.85) {
      const folded = rng() < 0.5; // Keep the vent and pipe draws stable on the fitted face.
      if (!gardenUpper(e.p,e.q)) {
        windowUnit(B, box, uc, 0.8, 3.55, 4.75);
        if (folded) {
          shutter(B, box, uc - 0.98, uc - 0.56, 3.56, 4.74, 0.0, B.shutterG);
          shutter(B, box, uc + 0.56, uc + 0.98, 3.56, 4.74, 0.0, B.shutterG);
        } else {
          shutter(B, box, uc - 0.41, uc - 0.01, 3.56, 4.74, 0.03, B.timber);
          shutter(B, box, uc + 0.01, uc + 0.41, 3.56, 4.74, 0.03, B.timber);
        }
      }
    }
    if (rng() < 0.3) vent(B, box, uc + 0.9, 0.3);
  }
  if (L > 3 && rng() < 0.6) downpipe(B, box, L - 0.25, e.H);
}

/** Whitewashed chimney stack with a little pantile hood. */
function chimney(B: Builders, x: number, z: number, y0: number, h: number): void {
  B.stucco.obox(x, z, 1, 0, 0.6, 0.48, y0, y0 + h);
  B.painted.obox(x, z, 1, 0, 0.7, 0.58, y0 + h, y0 + h + 0.06);
  for (const s of [-1, 1]) B.painted.obox(x + s * 0.24, z, 1, 0, 0.1, 0.4, y0 + h + 0.06, y0 + h + 0.3);
  B.terra.obox(x, z, 1, 0, 0.8, 0.66, y0 + h + 0.3, y0 + h + 0.36);
  B.roof.obox(x, z, 1, 0, 0.74, 0.6, y0 + h + 0.36, y0 + h + 0.44);
}

function balcony(B: Builders, box: Box6, uc: number, y: number): void {
  windowUnit(B, box, uc, 0.85, y + 0.1, y + 2.15);
  box(B.painted, uc - 0.85, uc + 0.85, 0, 0.55, y - 0.1, y);
  box(B.ironB, uc - 0.85, uc + 0.85, 0.5, 0.54, y + 0.92, y + 0.96);
  for (let u = uc - 0.82; u <= uc + 0.83; u += 0.11) box(B.ironB, u - 0.007, u + 0.007, 0.515, 0.53, y, y + 0.93);
  box(B.ironB, uc - 0.86, uc - 0.84, 0.0, 0.54, y + 0.92, y + 0.96);
  box(B.ironB, uc + 0.84, uc + 0.86, 0.0, 0.54, y + 0.92, y + 0.96);
}

function carriageLantern(B: Builders, box: Box6, uc: number, y: number, out: LanternSpot[], e: EdgeInfo): void {
  box(B.ironB, uc - 0.015, uc + 0.015, 0, 0.26, y + 0.33, y + 0.36);
  box(B.ironB, uc - 0.04, uc + 0.04, 0, 0.02, y + 0.2, y + 0.42);
  box(B.lantern, uc - 0.07, uc + 0.07, 0.17, 0.31, y, y + 0.28);
  box(B.ironB, uc - 0.095, uc + 0.095, 0.145, 0.335, y + 0.28, y + 0.33);
  box(B.ironB, uc - 0.05, uc + 0.05, 0.19, 0.29, y + 0.33, y + 0.38);
  box(B.ironB, uc - 0.08, uc + 0.08, 0.16, 0.32, y - 0.04, y);
  const cx = e.p[0] + e.d[0] * uc + e.n[0] * 0.24;
  const cz = e.p[1] + e.d[1] * uc + e.n[1] * 0.24;
  out.push({ x: cx, y: y + 0.14, z: cz, hanging: false });
}

/** IMG_2800 and 2967. A tapered, unlit lantern borne from below by
 * a scroll on the Cervantes wall. Dimensions and height provisional. */
function cornerLantern(B: Builders, e: EdgeInfo, group: THREE.Group, M: Mats, out: LanternSpot[], reach: number): void {
  const {at, y} = details.lamp;
  const bottom = y-.12, top = y+.27;
  const box = edgeBox(e);
  const point = (u: number, v: number, h: number): [number, number, number] =>
    [e.p[0]+e.d[0]*(at+u)+e.n[0]*v, h, e.p[1]+e.d[1]*(at+u)+e.n[1]*v];
  const [x,,z] = point(0,reach,bottom);
  box(B.ironB,at-.05,at+.05,0,.025,bottom-.32,bottom-.035);
  box(B.ironB,at-.014,at+.014,.022,reach+.012,bottom-.109,bottom-.085);
  const scroll = [[.018,-.29],[reach-.16,-.2],[reach-.04,-.13],[reach,-.16],
    [reach-.025,-.22],[reach-.076,-.2],[reach-.056,-.17]].map(([v,h]) =>
      new THREE.Vector3(...point(0,v,bottom+h)));
  IRON_SMOOTH.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(scroll),24,.011,6,false));
  IRON_SMOOTH.push(latheAt([[.016,0],[.025,.015],[.025,.057],[.044,.079]],x,bottom-.104,z));
  const glass = new MeshBuilder();
  const square = (r: number,h: number) => [
    point(-r,reach-r,h),point(r,reach-r,h),point(r,reach+r,h),point(-r,reach+r,h)
  ];
  const foot = square(.079,bottom), rim = square(.142,top), roof = square(.167,top+.03);
  const neck = square(.063,top+.164);
  for (let i=0;i<4;i++) {
    const j=(i+1)%4;
    glass.quad(foot[i],foot[j],rim[j],rim[i]);
    B.ironB.quad(roof[i],roof[j],neck[j],neck[i]);
    const bar = new THREE.LineCurve3(new THREE.Vector3(...foot[i]),new THREE.Vector3(...rim[i]));
    IRON_SMOOTH.push(new THREE.TubeGeometry(bar,1,.012,6,false));
  }
  for (const [r,low,high] of [[.092,bottom-.026,bottom],[.17,top,top+.03],[.066,top+.164,top+.195]]) {
    box(B.ironB,at-r,at+r,reach-r,reach+r,low,high);
  }
  IRON_SMOOTH.push(latheAt([[.035,0],[.034,.01],[.013,.026],[0,.04]],x,top+.195,z));
  const panes = new THREE.Mesh(glass.build(),pilotMaterial({
    key:"elena-corner-frost",transparent:true,
    params:{transparent:true,depthWrite:false,side:THREE.DoubleSide},
    surface: /* glsl */ `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`
  }));
  panes.name = "elena-corner-frost";
  panes.receiveShadow = true;
  const globe = new THREE.Mesh(latheAt([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],
    x,bottom,z,12),M.ceramicWhite);
  globe.name = "elena-corner-unlit-globe";
  group.add(panes,globe);
  out.push({x,y:bottom+.11,z,hanging:false});
}

// IMG_2204/2205 show windows without projecting porches on these three
// faces. Use the same midpoint and outward-normal test as Inspect.
const poolNoPorches = plainFronts.fronts.filter(f => f.noPorches && [
  "north-pool-north-row-recess", "north-pool-north-row-return", "north-pool-parasol-house",
].includes(f.id));

// The existing registry edge runs east to west. Only its first bay
// overlaps the cassette. Keep this predicate shared with the climber guard.
function greyShadeHost({p,q}: EdgeInfo) {
  return p[0]===-174.06 && p[1]===3.53 && q[0]===-181.78 && q[1]===8.14;
}

// IMG_2204 x631–795, IMG_2206 right edge. This registry face carries
// a shallow iron guard, four upper shutters and a retractable shade.
// The tiled timber balcony belongs two houses further west.
function blueBay(e: EdgeInfo) {
  return e.p[0]===-184.28 && e.p[1]===9.32 && e.q[0]===-187.71 && e.q[1]===11.38;
}

// IMG_2204 x490–580 and x690–760. Small lozenges wrap alternate
// pickets. Keep the existing uprights, spacing and mounting depth.
function westLozenge(e: EdgeInfo, u:number, y:number, out:number) {
  const pt = (du:number,dy:number)=>new THREE.Vector3(
    e.p[0]+e.d[0]*(u+du)+e.n[0]*out,y+dy,e.p[1]+e.d[1]*(u+du)+e.n[1]*out);
  for(const side of [-1,1]) {
    const bend=pt(.049*side,0);
    const stock=new THREE.CatmullRomCurve3([pt(0,-.094),bend,pt(0,.094)]);
    IRON_SMOOTH.push(new THREE.TubeGeometry(stock,2,.008,6,false));
  }
}

// IMG_2204/2206. Keep both closed ground lights on part1 edge 4.
function westAnnexe(e: EdgeInfo) {
  return e.p[0]===-191.19 && e.p[1]===14.76 && e.q[0]===-193.54 && e.q[1]===16.05;
}

// IMG_2204 and 2206. Use the traced centres from facade_kit.json,
// 6165501UF1366N_part1 edge 4, with the same 1.20 m wall clamp as
// Inspect. Fold the trim inside each span. A full kit surround would
// overhang both corners and its crown would enter the upper slab.
// The closed timber and shallow head sit on the intact registry wall.
function annexeShutters(B: Builders, e: EdgeInfo, box: Box6) {
  const floor = westPatioY, top = floor+2.035;
  const half = .6, light = .495, outside = .58;
  const pt = (u:number, d:number, y:number):[number,number,number]=>
    [e.p[0]+u*e.d[0]+d*e.n[0],y,e.p[1]+u*e.d[1]+d*e.n[1]];
  // obox omits the bottom. Close just the exposed faces above these
  // shutters, with the normal facing down into the terrace.
  const underside = (a:number,b:number,back:number,lip:number,y:number) =>
    B.painted.quad(pt(a,back,y),pt(a,lip,y),pt(b,lip,y),pt(b,back,y));

  // The recessed backing is darker than the projecting timber leaves.
  const originalSeed=B.timberDark.seed;
  for(const along of [.4,2.3]) {
    const mid = Math.min(Math.max(along,half),e.len-half);
    B.timberDark.seed=11;
    box(B.timberDark,mid-light,mid+light,-.006,.028,floor,top);
    B.timberDark.seed=10;
    for(const side of [-1,1]) {
      const u=mid+side*light*.5;
      shutter(B,box,u-light*.5+.004,u+light*.5-.004,floor+.024,top-.018,.026,B.timberDark);
      box(B.timberDark,u-.242,u+.242,.058,.069,floor+.87,floor+.928);
      const jamb=mid+side*(light+outside)*.5;
      box(B.painted,jamb-.0425,jamb+.0425,-.006,.11,floor,top+.075);
    }
    box(B.painted,mid-outside,mid+outside,-.006,.132,floor,floor+.025);
    // A segmental mask covers the shutter corners. The pilot has
    // 2.26 m to the underside of its upper balcony at the inner jambs.
    const arc=(u:number)=>top-.105*((u-mid)/light)**2;
    for(let i=0;i<16;i++) {
      const a=mid-light+i*light/8, b=a+light/8;
      const va=arc(a), vb=arc(b);
      B.painted.quad(pt(b,.11,vb),pt(a,.11,va),pt(a,.11,top+.075),pt(b,.11,top+.075));
      B.painted.quad(pt(b,.11,vb),pt(b,0,vb),pt(a,0,va),pt(a,.11,va));
    }
    box(B.painted,mid-outside,mid+outside,-.006,.145,top+.075,top+.115);
    underside(mid-outside,mid+outside,.11,.145,top+.075);
  }
  B.timberDark.seed=originalSeed;
}

// The clipping union combines part1 and part5. Restore the upper wall of
// part5 only where the four traced annexe edges survive clipping intact.
// Neither the ground footprint nor the collision surface changes.
const westRow = REGISTRY.find(b => b.id==="6165501UF1366N_part5")!.ring;
const galleryWall = westRow.slice(38,42);
const annexeFront = REGISTRY.find(b => b.id==="6165501UF1366N_part1")!.ring.slice(3);
const sameCorner = (a:P2,b:P2) => a[0]===b[0] && a[1]===b[1];

// IMG_2204 x551–819, IMG_2206 x1304–1599 and the flat roof recorded
// above the blue shade in north_pool_frontages.json. The generated
// gable on the alley return crossed the face of the shutter parapet.
// Carry the existing coping around edges 32–36 to the iron balcony.
function westParapet(e:EdgeInfo) {
  for(let i=32;i<=36;i++)
    if(sameCorner(e.p,westRow[i]) && sameCorner(e.q,westRow[i+1])) return true;
  return false;
}

// Align the provisional landing with the adjacent iron balcony sill.
// Both roof photographs show a common vertical offset across the row.
function galleryFrame(p:P2,q:P2,H:number):EdgeInfo {
  const len=Math.hypot(q[0]-p[0],q[1]-p[1]);
  const d:P2=[(q[0]-p[0])/len,(q[1]-p[1])/len];
  return {p,q,d,n:[d[1],-d[0]],len,H,kind:"pool"};
}

const gallerySoffit = 3.26;
function westGallery(B:Builders, H:number) {
  const bottom=gallerySoffit, floor=bottom+.14;
  const frame = (p:P2,q:P2) => galleryFrame(p,q,H);
  const [right,p,q,left]=galleryWall;
  for (const e of [frame(right,p),frame(p,q),frame(q,left)]) {
    B.stucco.quad([e.q[0],bottom,e.q[1]],[e.p[0],bottom,e.p[1]],
      [e.p[0],H,e.p[1]],[e.q[0],H,e.q[1]]);
    parapet(B,e);
  }
  const e=frame(p,q), box=edgeBox(e);
  const xy=(u:number,v:number):P2=>[p[0]+u*e.d[0]+v*e.n[0],p[1]+u*e.d[1]+v*e.n[1]];
  const pt=(u:number,v:number,y:number):[number,number,number]=>{
    const [x,z]=xy(u,v);
    return [x,y,z];
  };
  const underside=(m:MeshBuilder,a:number,b:number,c:number,d:number,y:number)=>
    m.quad(pt(a,c,y),pt(a,d,y),pt(b,d,y),pt(b,c,y));
  // Carry the soffit to both returns, including the shallow overhang
  // beyond part1. The rail follows the straight edge in IMG_2206.
  const deck=[right,p,q,left,xy(4.18,1.94),xy(.045,1.94)];
  B.painted.horizontal(deck,bottom,false);
  B.terra.horizontal(deck,floor);
  for(let i=3;i<deck.length;i++) {
    const [x,z]=deck[i], [u,v]=deck[(i+1)%deck.length];
    B.painted.quad([x,bottom,z],[u,bottom,v],[u,floor,v],[x,floor,z]);
  }
  // IMG_2204 x277 and x438. The projecting annexe leaves little
  // depth for the knees. Seat one on the outer jamb and the other
  // on the next wall segment. Their rake and section are provisional.
  const knee=(wall:EdgeInfo,foot:number,head:number,seat:number,lip:number)=>{
    const ring=(u:number,y:number,back:number,out:number)=>
      [[u-.036,back],[u+.036,back],[u+.036,out],[u-.036,out]].map(([s,d]):[number,number,number]=>
        [wall.p[0]+s*wall.d[0]+d*wall.n[0],y,wall.p[1]+s*wall.d[1]+d*wall.n[1]]);
    const base=ring(foot,bottom-.72,seat+.021,seat+.067);
    const cap=ring(head,bottom,lip-.021,lip);
    const wood=B.timberDark;
    const footPad=ring(foot,bottom-.774,seat,seat+.067);
    edgeBox(wall)(wood,foot-.036,foot+.036,seat,seat+.067,bottom-.774,bottom-.72);
    wood.quad(footPad[0],footPad[3],footPad[2],footPad[1]);
    wood.quad(base[0],base[3],base[2],base[1]);
    wood.quad(cap[0],cap[1],cap[2],cap[3]);
    for(let i=0;i<4;i++) {
      const j=(i+1)%4;
      wood.quad(base[i],base[j],cap[j],cap[i]);
    }
  };
  knee(frame(annexeFront[1],annexeFront[2]),.0625,.306,.11,.173);
  knee(frame(annexeFront[2],annexeFront[3]),1.24,1.046,0,.203);
  // IMG_2206. A thin red nosing sits above the white fascia.
  box(B.eaveClay,.045,4.18,1.936,1.965,floor-.024,floor+.021);
  underside(B.eaveClay,.045,4.18,1.936,1.965,floor-.024);
  // facade_kit.json, part5 edge 39. Set the two dark louvred
  // openings on the registered centres behind the timber gallery.
  for(const mid of [1,2.8]) {
    const top=floor+2.04;
    box(B.timberDark,mid-.47,mid+.47,-.003,.027,floor,top);
    for(const side of [-1,1]) {
      const u=mid+.235*side;
      shutter(B,box,u-.231,u+.231,floor+.015,top-.012,.026,B.timberDark);
      box(B.timberDark,u-.23,u+.23,.059,.072,floor+.86,floor+.919);
      const jamb=mid+side*.5;
      box(B.painted,jamb-.03,jamb+.03,0,.081,floor,top+.06);
    }
    box(B.painted,mid-.47,mid+.47,0,.081,top,top+.06);
    underside(B.painted,mid-.47,mid+.47,.027,.081,top);
  }
  // IMG_2204 x274/351/426. The upright count and two runs of
  // balusters are visible. Depth, section and slope are estimates.
  galleryTimber(B,e,floor,[.30,2,3.81],1.82,.18);
}

// The south gallery has three bays at the same pantile pitch.
function galleryTimber(B:Builders,e:EdgeInfo,floor:number,posts:number[],front:number,a:number,
    canopy?:{rise:number,courses:number}) {
  const box=edgeBox(e);
  const pt=(u:number,v:number,y:number):[number,number,number]=>[
    e.p[0]+u*e.d[0]+v*e.n[0],y,e.p[1]+u*e.d[1]+v*e.n[1]];
  const underside=(m:MeshBuilder,u:number,w:number,c:number,d:number,y:number)=>
    m.quad(pt(u,c,y),pt(u,d,y),pt(w,d,y),pt(w,c,y));
  const last=posts[posts.length-1];
  const beam=floor+2.08, roofFront=floor+2.22, depth=2.06;
  const roofBack=canopy ? roofFront+canopy.rise : floor+2.70;
  const height=(v:number)=>roofBack+(roofFront-roofBack)*v/depth;
  const low=floor+.055, high=floor+.83;
  for(const u of posts)
    box(B.timberDark,u-.053,u+.053,front-.053,front+.053,floor,beam);
  const rail=(a:number,b:number,c:number,d:number)=>{
    for(const y of [low,high]) {
      box(B.timberDark,a,b,c,d,y,y+.053);
      underside(B.timberDark,a,b,c,d,y);
    }
    const divisions = b-a < 1.25 && b-a > d-c ? 7 : 10;
    for(let i=1;i<divisions;i++) {
      const u=d-c>b-a ? (a+b)/2 : a+(b-a)*i/divisions;
      const v=d-c>b-a ? c+(d-c)*i/divisions : (c+d)/2;
      box(B.timberDark,u-.019,u+.019,v-.019,v+.019,low+.053,high);
    }
  };
  for(let i=1;i<posts.length;i++)
    rail(posts[i-1]+.053,posts[i]-.053,front-.032,front+.032);
  for(const u of [posts[0],last]) rail(u-.032,u+.032,0,front-.053);
  const b=a+3.78;
  // At eye height the exposed underside dominates. Carry the roof pitch
  // through both verges, the leading beam seat and the timber rafters.
  const under=(v:number)=>height(v)-.08;
  const pitched=(m:MeshBuilder,x:number,z:number,back:number,lip:number,
      top:(v:number)=>number,base:(v:number)=>number)=>{
    const corners=[[x,back],[z,back],[z,lip],[x,lip]];
    const t=corners.map(([u,v])=>pt(u,v,top(v)));
    const l=corners.map(([u,v])=>pt(u,v,base(v)));
    if(m===B.roof) B.roof.quad(t[0],t[1],t[2],t[3]);
    // Timber is bedded against the soffit, without a coplanar top.
    const finish=m===B.roof ? B.painted : m;
    finish.quad(l[0],l[3],l[2],l[1]);
    for(let i=0;i<4;i++) {
      const j=(i+1)%4;
      finish.quad(l[i],l[j],t[j],t[i]);
    }
  };
  pitched(B.roof,a,b,0,depth,height,under);
  pitched(B.timberDark,a,b,front-.07,front+.07,under,()=>beam);
  for(let i=0;i<7;i++) {
    const u=posts[0]+(last-posts[0])*i/6;
    const base=(v:number)=>under(v)-.082;
    pitched(B.timber,u-.043,u+.043,0,front-.07,under,base);
    pitched(B.timber,u-.043,u+.043,front+.07,depth-.018,under,base);
  }
  // IMG_2204. Eighteen hollow clay rolls at the 210 mm roof repeat.
  // Sweep the inner surface back up the pitch and close each cut lip.
  for(let i=0;i<18;i++) {
    const mid=a+(i+.5)*.21;
    const lip=depth+.096+.008*Math.sin(4.1*i);
    const tile=(k:number,v:number,wall=0)=>{
      const t=Math.PI*k/8;
      return pt(mid-(.098-wall)*Math.cos(t),v,height(v)-.012+(.089-wall)*Math.sin(t));
    };
    // The taller south roof exposes the courses behind the hollow eave.
    // Each flared edge laps the narrower head of the next barrel tile.
    if(canopy) {
      const pitch=(depth-.25)/(canopy.courses-1);
      for(let row=0;row<canopy.courses-1;row++) {
        const start=row*pitch, end=start+pitch+.029+.006*Math.sin(i*3.1+row);
        const roll=(k:number,v:number,flare:number)=>{
          const t=Math.PI*k/8;
          return pt(mid-(.098+.006*flare)*Math.cos(t),v,
            height(v)-.012+(.089+.022*flare)*Math.sin(t));
        };
        for(let k=0;k<8;k++) {
          const l=roll(k,end,1),r=roll(k+1,end,1);
          B.eaveClay.quad(tile(k,start),tile(k+1,start),r,l);
          B.eaveClay.quad(l,r,tile(k+1,end),tile(k,end));
        }
      }
    }
    for(let k=0;k<8;k++) {
      const l=tile(k,lip),r=tile(k+1,lip);
      const li=tile(k,lip,.021),ri=tile(k+1,lip,.021);
      const back=depth-.25;
      B.eaveClay.quad(tile(k,back),tile(k+1,back),r,l);
      B.eaveClay.quad(li,ri,tile(k+1,back,.021),tile(k,back,.021));
      B.eaveClay.quad(l,r,ri,li);
      B.eaveClay.quad(tile(k,back,.021),tile(k+1,back,.021),tile(k+1,back),tile(k,back));
    }
    for(const k of [0,8]) {
      const edge=tile(k,lip),inner=tile(k,lip,.021);
      const end=tile(k,depth),inside=tile(k,depth,.021);
      if(k===0) B.eaveClay.quad(end,edge,inner,inside);
      else B.eaveClay.quad(inside,inner,edge,end);
    }
  }
}

// IMG_3167 looking over the pool, IMG_3169/3170 at the Calle Elena gate.
// part1 is a single-storey projection under the three-bay timber gallery.
// The union preserves its footprint but hides part3's recessed upper wall.
const stationRow = REGISTRY.find(b=>b.id==="6265201UF1366N_part3")!.ring;
const stationAnnexe = REGISTRY.find(b=>b.id==="6265201UF1366N_part1")!.ring.slice(0,4);
const stationUpper = stationRow.slice(19,24);
const stationFloor = 3.24;

function stationJoinery(B:Builders,e:EdgeInfo) {
  const box=edgeBox(e), plaster=B.painted, wood=B.timberDark;
  const pt=(u:number,d:number,y:number):[number,number,number]=>[
    e.p[0]+e.d[0]*u+e.n[0]*d,y,e.p[1]+e.d[1]*u+e.n[1]*d];
  // Stepped lime courses. Sweep the soffit and both end returns as well
  // as the front, since the observer stands directly below this relief.
  function course(mid:number,half:number,back:number,lip:number,y:number,h:number,rise=0) {
    const count=rise ? 24 : 1;
    const section=(i:number)=>{
      const t=i*2/count-1, u=mid+half*t, bottom=y-rise*t*t;
      return [pt(u,lip,bottom),pt(u,lip,bottom+h),pt(u,back,bottom+h),pt(u,back,bottom)];
    };
    let l=section(0);
    plaster.quad(l[3],l[2],l[1],l[0]);
    for(let k=1;k<=count;k++) {
      const r=section(k);
      for(let i=0;i<4;i++) {
        const j=(i+1)%4;
        plaster.quad(r[i],l[i],l[j],r[j]);
      }
      l=r;
    }
    plaster.quad(l[0],l[1],l[2],l[3]);
  }
  // Arched reveal over a closed, recessed bank of shutters. Stile
  // widths, louvre pitch, arch rise and all moulding depths are estimated.
  function opening(mid:number,half:number,sill:number,head:number,leaves:number,
                   depth=.126,jamb=.071,rise=.105) {
    const seed=wood.seed;
    wood.seed=13;
    box(wood,mid-half,mid+half,-.008,.023,sill,head);
    // IMG_3169. Keep the dark recess behind the slats but let each
    // projecting leaf catch light on the outer stain.
    wood.seed=12;
    const step=2*half/leaves;
    for(let k=0;k<leaves;k++) {
      const a=mid-half+step*k+.004, b=a+step-.008;
      patioLeaf(e,box,a,b,sill+.024,head-.004,.022,wood);
      const rail=sill+(head-sill)*.426;
      box(wood,a,b,.056,.069,rail,rail+.055);
    }
    wood.seed=seed;
    reveal(mid,half,sill,head,depth,jamb,rise);
    box(B.eaveClay,mid-half,mid+half,-.003,depth+.017,sill,sill+.026);
  }
  function reveal(mid:number,half:number,sill:number,head:number,depth:number,jamb:number,rise:number) {
    for(const side of [-1,1]) {
      const u=mid+side*(half+jamb/2);
      box(plaster,u-jamb/2,u+jamb/2,-.01,depth,sill,head+.055);
    }
    const lower=(u:number)=>head-rise*((u-mid)/half)**2;
    for(let k=0;k<20;k++) {
      const a=mid-half+k*half/10,b=a+half/10;
      plaster.quad(pt(b,depth,lower(b)),pt(a,depth,lower(a)),pt(a,depth,head+.055),pt(b,depth,head+.055));
      plaster.quad(pt(b,depth,lower(b)),pt(b,0,lower(b)),pt(a,0,lower(a)),pt(a,depth,lower(a)));
    }
    course(mid,half,-.01,depth,head+.055,.006);
  }
  // IMG_3170 and gateway-patio-door-east in the detailed model. Two
  // glazed leaves sit behind the folded louvres. Estimated 1.75 m clear
  // opening and 0.15 m private step. Keep the intact wall behind the glass.
  function gateEntrance(mid:number) {
    const previous=wood.seed;
    wood.seed=12;
    const half=.875, sill=southPatioY+.15, head=sill+1.90, spring=head-.28;
    const outside=1.25, tread=.965;
    reveal(mid,half,sill,head,.218,outside-half,.28);
    course(mid,outside,-.01,.218,head+.061,3.50-head-.061);
    box(plaster,mid-tread+.01,mid+tread-.01,0,.34,southPatioY,sill-.03);
    box(B.terra,mid-tread,mid+tread,-.005,.365,sill-.03,sill);
    B.terra.quad(pt(mid-tread,.34,sill-.03),pt(mid-tread,.365,sill-.03),
                 pt(mid+tread,.365,sill-.03),pt(mid+tread,.34,sill-.03));
    box(wood,mid-half,mid+half,-.008,.031,sill,head);
    box(wood,mid-.027,mid+.027,.03,.066,sill,head);
    for(const side of [-1,1]) {
      const u=mid+side*half/2;
      const foot=mid+side*(outside+tread)/2, w=(outside-tread)/2;
      box(plaster,foot-w,foot+w,-.01,.218,southPatioY,sill);
      const pane=half/2-.08;
      box(B.glass,u-pane,u+pane,.029,.037,sill+.21,spring-.09);
      for(const edge of [u-pane,u+pane])
        box(wood,edge-.013,edge+.013,.031,.052,sill+.21,spring-.09);
      for(const h of [sill+.21,spring-.09])
        box(wood,u-pane-.013,u+pane+.013,.031,.052,h-.013,h+.013);
      // Bifold stacks stay inboard of the lanterns and the vine on the
      // right pier. Both leaves clear the arched soffit and the stone.
      const point=(offset:number,d:number):P2=>{
        const [x,,z]=pt(mid+side*offset,d,0);
        return [x,z];
      };
      const hinge=point(.842,.084), inner=point(.653,.095);
      const outerFold=point(.799,.513), innerFold=point(.747,.513);
      for(const [a,b] of [[hinge,outerFold],[innerFold,inner]]) {
        const frame=galleryFrame(a,b,e.H), panel=edgeBox(frame);
        patioLeaf(frame,panel,.005,frame.len-.005,sill+.028,spring-.014,-.017,wood);
        panel(wood,.005,frame.len-.005,-.023,.023,sill+.719,sill+.781);
      }
      for(const y of [sill+.18,spring-.25]) {
        const [x,z]=point(.773,.513);
        B.ironB.obox(x,z,e.d[0],e.d[1],.075,.036,y,y+.086);
        B.ironB.obox(hinge[0],hinge[1],e.d[0],e.d[1],.074,.034,y,y+.086);
      }
    }
    wood.seed=previous;
  }
  // Unlit white sconces on either side of the two large doors. Avoid
  // introducing extra light sources on the public approach.
  function lamp(u:number,d:number) {
    box(plaster,u-.037,u+.037,d-.008,d+.105,2.12,2.19);
    box(B.ironB,u-.066,u+.066,d+.083,d+.161,2.036,2.28);
    for(const dx of [-.073,0,.073])
      box(plaster,u+dx-.012,u+dx+.012,d+.076,d+.168,2.03,2.29);
    for(const y of [1.996,2.29]) {
      course(u,.098,d+.053,d+.195,y,.034);
      course(u,.057,d+.072,d+.176,y+(y<2?-.032:.034),.032);
    }
  }
  return {course,opening,lamp,gateEntrance};
}

function stationFacade(B:Builders,e:EdgeInfo,bay:number) {
  const {opening,course,lamp,gateEntrance}=stationJoinery(B,e);
  const mid=e.len/2;
  if(bay===25) {
    // IMG_3167 x500–589 and IMG_3170. The portal steps out from the
    // wall, carrying two string courses and a pedimented upper opening.
    gateEntrance(mid);
    for(const side of [-1,1]) lamp(mid+side*1.08,.218);
    course(mid,1.295,-.01,.26,3.50,.054);
    course(mid,1.32,-.01,.30,3.554,.055);
    course(mid,1.294,-.01,.273,3.609,.104);
    course(mid,1.35,-.01,.32,3.713,.066);
    course(mid,1.269,-.01,.247,3.779,.327);
    course(mid,1.34,-.01,.34,4.106,.066);
    opening(mid,.454,4.172,5.37,2,.158,.086,.13);
    course(mid,.54,-.01,.158,5.431,.28);
    course(mid,.593,-.01,.201,5.711,.072);
    course(mid,.489,-.01,.155,5.885,.049,.085);
    course(mid,.527,-.01,.181,5.93,.044,.099);
  } else if(bay===24) {
    // IMG_3169. Four lower leaves, curved stepped hood and two separate
    // upper shutter pairs divided by a white pilaster.
    opening(mid,.834,southPatioY,2.60,4,.129,.151,.115);
    for(const side of [-1,1]) {
      lamp(mid+side*1.396,0);
      opening(mid+side*.524,.445,4.09,5.39,2,.115,.068,.113);
    }
    course(mid,.985,-.01,.129,2.661,.156);
    course(mid,1.012,-.01,.155,2.917,.047,.139);
    course(mid,1.052,-.01,.186,2.964,.055,.15);
    course(mid,1.096,-.01,.231,3.019,.052,.162);
    course(mid,.085,0,.142,4.09,1.184);
    course(mid,.11,0,.159,5.274,.05);
  } else {
    // Pair of tall doors under the tiled gallery in IMG_3167.
    for(const side of [-1,1]) opening(mid+side*.86,.43,southPatioY,2.62,2);
    course(mid,mid+.036,-.016,.182,3.043,.062);
    course(mid,mid+.016,-.016,.128,3.105,.098);
    for(const u of [.126,mid,e.len-.126]) {
      const box=edgeBox(e);
      box(B.timberDark,u-.038,u+.038,0,.058,2.34,3.043);
      box(B.timberDark,u-.038,u+.038,.058,.189,2.969,3.043);
    }
  }
}

function stationGallery(B:Builders,H:number) {
  const floor=stationFloor;
  // IMG_3167 x868–1072, y4–46. Estimate the rise from the visible tile
  // band and poolside sightline. Carry the wall up to seal the high end.
  const canopy={rise:1.17,courses:7};
  for(let i=0;i<stationUpper.length-1;i++) {
    const wallTop=i===1 ? Math.max(H,floor+2.22+canopy.rise+.105-.55) : H;
    const e=galleryFrame(stationUpper[i],stationUpper[i+1],wallTop);
    const {p,q}=e;
    B.painted.quad([q[0],floor,q[1]],[p[0],floor,p[1]],[p[0],H,p[1]],[q[0],H,q[1]]);
    if(wallTop>H) edgeBox(e)(B.stucco,-.02,e.len+.02,-.22,0,H,wallTop);
    parapet(B,e);
  }
  const e=galleryFrame(stationUpper[1],stationUpper[2],H);
  const {opening}=stationJoinery(B,e);
  B.terra.horizontal([...stationAnnexe,...stationUpper.slice(1,-1).reverse()],floor);
  for(const mid of [.738,1.934,3.13]) opening(mid,.443,floor,floor+2.055,2,.099,.052);
  // IMG_3167 x868–1072. The recess behind the front of the gallery
  // measures 2.02 m between registry edges. Rail setback is provisional.
  galleryTimber(B,e,floor,[.14,1.336,2.532,3.728],1.922,.044,canopy);
}

function westIronBay(e:Pick<EdgeInfo,"p"|"q">) {
  return e.p[0]===-189.03 && e.p[1]===12.63 && e.q[0]===-191.57 && e.q[1]===14.07;
}

// IMG_2204 x470–612 and IMG_2206 x1202–1355, facade_kit part5
// edge 37. Centre the closed lower shutters under the existing ironwork.
// The four leaves, head rise and projection depth are estimates.
function westIronGround(B: Builders, e: EdgeInfo, box: Box6, mid:number) {
  const floor=westPatioY, crown=2.91, half=.715, outer=.935;
  const point=(u:number,d:number,y:number):[number,number,number]=>
    [e.p[0]+e.d[0]*(mid+u)+e.n[0]*d,y,e.p[1]+e.d[1]*(mid+u)+e.n[1]*d];
  const seed=B.timberDark.seed;
  B.timberDark.seed=11;
  box(B.timberDark,mid-half,mid+half,-.006,.028,floor,crown);
  B.timberDark.seed=10;
  for(let i=0;i<4;i++) {
    const u=mid-half+i*half/2;
    shutter(B,box,u+.004,u+half/2-.004,floor+.018,crown-.004,.026,B.timberDark);
    box(B.timberDark,u+.004,u+half/2-.004,.059,.069,floor+.86,floor+.917);
  }
  B.timberDark.seed=seed;
  for(const sign of [-1,1]) {
    const a=mid+sign*half, b=mid+sign*outer;
    box(B.painted,Math.min(a,b),Math.max(a,b),-.006,.345,floor,3);
  }
  const arc=(u:number)=>crown-.10*(u/half)**2;
  for(let i=0;i<16;i++) {
    const a=half*(i/8-1), b=half*((i+1)/8-1);
    const va=arc(a), vb=arc(b);
    B.painted.quad(point(b,.345,vb),point(a,.345,va),point(a,.345,3),point(b,.345,3));
    B.painted.quad(point(b,.345,vb),point(b,0,vb),point(a,0,va),point(a,.345,va));
  }
  // Close the overhang below the existing joists and step its front
  // fascia beyond their tips. The private wall behind remains intact.
  const band=(w:number,d:number,y:number,top:number)=>{
    box(B.painted,mid-w,mid+w,0,d,y,top);
    B.painted.quad(point(-w,0,y),point(-w,d,y),point(w,d,y),point(w,0,y));
  };
  band(1.04,.915,3,3.105);
  band(1.165,1.018,3.105,3.18);
}

function westStairFinish(B: Builders, e: EdgeInfo, box: Box6, mid:number) {
  if(!westIronBay(e)) return;
  const sill=3.4, head=5.45;
  box(B.timberDark,mid-.424,mid+.424,.016,.039,sill,head);
  for(const side of [-1,1]) {
    const u=mid+side*.212;
    shutter(B,box,u-.206,u+.206,sill+.008,head-.006,.038,B.timberDark);
    box(B.timberDark,u-.204,u+.204,.071,.081,sill+1.29,sill+1.35);
  }
  // A shallow applied arch masks the top corners of the shutter.
  const point=(u:number,y:number,d:number):[number,number,number]=>
    [e.p[0]+e.d[0]*(mid+u)+e.n[0]*d,y,e.p[1]+e.d[1]*(mid+u)+e.n[1]*d];
  const arc=(u:number)=>head-.092*(u/.425)**2;
  for(let i=0;i<13;i++) {
    const a=.85*(i/13-.5), b=.85*((i+1)/13-.5);
    const va=arc(a), vb=arc(b);
    B.painted.quad(point(b,vb,.17),point(a,va,.17),point(a,head,.17),point(b,head,.17));
    B.painted.quad(point(b,vb,.17),point(b,vb,0),point(a,va,0),point(a,va,.17));
  }
  // IMG_2206 x1260–1321. Step the two projecting plaster bands
  // off the existing window head. The tapered shoulder is estimated.
  const course=(w:number,d:number,low:number,high:number)=>{
    box(B.painted,mid-w,mid+w,0,d,low,high);
    B.painted.quad(point(-w,low,0),point(-w,low,d),point(w,low,d),point(w,low,0));
  };
  course(.61,.25,head+.17,head+.228);
  course(.533,.182,head+.228,head+.352);
  course(.688,.32,head+.352,head+.422);
  const shoulder=(w:number,d:number,y:number)=>
    [point(-w,y,0),point(w,y,0),point(w,y,d),point(-w,y,d)];
  const bottom=shoulder(.56,.226,head+.422);
  const top=shoulder(.406,.136,head+.623);
  for(let i=1;i<4;i++){
    const j=(i+1)%4;
    B.painted.quad(bottom[i],bottom[j],top[j],top[i]);
  }
  B.painted.quad(top[0],top[1],top[2],top[3]);
  box(B.painted,mid-.95,mid+.95,.938,.982,3.18,3.276);
  for(let j=1;j<=13;j+=2) westLozenge(e,mid-.91+j*.12,3.755,.91);
}

function blueFront(B: Builders, e: EdgeInfo) {
  const aw = poolFronts.awnings.find(a => a.id === "np-awning-blue-stripes")!;
  const box = edgeBox(e);
  // Retain the generated centreline and the registry wall behind the
  // closed shutters. The photographed upper bank spans 75 of 164 px.
  const mid = e.len/2, half = e.len*75/328;
  const point = (u:number, out:number, y:number): [number,number,number] =>
    [e.p[0]+e.d[0]*u+e.n[0]*out, y, e.p[1]+e.d[1]*u+e.n[1]*out];
  // Keep the shutter feet on the transferred private floor. Use the
  // local rise for the entire fitting, including its shade and rail.
  const base = westPatioY;
  const high = base+aw.height+aw.drop;
  const sill = high+.17, head = Math.min(e.H-.35,5.54);
  for(const [bottom,top] of [[base,high-.44],[sill,head]]) {
    box(B.timberDark,mid-half,mid+half,-.01,.024,bottom,top+.105);
    for(let i=0;i<4;i++) {
      const u = mid-half+i*half/2;
      shutter(B,box,u+.005,u+half/2-.005,bottom,top,.022);
    }
    for(const s of [-1,1]){
      const u = mid+s*(half+.105);
      box(B.painted,u-.105,u+.105,-.01,.155,bottom,top+.12);
    }
    // Shallow segmental plaster head. The projecting lip, 95 mm
    // crown rise, louvre sizes and reveal depths are cosmetic estimates.
    const w = half+.21;
    const arc = (u:number) => top+.095*(1-((u-mid)/w)**2);
    // IMG_2204 x665–779. The upper moulding throws a deep shadow
    // over the round head. Preserve the shallower head under canvas.
    const lip=bottom===sill ? .32 : .21;
    const rise=bottom===sill ? .224 : .20;
    for(let i=0;i<16;i++){
      const a = mid-w+i*w/8, b = a+w/8;
      const va = arc(a), vb = arc(b);
      const p = B.painted;
      p.quad(point(b,.16,vb),point(a,.16,va),point(a,.16,va+.15),point(b,.16,vb+.15));
      p.quad(point(b,.16,vb),point(b,0,vb),point(a,0,va),point(a,.16,va));
      p.quad(point(b,lip,vb+.15),point(a,lip,va+.15),point(a,lip,va+rise),point(b,lip,vb+rise));
      p.quad(point(b,lip,vb+rise),point(a,lip,va+rise),point(a,0,va+rise),point(b,0,vb+rise));
      p.quad(point(b,lip,vb+.15),point(b,.16,vb+.15),point(a,.16,va+.15),point(a,lip,va+.15));
    }
    for(const s of [-1,1]){
      const u=mid+s*w;
      if (bottom===sill) {
        const end=(depth:number,y0:number,y1:number)=>{
          const [a,b]=s>0 ? [0,depth] : [depth,0];
          B.painted.quad(point(u,a,y0),point(u,b,y0),point(u,b,y1),point(u,a,y1));
        };
        end(.16,top,top+.15);
        end(lip,top+.15,top+rise);
      } else box(B.painted,u-.006,u+.006,0,.21,top,top+.2);
    }
  }
  box(B.painted,mid-half-.26,mid+half+.26,-.01,.275,sill-.1,sill);
  for(const y of [sill+.06,sill+.76]){
    box(B.ironB,mid-half-.08,mid+half+.08,.215,.242,y,y+.026);
    for(const s of [-1,1]){
      const u=mid+s*(half+.07);
      box(B.ironB,u-.012,u+.012,.14,.24,y,y+.026);
    }
  }
  for(let i=-8;i<=8;i++){
    const u=mid+i*half/8;
    box(B.ironB,u-.009,u+.009,.219,.237,sill,sill+.78);
    if(i%2===0 && Math.abs(i)<8) westLozenge(e,u,sill+.39,.228);
  }
}

// IMG_2204 x835–922. Keep Inspect's endpoint, span, depth, spring and
// post centres. Pilot ground is at zero below both feet. The 74 mm
// section is provisional (90 mm enters the north terrace end by 5 mm).
function northAlleyCanopy(B: Builders) {
  const a = poolFronts.arches.find(f=>f.id==="np-alley-arch")!;
  const [x,z] = a.from, [bx,bz] = a.to;
  const span = Math.hypot(bx-x,bz-z), half = span/2, depth = a.depth/2;
  const dx = (bx-x)/span, dz = (bz-z)/span;
  const radius = (half*half+a.rise*a.rise)/(2*a.rise);
  const crown = (u:number) => a.height+a.rise-radius+Math.sqrt(radius*radius-u*u);
  // Scribe the rear corner to the measured registry return from
  // (-181.78,8.14) to (-184.11,4.20), leaving a 2 mm horizontal joint.
  const slope = (dx*(-184.11-bx)+dz*(4.20-bz))/(-dz*(-184.11-bx)+dx*(4.20-bz));
  const back = (u:number) => Math.max(-depth,(u-half+.002)/slope);
  const p = (u:number,v:number,y:number):[number,number,number] =>
    [x+dx*(u+half)-dz*v,y,z+dz*(u+half)+dx*v];
  // White curved sheet, estimated 40 mm thick. Close the fascia,
  // soffit and ends. Cut post heads to bear against the lower curve.
  const m = B.painted;
  const section = (u:number) => [
    p(u,back(u),crown(u)),p(u,depth,crown(u)),
    p(u,depth,crown(u)-.04),p(u,back(u),crown(u)-.04),
  ];
  const stations = Array.from({length:33},(_,i)=>span*i/32-half);
  stations.push(half-.002-depth*slope);
  stations.sort((a,b)=>a-b);
  let left = section(-half);
  m.quad(left[3],left[2],left[1],left[0]);
  for (const u of stations.slice(1)) {
    const right = section(u);
    for (let j=0;j<4;j++) {
      const k=(j+1)%4;
      m.quad(left[j],left[k],right[k],right[j]);
    }
    left=right;
  }
  m.quad(left[0],left[1],left[2],left[3]);
  for (const side of [-1,1]) {
    const mid=side*(half-.05), h=.037;
    const ring=[[-h,-h],[-h,h],[h,h],[h,-h]];
    const foot=ring.map(([u,v])=>p(mid+u,v,-.03));
    const head=ring.map(([u,v])=>p(mid+u,v,crown(mid+u)-.035));
    for (let j=0;j<4;j++) {
      const k=(j+1)%4;
      m.quad(foot[j],foot[k],head[k],head[j]);
    }
    m.quad(head[0],head[1],head[2],head[3]);
  }
}

function northPoolShade(B: Builders, blue = false): MeshBuilder {
  const id = blue ? "np-awning-blue-stripes" : "np-awning-grey";
  const shade = poolFronts.awnings.find(a => a.id === id)!;
  const [a,b] = shade.wall;
  const width = Math.hypot(b[0]-a[0], b[1]-a[1]);
  const d: P2 = [(b[0]-a[0])/width, (b[1]-a[1])/width];
  const n = shade.out as P2;
  const box = edgeBox({p:a as P2, d, n});
  // Grey fitting sampled at wall midpoint + 0.5 m out in the master model.
  // siteY + raisedTerraceGroundOffset = 1.22 m, North Pool datum 0.82 m.
  // o12 is only 2.313 m from this wall. The nearest branch projects
  // 1.959 m, leaving 101 mm at the front bar with the shade retracted.
  // Keep the cassette fixed and follow the model's fabric pitch.
  const extension = blue ? shade.depth : Math.min(1.85,shade.depth);
  const high = (blue ? westPatioY : 1.22 - .82) + shade.height + shade.drop;
  const low = high - shade.drop * extension / shade.depth;
  const fabric = new MeshBuilder();
  const point = (u:number, out:number, y:number): [number,number,number] =>
    [a[0]+d[0]*u+n[0]*out, y, a[1]+d[1]*u+n[1]*out];
  const l = point(0,extension,low), r = point(width,extension,low);
  fabric.quad(l,r,point(width,0,high),point(0,0,high));
  fabric.quad(point(0,extension,low-.22),point(width,extension,low-.22),r,l);
  // The 60 × 80 mm front bar matches Inspect. Rear cassette and
  // folding arm thicknesses are provisional, seated into the wall.
  box(B.painted,0,width,-.018,.065,high-.055,high+.028);
  box(B.painted,0,width,extension-.072,extension+.008,low-.04,low+.02);
  for (const u of [.06,width-.06]) {
    box(B.ironB,u-.014,u+.014,-.01,.046,low-.04,high);
    box(B.ironB,u-.014,u+.014,.045,extension-.06,low-.035,low-.008);
  }
  return fabric;
}

// IMG_2205 x455–534. Closed shutters with the slats turned down
// towards the patio. Keep both banks within the old 35 mm frame depth.
// Short ends seat 4 mm into each stile. The tilt and pitch are estimates.
function patioLeaf(e: EdgeInfo, box: Box6, a:number, b:number,
                   base:number, top:number, depth:number, wood:MeshBuilder) {
  for(const u of [a,b-.05])
    box(wood,u,u+.05,depth,depth+.035,base,top);
  for(const y of [base,top-.06])
    box(wood,a+.05,b-.05,depth,depth+.035,y,y+.06);
  const forward = e.d[0]*e.n[1]-e.d[1]*e.n[0] > 0;
  const low=a+.046, high=b-.046;
  const p=(u:number,d:number,y:number):[number,number,number]=>[
    e.p[0]+u*e.d[0]+(depth+d)*e.n[0], y, e.p[1]+u*e.d[1]+(depth+d)*e.n[1]];
  const count=Math.round((top-base-.12)/.055);
  const pitch=(top-base-.12)/count;
  const stain=wood.seed;
  // Tag only the inclined blades on the gate patio, leaving frames
  // and the other houses' existing finishes intact.
  if(stain===12) wood.seed=14;
  for(let k=0;k<count;k++) {
    const y=base+.06+k*pitch;
    const section=[[.033,y],[.011,y+pitch],[.002,y+pitch],[.024,y]];
    for(let j=0;j<4;j++) {
      const [d0,y0]=section[j], [d1,y1]=section[(j+1)%4];
      const l=forward?low:high, r=forward?high:low;
      wood.quad(p(l,d0,y0),p(r,d0,y0),p(r,d1,y1),p(l,d1,y1));
    }
  }
  wood.seed=stain;
}

// IMG_2205 x463–555 and IMG_2204 x1140–1232. A dark vertical
// surface behind folded wood is visible either side of the pollard.
// Use the existing cassette centre and a fraction of its span. Keep
// the wall intact and the backing opaque until a second station can
// distinguish shutter, glazing and the depth of the shaded bay.
function diningScreen(B: Builders, e: EdgeInfo, box: Box6) {
  const [a,b] = poolFronts.awnings.find(f=>f.id==="np-awning-grey")!.wall;
  const u = ((a[0]+b[0])*.5-e.p[0])*e.d[0] + ((a[1]+b[1])*.5-e.p[1])*e.d[1];
  const half = Math.hypot(a[0]-b[0],a[1]-b[1])*.30;
  const base = northPatioY, top = base+2.21;
  box(B.glass,u-half,u+half,-.01,.012,base,top);
  box(B.timberDark,u-.028,u+.028,.008,.052,base,top);
  box(B.timberDark,u-half,u+half,.008,.05,base,base+.095);
  box(B.timberDark,u-half,u+half,.008,.05,top-.074,top);
  box(B.painted,u-half-.08,u+half+.08,-.008,.135,base,base+.031);
  box(B.painted,u-half-.08,u+half+.08,-.008,.118,top,top+.093);
  for (const side of [-1,1]) {
    const jamb = u+side*half;
    box(B.timberDark,jamb-.04,jamb+.04,-.008,.077,base+.03,top);
    // Two narrow stepped beads around the dark backing catch sky
    // light independently of the opaque shaded field.
    const inner=jamb-side*.05;
    box(B.timber,inner-.012,inner+.012,.01,.038,base+.095,top-.074);
    box(B.timberDark,inner-.009,inner+.009,.037,.048,base+.095,top-.074);
    const leaf = jamb+side*.23;
    box(B.timberDark,leaf-.184,leaf+.184,-.008,.023,base+.05,top-.02);
    patioLeaf(e,box,leaf-.184,leaf+.184,base+.05,top-.02,.022,B.timber);
    for (const y of [base+.26,top-.26])
      box(B.ironB,jamb-.054,jamb+.054,.036,.086,y,y+.047);
  }
}

// IMG_2205 x250–393. Three projecting courses below the open bank
// and a separate tapered cap above it. Include the undersides visible
// from the apron. Keep the low edge clear of the parasol behind its hem.
function parasolTrim(B: Builders, e: EdgeInfo, u: number, sill: number, head: number) {
  const moulding = (profile: [number,number,number][]) => {
    const rings = profile.map(([y,half,depth])=>{
      const pt = (s:number,d:number): [number,number,number] =>
        [e.p[0]+e.d[0]*(u+s)+e.n[0]*d,y,e.p[1]+e.d[1]*(u+s)+e.n[1]*d];
      return [pt(half,depth),pt(-half,depth),pt(-half,-.008),pt(half,-.008)] as const;
    });
    const paint = B.painted;
    const [a,b,c,d] = rings[0];
    paint.quad(d,c,b,a);
    for(let i=1;i<rings.length;i++) {
      const low=rings[i-1], high=rings[i];
      for(let j=0;j<3;j++) paint.quad(low[j],low[j+1],high[j+1],high[j]);
    }
    paint.quad(...rings[rings.length-1]);
  };
  moulding([
    [sill-.45,1.18,.29],[sill-.405,1.18,.29],[sill-.37,1.105,.18],
    [sill-.27,1.105,.18],[sill-.24,1.18,.295],[sill-.19,1.18,.295],
    [sill-.16,1.105,.18],[sill-.095,1.105,.18],[sill-.035,1.21,.335],
    [sill+.009,1.21,.335],
  ]);
  moulding([
    [head+.17,.59,.108],[head+.29,.59,.108],[head+.34,.71,.285],
    [head+.39,.71,.285],[head+.42,.60,.165],[head+.60,.43,.085],
  ]);
}

/** Detail one lane-facing facade edge: ground-floor grilles and doors, upper shutters and balconies, lanterns. */
function detailFacade(B: Builders, e: EdgeInfo, rng: Rng, lanterns: LanternSpot[]): void {
  const box = edgeBox(e);
  const L = e.len;
  if (L < 1.4) return;
  const mx = (e.p[0]+e.q[0])/2, mz = (e.p[1]+e.q[1])/2;
  const noPorch = poolNoPorches.some(({box:[x0,z0,x1,z1], facing}) =>
    mx >= x0 && mx <= x1 && mz >= z0 && mz <= z1 && facing[0]*e.n[0]+facing[1]*e.n[1] > .5);
  const bays = Math.max(1, Math.floor((L - 0.6) / 2.5));
  const step = L / bays;
  const twoStorey = e.H > 4.5;
  for (let b = 0; b < bays; b++) {
    const uc = step * (b + 0.5);
    // IMG_2205. The vine climbs the solid pier at x415. Keep the
    // existing outer centres and the random stream for later facades.
    const north = greyShadeHost(e);
    const upperBase = b===0 && north ? 3.62 : 3.4;
    const annexe = westAnnexe(e);
    const ironGround = e.kind==="pool" && westIronBay(e);
    const undoGround = ((north && b===0) || annexe || ironGround)
      ? checkpoint([...Object.values(B).map((m:MeshBuilder)=>m.idx),STAINS,IRON_SMOOTH]) : undefined;
    const r = rng();
    if (r < 0.42) {
      windowUnit(B, box, uc, 0.95, 0.85, 1.95);
      if (rng() < 0.6) {
        shutter(B, box, uc - 0.46, uc - 0.01, 0.86, 1.94, 0.008);
        shutter(B, box, uc + 0.01, uc + 0.46, 0.86, 1.94, 0.008);
      }
      reja(B, box, uc, 0.95, 0.85, 1.95, 0.26);
      if (rng() < 0.5) vent(B, box, uc + 0.85, 0.32);
    } else if (r < 0.62) {
      door(B, box, uc, rng() < 0.5 ? 1.0 : 1.4, rng);
    } else if (r < 0.78) {
      windowUnit(B, box, uc, 0.6, 1.25, 1.85);
      reja(B, box, uc, 0.6, 1.25, 1.85, 0.12);
    }
    // Keep every RNG draw so later windows, lamps and planting stay fixed.
    // IMG_2204 and 2206 place the blue shade on the separate registered
    // bay. The generated duplicate stood 813 mm above the landing.
    // Consume the normal draw before excluding this one frontage.
    if (e.kind === "pool" && r < 0.78 && rng() < 0.6 && !noPorch && !annexe) {
      const radius = Math.min(1, step * .42);
      awningOver(B, e, uc-radius, uc+radius, 2.45, 1.15);
    }
    if (undoGround) {
      undoGround();
      if (ironGround) westIronGround(B,e,box,uc);
      else if (annexe) annexeShutters(B,e,box);
      else diningScreen(B,e,box);
    }
    const undoUpper = north || annexe ? checkpoint([...Object.values(B).map((m:MeshBuilder)=>m.idx),STAINS,IRON_SMOOTH]) : undefined;
    if (twoStorey && e.kind === "pool" && rng() < 0.5) {
      if (noPorch) windowUnit(B, box, uc, .85, upperBase, 5.45);
      else timberBalcony(B, e, uc, 3.3, Math.min(1.9, step * 0.8));
    } else if (twoStorey) {
      const r2 = rng();
      if (r2 < 0.55) {
        windowUnit(B, box, uc, 0.9, 3.55, 4.85);
        // leaves at varied ajar angles
        const a1 = range01(rng) * 1.3 + 0.15;
        const a2 = range01(rng) * 1.3 + 0.15;
        shutterAjar(B, e, uc - 0.58, 0.46, 3.55, 4.85, Math.PI - a1, 1);
        shutterAjar(B, e, uc + 0.58, 0.46, 3.55, 4.85, a2, 1);
      } else if (r2 < 0.75) {
        if (noPorch) windowUnit(B, box, uc, .85, upperBase, 5.45);
        else balcony(B, box, uc, 3.3);
      } else if (r2 < 0.85) {
        windowUnit(B, box, uc, 0.9, 3.55, 4.85);
        shutter(B, box, uc - 0.46, uc - 0.01, 3.56, 4.84, 0.06);
        shutter(B, box, uc + 0.01, uc + 0.46, 3.56, 4.84, 0.06);
      }
    }
    undoUpper?.();
    if (twoStorey && north && b!==1) {
      // The closed bank covers about 78 px of this 355 px frontage.
      // Retain the lower sill clearance above the cassette. Shutter
      // rails and moulding profile are provisional, not new access.
      const half = b===0 ? L*39/355 : .75;
      const top = upperBase+1.24;
      windowUnit(B,box,uc,half*2,upperBase,top);
      for (const side of [-1,1]) {
        if (b===0) {
          for (const leaf of [0,1]) {
            const a=uc+side*(leaf*half/2+.006), c=uc+side*((leaf+1)*half/2-.006);
            patioLeaf(e,box,Math.min(a,c),Math.max(a,c),upperBase+.012,top-.005,.026,B.timberDark);
          }
          const jamb=uc+side*half;
          box(B.timberDark,Math.min(uc,jamb),Math.max(uc,jamb),.056,.071,upperBase+.58,upperBase+.64);
        } else {
          const a=uc+side*(half+.12), c=a+side*.32;
          box(B.timberDark,Math.min(a,c),Math.max(a,c),-.005,.012,upperBase,top);
          shutter(B,box,Math.min(a,c),Math.max(a,c),upperBase,top,.012,B.timberDark);
        }
      }
      if (b===2) parasolTrim(B,e,uc,upperBase,top);
    }
    if (twoStorey && e.kind==="pool") westStairFinish(B,e,box,uc);
    if (b % 3 === 1 && rng() < 0.7) carriageLantern(B, box, Math.min(L - 0.3, uc + step * 0.5), 2.25, lanterns, e);
  }
  // downpipes at the ends of longer fronts
  if (L > 3 && rng() < 0.75) downpipe(B, box, 0.25, e.H);
  if (L > 7 && rng() < 0.5) downpipe(B, box, L - 0.25, e.H);
}

function range01(r: Rng): number {
  return r();
}

/** Flat roof with a painted parapet and coping (the white flat-roofed houses of IMG_2204). */
function parapet(B: Builders, e: EdgeInfo): void {
  const box = edgeBox(e);
  box(B.stucco, -0.02, e.len + 0.02, -0.22, 0, e.H, e.H + 0.55);
  box(B.painted, -0.04, e.len + 0.04, -0.25, 0.04, e.H + 0.55, e.H + 0.62);
}

/** Overhanging pantile roof pitched back from the facade top: timber rafter tails under the eave, a fascia row of
 * curved tile ends, and a capped ridge. depth limits how far back the slope runs so narrow houses meet as a hip. */
function eave(B: Builders, e: EdgeInfo, depth = 1.0): void {
  const over = 0.55;
  const back = Math.max(0.7, Math.min(2.2, depth));
  const rise = (over + back) * 0.4;
  const y0 = e.H - 0.06;
  const P = (u: number, o: number): [number, number] => [e.p[0] + e.d[0] * u + e.n[0] * o, e.p[1] + e.d[1] * u + e.n[1] * o];
  const a = P(-0.05, over);
  const b = P(e.len + 0.05, over);
  const c = P(e.len + 0.05, -back);
  const d = P(-0.05, -back);
  const slope = Math.hypot(over + back, rise);
  B.roof.quadUV([a[0], y0, a[1]], [b[0], y0, b[1]], [c[0], y0 + rise, c[1]], [d[0], y0 + rise, d[1]], [0, 0], [e.len + 0.1, 0], [e.len + 0.1, slope], [0, slope]);
  // timber soffit boards so the eave is solid from below
  B.soffit.quad([b[0], y0 - 0.05, b[1]], [a[0], y0 - 0.05, a[1]], [d[0], y0 + rise - 0.05, d[1]], [c[0], y0 + rise - 0.05, c[1]]);
  // v6: and its downward face, so from the street you see the painted soffit and rafter tails, never the underside
  // of the barrel-tile slope with its mortar dots strung along the drip edge
  B.soffit.quad([a[0], y0 - 0.05, a[1]], [b[0], y0 - 0.05, b[1]], [c[0], y0 + rise - 0.05, c[1]], [d[0], y0 + rise - 0.05, d[1]]);
  const box = edgeBox(e);
  // exposed rafter tails
  for (let u = 0.18; u < e.len - 0.1; u += 0.5) box(B.timberDark, u - 0.04, u + 0.04, 0, over - 0.12, y0 - 0.13, y0 - 0.05);
  // fascia board and one continuous course of tile ends along the drip edge: a clean straight silhouette, no crenellation
  box(B.timberDark, -0.05, e.len + 0.05, over - 0.08, over - 0.02, y0 - 0.12, y0 - 0.02);
  box(B.eaveClay, -0.05, e.len + 0.05, over - 0.05, over + 0.035, y0 - 0.025, y0 + 0.06);
  {
    const [fx, fz] = [e.p[0] + e.n[0] * (over + 0.03), e.p[1] + e.n[1] * (over + 0.03)];
    // v6: the mouths sit inside the course (no protrusion past its face or above its top), so the drip edge is one
    // straight line from below instead of a crenellated sawtooth that stair-steps at grazing angles
    for (let u = 0.1; u < 0; u += 0.21) {
      const mouth = new THREE.CylinderGeometry(0.036, 0.04, 0.05, 12, 1, false);
      mouth.rotateX(Math.PI / 2);
      mouth.rotateY(Math.atan2(e.n[0], e.n[1]));
      mouth.translate(fx + e.d[0] * u - e.n[0] * 0.028, y0 + 0.018, fz + e.d[1] * u - e.n[1] * 0.028);
      TILE_MOUTHS.push(mouth);
    }
  }
  // capped ridge along the top of the slope plus a whitewashed upstand behind it
  box(B.stucco, -0.05, e.len + 0.05, -back - 0.14, -back + 0.02, e.H - 0.1, y0 + rise);
  box(B.terra, -0.06, e.len + 0.06, -back - 0.12, -back + 0.1, y0 + rise - 0.02, y0 + rise + 0.07);
  box(B.terra, -0.06, e.len + 0.06, -back - 0.08, -back + 0.06, y0 + rise + 0.07, y0 + rise + 0.12);
  // triangular whitewashed ends
  for (const u of [-0.05, e.len + 0.05]) {
    const f = P(u, over);
    const g = P(u, -back);
    B.stucco.quad([f[0], y0 - 0.05, f[1]], [g[0], y0 - 0.05, g[1]], [g[0], y0 + rise - 0.03, g[1]], [f[0], y0 - 0.03, f[1]]);
    B.stucco.quad([f[0], y0 - 0.03, f[1]], [g[0], y0 + rise - 0.03, g[1]], [g[0], y0 - 0.05, g[1]], [f[0], y0 - 0.05, f[1]]);
  }
}

/** Wall with an arched opening (semicircular by default), extruded thick along the frame axis starting at along = a. */
export function archWall(f: Frame, a: number, halfW: number, y0: number, y1: number, open: number, spring: number, thick: number, rise = open): THREE.BufferGeometry {
  const s = new THREE.Shape();
  s.moveTo(-halfW, y0);
  s.lineTo(-open, y0);
  s.lineTo(-open, spring);
  s.absellipse(0, spring, open, rise, Math.PI, 0, true);
  s.lineTo(open, y0);
  s.lineTo(halfW, y0);
  s.lineTo(halfW, y1);
  s.lineTo(-halfW, y1);
  s.lineTo(-halfW, y0);
  const g = new THREE.ExtrudeGeometry(s, { depth: thick, bevelEnabled: false, curveSegments: 28 });
  const [ox, oz] = toWorld(f, a, 0);
  const m = new THREE.Matrix4().makeBasis(new THREE.Vector3(f.az, 0, -f.ax), new THREE.Vector3(0, 1, 0), new THREE.Vector3(f.ax, 0, f.az));
  m.setPosition(ox, 0, oz);
  g.applyMatrix4(m);
  return g;
}

/** Oriented box in a frame (a along, c across). */
function fbox(mb: MeshBuilder, f: Frame, a0: number, a1: number, c0: number, c1: number, y0: number, y1: number): void {
  const [cx, cz] = toWorld(f, (a0 + a1) / 2, (c0 + c1) / 2);
  mb.obox(cx, cz, f.ax, f.az, a1 - a0, c1 - c0, y0, y1);
}

export function buildArchitecture(M: Mats): Architecture {
  const lawnDoorCentre = -3.182; // GATE cross-axis, metres
  const aggregate = new MeshBuilder();
  const group = new THREE.Group();
  group.name = "architecture";
  const evaWalls = new MeshBuilder();
  const B: Builders = {
    stucco: new MeshBuilder(), painted: new MeshBuilder(), glass: new MeshBuilder(), timber: new MeshBuilder(), timberDark: new MeshBuilder(),
    ironG: new MeshBuilder(), ironB: new MeshBuilder(), terra: new MeshBuilder(), eaveClay: new MeshBuilder(), roof: new MeshBuilder(), lantern: new MeshBuilder(),
    ceramic: new MeshBuilder(), rubber: new MeshBuilder(), soffit: new MeshBuilder(), pane: new MeshBuilder(), awning: new MeshBuilder(),
    shutterG: new MeshBuilder(), coir: new MeshBuilder(), hose: new MeshBuilder(),
  };
  const bulbs: { x: number; y: number; z: number }[] = [];
  const lanterns: LanternSpot[] = [];
  const climbers: ClimberSpot[] = [];
  const beds: BedSpot[] = [];
  const front = frameFrom(garden.origin as P2,garden.along as P2);
  const signs: Architecture["signs"] = [];
  IRON_SMOOTH = [];
  TILE_MOUTHS = [];
  STAINS = [];

  // 1. Registry masses minus the clearance buffers.
  const buffers = clipBuffers();
  for(const ring of cuts) buffers.push([close(ring)]);
  const regPolys: Polygon[] = REGISTRY.filter((b) => !b.passage || b.passage === "Calle Elena covered walkway").map((b) => [close(b.ring), ...b.holes.map(close)]);
  let masses: MultiPolygon = [];
  try {
    masses = polygonClipping.difference(polygonClipping.union(regPolys[0], ...regPolys.slice(1)), ...buffers);
  } catch (err) {
    console.warn("pilot: clipping failed", err);
    masses = regPolys.map((p) => p);
  }
  // keep heights from the registry part each mass mostly overlaps
  const heightAt = (x: number, z: number): number => {
    for (const b of REGISTRY) {
      if (pointInPoly(x, z, b.ring)) {
        const h = hashString(b.id) / 4294967296;
        return b.floors >= 2 ? 5.75 + h * 0.5 : b.floors === 1 ? 3.15 + h * 0.3 : 2.6;
      }
    }
    return 5.9;
  };

  for (const poly of masses) {
    const outer = poly[0] as P2[];
    if (Math.abs(signedArea(outer)) < 1.5) continue;
    let cx = 0;
    let cz = 0;
    for (const p of outer) {
      cx += p[0];
      cz += p[1];
    }
    cx /= outer.length;
    cz /= outer.length;
    // sample a point that is actually inside for the height lookup
    let H = heightAt(cx, cz);
    if (!pointInPoly(cx, cz, outer)) {
      const p0 = outer[0];
      const p1 = outer[1];
      H = heightAt((p0[0] + p1[0]) / 2 + 0.01, (p0[1] + p1[1]) / 2 + 0.01);
    }
    B.stucco.seed = (hashString(String(cx.toFixed(1))) % 997) / 997;
    // roof type per mass: barrel-tile pitched eaves all round, or a flat roof behind a parapet
    const pitched = mulberry32(hashString(cx.toFixed(1) + "/" + cz.toFixed(1)))() < 0.62;
    const rings = poly.map((r, i) => {
      const ring = (r as P2[]).slice(0, -1);
      const area = signedArea(ring);
      const want = i === 0 ? area > 0 : area < 0;
      return want ? ring : ring.slice().reverse();
    });
    const outerRing=rings[0];
    const start=outerRing.findIndex(p=>sameCorner(p,galleryWall[0]));
    const gallery=start>=0 && [...annexeFront,galleryWall[3]].every((p,i)=>
      sameCorner(p,outerRing[(start+i)%outerRing.length]));
    if(gallery) westGallery(B,H);
    // Require the complete stepped annexe to survive the clearance cuts.
    // Its back wall comes from the original upper registry part.
    const stationStart=outerRing.findIndex(p=>sameCorner(p,stationAnnexe[0]));
    const station=stationStart>=0 && stationAnnexe.every((p,i)=>
      sameCorner(p,outerRing[(stationStart+i)%outerRing.length]));
    if(station) stationGallery(B,H);
    for (const ring of rings) {
      for (let i = 0; i < ring.length; i++) {
        const belowGallery=gallery && ring===outerRing && (i-start+ring.length)%ring.length<annexeFront.length;
        const p = ring[i];
        const q = ring[(i + 1) % ring.length];
        const belowStation=station && ring===outerRing && (i-stationStart+ring.length)%ring.length<3;
        const stationBay=belowStation && sameCorner(p,stationAnnexe[1]) ? 1
          : [24,25].find(k=>sameCorner(p,stationRow[k]) && sameCorner(q,stationRow[k+1]));
        const wallTop=belowStation ? stationFloor : belowGallery ? gallerySoffit : H;
        const dx = q[0] - p[0];
        const dz = q[1] - p[1];
        const len = Math.hypot(dx, dz);
        if (len < 0.05) continue;
        const d: P2 = [dx / len, dz / len];
        const n: P2 = [d[1], -d[0]];
        // wall faces outward along n
        const [chain, cross] = toLocal(evaAxis,(p[0]+q[0])/2,(p[1]+q[1])/2);
        // The south terrace walls are clean whitewash, without the
        // generator's two horizontal bands of imaginary sill runoff.
        const finish = belowStation || stationBay ? B.painted
          : chain > -2 && chain < 32 && Math.abs(cross)<12 ? evaWalls : B.stucco;
        const upper = gardenUpper(p,q);
        if (upper) gardenCasements(B,{p,d,n,len,H},upper === "loggia");
        else finish.quad([q[0], -0.02, q[1]], [p[0], -0.02, p[1]], [p[0], wallTop, p[1]], [q[0], wallTop, q[1]], 0, -0.02);
        // classify by what lies just outside
        const mx = (p[0] + q[0]) / 2 + n[0] * 0.5;
        const mz = (p[1] + q[1]) / 2 + n[1] * 0.5;
        if(replaced(mx,mz)) continue;
        let kind: EdgeInfo["kind"] = "back";
        let lane: Lane | undefined;
        for (const l of LANES) {
          const pr = laneProject(l, mx, mz);
          if (pr.d < l.front + 0.6) {
            kind = "lane";
            lane = l;
          }
        }
        if (mx > DECK.x0 && mx < DECK.x1 && mz > DECK.z0 && mz < DECK.z1) kind = "pool";
        {
          // fronts that look onto the pool garden across open ground count as pool fronts too
          const centre = mz > 68 ? MIDDLE_C : POOL_C;
          const tx = centre[0] - mx;
          const tz = centre[1] - mz;
          const dist = Math.hypot(tx, tz);
          if (kind === "back" && dist < 30 && (tx * n[0] + tz * n[1]) / dist > 0.55 && len > 2.5) kind = "pool";
        }
        const passageWall = inRect(RECTS[0], mx, mz, 0.6) || inRect(RECTS[1], mx, mz, 0.8) || inRect(RECTS[3], mx, mz, 0.8);
        if (passageWall) kind = "back";
        // Keep procedural candidates in their original order for B0's seeded
        // foliage stream. Discard only the geometry covered by the W1 front.
        const w1Replaced = replaceFront(mx,mz);
        const undo = w1Replaced || stationBay ? checkpoint([...Object.values(B).map((m: MeshBuilder)=>m.idx),
          IRON_SMOOTH,TILE_MOUTHS,lanterns,STAINS]) : undefined;
        const e: EdgeInfo = { p, q, d, n, len, H, kind, lane };
        // how deep the house runs behind this wall (for the roof pitch)
        let depth = 0.2;
        {
          const cx0 = (p[0] + q[0]) / 2;
          const cz0 = (p[1] + q[1]) / 2;
          while (depth < 8 && pointInPoly(cx0 - n[0] * depth, cz0 - n[1] * depth, outer)) depth += 0.2;
        }
        if (kind === "back" && !passageWall && ring === rings[0] && len > 2.4) {
          // a side wall that faces open ground near the pilot gets windows too (no blank boxes)
          const ox = (p[0] + q[0]) / 2 + n[0] * 1.6;
          const oz = (p[1] + q[1]) / 2 + n[1] * 1.6;
          const near = ox > BOUNDS.x0 - 12 && ox < BOUNDS.x1 + 12 && oz > BOUNDS.z0 - 12 && oz < BOUNDS.z1 + 12;
          let open = near && !insideMasses(masses, ox, oz);
          for (const r of RECTS) if (inRect(r, ox, oz, 0.6)) open = false;
          if (open) detailBack(B, e, mulberry32(hashString("b" + p[0].toFixed(2) + "," + p[1].toFixed(2))));
        }
        if (blueBay(e)) {
          blueFront(B,e);
          climbers.push({p,q,n,top:Math.min(H,3.2)});
        } else if (kind === "lane" || kind === "pool") {
          const rng = mulberry32(hashString(p[0].toFixed(2) + "," + p[1].toFixed(2)));
          detailFacade(B, e, rng, lanterns);
          if (rng() < 0.35 && len > 2) climbers.push({ p, q, n, top: Math.min(H, 3.2), shadeHost: greyShadeHost(e) });
        }
        if (belowStation || stationBay) {
          // Keep the normal RNG sequence and the climber slots. Only
          // discard the placeholder openings, lamps, sills and eaves.
          undo?.();
          if(stationBay) stationFacade(B,e,stationBay);
          if(!belowStation) parapet(B,e);
          continue;
        }
        if (belowGallery || ring !== rings[0]) {
          /* courtyard holes keep plain walls */
        } else if (greyShadeHost(e) || westParapet(e) || westIronBay(e)
          // IMG_3169. Carry the flat parapet back to the first bend
          // beside the gate. A projecting gable crossed the pediment.
          || (sameCorner(p,stationRow[26]) && sameCorner(q,stationRow[27]))) parapet(B,e);
        else if (pitched || kind === "lane" || kind === "pool") {
          if (len > 0.8) eave(B, e, depth / 2 - 0.05);
        } else if (upper === "loggia") gardenLoggia(B, e);
        else if (len > 0.3) parapet(B, e);
        undo?.();
      }
    }
    // chimney on larger pitched houses
    if (pitched && Math.abs(signedArea(outer)) > 28 && pointInPoly(cx, cz, outer)) {
      const cr = mulberry32(hashString("ch" + cx.toFixed(1)));
      const jx = cx + (cr() - 0.5) * 1.5;
      const jz = cz + (cr() - 0.5) * 1.5;
      if (pointInPoly(jx, jz, outer)) chimney(B, jx, jz, H - 0.1, 1.7 + cr() * 0.5);
    }
    // roof cap
    try {
      const cap=gallery ? galleryWall.slice(0,3)
        .concat([...outerRing.slice(start), ...outerRing.slice(0,start)].slice(annexeFront.length))
        : station ? stationUpper.concat([...outerRing.slice(stationStart), ...outerRing.slice(0,stationStart)].slice(stationAnnexe.length))
        : outerRing;
      B.painted.horizontal(cap, H, true, undefined, rings.slice(1));
    } catch {
      /* degenerate */
    }
  }

  // 2. Covered walkway (Calle Elena): side walls, ceiling, roof, portal and west arch, steps and ramp, platform.
  const W = WALK;
  const top = 6.15;
  const wl = WALK_LEN;
  // The box helper omits undersides. Give the low plaster ceiling a
  // downward face, including the reveals above the double doors.
  B.painted.horizontal(rectRing(W, 0, wl, -WALK_HW - 0.26, WALK_HW + 0.26), WALK_CEIL, false);
  fbox(B.stucco, W, 0, wl, -WALK_HW - 0.3, WALK_HW + 0.3, WALK_CEIL, top);
  const { risers, rampLength, rampAcross } = walkway.level;
  // world.ts owns the tiled upper faces. A second plain clay surface
  // 1 mm below could win the depth test at shallow angles on the return.
  // Keep vertical sides right up to the tile edges, with no duplicate lid.
  const plinth = (a0:number,a1:number,c0:number,c1:number) => {
    const corners = rectRing(W,a0,a1,c0,c1);
    for (let i=0;i<4;i++) {
      const [x,z] = corners[i], [u,v] = corners[(i+1)%4];
      B.terra.quad([x,0,z],[x,WALK_FLOOR,z],[u,WALK_FLOOR,v],[u,0,v]);
    }
    B.terra.horizontal(corners,0,false);
  };
  plinth(risers[2] + 0.04, wl, -WALK_HW, rampAcross[0]);
  plinth(walkway.level.rampLength, wl, rampAcross[0], WALK_HW);
  plinth(WALK_COURT.a0, WALK_COURT.a1, -WALK_COURT.hw, WALK_COURT.hw);
  // steps: terracotta treads, white nosings and risers
  const rise = WALK_FLOOR / risers.length;
  for (let k = 0; k < 2; k++) {
    const a0 = risers[k];
    fbox(B.painted, W, a0, risers[k + 1], -WALK_HW, rampAcross[0], 0, (k + 1) * rise - 0.03);
    fbox(B.terra, W, a0 + 0.04, risers[k + 1], -WALK_HW, rampAcross[0], (k + 1) * rise - 0.03, (k + 1) * rise);
    fbox(B.painted, W, a0, a0 + 0.04, -WALK_HW, rampAcross[0], (k + 1) * rise - 0.03, (k + 1) * rise + 0.004);
  }
  fbox(B.painted, W, risers[2], risers[2] + 0.04, -WALK_HW, rampAcross[0], 0, WALK_FLOOR + 0.004);
  // red studded ramp on the north share
  {
    const c0 = rampAcross[0];
    const c1 = WALK_HW;
    const p00 = toWorld(W, 0, c0);
    const p01 = toWorld(W, 0, c1);
    const p10 = toWorld(W, rampLength, c0);
    const p11 = toWorld(W, rampLength, c1);
    // Close the 5 mm leading edge of the mat against the lane.
    B.rubber.quad([p00[0], 0, p00[1]], [p01[0], 0, p01[1]],
      [p01[0], 0.005, p01[1]], [p00[0], 0.005, p00[1]]);
    B.rubber.quad([p00[0], 0.005, p00[1]], [p01[0], 0.005, p01[1]], [p11[0], WALK_FLOOR, p11[1]], [p10[0], WALK_FLOOR, p10[1]]);
    B.painted.quad([p00[0], 0, p00[1]], [p10[0], 0, p10[1]], [p10[0], WALK_FLOOR, p10[1]], [p00[0], 0.005, p00[1]]);
  }
  // east portal arch and the facade over it, west arch to the court
  const archGeoms: THREE.BufferGeometry[] = [];
  const eastHalf = WALK_HW - .05;
  archGeoms.push(archWall(W, -.3, WALK_HW + .3, 0, top, eastHalf, 1.72, .3, eastHalf * ELENA_EAST_RISE_SCALE));
  archGeoms.push(archWall(W, wl - 0.3, WALK_HW + 0.3, WALK_FLOOR - 0.01, top, 1.15, WALK_FLOOR + 1.42, 0.32));
  const paintedArches = new Set(archGeoms);
  // IMG_2520 and 2202. One closed plaster band around each west
  // jamb, including the underside visible from the pots. Wind the
  // outline counterclockwise in WALK and bury the ends 4 mm.
  const band = (outline:P2[],y:number) => {
    const ring = outline.map(([a,c])=>toWorld(W,a,c));
    B.painted.horizontal(ring,y,false);
    B.painted.horizontal(ring,y+.08);
    for(let i=0;i<ring.length;i++){
      const [x,z]=ring[i], [u,v]=ring[(i+1)%ring.length];
      B.painted.quad([u,y,v],[x,y,z],[x,y+.08,z],[u,y+.08,v]);
    }
  };
  for (const side of [-1,1]) {
    const outer = WALK_HW+.004, rear = WALK_COURT.hw+.004;
    const profile:P2[] = [
      [wl-.36,1.11],[wl+.08,1.11],[wl+.08,rear],[wl+.016,rear],
      [wl+.016,1.154],[wl-.296,1.154],[wl-.296,outer],[wl-.36,outer],
    ];
    if (side<0) profile.reverse();
    band(profile.map(([a,c])=>[a,c*side]),WALK_FLOOR+1.37);
  }
  // The north spring band wraps the arch in addElenaRepairs. On the
  // south, taper the hidden end slightly to clear both pier faces.
  band([[-.36,-WALK_HW-.3],[-.28,-WALK_HW-.296],
    [-.28,-WALK_HW+.046],[-.36,-WALK_HW+.05]],1.67);
  // court walls and the gates 36 / 34
  const ct = WALK_COURT;
  fbox(B.stucco, W, ct.a0, ct.a1 + 0.3, -ct.hw - 0.3, -ct.hw, 0, 3.4);
  // IMG_2202 and 2521 show two blind vaulted recesses before the reja.
  // Provisional centres and depths. Keep the wall back continuous across
  // both niches, including below the tiled floor and behind the grille.
  const courtWall: Box6 = (m, a, b, d0, d1, y0, y1) => {
    // Keep the projecting ledges clear of the gate crown. The standard
    // obox leaves the underside open. Here it is visible looking up.
    const end = d1 > 0 ? Math.min(b,ct.a1-.205) : b;
    fbox(m, W, a, end, ct.hw - d1, ct.hw - d0, y0, y1);
    if (y0 > 0) m.horizontal(rectRing(W,a,end,ct.hw-d1,ct.hw-d0),y0,false);
  };
  const reveal = .165;
  courtWall(B.stucco, ct.a0, ct.a1 + .30, -.30, -reveal, 0, 3.4);
  let jambStart = ct.a0;
  for (const [mid,half,spring,rise] of [[10.55,.38,2.48,.18], [11.78,.30,2.33,.13]]) {
    const lo = mid - half, hi = mid + half;
    courtWall(B.stucco, jambStart, lo, -reveal, 0, 0, 3.4);
    courtWall(B.terra, lo, hi, -reveal, 0, 0, WALK_FLOOR + .04);
    const profile = new THREE.Shape();
    profile.moveTo(-half,spring);
    profile.quadraticCurveTo(0,spring + 2*rise,half,spring);
    profile.lineTo(half,3.4);
    profile.lineTo(-half,3.4);
    profile.closePath();
    const vault = new THREE.ExtrudeGeometry(profile,{depth:reveal,bevelEnabled:false,curveSegments:16});
    const [x,z] = toWorld(W, mid, ct.hw);
    vault.applyMatrix4(new THREE.Matrix4().makeBasis(new THREE.Vector3(W.ax,0,W.az),
      new THREE.Vector3(0,1,0), new THREE.Vector3(W.cx,0,W.cz)).setPosition(x,0,z));
    archGeoms.push(vault);
    // Narrow ceramic strips on the backs, with individual tile joints.
    for (let k=0; k<8; k++) {
      const y = 1.38 + .084*k;
      courtWall(B.ceramic, mid-.04, mid+.04, -reveal, -reveal+.012, y, y+.081);
    }
    jambStart = hi;
  }
  courtWall(B.painted, 11.40,12.16,0,.07,2.52,2.63);
  courtWall(B.painted, 11.36,12.17,0,.10,2.63,2.68);
  courtWall(B.stucco, jambStart,12.33,-reveal,0,0,3.4);
  courtWall(B.stucco, 12.71,ct.a1+.30,-reveal,0,0,3.4);
  courtWall(B.stucco, 12.33,12.71,-reveal,0,0,.82);
  courtWall(B.stucco, 12.33,12.71,-reveal,0,2.46,3.4);
  courtWall(B.timberDark,12.33,12.71,-reveal,-.12,.82,2.46);
  reja(B,courtWall,12.52,.38,.85,2.43,.095,true);
  // IMG_2202 and IMG_2361: paired iron gates across the private entry.
  const step = gate.opening / 2 + gate.pierWidth / 2;
  // The centre pier is about 7–8% of the framed opening in both photos.
  // Keep the registered outside width, measured stops and jambs unchanged.
  const centreHalf = .075;
  const outerEdge = step - gate.pierWidth / 2;
  const leafCentre = (outerEdge + centreHalf) / 2;
  // Provisional height from IMG_2202 and 2521. The previous estimate
  // hid both distant upper windows. Preserve gate footprint and stops.
  const head = WALK_FLOOR + 2.00;
  const leafTop = head - WALK_FLOOR - .06;
  const ringY = leafTop / 2;
  const gd0 = ct.a1;
  for (const c of [-step, 0, step]) {
    const hw = c === 0 ? centreHalf : gate.pierWidth / 2;
    fbox(B.painted, W, gd0 - 0.13, gd0 + 0.13, c - hw, c + hw, WALK_FLOOR, head);
    fbox(B.painted, W, gd0 - 0.17, gd0 + 0.17, c - hw - 0.04, c + hw + 0.04, head - .055, head);
  }
  // IMG_2202 and 2361 show shallow twin rises over the leaves.
  // Both gates have a fine projecting lip following a rounded double
  // wave. Separate the crown and its narrower web so the edge casts shade.
  const pairedCoping = (a: number, c: number, hw: number, peak: number, base: number, rise: number) => {
    const profile = (u: number) => {
      const t = Math.abs(u);
      const phase = t < peak ? t/peak : 1 + (t-peak)/(hw-peak);
      return base + rise*(.74-.26*Math.cos(phase*Math.PI));
    };
    for (const lip of [false,true]) {
      const band = new THREE.Shape();
      const depth = lip ? .36 : .28;
      band.moveTo(-hw,lip ? profile(-hw)-.044 : base);
      for (let i = 1; i <= 24; i++) {
        const u = hw*(i/12-1);
        band.lineTo(u,lip ? profile(u)-.044 : base);
      }
      for (let i = 24; i >= 0; i--) {
        const u = hw*(i/12-1);
        band.lineTo(u,profile(u)-(lip ? 0 : .044));
      }
      band.closePath();
      const cap = new THREE.ExtrudeGeometry(band,{depth,bevelEnabled:false});
      const [gx,gz] = toWorld(W,a-depth/2,c);
      cap.applyMatrix4(new THREE.Matrix4().makeBasis(new THREE.Vector3(-W.cx,0,-W.cz),
        new THREE.Vector3(0,1,0),new THREE.Vector3(W.ax,0,W.az)).setPosition(gx,0,gz));
      archGeoms.push(cap);
    }
  };
  pairedCoping(gd0,0,ct.hw,leafCentre,head,.16);
  for (const side of [-1, 1]) {
    const c = side * leafCentre;
    const half = (outerEdge - centreHalf) / 2;
    // IMG_2202. Small dark inserts on the white gate heads. Keep them
    // blank and inset the back into the web below the projecting lip.
    // Provisional 85 × 80 mm silhouette. The photo shows near-square tiles.
    const left = c - .0425, right = c + .0425, bottom = head + .014;
    fbox(B.ironB,W,gd0-.151,gd0-.138,left,right,bottom,bottom+.08);
    B.ironB.horizontal(rectRing(W,gd0-.151,gd0-.138,left,right),bottom,false);
    // IMG_2202: slender pickets behind square perimeter stiles. Keep the
    // private stop intact and let daylight show through the open ironwork.
    const bar = (offset: number, r: number, low: number, high: number) =>
      fbox(B.ironB, W, gd0 - r, gd0 + r, c + offset - r, c + offset + r, WALK_FLOOR + low, WALK_FLOOR + high);
    // IMG_2202 shows two rings interrupting the outer bars and mirrored
    // scrolls rising from the central bar. All ironwork stays on the leaf.
    for (const sign of [-1, 1]) {
      bar(sign*(half-.02), .019, .05, leafTop);
      const offset = sign*(half-.02)*.63;
      bar(offset,.011,.05,ringY-.042);
      bar(offset,.011,ringY+.042,leafTop);
      const [x,z] = toWorld(W, gd0, c + offset);
      const ring = new THREE.TorusGeometry(.045,.010,6,16);
      ring.rotateY(Math.atan2(-W.cz,W.cx)).translate(x,WALK_FLOOR+ringY,z);
      IRON_SMOOTH.push(ring);
      bar(sign*(half-.02)*.31,.009,.05,leafTop);
      for (const up of [-1, 1]) {
        const points = [[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],
          [.07,.106],[.089,.12]].map(([u,v]) => {
            const [px,pz] = toWorld(W,gd0,c+sign*u);
            return new THREE.Vector3(px,WALK_FLOOR+ringY+up*v,pz);
          });
        IRON_SMOOTH.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),14,.007,5,false));
      }
    }
    bar(0,.010,.05,leafTop);
    // A slim lock case and turned hinge pins belong to the leaf, clear of the public route.
    const pivot = c + side * (half - .02), latch = c - side * (half - .055);
    fbox(B.ironB, W, gd0-.041, gd0+.029, latch-.05, latch+.05, WALK_FLOOR+ringY-.15, WALK_FLOOR+ringY+.025);
    for (const y of [.17, leafTop-.405]) {
      fbox(B.ironB, W, gd0-.031, gd0+.031, pivot-.049, pivot+.049, WALK_FLOOR+y, WALK_FLOOR+y+.045);
      const [px,pz] = toWorld(W,gd0-.028,pivot);
      IRON_SMOOTH.push(latheAt([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],px,WALK_FLOOR+y-.02,pz,10));
    }
    for (const y of [0.05, leafTop-.045]) fbox(B.ironB, W, gd0 - 0.034, gd0 + 0.034, c - half, c + half, WALK_FLOOR + y, WALK_FLOOR + y + 0.045);
  }
  // Planted backdrop beyond the gates
  const gd = WALK_GARDEN;
  const gwH = WALK_FLOOR + 2.25;
  for (const s of [-1, 1]) {
    // Keep both box widths positive. Reversing the south wall corners
    // flips its normals and makes the inside face disappear.
    const bank = (m: MeshBuilder, a: number, b: number, u: number, v: number, y: number, h: number) =>
      fbox(m, W, a, b, s > 0 ? u : -v, s > 0 ? v : -u, y, h);
    bank(B.stucco, gd.a0, gd.a1 + .30, gd.hw, gd.hw + .30, 0, gwH);
    bank(B.painted, gd.a0, gd.a1 + .30, gd.hw - .04, gd.hw + .34, gwH, gwH + .07);
    bank(B.painted, gd.a0 + .30, gd.a1 - .30, gd.path, gd.path + .10, WALK_FLOOR, WALK_FLOOR + .16);
    const p = toWorld(W, s > 0 ? gd.a0 + 0.4 : gd.a1 - 0.4, s * gd.hw);
    const q = toWorld(W, s > 0 ? gd.a1 - 0.4 : gd.a0 + 0.4, s * gd.hw);
    climbers.push({ p, q, n: [-W.cx * s, -W.cz * s], top: gwH + 0.05 });
    for (let a = gd.a0 + 0.6; a < gd.a1 - 0.4; a += 0.6) {
      const [bx, bz] = toWorld(W, a, s * (gd.path + gd.hw) / 2 + s * 0.05);
      beds.push({ x: bx, z: bz, nx: W.cx * s, nz: W.cz * s, width: gd.hw - gd.path - 0.12, lane: "garden", s: a });
    }
  }
  // IMG_2361 looks down on two-storey party walls flanking the court.
  // Close the steps between the narrow arch and the wider garden behind
  // the private gates. Widths use the existing cutouts. Heights, window
  // stations and parapet thicknesses are provisional.
  for (const side of [-1, 1]) {
    const wall = (m: MeshBuilder, a: number, b: number, u: number, v: number, y: number, h: number) =>
      fbox(m, W, a, b, side > 0 ? u : -v, side > 0 ? v : -u, y, h);
    wall(B.stucco, ct.a0, ct.a1 + .30, ct.hw, ct.hw + .30, 3.4, 6.14);
    wall(B.painted, ct.a0, ct.a1 + .32, ct.hw - .025, ct.hw + .32, 6.14, 6.22);
    wall(B.stucco, ct.a1 + .10, ct.a1 + .30, ct.hw + .30, gd.hw, 0, 6.14);
    wall(B.painted, ct.a1 + .08, ct.a1 + .32, ct.hw + .32, gd.hw, 6.14, 6.22);
    wall(B.stucco, gd.a0, gd.a1 + .30, gd.hw, gd.hw + .30, gwH + .07, 6.14);
    wall(B.painted, gd.a0, gd.a1 + .30, gd.hw - .025, gd.hw + .32, 6.14, 6.22);
    // Narrow iron guards in front of the dark shutter panels. The ledge
    // and its underside are both visible when crossing the threshold.
    const a = ct.a1 - (side > 0 ? .98 : 1.38);
    const y = side > 0 ? 3.63 : 3.82;
    wall(B.timberDark, a - .44, a + .44, ct.hw - .055, ct.hw, y, 5.25);
    for (let k = 0; k < 2; k++) {
      const left = a - .395 + .405*k;
      wall(B.shutterG, left, left + .385, ct.hw - .071, ct.hw - .055, y + .04, 5.21);
    }
    wall(B.terra, a - .50, a + .50, ct.hw - .20, ct.hw, y - .065, y);
    B.painted.horizontal(rectRing(W,a - .50,a + .50,side*ct.hw,side*(ct.hw - .20)),y - .065,false);
    for (let k = -4; k <= 4; k++) {
      wall(B.ironB, a + k*.11 - .009, a + k*.11 + .009, ct.hw - .168, ct.hw - .15, y, y + .88);
    }
    wall(B.ironB, a - .46, a + .46, ct.hw - .18, ct.hw - .14, y + .88, y + .915);
    for (const end of [a - .46, a + .44]) {
      wall(B.ironB, end, end + .02, ct.hw - .14, ct.hw, y + .88, y + .915);
    }
  }

  // IMG_2361: a second double entry behind the first garden wall.
  // Position estimated from the next registry pinch (station 27.43);
  // the offset centres the gate between the two existing party walls.
  // This stays wholly behind the original private stop.
  {
    const station = 27.85, offset = -.52;
    const rear = (m: MeshBuilder, u: number, v: number, r: number, y: number, h: number) =>
      fbox(m,W,station-r,station+r,offset+u,offset+v,y,h);
    for (const side of [-1,1]) {
      const c = side * .575;
      rear(B.painted, Math.min(.99*side,1.54*side), Math.max(.99*side,1.54*side),.14,0,2.56);
      for (let i=-3; i<=3; i++) {
        const at = c + i*.135;
        rear(B.ironB,at-.013,at+.013,.017,.04,2.30);
      }
      for(const y of [.04,2.26]) rear(B.ironB,c-.415,c+.415,.021,y,y+.04);
      // Brick-red private leaf glimpsed through the left grille.
      if (side < 0) {
        for (let i=0;i<6;i++) {
          const u = c-.405+i*.135;
          fbox(B.timber,W,station+.028,station+.075,offset+u,offset+u+.133,0,2.30);
        }
      }
    }
    rear(B.painted,-.16,.16,.14,0,2.30);
    rear(B.painted,-.99,.99,.14,2.30,2.56);
    pairedCoping(station,offset,1.27,.575,2.56,.16);
    fbox(B.painted,W,station-1.56,station-1.43,offset+.14,offset+1.01,0,1.34);
    fbox(B.stucco,W,station-1.56,station-.14,offset+1.01,offset+1.14,0,1.34);
  }

  // The passage filter omits the whole of tun-002, including its upper
  // storey. IMG_2202, 2521 and roof view 2361 suggest the tiled opening
  // beyond the intervening private gardens belongs to this second arch.
  // Use its actual registry front edge, not the first gate as the datum.
  // The correspondence, depth of the return, spring and sill are estimates.
  // This builds only the courtyard end and leaves access rules unchanged.
  const west = REGISTRY.find(r => r.id === "6265201UF1366N_part2");
  if (west) {
    const [left,right] = [...west.ring].sort((p,q) => toLocal(W,...p)[0]-toLocal(W,...q)[0])
      .slice(0,2).sort((p,q) => toLocal(W,...p)[1]-toLocal(W,...q)[1]);
    const dx = right[0]-left[0], dz = right[1]-left[1];
    const width = Math.hypot(dx,dz), half = width/2;
    const F = frameFrom([(left[0]+right[0])/2,(left[1]+right[1])/2],[dz,-dx]);
    const box = (m: MeshBuilder, a: number, b: number, u: number, v: number, y: number, h: number) =>
      fbox(m,F,a,b,u,v,y,h);
    // Provisional shutter height leaves a narrow band under the eaves.
    const spring = 2.17, opening = 1.08, sillY = 4.22, lintelY = 5.70, roofY = 6.06;
    const depth = 2.2;
    archGeoms.push(archWall(F,0,half,0,sillY,opening,spring,.32));
    box(B.stucco,.32,depth,-half,half,spring+opening,roofY);
    B.soffit.horizontal(rectRing(F,.32,depth,-opening,opening),spring+opening,false);
    box(B.painted,0,.32,-half,half,lintelY,roofY);
    box(B.painted,-.035,.32,-.083,.083,sillY,lintelY);
    box(B.painted,-.055,0,-half,half,lintelY,lintelY+.07);
    box(B.painted,-.052,0,-half,half,sillY-.10,sillY);
    // Unlit black wall lantern centred over the far opening (IMG_2361).
    box(B.ironB,-.065,0,-.054,.054,3.55,3.92);
    box(B.ironB,-.265,-.065,-.02,.02,3.83,3.87);
    box(B.pane,-.342,-.158,-.092,.092,3.51,3.83);
    box(B.ironB,-.38,-.12,-.13,.13,3.83,3.89);
    box(B.ironB,-.35,-.15,-.10,.10,3.46,3.51);
    for (const corner of [-.092,.092]) {
      box(B.ironB,-.353,-.329,corner-.012,corner+.012,3.51,3.83);
    }
    for (const s of [-1,1]) {
      const jamb = (m: MeshBuilder,a: number,b: number,u: number,v: number,y: number,h: number) =>
        box(m,a,b,s>0?u:-v,s>0?v:-u,y,h);
      jamb(B.stucco,.32,depth,opening,half,0,spring+opening);
      jamb(B.painted,0,.32,half-.16,half,sillY,lintelY);
      jamb(B.timberDark,.12,.32,.083,half-.16,sillY,lintelY);
      for (let pane = 0; pane < 3; pane++) {
        const span = (half-.30)/3;
        const c = .12 + pane*span;
        // The outer leaves are folded dark louvres framing the glazing.
        if (pane === 2) {
          jamb(B.timberDark,.065,.12,c,c+span-.035,sillY+.06,lintelY-.065);
          for (let k = 0; k < 18; k++) {
            const y = sillY+.092+.074*k;
            jamb(B.timber,.043,.065,c+.023,c+span-.058,y,y+.042);
          }
        } else {
          jamb(B.glass,.10,.12,c,c+span-.035,sillY+.06,lintelY-.065);
        }
        if (pane < 2) jamb(B.timberDark,.085,.10,c,c+span-.035,sillY+.67,sillY+.703);
      }
    }
    for (const side of [-1,1]) {
      const u = side < 0 ? -half+.16 : .083;
      const v = side < 0 ? -.083 : half-.16;
      box(B.painted,-.075,.12,u,v,sillY,sillY+.045);
      B.painted.horizontal(rectRing(F,-.075,0,u,v),sillY,false);
    }
    // Half-round terracotta ends at the projecting drip line.
    for (let i=0; i<16; i++) {
      const [x,z] = toWorld(F,-.589,(i-7.5)*width/16);
      const rim = new THREE.TorusGeometry(.074,.012,5,9,Math.PI);
      rim.rotateY(Math.atan2(-F.cz,F.cx)).translate(x,roofY-.081,z);
      TILE_MOUTHS.push(rim);
    }
    eave(B,{p:right,q:left,d:[-F.cx,-F.cz],n:[-F.ax,-F.az],len:width,H:roofY,kind:"back"},1.7);
  }
  // The visible planted white wall is lower than the second gate.
  fbox(B.painted,W,gd.a1-.032,gd.a1+.232,-gd.hw,gd.hw,gwH,gwH+.055);
  // platform under the garden floor
  plinth(gd.a0, gd.a1 + 0.3, -gd.hw, gd.hw);
  fbox(B.painted, W, gd.a1, gd.a1 + 0.2, -gd.hw, gd.hw, WALK_FLOOR, gwH);
  climbers.push({ p: toWorld(W, ct.a0 + 0.2, ct.hw), q: toWorld(W, ct.a1 - 0.2, ct.hw), n: [-W.cx, -W.cz], top: 3.4 });
  climbers.push({ p: toWorld(W, ct.a1 - 0.2, -ct.hw), q: toWorld(W, ct.a0 + 0.2, -ct.hw), n: [W.cx, W.cz], top: 3.4 });
  // The two paired panels in IMG_2691 sit between separate apartment
  // entrances. IMG_2537 shows the shallow arch and the facing thresholds.
  const knobs: THREE.BufferGeometry[] = [];
  const grilleRods: THREE.BufferGeometry[] = [];
  const sill = new MeshBuilder();
  const border = new MeshBuilder();
  const knob = (a: number, c: number, y: number, r: number) => {
    const [x, z] = toWorld(W, a, c);
    // Stepped escutcheon and a short stem set the ball clear of the stile.
    const axis = new THREE.Vector3(-Math.sign(c)*W.cx,0,-Math.sign(c)*W.cz);
    const rotation = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),axis);
    const rose = latheAt([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);
    knobs.push(rose.applyQuaternion(rotation).translate(x,WALK_FLOOR+y,z));
    knobs.push(new THREE.SphereGeometry(r,14,10).translate(x+.045*axis.x,WALK_FLOOR+y,z+.045*axis.z));
  };
  for (const { side, along, width, height, bays } of ELENA_SIDES) {
    // Positive depth points into the passage, negative into the wall.
    const box: Box6 = (mb, a0, a1, d0, d1, y0, y1) =>
      fbox(mb, W, a0, a1, side * WALK_HW - Math.max(side * d0, side * d1), side * WALK_HW - Math.min(side * d0, side * d1), WALK_FLOOR + y0, WALK_FLOOR + y1);
    const left = along - width / 2, right = along + width / 2;
    const win = 6.55, half = BAY_WIDTH / 2;
    const start = bays[0] - half, endBay = bays[1] + half;
    for (const [lo, hi] of [[0, start], [bays[0] + half, left - 0.1], [right + 0.1, bays[1] - half],
        [endBay, win - 0.44], [win + 0.44, wl]]) {
      if (side < 0 && lo === 0) {
        // IMG_2459, 2203 and 2538. The first tread runs up to the solid
        // pier. Above the second a white cheek carries a plain clay strip
        // flush with the hall floor. Recess into the plaster, keeping the
        // stair width, wall backing and entrance jamb. Dimensions provisional.
        const pier = risers[1], jamb = hi-.16, inset = .18;
        const back = -BAY_DEPTH-.06;
        box(B.painted, lo, pier, back, 0, -WALK_FLOOR, 2.65);
        box(B.painted, pier, jamb, back, -inset, -WALK_FLOOR, 2.65);
        box(B.painted, jamb, hi, back, 0, -WALK_FLOOR, 2.65);
        box(B.painted, pier, jamb, -inset, 0, -WALK_FLOOR, -.008);
        box(B.terra, pier, jamb, -inset, 0, -.008, 0);
      } else box(B.painted, lo, hi, -BAY_DEPTH - 0.06, 0, -WALK_FLOOR, 2.65);
    }
    // One white edge along the raised terracotta thresholds.
    box(sill, start, endBay, -0.025, 0.016, -0.04, THRESHOLD);
    box(B.painted, left - 0.1, right + 0.1, -0.3, 0, height + 0.08, 2.65);
    B.painted.horizontal(rectRing(W, left - 0.1, right + 0.1, side * WALK_HW, side * (WALK_HW + 0.27)), WALK_FLOOR + height + 0.08, false);
    box(B.terra, left - 0.1, right + 0.1, -0.26, -0.025, 0, THRESHOLD);
    for (const mid of bays) {
      const lo = mid - half, hi = mid + half;
      const depth = BAY_DEPTH, y = THRESHOLD;
      box(B.terra, lo, hi, -depth - 0.04, -0.025, 0, y);
      // Segmental plaster vault. Extrude along the cross-passage axis.
      const shape = new THREE.Shape();
      shape.moveTo(-half, 2.10);
      shape.quadraticCurveTo(0, 2.32, half, 2.10);
      shape.lineTo(half, 2.65);
      shape.lineTo(-half, 2.65);
      shape.closePath();
      const vault = new THREE.ExtrudeGeometry(shape, { depth: depth + 0.05, bevelEnabled: false, curveSegments: 18 });
      const [vx, vz] = toWorld(W, mid, side * WALK_HW + Math.min(side, 0) * (depth + 0.05));
      vault.applyMatrix4(new THREE.Matrix4().makeBasis(new THREE.Vector3(W.ax,0,W.az),
        new THREE.Vector3(0,1,0), new THREE.Vector3(W.cx,0,W.cz)).setPosition(vx,WALK_FLOOR,vz));
      const mesh = new THREE.Mesh(vault, M.painted);
      mesh.castShadow = mesh.receiveShadow = true;
      group.add(mesh);

      // IMG_2537: the north-west grille door is darker than its paired neighbour.
      const northWestBay = side > 0 && mid === bays[1];
      const leaf = northWestBay ? B.timberDark : B.timber;
      // Dark stile-and-rail door, green iron grille and brass knob.
      const face: Box6 = (mb, a0, a1, d0, d1, y0, y1) =>
        box(mb, mid + a0, mid + a1, d0 - depth, d1 - depth, y + y0, y + y1);
      face(B.timberDark, -half, half, -0.07, -0.015, 0, 2.14);
      face(B.timberDark, -0.415, 0.415, -0.016, 0.008, 0.015, 1.99);
      // IMG_2692 and 2537. Timber marks distinguish vertical stiles (2),
      // horizontal rails (3) and the six boards (4–9) on these leaves.
      const priorSeed = leaf.seed;
      for (const sign of [-1, 1]) {
        face(B.timberDark, sign * 0.438 - 0.023, sign * 0.438 + 0.023, -0.016, 0.036, 0, 2.045);
        leaf.seed = 2;
        face(leaf, sign * 0.373 - 0.036, sign * 0.373 + 0.036, 0.007, 0.026, 0.02, 1.98);
        leaf.seed = priorSeed;
      }
      // Meet the stiles without doubling their front faces.
      const rail = .337;
      leaf.seed = 3;
      for (const y0 of [0.02, 0.82, 1.90]) face(leaf, -rail, rail, 0.007, 0.026, y0, y0 + 0.08);
      for (let k = 0; k < 6; k++) {
        const u = -0.33 + k * 0.11;
        // Keep negative panel seeds for the NW bay's existing sky return.
        leaf.seed = (northWestBay ? -1 : 1) * (4+k);
        for (const [y0,y1] of [[.10,.82],[.90,1.90]]) {
          face(leaf, u, u + .106, .008, .017, y0, y1);
        }
      }
      leaf.seed = priorSeed;
      // IMG_2537 shows two rods each way on a smaller, dark-rimmed light.
      // Keep the two eastern doors unchanged. All offsets are provisional.
      // Estimate the centre above the threshold from the knob and arch.
      // The NW rods are almost black here, like their rounded feet.
      const southWestBay = side < 0 && mid === bays[1];
      const grilleY = northWestBay ? 1.52 : 1.36;
      const bars = northWestBay ? IRON_SMOOTH : grilleRods;
      // IMG_2537 and 2692. Return the projecting rails and glass to
      // the inset boards. Provisional thicknesses match the door faces.
      const under = (mb:MeshBuilder,a:number,b:number,back:number,front:number,h:number) => {
        const c0=side*(WALK_HW+depth-front), c1=side*(WALK_HW+depth-back);
        mb.horizontal(rectRing(W,mid+a,mid+b,Math.min(c0,c1),Math.max(c0,c1)),
          WALK_FLOOR+y+h,false);
      };
      under(B.timberDark,-.415,.415,-.015,.008,.015);
      leaf.seed = 3;
      under(leaf,-.409,.409,.008,.026,.02);
      for (const h of [.82,1.90]) {
        under(leaf,-rail,rail,.017,.026,h);
        // Continue into the five joints and the two outer gaps.
        under(leaf,-rail,-.33,.008,.017,h);
        under(leaf,.326,rail,.008,.017,h);
        for (let i=1;i<6;i++) {
          const edge = -.33+i*.11;
          under(leaf,edge-.004,edge,.008,.017,h);
        }
      }
      leaf.seed = priorSeed;
      if (northWestBay) {
        face(B.ironB, -.096, .096, .016, .019, grilleY-.1, grilleY+.1);
        face(B.glass, -.089, .089, .019, .021, grilleY-.093, grilleY+.093);
        under(B.glass,-.089,.089,.019,.021,grilleY-.093);
        under(B.ironB,-.096,.096,.017,.019,grilleY-.1);
        under(B.ironB,-.004,0,.016,.017,grilleY-.1);
      } else if (southWestBay) {
        // IMG_2522, 2692 and 2813. Provisional mitred timber lip.
        // Positive local z faces the hall on this side.
        const ring = (w:number,d:number) => [[-w,-w],[w,-w],[w,w],[-w,w]].map(([u,v]) => {
          const [x,z] = toWorld(W,mid+u,-WALK_HW-depth+d);
          return [x,WALK_FLOOR+y+grilleY+v,z] as [number,number,number];
        });
        let last = ring(.095,.008);
        for (const [w,d] of [[.095,.027],[.091,.031],[.058,.022],[.056,.019]]) {
          const next = ring(w,d);
          for (let i=0;i<4;i++) {
            const j=(i+1)%4;
            leaf.quad(last[i],last[j],next[j],next[i]);
          }
          last = next;
        }
        face(B.glass,-.057,.057,.008,.020,grilleY-.057,grilleY+.057);
        under(B.glass,-.057,.057,.017,.020,grilleY-.057);
      } else {
        face(B.glass, -0.117, 0.117, 0.017, 0.02, 1.23, 1.49);
        under(B.glass,-.117,.117,.017,.02,1.23);
      }
      const rod = northWestBay ? .008 : .011;
      const span = northWestBay ? .276 : .36;
      // Tag just these rods in their shared iron batches. The rounded
      // feet, knobs, lights and other railings keep their usual finish.
      const addRod = (bar: THREE.BufferGeometry) => {
        const uv = bar.getAttribute("uv");
        for (let i=0;i<uv.count;i++) uv.setX(i,-512);
        bars.push(bar);
      };
      if (southWestBay) {
        // One continuous welded face at the four crossings. Provisional
        // 15 mm stock with softened edges and short returns into timber.
        const [x,z] = toWorld(W,mid,-WALK_HW-depth);
        const basis = new THREE.Matrix4().makeBasis(new THREE.Vector3(W.ax,0,W.az),
          new THREE.Vector3(0,1,0),new THREE.Vector3(W.cx,0,W.cz))
          .setPosition(x,WALK_FLOOR+y+grilleY,z);
        const r=.045, a=r-.0068, b=r+.0068, tip=.1343;
        const rim: THREE.Vector2[] = [];
        for (let i=0;i<4;i++) {
          for (const [u,v] of [[-b,-b],[-b,-tip],[-a,-tip],[-a,-b],[a,-b],[a,-tip],[b,-tip]]) {
            rim.push(new THREE.Vector2(u,v).rotateAround(new THREE.Vector2(),i*Math.PI/2));
          }
        }
        const shape = new THREE.Shape(rim);
        shape.holes.push(new THREE.Path().moveTo(-a,-a).lineTo(-a,a).lineTo(a,a).lineTo(a,-a).closePath());
        addRod(new THREE.ExtrudeGeometry(shape,{depth:.0136,bevelSize:.0007,bevelThickness:.0007,
          bevelSegments:1}).translate(0,0,.0357).applyMatrix4(basis));
        for (const u of [-r,r]) for (const v of [-.127,.127]) {
          for (const [dx,dy] of [[u,v],[v,u]]) {
            addRod(new THREE.BoxGeometry(.012,.012,.02).translate(dx,dy,.026).applyMatrix4(basis));
          }
        }
      } else for (const off of northWestBay ? [-.044, .044] : [-0.11, 0, 0.11]) {
        // Rounded bars reflect the opposite wall along their edges.
        const [vx,vz] = toWorld(W,mid+off,side*(WALK_HW+depth-(northWestBay ? .03 : .034)));
        addRod(new THREE.CylinderGeometry(rod,rod,span,10).translate(vx,WALK_FLOOR+y+grilleY,vz));
        // Round feet anchor the grille to the door outside the glazing.
        for (const y0 of northWestBay ? [grilleY-.126,grilleY+.126] : [1.19,1.53]) {
          const [x,z] = toWorld(W,mid+off,side*(WALK_HW+depth-.023));
          IRON_SMOOTH.push(new THREE.SphereGeometry(.017,10,6).translate(x,WALK_FLOOR+y+y0,z));
        }
        const [hx,hz] = toWorld(W,mid,side*(WALK_HW+depth-(northWestBay ? .044 : .051)));
        const across = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(W.ax,0,W.az));
        const cross = northWestBay ? .008 : .01;
        addRod(new THREE.CylinderGeometry(cross,cross,span,10)
          .applyQuaternion(across).translate(hx,WALK_FLOOR+y+grilleY+off,hz));
      }
      if (northWestBay) {
        // IMG_2537. The glazed tile sits on the plaster above the crown.
        // Leave the face blank. Dimensions and colour are provisional.
        const tile = new THREE.Shape();
        tile.moveTo(-.065,-.073).lineTo(.065,-.073).lineTo(.065,.073).lineTo(-.065,.073).closePath();
        const plaque = new THREE.Mesh(new THREE.ExtrudeGeometry(tile, {
          depth:.009, bevelThickness:.002, bevelSize:.002, bevelSegments:1,
        }), ceramic(null,new THREE.Color(.012,.019,.038),"elenaBlankTile"));
        const [px,pz] = toWorld(W,mid,WALK_HW-.009);
        plaque.name = "elena-blank-tile";
        plaque.position.set(px,WALK_FLOOR+2.325,pz);
        plaque.rotation.y = Math.atan2(-W.az,W.ax);
        plaque.receiveShadow = true;
        group.add(plaque);

        // IMG_2537 and 2692. Two narrow timber beads turn the corners
        // of the frame. Return both edges into the existing timber.
        const casing = (w:number,d:number) => {
          const point = (u:number,h:number): [number,number,number] => {
            const [x,z] = toWorld(W,mid+u,WALK_HW+depth-d);
            return [x,WALK_FLOOR+y+h,z];
          };
          const top = 1.976+(w-.406);
          return [point(-w,0),point(-w,top),point(w,top),point(w,0)];
        };
        let inner = casing(.406,.007);
        for (const [w,d] of [[.41,.044],[.417,.044],[.421,.038],[.439,.038],
                              [.443,.045],[.449,.045],[.452,.035],[.457,-.016]]) {
          const outer = casing(w,d);
          for (let j=0;j<3;j++) leaf.quad(inner[j],outer[j],outer[j+1],inner[j+1],w,0);
          inner = outer;
        }
        // A dark rectangular fitting on the knob side of the reveal.
        face(B.ironB,-half,-.431,.034,.078,1.49,1.61);
        B.ironB.horizontal(rectRing(W,lo,mid-.431,WALK_HW+depth-.078,WALK_HW+depth-.034),
          WALK_FLOOR+y+1.49,false);
        // A small polished knob on a darker stepped backplate.
        const [x,z] = toWorld(W,mid-.32,WALK_HW+depth-.024);
        const turn = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),
          new THREE.Vector3(-W.cx,0,-W.cz));
        const fitting = (profile:[number,number][]) =>
          latheAt(profile,0,0,0,14).applyQuaternion(turn).translate(x,WALK_FLOOR+y+.86,z);
        IRON_SMOOTH.push(fitting([[.035,0],[.035,.005],[.031,.01],[.03,.017],[.016,.025],[0,.025]]));
        knobs.push(fitting([[.011,.021],[.012,.032],[.023,.037],[.025,.047],[.022,.054],[.018,.058],[0,.059]]));
      } else knob(mid - 0.32, side * (WALK_HW + depth - 0.025), y + 0.86, 0.03);
      // IMG_2537. A slim patterned inset surrounds the far mat on clay.
      // Provisional 60 mm pitch and shared lion design there. Retain
      // the ten larger tiles across the near landing in IMG_2523.
      const tile = (u: number,d: number,size: number) => {
        const c = side*(WALK_HW+d), h = size/2;
        const ring = rectRing(W,u-h,u+h,c-h,c+h);
        // Return the exposed 2 mm tile edges to the clay bed.
        if (northWestBay) for (let k=0;k<4;k++) {
          const [x,z] = ring[k], [u1,v1] = ring[(k+1)%4];
          const low = WALK_FLOOR+y+.004, high = low+.002;
          B.terra.quad([x,low,z],[x,high,z],[u1,high,v1],[u1,low,v1]);
        }
        border.horizontal(ring,
          WALK_FLOOR+y+.006,true,(x,z)=>{
            const [a,v] = toLocal(W,x,z);
            return [.5-side*(a-u)/size,.5+side*(v-c)/size];
          });
      };
      if (northWestBay) {
        box(B.terra,mid-.36,mid+.36,-.76,-.16,y,y+.004);
        for (let k=0;k<12;k++) tile(mid+(k-5.5)*.06,.19,.057);
        for (const sign of [-1,1]) for (let k=1;k<=9;k++) tile(mid+sign*.33,.19+k*.06,.057);
        box(B.coir,mid-.30,mid+.30,-.76,-.22,y+.004,y+.019);
      } else {
        box(B.painted, mid - 0.37, mid + 0.37, -0.82, -0.14, y, y + 0.004);
        for (let k=0;k<10;k++) tile(mid+(k-4.5)*.073,.18,.07);
        for (const sign of [-1,1]) for (let k=1;k<=8;k++) tile(mid+sign*.3285,.18+k*.073,.07);
        box(B.coir, mid - 0.29, mid + 0.29, -0.81, -0.22, y + 0.004, y + 0.019);
      }
      box(B.painted, lo, lo + 0.022, -0.46, -0.38, 1.16, 1.25);
    }
    // IMG_2691: stepped timber casing returns into a white recess.
    // Keep the two leaves inside the existing cut. Depths are estimates.
    box(B.timberDark, left - 0.1, right + 0.1, -0.25, -0.19, THRESHOLD, height + 0.08);
    for (const x of [left - 0.1, right]) {
      box(B.timberDark, x, x + 0.1, -0.19, -0.135, THRESHOLD, height);
      box(B.timber, x + 0.016, x + 0.084, -0.135, -0.128, THRESHOLD, height);
    }
    box(B.timberDark, left - 0.1, right + 0.1, -0.19, -0.135, height, height + 0.08);
    box(B.timber, left - 0.084, right + 0.084, -0.135, -0.128, height, height + 0.064);
    for (const u of [left, along]) {
      const end = u + width / 2;
      box(B.timberDark, u + 0.004, end - 0.004, -0.19, -0.16, THRESHOLD + 0.004, height);
      for (const [bottom, upper] of [[0.12, 0.79], [0.9, height - 0.1]]) {
        // Mitred bevels catch a thin line of reflected courtyard light (IMG_2691).
        const ring = (inset: number, d: number) => {
          const x0 = u+.06+inset, x1 = end-.06-inset, y0 = bottom+inset, y1 = upper-inset;
          const point = (a: number, y: number): [number,number,number] => {
            const [x,z] = toWorld(W,a,side*(WALK_HW+d));
            return [x,WALK_FLOOR+y,z];
          };
          const corners = [point(x0,y0),point(x1,y0),point(x1,y1),point(x0,y1)];
          return side === 1 ? corners.reverse() : corners;
        };
        let outer = ring(0,.16);
        for (const [inset,d] of [[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]) {
          const inner = ring(inset,d);
          for (let i=0; i<4; ++i) {
            const j=(i+1)%4;
            // Fine worn ridge bordered by the darker, recessed bead.
            const wood = inset === .028 || inset === .037 ? B.timber : B.timberDark;
            wood.quad(outer[i],outer[j],inner[j],inner[i]);
          }
          outer = inner;
        }
        B.timber.quad(outer[0],outer[1],outer[2],outer[3],u,bottom);
      }
    }
    // Three small paired brass fittings along the meeting stiles in IMG_2691.
    for (const offset of [-.042,.042]) for (const y of [.24,.85,1.81]) {
      const [x,z] = toWorld(W,along+offset,side*(WALK_HW+.154));
      knobs.push(latheAt([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],x,WALK_FLOOR+y-.03,z,10));
    }
    knob(along + side*(width/2-.042), side*(WALK_HW+.16), .85, .021);
    box(B.painted, win - 0.44, win + 0.44, -0.3, 0, 0, 0.97);
    box(B.painted, win - 0.44, win + 0.44, -0.3, 0, 2.08, 2.65);
    B.painted.horizontal(rectRing(W, win - 0.44, win + 0.44, side * WALK_HW, side * (WALK_HW + 0.17)), WALK_FLOOR + 2.08, false);
    const lip = side > 0 ? .019 : .065;
    box(B.terra, win - 0.46, win + 0.46, -0.25, lip, 0.96, 1);
    B.terra.horizontal(rectRing(W, win - 0.46, win + 0.46, side * WALK_HW, side * (WALK_HW - lip)), WALK_FLOOR + 0.96, false);
    box(B.timberDark, win - 0.44, win + 0.44, -0.25, -0.17, 1, 2.08);
    if (side > 0) {
      // IMG_2537, north wall. Provisional joinery inside the existing
      // reveal. Two fields per leaf and a solid back behind the slots.
      const closed: Box6 = (mb, a0, a1, d0, d1, y0, y1) => {
        box(mb,a0,a1,d0,d1,y0,y1);
        mb.horizontal(rectRing(W,a0,a1,WALK_HW-d1,WALK_HW-d0),WALK_FLOOR+y0,false);
      };
      for (const u of [win-.438,win+.002]) {
        const l = u+.068, r = u+.368;
        for (const a of [u,r]) closed(B.timberDark,a,a+.068,-.17,-.11,1,2.08);
        for (const [bottom,top] of [[1,1.095],[1.51,1.58],[1.995,2.08]]) {
          closed(B.timberDark,l,r,-.17,-.11,bottom,top);
        }
        // Ends mortised into both stiles. Sweep the closed section up
        // and in so the slats catch light above and shade the next row.
        const point = (a: number,y: number,d: number): [number,number,number] => {
          const [x,z] = toWorld(W,a,WALK_HW+d);
          return [x,WALK_FLOOR+y,z];
        };
        for (const base of [1.095,1.58]) for (let k=0;k<12;k++) {
          const y = base+.006+k*.034;
          const outline = [[y,.118],[y+.01,.118],[y+.029,.154],[y+.019,.154]];
          for (let j=0;j<4;j++) {
            const [h0,d0] = outline[j], [h1,d1] = outline[(j+1)%4];
            B.timberDark.quad(point(l,h0,d0),point(l,h1,d1),point(r,h1,d1),point(r,h0,d0),y,l);
          }
        }
      }
      // The panel below the shutter in IMG_2537 is a water hatch,
      // with a recessed lid, left hinges and a small right-hand lock.
      // Increasing WALK station runs to the viewer's left from H9.
      const hatch = 6.17;
      const panel: Box6 = (mb,a,b,d,e,y,z) => closed(mb,hatch+a,hatch+b,d,e,y,z);
      panel(B.ironB,-.178,.178,0,.003,.13,.39);
      for (const a of [-.178,.166]) panel(B.painted,a,a+.012,.003,.015,.13,.39);
      for (const y of [.13,.378]) panel(B.painted,-.166,.166,.003,.015,y,y+.012);
      panel(B.painted,-.162,.162,.003,.009,.146,.374);
      panel(B.painted,-.111,.111,.009,.016,.151,.369);
      for (const y of [.166,.326]) panel(B.painted,.153,.174,.009,.019,y,y+.032);
      panel(B.ironB,-.147,-.132,.009,.014,.253,.267);
      continue;
    }
    shutter(B, box, win - 0.44, win, 1, 2.08, -0.16, B.timberDark);
    shutter(B, box, win, win + 0.44, 1, 2.08, -0.16, B.timberDark);
    // South wall, provisional low grille near the shutter.
    // Keep the white cover shallow, with dark slots behind the louvres.
    box(B.ironB,5.60,5.88,.001,.004,.196,.426);
    for (const u of [5.575,5.876]) box(B.painted,u,u+.029,0,.019,.17,.45);
    for (const y of [.17,.422]) box(B.painted,5.604,5.876,0,.019,y,y+.028);
    for (let k=0; k<10; k++) {
      const y=.198+.0224*k;
      box(B.painted,5.604,5.876,.004,.014,y,y+.019);
    }
  }
  const grilles = new THREE.Mesh(mergeGeoms(grilleRods),M.ironGreen);
  grilles.name = "elena-door-grilles";
  grilles.castShadow = grilles.receiveShadow = true;
  group.add(grilles);
  const hardware = new THREE.Mesh(mergeGeoms(knobs), M.brass);
  hardware.name = "elena-brass-knobs";
  group.add(hardware);
  const sign = walkway.signs[0];
  const [sx, sz] = toWorld(W, Math.min(sign.along, rampLength - sign.width / 2 - 0.05), WALK_HW);
  signs.push({ x: sx, z: sz, y: WALK_FLOOR + sign.up, nx: -W.cx, nz: -W.cz, text: sign.text.join(" "), w: sign.width });
  const h = walkway.hatch;
  fbox(B.painted, W, h.along - h.width / 2, h.along + h.width / 2, WALK_HW - 0.025, WALK_HW, h.up - h.height / 2, h.up + h.height / 2);
  // IMG_2519, 2520 and 2690 show one pendant beside the pebble mat.
  const hallPanes = new MeshBuilder();
  pendant(B, W, walkway.lantern.along, WALK_CEIL, hallPanes);
  const [lampX,lampZ] = toWorld(W,walkway.lantern.along,0);
  const globe = new THREE.Mesh(latheAt([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],
    lampX,WALK_CEIL-.386,lampZ,16),M.ceramicWhite);
  globe.name = "elena-unlit-globe";
  group.add(globe);
  // walkway roof eave toward the lane
  {
    const p = toWorld(W, -0.3, WALK_HW + 0.3);
    const q = toWorld(W, -0.3, -WALK_HW - 0.3);
    const dx = q[0] - p[0];
    const dz = q[1] - p[1];
    const len = Math.hypot(dx, dz);
    const d: P2 = [dx / len, dz / len];
    eave(B, { p, q, d, n: [d[1], -d[0]], len, H: top, kind: "lane" });
  }

  {
    // IMG_2974 and 2363. The iron leaves stand open on the lawn side.
    const gateSpec = north.gateway;
    const hw = gateSpec.opening[1];
    const half = gateSpec.thickness / 2;
    const head = new THREE.Shape();
    head.moveTo(-hw - 0.16, 0);
    head.lineTo(-hw, 0);
    const lintel = gateSpec.archCrown+.033; // Leave full clearance below the iron header.
    head.lineTo(-hw, lintel);
    head.lineTo(hw, lintel);
    head.lineTo(hw, 0);
    head.lineTo(hw + 0.16, 0);
    head.lineTo(hw + 0.16, gateSpec.top - 0.13);
    head.quadraticCurveTo(0, gateSpec.top + 0.13, -hw - 0.16, gateSpec.top - 0.13);
    const gateHead = new THREE.ExtrudeGeometry(head, {depth: gateSpec.thickness, bevelEnabled: false, curveSegments: 24});
    gateHead.rotateY(Math.atan2(GATE.ax,GATE.az));
    const [gx,gz] = toWorld(GATE,-half,0);
    gateHead.translate(gx,0,gz);
    // IMG_2974 and 3170. Continuous whitewash across the gate and
    // both returns. The generic stucco adds a sill stain at .82 m
    // where this wall has no window.
    paintedArches.add(gateHead);
    archGeoms.push(gateHead);
    // IMG_2974 and 3170. The white coping sweeps above a straight
    // lintel. Nest the second step inside the existing roof outline.
    const moulding = (w:number,d:number,drop:number,h:number) => {
      const lip = new THREE.Shape();
      const rise = .145*(w/.98)**2;
      const y = gateSpec.top-.005-rise-drop;
      lip.moveTo(-w,y);
      lip.quadraticCurveTo(0,y+2*rise,w,y);
      lip.lineTo(w,y+h);
      lip.quadraticCurveTo(0,y+h+2*rise,-w,y+h);
      const g = new THREE.ExtrudeGeometry(lip,{depth:2*d,bevelEnabled:false,curveSegments:24});
      const [x,z] = toWorld(GATE,-d,0);
      return g.rotateY(Math.atan2(GATE.ax,GATE.az)).translate(x,0,z);
    };
    const coping = mergeGeoms([moulding(.98,.21,0,.085), moulding(.94,.178,.059,.063)]);
    paintedArches.add(coping);
    archGeoms.push(coping);
    fbox(B.ironB,GATE,-.141,.01,-hw,hw,gateSpec.archCrown,lintel+.002);
    B.ironB.horizontal(rectRing(GATE,-.141,.01,-hw,hw),gateSpec.archCrown,false);
    // IMG_3170, checked against IMG_2363. Two dark covers interrupt
    // the east grass edge, with a short grate next to the nearer one.
    // Estimated positions in GATE. Keep the old ground plane and the
    // original iron batch. All metal sits within 5 mm of grade.
    const lidSeed = B.ironB.seed;
    for (const [a,c,rim,size] of [[-3.20,-.73,.018,.68],[-6.68,-.86,.043,.62]]) {
      const r=size/2, inner=r-rim;
      fbox(B.ironB,GATE,a-r,a+r,c-r,c+r,-.004,.002);
      B.ironB.seed=-3170;
      fbox(B.ironB,GATE,a-inner,a+inner,c-inner,c+inner,.002,.004);
      B.ironB.seed=lidSeed;
      for (const sign of [-1,1]) {
        const u=a+sign*(inner-.045);
        fbox(B.ironB,GATE,u-.018,u+.018,c-.006,c+.006,.004,.005);
      }
    }
    // The slots expose the dark seat, never the lawn under it.
    fbox(B.ironB,GATE,-3.45,-3.19,-.39,-.15,-.004,.002);
    B.ironB.seed=-3171;
    for (const c of [-.39,-.164])
      fbox(B.ironB,GATE,-3.45,-3.19,c,c+.014,.002,.005);
    for (let j=0;j<9;j++) {
      const u=-3.45+.03*j;
      fbox(B.ironB,GATE,u,u+.02,-.376,-.164,.002,.005);
    }
    B.ironB.seed=lidSeed;
    // IMG_2974: pale notice left of the opening when facing the lawn.
    // Size and height are provisional from the 1.5 m opening. Only the
    // heading and blocks of print resolve, so leave the wording unspecified.
    {
      const centre = hw + .146, face = half + .005;
      // Cool sheet and dark neutral lines share the non-shadow batches.
      fbox(B.ceramic,GATE,half-.001,face,centre-.11,centre+.11,1.575,1.935);
      const band = (y:number,width:number,h:number) => {
        const [lx,lz] = toWorld(GATE,face+.002,centre+.081);
        const [rx,rz] = toWorld(GATE,face+.002,centre+.081-width);
        B.glass.quad([lx,y,lz],[rx,y,rz],[rx,y+h,rz],[lx,y+h,lz]);
      };
      band(1.892,.157,.014);
      for (const [y,w] of [[1.848,.164],[1.791,.151],[1.724,.166],[1.673,.154]]) {
        band(y,w,.009);
        band(y-.019,w*.81,.008);
      }
      band(1.611,.169,.009);
    }
    for (const point of gateSpec.points) {
      const edge = toLocal(GATE,point[0],point[1])[1], side = Math.sign(edge);
      const box: Box6 = (m,a,b,c,d,y,h) => fbox(m,GATE,a,b,Math.min(c*side,d*side),Math.max(c*side,d*side),y,h);
      box(B.painted,-half,half,hw+0.16,Math.abs(edge),0,gateSpec.height);
      box(B.painted,-half-0.025,half+0.025,hw+0.14,Math.abs(edge),1.99,2.06);
      for (const a of [-half-.025,half])
        B.painted.horizontal(rectRing(GATE,a,a+.025,side*(hw+.14),edge),1.99,false);
      // IMG_2974 shows both leaves open. Use the closed half in the
      // reverse view IMG_3170 for bar count, rail spacing and roundels.
      // The pitch and shallow swing into the lawn remain provisional.
      const swing=gateLeaf(side);
      const origin = toWorld(GATE,swing.a,swing.c);
      const leaf = frameFrom(origin,[swing.da*GATE.ax+swing.dc*GATE.cx,swing.da*GATE.az+swing.dc*GATE.cz]);
      const rail = (lo:number,hi:number,r:number,y:number,h:number) => {
        fbox(B.ironB,leaf,lo,hi,-r,r,y,h);
        B.ironB.horizontal(rectRing(leaf,lo,hi,-r,r),y,false);
      };
      const pitch = .72/6, mid = 1.085;
      rail(0,.75,.014,.045,.076);
      rail(0,.75,.014,2.094,2.125);
      for (const a of [.015,.735]) rail(a-.014,a+.014,.015,.073,2.097);
      for (const y of [mid-.335,mid+.335]) rail(.026,.724,.009,y-.006,y+.006);
      for (let i=1;i<=5;i++) {
        const a = .015+pitch*i;
        if (i===1 || i===5) {
          rail(a-.007,a+.007,.0055,.074,mid-.041);
          rail(a-.007,a+.007,.0055,mid+.041,2.096);
          const [x,z] = toWorld(leaf,a,0);
          IRON_SMOOTH.push(new THREE.TorusGeometry(.041,.007,6,16)
            .rotateY(-Math.atan2(leaf.az,leaf.ax)).translate(x,mid,z));
        } else rail(a-.006,a+.006,.005,.074,2.096);
      }
      // IMG_3170. The diamond curls back on itself against each
      // neighbouring bar, with smaller paired scrolls at both tips.
      for (const x of [-1,1]) for (const y of [-1,1]) {
        const scroll = (profile:number[][]) => {
          const path = profile.map(([u,v])=>{
            const [px,pz] = toWorld(leaf,.375+x*u,0);
            return new THREE.Vector3(px,mid+y*v,pz);
          });
          IRON_SMOOTH.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(path),20,.0045,5,false));
        };
        scroll([[0,.247],[.062,.155],[.114,.071],[.103,.024],[.055,.004],
          [.012,.034],[.03,.073],[.06,.063],[.05,.045]]);
        scroll([[.032,.253],[.04,.242],[.025,.233],[.008,.249],[.016,.274],
          [.043,.301],[.03,.325],[.012,.314],[.021,.302]]);
      }
      for (const y of [-1,1]) rail(.363,.387,.009,mid+y*.244-.017,mid+y*.244+.017);
      box(B.ironB,-.14,-.101,hw-.026,hw+.002,0,gateSpec.archCrown+.003);
      for(const y of [.23,1.54]) {
        box(B.ironB,-.22,-.112,hw-.037,hw+.04,y,y+.07);
        B.ironB.horizontal(rectRing(GATE,-.22,-.112,side*(hw-.037),side*(hw+.04)),y,false);
      }
      // Deep barred returns, tiled sills and white troughs.
      const wall = side > 0 ? 1.36 : 1.15;
      box(B.painted,0.13,8.75,wall,wall+0.18,0,side > 0 ? 2.78 : 1.88);
      box(B.painted,0.13,8.75,wall-0.025,wall+0.205,1.87,1.94);
      // Continue beneath the projecting trim past the jambs on both walls.
      for (const edge of [wall-.025,wall+.18])
        B.painted.horizontal(rectRing(GATE,.13,8.75,side*edge,side*(edge+.025)),1.87,false);
      // IMG_2363 shows uninterrupted plaster on the patio side.
      // The barred window and troughs belong to the opposite wall.
      if (side > 0) {
        // IMG_2974 and the reverse IMG_3172. The grille beside the
        // lantern is taller than the shutter seen beyond the woody fork.
        // Keep an intact wall behind each closed pair of wooden shutters.
        const windowBay = (u:number, head:number, nearPier:boolean) => {
          const w = 1.62, end = u+w;
          const underside = (m:MeshBuilder,l:number,r:number,front:number,back:number,y:number) =>
            m.horizontal(rectRing(GATE,l,r,front,back),y,false);
          box(B.timberDark,u,end,wall-.03,wall,.62,head);
          const rows = Math.round((head-.65)/.049);
          const pitch = (head-.65)/rows;
          for (let j=0;j<rows;j++) {
            const y = .635+j*pitch;
            box(B.timber,u,end,wall-.045,wall-.03,y,y+pitch-.009);
            underside(B.timber,u,end,wall-.045,wall-.03,y);
          }
          if (nearPier) {
            for (const a of [u+.027,u+w/2,end-.027])
              box(B.timberDark,a-.026,a+.026,wall-.052,wall-.045,.635,head);
          }
          const left = u-.065, right = end+.065;
          box(B.painted,left,right,wall-.22,wall,.51,.60);
          box(B.terra,u-.08,end+.08,wall-.24,wall,.60,.635);
          underside(B.painted,left,right,wall-.22,wall,.51);
          underside(B.terra,left,right,wall-.24,wall-.22,.60);
          for (const [lo,hi] of [[u-.08,left],[right,end+.08]])
            underside(B.terra,lo,hi,wall-.24,wall,.60);

          // Paired light cross rails and thin pickets return into both
          // cheeks. The estimated depth stays behind the planter lip.
          const bars = nearPier ? 16 : 12, radius = nearPier ? .008 : .011;
          const iron = nearPier ? B.ironB : B.ironG;
          const top = head+.05;
          for(let j=0;j<=bars;j++){
            const a = u+w*j/bars;
            box(iron,a-radius,a+radius,wall-.212,wall-.19,.63,top);
          }
          const levels = nearPier ? [.68,1.22,1.295,1.96,2.035,top-.035] : [.7,1.46,2.04];
          const thickness = nearPier ? .014 : .028;
          for (const y of levels) {
            box(iron,u,end,wall-.22,wall-.185,y,y+thickness);
            underside(iron,u,end,wall-.22,wall-.185,y);
            for (const a of [u,end]) {
              box(iron,a-.01,a+.01,wall-.185,wall,y,y+thickness);
              underside(iron,a-.01,a+.01,wall-.185,wall,y);
            }
          }
        };
        windowBay(2.55,2.02,false);
        windowBay(6.40,2.61,true);
        for(const a of gateTroughs) {
          box(B.painted,a-0.4,a+0.4,0.79,wall,0,0.31);
          box(B.coir,a-0.36,a+0.36,0.84,wall-0.05,0.31,0.32);
        }
      }
      const [x,z] = toWorld(GATE,0.16,side*1.01);
      const [ex,ez] = toWorld(GATE,0.16,side*2.38);
      climbers.push({p:[x,z],q:[ex,ez],n:[-GATE.ax,-GATE.az],top:2.42,base:1.65});
    }
    // IMG_3169 and the left edge of IMG_3170. A narrow private door
    // sits under its own swept cap. The estimate keeps the registry
    // corner and east wing intact. All relief projects towards the lawn.
    {
      const centre=lawnDoorCentre;
      const front=(m:MeshBuilder,l:number,r:number,back:number,face:number,b:number,t:number)=>
        fbox(m,GATE,-face,-back,centre+l,centre+r,b,t);
      front(B.painted,-.503,.503,.146,.204,0,2.035);
      front(B.ironB,-.405,.405,.201,.21,.025,1.967);
      const previousFinish=B.timberDark.seed;
      B.timberDark.seed=15;
      front(B.timberDark,-.381,.381,.208,.231,.05,1.928);
      for(const sign of [-1,1]){
        const u=sign*.346;
        front(B.timberDark,u-.034,u+.034,.227,.249,.05,1.93);
        const jamb=sign*.447;
        front(B.painted,jamb-.043,jamb+.043,.202,.276,0,2.012);
      }
      for(const [bottom,top] of [[.05,.149],[.699,.788],[1.826,1.93]])
        front(B.timberDark,-.313,.313,.228,.249,bottom,top);
      B.timberDark.seed=previousFinish;
      front(B.terra,-.429,.429,.188,.359,.004,.041);
      front(B.ironB,-.344,-.309,.244,.257,.883,1.014);
      const [x,z]=toWorld(GATE,-.278,centre-.327);
      IRON_SMOOTH.push(new THREE.SphereGeometry(.031,10,8).translate(x,.969,z));
      // Exposed upper curve has two nested white plaster courses.
      for (const [w,depth,base,h] of [[.523,.309,2.006,.076],[.556,.342,2.081,.047]]) {
        const band=new THREE.Shape();
        band.moveTo(-w,base);
        band.quadraticCurveTo(0,base+.154,w,base);
        band.lineTo(w,base+h);
        band.quadraticCurveTo(0,base+h+.154,-w,base+h);
        band.closePath();
        const g=new THREE.ExtrudeGeometry(band,{depth:depth+.164,bevelEnabled:false,curveSegments:18});
        const [u,v]=toWorld(GATE,-depth,centre);
        g.rotateY(Math.atan2(GATE.ax,GATE.az)).translate(u,0,v);
        paintedArches.add(g);
        archGeoms.push(g);
      }
      front(B.painted,-.452,.452,.152,.24,1.97,2.084);
    }
    {
      // IMG_2363 / 2974. Project the provisional patio door station onto
      // the intact east wall. Keep all relief within its 25 mm coping.
      const door = north.walls.find(w => w.id === "elena-north-patio-east")!.doors[0];
      // IMG_2363 and IMG_2974 put the pier about 10.4 tile pitches
      // from the threshold. Retain the recorded leaf size and estimate
      // the pair midpoint in the render only. Both stay private.
      const station = 4.4;
      const offset = .625, r = door.width/2, h = door.height;
      const jamb = offset+r+.10, halfHead = jamb+.035;
      const point = (a:number,y:number,d:number): [number,number,number] => {
        const [x,z] = toWorld(GATE,station+a,d-1.15);
        return [x,y,z];
      };
      // Seat each piece on the previous face, with no coincident backs.
      function relief(m:MeshBuilder, l:number, u:number, b:number, t:number, seat:number, face:number, bevel=0, grain=0, rise=0) {
        const ring = (d:number,k:number) => [
          point(l+k,b===0 ? b : b+k,d),point(u-k,b===0 ? b : b+k,d),
          point(u-k,t===1.87 ? t : t+rise-k,d),point(l+k,t===1.87 ? t : t-k,d),
        ];
        const back = ring(seat,0), front = ring(face,bevel);
        m.quad(front[0],front[1],front[2],front[3],l+grain,b);
        for (let i=b===0 ? 1 : 0;i<4;i++) {
          if (i===2 && t===1.87) continue; // existing cap bearing
          const j=(i+1)%4;
          m.quad(back[i],back[j],front[j],front[i]);
        }
      }
      relief(B.painted,-jamb,jamb,0,1.87,0,.004);
      relief(B.painted,-offset+r,offset-r,0,1.87,.004,.022,.003);
      const turn = new THREE.Quaternion().setFromUnitVectors(
        new THREE.Vector3(0,1,0),new THREE.Vector3(GATE.cx,0,GATE.cz));
      for (const side of [-1,1]) {
        const centre = side*offset, left = centre-r, right = centre+r;
        relief(B.ironB,left,right,0,h,.004,.006);
        // IMG_3171 looks towards the hall. The nearer leaf has lighter
        // vertical boards. A second, recessed leaf has dark stiles and
        // a cross rail. Moulding widths and the segmental rise are estimates.
        const light = side < 0, frame = light ? .018 : .031;
        const lo=left+frame+.007, hi=right-frame-.007, top=h-frame-.007;
        relief(B.timberDark,left+.002,left+frame,.004,h-.002,.006,.018,.003);
        relief(B.timberDark,right-frame,right-.002,.004,h-.002,.006,.018,.003);
        relief(B.timberDark,left+frame+.001,right-frame-.001,h-frame,h-.002,.006,.018,.003);
        if (light) {
          relief(B.timberDark,lo,hi,.012,top,.006,.008);
          const pitch=(hi-lo)/10;
          for (let j=0;j<10;j++) {
            const start=lo+j*pitch;
            relief(B.timber,start+.001,start+pitch-.001,.014,top-.002,.008,.012,.0025,.317*j);
          }
        } else {
          const l=lo+.081, u=hi-.081, pitch=(u-l)/7;
          for (const a of [lo,u+.001])
            relief(B.timberDark,a,a+.080,.012,top,.006,.015,.005);
          for (const [b,t] of [[.012,.098],[.669,.782]])
            relief(B.timberDark,l,u,b,t,.006,.016,.005);
          const arch = (j:number) => h-.166+.047*(1-(2*j/7-1)**2);
          // One continuous head rail with a splayed lower edge. Each
          // panel board is cut to meet the same chord of the arch.
          const end = (j:number) => {
            const a=l+j*pitch, y=arch(j);
            return [point(a,y,.006),point(a,y+.008,.016),point(a,top,.016),point(a,top,.006)];
          };
          let prev=end(0);
          B.timberDark.quad(prev[0],prev[1],prev[2],prev[3]);
          for (let j=0;j<7;j++) {
            const a=l+j*pitch, b=a+pitch, next=end(j+1);
            for (let k=0;k<3;k++)
              B.timberDark.quad(prev[k],next[k],next[k+1],prev[k+1],a,prev[k][1]);
            prev=next;
            relief(B.timberDark,a+.001,b-.001,.100,.667,.006,.010,.002,.23*j);
            relief(B.timberDark,a+.001,b-.001,.784,arch(j)-.002,.006,.010,.002,.23*j,arch(j+1)-arch(j));
          }
          B.timberDark.quad(prev[3],prev[2],prev[1],prev[0]);
        }
        const edge = side < 0 ? left-.10 : right;
        relief(B.painted,edge,edge+.10,0,1.87,.004,.019,.003);
        if (light) {
          relief(B.ironB,edge+.011,edge+.089,1.35,1.46,.019,.021);
          relief(B.painted,edge+.018,edge+.082,1.357,1.453,.021,.024);
        } else {
          // IMG_2974 and 3171–72. A dark tablet above a wider, pale
          // framed tablet on the plaster beyond the hall-side jamb.
          // Keep both blank. Spacing and sizes are provisional.
          const centre = jamb+.15;
          relief(B.ironB,centre-.074,centre+.074,1.536,1.684,-.001,.010,.002);
          relief(B.ironB,centre-.106,centre+.106,1.304,1.416,-.001,.008,.002);
          relief(B.painted,centre-.094,centre+.094,1.316,1.404,.008,.011,.001);
        }
        const [x,y,z] = point(centre+side*(r-.065),.83,.0175);
        const pull = new THREE.CylinderGeometry(.026,.016,.013,12);
        IRON_SMOOTH.push(pull.applyQuaternion(turn).translate(x,y,z));
      }

      // Swept white head bears on the continuous coping. Heights estimated.
      const section = (a:number) => {
        const top=2.025-.035*Math.cos(2*Math.PI*a/halfHead);
        return [point(a,1.94,.022),point(a,top,.022),point(a,top,-.194),point(a,1.94,-.194)];
      };
      let prev=section(-halfHead);
      B.painted.quad(prev[0],prev[1],prev[2],prev[3]);
      for(let i=1;i<=40;i++) {
        const next=section(halfHead*(i/20-1));
        for(let j=0;j<3;j++)
          B.painted.quad(prev[j],next[j],next[j+1],prev[j+1]);
        prev=next;
      }
      B.painted.quad(prev[3],prev[2],prev[1],prev[0]);
    }
    // Street corner from lane_walls and elena_north_corner_details.
    const corner = walls.walls.find(w => w.id === "elena-north-corner-patio-wall")!;
    for (let i=0;i<2;i++) {
      const p = corner.points[i] as P2, q = corner.points[i+1] as P2;
      const len = Math.hypot(q[0]-p[0],q[1]-p[1]);
      const d: P2 = [(q[0]-p[0])/len,(q[1]-p[1])/len], n: P2 = [d[1],-d[0]];
      const e: EdgeInfo = {p,q,d,n,len,H:corner.height,kind:"lane"};
      const box = edgeBox(e);
      box(B.stucco,i === 1 ? 0.012 : -0.12,len,-corner.thickness,0,0,corner.height);
      box(B.painted,-0.14,len+0.14,-corner.thickness-0.03,0.04,corner.height,corner.height+0.065);
      const at = (s:number,offset=0):P2 => [p[0]+s*d[0]+offset*n[0],p[1]+s*d[1]+offset*n[1]];
      if (!i) {
        const {centre,y,tileW,words,gap} = details.sign;
        const [x,z] = at(centre - 0.04);
        signs.push({x,z,y,nx:n[0],nz:n[1],text:words.join(" "),w:words.join("").length*tileW+2*gap});
        const door = corner.doors[0];
        const mid = Math.hypot(door.at[0]-p[0],door.at[1]-p[1]);
        for (let k=0;k<10;k++) {
          const u = mid+door.width*(k/10-0.5);
          box(B.timberDark,u,u+door.width/10-0.003,0,0.046,0,door.height);
        }
        box(B.ironB,mid-0.07,mid-0.035,0.04,0.1,1.07,1.14);
      } else {
        // The corner detail uses the wall centreline plus its half
        // thickness as the origin of the projecting bracket.
        cornerLantern(B,e,group,M,lanterns,details.lamp.out+corner.thickness/2);
      }
      for(const vine of details.climbers.filter(v=>v.segment===i))
        climbers.push({p:at(vine.from),q:at(vine.to),n,top:vine.base+vine.height-0.17,base:vine.base,stemAt:i === 0 ? 0.36 : undefined});
    }
    // IMG_2196, IMG_2327. Private three-step garden entry beside the public rise.

    const w = garden.doorWidth/2;
    fbox(B.painted,front,-garden.wallWidth/2,garden.wallWidth/2,-0.09,0.09,0,garden.wallHeight+garden.rise);
    // Tag only these receivers for the shared shadow projection in
    // pilotMaterial. The mortar and clay edges meet the painted risers.
    const paintSeed=B.painted.seed, claySeed=B.terra.seed;
    B.painted.seed=B.terra.seed=-1;
    for (const step of garden.steps) {
      // IMG_2196/2287/2327. Only the lowest tread turns at the two
      // front corners. Cut the same provisional radius through the
      // riser, inset mortar and first tiles, preserving their setbacks.
      const radius=step.radius ?? 0, half=step.width/2;
      const piece=(m:MeshBuilder,a0:number,a1:number,c0:number,c1:number,lo:number,hi:number) => {
        const tangent=half-radius, centre=step.front+radius;
        if(!radius || c0>=centre || (a0>=-tangent && a1<=tangent)){
          fbox(m,front,a0,a1,c0,c1,lo,hi);
          return;
        }
        const ring=[toWorld(front,a0,c1),toWorld(front,a1,c1)];
        // The riser and the cut clay edge are continuous around each
        // turn. Keep the caps, back and tiny mortar return hard edged.
        const curved = new Map<number, [number,number,number]>();
        for(const sign of [1,-1]){
          let edge=sign>0 ? a1 : a0;
          if(sign*edge<=tangent){
            ring.push(toWorld(front,edge,c0));
            continue;
          }
          // The last column stops 4 mm short of the west cheek.
          // Keep the mortar inside that cut, returning at the tangent.
          if(sign>0 && m===B.painted && lo>0){
            ring.push(toWorld(front,a1,centre));
            edge-=.004;
          }
          for(let k=0;k<=16;k++){
            const angle=(sign>0 ? k : 16-k)*Math.PI/32;
            const a=sign*tangent+(edge-sign*tangent)*Math.cos(angle);
            // Gradient of the local ellipse, including the tile setback.
            const na=Math.cos(angle)/(edge-sign*tangent), nc=Math.sin(angle)/(c0-centre);
            const len=Math.hypot(na,nc);
            curved.set(ring.length,[(front.ax*na+front.cx*nc)/len,0,(front.az*na+front.cz*nc)/len]);
            ring.push(toWorld(front,a,centre+(c0-centre)*Math.sin(angle)));
          }
        }
        m.horizontal(ring,hi);
        ring.forEach(([x,z],i)=>{
          const j=(i+1)%ring.length, [u,v]=ring[j];
          const n0=curved.get(i), n1=curved.get(j);
          if (!n0 || !n1 || n0[0]*n1[0]+n0[2]*n1[2] > .999999) {
            m.quad([x,lo,z],[u,lo,v],[u,hi,v],[x,hi,z]);
            return;
          }
          const w=Math.hypot(u-x,v-z);
          const a=m.vertex([x,lo,z],n0,0,0), b=m.vertex([u,lo,v],n1,w,0);
          const c=m.vertex([u,hi,v],n1,w,hi-lo), d=m.vertex([x,hi,z],n0,0,hi-lo);
          m.tri(a,b,c);
          m.tri(a,c,d);
        });
      };
      piece(B.painted,-step.width/2,step.width/2,step.front,step.back,0,step.top-0.02);
      // Shallow mortar beneath the four-millimetre tile joints. Keep
      // the outer riser and nose clear of the inset bed.
      piece(B.painted,-step.width/2+.001,step.width/2-.001,
        step.front+.002,step.back-.001,step.top-.02,step.top-.003);
      // IMG_2327/2540. Two rows of small quarry tiles, provisionally
      // fitted to each tread. Keep the mortar bed under both rows.
      const columns=Math.round(step.width/garden.tile);
      const pitch=step.width/columns, depth=(step.back-step.front)/2;
      for(let row=0;row<2;row++) {
        const c=step.front+row*depth;
        for(let j=0;j<columns;j++) {
          const a=j*pitch-step.width/2;
          piece(B.terra,a,a+pitch-.004,c,c+depth-.004,step.top-.02,step.top);
        }
      }
    }
    B.painted.seed=paintSeed;
    B.terra.seed=claySeed;
    // IMG_2196/2287. The white return under the plumbago is almost
    // threshold height. Stop at the drain where the lower ramp rim starts.
    {
      const {height,ring}=garden.bed;
      const [lower,middle]=garden.steps;
      const [jog,face]=toLocal(front,ring[0][0],ring[0][1]);
      // IMG_2327. The rolled front and its turn are one sweep in
      // buildSouth. Tuck the planter 3 mm into its inner face below
      // the roll, clear of the tread and the transverse channel.
      const {width,end,far,near,bend,shoulder,start}=gardenRim(front);
      const side=middle.width/2, turn=bend+width/2, back=-garden.wallThickness/2;
      const tuck=width/2-.003;
      const point=(a:number,c:number)=>toWorld(front,a,c);
      const outline=[
        point(side,back), point(side,middle.back), point(side,lower.back),
        point(bend+tuck,lower.back), point(bend+tuck,near+tuck),
        point(start,near+tuck), point(shoulder,far+tuck),
        point(end,far+tuck), point(end,back),
      ];
      // The top tread and door wall already close the first and last
      // sides. Retain white backing behind the open terracotta joints.
      const edge=(p:P2,q:P2,y:number) =>
        B.painted.quad([q[0],y,q[1]],[p[0],y,p[1]],[p[0],height,p[1]],[q[0],height,q[1]]);
      edge(outline[1],outline[2],middle.top-.02);
      for(let i=2;i<outline.length-1;i++)
        edge(outline[i],outline[i+1],i===2 ? lower.top-.02 : -.012);
      const soil=height-.06;
      // Keep a 35 mm landing for the plaster at the narrow return.
      const fill=[point(turn+.035,near+width/2+.035),point(turn+.035,lower.back+.035),
        point(jog+.014,lower.back+.035),point(jog+.014,back-.11),
        point(end-.06,back-.11),point(end-.06,face+.105)];
      B.painted.horizontal(outline,height,true,undefined,[fill]);
      for(let i=0;i<fill.length;i++) edge(fill[i],fill[(i+1)%fill.length],soil);
      B.coir.horizontal(fill,soil);
    }
    // IMG_2196/2287. The east bed steps back around the bottom tread.
    // Snap the millimetre-rounded survey to the actual step and jamb.
    {
      const {ring,height} = garden.eastPlanter;
      const [, , [jog], [,face], [east]] = ring.map(([x,z]) => toLocal(front,x,z));
      const [lower,middle,upper] = garden.steps;
      const side = -middle.width/2;
      const back = -garden.wallThickness/2;
      const point = (a:number,c:number) => toWorld(front,a,c);
      // Provisional 120 mm cheek runs to the back of the existing
      // half-metre parapet. Leave the lower planted kerb in front clear.
      const cheek = east+.12;
      const outline = [
        point(side,back), point(side,upper.front), point(side,middle.back-.004),
        point(side,lower.back), point(-lower.width/2,lower.back),
        point(jog,lower.back), point(jog,face+.03),
        point(jog-.009,face+.009), point(jog-.03,face),
        point(cheek,face), point(cheek,-1.119), point(east-.018,-1.119),
        point(east-.018,back), point(-garden.wallWidth/2,back),
      ];
      // The door wall closes the last run. Butt against the
      // tile edges, backing the 4 mm joint and the 20 mm step recess.
      const sides = (path:P2[],bottom:number[],count:number) => {
        for(let i=0;i<count;i++) {
          const [x,z]=path[i], [u,v]=path[(i+1)%path.length];
          const y=bottom[i] ?? -.012;
          if(y>=height) continue;
          B.painted.quad([x,y,z],[u,y,v],[u,height,v],[x,height,z]);
        }
      };
      sides(outline,[upper.top,middle.top-.02,middle.top,lower.top-.02],4);
      sides(outline.slice(10),[],outline.length-11);

      // IMG_2327. Roll the exposed lip back into the planter, keeping
      // the scribed tile line below. The provisional 22 mm roll leaves
      // room inside the 30 mm turn. Extend the two flat ends up to it.
      const rim=outline.slice(), roll=.022, plaster=B.painted;
      const section=(k:number,end?:P2) => {
        const [x,z]=outline[k], angle=Math.max(0,Math.min(2,k-6))*Math.PI/4;
        const dx=front.ax*Math.cos(angle)-front.cx*Math.sin(angle);
        const dz=front.az*Math.cos(angle)-front.cz*Math.sin(angle);
        const ids:number[]=[];
        for(let s=-1;s<=5;s++){
          const t=Math.max(s,0)*Math.PI/10, side=Math.cos(t), up=Math.sin(t);
          const inset=roll*(1-side), y=s<0 ? -.012 : height-roll*(1-up);
          const p:P2=[x-dx*inset,z-dz*inset];
          if(s===5) rim[k]=p;
          ids.push(plaster.vertex([p[0],y,p[1]],end ? [end[0],0,end[1]] : [dx*side,up,dz*side],k,y));
        }
        return ids;
      };
      let a=section(5);
      for(let k=6;k<=9;k++){
        const b=section(k);
        for(let n=1;n<a.length;n++){
          plaster.tri(a[n-1],b[n-1],b[n]);
          plaster.tri(a[n-1],b[n],a[n]);
        }
        a=b;
      }
      // Fan each flat return from its upper corner to avoid extra
      // vertices on the vertical seam against the neighbouring panel.
      const close=(k:number,next:number,normal:P2) => {
        const vertex=([x,z]:P2,y:number) => plaster.vertex([x,y,z],[normal[0],0,normal[1]],k,y);
        const loop=[vertex(outline[next],-.012),...section(k,normal)];
        const topCorner=vertex(outline[next],height);
        if(next>k) loop.reverse();
        for(let i=1;i<loop.length;i++) plaster.tri(topCorner,loop[i-1],loop[i]);
      };
      close(5,4,[-front.cx,-front.cz]);
      close(9,10,[front.ax,front.az]);

      // IMG_2196/2287/2327. Provisionally scribe the toe into the
      // round return. The tread and planter already supply both sides
      // and the back of this 20 mm notch. Add only exposed faces.
      // Recess the cut by 0.5 mm and tuck it under the existing edge
      // to avoid a coplanar sliver after world-space float rounding.
      const toe=-lower.width/2+.0005, top=lower.top-.0005, joint=lower.back-.004;
      const nose=point(toe,face), corner=outline[8];
      const left=point(toe,joint), right=point(jog,joint);
      const lip=(m:MeshBuilder,[x,z]:P2,[u,v]:P2,lo:number,hi:number) =>
        m.quad([x,lo,z],[u,lo,v],[u,hi,v],[x,hi,z]);
      B.painted.seed=B.terra.seed=-1;
      lip(B.painted,nose,corner,-.012,lower.top-.02);
      lip(B.terra,nose,corner,lower.top-.02,top);
      B.terra.horizontal([nose,corner,outline[7],outline[6],right,left],top);
      lip(B.terra,right,point(-lower.width/2,joint),top-.003,top);
      // Carry mortar across the tread's 1 mm inset at the rear joint.
      B.painted.horizontal([point(toe+.001,joint),right,outline[5],
        point(toe+.001,lower.back)],top-.003);
      B.painted.seed=paintSeed;
      B.terra.seed=claySeed;

      const fill = [point(east+.10,face+.12),point(jog,face+.12),
        point(jog,back-.09),point(east+.10,back-.09)];
      B.painted.horizontal(rim,height,true,undefined,[fill]);
      const soil=height-.065;
      sides(fill,fill.map(()=>soil),fill.length);
      B.coir.horizontal(fill,soil);
    }
    // IMG_2196/2287. Four inset boards, broad rails and a narrow stepped
    // lining. The solid leaf behind the seams hides the white garden wall.
    {
      const base=garden.rise, head=base+garden.doorHeight;
      const leaf=w-.054, panel=leaf-.077;
      const wood=B.timberDark, seed=wood.seed;
      const p=(a:number,c:number,y:number): [number,number,number] => {
        const [x,z]=toWorld(front,a,c);
        return [x,y,z];
      };
      const rails=[[base+.009,base+.124],[base+.67,base+.819],[head-.168,head-.079]];
      fbox(wood,front,-w,w,-.098,-.086,base,head);
      // Use the inset timber profile from IMG_2537. Map each board to
      // its 106 mm grain strip and wrap the edges into a backed V joint.
      for(const [lo,hi] of [[rails[0][1],rails[1][0]],[rails[1][1],rails[2][0]]]){
        const span=hi-lo, v=WALK_FLOOR+THRESHOLD+.10;
        wood.seed=-span;
        for(let i=0;i<4;i++){
          const a=panel*(i*.5-1), b=a+panel*.5;
          const grain=(u:number,t:number): [number,number] =>
            [i%2 ? .106-u : u, v+(i<2 ? t : span-t)];
          const strip=(x:number,c:number,u:number,x1:number,c1:number,u1:number) =>
            wood.quadUV(p(x,c,lo),p(x,c,hi),p(x1,c1,hi),p(x1,c1,lo),
              grain(u,0),grain(u,span),grain(u1,span),grain(u1,0));
          strip(a,-.098,0,a+.005,-.108,.003);
          strip(a+.005,-.108,.003,b-.005,-.108,.103);
          strip(b-.005,-.108,.103,b,-.098,.106);
        }
      }
      wood.seed=seed;
      for(const sign of [-1,1]){
        const stile=(lo:number,hi:number,c:number,h:number) =>
          fbox(wood,front,sign>0?lo:-hi,sign>0?hi:-lo,c,-.097,base,h);
        stile(panel,leaf,-.13,head-.079);
        stile(leaf+.009,w,-.125,head-.046);
        stile(leaf+.017,leaf+.032,-.142,head-.061);
      }
      fbox(wood,front,-w,w,-.125,-.097,head-.046,head);
      fbox(wood,front,-leaf-.032,leaf+.032,-.142,-.097,head-.061,head-.046);
      wood.horizontal(rectRing(front,-leaf-.032,leaf+.032,-.142,-.098),head-.061,false);
      // The lock rail casts a narrow shadow into each panel. Run the
      // grain across the door and ease the two edges towards the inset.
      for(const [lo,hi] of rails){
        const course=(y:number,c:number,y1:number,c1:number) =>
          wood.quadUV(p(-panel,c,y),p(-panel,c1,y1),p(panel,c1,y1),p(panel,c,y),
            [y,0],[y1,0],[y1,2*panel],[y,2*panel]);
        course(lo,-.098,lo,-.124);
        course(lo,-.124,lo+.007,-.130);
        course(lo+.007,-.130,hi-.007,-.130);
        course(hi-.007,-.130,hi,-.124);
        course(hi,-.124,hi,-.098);
      }

      // Negative along is the viewer's right. Lever above a round pull.
      const latch=-leaf+.041, level=base+.81;
      fbox(B.ironB,front,latch-.017,latch+.017,-.141,-.128,level-.126,level+.058);
      fbox(B.ironB,front,latch-.009,latch+.009,-.18,-.139,level-.009,level+.009);
      fbox(B.ironB,front,latch-.012,latch+.079,-.184,-.17,level-.009,level+.009);
      const [x,z]=toWorld(front,latch+.049,-.129);
      const axis=new THREE.Vector3(-front.cx,0,-front.cz);
      const turn=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),axis);
      const pull=latheAt([[.03,0],[.03,.007],[.014,.014],[.013,.03],
        [.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);
      IRON_SMOOTH.push(pull.applyQuaternion(turn).translate(x,level-.091,z));

      for(const a of [-w-garden.frame.width,w])
        fbox(B.painted,front,a,a+garden.frame.width,-.15,.1,0,2.36);
      fbox(B.painted,front,-w,w,-.15,.1,head,2.36);
      B.painted.horizontal(rectRing(front,-w,w,-.15,-.125),head,false);
      // Provisional 55 mm rise. Let the lower course tuck behind the
      // wider upper course so their slightly different arcs stay closed.
      const course=(width:number,depth:number,lo:number,hi:number,top:boolean) => {
        const section=(i:number) => {
          const a=width*(i/8-1), rise=.0275*(1+Math.cos(Math.PI*a/width));
          const p=(c:number,y:number): [number,number,number] => {
            const [x,z]=toWorld(front,a,c);
            return [x,y+rise,z];
          };
          return [p(depth-.06,hi),p(-depth,hi),p(-depth,lo),p(depth-.06,lo)];
        };
        let left=section(0);
        B.painted.quad(left[0],left[1],left[2],left[3]);
        for(let i=1;i<=16;i++){
          const right=section(i);
          for(let j=top?0:1;j<4;j++){
            const next=(j+1)%4;
            B.painted.quad(left[j],right[j],right[next],left[next]);
          }
          left=right;
        }
        B.painted.quad(left[3],left[2],left[1],left[0]);
      };
      course(garden.frame.copingHalfWidth-.027,.177,2.30,2.346,false);
      course(garden.frame.copingHalfWidth,.205,2.34,2.395,true);
    }
    const gardenWall=walls.walls.find(w=>w.id==="cervantes-north-garden-wall-west")!;
    const [end,start]=gardenWall.points as P2[];
    const wallFrame=frameFrom(start,[end[0]-start[0],end[1]-start[1]]);
    const length=Math.hypot(end[0]-start[0],end[1]-start[1]);
    fbox(B.painted,wallFrame,0,length,-0.11,0.11,0,gardenWall.height+RISE);
    fbox(B.painted,wallFrame,0,length,-0.14,0.14,gardenWall.height+RISE,gardenWall.height+RISE+0.065);
    for(const a of [0.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])
      climbers.push({p:toWorld(wallFrame,a,-0.13),q:toWorld(wallFrame,a+2.12,-0.13),
        n:[-wallFrame.cx,-wallFrame.cz],top:2.75,base:1.25});
    // IMG_2355: one transverse casting, shaded in the ramp surface.
    // IMG_2328: two inset pebbled lids in neighbouring tile bays.
    for(const c of [-.535,-.175]){
      fbox(B.ironB,RAMP,-1.015,-.665,c-.175,c+.175,0,.004);
      fbox(aggregate,RAMP,-1.004,-.676,c-.164,c+.164,.004,.006);
    }
    RISERS.forEach((s,i)=>{
      const h = RISE*(i+1)/RISERS.length;
      // IMG_2286. Meet the tiled top in world.ts exactly. A second top
      // face here would flicker, and lowering the sides left a daylight slit.
      const [a,b,c,d] = rectRing(RAMP,s,RISERS[i+1]??RUN,.02,.78);
      const side = (p:P2,q:P2,base=0) => B.painted.quad(
        [p[0],base,p[1]], [q[0],base,q[1]], [q[0],h,q[1]], [p[0],h,p[1]], 0, base);
      side(b,a);
      side(d,c);
      side(a,d,RISE*i/RISERS.length);
      if (i===RISERS.length-1) side(c,b);
      fbox(aggregate,RAMP,s-0.016,s+0.095,0.01,0.78,h-0.043,h+0.004);
    });
  }
  buildSouth(B,M,group,signs,climbers);
  // 3. Calle Miguel covered passage.
  const Mg = MIGUEL;
  const mt = 6.05;
  fbox(B.stucco, Mg, MIGUEL_START, MIGUEL_LEN, -MIGUEL_HW - 0.3, -MIGUEL_HW, 0, mt);
  fbox(B.stucco, Mg, MIGUEL_START, MIGUEL_LEN, MIGUEL_HW, MIGUEL_HW + 0.3, 0, mt);
  fbox(B.painted, Mg, MIGUEL_START, MIGUEL_LEN, -MIGUEL_HW, MIGUEL_HW, MIGUEL_CEIL, MIGUEL_CEIL + 0.25);
  fbox(B.stucco, Mg, MIGUEL_START, MIGUEL_LEN, -MIGUEL_HW - 0.3, MIGUEL_HW + 0.3, mt - 0.2, mt);
  B.soffit.horizontal(rectRing(Mg,MIGUEL_START,MIGUEL_LEN,-MIGUEL_HW,MIGUEL_HW),MIGUEL_CEIL,false);
  archGeoms.push(archWall(Mg, MIGUEL_START - 0.3, MIGUEL_HW + 0.3, 0, mt, MIGUEL_HW - 0.1, RISE + 1.48, 0.3));
  archGeoms.push(archWall(Mg, MIGUEL_LEN - 0.3, MIGUEL_HW + 0.3, 0, mt, 1.1, RISE + 1.73, 0.3));
  {
    const [x, z] = toWorld(Mg, 3.4, 0);
    pendant(B,Mg,3.4,MIGUEL_CEIL);
    bulbs.push({x,y:MIGUEL_CEIL-0.39,z});
    lanterns.push({ x, y: MIGUEL_CEIL - 0.39, z, hanging: true });
    const p = toWorld(Mg, MIGUEL_START - 0.3, -MIGUEL_HW - 0.3);
    const q = toWorld(Mg, MIGUEL_START - 0.3, MIGUEL_HW + 0.3);
    const dx = q[0] - p[0];
    const dz = q[1] - p[1];
    const len = Math.hypot(dx, dz);
    const d: P2 = [dx / len, dz / len];
    // The entrance faces back down the Miguel axis. Keep the transverse
    // vertex order so the slope faces up, with the ridge over the passage.
    eave(B, { p, q, d, n: [-Mg.ax, -Mg.az], len, H: mt, kind: "lane" });
    const sp = toWorld(Mg, 1.68, MIGUEL_HW - 0.01);
    signs.push({ x: sp[0], y: RISE+1.74, z: sp[1], nx: -Mg.cx, nz: -Mg.cz, text: "CALLE MIGUEL 1 19", w: 1.04 });
    // IMG_2541/2470: paired panelled doors, smaller windows past the doors.
    for (const side of [-1,1]) {
      const box: Box6 = (mb,a,b,c,d,y,h) => fbox(mb,Mg,a,b,
        side*MIGUEL_HW-Math.max(side*c,side*d),side*MIGUEL_HW-Math.min(side*c,side*d),RISE+y,RISE+h);
      box(B.painted,MIGUEL_START,7.1,0,0.045,0,0.14);
      box(B.timberDark,2.24,3.96,0,0.084,0,2.3);
      box(B.painted,2.18,4.02,0,0.26,0,0.095);
      box(B.terra,2.23,3.97,0.08,0.24,0.095,0.11);
      for(const a of [2.33,3.11]){
        box(B.timber,a,a+0.76,0.084,0.11,0.11,2.22);
        for(const [lo,hi] of [[0.2,0.86],[0.97,2.13]]){
          box(B.timberDark,a+0.08,a+0.68,0.11,0.132,lo,hi);
          box(B.timber,a+0.11,a+0.65,0.132,0.145,lo+0.035,hi-0.035);
        }
      }
      for (const a of [3.02,3.16]) box(B.ironB,a,a+0.034,0.11,0.19,0.92,0.98);
      box(B.timberDark,5.13,5.91,0,0.035,1,2.08);
      for(let i=0;i<18;i++) box(B.timber,5.16,5.88,0.035,0.056,1.04+0.055*i,1.08+0.055*i);
      box(B.terra,5.08,5.96,0,0.13,0.96,1);
    }
  }
  // arch and tile canopy at the far end of the inner walk
  {
    const l = LANES.find((x) => x.id === "miguel-inner")!;
    const a = l.pts[l.pts.length - 2];
    const b = l.pts[l.pts.length - 1];
    const f = frameFrom(a,[b[0]-a[0],b[1]-a[1]]);
    const segLen = Math.hypot(b[0] - a[0], b[1] - a[1]);
    archGeoms.push(archWall(f, segLen - 0.6, 2.6, 0, 3.6, 0.85, RISE + 2.0, 0.35));
    // IMG_2546–48: daylight, pots and greenery at a second covered bay.
    // Exit towards Eva is estimated from the courtyard axis and the pins.
    for (const side of [-1,1]) {
      const bank = (mb: MeshBuilder, a: number,b: number,u: number,v: number,y0:number,y1:number) =>
        fbox(mb,INNER,a,b,side>0?u:-v,side>0?v:-u,RISE+y0,RISE+y1);
      bank(B.painted,-0.36,INNER_LENGTH-0.94,1.27,1.55,0,3.4);
      bank(B.timberDark,1.08,2.58,1.2,1.275,0,2.25);
      for(const start of [1.14,1.85]) {
        for(const [lo,hi] of [[0.12,0.84],[0.95,2.15]]) bank(B.timber,start,start+0.65,1.18,1.2,lo,hi);
        bank(B.ironB,start+0.53,start+0.58,1.13,1.19,0.89,0.95);
      }
      bank(B.painted,1.03,2.63,1.03,1.265,0,0.08);
      const p=toWorld(INNER,INNER_LENGTH-1,side*0.54), q=toWorld(INNER,INNER_LENGTH-1,side*1.7);
      climbers.push({p,q,n:[-INNER.ax,-INNER.az],top:3.28,base:2.48});
    }
    B.soffit.horizontal(rectRing(INNER,-0.35,INNER_LENGTH,-1.27,1.27),MIGUEL_CEIL,false);
    fbox(B.painted,INNER,-0.35,INNER_LENGTH,-1.4,1.4,MIGUEL_CEIL,MIGUEL_CEIL+0.24);
    for (const a of [2.55,7.35]) pendant(B,INNER,a,MIGUEL_CEIL);
    for(const side of [-1,1]){
      const c=1.27*side;
      const lo=Math.min(c,c-side*0.05), hi=Math.max(c,c-side*0.05);
      fbox(B.timberDark,INNER,6.35,7.26,lo,hi,RISE,RISE+2.14);
      for(let j=0;j<3;j++) fbox(B.timber,INNER,6.43,7.18,lo-0.02,hi+0.02,RISE+0.16+j*0.63,RISE+0.71+j*0.63);
    }
    archGeoms.push(archWall(INNER,INNER_LENGTH-1.18,1.55,0,4.0,1.05,RISE+1.68,0.24));
    const p = toWorld(f, segLen - 0.6, 2.6);
    const q = toWorld(f, segLen - 0.6, -2.6);
    const dx = q[0] - p[0];
    const dz = q[1] - p[1];
    const len = Math.hypot(dx, dz);
    const d: P2 = [dx / len, dz / len];
    eave(B, { p, q, d, n: [d[1], -d[0]], len, H: 3.6, kind: "lane" });
  }

  const alongSouth = (x:number,z:number) => {
    const [s,c]=toLocal(RAMP,x,z);
    return s > -0.95 && s < 4.3 && c < 0;
  };
  // 4. Kerbs, garden walls and beds along every lane.
  const inMass = (x: number, z: number) => insideMasses(masses, x, z);
  const inPassage = (x: number, z: number) =>
    inRect(RECTS[1], x, z, 0.35) || inRect(RECTS[2], x, z, 0.35) || inRect(RECTS[3], x, z, 0.35) || inRect(RECTS[0], x, z, 0.1);
  for (const l of LANES) {
    let acc = 0;
    for (let i = 0; i + 1 < l.pts.length; i++) {
      const a = l.pts[i];
      const b = l.pts[i + 1];
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const d: P2 = [(b[0] - a[0]) / len, (b[1] - a[1]) / len];
      for (const side of [-1, 1]) {
        const n: P2 = [-d[1] * side, d[0] * side];
        const stepL = 0.3;
        let runK: number | null = null;
        let runW: number | null = null;
        const flushK = (end: number) => {
          if (runK === null) return;
          const s0 = runK;
          const s1 = end;
          const c0 = a[0] + d[0] * ((s0 + s1) / 2) + n[0] * (l.hw + 0.06);
          const c1 = a[1] + d[1] * ((s0 + s1) / 2) + n[1] * (l.hw + 0.06);
          const y = groundY(c0,c1);
          // The swept planter in buildSouth owns the entire stair-side
          // return, including the short stretch just before the grate.
          if (l.id==="cervantes" && side>0 && (i===2 || (i===1 && s0>len-1.3))) {
            runK=null;
            return;
          }
          // IMG_3173, 2517 and 2688. A rounded low bed end meets the
          // south pier. Provisional dimensions bridge the offset between
          // the lane and the plinth without moving the lane edge.
          if (l.id==="elena-north" && side>0 && Math.abs(s0-23.7)<.01 && s1>s0+1) {
            const point=(s:number,off:number,h:number):[number,number,number] =>
              [a[0]+d[0]*s+n[0]*off,h,a[1]+d[1]*s+n[1]*off];
            const rounded=(s:number) => [
              point(s,.75,0),point(s,.75,.055),point(s,.762,.083),
              point(s,.79,.095),point(s,.87,.095),point(s,.87,0)
            ];
            const square=(s:number) => [
              point(s,.75,0),point(s,.75,.2),point(s,.87,.2),point(s,.87,0)
            ];
            const tip=rounded(s0), neck=rounded(s0+.12);
            const full=square(s0+.74), end=square(s1);
            for(let j=0;j<4;j++) // leave the back open into the return
              B.painted.quad(tip[j],tip[j+1],neck[j+1],neck[j]);
            B.painted.quad(tip[0],tip[5],tip[4],tip[1]);
            B.painted.quad(tip[1],tip[4],tip[3],tip[2]);
            // Both shoulder facets taper to the same square corner.
            // Give each triangle its own normal as the roll dies away.
            B.painted.quad(neck[0],neck[1],full[1],full[0]);
            for(const j of [1,2]) {
              const u=neck[j], v=neck[j+1], apex=full[1];
              const face=normal(u,v,apex);
              const width=Math.hypot(v[0]-u[0],v[1]-u[1],v[2]-u[2]);
              B.painted.tri(B.painted.vertex(u,face,0,0),B.painted.vertex(v,face,width,0),
                B.painted.vertex(apex,face,0,.62));
            }
            B.painted.quad(neck[3],neck[4],full[2],full[1]);
            B.painted.quad(neck[4],neck[5],full[3],full[2]);
            for(let j=0;j<3;j++) B.painted.quad(full[j],full[j+1],end[j+1],end[j]);
            B.painted.quad(end[0],end[1],end[2],end[3]);
            // Bury the rear by 6 mm in the plinth. Share the front
            // vertices with the rim so there are no coincident faces.
            const p=point(s0,1.108,0),q=point(s0,1.108,.095);
            const r=point(s0+.12,1.108,0),t=point(s0+.12,1.108,.095);
            B.painted.quad(tip[5],p,q,tip[4]);
            B.painted.quad(tip[4],q,t,neck[4]);
            B.painted.quad(neck[4],t,r,neck[5]);
            B.painted.quad(q,p,r,t);
            runK=null;
            return;
          }
          // IMG_2456/2458, 2203 and 2538. A low white edging sits
          // below the clipped foliage opposite the east hall. Provisional
          // height and falls. Keep the old footprint and both end profiles.
          if (l.id==="elena-north" && side<0 && Math.abs(s0-19.5)<.01 && s1>24.25) {
            const point=(s:number,off:number,h:number):[number,number,number] =>
              [a[0]+d[0]*s+n[0]*off,h,a[1]+d[1]*s+n[1]*off];
            const rim = [
              [s0,.2,0],[19.68,.2,0],[19.88,.043,.011],
              [24.03,.043,.011],[24.25,.2,0],[s1,.2,0]
            ].map(([s,h,bevel])=>[
              point(s,.75,0),point(s,.75,h-bevel),point(s,.765,h),point(s,.87,h),point(s,.87,0)
            ]);
            for (let j=1;j<rim.length;j++) {
              const left=rim[j-1], right=rim[j];
              for (let k=0;k<4;k++)
                B.painted.quad(left[k],right[k],right[k+1],left[k+1]);
            }
            const start=rim[0], end=rim[rim.length-1];
            const near=point(s0,.765,0), far=point(s1,.765,0);
            B.painted.quad(start[4],near,start[2],start[3]);
            B.painted.quad(near,start[0],start[1],start[2]);
            B.painted.quad(end[0],far,end[2],end[1]);
            B.painted.quad(far,end[4],end[3],end[2]);
            runK=null;
            return;
          }
          // IMG_2196/2265. The east kerb dies into the planted corner
          // before the lamp. Return its low toe inside the rolled bed
          // rim in buildSouth. The last metre of fall is provisional.
          if (l.id==="cervantes" && i===1 && side<0 && Math.abs(s1-12.6)<.01 && s0<11.28) {
            const point=(s:number,off:number,h:number):[number,number,number] =>
              [a[0]+d[0]*s+n[0]*off,h,a[1]+d[1]*s+n[1]*off];
            const sections=[
              [s0,.75,.87,y+.2], [11.28,.75,.87,y+.2], [12.01,.785,.92,.014],
              [12.29,.86,.95,.014], [12.34,.911,.946,.014]
            ].map(([s,u,v,h])=>[point(s,u,0),point(s,v,0),point(s,u,h),point(s,v,h)]);
            const [p,q,r,t]=sections[0];
            B.painted.quad(q,p,r,t);
            for (let j=1;j<sections.length;j++) {
              const [lo,hi,lip,back]=sections[j-1];
              const [next,far,top,rear]=sections[j];
              B.painted.quad(lo,next,top,lip);
              B.painted.quad(far,hi,back,rear);
              B.painted.quad(back,lip,top,rear);
            }
            const [lo,hi,lip,back]=sections[sections.length-1];
            B.painted.quad(lo,hi,back,lip);
            runK=null;
            return;
          }
          if(l.id === "cervantes" && i === 2) {
            const point=(s:number,off:number,h:number):[number,number,number] =>
              [a[0]+d[0]*s+n[0]*off,h,a[1]+d[1]*s+n[1]*off];
            const limits=[s0,...(s0<RUN && s1>RUN?[RUN]:[]),s1];
            for(let j=1;j<limits.length;j++){
              const l=limits[j-1],r=limits[j];
              const yl=0.18+RISE*Math.min(1,l/RUN),yr=0.18+RISE*Math.min(1,r/RUN);
              const u=side>0?0.75:0.87,v=1.62-u;
              B.painted.quad(point(l,u,yl),point(l,v,yl),point(r,v,yr),point(r,u,yr));
              B.painted.quad(point(l,u,0),point(l,u,yl),point(r,u,yr),point(r,u,0));
              B.painted.quad(point(r,v,0),point(r,v,yr),point(l,v,yl),point(l,v,0));
            }
            runK=null;
            return;
          }
          B.painted.obox(c0, c1, d[0], d[1], s1 - s0, 0.12, 0, y + 0.2);
          runK = null;
        };
        const flushW = (end: number) => {
          if (runW === null) return;
          const s0 = runW;
          const s1 = end;
          if (s1 - s0 > 0.5) {
            const o = l.front + 0.13;
            const c0 = a[0] + d[0] * ((s0 + s1) / 2) + n[0] * o;
            const c1 = a[1] + d[1] * ((s0 + s1) / 2) + n[1] * o;
            // IMG_2342/2540. The surveyed west garden wall in buildSouth
            // already closes the end of this ramp segment. The final
            // 0.824 m generated return and both caps cross the plaques.
            const plaqueReturn=i===2 && side<0 && Math.abs(s0-4.2)<.01 && s1===len;
            const undo = l.id==="cervantes" && (plaqueReturn || replaceBeds(c0,c1))
              ? checkpoint([B.stucco.idx,B.painted.idx]) : undefined;
            const h = 1.85;
            B.stucco.obox(c0, c1, d[0], d[1], s1 - s0, 0.26, -0.02, h);
            B.painted.obox(c0, c1, d[0], d[1], s1 - s0 + 0.02, 0.32, h, h + 0.06);
            B.painted.obox(c0, c1, d[0], d[1], s1 - s0, 0.2, h + 0.06, h + 0.12);
            // The projecting coping has no bottom in obox. Looking up
            // at the lamp from the bend exposed a slit along its lip.
            const frame = frameFrom([c0,c1],d);
            const half = (s1-s0)/2;
            const rim = rectRing(frame,-half-.01,half+.01,-.16,.16);
            const bearing = rectRing(frame,-half,half,-.13,.13);
            B.painted.horizontal(rim,h,false,undefined,[bearing]);
            undo?.();
            const pA: P2 = [a[0] + d[0] * s0 + n[0] * l.front, a[1] + d[1] * s0 + n[1] * l.front];
            const pB: P2 = [a[0] + d[0] * s1 + n[0] * l.front, a[1] + d[1] * s1 + n[1] * l.front];
            climbers.push({ p: pA, q: pB, n: [-n[0], -n[1]], top: h + 0.1 });
          }
          runW = null;
        };
        for (let s = 0; s < len; s += stepL) {
          const sm = s + stepL / 2;
          const kx = a[0] + d[0] * sm + n[0] * (l.hw + 0.06);
          const kz = a[1] + d[1] * sm + n[1] * (l.hw + 0.06);
          let kerbOk = !inMass(kx, kz) && !inPassage(kx, kz);
          for (const o of LANES) if (o !== l && laneProject(o, kx, kz).d < o.hw + 0.1) kerbOk = false;
          for (const r of RECTS) if (inRect(r, kx, kz, 0.05)) kerbOk = false;
          if (kx > DECK.x0 && kx < DECK.x1 && kz > DECK.z0 && kz < DECK.z1) kerbOk = false;
          const lawn = l.id === "pool-link" || (l.id === "elena-north" && sm < GATE_S + 8.8);
          const gardenGap = l.id === "cervantes" && side > 0 && Math.abs(toLocal(front,kx,kz)[0]) < 0.72;
          const traced = l === EVA_LANE || l === SOUTH_LANE && (i > 0 || sm > 29.6 || sm < (side > 0 ? 18.6 : 10.0));
          const lawnEdge = l.id === "cervantes" && side < 0 && alongSouth(kx,kz);
          if (gardenGap || lawn || traced || lawnEdge) kerbOk = false;
          const newKerb = l.id === "cervantes" && replaceBeds(kx,kz);
          if (kerbOk && !newKerb && runK === null) runK = s;
          if (!kerbOk || newKerb) flushK(s);
          const wx = a[0] + d[0] * sm + n[0] * (l.front + 0.15);
          const wz = a[1] + d[1] * sm + n[1] * (l.front + 0.15);
          let wallOk = !inMass(wx, wz) && !inPassage(wx, wz) && !onPaving(wx, wz, 0.3);
          for (const o of LANES) if (o !== l && laneProject(o, wx, wz).d < o.front + 0.05) wallOk = false;
          if (Math.hypot(wx + 145.08, wz - 52.69) < 3.3) wallOk = false;
          if (traced || lawnEdge || lawn || (l.id === "elena-north" && side > 0 && sm > 33) ||
              (l.id === "cervantes" && side > 0 && acc + sm > 12.5)) wallOk = false;
          if (wallOk && runW === null) runW = s;
          if (!wallOk) flushW(s);
          // beds between kerb and frontage
          const bo = (l.hw + 0.15 + l.front) / 2;
          const bx = a[0] + d[0] * sm + n[0] * bo;
          const bz = a[1] + d[1] * sm + n[1] * bo;
          const [along,across] = toLocal(RAMP,bx,bz);
          const grass = along > -0.8 && along < 4.2 && across < -0.7 && across > -3;
          if (!grass && kerbOk && !inMass(bx, bz) && !onPaving(bx, bz, 0.1) && Math.round(sm / stepL) % 2 === 0) {
            beds.push({ x: bx, z: bz, nx: n[0], nz: n[1], width: l.front - l.hw - 0.2, lane: l.id, s: acc + sm });
          }
        }
        flushK(len);
        flushW(len);
      }
      acc += len;
    }
  }
  // The surveyed diagonal hedge replaces the east end of this run.
  const westEnd = -175.3;
  B.painted.obox((DECK.x0 + westEnd) / 2, DECK.z1 + 0.1, 1, 0, westEnd - DECK.x0, 0.2, 0, 0.5);

  addElenaRepairs(B);
  addElenaLaneRepairs(B);
  addElenaGrilleClimber(group, M);

  // 5. Meshes.
  const add = (mb: MeshBuilder, mat: THREE.Material, cast = true, name = "") => {
    if (!mb.vertexCount) return;
    const m = new THREE.Mesh(mb.build(), mat);
    m.castShadow = cast;
    m.receiveShadow = true;
    m.name = name;
    group.add(m);
  };
  // IMG_2537: worn whitewash immediately below the clay edge. Rubbing
  // exposes a few patches of the mortar under the most visited doorway.
  add(sill, pilotMaterial({
    key: "elena-sill",
    surface: /* glsl */ `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 axis = uCoverA[0].zw;
  vec2 p = wp.xz-uCoverA[0].xy;
  float wear = vnoise(wp*88.)*.23 + fbm3(wp*vec3(15.,36.,15.));
  float bay = 1.-smoothstep(.12,.49,abs(dot(p,axis)-.255));
  float north = step(0.,dot(p,vec2(-axis.y,axis.x)));
  float chips = smoothstep(.75,.81,wear)*(.1+.9*north*bay);
  s.albedo = mix(vec3(.94,.92,.88)*(.93+.12*wear),vec3(.38,.28,.21),chips);
  s.rough = .76;
  s.height = wear*.001-chips*.002;
  return s;
}`
  }),true,"elena-whitewash");

  // IMG_2520 and 2690: soft warm reflection through dusty glass, with
  // the dark underside of the hood reflected just below its rim.
  add(hallPanes,pilotMaterial({
    key: "elena-pendant-glass", transparent:true, physical:true,
    params:{transparent:true,depthWrite:false,side:THREE.DoubleSide},
    surface: /* glsl */ `
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec3 eye = normalize(cameraPosition-wp);
  float grazing = pow(1.-min(1.,abs(dot(wn,eye))),4.);
  vec3 ray = reflect(-eye,wn);
  vec2 axis = uCoverA[0].zw;
  vec2 lateral = vec2(-axis.y,axis.x);
  vec2 local = wp.xz-uCoverA[0].xy;
  float along = dot(ray.xz,axis);
  float up = max(.001,ray.y);

  // Intersect the reflected ray with the circular iron hood. The same
  // physical radius and height are used in pendant(). Blur the edge
  // slightly for the rough, weathered glass.
  vec2 centre = axis*(${walkway.lantern.along}-uCoverB[0].x);
  vec2 hoodHit = local-centre + ray.xz*((.245-uv.y)/up);
  float hood = 1.-smoothstep(.118,.149,length(hoodHit));

  // Compare the apparent portal width and ceiling height along this
  // direction. Provisional colours approximate limewash and garden sky.
  float run = uCoverB[0].x-sign(along)*dot(local,axis);
  float depth = run/max(.001,abs(along));
  float side = abs(dot(local+ray.xz*depth,lateral));
  float over = wp.y+ray.y*depth-uCoverB[0].z;
  float opening = (1.-smoothstep(-.45,.28,over))
    *(1.-smoothstep(.65,1.12,side/uCoverB[0].y));
  vec3 sky = mix(vec3(.67,.83,.86),vec3(1.,.79,.48),uSkyWarm);
  vec3 plaster = mix(vec3(.70,.60,.44),vec3(.97,.91,.72),abs(along));
  vec3 reflected = mix(plaster,sky,opening);

  vec2 rim = min(uv,vec2(.148,.244)-uv);
  float seal = 1.-smoothstep(.002,.009,min(rim.x,rim.y));
  float dust = .58*fbm3(wp*52.)+.42*vnoise(wp*247.);
  s.albedo = mix(reflected,vec3(.065,.071,.073),.87*hood)*(.64+.64*dust);
  s.alpha = min(.90,.21+.30*dust+.30*grazing+.20*hood+.10*seal);
  s.rough = .12+.24*dust;
  s.clear = .72+.23*seal;
  s.ccRough = .07+.11*dust;
  return s;
}`
  }),false,"elena-pendant-glass");
  add(evaWalls, lime(), true, "eva-whitewash");
  northRoofTanks(B);
  northAlleyCanopy(B);
  const patioStone = northPatios(B);
  // IMG_3169, below the narrow door east of the gate. Pale stones sit
  // separately in the turf. Count, outlines and spacing are provisional.
  // Use the apron finish and keep the lawn and private threshold intact.
  patioStone.seed = 3170;
  for (const [distance,width,depth] of [
    [.62,.46,.34], [1.10,.42,.32],
    [1.59,.45,.33], [2.11,.40,.31],
  ]) {
    const outline = [[-.46,-.34],[-.21,-.50],[.39,-.46],[.50,.17],
      [.28,.47],[-.33,.50],[-.50,.17]];
    patioStone.horizontal(outline.map(([u,v]) =>
      toWorld(GATE,-distance-v*depth,lawnDoorCentre+u*width)),.005);
  }
  add(patioStone, northPatioStone(), true, "north-pool-north-patios");
  // In the original model the stripe repeat is 1.2 m per four pairs.
  // Use fabric UVs to carry the stripes round the valance fold.
  add(northPoolShade(B,true), pilotMaterial({
    key:"np-awning-blue-stripes",
    params:{side:THREE.DoubleSide},
    surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float t = uv.x/.30;
  float w = clamp(fwidth(t),.015,.5);
  float stripe = smoothstep(.25-w,.25+w,abs(fract(t)-.5));
  s.albedo = mix(vec3(.014,.076,.262),vec3(.905,.88,.807),stripe)*(.93+.14*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`,
  }), true, "np-awning-blue-stripes");
  add(northPoolShade(B), pilotMaterial({
    key:"np-awning-grey",
    params:{side:THREE.DoubleSide},
    surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #8e8e8a fabric.
  s.albedo = vec3(.270,.270,.254)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`,
  }), true, "np-awning-grey");
  add(B.stucco, M.stucco, true, "stucco");
  add(B.painted, M.painted, true, "painted");
  add(B.glass, M.glass, false, "glass");
  add(B.timber, M.timber, true, "timber");
  add(B.timberDark, M.timberDark, true, "timberDark");
  add(B.ironG, M.ironGreen, true, "ironG");
  add(B.ironB, M.ironBlack, true, "ironB");
  add(B.terra, M.terracotta, true, "terra");
  add(B.eaveClay, M.pot, true, "eave-course");
  add(B.roof, M.roof, true, "roof");
  add(B.soffit, M.painted, false, "soffit");
  add(B.lantern, M.lanternPane, false, "lantern");
  add(B.pane, M.lanternPane, false, "lantern-panes");
  {
    const bg = new THREE.SphereGeometry(0.032, 12, 8);
    for (const b of bulbs) {
      const m = new THREE.Mesh(bg, M.bulb);
      m.position.set(b.x, b.y, b.z);
      m.scale.set(1, 1.35, 1);
      group.add(m);
    }
  }
  if (IRON_SMOOTH.length) {
    const m = new THREE.Mesh(mergeGeoms(IRON_SMOOTH), M.ironBlack);
    m.castShadow = true;
    m.receiveShadow = true;
    m.name = "lantern-iron";
    group.add(m);
  }
  if (TILE_MOUTHS.length) {
    const m = new THREE.Mesh(mergeGeoms(TILE_MOUTHS), M.terracotta);
    m.castShadow = true;
    m.receiveShadow = true;
    m.name = "tile-mouths";
    group.add(m);
  }
  add(aggregate, M.junctionStone, true, "elena-inserts");
  add(border,lionGlaze(),false,"elena-lion-border");
  add(B.ceramic, M.ceramicBlue, false, "ceramic");
  add(B.awning, M.awning, true, "awnings");
  add(B.shutterG, M.timberGreen, true, "shutters-green");
  add(B.coir, M.coir, false, "doormats");
  add(B.hose, M.hose, true, "hose");
  add(B.rubber, M.rubber, false, "rubber");
  for (const g of archGeoms) {
    const m = new THREE.Mesh(g, paintedArches.has(g) ? M.painted : M.stucco);
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
  }
  {
    // the 24 stain sources nearest the covered walkway and Calle Miguel (the hero corridors)
    const [wx, wz] = toWorld(WALK, WALK_LEN / 2, 0);
    const [mx, mz] = toWorld(MIGUEL, MIGUEL_LEN / 2, 0);
    const d = (s: [number, number, number, number]) => Math.min(Math.hypot(s[0] - wx, s[1] - wz), Math.hypot(s[0] - mx, s[1] - mz));
    const pick = STAINS.slice().sort((a, b) => d(a) - d(b)).slice(0, 24);
    G.uStains.value.forEach((v, i) => (pick[i] ? v.set(pick[i][0], pick[i][1], pick[i][2], pick[i][3]) : v.set(0, 0, 0, 0)));
  }
  return { group, masses, lanterns, climbers, beds, signs, bulbs };
}
