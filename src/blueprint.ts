import { replacedGardenWall } from "./north-pool-frontages";
import {laneBeds,laneOpenings,laneBedRing,laneGrilleRing,lanePaving,lanePavingRing} from "./middle-pool-lane-frontages";
import {entranceBeds,entranceWorld,entrancePathRing} from './entrance-planters';
import {silviaFloor,silviaWallRings,silviaRect} from "./silvia-map";
import {northWestCanopyBlueprint} from "./north-west-canopies";
import {cervantesEastSouthWalls,cervantesEastSouthDoor,cervantesEastSouthPergola,cervantesEastSouthPostRings,inCervantesEastSouthPatios} from "./cervantes-east-south-patios";
import {middleSwAt,middleSwRings,middleSwFlight} from "./middle-pool-sw-gateway";
import {raisedTerraceBlueprint,suppressInRaisedTerraces} from "./raised-terraces";
import {picassoFeatures,picassoRamp,picassoStrip} from "./picasso-service-road";
import { middlePoolNorth, middlePoolNorthRings, middlePoolNorthStepRing } from "./middle-pool-north";
import {evaLawn,evaLawnRings,evaWallRings,suppressInEvaLawn} from "./eva-walled-lawn";
import {evaLane,evaLaneSurfaces,suppressInEvaLane} from "./eva-lane";
import {albertoPassage,albertoRect,suppressInAlbertoPorch} from "./alberto-passage";
import {passageCorridor,SOUTH_POOL_PASSAGE} from "./south-pool-passage";
import jorgeLane from "../data/jorge_lane.json";
import { guillermoPoolWallLines, jorgeBenchSpots, jorgeSide, jorgeWallRuns } from "./jorge-lane";
import {elenaEntry,elenaEntryRing,elenaEntryRings} from "./elena-gated-entry";
import {elenaWalkway,walkwayPoint,walkwayRing} from "./elena-walkway";
import {cervantesNorthPartitions,inCervantesNorthPatios} from "./cervantes-north-patios";
import {elenaEastPatioWalls,elenaEastPergola,elenaEastPergolaPosts,inElenaEastPatios} from "./elena-east-patios";
import { juanGrisPergolas } from "./juan-gris-pergolas";
import { loiraWall } from "./loira-boundary";
import loiraNorthOutlinesData from "../data/loira_north_outlines.json";
import lisaShopNeOutlinesData from "../data/lisa_shop_ne_outlines.json";
import gregorioRestaurant from "../data/gregorio_restaurant.json";
import gregorioSurroundings from "../data/gregorio_surroundings.json";
import {laneWalls,laneWallDoorSpans} from "./lane-walls";
import {cervantesLaneEdges} from "./cervantes-lane-edges";
import {barrakaBarbecueBoat,barrakaSections,barrakaSign} from "./barraka-boardwalk";
import { vergeClumps, vergeRing } from "./beach-verge";
import beachVerge from "../data/beach_verge.json";
import middleSouth from "../data/middle_pool_south_gate.json";
import {middleSouthRings,middleSouthRect,middleSouthAt} from "./middle-pool-south-gate";
import {gardenDoor,gardenStepRings,gardenWallRing,gardenDoorLeaf,gardenPatioRing,gardenBedRing,gardenPlanterRing} from "./cervantes-garden-door";
import {coastalWalls,coastalGate,coastalAccess} from "./coastal-gate";
import { pointInRing } from "./geom";
import {cervantesPatioWalls,cervantesWallOpenings,inCervantesWallReview} from "./cervantes-walls";
import {daliThresholdZones,daliThresholdKerbs,daliParkingApron,daliPrivateEdge,DALI_THRESHOLD_COLORS,daliBayStripeParts} from "./dali-threshold";
import daliStreet from "../data/dali_street.json";
import {doorSills,sillRing,footpathBandRing,footpathParkingApronRing,footpathLawnRing,footpathKerbLine,footpathDrainRing,approachRing,approachKerbLines,inDoorSillReview} from "./door-sills";
import {frontageRegions,frontageBorders,FRONTAGE_COLORS,inReviewedFrontage} from "./frontages";
import {elenaNorthBeds,elenaNorthPlanters,gatewayParts,inElenaNorthReview} from "./elena-north";
import { seaWallSegments } from "./south-pool";
import {paseoWallCovers, paseoWallOutline} from "./paseo-wall";
import paseoWall from "../data/paseo_wall.json";
import seafrontFence from "../data/seafront_fence.json";
import { seafrontFenceRings } from "./seafront-fence";
import { lawnSolidRings } from "./main-pool-lawn";
import { picassoLawnWallRings } from "./picasso-lawn-wall";
import { picassoCarParkPlan } from "./picasso-car-park";
import { picassoServiceFrontagePlan } from "./picasso-service-frontage";
import { picassoBeachLanePlan } from "./picasso-beach-lane";
import { picassoForecourtPlan } from "./picasso-forecourt";
import { picassoWestLawnPlan, picassoWestLawnRings } from "./picasso-west-lawn";
import { inPicassoFrontPatios, picassoFrontPatiosPlan } from "./picasso-front-patios";
import { picassoEntranceRings } from "./picasso-entrance-details";
import { EDGES, FINISHES, groundEdges, groundPlanSolidRings, groundSurfaces } from "./ground-plan";
import elenaNorth from "../data/elena_north.json";
import {middleGatewayFrame,middleGatewayLeaf,middlePoolPlanter,suppressInMiddlePoolReview} from "./middle-pool";
import middlePool from "../data/middle_pool.json";
import { mapLabels, referenceEditor } from "./references";
import { asset } from "./asset";
import { patioWalls as patioWallInventory } from "./patio-walls";
import { pathNetwork } from "./path-network";
import {elenaPavingFor,elenaGridLines} from "./elena-lane-paving";
import { photoLibrary } from "./photo-library";
import kinds from "../data/kinds.json";
import {accessSection,lowerPoolRing,poolAccess} from "./pool-levels";
import type { MapObject, Skeleton, Vec2 } from "./types";

const NS = "http://www.w3.org/2000/svg";
const FLOOR_FILL = ["#d9d2c3", "#fff6d8", "#f4c98a", "#e8946a", "#d0604f"];
const EDITS_KEY = "villacana-map-edits";

/** The fixed vocabulary of object kinds, shared with the checks and the agents. */
const ICONS: Record<string, { r: number; fill: string; edge: string; label: string }> = kinds;
const UNKNOWN = { r: 0.8, fill: "#999", edge: "#333", label: "Object" };

type Edits = { added: MapObject[]; moved: Record<string, Vec2>; removed: string[]; labels: Record<string, string> };

const svg = document.querySelector<SVGSVGElement>("#map")!;
const $ = <T extends HTMLElement>(id: string) => document.querySelector<T>(id)!;

function el<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number>): SVGElementTagNameMap[K] {
  const node = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  return node;
}

function path(ring: Vec2[], holes: Vec2[][] = []): string {
  return [ring, ...holes].map((r) => "M" + r.map((p) => `${p[0]} ${p[1]}`).join("L") + "Z").join("");
}

function loadEdits(): Edits {
  try {
    const saved = JSON.parse(localStorage.getItem(EDITS_KEY) ?? "null") as Edits | null;
    if (saved) return { ...saved, labels: saved.labels ?? {} };
  } catch {
    // Unreadable or unavailable storage: start with no edits.
  }
  return { added: [], moved: {}, removed: [], labels: {} };
}

async function boot(): Promise<void> {
  const skeleton = (await (await fetch(asset("/map/skeleton.json"))).json()) as Skeleton;
  suppressInEvaLawn(skeleton);
  suppressInEvaLane(skeleton);
  suppressInAlbertoPorch(skeleton);
  suppressInMiddlePoolReview(skeleton);
  suppressInRaisedTerraces(skeleton);
  const ground = (await (await fetch(asset("/map/ground.json"))).json()) as Skeleton["cover"];
  const rot = skeleton.viewRotation;

  const world = el("g", { transform: `rotate(${rot})` });
  svg.append(world);

  // Ground: the classified cover, or the aerial photo it was read from.
  const image = (src: string, b: { minX: number; maxX: number; minZ: number; maxZ: number }) =>
    el("image", { href: asset(src), x: b.minX, y: b.minZ, width: b.maxX - b.minX, height: b.maxZ - b.minZ, preserveAspectRatio: "none" });
  const cover = image(skeleton.cover.image, skeleton.cover);
  const photo = image(ground.image, ground);
  photo.style.display = "none";
  world.append(cover, photo);
  const frontages=el("g",{id:"frontage-divisions"});
  for(const r of frontageRegions) {const node=el("path",{d:path(r.ring),fill:FRONTAGE_COLORS[r.kind],"fill-opacity":.85,stroke:r.kind==="lawn"?"#fffdf3":"#786657","stroke-width":.16,"data-frontage-id":r.id});const title=el("title",{});title.textContent=`${r.name} · ${r.trust} · ${r.evidence.join(", ")}`;node.append(title);frontages.append(node);}
  for(const border of frontageBorders)frontages.append(el("path",{d:"M"+border.points.map(p=>p.join(" ")).join("L"),fill:"none",stroke:"#fffdf3","stroke-width":border.width}));
  const patioWalls=el("g",{id:"cervantes-patio-walls"});
  for(const wall of [...cervantesPatioWalls,...cervantesNorthPartitions]) {
    const node=el("path",{d:"M"+wall.points.map(p=>p.join(" ")).join("L"),fill:"none",stroke:"#fffdf5","stroke-width":wall.thickness,"data-wall-id":wall.id});
    const title=el("title",{});title.textContent=`${wall.name}: ${wall.trust}`;node.append(title);patioWalls.append(node);
  }
  for(const opening of cervantesWallOpenings){const node=el("path",{d:path(opening.ring),fill:"none",stroke:"#4c816b","stroke-width":.08,"stroke-dasharray":".25 .15"});const title=el("title",{});title.textContent=`Kept open: ${opening.name}`;node.append(title);patioWalls.append(node);}
  frontages.append(patioWalls);
  const garden=el("g",{id:"cervantes-garden-door"});
  for(const [ring,fill,id] of [[gardenPatioRing,"#c88768",gardenDoor.patio.id],[gardenBedRing,"#62513a",gardenDoor.bed.id],[gardenPlanterRing,"#62513a",gardenDoor.eastPlanter.id],[gardenWallRing,"#fffaf1",gardenDoor.id],...gardenStepRings.map((ring,i)=>[ring,"#a75d43",gardenDoor.id+"-tread-"+(i+1)]),[gardenDoorLeaf,"#65432e",gardenDoor.id+"-closed-door"]] as [Vec2[],string,string][]){
    const node=el("path",{d:path(ring),fill,stroke:"#fffaf1","stroke-width":.07,"data-garden-door-id":id});const title=el("title",{});title.textContent=`${gardenDoor.name}: ${gardenDoor.trust} · ${gardenDoor.evidence.join(", ")}`;node.append(title);garden.append(node);
  }
  frontages.append(garden);
  // Raised terraces (data/raised_terraces.json): floor, retaining faces, untraced ends (dashed), stairs and handrails.
  const terraces=el("g",{id:"raised-terraces"});
  for(const part of [...raisedTerraceBlueprint(),...northWestCanopyBlueprint()]){const node=el("path",{d:part.closed?path(part.points):"M"+part.points.map(p=>p.join(" ")).join("L"),fill:part.fill??"none",stroke:part.stroke??"none","stroke-width":part.width??0,...("dash" in part&&part.dash?{"stroke-dasharray":part.dash}:{}),"data-terrace-id":part.id});const title=el("title",{});title.textContent=part.title;node.append(title);terraces.append(node);}
  frontages.append(terraces);
  // Calle Elena north, traced from the roof photos: beds, patio wall and the arched gateway.
  const elena=el("g",{id:"elena-north"});
  const titled=(node:SVGElement,text:string)=>{const title=el("title",{});title.textContent=text;node.append(title);elena.append(node);};
  const elenaLane=skeleton.boundaryReference!.roads.find(r=>r.id==='elena-north')!;
  const floorGrid=(id:string,origin:number[],road=elenaLane)=>{
    const [a,b]=road.points,l=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/l,uz=(b[1]-a[1])/l,pitch=road.width/3;
    const pattern=el('pattern',{id,patternUnits:'userSpaceOnUse',width:pitch,height:pitch,patternTransform:`matrix(${ux} ${uz} ${-uz} ${ux} ${origin[0]+uz*road.width/2} ${origin[1]-ux*road.width/2})`});
    pattern.append(el('rect',{width:pitch,height:pitch,fill:'#ba8062'}),el('path',{d:`M0 ${pitch}V0H${pitch}`,fill:'none',stroke:'#c8b9a3','stroke-width':.014}));elena.append(pattern);return `url(#${id})`;
  };
  const southLane=skeleton.boundaryReference!.roads.find(r=>r.id==='elena-south')!;
  const southSpur=frontages.querySelector('[data-frontage-id="cervantes-lawn-door-path"]');
  southSpur?.setAttribute('fill',floorGrid('elena-south-spur-grid',southLane.points[0],southLane));southSpur?.setAttribute('fill-opacity','1');
  titled(el('path',{d:path(elenaNorth.frontPatioFloor.ring as Vec2[]),fill:floorGrid('elena-first-patio-grid',elenaNorth.frontPatioFloor.ring[0]),'data-elena-id':elenaNorth.frontPatioFloor.id}),`${elenaNorth.frontPatioFloor.name}: ${elenaNorth.frontPatioFloor.trust}`);
  for(const bed of elenaNorthBeds)titled(el("path",{d:path(bed.ring),fill:"#405b3d",stroke:"#fffdf5","stroke-width":.14,"data-elena-id":bed.id}),`${bed.name}: ${bed.trust} · ${bed.evidence.join(", ")}`);
  for(const box of elenaNorthPlanters)titled(el("path",{d:path(box.ring),fill:"#fffdf5",stroke:"#8a8172","stroke-width":.06,"data-elena-id":box.id}),`${box.name}: ${box.trust}`);
  for(const wall of elenaNorth.walls)titled(el("path",{d:"M"+wall.points.map(p=>p.join(" ")).join("L"),fill:"none",stroke:"#fffdf5","stroke-width":wall.thickness,"data-elena-id":wall.id}),`${wall.name}: ${wall.trust}`);
  const gate=gatewayParts();
  for(const part of [gate.west,gate.east])titled(el("path",{d:"M"+part.map(p=>p.join(" ")).join("L"),fill:"none",stroke:"#fffdf5","stroke-width":elenaNorth.gateway.thickness,"data-elena-id":elenaNorth.gateway.id}),`${elenaNorth.gateway.name}: ${elenaNorth.gateway.trust}`);
  titled(el("path",{d:path(elenaEntryRing),fill:"#b46b48",stroke:"#d1b595","stroke-width":.06}),`${elenaEntry.name}: ${elenaEntry.trust}`);
  for(const ring of elenaEntryRings())titled(el("path",{d:path(ring),fill:"#202622"}),`${elenaEntry.name}: closed private paired gates · ${elenaEntry.evidence.join(", ")}`);
  {const w=elenaWalkway,l=w.level,hw=w.frame.halfWidth,top=l.risers[l.risers.length-1],P=walkwayPoint,wt=`${w.name}: ${w.trust}`;
   titled(el("path",{d:path(walkwayRing()),fill:"#b46b48","fill-opacity":.6,"data-elena-walkway-id":w.id}),wt);
   titled(el("path",{d:path([P(0,-hw),P(top,-hw),P(top,l.stepAcross[1]),P(0,l.stepAcross[1])]),fill:"#efe3cc",stroke:"#fffdf5","stroke-width":.04,"data-elena-walkway-id":w.id}),`${w.name}: three steps, estimated`);
   titled(el("path",{d:path([P(0,l.rampAcross[0]),P(l.rampLength,l.rampAcross[0]),P(l.rampLength,hw),P(0,hw)]),fill:"#9a3f38","data-elena-walkway-id":w.id}),`${w.name}: red studded ramp, estimated`);
   titled(el("path",{d:path([P(w.pebbleMat.along[0],w.pebbleMat.across[0]),P(w.pebbleMat.along[1],w.pebbleMat.across[0]),P(w.pebbleMat.along[1],w.pebbleMat.across[1]),P(w.pebbleMat.along[0],w.pebbleMat.across[1])]),fill:"#5d5a52","data-elena-walkway-id":w.id}),`${w.name}: pebble mat, position estimated`);}
  titled(el("path",{d:path(elenaNorth.gardenPath.ring as Vec2[]),fill:floorGrid('elena-spur-grid',elenaLane.points[0]),"data-elena-id":elenaNorth.gardenPath.id}),`${elenaNorth.gardenPath.name}: ${elenaNorth.gardenPath.trust}`);
  for(const w of elenaNorth.walls) for(const d of w.doors) {
    const [a,b]=w.points, len=Math.hypot(b[0]-a[0],b[1]-a[1]), ux=(b[0]-a[0])/len, uz=(b[1]-a[1])/len;
    titled(el("path",{d:`M${d.at[0]-ux*d.width/2} ${d.at[1]-uz*d.width/2}L${d.at[0]+ux*d.width/2} ${d.at[1]+uz*d.width/2}`,stroke:"#6b4126","stroke-width":w.thickness+.04}),"Closed timber garden door");
  }
  frontages.append(elena);
  // Issue #38: the photographed enclosure of the patios behind the Elena garden wall, and the pergola inside.
  const eastPatios=el("g",{id:"elena-east-patios"});
  const etitled=(node:SVGElement,text:string)=>{const title=el("title",{});title.textContent=text;node.append(title);eastPatios.append(node);};
  etitled(el("path",{d:path(elenaEastPergola.ring),fill:"none",stroke:"#6b4126","stroke-width":.1,"stroke-dasharray":".3 .15","data-elena-east-id":elenaEastPergola.id}),`${elenaEastPergola.name}: ${elenaEastPergola.trust} · ${elenaEastPergola.evidence.join(", ")}`);
  for(const ring of elenaEastPergolaPosts())etitled(el("path",{d:path(ring),fill:"#6b4126","data-elena-east-id":elenaEastPergola.id}),`${elenaEastPergola.name}: post (estimated)`);
  for(const wall of cervantesEastSouthWalls)etitled(el("path",{d:"M"+wall.points.map(p=>p.join(" ")).join("L"),fill:"none",stroke:"#fffdf5","stroke-width":wall.thickness,"data-cervantes-east-south-id":wall.id}),`${wall.name}: ${wall.trust} · ${wall.evidence.join(", ")}`);
  etitled(el("path",{d:path(cervantesEastSouthPergola.ring),fill:"#b7a77c","fill-opacity":.45,stroke:"#6b4126","stroke-width":.1,"data-cervantes-east-south-id":cervantesEastSouthPergola.id}),`${cervantesEastSouthPergola.name}: ${cervantesEastSouthPergola.trust}`);
  for(const ring of cervantesEastSouthPostRings())etitled(el("path",{d:path(ring),fill:"#6b4126","data-cervantes-east-south-id":cervantesEastSouthPergola.id}),"Pergola post (estimated)");
  etitled(el("circle",{cx:cervantesEastSouthDoor.at[0],cy:cervantesEastSouthDoor.at[1],r:.23,fill:"#62432d","data-cervantes-east-south-id":cervantesEastSouthDoor.id}),`${cervantesEastSouthDoor.name}: ${cervantesEastSouthDoor.trust}`);
  for(const wall of elenaEastPatioWalls)etitled(el("path",{d:"M"+wall.points.map(p=>p.join(" ")).join("L"),fill:"none",stroke:"#fffdf5","stroke-width":wall.thickness,"data-elena-east-id":wall.id}),`${wall.name}: ${wall.trust} · ${wall.evidence.join(", ")}`);
  frontages.append(eastPatios);
  // Garden and patio walls along Calle Elena and Calle Jorge (data/lane_walls.json), with their closed doors.
  const laneWallGroup=el("g",{id:"lane-walls"});
  for(const wall of laneWalls){
    const node=el("path",{d:"M"+wall.points.map(p=>p.join(" ")).join("L"),fill:"none",stroke:"#fffdf5","stroke-width":wall.thickness,"stroke-linejoin":"round","data-lane-wall-id":wall.id});
    const title=el("title",{});title.textContent=`${wall.name}: ${wall.basis}${wall.evidence.length?" · "+wall.evidence.join(", "):""}`;node.append(title);laneWallGroup.append(node);
    for(const span of laneWallDoorSpans(wall)){const door=el("circle",{cx:span.door.at[0],cy:span.door.at[1],r:span.door.width/2.2,fill:"#5a3420","data-lane-wall-id":span.door.id});const dt=el("title",{});dt.textContent=`${wall.name}: closed door`;door.append(dt);laneWallGroup.append(door);}
  }
  const loira = el("path", { d: "M" + loiraWall.points.map(p => p.join(" ")).join("L"), fill: "none",
    stroke: "#fffdf5", "stroke-width": loiraWall.thickness, "stroke-linejoin": "round", "data-lane-wall-id": loiraWall.id });
  const loiraTitle = el("title", {});
  loiraTitle.textContent = loiraWall.name + " · " + loiraWall.trust;
  loira.append(loiraTitle);
  laneWallGroup.append(loira);
  for (const opening of loiraWall.windows) {
    const a = loiraWall.points[opening.segment], b = loiraWall.points[opening.segment + 1];
    const fraction = opening.along / Math.hypot(b[0] - a[0], b[1] - a[1]);
    const marker = el("circle", { cx: a[0] + (b[0] - a[0]) * fraction, cy: a[1] + (b[1] - a[1]) * fraction,
      r: 0.45, fill: "#302e2c", "data-loira-window": opening.id });
    const title = el("title", {});
    title.textContent = "Estimated Loira wall opening · " + opening.evidence.join(", ");
    marker.append(title);
    laneWallGroup.append(marker);
  }

  for (const pergola of juanGrisPergolas) {
    const node = el("path", { d: path(pergola.ring), fill: "#50403a", "fill-opacity": 0.25,
      stroke: "#50403a", "stroke-width": 0.1, "data-juan-gris-pergola": pergola.id });
    const title = el("title", {});
    title.textContent = pergola.name + " · " + pergola.evidence.join(", ");
    node.append(title);
    laneWallGroup.append(node);
  }
  // Cervantes beds and hedge planters along the lane (data/cervantes_lane_edges.json).
  for(const bed of cervantesLaneEdges){
    const node=el("path",{d:path(bed.ring),fill:bed.kind==="raised"?"#4f6b3c":"#5a4634",stroke:"#fffdf5","stroke-width":bed.wall,"data-cervantes-edge-id":bed.id});
    const title=el("title",{});title.textContent=`${bed.name}: ${bed.basis} · ${bed.evidence.join(", ")}`;node.append(title);laneWallGroup.append(node);
  }
  frontages.append(laneWallGroup);
  // Middle pool, traced from the photos: the east gateway from Calle Eva and the west planter wall.
  const middle=el("g",{id:"middle-pool-features"});
  const mtitled=(node:SVGElement,text:string)=>{const title=el("title",{});title.textContent=text;node.append(title);middle.append(node);};
  const line=(points:Vec2[],stroke:string,width:number,id:string,text:string)=>mtitled(el("path",{d:"M"+points.map(p=>p.join(" ")).join("L"),fill:"none",stroke,"stroke-width":width,"data-middle-id":id}),text);
  mtitled(el("path",{d:path(middlePoolPlanter.ring),fill:"#405b3d",stroke:"#fffdf5","stroke-width":.14,"data-middle-id":middlePoolPlanter.id}),`${middlePoolPlanter.name}: ${middlePoolPlanter.trust} · ${middlePoolPlanter.evidence.join(", ")}`);
  const mg=middleGatewayFrame(),gw=middlePool.gateway,gateText=`${gw.name}: ${gw.trust} · ${gw.evidence.join(", ")}`;
  for(const part of [mg.nw,mg.se])line(part,"#fffdf5",gw.thickness,gw.id,gateText);
  for(const o of [gw.opening[0]-gw.pier.width/2,gw.opening[1]+gw.pier.width/2])line([mg.at(o-gw.pier.width/2),mg.at(o+gw.pier.width/2)],"#fffdf5",gw.pier.depth,gw.id,gateText);
  line(middleGatewayLeaf(),"#1f2a22",.06,gw.id,`${gw.name}: open iron leaf`);
  for(const ring of middleSwRings())mtitled(el("path",{d:path(ring),fill:"#fffdf5","data-middle-id":"middle-pool-sw-gateway"}),"IMG_2333: southwest gateway, estimated placement");
  for(const a of middleSwFlight.risers)line([middleSwAt(a,middleSwFlight.across[0]),middleSwAt(a,middleSwFlight.across[1])],"#aaa18d",.12,"middle-pool-sw-steps","IMG_2333: three stone risers beside the tiled ramp");
  for(const ring of middlePoolNorthRings())mtitled(el("path",{d:path(ring),fill:"#fffdf5",stroke:"#8a8172","stroke-width":.06,"data-middle-id":"middle-pool-north"}),"Photo-backed north cap, brown-door wall and open pergola; extents estimated");
  mtitled(el("path",{d:path(middlePoolNorthStepRing()),fill:"#fff7e7",stroke:"#84766c","stroke-width":.08,"data-middle-id":middlePoolNorth.steps.id}),middlePoolNorth.steps.trust);
  line(middlePoolNorth.pergola.points as Vec2[],"#8a8172",.1,middlePoolNorth.pergola.id,middlePoolNorth.pergola.trust);
  // Calle Eva as photographed: tiled band, aggregate margins, white kerbs, beds and lawn edges (data/eva_lane.json).
  const evaFill={paving:"#c27a5a",margin:"#8f8b84",kerb:"#fffdf5",bed:"#5a4634",lawn:"#6d8a48",planter:"#fffdf5",drain:"#3a1f15"} as const;
  for(const surface of evaLaneSurfaces())mtitled(el("path",{d:path(surface.ring),fill:evaFill[surface.kind],...(surface.kind==="planter"?{stroke:"#8a8172","stroke-width":.04}:{}),"data-eva-lane-id":surface.id}),`${evaLane.name} · ${surface.text}`);
  // CALLE ALBERTO 22 40 porch (IMG_2792) in its registry recess, and its likely passage to the courtyard (inferred, map only).
  {const ap=albertoPassage,W=ap.frame.width,D=ap.frame.depth;
  mtitled(el("path",{d:path(albertoRect(0,W,ap.platform.step.from,D)),fill:"#b4553d",stroke:"#fffdf5","stroke-width":.08,"data-alberto-id":ap.id}),`${ap.name}: ${ap.trust} · ${ap.evidence.join(", ")}`);
  for(const [a0,a1] of [[0,ap.arch.pier],[W-ap.arch.pier,W]])mtitled(el("path",{d:path(albertoRect(a0,a1,-ap.arch.proud,.2)),fill:"#fffdf5","data-alberto-id":ap.id+"-pier"}),ap.name+" · pier");
  mtitled(el("path",{d:"M"+ap.route.points.map(p=>p.join(" ")).join("L"),fill:"none",stroke:"#e08a2c","stroke-width":.9,"stroke-dasharray":"1 .6","data-alberto-id":ap.id+"-route"}),`Inferred: ${ap.route.why}`);}
  for(const ring of evaLawnRings)mtitled(el("path",{d:path(ring),fill:"#668448","data-eva-id":evaLawn.id}),evaLawn.trust);
  for(const ring of evaWallRings())mtitled(el("path",{d:path(ring),fill:"#fffdf5",stroke:"#8a8172","stroke-width":.04,"data-eva-id":evaLawn.id}),evaLawn.trust);
  mtitled(el("path",{d:path(middleSouthRect(...middleSouth.forecourt.along as [number,number],...middleSouth.forecourt.across as [number,number])),fill:"#b2a793","data-middle-id":middleSouth.forecourt.id}),middleSouth.forecourt.trust);
  // A thin line records the estimated hedge fragment without claiming a structural wall.
  line([middleSouthAt(middleSouth.hedge.along[0],middleSouth.hedge.across),middleSouthAt(middleSouth.hedge.along[1],middleSouth.hedge.across)],"#5e7948",.18,middleSouth.hedge.id,middleSouth.hedge.trust);
  const sd=middleSouth.drain;mtitled(el("path",{d:path(middleSouthRect(sd.along-sd.length/2,sd.along+sd.length/2,sd.across-sd.width/2,sd.across+sd.width/2)),fill:"#26342b","data-middle-id":"middle-pool-south-gate-drain"}),"IMG_2334: flush slatted drain");
  mtitled(el("path",{d:path(lanePavingRing()),fill:"#b27d64","data-middle-id":lanePaving.id}),`${lanePaving.name}: ${lanePaving.trust}`);
  for(let column=1;column<lanePaving.columns;column++)line(lanePaving.sections.map(([a,left,right])=>middleSouthAt(a,left+(right-left)*column/lanePaving.columns)),"#c6b59f",.025,`${lanePaving.id}-joint-${column}`,"Three internal grout joints separate four lane-aligned tile columns; placement and tile size estimated");
  for(const ring of middleSouthRings(false))mtitled(el("path",{d:path(ring),fill:"#fffdf5",stroke:"#26342b","stroke-width":.035,"data-middle-id":"middle-pool-south-gate"}),"IMG_2334/2335: open south double gate, planter and wall bench set back past the open leaf; approximate extents");
  frontages.append(middle);
  for(const bed of laneBeds)mtitled(el("path",{d:path(laneBedRing(bed)),fill:"#6d8150",stroke:"#fffdf5","stroke-width":bed.wall,"data-middle-id":bed.id}),`${bed.name}: ${bed.trust}`);
  for(const opening of laneOpenings)mtitled(el("path",{d:path(laneGrilleRing(opening)),fill:"none",stroke:"#303a36","stroke-width":.05,"data-middle-id":opening.id}),`${opening.name}: ${opening.trust}`);
  const picasso=el("g",{id:"picasso-service-road"});
  for(const f of picassoFeatures){const node=el("path",{d:path(picassoStrip(f.points,f.thickness)),fill:f.kind==="plinth"?"#998b71":"#fffdf5","data-picasso-id":f.id});const title=el("title",{});title.textContent=`${f.name}: ${f.trust} · ${f.evidence.join(", ")}`;node.append(title);picasso.append(node);}
  picasso.append(el("path",{d:path(picassoRamp.ring as Vec2[]),fill:"#a49f90","data-picasso-id":picassoRamp.id}));
  frontages.append(picasso);
  world.append(frontages);
  const levels=el("g",{id:"main-pool-levels"});
  levels.append(el("path",{d:path(lowerPoolRing),fill:"#7dcbd1","fill-opacity":0.12,stroke:"#596d78","stroke-width":0.4,"stroke-dasharray":"1 1"}));
  for(const access of poolAccess) {
    levels.append(el("path",{d:"M"+access.points.map(p=>p.join(" ")).join("L"),fill:"none",stroke:access.kind==="steps"?"#fff7e7":"#c78667","stroke-width":access.width}));
    if(access.kind==="steps") for(let i=0;i<=access.count;i++){const {l,r}=accessSection(access,i/access.count);levels.append(el("path",{d:`M${l[0]} ${l[1]}L${r[0]} ${r[1]}`,stroke:"#84766c","stroke-width":0.1}));}
  }
  world.append(levels);

  const seafront = el("g", { id: "seafront-outlines" });
  const seafrontNames = el("g", {});
  if (skeleton.seafront) {
    const sf = skeleton.seafront;
    for (const [area, fill, stroke] of [[sf.sea, "#62b6d1", "#247c9b"], [sf.beach, "#e4cc9b", "#b59868"]] as const) {
      seafront.append(el("path", { d: path(area.ring), fill, stroke, "stroke-width": 0.5 }));
    }
    const line = (points: Vec2[]) => "M" + points.map((p) => `${p[0]} ${p[1]}`).join("L");
    seafront.append(el("path", { d: line(sf.coast), fill: "none", stroke: "#f5ffff", "stroke-width": 1.1 }));
    seafront.append(el("path", { d: line(sf.paseo.points), fill: "none", stroke: "#9c644d", "stroke-width": sf.paseo.width + 0.8, "stroke-linejoin": "round", "stroke-linecap": "round" }));
    seafront.append(el("path", { d: line(sf.paseo.points), fill: "none", stroke: "#dfaa86", "stroke-width": sf.paseo.width, "stroke-linejoin": "round", "stroke-linecap": "round" }));
    seafront.append(el("path", { d: path(sf.restaurant.terrace), fill: "#c4a574", stroke: "#6d5a42", "stroke-width": 0.15 }));
    // The sandstone retaining wall on the paseo's landward side (data/paseo_wall.json).
    const wall = el("path", { id: "paseo-wall", d: path(paseoWallOutline()), fill: "#d2ae72", stroke: "#5e4a2c", "stroke-width": 0.12, "stroke-linejoin": "round" });
    const title = el("title", {}); title.textContent = `${paseoWall.wall.name}: ${paseoWall.wall.trust} · ${paseoWall.wall.evidence.join(", ")}`; wall.append(title);
    seafront.append(wall);
    // The white wall, arched gateway and lawn railings between the big pool and the paseo (data/seafront_fence.json).
    const fence = el("g", { id: "seafront-fence" });
    for (const ring of seafrontFenceRings()) fence.append(el("path", { d: path(ring), fill: "#fffdf3", stroke: "#6d6a5f", "stroke-width": 0.06 }));
    const fenceTitle = el("title", {}); fenceTitle.textContent = `White wall, arched gateway and green bar railings on a sandstone plinth: ${seafrontFence.trust} · ${seafrontFence.evidence.join(", ")}`; fence.append(fenceTitle);
    seafront.append(fence);
    const mainPoolRing = skeleton.pools.find((p) => p.id === "main")?.ring;
    if (mainPoolRing) {
      const lawn = el("g", { id: "main-pool-lawn" });
      for (const ring of lawnSolidRings()) lawn.append(el("path", { d: path(ring), fill: "#f7f4ee", stroke: "#8aa0a6", "stroke-width": 0.04 }));
      const lawnTitle = el("title", {}); lawnTitle.textContent = "Main-pool lawn walls, estimated from the November photos. The pool stays unfenced."; lawn.append(lawnTitle);
      for (const ring of picassoLawnWallRings()) lawn.append(el("path", { d: path(ring), fill: "#f7f4ee", stroke: "#8a8478", "stroke-width": 0.04 }));
      seafront.append(lawn);
    }
    const verge=el("path",{id:"barraka-front-verge",d:path(vergeRing),fill:"#8c9a5b","fill-opacity":.85,stroke:"#5d6b3a","stroke-width":.15});
    const vergeTitle=el("title",{});vergeTitle.textContent=`Grass and planting in front of the gateway and railings: ${beachVerge.trust}`;verge.append(vergeTitle);seafront.append(verge);
    for(const [x,z,r] of vergeClumps) seafront.append(el("circle",{cx:x,cy:z,r,fill:"#4f6b3a",stroke:"#33452a","stroke-width":.1}));
    for(const section of barrakaSections()) seafront.append(el("path",{d:path([section.left,section.right,section.endRight,section.endLeft]),fill:"#80917b",stroke:"#635a47","stroke-width":.1}));
    const planter=el("circle",{id:"barraka-sign-planter-marker",cx:barrakaSign.point[0],cy:barrakaSign.point[1],r:.6,fill:"#a6bc68",stroke:"#455833","stroke-width":.15});
    const planterTitle=el("title",{});planterTitle.textContent=`${barrakaSign.name} · estimated position; marker, not footprint`;planter.append(planterTitle);seafront.append(planter);
    const boat=el("path",{id:"barraka-barbecue-boat",d:path(barrakaBarbecueBoat),fill:"#c8ced2",stroke:"#6d7378","stroke-width":.08});
    const boatTitle=el("title",{});boatTitle.textContent="Sand-filled barbecue boat, estimated ±3 m";boat.append(boatTitle);seafront.append(boat);
  }
  world.append(seafront);
  // The ground plan (docs/SMOOTH_PATHS.md): traced paths, patios and green spaces with their edges.
  const plan = el("g", { id: "ground-plan" });
  for (const b of groundSurfaces) for (const poly of b.polys) {
    const d = poly.map((ring) => path(ring)).join(" ");
    const shape = el("path", { d, fill: FINISHES[b.surface.finish].colour, "fill-rule": "evenodd", stroke: "#8a6a5a", "stroke-width": 0.05 });
    const title = el("title", {}); title.textContent = `${b.surface.name} (${b.surface.finish})`; shape.append(title); plan.append(shape);
  }
  for (const e of groundEdges()) if (!EDGES[e.kind].solid) for (const run of e.runs) plan.append(el("polyline", { points: run.map((p) => p.join(",")).join(" "), fill: "none", stroke: EDGES[e.kind].colour, "stroke-width": e.width }));
  for (const ring of groundPlanSolidRings()) plan.append(el("path", { d: path(ring), fill: "#f4f0e6", stroke: "#6d6a5f", "stroke-width": 0.03 }));
  world.append(plan);

  // Traced open ground: the car park, its bays and planters.
  const areaFill: Record<string, string> = { car_park: "#b9b4ab", planter: "#6ea854" };
  const traced = el("g", {});
  world.append(traced);
  for (const area of skeleton.areas) {
    traced.append(el("path", { d: path(area.ring), fill: areaFill[area.kind] ?? "#ccc", stroke: "#8a8172", "stroke-width": 0.2 }));
  }
  // South of the car park: the hotel's lower wing, the bin yard and the utility row (data/picasso_service_frontage.json), estimated.
  for (const f of picassoBeachLanePlan()) {
    const node = el("path", { d: path(f.ring), fill: f.fill, stroke: "#5d5a52", "stroke-width": 0.05, "data-picasso-frontage": f.id });
    const title = el("title", {}); title.textContent = `${f.name} · estimated (data/picasso_beach_lane.json)`; node.append(title); traced.append(node);
  }
  for (const f of picassoForecourtPlan()) {
    const node = el("path", { d: path(f.ring), fill: f.fill, stroke: "#5d5a52", "stroke-width": 0.05, "data-picasso-frontage": f.id });
    const title = el("title", {}); title.textContent = `${f.name} · estimated (data/picasso_forecourt.json)`; node.append(title); traced.append(node);
  }
  for (const f of picassoServiceFrontagePlan()) {
    const node = el("path", { d: path(f.ring), fill: f.fill, stroke: "#5d5a52", "stroke-width": 0.05, "data-picasso-frontage": f.id });
    const title = el("title", {}); title.textContent = `${f.name} · estimated (data/picasso_service_frontage.json)`; node.append(title); traced.append(node);
  }
  // The main car park's long east wall (data/picasso_car_park.json), estimated from the aerial and IMG_3125/3129.
  for (const ring of picassoCarParkPlan().wall) {
    const wallPath = el("path", { d: path(ring), fill: "#f7f4ee", stroke: "#5d5a52", "stroke-width": 0.06, "data-picasso-car-park": "wall" });
    const title = el("title", {}); title.textContent = "Long white wall between the car park and Calle Pintor Picasso · estimated from the aerial; IMG_3125, IMG_3129"; wallPath.append(title);
    traced.append(wallPath);
  }
  // The raised grass strip beside Calle de Picasso and its retaining wall at the back of the west bays (laser survey; inferred).
  for (const ring of picassoWestLawnPlan()) traced.append(el("path", { d: path(ring), fill: "#9db37a", stroke: "none", "data-picasso-car-park": "west-lawn" }));
  for (const ring of picassoWestLawnRings()) {
    const wallPath = el("path", { d: path(ring), fill: "#f7f4ee", stroke: "#5d5a52", "stroke-width": 0.05, "data-picasso-car-park": "west-lawn-wall" });
    const title = el("title", {}); title.textContent = "Retaining wall under the grass strip beside Calle de Picasso · from the laser survey, inferred (not photographed)"; wallPath.append(title);
    traced.append(wallPath);
  }
  // Marked-out front patio areas along the west side of Calle de Picasso (data/picasso_front_patios.json; Esri aerial + IMG_3196.jpg style, inferred).
  const picassoPatios = picassoFrontPatiosPlan();
  for (const f of picassoPatios.lawns) {
    const node = el("path", { d: path(f.ring), fill: "#a4bb7c", stroke: "#6c804e", "stroke-width": 0.04, "data-picasso-patio": f.id });
    const title = el("title", {}); title.textContent = `${f.name} · inferred from Esri aerial and IMG_3196.jpg`; node.append(title); traced.append(node);
  }
  for (const f of picassoPatios.aprons) {
    const node = el("path", { d: path(f.ring), fill: "#d5a382", stroke: "#9e7156", "stroke-width": 0.04, "data-picasso-patio": f.id });
    const title = el("title", {}); title.textContent = `${f.name} · inferred`; node.append(title); traced.append(node);
  }
  for (const f of picassoPatios.walks) {
    traced.append(el("path", { d: path(f.ring), fill: "#cfa07f", stroke: "none", "data-picasso-patio": f.id }));
  }
  for (const f of picassoPatios.walls) {
    traced.append(el("path", { d: path(f.ring), fill: "#f7f4ee", stroke: "#5d5a52", "stroke-width": 0.05, "data-picasso-patio": f.id }));
  }
  // The gatehouse on the entrance island (Street View Oct 2024, Google 3D; not in the registry).
  { const house = el("path", { d: path(picassoCarParkPlan().gatehouse), fill: "#f7f4ee", stroke: "#5d5a52", "stroke-width": 0.06, "data-picasso-car-park": "gatehouse" });
    const title = el("title", {}); title.textContent = "Gatehouse on the car park's entrance island · Street View Oct 2024, Google 3D (Imagery © Google); about 1.5 m"; house.append(title); traced.append(house); }
  // The gatehouse's wing walls and the CALLE DE PICASSO plinth (data/picasso_entrance_details.json).
  for (const ring of picassoEntranceRings()) traced.append(el("path", { d: path(ring), fill: "#f7f4ee", stroke: "#5d5a52", "stroke-width": 0.05, "data-picasso-car-park": "entrance" }));
  // The security barriers at the north entrance (entry west, exit east), closed: the boom from its pivot to the rest post, and its posts.
  for (const b of picassoCarParkPlan().barriers) {
    const boom = el("polyline", { points: b.boom.map((p) => p.join(",")).join(" "), fill: "none", stroke: "#c3242a", "stroke-width": 0.6, "stroke-linecap": "round", "data-picasso-car-park": "barrier" });
    const title = el("title", {}); title.textContent = `Car-park ${b.id.includes("exit") ? "exit" : "entry"} barrier, closed · IMG_3131, Street View Oct 2024 and Google 3D (Imagery © Google); about 1.5 m`; boom.append(title);
    traced.append(boom);
    for (const [x, z] of b.posts) traced.append(el("circle", { cx: x, cy: z, r: 0.45, fill: "#ffffff", stroke: "#c3242a", "stroke-width": 0.2, "data-picasso-car-park": "barrier-post" }));
  }
  for (const kerb of skeleton.kerbs) {
    traced.append(el("path", { d: "M" + kerb.map((p) => `${p[0]} ${p[1]}`).join("L"), fill: "none", stroke: "#e9e4da", "stroke-width": 0.6 }));
  }
  // Bays are 2.5 m wide and 5 m deep, marked with white lines perpendicular to each row.
  const noseHint: Record<string, Vec2> = { east: [1, 0], west: [-1, 0], north: [0, -1], south: [0, 1] };
  for (const row of skeleton.parkingRows) {
    const [a, b] = row.points;
    const length = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const ux = (b[0] - a[0]) / length, uz = (b[1] - a[1]) / length;
    const [hx, hz] = noseHint[row.nose] ?? [1, 0];
    let nx = uz, nz = -ux;
    if (nx * hx + nz * hz < 0) { nx = -nx; nz = -nz; }
    let d = "";
    for (let s = 0; s <= length + 0.01; s += 2.5) {
      const x = a[0] + ux * s;
      const z = a[1] + uz * s;
      d += `M${x} ${z}L${x + nx * 5} ${z + nz * 5}`;
    }
    traced.append(el("path", { d, fill: "none", stroke: "#f4f1ea", "stroke-width": 0.18 }));
  }

  const boundary = el("g", { id: "boundary-reference" });
  if (skeleton.boundaryReference) {
    const ref = skeleton.boundaryReference;
    for(const ring of ref.parking.bayRings??[ref.parking.ring])boundary.append(el("path", { d: path(ring), fill: "#969a99", stroke: "#f4f0e5", "stroke-width": 0.3 }));
    const line = (points: Vec2[]) => "M" + points.map((p) => `${p[0]} ${p[1]}`).join("L");
    for (const fence of ref.barriers) {
      const node = el("path", { d: line(fence.points), fill: "none", stroke: "#743e36", "stroke-width": 0.9, "stroke-dasharray": "1.5 0.5" });
      const title = el("title", {}); title.textContent = `${fence.name}: solid game boundary`; node.append(title); boundary.append(node);
    }
    const lanterns = el("g", { id: "dali-street-lanterns" });
    for (const [x, z] of daliStreet.lanterns.points) {
      const lamp = el("circle", { cx: x, cy: z, r: 0.35, fill: "#1c1c1c" });
      const title = el("title", {}); title.textContent = `${daliStreet.lanterns.name}: ${daliStreet.lanterns.trust}`; lamp.append(title); lanterns.append(lamp);
    }
    boundary.append(lanterns);
    const bays = ref.parking;
    for (let i = 0; i < bays.bayLine.length - 1; i++) {
      const a = bays.bayLine[i], b = bays.bayLine[i + 1];
      const dx = b[0] - a[0], dz = b[1] - a[1], length = Math.hypot(dx, dz);
      for (let at = 0; at < length; at += bays.spacing) {
        const x = a[0] + dx / length * at, z = a[1] + dz / length * at;
        if (!(bays.bayRings??[bays.ring]).some(ring=>pointInRing(x + dz / length * bays.depth / 2, z - dx / length * bays.depth / 2, ring))) continue;
        for(const [p,q] of daliBayStripeParts([x,z],[x+dz/length*bays.depth,z-dx/length*bays.depth]))
          boundary.append(el("path", { d: `M${p.join(" ")}L${q.join(" ")}`, fill: "none", stroke: "#fff", "stroke-width": 0.15 }));

      }
    }
  }
  const coastal=el("g",{id:"coastal-gate-boundary"});
  for(const wall of coastalWalls)coastal.append(el("path",{d:"M"+wall.points.map(p=>p.join(" ")).join("L"),fill:"none",stroke:"#fffdf3","stroke-width":wall.thickness+.12}));
  coastal.append(el("path",{d:"M"+coastalGate.points.map(p=>p.join(" ")).join("L"),fill:"none",stroke:"#34423b","stroke-width":.35,"stroke-dasharray":".18 .12"}));
  coastal.append(el("path",{d:"M"+coastalAccess.points.map(p=>p.join(" ")).join("L"),fill:"none",stroke:"#286b88","stroke-width":.18,"stroke-dasharray":".5 .4"}));
  boundary.append(coastal);
  world.append(boundary);

  // Streets: a pale band with its name along it.
  const streets = el("g", {});
  const label = (text: string, x: number, z: number, angle: number, fill: string) => {
    const t = el("text", {
      x,
      y: z,
      transform: `rotate(${angle - rot} ${x} ${z})`,
      "font-size": 4.2,
      "font-weight": 700,
      "text-anchor": "middle",
      "dominant-baseline": "middle",
      fill,
      stroke: "#fffdf8",
      "stroke-width": 1.1,
      "paint-order": "stroke",
      "pointer-events": "none",
    });
    t.textContent = text;
    return t;
  };
  const names = el("g", {});
  for (const street of skeleton.streets) {
    if (street.points) {
      const d = "M" + street.points.map((p) => `${p[0]} ${p[1]}`).join("L");
      streets.append(el("path", { d, fill: "none", stroke: skeleton.boundaryReference?.roads.find((r) => r.name === street.name)?.surface === "asphalt" ? "#7f8384" : "#fffdf8", "stroke-opacity": 1, "stroke-width": street.width ?? 2.2, "stroke-linecap": "round", "stroke-linejoin": "round" }));
      const road=skeleton.boundaryReference?.roads.find(r=>r.id===street.id);
      if(road&&elenaPavingFor(road)){
        const fill=streets.lastElementChild!;fill.setAttribute("stroke","#b88169");
        streets.insertBefore(el("path",{d,fill:"none",stroke:elenaPavingFor(road)!.marginColor,"stroke-width":road.width+.12,"stroke-linecap":"round","stroke-linejoin":"round"}),fill);
        for(const points of elenaGridLines(road)){
          const joint=el("path",{d:"M"+points.map(p=>p.join(" ")).join("L"),fill:"none",stroke:"#a6a093","stroke-width":.025,"data-elena-paving":road.id!});
          const title=el("title",{});title.textContent="Three straight tile columns; existing model width and row origin remain estimated.";joint.append(title);streets.append(joint);
        }
      }
      const segmentLengths=street.points.slice(1).map((p,i)=>Math.hypot(p[0]-street.points![i][0],p[1]-street.points![i][1]));
      const total=segmentLengths.reduce((a,b)=>a+b,0);
      const stations=total>50?Array.from({length:Math.ceil(total/45)},(_,i)=>Math.min(total-5,20+i*45)):[total/2];
      for(const station of stations){let along=station;
        for(let i=0;i<segmentLengths.length;i++){if(along>segmentLengths[i]){along-=segmentLengths[i];continue;}
          const a=street.points[i],b=street.points[i+1],t=along/segmentLengths[i];let bearing=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI+rot;if(bearing>90||bearing< -90)bearing+=180;
          const text=label(street.id==="cervantes"?"Calle Cervantes":street.name,a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,bearing,"#233f4b");text.setAttribute("font-size","1.7");text.setAttribute("stroke-width",".55");text.setAttribute("data-street-label",street.id??street.name);names.append(text);break;
        }
      }
      // Full names also remain in the editable reference labels.
    } else if (street.registryPlots?.length) {
      const [x, z] = street.registryPlots[0];
      names.append(label(street.name.replace("Calle ", "C. ") + " ?", x, z, 0, "#b3261e"));
    }
  }
  for (const ramp of skeleton.boundaryReference?.ramps ?? []) {
    const [a,b]=ramp.points;
    const node=el("path",{d:`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`,fill:"none",stroke:"#c48061","stroke-width":ramp.width});
    const title=el("title",{});title.textContent=`${ramp.name}: ${ramp.trust}`;node.append(title);streets.append(node);
    names.append(label("Ramp",(a[0]+b[0])/2,(a[1]+b[1])/2-4,0,"#985339"));
  }
  // Outlines north of Calle Loira and west of Gregorio Restaurante (data/loira_north_outlines.json), plus Gregorio's.
  // Appended before `streets` so Calle Loira's asphalt always draws cleanly on top of northern parcel edges.
  const loiraNorth = el("g", { id: "loira-north-outlines" });
  const lnTitled = (node: SVGElement, text: string) => {
    const title = el("title", {});
    title.textContent = text;
    node.append(title);
    loiraNorth.append(node);
  };
  for (const zone of loiraNorthOutlinesData.zones) {
    lnTitled(
      el("path", {
        d: path(zone.ring as Vec2[]),
        fill: zone.color,
        "fill-opacity": 0.78,
        stroke: "none",
        "data-loira-north-id": zone.id,
      }),
      `${zone.name} · inferred layout outline · ${loiraNorthOutlinesData.trust}`,
    );
  }
  for (const line of loiraNorthOutlinesData.outlineLines) {
    loiraNorth.append(
      el("path", {
        d: "M" + (line.points as Vec2[]).map((p) => p.join(" ")).join("L"),
        fill: "none",
        stroke: line.color,
        "stroke-width": 0.65,
        "stroke-dasharray": "1.6 0.8",
        "data-loira-north-id": line.id,
      }),
    );
  }
  for (const seg of loiraNorthOutlinesData.pitchLines) {
    loiraNorth.append(
      el("path", {
        d: "M" + (seg as Vec2[]).map((p) => p.join(" ")).join("L"),
        fill: "none",
        stroke: "#e6e0d2",
        "stroke-width": 0.25,
      }),
    );
  }
  for (const arena of loiraNorthOutlinesData.arenas) {
    lnTitled(
      el("path", {
        d: path(arena.ring as Vec2[]),
        fill: arena.color,
        "fill-opacity": 0.92,
        stroke: "#fff8eb",
        "stroke-width": 0.45,
        "data-loira-north-id": arena.id,
      }),
      `${arena.name} · OSM equestrian pitch · ${loiraNorthOutlinesData.trust}`,
    );
  }
  for (const road of loiraNorthOutlinesData.roads) {
    const pts = road.points as Vec2[];
    lnTitled(
      el("path", {
        d: "M" + pts.map((p) => p.join(" ")).join("L"),
        fill: "none",
        stroke: road.color,
        "stroke-width": road.width,
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "data-loira-north-id": road.id,
      }),
      `${road.name} · ${loiraNorthOutlinesData.trust}`,
    );
  }
  lnTitled(
    el("path", {
      d: "M" + (gregorioSurroundings.calleDeLaLuz.points as Vec2[]).map((p) => p.join(" ")).join("L"),
      fill: "none",
      stroke: "#7f8384",
      "stroke-width": gregorioSurroundings.calleDeLaLuz.width,
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "data-gregorio-id": gregorioSurroundings.calleDeLaLuz.id,
    }),
    `${gregorioSurroundings.name} · Calle de la Luz`,
  );
  lnTitled(
    el("path", { d: path(gregorioSurroundings.swRaisedLawn.ring as Vec2[]), fill: "#6d834f", "fill-opacity": 0.85, stroke: "#c4b08e", "stroke-width": 0.4, "data-gregorio-id": gregorioSurroundings.swRaisedLawn.id }),
    `${gregorioSurroundings.name}`,
  );
  lnTitled(
    el("path", { d: path(gregorioSurroundings.neLawnIsland.ring as Vec2[]), fill: "#6d834f", "fill-opacity": 0.85, stroke: "#c4b08e", "stroke-width": 0.35, "data-gregorio-id": gregorioSurroundings.neLawnIsland.id }),
    `${gregorioSurroundings.name} · NE lawn island`,
  );
  lnTitled(
    el("path", { d: path(gregorioSurroundings.drivewayForecourt.ring as Vec2[]), fill: "#b4b2ad", "fill-opacity": 0.9, stroke: "#8a8883", "stroke-width": 0.35, "data-gregorio-id": gregorioSurroundings.drivewayForecourt.id }),
    `${gregorioSurroundings.name}`,
  );
  lnTitled(
    el("path", { d: path(gregorioRestaurant.terrace.ring as Vec2[]), fill: "#d5a37e", stroke: "#5b564e", "stroke-width": 0.35, "data-gregorio-id": "gregorio-terrace" }),
    `${gregorioRestaurant.name} · raised terrace`,
  );
  lnTitled(
    el("path", { d: path(gregorioRestaurant.mainBuilding.ring as Vec2[]), fill: "#c76c45", stroke: "#5b564e", "stroke-width": 0.4, "data-gregorio-id": gregorioRestaurant.id }),
    `${gregorioRestaurant.name} · ${gregorioRestaurant.trust}`,
  );
  lnTitled(
    el("path", { d: path(gregorioRestaurant.outbuilding.ring as Vec2[]), fill: "#d7d3cb", stroke: "#5b564e", "stroke-width": 0.35, "data-gregorio-id": gregorioRestaurant.outbuilding.id }),
    `${gregorioRestaurant.name} · rear outbuilding`,
  );
  for (const b of loiraNorthOutlinesData.buildings) {
    lnTitled(
      el("path", {
        d: path(b.ring as Vec2[]),
        fill: b.roofColor,
        "fill-opacity": 0.9,
        stroke: "#4a453e",
        "stroke-width": 0.4,
        "data-loira-north-id": b.id,
      }),
      `${b.name} (${b.parcelId}) · inferred layout outline`,
    );
  }
  for (const pool of loiraNorthOutlinesData.pools) {
    lnTitled(
      el("path", {
        d: path(pool.ring as Vec2[]),
        fill: "#58bfd1",
        stroke: "#e8e3d6",
        "stroke-width": 0.45,
        "data-loira-north-id": pool.id,
      }),
      `${pool.name} (${pool.parcelId}) · Catastro pool outline`,
    );
  }
  world.append(loiraNorth);
  // Outlines in the north-east corner around Lisa Shop, Macdonald Villacana Resort & Calle Fragata (data/lisa_shop_ne_outlines.json).
  const lisaNe = el("g", { id: "lisa-shop-ne-outlines" });
  const neTitled = (node: SVGElement, text: string) => {
    const title = el("title", {});
    title.textContent = text;
    node.append(title);
    lisaNe.append(node);
  };
  for (const zone of lisaShopNeOutlinesData.zones) {
    neTitled(
      el("path", {
        d: path(zone.ring as Vec2[]),
        fill: zone.color,
        "fill-opacity": 0.78,
        stroke: "none",
        "data-lisa-ne-id": zone.id,
      }),
      `${zone.name} · inferred layout outline · ${lisaShopNeOutlinesData.trust}`,
    );
  }
  for (const sz of lisaShopNeOutlinesData.subzones) {
    neTitled(
      el("path", {
        d: path(sz.ring as Vec2[]),
        fill: sz.color,
        "fill-opacity": 0.85,
        stroke: "none",
        "data-lisa-ne-id": sz.id,
      }),
      `${sz.name} · inferred layout outline`,
    );
  }
  for (const line of lisaShopNeOutlinesData.outlineLines) {
    lisaNe.append(
      el("path", {
        d: "M" + (line.points as Vec2[]).map((p) => p.join(" ")).join("L"),
        fill: "none",
        stroke: line.color,
        "stroke-width": 0.65,
        "stroke-dasharray": "1.6 0.8",
        "data-lisa-ne-id": line.id,
      }),
    );
  }
  for (const walk of lisaShopNeOutlinesData.walkways) {
    lisaNe.append(
      el("path", {
        d: "M" + (walk.points as Vec2[]).map((p) => p.join(" ")).join("L"),
        fill: "none",
        stroke: "#d4cbb9",
        "stroke-width": walk.width,
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "data-lisa-ne-id": walk.id,
      }),
    );
  }
  {
    const tc = lisaShopNeOutlinesData.tennisCourt;
    neTitled(
      el("path", {
        d: path(tc.ring as Vec2[]),
        fill: tc.color,
        "fill-opacity": 0.94,
        stroke: "#354b3c",
        "stroke-width": 0.45,
        "data-lisa-ne-id": tc.id,
      }),
      `${tc.name} · OSM tennis pitch · ${lisaShopNeOutlinesData.trust}`,
    );
    lisaNe.append(
      el("path", {
        d: path(tc.innerRing as Vec2[]),
        fill: tc.innerColor,
        "fill-opacity": 0.96,
      }),
    );
    for (const seg of tc.lines) {
      lisaNe.append(
        el("path", {
          d: "M" + (seg as Vec2[]).map((p) => p.join(" ")).join("L"),
          fill: "none",
          stroke: "#f6f4ee",
          "stroke-width": 0.14,
        }),
      );
    }
  }
  for (const road of lisaShopNeOutlinesData.roads) {
    const pts = road.points as Vec2[];
    neTitled(
      el("path", {
        d: "M" + pts.map((p) => p.join(" ")).join("L"),
        fill: "none",
        stroke: road.color,
        "stroke-width": road.width,
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "data-lisa-ne-id": road.id,
      }),
      `${road.name} · ${lisaShopNeOutlinesData.trust}`,
    );
  }
  for (const pool of lisaShopNeOutlinesData.pools) {
    neTitled(
      el("path", {
        d: path(pool.ring as Vec2[]),
        fill: "#4ec0d4",
        stroke: "#e8e3d6",
        "stroke-width": 0.45,
        "data-lisa-ne-id": pool.id,
      }),
      `${pool.name} (${pool.parcelId}) · Catastro pool outline`,
    );
  }
  for (const b of lisaShopNeOutlinesData.buildings as { id: string; name: string; parcelId: string; roofColor: string; ring: number[][]; holes?: number[][][] }[]) {
    neTitled(
      el("path", {
        d: path(b.ring as Vec2[], (b.holes ?? []) as Vec2[][]),
        "fill-rule": "evenodd",
        fill: b.roofColor,
        "fill-opacity": 0.9,
        stroke: "#4a453e",
        "stroke-width": 0.35,
        "data-lisa-ne-id": b.id,
      }),
      `${b.name} (${b.parcelId}) · inferred layout outline`,
    );
  }
  world.append(lisaNe);
  world.append(streets);
  for (const roadLabel of [
    { name: "Calle Nilo", at: [-236.0, -92.0] as Vec2, angle: -90 },
    { name: "Calle Támesis", at: [-274.0, -66.0] as Vec2, angle: -90 },
    { name: "Calle de la Luz", at: [-156.0, -158.0] as Vec2, angle: -90 },
    { name: "Calle Fragata", at: [-108.0, -188.0] as Vec2, angle: -90 },
    { name: "Calle Mesana", at: [-66.0, -177.0] as Vec2, angle: 0 },
    { name: "Calle Trinquete", at: [-100.0, -240.0] as Vec2, angle: 0 },
  ]) {
    const t = label(roadLabel.name, roadLabel.at[0], roadLabel.at[1], roadLabel.angle, "#233f4b");
    t.setAttribute("font-size", "2.4");
    t.setAttribute("stroke-width", "0.7");
    names.append(t);
  }
  for (const placeLabel of [
    ...loiraNorthOutlinesData.labels,
    ...lisaShopNeOutlinesData.labels,
    { id: "label-gregorio", text: "Gregorio Restaurante", at: [-141.0, -90.0] },
  ]) {
    const t = label(placeLabel.text, placeLabel.at[0], placeLabel.at[1], 0, "#3f463d");
    t.setAttribute("font-size", "2.8");
    t.setAttribute("stroke-width", "0.85");
    names.append(t);
  }
  const threshold=el("g",{id:"dali-cervantes-threshold"});
  threshold.append(el("path",{d:path(daliParkingApron),fill:DALI_THRESHOLD_COLORS.bays,"fill-opacity":.35}));
  for(const zone of daliThresholdZones) {
    const node=el("path",{d:path(zone.ring),fill:DALI_THRESHOLD_COLORS[zone.kind],"fill-opacity":zone.kind==="bays"?.55:.95,"data-threshold-id":zone.id});
    const title=el("title",{});title.textContent=`${zone.name} · ${zone.trust} · ${zone.evidence.join(", ")}`;node.append(title);threshold.append(node);
  }
  for(const k of daliThresholdKerbs)threshold.append(el("path",{d:"M"+k.points.map(p=>p.join(" ")).join("L"),fill:"none",stroke:"#fffdf3","stroke-width":k.width}));
  threshold.append(el("path",{d:"M"+daliPrivateEdge.map(p=>p.join(" ")).join("L"),fill:"none",stroke:"#8b5742","stroke-width":.18,"stroke-dasharray":".5 .3"}));
  world.append(threshold);
  // Issue #57: sills at photographed doors, the kerbed Dalí footpath and the south Dalí arch approach.
  const steps=el("g",{id:"door-sills"});
  const stepNode=(d:string,attrs:Record<string,string|number>,text:string)=>{const node=el("path",{d,...attrs});const title=el("title",{});title.textContent=text;node.append(title);steps.append(node);};
  const kerbData=doorSills.footpathKerb,approachData=doorSills.approach;
  stepNode(path(footpathParkingApronRing),{fill:"#7f8384","data-door-sill-id":kerbData.id+"-parking-apron"},kerbData.parkingApron.trust);
  stepNode(path(footpathBandRing),{fill:"#c7977c","data-door-sill-id":kerbData.id},`${kerbData.name}: ${kerbData.trust} · ${kerbData.evidence.join(", ")}`);
  stepNode(path(footpathLawnRing),{fill:"#718658"},kerbData.name+" · grass strip");
  stepNode(path(footpathDrainRing),{fill:"#3b4243"},`${kerbData.drain.name} · ${kerbData.drain.evidence.join(", ")}`);
  stepNode("M"+footpathKerbLine.map(p=>p.join(" ")).join("L"),{fill:"none",stroke:"#fffdf3","stroke-width":kerbData.kerbWidth},kerbData.name+" · white kerb");
  stepNode(path(approachRing),{fill:"#a39b8c",stroke:"#7b7366","stroke-width":.05,"data-door-sill-id":approachData.id},`${approachData.name}: ${approachData.trust} · ${approachData.evidence.join(", ")}`);
  for(const line of approachKerbLines)stepNode("M"+line.map(p=>p.join(" ")).join("L"),{fill:"none",stroke:"#fffdf3","stroke-width":approachData.kerbWidth},approachData.name+" · flared white kerb");
  for(const sill of doorSills.sills)stepNode(path(sillRing(sill)),{fill:sill.tread==="red"?"#a75d43":"#fffdf3",stroke:"#fffdf3","stroke-width":.05,"data-door-sill-id":sill.id},`${sill.name}: ${sill.trust} · ${sill.evidence.join(", ")}`);
  world.append(steps);
  for (const area of skeleton.areas) {
    if (!area.name || (area.kind === "car_park" && skeleton.boundaryReference?.carParks?.length)) continue;
    const cx = area.ring.reduce((sum, p) => sum + p[0], 0) / area.ring.length;
    const cz = area.ring.reduce((sum, p) => sum + p[1], 0) / area.ring.length;
    names.append(label(area.name, cx + 9, cz, 0, "#5d584f"));
  }
  for (const place of skeleton.places) {
    // A question mark means the position was placed by eye and is unconfirmed.
    const sure = place.trust !== "approximate";
    names.append(label(sure ? place.name : `${place.name} ?`, place.at[0], place.at[1], 0, sure ? "#5d584f" : "#b3261e"));
  }
  if (skeleton.boundaryReference) {
    const ref = skeleton.boundaryReference;
    const p = ref.walkAnchor;
    if (ref.carParks?.length) {
      for (const park of ref.carParks) {
        const [x, z] = park.at;
        names.append(label(park.name, park.id === "dali" ? x - 13 : x + 8, z - 7, park.id === "dali" ? 90 : 0, "#4b5351"));
        const [ex, ez] = park.entrance;
        names.append(el("circle", { cx: ex, cy: ez, r: 1.4, fill: "#1c6fd1", stroke: "#fff", "stroke-width": 0.4, "pointer-events": "none" }));
      }
    } else names.append(label("Parking", p[0] + 7, p[1] - 3, 0, "#4b5351"));
    const fence = ref.barriers[0];
    const mid = fence.points[Math.floor(fence.points.length / 2)];
    names.append(label("Fence · game limit", mid[0] - 8, mid[1], 90, "#743e36"));
  }
  for (const pool of skeleton.poolNames) names.append(label(pool.name, pool.at[0], pool.at[1] + 9, 0, "#0b5d86"));

  // Buildings: drawn as white roofs, or coloured by height.
  const roofs: { node: SVGPathElement; floors: number }[] = [];
  for (const b of skeleton.buildings) {
    const node = el("path", { d: path(b.ring, b.holes), "fill-rule": "evenodd", stroke: b.floors===0?"#94654b":"#5b564e", "stroke-width": b.floors===0?.25:.4 });
    node.setAttribute("data-building-id",b.id);if(b.floors===0)node.setAttribute("stroke-dasharray",".8 .4");
    if (b.notStanding) { node.setAttribute("fill", "none"); node.setAttribute("data-not-standing", "1"); } else roofs.push({ node, floors: b.floors }); // issue #41: registry outline only
    world.append(node);
    // Covered walk-throughs: dashed brown if confirmed by a photo, dashed orange if only likely.
    if (b.passage) world.append(el("path", { d: path(b.ring), fill: "#c98463", "fill-opacity": 0.45, stroke: b.passage.trust === "photo" ? "#7a4a2a" : "#e8842b", "stroke-width": 0.5, "stroke-dasharray": "1 0.6" }));
  }
  const paintRoofs = (byHeight: boolean) => {
    for (const { node, floors } of roofs) {
      const yard = floors === 0;
      node.setAttribute("fill", byHeight ? FLOOR_FILL[Math.min(floors, FLOOR_FILL.length - 1)] : yard ? "#d9a887" : "#f7f3ea");
      node.setAttribute("fill-opacity", "1");
    }
  };
  paintRoofs(false);
  const jorge = el("path", { d: path(passageCorridor()), fill: "#c98463", "fill-opacity": 0.72, stroke: "#7a4a2a", "stroke-width": 0.28 });
  jorge.setAttribute("data-passage-id", SOUTH_POOL_PASSAGE.id);
  const jorgeTitle = el("title", {}); jorgeTitle.textContent = `${SOUTH_POOL_PASSAGE.name}: ${SOUTH_POOL_PASSAGE.trust}`;
  jorge.append(jorgeTitle); world.append(jorge);
  for (const item of [...jorgeBenchSpots(), jorgeLane.sign]) {
    const node = el("rect", { x: item.at[0] - 0.7, y: item.at[1] - 0.35, width: 1.4, height: 0.7, fill: "#fffdf8", stroke: "#5c564c", "stroke-width": 0.08, transform: `rotate(${Math.atan2(item.face[0], item.face[1]) * 180 / Math.PI} ${item.at[0]} ${item.at[1]})` });
    const title = el("title", {}); title.textContent = `${jorgeLane.name}: ${jorgeLane.trust}`; node.append(title); world.append(node);
  }
  // Calle Jorge cross-paths, kerbed beds and planter walls (data/jorge_lane.json), in station and offset along the lane.
  {
    const spot = (s: number, d: number) => jorgeSide(s, Math.abs(d), d >= 0 ? "lawn" : "hedge").at;
    const d = (pts: number[][]) => pts.map(([s, o], i) => `${i ? "L" : "M"}${spot(s, o).join(" ")}`).join(" ");
    const titled = (node: SVGElement) => { const title = el("title", {}); title.textContent = `${jorgeLane.name}: ${jorgeLane.trust}`; node.append(title); world.append(node); };
    for (const line of jorgeLane.crossPaths.lines) titled(el("path", { d: d(line.points), fill: "none", stroke: "#c98463", "stroke-width": jorgeLane.crossPaths.edgeHalf * 2, "stroke-linejoin": "round" }));
    for (const bed of jorgeLane.beds) {
      const [s0, s1] = bed.along, [d0, d1] = bed.offset;
      titled(el("path", { d: d([[s0, d0], [s1, d0], [s1, d1], [s0, d1]]) + "Z", fill: "#6f8f55", stroke: "#fffdf8", "stroke-width": 0.1 }));
    }
    const wall = jorgeLane.boundary;
    for (const [a, b] of jorgeWallRuns()) titled(el("path", { d: d([[a, -wall.offset], [b, -wall.offset]]), fill: "none", stroke: "#fffdf8", "stroke-width": wall.thickness }));
    for (const poolWall of guillermoPoolWallLines()) {
      const a = poolWall.points[0], b = poolWall.points[poolWall.points.length - 1];
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / len * poolWall.thickness / 2, nz = (b[0] - a[0]) / len * poolWall.thickness / 2;
      const node = el("path", { d: path([[a[0] + nx, a[1] + nz], [b[0] + nx, b[1] + nz], [b[0] - nx, b[1] - nz], [a[0] - nx, a[1] - nz]]), fill: "#fffdf8", stroke: "#6d6a5f", "stroke-width": 0.06 });
      const title = el("title", {}); title.textContent = `${poolWall.name}: the same line the model builds`; node.append(title); world.append(node);
    }
    const kerb = jorgeLane.kerb;
    titled(el("path", { d: d([[kerb.to, -kerb.offset], [kerb.from, -kerb.offset], [kerb.from, -kerb.returnTo]]), fill: "none", stroke: "#fffdf8", "stroke-width": kerb.width }));
  }
  for (const plant of [jorgeSide(jorgeLane.yucca.along, jorgeLane.yucca.offset, jorgeLane.yucca.side), jorgeSide(jorgeLane.cactus.along, jorgeLane.cactus.offset, jorgeLane.cactus.side), jorgeSide(jorgeLane.olive.along, jorgeLane.olive.offset, jorgeLane.olive.side)]) {
    const node = el("circle", { cx: plant.at[0], cy: plant.at[1], r: 0.45, fill: "#3f6b34" });
    const title = el("title", {}); title.textContent = `${jorgeLane.name}: ${jorgeLane.trust}`; node.append(title); world.append(node);
  }
  const silviaOverlay=el('g',{id:'silvia-main-map',role:'button',tabindex:'0','aria-label':'Walk through the Silvia tunnel (approximate map position)',cursor:'pointer'});
  const silviaTitle=el('title',{});silviaTitle.textContent='Silvia tunnel · approximate position · click to walk';silviaOverlay.append(silviaTitle);
  silviaOverlay.append(el('path',{d:path(silviaFloor),fill:'#cfaa83',stroke:'#a86e38','stroke-width':.2,'stroke-dasharray':'.6 .4'}));
  const apron=lanePaving.apron;const approach=el('path',{d:path(silviaRect(apron.across[0],apron.along[0],apron.across[1],apron.along[1])),fill:'#b78370','data-middle-id':apron.id});const approachTitle=el('title',{});approachTitle.textContent=apron.name+': '+apron.trust;approach.append(approachTitle);silviaOverlay.append(approach);
  silviaOverlay.append(el('path',{d:path(entrancePathRing()),fill:'#cfaa83','data-planter-id':'silvia-exit-path-fragment'}));
  for(const ring of silviaWallRings())silviaOverlay.append(el('path',{d:path(ring),fill:'#fff9e8',stroke:'#60574c','stroke-width':.12}));
  for(const bed of entranceBeds){const ring=bed.ring.map(p=>entranceWorld(bed.frame as 'silvia'|'pool',p as Vec2));const node=el('path',{d:path(ring),fill:'#74805b',stroke:bed.kind==='kerbed-bed'?bed.color:'#74805b','fill-opacity':bed.kind==='kerbed-bed'?1:.25,'stroke-dasharray':bed.kind==='kerbed-bed'?'none':'.2 .2','stroke-width':Math.max(.04,bed.wall),'data-planter-id':bed.id});const title=el('title',{});title.textContent=bed.name+': '+bed.trust;node.append(title);(bed.frame==='silvia'?silviaOverlay:frontages).append(node);}
  const visitSilvia=()=>document.querySelector<HTMLButtonElement>('#visit-silvia')?.click();
  silviaOverlay.addEventListener('click',visitSilvia);silviaOverlay.addEventListener('keydown',event=>{if(event.key==='Enter')visitSilvia();});
  world.append(silviaOverlay);

  // The measured stone decks round the small pools (data/pool_decks.json), the same outline as in 3D.
  for (const p of skeleton.pools) if (p.deck) world.append(el("path", { d: path(p.deck), fill: skeleton.cover.classes.deck, stroke: "#c9bb9c", "stroke-width": 0.08, "data-deck-id": p.id }));
  for (const p of skeleton.pools) {
    world.append(el("path", { d: path(p.ring), fill: "#4fc3e8", stroke: "#f4eede", "stroke-width": 1, "stroke-linejoin": "round" }));
  }

  // Garden walls and gates are generated by rule, not surveyed.
  const walls = el("g", {});
  for (const [x, z] of skeleton.gardenWalls.filter(([x,z])=>!inReviewedFrontage(x,z) && !inCervantesWallReview(x,z) && !inCervantesNorthPatios(x,z) && !inElenaNorthReview(x,z) && !inElenaEastPatios(x,z) && !inCervantesEastSouthPatios(x,z) && !inDoorSillReview(x,z) && !inPicassoFrontPatios(x,z) && !replacedGardenWall(x,z))) walls.append(el("circle", { cx: x, cy: z, r: 0.34, fill: "#fff", stroke: "#8a8172", "stroke-width": 0.1 }));
  for (const [x, z] of skeleton.gardenGates.filter(([x,z])=>!inReviewedFrontage(x,z) && !inCervantesWallReview(x,z) && !inCervantesNorthPatios(x,z) && !inElenaNorthReview(x,z) && !inElenaEastPatios(x,z) && !inCervantesEastSouthPatios(x,z) && !inDoorSillReview(x,z) && !inPicassoFrontPatios(x,z) && !replacedGardenWall(x,z))) walls.append(el("circle", { cx: x, cy: z, r: 0.8, fill: "none", stroke: "#7a4a2a", "stroke-width": 0.3 }));
  // The south lawn's seaward wall and fence: one unbroken line, no gate.
  if (skeleton.seaWall) {
    const line = (points: Vec2[]) => seaWallSegments(points, paseoWallCovers).map(([a, b]) => `M${a[0]} ${a[1]}L${b[0]} ${b[1]}`).join("");
    walls.append(el("path", { d: line(skeleton.seaWall.points), fill: "none", stroke: "#26352c", "stroke-width": 0.9, "stroke-linejoin": "round" }));
    walls.append(el("path", { d: line(skeleton.seaWall.points), fill: "none", stroke: "#fff", "stroke-width": 0.45, "stroke-linejoin": "round" }));
  }
  world.append(walls);

  // Hand-placed objects, with any edits made on this device applied on top.
  const edits = loadEdits();
  const published = new Set(skeleton.props.map((o) => o.id));
  edits.added = edits.added.filter((o) => !published.has(o.id));
  const live = new Map<string, MapObject>();
  for (const o of skeleton.props) if (!edits.removed.includes(o.id)) live.set(o.id, { ...o });
  for (const o of edits.added) live.set(o.id, { ...o });
  for (const [id, [x, z]] of Object.entries(edits.moved)) {
    const o = live.get(id);
    if (o) Object.assign(o, { x, z });
  }

  const objects = el("g", {});
  world.append(objects);
  const nodes = new Map<string, SVGGElement>();
  let editing = false;
  let selected: string | null = null;

  const changeCount = () => edits.added.length + Object.keys(edits.moved).length + edits.removed.length + Object.keys(edits.labels).length;
  const save = () => {
    let persisted = false;
    try {
      localStorage.setItem(EDITS_KEY, JSON.stringify(edits));
      persisted = true;
    } catch {
      // Edits stay for this visit only.
    }
    $("#send").textContent = `Send ${changeCount()} change${changeCount() === 1 ? "" : "s"}`;
    $("#send").hidden = changeCount() === 0;
    $<HTMLButtonElement>("#undo").disabled = changeCount() === 0;
    return persisted;
  };
  const select = (id: string | null) => {
    selected = id;
    for (const [key, node] of nodes) node.querySelector(".ring")!.setAttribute("stroke-opacity", key === id ? "1" : "0");
    $<HTMLButtonElement>("#delete").disabled = !id;
    const o = id ? live.get(id) : null;
    $("#picked").textContent = o ? `${(ICONS[o.kind] ?? UNKNOWN).label} · ${o.note ? o.note + " · " : ""}${o.evidence ?? "no evidence recorded"}` : "Tap the map to add, or drag an object to move it";
  };
  const toWorld = (e: PointerEvent): Vec2 => {
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(world.getScreenCTM()!.inverse());
    return [Math.round(p.x * 100) / 100, Math.round(p.y * 100) / 100];
  };

  const draw = (o: MapObject) => {
    const icon = ICONS[o.kind] ?? UNKNOWN;
    const g = el("g", { transform: `translate(${o.x} ${o.z})` });
    if (o.kind === "palm" || o.kind === "yucca" || o.kind === "bird_of_paradise") {
      // Fronds: a star of leaves.
      for (let i = 0; i < 8; i++) g.append(el("ellipse", { rx: icon.r * 0.22, ry: icon.r * 0.55, cy: -icon.r * 0.5, transform: `rotate(${i * 45})`, fill: icon.fill, stroke: icon.edge, "stroke-width": 0.08 }));
    } else if (o.kind === "sun_lounger") {
      g.append(el("rect", { x: -0.3, y: -0.95, width: 0.6, height: 1.9, rx: 0.1, fill: icon.fill, stroke: icon.edge, "stroke-width": 0.08, transform: `rotate(${-rot})` }));
    } else {
      g.append(el("circle", { r: icon.r, fill: icon.fill, stroke: icon.edge, "stroke-width": Math.max(0.12, icon.r * 0.12) }));
      if (icon.r > 2) g.append(el("circle", { r: icon.r * 0.45, cx: -icon.r * 0.2, cy: -icon.r * 0.2, fill: "#ffffff", "fill-opacity": 0.18 }));
    }
    g.append(el("circle", { class: "ring", r: icon.r + 0.6, fill: "none", stroke: "#1c6fd1", "stroke-width": 0.35, "stroke-opacity": 0 }));
    const title = el("title", {});
    title.textContent = icon.label;
    g.append(title);

    let dragging = false;
    g.addEventListener("pointerdown", (e) => {
      if (!editing) return;
      e.stopPropagation();
      g.setPointerCapture(e.pointerId);
      dragging = true;
      select(o.id);
    });
    g.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      [o.x, o.z] = toWorld(e);
      g.setAttribute("transform", `translate(${o.x} ${o.z})`);
    });
    g.addEventListener("pointerup", (e) => {
      if (!dragging) return;
      e.stopPropagation();
      dragging = false;
      const added = edits.added.find((a) => a.id === o.id);
      if (added) Object.assign(added, { x: o.x, z: o.z });
      else edits.moved[o.id] = [o.x, o.z];
      save();
    });
    nodes.set(o.id, g);
    objects.append(g);
  };
  // Big canopies underneath, small things on top.
  [...live.values()].sort((a, b) => (ICONS[b.kind] ?? UNKNOWN).r - (ICONS[a.kind] ?? UNKNOWN).r).forEach(draw);
  world.append(names);

  objects.style.display="none";$("#objects").setAttribute("aria-pressed","false");
  for(const node of walls.querySelectorAll("circle"))node.setAttribute("display","none");
  let library: Awaited<ReturnType<typeof photoLibrary>> | undefined;
  if (skeleton.seafront) {
    const sf = skeleton.seafront;
    const centreOf = (ring: Vec2[]) => ring.reduce(([x, z], p) => [x + p[0] / ring.length, z + p[1] / ring.length], [0, 0] as Vec2);
    const [rx, rz] = centreOf(sf.restaurant.ring);
    seafrontNames.append(el("path", { d: path(sf.restaurant.ring), fill: "#a68a60", "fill-opacity": 0.55, stroke: "#763e32", "stroke-width": 0.7 }));
    seafrontNames.append(label(sf.restaurant.name, rx, rz, 0, "#763e32"));
    const [vx, vz] = centreOf(sf.viewBounds);
    // Labels stay within the local planning window even though natural outlines
    // continue beyond it. The lower third is the sea, the middle is the beach.
    const turn = (rot * Math.PI) / 180;
    const toMap = (dx: number, dz: number): Vec2 => [vx + dx * Math.cos(turn) + dz * Math.sin(turn), vz - dx * Math.sin(turn) + dz * Math.cos(turn)];
    const [sx, sz] = toMap(0, 55);
    const [bx, bz] = toMap(-10, -2);
    seafrontNames.append(label(sf.sea.name, sx, sz, 0, "#235d72"));
    seafrontNames.append(label(sf.beach.name, bx, bz, 0, "#235d72"));
    const mid = Math.floor(sf.paseo.points.length / 2);
    const [px, pz] = sf.paseo.points[mid];
    seafrontNames.append(label(sf.paseo.name, px, pz - 5, 0, "#864b40"));
    world.append(seafrontNames);
  }


  $("#legend").innerHTML =
    `<div><i style="background:#f7f3ea"></i>House · registry footprint</div><div><i style="background:#d9a887"></i>Enclosure / patio · walls unverified</div>` +
    `<div><i style="background:#b9b4ab"></i>Car park</div><div><i style="background:#4fc3e8"></i>Pool</div><div><i style="background:#6ea854"></i>Lawn</div>` +
    `<div><i style="background:#3a6e3e"></i>Planting (from the aerial)</div><div><i style="background:#b2a088"></i>Stone path</div>` +
    `<div><i style="background:#3f7d45;border-radius:50%"></i>Placed tree or plant</div>` +
    `<div><i style="background:#fff;border-radius:50%"></i>Generated wall · details only</div>` +
    `<div><i style="background:#d6336c;border-radius:50%"></i>Photo camera pin</div><div><i style="background:#4389ae;border-radius:50%"></i>Suggested context · GPS range</div><div><i style="background:#d99b2b;border-radius:50%"></i>Association needs review · unknown range is dashed</div>` +
    `<div><i style="background:#2f9e44;border-radius:50%"></i>Photo you have labelled</div>` +
    `<div><i style="background:#dfaa86"></i>Paseo</div><div><i style="background:#e4cc9b"></i>Beach</div>` +
    `<div><i style="background:#62b6d1"></i>Sea</div><div><i style="background:#a68a60"></i>Barraka Beach</div>` +
    `<div><i style="background:#d9b393"></i>Photo-backed front patio</div><div><i style="background:#bba58b"></i>Door approach</div><div><i style="background:#fffdf3"></i>White lawn edging</div><div><i style="background:#fffdf5"></i>White patio walls · Cervantes test</div><div><i style="background:#405b3d;outline:2px solid #fffdf5"></i>Raised bed · Elena north</div>` +
    `<div><i style="background:#858a88"></i>Dalí parking bays</div><div><i style="background:#718658"></i>Dalí grass strip</div><div><i style="background:#c7977c"></i>Shared house-side footpath</div><div><i style="background:#d8ad91"></i>Tiled Cervantes crossing</div><div><i style="background:#8b5742"></i>Private frontage starts · dashed edge</div><div><i style="background:#743e36"></i>Fence · solid game limit</div>`;

  // The turned bounding box of the area is the default view.
  const a = (rot * Math.PI) / 180;
  const extent = [...skeleton.area, ...(skeleton.seafront?.viewBounds ?? []), ...(skeleton.boundaryReference?.carParks?.flatMap(p=>p.ring) ?? []), ...(skeleton.boundaryReference?.roads.flatMap(r=>r.points) ?? [])];
  const pts = extent.map(([x, z]) => [x * Math.cos(a) - z * Math.sin(a), x * Math.sin(a) + z * Math.cos(a)]);
  const home = {
    x: Math.min(...pts.map((p) => p[0])),
    y: Math.min(...pts.map((p) => p[1])),
    w: Math.max(...pts.map((p) => p[0])) - Math.min(...pts.map((p) => p[0])),
    h: Math.max(...pts.map((p) => p[1])) - Math.min(...pts.map((p) => p[1])),
  };
  // Leave room for the controls and names at the northern/southern edges.
  const padding=home.h*0.15;home.x-=padding;home.y-=padding;home.w+=padding*2;home.h+=padding*2;
  const view = { ...home };
  let rotation=rot;
  const apply = () => {
    svg.setAttribute("viewBox", `${view.x} ${view.y} ${view.w} ${view.h}`);
    world.setAttribute("transform",`rotate(${rotation})`);
    $("#map-bearing").textContent=`${Math.round(rotation)}°`;
  };
  apply();
  $("#map-frontages").addEventListener("click",()=>{
    rotation=rot;
    const points=[...frontageRegions,...daliThresholdZones].flatMap(r=>r.ring).map(([x,z])=>[x*Math.cos(a)-z*Math.sin(a),x*Math.sin(a)+z*Math.cos(a)]);
    const minX=Math.min(...points.map(p=>p[0])),maxX=Math.max(...points.map(p=>p[0])),minY=Math.min(...points.map(p=>p[1])),maxY=Math.max(...points.map(p=>p[1]));
    const width=Math.max(maxX-minX+10,(maxY-minY+20)*innerWidth/innerHeight),height=width*innerHeight/innerWidth;
    view.x=(minX+maxX-width)/2;view.y=(minY+maxY-height)/2;view.w=width;view.h=height;apply();
  });

  const scale = () => Math.max(view.w / svg.clientWidth, view.h / svg.clientHeight);
  const zoomAt = (cx: number, cy: number, factor: number) => {
    const anchor=new DOMPoint(cx,cy).matrixTransform(svg.getScreenCTM()!.inverse());
    const fx=(anchor.x-view.x)/view.w, fy=(anchor.y-view.y)/view.h;
    const w = Math.min(Math.max(view.w * factor, 12), home.w * 2);
    const h = (w * view.h) / view.w;
    view.x += (view.w - w) * fx;
    view.y += (view.h - h) * fy;
    view.w = w;
    view.h = h;
    apply();
  };

  const rotateBy=(degrees:number)=>{
    const delta=degrees*Math.PI/180,cx=view.x+view.w/2,cy=view.y+view.h/2;
    view.x=cx*Math.cos(delta)-cy*Math.sin(delta)-view.w/2;
    view.y=cx*Math.sin(delta)+cy*Math.cos(delta)-view.h/2;
    rotation=((rotation+degrees)%360+360)%360;apply();
  };
  $("#map-zoom-in").addEventListener("click",()=>zoomAt(innerWidth/2,innerHeight/2,1/1.3));
  $("#map-zoom-out").addEventListener("click",()=>zoomAt(innerWidth/2,innerHeight/2,1.3));
  $("#map-left").addEventListener("click",()=>rotateBy(-15));
  $("#map-right").addEventListener("click",()=>rotateBy(15));
  $("#map-north").addEventListener("click",()=>rotateBy(-rotation));
  // Screen-sized labels remain readable at every zoom and rotation.
  names.querySelectorAll("text").forEach(t=>t.style.display="none");
  seafrontNames.querySelectorAll("text").forEach(t=>t.style.display="none");
  let scorecardGrid: { x0: number; z0: number; step: number; nx: number; nz: number; rows: string[]; areas: string[] } | null = null;
  const mapCurrentArea = () => {
    const ctm = world.getScreenCTM();
    if (!scorecardGrid || !ctm) return new URLSearchParams(location.search).get("area") ?? "";
    const p = new DOMPoint(innerWidth / 2, innerHeight / 2).matrixTransform(ctm.inverse());
    const i = Math.floor((p.x - scorecardGrid.x0) / scorecardGrid.step), k = Math.floor((p.y - scorecardGrid.z0) / scorecardGrid.step);
    const code = i >= 0 && i < scorecardGrid.nx && k >= 0 && k < scorecardGrid.nz ? scorecardGrid.rows[k]?.[i] : ".";
    const id = !code || code === "." ? "" : scorecardGrid.areas[code.charCodeAt(0) - 97] ?? "";
    return id === "whole-resort" ? "" : id;
  };
  const references=referenceEditor({surface:svg,labels:mapLabels(skeleton),enabled:()=>!document.querySelector<HTMLElement>("#map-page")?.hidden,
    mode:"map",
    currentArea:mapCurrentArea,
    onFocusSpot:(at,look)=>{
      const points = look ? [at, look] : [at];
      const theta = rotation * Math.PI / 180;
      const ps = points.map(([x, z]) => [x * Math.cos(theta) - z * Math.sin(theta), x * Math.sin(theta) + z * Math.cos(theta)]);
      const minX = Math.min(...ps.map(p => p[0])), maxX = Math.max(...ps.map(p => p[0])), minY = Math.min(...ps.map(p => p[1])), maxY = Math.max(...ps.map(p => p[1]));
      const availableW = innerWidth > 760 ? innerWidth - 375 : innerWidth;
      const availableH = innerHeight * (innerWidth > 760 ? 0.72 : 0.45);
      const unit = Math.max((maxX - minX + 35) / availableW, (maxY - minY + 35) / availableH);
      view.w = innerWidth * unit; view.h = innerHeight * unit;
      view.x = (minX + maxX) / 2 - availableW * unit / 2; view.y = (minY + maxY) / 2 - innerHeight * 0.42 * unit;
      apply();
    },
    project:(x,z)=>{const p=new DOMPoint(x,z).matrixTransform(world.getScreenCTM()!);return {x:p.x,y:p.y,visible:p.x>0&&p.x<(innerWidth>760?innerWidth-375:innerWidth)&&p.y>(innerWidth>760?115:215)&&p.y<(innerWidth>760?innerHeight-150:innerHeight*.52)};},
    unproject:(x,y)=>{const p=new DOMPoint(x,y).matrixTransform(world.getScreenCTM()!.inverse());return [p.x,p.y];},
    onArm:()=>{editing=false;$("#editbar").hidden=true;$("#edit").setAttribute("aria-pressed","false");}
  });
  const updateReferences=()=>{if(svg.clientWidth){references.update();library?.update();}requestAnimationFrame(updateReferences);};updateReferences();
  window.addEventListener("keydown",e=>{
    if(!svg.clientWidth||(e.target as HTMLElement).matches("input,textarea,select")||references.active()||library?.active())return;
    if(e.key==="+"||e.key==="=")zoomAt(innerWidth/2,innerHeight/2,1/1.3);
    if(e.key==="-")zoomAt(innerWidth/2,innerHeight/2,1.3);
    if(e.key.toLowerCase()==="q")rotateBy(-15);if(e.key.toLowerCase()==="e")rotateBy(15);
  });

  // One finger pans, two pinch. A touch that barely moves is a tap.
  const touches = new Map<number, { x: number; y: number }>();
  let travelled = 0;
  svg.addEventListener("pointerdown", (e) => {
    svg.setPointerCapture(e.pointerId);
    touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
    travelled = touches.size === 1 ? 0 : Infinity;
  });
  svg.addEventListener("pointermove", (e) => {
    const prev = touches.get(e.pointerId);
    if (!prev) return;
    travelled += Math.hypot(e.clientX - prev.x, e.clientY - prev.y);
    if (touches.size === 1) {
      const s = scale();
      view.x -= (e.clientX - prev.x) * s;
      view.y -= (e.clientY - prev.y) * s;
      apply();
    } else if (touches.size === 2) {
      const other = [...touches.entries()].find(([id]) => id !== e.pointerId)![1];
      const before = Math.hypot(prev.x - other.x, prev.y - other.y);
      const after = Math.hypot(e.clientX - other.x, e.clientY - other.y);
      if (before > 0 && after > 0) {
        zoomAt((e.clientX + other.x) / 2, (e.clientY + other.y) / 2, before / after);
        const delta=Math.atan2(e.clientY-other.y,e.clientX-other.x)-Math.atan2(prev.y-other.y,prev.x-other.x);
        rotateBy(Math.atan2(Math.sin(delta),Math.cos(delta))*180/Math.PI);
      }
    }
    touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
  });
  svg.addEventListener("pointerup", (e) => {
    if (!touches.delete(e.pointerId) || !editing || travelled > 8 || library?.active()) return;
    // A tap on open map adds the chosen kind of object there.
    const [x, z] = toWorld(e);
    const o: MapObject = { id: `u${Date.now().toString(36)}`, kind: $<HTMLSelectElement>("#kind").value, x, z, evidence: "dave:map" };
    live.set(o.id, o);
    edits.added.push(o);
    draw(o);
    select(o.id);
    save();
  });
  svg.addEventListener("pointercancel", (e) => touches.delete(e.pointerId));
  svg.addEventListener("wheel", (e) => {
    e.preventDefault();
    zoomAt(e.clientX, e.clientY, e.deltaY > 0 ? 1.15 : 1 / 1.15);
  }, { passive: false });

  // Scorecard colours and photo spots (public/scorecard.json, data/photo_requests.json): each area tinted
  // red (photos needed), amber (photos in, checking or building) or green (up to date), and a numbered
  // pin where to stand with a line to what to photograph.
  const spotsLayer = el("g", { id: "photo-spots" });
  let spotsKey: HTMLElement | undefined;
  world.append(spotsLayer);
  const LIGHTS: Record<string, string> = { red: "#c8352b", amber: "#e09a00", green: "#2f8a3e" };
  void fetch(asset("/scorecard.json")).then((r) => r.json()).then((card: { grid: { x0: number; z0: number; step: number; nx: number; nz: number; rows: string[]; areas: string[] };
    areas: { id: string; name: string; light: { colour: string; headline: string; requests: { id: string; at: [number, number]; look: [number, number] | null; ask: string; state: string }[] } }[] }) => {
    const g = card.grid, byId = new Map(card.areas.map((a) => [a.id, a]));
    scorecardGrid = g;
    g.rows.forEach((row, k) => {
      let i = 0;
      while (i < row.length) {
        let j = i; while (j < row.length && row[j] === row[i]) j++;
        const area = row[i] === "." ? undefined : byId.get(g.areas[row.charCodeAt(i) - 97]);
        if (area) {
          const cellRect = el("rect", { x: g.x0 + i * g.step, y: g.z0 + k * g.step, width: (j - i) * g.step + .05, height: g.step + .05, fill: LIGHTS[area.light.colour], "fill-opacity": .42, "data-area": area.id, "data-light": area.light.colour });
          const title = el("title", {}); title.textContent = `${area.name}: ${area.light.headline}`; cellRect.append(title); spotsLayer.append(cellRect);
        }
        i = j;
      }
    });
    // A key in the corner, hidden with the layer.
    const key = document.createElement("div"); key.id = "photo-spots-key";
    key.style.cssText = "position:absolute;left:12px;top:112px;z-index:3;background:#fffdf8f0;border:1px solid #c9bfae;border-radius:10px;padding:6px 10px;font:13px system-ui,sans-serif;display:flex;gap:12px;flex-wrap:wrap;max-width:calc(100% - 24px)";
    for (const [colour, text] of [["red", "Photos needed"], ["amber", "Photos in · checking"], ["green", "Up to date"]]) {
      const item = document.createElement("span"), dot = document.createElement("i");
      dot.style.cssText = `display:inline-block;width:12px;height:12px;border-radius:50%;margin-right:5px;vertical-align:-1px;background:${LIGHTS[colour]}`;
      item.append(dot, text); key.append(item);
    }
    svg.parentElement?.append(key);
    spotsKey = key;
    const whole = byId.get("whole-resort");
    whole?.light.requests.forEach((r, n) => {
      const colour = r.state === "open" ? LIGHTS.red : LIGHTS.amber, [x, z] = r.at, pin = el("g", { "data-request": r.id });
      if (r.look) pin.append(el("path", { d: `M${x} ${z}L${r.look[0]} ${r.look[1]}`, stroke: colour, "stroke-width": 1, "stroke-dasharray": "1.6 .8", fill: "none" }));
      pin.append(el("circle", { cx: x, cy: z, r: 4, fill: colour, stroke: "#fff", "stroke-width": .8 }));
      const number = el("text", { x, y: z, transform: `rotate(${-rot} ${x} ${z})`, "font-size": 4.8, "font-weight": 700, "text-anchor": "middle", "dominant-baseline": "central", fill: "#fff" });
      number.textContent = String(n + 1); pin.append(number);
      const title = el("title", {}); title.textContent = `${n + 1}. ${r.ask} (${r.state === "open" ? "photos needed" : "photos in, waiting for review"})`; pin.append(title);
      spotsLayer.append(pin);
    });
  });

  const toggle = (id: string, onChange: (on: boolean) => void) => {
    const button = $<HTMLButtonElement>(id);
    button.addEventListener("click", () => {
      const on = button.getAttribute("aria-pressed") !== "true";
      button.setAttribute("aria-pressed", String(on));
      onChange(on);
    });
  };
  const show = (node: SVGElement | HTMLElement) => (on: boolean) => (node.style.display = on ? "" : "none");
  // Over the aerial photo, traced ground goes see-through so the two can be compared.
  toggle("#photo", (on) => {
    show(photo)(on);
    traced.setAttribute("opacity", on ? "0.35" : "1");
    frontages.setAttribute("opacity",on?"0.35":"1");
    threshold.setAttribute("opacity",on?"0.35":"1");
    seafront.setAttribute("opacity", on ? "0.4" : "1");
  });
  toggle("#streets", (on) => {
    show(streets)(on);
    show(names)(on);
  });
  toggle("#layout-mode",(on)=>{
    show(objects)(!on);$("#objects").setAttribute("aria-pressed",String(!on));
    for(const node of walls.querySelectorAll("circle"))node.setAttribute("display",on?"none":"");
    for(const {node,floors}of roofs){node.setAttribute("stroke",floors===0?"#94654b":"#5b564e");node.setAttribute("stroke-width",String(floors===0?.25:.4));node.setAttribute("stroke-dasharray",floors===0?".8 .4":"");}
  });
  toggle("#objects", (on) => {
    show(objects)(on);
    show(walls)(on);
  });
  toggle("#photos", (on)=>library?.setVisible(on));
  toggle("#photo-evidence", (on)=>library?.setEvidence(on));
  $("#photo-evidence").setAttribute("aria-pressed","true");
  toggle("#boundary", show(boundary));
  toggle("#seafront", (on) => { show(seafront)(on); show(seafrontNames)(on); });
  toggle("#heights", paintRoofs);
  toggle("#key", (on) => ($("#legend").hidden = !on));
  toggle("#photo-spots-toggle", (on) => { show(spotsLayer)(on); if (spotsKey) spotsKey.hidden = !on; });
  toggle("#edit", (on) => {
    editing = on;
    $("#editbar").hidden = !on;
    select(null);
  });
  $("#reset").addEventListener("click", () => {
    rotation=rot;Object.assign(view, home);
    apply();
  });

  try {
    library = await photoLibrary({svg,world,scale,rotation:()=>rotation,setLabel:(id,value)=>{edits.labels[id]=value;return save();},focus:(points)=>{
      const theta=rotation*Math.PI/180;
      const ps=points.map(([x,z])=>[x*Math.cos(theta)-z*Math.sin(theta),x*Math.sin(theta)+z*Math.cos(theta)]);
      const minX=Math.min(...ps.map(p=>p[0])),maxX=Math.max(...ps.map(p=>p[0])),minY=Math.min(...ps.map(p=>p[1])),maxY=Math.max(...ps.map(p=>p[1]));
      const panel=document.querySelector("#photo-library")!.getBoundingClientRect();
      const top=Math.max(110,document.querySelector("#map-controls")!.getBoundingClientRect().bottom+12);
      const availableW=innerWidth>760?panel.left-12:innerWidth;
      const availableH=Math.max(60,(innerWidth>760?innerHeight-150:panel.top-12)-top);
      const unit=Math.max((maxX-minX+35)/availableW,(maxY-minY+35)/availableH);
      view.w=innerWidth*unit;view.h=innerHeight*unit;
      view.x=(minX+maxX)/2-availableW*unit/2;view.y=(minY+maxY)/2-(top+availableH/2)*unit;apply();
    }});
  } catch(error) {const warning=document.createElement("p");warning.id="photo-load-error";warning.textContent="Photo references could not load. Reload to try again.";document.querySelector("#map-page")!.append(warning);console.error(error);}

  try {
    await pathNetwork(world, (points) => {
      const theta = rotation * Math.PI / 180;
      const ps = points.map(([x,z]) => [x*Math.cos(theta)-z*Math.sin(theta), x*Math.sin(theta)+z*Math.cos(theta)]);
      const xs=ps.map(p=>p[0]), ys=ps.map(p=>p[1]);
      const w=Math.max(45,Math.max(...xs)-Math.min(...xs)+30), h=Math.max(45,Math.max(...ys)-Math.min(...ys)+30);
      const unit=Math.max(w/Math.max(100,innerWidth-(innerWidth>760?390:0)),h/Math.max(100,innerHeight*.45));
      view.w=innerWidth*unit; view.h=innerHeight*unit;
      view.x=(Math.min(...xs)+Math.max(...xs))/2-view.w*(innerWidth>760?.35:.5);
      view.y=(Math.min(...ys)+Math.max(...ys))/2-view.h*.32; apply();
    });
  } catch(error) {
    const warning=document.createElement("p");warning.id="network-load-error";warning.textContent="Path network inventory could not load. Reload to try again.";
    document.querySelector("#map-page")!.append(warning);console.error(error);
  }

  try {
    await patioWallInventory(world, (points) => {
      const theta = rotation * Math.PI / 180;
      const ps = points.map(([x,z]) => [x*Math.cos(theta)-z*Math.sin(theta), x*Math.sin(theta)+z*Math.cos(theta)]);
      const xs=ps.map(p=>p[0]), ys=ps.map(p=>p[1]);
      const w=Math.max(45,Math.max(...xs)-Math.min(...xs)+30), h=Math.max(45,Math.max(...ys)-Math.min(...ys)+30);
      const unit=Math.max(w/Math.max(100,innerWidth-(innerWidth>760?390:0)),h/Math.max(100,innerHeight*.45));
      view.w=innerWidth*unit; view.h=innerHeight*unit;
      view.x=(Math.min(...xs)+Math.max(...xs))/2-view.w*(innerWidth>760?.35:.5);
      view.y=(Math.min(...ys)+Math.max(...ys))/2-view.h*.32; apply();
    });
  } catch(error) {
    const warning=document.createElement("p");warning.id="patio-wall-load-error";warning.textContent="Patio wall inventory could not load. Reload to try again.";
    document.querySelector("#map-page")!.append(warning);console.error(error);
  }

  // Editing.
  const kind = $<HTMLSelectElement>("#kind");
  for (const [value, icon] of Object.entries(ICONS)) kind.add(new Option(icon.label, value));
  $("#delete").addEventListener("click", () => {
    if (!selected) return;
    const id = selected;
    nodes.get(id)?.remove();
    nodes.delete(id);
    live.delete(id);
    const wasAdded = edits.added.some((o) => o.id === id);
    edits.added = edits.added.filter((o) => o.id !== id);
    delete edits.moved[id];
    if (!wasAdded) edits.removed.push(id);
    select(null);
    save();
  });
  $("#undo").addEventListener("click", () => {
    if (!confirm("Discard every change you have made on this device?")) return;
    try {
      localStorage.removeItem(EDITS_KEY);
    } catch {
      // Nothing stored.
    }
    location.reload();
  });
  $("#send").addEventListener("click", async () => {
    const text = "Villacana map changes:\n" + JSON.stringify(edits);
    try {
      if (navigator.share) await navigator.share({ text });
      else {
        await navigator.clipboard.writeText(text);
        $("#picked").textContent = "Copied. Paste it into the chat with Claude.";
      }
    } catch {
      prompt("Copy this and paste it into the chat with Claude:", text);
    }
  });
  save();
  select(null);
}

void boot();
