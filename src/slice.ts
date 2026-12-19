import { wallGuides } from './wall-guides';
import { createShotgun } from "./shotgun";
import { createInspectLoader, createPlayLoader, type InspectStepId } from "./play-loader";
import {replacesLaneGroundOpening,inLaneFrontageBand} from "./middle-pool-lane-frontages";
import {inspectionTargets} from "./inspection-targets";
import {bindWalkControls} from "./walk-controls";
import {createSilviaTunnel} from "./silvia-tunnel";
import {outdoorPavingMaterial,outdoorPavingUv} from './silvia-outdoor-paving';
import laneFrontages from '../data/middle_pool_lane_frontages.json';
import {SILVIA_HOST,SILVIA_CANOPY,silviaFloor,silviaSlabFloor,silviaWorld,silviaRotation,silviaGroundParts,silviaWallRings,inSilviaFloor,silviaCloseCamera,silviaRect} from "./silvia-map";
import {addNorthWestCanopies,inNorthWestCanopy} from "./north-west-canopies";
import {addCervantesEastSouthPatios,cervantesEastSouthRings,inCervantesEastSouthPatios} from "./cervantes-east-south-patios";
import {addMiddleSwGateway,middleSwRings} from "./middle-pool-sw-gateway";
import {addRaisedTerraces,raisedTerraceGroundOffset,raisedTerraceRings,suppressInRaisedTerraces} from "./raised-terraces";
import {paintElenaPaving,elenaSurfaceSamples} from "./elena-lane-paving";
import {paintSeawardPaving} from "./seaward-paving";
import {addPicassoServiceRoad,picassoServiceRings} from "./picasso-service-road";
import { addPicassoCarPark, picassoCarParkRings } from "./picasso-car-park";
import { addPicassoCarParkDetails } from "./picasso-car-park-details";
import { addPicassoFormalGardenDetails, addPicassoFormalGardenStructure, inPicassoFormalGarden } from "./picasso-formal-garden";
import { addPicassoServiceFrontage, picassoServiceFrontageRings } from "./picasso-service-frontage";
import { addPicassoBinStoreDetails } from "./picasso-bin-store-details";
import { addPicassoBeachLane, addPicassoBeachLaneDetails, picassoBeachLaneRings } from "./picasso-beach-lane";
import { addPicassoForecourt, addPicassoForecourtDetails, picassoForecourtRings } from "./picasso-forecourt";
import { addPicassoWestLawn, picassoWestLawnRings } from "./picasso-west-lawn";
import { addPicassoEntranceDetails, addPicassoEntranceStructure, picassoEntranceRings } from "./picasso-entrance-details";
import { addPicassoFrontPatioDetails, addPicassoFrontPatios, inPicassoFrontPatios, picassoFrontPatioRings } from "./picasso-front-patios";
import {addEvaLawn,evaWallRings,inEvaLawn,suppressInEvaLawn} from "./eva-walled-lawn";
import {addEvaLane,inEvaLane,suppressInEvaLane} from "./eva-lane";
import {addEvaWestFrontages,addEvaWestFrontageDetails,evaWestFrontageRings} from "./eva-west-frontages";
import {addAlbertoPassage,inAlbertoPorch,suppressInAlbertoPorch} from "./alberto-passage";
import {lanternPost} from "./lantern-post";
import {addSouthPoolPassage,addSouthPoolPassageFloor,inSouthPoolPassage,passageFloorY,SOUTH_POOL_HOST,southPoolGroundParts,southPoolUpperParts} from "./south-pool-passage";
import {addJorgeLane,inJorgePlainFront,inJorgePlainWall} from "./jorge-lane";
import {addElenaGatedEntry,elenaEntryRings} from "./elena-gated-entry";
import {addElenaWalkway,elenaWalkwayGroundOffset,inElenaWalkway} from "./elena-walkway";
import {addElenaEastPatios,elenaEastPatioRings,inElenaEastPatios} from "./elena-east-patios";
import {addCervantesNorthPatios,cervantesNorthPartitionRings,inCervantesNorthPatios} from "./cervantes-north-patios";
import {addCervantesEastHedge} from "./cervantes-east-hedge";
import {addBarrakaBoardwalk,barrakaAccess,barrakaBarbecueBoat} from "./barraka-boardwalk";
import { addBarrakaFrontage } from "./barraka-frontage";
import { addBarrakaFacade, BARRAKA_BUILDING, barrakaLowerHead, barrakaWallHeight } from "./barraka-facade";
import { addBeachVerge } from "./beach-verge";
import {addMiddleSouthGate,middleSouthRings} from "./middle-pool-south-gate";
import {addCervantesGardenDoor,gardenDoorRings,gardenGroundOffset} from "./cervantes-garden-door";
import {addCoastalGate,coastalAccess,coastalWallRings,GatedSolids} from "./coastal-gate";
import {addLayoutRoutes} from "./layout-routes";
import {protectedRoutes,routeClearance,propRadius} from "./route-clearance";
import {addCervantesPatioWalls,cervantesPatioWallRings,inCervantesWallReview} from "./cervantes-walls";
import {addDaliThreshold,inDaliThreshold} from "./dali-threshold";
import {addDaliStripLevels,daliStripPropLift} from "./dali-strip-levels";
import {addDaliStreet} from "./dali-street";
import {addDaliCarParkDetails} from "./dali-car-park-details";
import {addDaliCoastalPatioDetails,addDaliCoastalPatios,daliCoastalPatioRings,inDaliCoastalPatios} from "./dali-coastal-patios";
import {addDaliFrontageDetails,addDaliFrontages,daliFrontageRings,inDaliFrontages} from "./dali-frontages";
import {addFrontageDivisions,inReviewedFrontage} from "./frontages";
import {addPoolDecks,onPoolDeck,paintPoolDecks} from "./pool-deck";
import {addBackdropTrees,addRidge,inResortBlock} from "./backdrop";
import { addSky, SKY_HORIZON } from "./sky";
import {addElenaNorth,elenaNorthRings,inElenaNorthReview} from "./elena-north";
import {addRampSteps,stepsGroundOffset} from "./ramp-steps";
import {addDoorSills,doorSillsGroundOffset,inDoorSillReview} from "./door-sills";
import {addMiddlePool,inMiddlePoolReview,middlePoolRings,suppressInMiddlePoolReview,settleMiddlePoolPathCover} from "./middle-pool";
import {smoothClassEdges} from "./class-edges";
import {batchStatic} from "./static-batch";
import {createDetailDistance} from "./detail-distance";
import {pavingCanvas,plasterMaterial,groundMaterial,photoMetres,photoTexture,surfaceTexture} from "./materials";
import { mapLabels, referenceEditor } from "./references";
import * as THREE from "three";
import { asset } from "./asset";
import { centroid, clamp, closestOnSegment, CoastField, dampAngle, pointInRing, Solids } from "./geom";
import { Player, type MoveWorld } from "./player";
import { addSprites, SPRITE_SIZE, type SpriteKind, type SpritePlacement } from "./sprites";
import type { BoundaryReference, InputState, Skeleton, SkeletonBuilding, Vec2 } from "./types";
import { addPools, nearestWall, POOL_STAND, poolSteps } from "./water";
import { addPoolFittings, type FittingPlace, type PoolFitting } from "./pool-kit";
import { addReusableProps, type PropPlace } from "./assets/props-kit";
import { addClubhouseFront, addMainPoolTerraces, addRoofFins, addSeafront } from "./main-pool";
import { addSeafrontOutlines } from "./seafront";
import { addSeaside, makeSeaside, type Seaside } from "./seaside";
import { drapeScene, groundSheet, refine, siteY, siteYLowered, siteYStreet } from "./terrain";
import mainPoolLayout from "../data/main_pool.json";
import { accessWallRings, addPoolAccess, poolGroundY, lowerPoolRing, lowerPoolHoles, poolTerraceRing, lowerPoolSurface, gardenFallSurface, sheetCutRing, LOWER_POOL_Y, POOL_TERRACE_ID } from "./pool-levels";
import { addRestaurantInteriors, restaurantFixtureRings, restaurantFloorHoles, restaurantGroundParts, restaurantInView, restaurantShell, restaurantWalkOffset, restaurantWallHeight } from "./restaurant-interiors";
import { addLoweredLanes, laneDrop, loweredRoads, onLoweredLane } from "./lowered-lanes";
import { addSeafrontFence, seafrontFenceRings } from "./seafront-fence";
import { addPicassoLawnWall, picassoLawnWallRings } from "./picasso-lawn-wall";
import { addJuanGrisPergolas, juanGrisPergolaPostRings } from "./juan-gris-pergolas";
import { addJuanGrisDetails } from "./juan-gris-details";
import { addJuanGrisWestPatioDetails, addJuanGrisWestPatios } from "./juan-gris-west-patios";
import { addLoiraBoundary, loiraWallRings } from "./loira-boundary";
import { addGregorioRestaurant, gregorioRestaurantRings } from "./gregorio-restaurant";
import { addGregorioSurroundings, gregorioSurroundingsRings } from "./gregorio-surroundings";
import { addLoiraNorthOutlines, loiraNorthOutlinesRings } from "./loira-north-outlines";
import { addLisaShopNeOutlines, lisaShopNeOutlinesRings } from "./lisa-shop-ne-outlines";
import { addLisaShopDetails, addLisaShopStructure } from "./lisa-shop-details";
import { addLaneWalls, laneWallRings } from "./lane-walls";
import { addCervantesLaneEdges, addCervantesLaneEdgePlanting, cervantesLaneEdgeRings } from "./cervantes-lane-edges";
import { addCervantesEastStructure, cervantesEastStructureRings } from "./cervantes-east-structure";
import { addCervantesEastDetails } from "./cervantes-east-details";
import { addElenaJunctionDetails } from "./elena-junction-details";
import { addElenaNorthCornerDetails } from "./elena-north-corner-details";
import { addMainPoolLawn, inLawnPlainFront, lawnSolidRings, PLAIN_LAWN_BUILDINGS } from "./main-pool-lawn";
import { addGroundPlan, groundPlanSolidRings, paintGroundPlan } from "./ground-plan";
import { bareGardenWall, plainForOpenings, plainForPorches } from "./plain-fronts";
import { addStationParapets } from "./station-parapet";
import { addNorthPoolFrontageDetails, addNorthPoolFrontageStructure, inPhotographedFrontage, replacedGardenWall } from "./north-pool-frontages";
import { addSeaWall, seaWallRings } from "./south-pool";
import { addPaseoDetails } from "./paseo-details";
import { addPaseoWall, paseoWallCovers, paseoWallRings } from "./paseo-wall";
import { addBoundaryReference, barrierRings, referenceGroundHeight, roadHeight } from "./boundaries";
import { exportModel, photoCamera } from "./photo-camera";
import { setupLook } from "./look";
import { addFacadeKit, facadeKitWalls } from "./facade-kit";
import { areaScorecard } from "./scorecard";
import { detectDeviceType, initAnalytics, trackEvent } from "./analytics";

initAnalytics();
const bootStartMs = performance.now();

/** The pools whose courtyards this page shows, joined by the lanes between them. */
const embedded = new URLSearchParams(location.search).get("embedded") === "1";
if(embedded) {
  document.body.classList.add("embedded");
  const style=document.createElement("style");style.textContent="body.embedded #areas,body.embedded #back,body.embedded #title,body.embedded #overview {display:none!important}";document.head.append(style);
}
/** A phone: touch, and a short or narrow screen. A resized desktop window keeps the buttons. */
const phoneInspect=navigator.maxTouchPoints>0&&matchMedia("(max-width:900px), (max-height:500px)").matches;
if(phoneInspect)document.body.classList.add("mobile-inspect");
const pageQuery=new URLSearchParams(location.search);
const shotgunMode=pageQuery.get("weapon")==="shotgun";
const detailMode=pageQuery.get("details");
const layoutOnly=detailMode==="1"?false:detailMode==="0"?true:!phoneInspect;
const isAutomated=pageQuery.has("photocam")||pageQuery.has("export")||pageQuery.get("study")==="silvia";
const playLoader=shotgunMode?createPlayLoader():null;
const inspectLoader=!shotgunMode&&!isAutomated?createInspectLoader({details:!layoutOnly}):null;
document.body.dataset.details=layoutOnly?"0":"1";
// A bare overview link, and the phone, mean the whole resort. A named pool link stays that pool.
const askedPool=pageQuery.get("pool");
const wholeResort=!askedPool&&(pageQuery.get("area")==="whole-resort"||pageQuery.get("view")==="overview"||phoneInspect);
const POOL_IDS=(askedPool??(wholeResort?"north,middle,south,main":"north")).split(",");
/** How far the walkable area reaches from its centre. Grows to take in every pool asked for. */
let RADIUS = 60;
/** Centres of the pool courtyards on show. */
let COURTS: { x: number; z: number }[] = [];
/** How far out from the pool the hand-placed planting reaches. */
const COURTYARD = 30;

const WALL = "#ffffff";
const ROOF_GREY = "#d9d5cc";
const SHUTTER = "#7a4a2a";
/** Where the Silvia tunnel and its host building take their level: the middle of the tunnel floor. */
const SILVIA_DATUM = centroid(silviaFloor);
/** Clear height under a covered walk-through. */
const PASSAGE_HEADROOM = 2.6;

/** Heights seaward of the paseo, when this view shows the sea. */
let seaside: Seaside | undefined;
/** The ramp at the foot of Calle Guillermo, cut below street level (src/lowered-lanes.ts). */
let lowered: ReturnType<typeof loweredRoads> = [];
/** Ground height for anything standing on the ground. */
/** A photographed tree whose canopy overhangs a route keeps only its trunk clear of it (data/objects.json canopyOverhangs). */
const TRUNK_CLEARANCE = 0.3;
const groundY = (x: number, z: number): number => seaside?.inZone(x, z) ? seaside.y(x, z) : poolGroundY(x, z) + laneDrop(lowered, x, z);
/** The same, with the lie of the land added: for things placed after the scene is built. */
const liveGroundY = (x: number, z: number): number => groundY(x, z) + (seaside?.inZone(x, z) ? 0 : siteY(x, z));

const canvas = document.querySelector<HTMLCanvasElement>("#scene")!;
const input: InputState = { moveX: 0, moveZ: 0, run: false, jump: false, lookDx: 0, lookDy: 0, zoom: 0, interact: false };

if(new URLSearchParams(location.search).get('study')==='silvia'){
  playLoader?.dispose();
  inspectLoader?.dispose();
  if(!embedded)trackEvent('session_started',{entry:'silvia_study',initial_view:'study',device_type:detectDeviceType(),viewport_width:innerWidth,viewport_height:innerHeight});
  void import('./silvia-study').then(m=>m.bootSilviaStudy());
}else{
  if(!embedded){
    const p=new URLSearchParams(location.search);
    trackEvent('session_started',{entry:'slice',initial_view:p.get('view')==='walk'?'walk':'overview',device_type:detectDeviceType(),viewport_width:innerWidth,viewport_height:innerHeight,initial_area:p.get('area'),initial_photo:p.get('photo')});
  }
  void boot().catch((err)=>{
    const msg=err instanceof Error?err.message:"Could not load the resort.";
    playLoader?.error(msg);
    inspectLoader?.error(msg);
    console.error(err);
  });
}

async function boot(): Promise<void> {
  const photoView = photoCamera();
  const detailLink=document.querySelector<HTMLAnchorElement>("#layout-details")!;
  const detailUrl=new URL(location.href);if(layoutOnly)detailUrl.searchParams.set("details","1");else detailUrl.searchParams.delete("details");detailLink.href=detailUrl.pathname+detailUrl.search;detailLink.textContent=layoutOnly?"Layout · show details":"Details · show layout";
  const loadStep = async (detailsPct: number, layoutPct: number, stage: string, stepId: InspectStepId, detail?: string): Promise<void> => {
    await playLoader?.step(detailsPct, stage);
    await inspectLoader?.step(layoutOnly ? layoutPct : detailsPct, stage, stepId, detail);
  };
  await loadStep(5, 10, "Fetching resort map…", "map", "skeleton.json");
  const skeleton = (await (await fetch(asset("/map/skeleton.json"))).json()) as Skeleton;
  if (skeleton.boundaryReference) lowered = loweredRoads(skeleton.boundaryReference);
  suppressInEvaLawn(skeleton);
  suppressInEvaLane(skeleton); // the photographed Eva lane, kerbs and beds replace generated walls there
  suppressInAlbertoPorch(skeleton); // the CALLE ALBERTO 22 40 porch fills its registry recess
  suppressInMiddlePoolReview(skeleton); // the traced middle pool gateway and planter replace generated walls there
  suppressInRaisedTerraces(skeleton); // traced raised terraces replace generated walls there
  const chosen = skeleton.pools.filter((p) => POOL_IDS.includes(p.id) || (POOL_IDS.includes("main") && p.id === "toddler"));
  const shown = chosen.length ? chosen : [skeleton.pools.find((p) => p.id === "north")!];
  // Start at the first pool named.
  const pool = shown.find((p) => p.id === POOL_IDS[0]) ?? shown[0];
  const mainPool = shown.some((p) => p.id === "main");
  const daliFocus = new URLSearchParams(location.search).get("view") === "dali";
  const rampFocus = new URLSearchParams(location.search).get("view") === "ramp";
  const connectionFocus = new URLSearchParams(location.search).get("view") === "cervantes";
  const seafrontFocus = mainPool && new URLSearchParams(location.search).get("view") === "seafront";
  const names = shown.filter((p) => !mainPool || p.id !== "toddler").map((p) => p.id[0].toUpperCase() + p.id.slice(1));
  document.querySelector("#title")!.textContent = names.length > 3 ? "Whole resort" : names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]} pools` : `${names[0]} pool`;
  const here = `?pool=${shown.filter((p) => !mainPool || p.id !== "toddler").map((p) => p.id).join(",")}${seafrontFocus ? "&view=seafront" : daliFocus ? "&view=dali" : connectionFocus ? "&view=cervantes" : ""}`;
  for (const link of document.querySelectorAll<HTMLAnchorElement>("#areas a")) link.hidden = link.search === here || (names.length > 3 && new URLSearchParams(link.search).get("pool")?.split(",").length === 4 && !link.search.includes("view="));
  COURTS = shown.map((p) => centroid(p.ring));
  const centre = {
    x: COURTS.reduce((sum, c) => sum + c.x, 0) / COURTS.length,
    z: COURTS.reduce((sum, c) => sum + c.z, 0) / COURTS.length,
  };
  RADIUS = (mainPool ? 95 : 60) + Math.max(...COURTS.map((c) => Math.hypot(c.x - centre.x, c.z - centre.z)));
  const near = (ring: Vec2[]) => {
    const c = centroid(ring);
    return Math.hypot(c.x - centre.x, c.z - centre.z) < RADIUS + 25;
  };
  const buildings = skeleton.buildings.filter((b) => near(b.ring));
  const restaurants = restaurantInView(buildings);
  inspectLoader?.note("map", `${buildings.length} buildings · ${shown.length} pools`);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !shotgunMode });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, shotgunMode ? 1 : 2));
  renderer.shadowMap.enabled = !(shotgunMode && phoneInspect);
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const routes=skeleton.boundaryReference?protectedRoutes(skeleton.boundaryReference,undefined,[...(skeleton.seafront?.paseo.protect??[]),coastalAccess,barrakaAccess]):[];
  const canPlaceDecoration=(x:number,z:number,radius:number)=>routeClearance(routes,x,z,radius);
  scene.userData.decorationClearance=canPlaceDecoration;scene.userData.protectedRoutes=routes;scene.userData.layoutOnly=layoutOnly;
  scene.background = new THREE.Color(SKY_HORIZON);
  scene.fog = new THREE.Fog("#bfdcf3", 90, 260);

  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 1500);
  addSky(scene, camera);
  const resize = () => {
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.far=Math.max(6000,RADIUS*48*Math.max(1,innerHeight/innerWidth));
    camera.updateProjectionMatrix();
  };
  window.addEventListener("resize", resize);
  resize();

  const skyLight = new THREE.HemisphereLight("#f4fbff", "#e6d6bd", 2.1);
  scene.add(skyLight);
  const sun = new THREE.DirectionalLight("#fff1d6", 1.9);
  sun.position.set(centre.x - 60, 90, centre.z + 40);
  sun.target.position.set(centre.x, 0, centre.z);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  const reach = RADIUS + 30;
  Object.assign(sun.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 1, far: 420 });
  sun.shadow.bias = -0.0004;
  scene.add(sun, sun.target);
  const finish = setupLook(renderer, scene, camera, sun, skyLight, reach);

  const poolRings = skeleton.pools.filter((p) => near(p.ring)).map((p) => p.ring);
  // Where the sea is on show, the ground seaward of the paseo follows the seaside heights.
  if ((mainPool || shown.some((p) => p.id === "south")) && skeleton.seafront) seaside = makeSeaside(skeleton.seafront, skeleton.viewRotation);
  // Show details: the pieces Layout leaves out. They are built after Layout has drawn, a step a
  // frame, the planting and props nearest the camera first; photo renders and exports, which
  // need the whole scene at once, build them before the first frame.
  const deferDetails=!layoutOnly&&!photoView&&!new URLSearchParams(location.search).has("export");
  // Static pieces that look alike are merged into one draw per material and 64 m square once
  // built (src/static-batch.ts). Photo renders and exports keep every piece as built; ?batch=0
  // turns it off to compare.
  const batching=!photoView&&!new URLSearchParams(location.search).has("export")&&new URLSearchParams(location.search).get("batch")!=="0";
  // Play draws small pieces only as the player comes near (src/detail-distance.ts); ?lod=0 turns
  // it off, ?lod=1.5 draws everything half as far again.
  const lodScale=Number(pageQuery.get("lod")??1);
  const drawDistance=shotgunMode&&!photoView&&!pageQuery.has("export")&&Number.isFinite(lodScale)&&lodScale>0;
  const detailSteps:{label:string;build:DetailBuild;spatial?:boolean}[]=[];
  await loadStep(15, 25, "Building terrain, sky & pools…", "terrain");
  const planting=await addGround(scene, skeleton, centre, poolRings,buildings.some(b=>b.id===SILVIA_HOST),restaurants);
  if(planting)detailSteps.push({label:"courtyard planting & trees",build:planting,spatial:true});
  addFrontageDivisions(scene);
  if (seaside && skeleton.seafront) addSeaside(scene, skeleton.seafront, seaside, centre, RADIUS + 25, (x, z) => siteY(x, z) + poolGroundY(x, z) + laneDrop(lowered, x, z));
  const backdrop=new THREE.Scene();backdrop.visible=!layoutOnly;backdrop.userData.noDrape=true;backdrop.userData.noOcclusion=true;backdrop.userData.alwaysDraw=true;scene.add(backdrop);
  addRidge(scene);
  await loadStep(25, 42, "Building houses & Silvia tunnel…", "buildings", `${buildings.length} buildings`);
  addBuildings(scene, buildings, skeleton.floorHeight);
  addRestaurantInteriors(scene, buildings, !layoutOnly);
  // Tiled roof-edge parapets measured through solved photo cameras (data/plain_fronts.json parapets).
  addStationParapets(scene, (id) => { const b = buildings.find((x) => x.id === id); if (!b) return undefined; const c = centroid(b.ring); return siteY(c.x, c.z) + b.floors * skeleton.floorHeight; });
  const host=buildings.find(b=>b.id===SILVIA_HOST);
  // Same level datum as the surrounding host, both taken on the lane through the tunnel so the
  // floor meets Calle Silvia at either end on sloping ground; the model is not terrain-draped.
  const silviaY=liveGroundY(SILVIA_DATUM.x,SILVIA_DATUM.z);
  if(host){
    const tunnel=createSilviaTunnel(!layoutOnly,(x,z,r)=>{const p=silviaWorld(x,z);return canPlaceDecoration(p[0],p[1],r);});tunnel.rotation.y=silviaRotation;
    const [x,z]=silviaWorld(0,0);tunnel.position.set(x,silviaY,z);scene.add(tunnel);
    // Plain outdoor paving reaches the estimated arch threshold; decorated tiles stay inside.
    const approach=laneFrontages.paving.apron;
    const apronGeo=new THREE.ShapeGeometry(shapeOf(silviaRect(approach.across[0],approach.along[0],approach.across[1],approach.along[1])));
    const av=apronGeo.getAttribute('position'),au=apronGeo.getAttribute('uv');for(let i=0;i<au.count;i++)au.setXY(i,...outdoorPavingUv(av.getX(i),-av.getY(i)));
    const apron=new THREE.Mesh(apronGeo,outdoorPavingMaterial());
    apron.rotation.x=-Math.PI/2;apron.position.y=silviaY+.051;apron.receiveShadow=true;apron.userData.noDrape=true;apron.name='silvia-street-connection';scene.add(apron);
    for(const along of [1,6]){const light=new THREE.PointLight('#fff0d4',1.5,7,2);const p=silviaWorld(0,along);light.position.set(p[0],silviaY+2.35,p[1]);scene.add(light);}
  }
  await loadStep(35, 60, "Building seafront & courtyards…", "seafront");
  // No deck wall where the lawn meets the paseo, or along a lowered lane (its own walls stand there).
  if(mainPool) addPoolAccess(scene, (x,z) => !!seaside?.inZone(x,z) || onLoweredLane(lowered,x,z), {street:siteYStreet,lowered:siteYLowered});
  const terraceIds = new Set(mainPool ? mainPoolLayout.terraceBuildingIds : []);
  const houses = buildings.filter((b) => !b.passage && b.id!==SILVIA_CANOPY && !terraceIds.has(b.id) && b.id !== skeleton.seafront?.restaurant.buildingId);
  // The Blender-built facade kit dresses the house walls (src/facade-kit.ts); small screens keep
  // the flat shutters except on the walls traced from photos.
  const kitWalls = layoutOnly ? new Set<string>() : facadeKitWalls(houses, matchMedia("(max-width:700px), (max-height:500px)").matches);
  for (const wall of [...kitWalls]) if (PLAIN_LAWN_BUILDINGS.has(wall.slice(0, wall.lastIndexOf(":")))) kitWalls.delete(wall); // plain kiosk (data/main_pool_lawn.json)
  // Faces the photos show plain carry no generated kit openings (data/plain_fronts.json).
  for (const b of houses) b.ring.forEach(([ax, az], i) => {
    const [bx, bz] = b.ring[(i + 1) % b.ring.length], length = Math.hypot(bx - ax, bz - az) || 1, mx = (ax + bx) / 2, mz = (az + bz) / 2;
    let nx = (bz - az) / length, nz = -(bx - ax) / length;
    if (pointInRing(mx + nx * 0.3, mz + nz * 0.3, b.ring)) { nx = -nx; nz = -nz; }
    if (plainForOpenings(mx, mz, nx, nz)) kitWalls.delete(`${b.id}:${i}`);
  });
  let kitReady:(parts:Awaited<ReturnType<typeof addFacadeKit>>)=>void=()=>{};
  const kitParts=new Promise<Awaited<ReturnType<typeof addFacadeKit>>>(resolve=>{kitReady=resolve;});
  // The facade kit takes each house's floor level as draped (src/facade-kit.ts), so it starts once
  // the scene is draped; it loads its models and appears when they arrive.
  const startKit=()=>{if(kitWalls.size)void addFacadeKit(scene, houses, kitWalls, skeleton.floorHeight).then(kitReady);else kitReady([]);};
  if(!layoutOnly)detailSteps.push({label:"house shutters & porches",build:(into)=>{addShutters(into, houses, skeleton.floorHeight, kitWalls);addPorches(into, houses, skeleton.floorHeight);}});
  let sea: ReturnType<typeof addSeafrontOutlines> | undefined;
  let coast = new CoastField([[-5000, 9000], [5000, 9000]], [0, 0]);
  if (mainPool) {
    // Face the big pool itself: `pool` is the first pool shown (north when every pool is loaded), which put
    // the clubhouse glazing and awnings on its back, lane-side walls (Dave, 2026-11-19, "wrong side").
    const bigPool = centroid((skeleton.pools.find((p) => p.id === "main") ?? pool).ring);
    addMainPoolTerraces(scene, buildings.filter((b) => terraceIds.has(b.id)), bigPool);
    addClubhouseFront(scene, buildings, bigPool, !layoutOnly);
    addRoofFins(scene);
    const map = await (await fetch(asset("/map/villacana.json"))).json();
    if (skeleton.seafront) sea = addSeafrontOutlines(scene, skeleton.seafront, true, seaside);
    else addSeafront(scene, map.coast);
    coast = new CoastField(map.coast, map.landRef);
  } else if (shown.some((p) => p.id === "south") && skeleton.seafront) {
    // The south lawn looks out over its wall to the paseo, the beach and the sea.
    const map = await (await fetch(asset("/map/villacana.json"))).json();
    sea = addSeafrontOutlines(scene, skeleton.seafront, false, seaside);
    coast = new CoastField(map.coast, map.landRef);
  }
  // The paseo's sandstone retaining wall; along the south lawn it is the sea wall, drawn once.
  if (seaside) addBarrakaBoardwalk(scene, (x,z) => seaside!.y(x,z));
  if (seaside) addBarrakaFrontage(scene, (x,z) => seaside!.y(x,z));
  if (skeleton.seafront && buildings.some((b) => b.id === BARRAKA_BUILDING)) {
    const ring = skeleton.seafront.restaurant.ring;
    const c = centroid(ring);
    const baseY = seaside?.inZone(c.x, c.z) ? seaside.y(c.x, c.z) : 0;
    addBarrakaFacade(scene, ring, baseY, skeleton.seafront.restaurant.terrace, (x, z) => (seaside ? seaside.y(x, z) : baseY) + 0.16);
  }
  if (seaside && mainPool) addBeachVerge(scene, (x,z) => seaside!.y(x,z));
  if (seaside && skeleton.seafront) { addPaseoWall(scene, skeleton.seafront, seaside, liveGroundY); addPaseoDetails(scene, seaside, liveGroundY); }
  // The wall, gateway and railings between the big-pool lawn and the paseo.
  if (seaside && mainPool) { const sd = seaside; addSeafrontFence(scene, (x, z) => sd.y(x, z)); }
  if (mainPool) addPicassoLawnWall(scene);
  const mainRing = skeleton.pools.find((p) => p.id === "main")?.ring;
  const toddlerRing = skeleton.pools.find((p) => p.id === "toddler")?.ring;
  if (mainPool && mainRing && toddlerRing) addMainPoolLawn(scene, mainRing, toddlerRing, !layoutOnly, liveGroundY);
  // The ground plan: traced paths, patios and green spaces with their edges, drawn smooth (docs/SMOOTH_PATHS.md).
  addGroundPlan(scene, liveGroundY, !layoutOnly, (x, z) => Math.hypot(x - centre.x, z - centre.z) < RADIUS + 25);
  if (skeleton.seaWall) addSeaWall(scene, skeleton.seaWall.points, seaside ? paseoWallCovers : undefined);
  const nearbyPools = skeleton.pools.filter((p) => near(p.ring));
  addPoolDecks(scene, nearbyPools, deckSlabCanvas(), skeleton.viewRotation);
  const pools = addPools(scene, poolRings, nearbyPools.map((p) => p.kind === "toddler" ? { color: "#2346ab", tileColor: "#4563bf", deckY: LOWER_POOL_Y } : p.kind === "main" ? { color: "#35d5dc", tileColor: "#b8f2ef", deckY: LOWER_POOL_Y } : {}));
  const props=skeleton.props.filter((p) => Math.hypot(p.x - centre.x, p.z - centre.z) < RADIUS && !inElenaNorthReview(p.x,p.z) && !inElenaEastPatios(p.x,p.z) && !inCervantesEastSouthPatios(p.x,p.z) && canPlaceDecoration(p.x,p.z,p.canopyOverhangs?TRUNK_CLEARANCE:propRadius(p.kind)));
  const inLayout=(p:Skeleton["props"][number])=>p.kind==="pool_steps"||p.kind==="pool_ladder";
  addProps(scene, poolRings, props.filter(inLayout));
  if(!layoutOnly)detailSteps.push({label:"poolside & courtyard props",spatial:true,build:(into,keep)=>addProps(into, poolRings, props.filter(p=>!inLayout(p)&&keep(p.x,p.z)))});

  const player = new Player();
  player.group.userData.noDrape = true;
  player.group.userData.dynamic = true;
  scene.add(player.group);
  const walls = (layoutOnly?[]:skeleton.gardenWalls).filter(([x, z]) => Math.hypot(x - centre.x, z - centre.z) < RADIUS && !inReviewedFrontage(x,z) && !inCervantesWallReview(x,z) && !inCervantesNorthPatios(x,z) && !inElenaNorthReview(x,z) && !inElenaEastPatios(x,z) && !inCervantesEastSouthPatios(x,z) && !inDoorSillReview(x,z) && !inSouthPoolPassage(x,z) && !inPicassoFrontPatios(x,z) && !inDaliCoastalPatios(x,z) && !inDaliFrontages(x,z) && !replacedGardenWall(x,z) && canPlaceDecoration(x,z,.6));
  const gates = (layoutOnly?[]:skeleton.gardenGates).filter(([x,z])=>!inReviewedFrontage(x,z) && !inCervantesWallReview(x,z) && !inCervantesNorthPatios(x,z) && !inElenaNorthReview(x,z) && !inElenaEastPatios(x,z) && !inCervantesEastSouthPatios(x,z) && !inDoorSillReview(x,z) && !inPicassoFrontPatios(x,z) && !inDaliCoastalPatios(x,z) && !inDaliFrontages(x,z) && !replacedGardenWall(x,z) && canPlaceDecoration(x,z,1.8));
  // Joined up neighbour to neighbour, so the walls go in as one piece, not by distance.
  if(!layoutOnly)detailSteps.push({label:"garden walls & gates",build:(into)=>{addGardenWalls(into, walls, skeleton.boundaryReference);addGardenGates(into, gates, walls);}});
  // The trees and hills beyond the resort show only on a walk with details on.
  if(!layoutOnly)detailSteps.push({label:"surrounding trees & hills",build:()=>addBackdrop(backdrop)});
  await loadStep(48, 78, "Building streets, patios & gardens…", "streets");
  // Front gardens and facade details across the north pool (data/north_pool_frontages.json).
  addNorthPoolFrontageStructure(scene);
  if(!layoutOnly)detailSteps.push({label:"north pool frontages",build:(into)=>addNorthPoolFrontageDetails(into)});
  // Generated wall details are illustrative; only source-traced walls affect collision.
  if (skeleton.boundaryReference) {addBoundaryReference(scene, skeleton.boundaryReference);addDaliStreet(scene);addLoweredLanes(scene,skeleton.boundaryReference,(x,z)=>seaside?.inZone(x,z)?seaside.y(x,z):poolGroundY(x,z));addDaliThreshold(scene);addDaliStripLevels(scene);addCervantesPatioWalls(scene,skeleton.boundaryReference);addCervantesEastHedge(scene,skeleton.boundaryReference);addRampSteps(scene,skeleton.boundaryReference);addCervantesGardenDoor(scene,skeleton.boundaryReference);addElenaNorth(scene);addCervantesNorthPatios(scene,skeleton.boundaryReference);}
  addDoorSills(scene); // issue #57: door sills, Dalí footpath kerb, south Dalí arch approach
  addMiddlePool(scene, canPlaceDecoration);
  addMiddleSouthGate(scene);
  addElenaGatedEntry(scene);
  addElenaWalkway(scene,!layoutOnly); // portal steps, ramp, patterned floor, signs, doors (data/elena_walkway.json)
  addElenaEastPatios(scene);
  if(skeleton.boundaryReference)addCervantesEastSouthPatios(scene,skeleton.boundaryReference);
  addEvaLawn(scene);
  addEvaLane(scene);
  addEvaWestFrontages(scene);
  if(!layoutOnly)detailSteps.push({label:"Calle Eva west frontages",build:(into)=>addEvaWestFrontageDetails(into)}); // Calle Eva west & Dalí corner bollard, hatches, lantern CCTV, plaques, cypresses, climbers and loquat tree (data/eva_west_frontages.json)
  addAlbertoPassage(scene);
  addSouthPoolPassage(scene);
  addJorgeLane(scene);
  addLoiraBoundary(scene);
  addGregorioRestaurant(scene);
  addGregorioSurroundings(scene);
  addLoiraNorthOutlines(scene);
  addLisaShopNeOutlines(scene);
  addLisaShopStructure(scene);
  if(!layoutOnly)detailSteps.push({label:"Lisa's shop & frontage",build:(into)=>addLisaShopDetails(into)}); // Lisa's Shop facade windows, signage, awning, street lamps, parked cars, pool loungers & planting (data/lisa_shop_details.json)
  addJuanGrisPergolas(scene, liveGroundY);
  if(!layoutOnly)detailSteps.push({label:"Calle Juan Gris details",spatial:true,build:(into,keep)=>addJuanGrisDetails(into,keep)}); // Calle de Juan Gris wall planters, lanterns, pergola drapes, south beds, CALLE DE ALBERTO plaque, covers and Loira verge trees (data/juan_gris_details.json)
  addJuanGrisWestPatios(scene); // Western Juan Gris front-patio tunnel/octagonal tile slabs (data/juan_gris_west_patios.json)
  if(!layoutOnly)detailSteps.push({label:"Juan Gris west patios",build:(into)=>addJuanGrisWestPatioDetails(into)}); // Western Juan Gris front-patio furniture, parasols, terracotta pots, climbers and patio trees (data/juan_gris_west_patios.json)
  addLaneWalls(scene); // garden and patio walls along Calle Elena, Calle Jorge and Calle Cervantes (data/lane_walls.json)
  addCervantesLaneEdges(scene); // Cervantes beds and hedge planters along the lane (data/cervantes_lane_edges.json)
  addCervantesEastStructure(scene); // Cervantes east north lawns, ramped garden wall, seat pillar and brick steps (data/cervantes_east_structure.json)
  if(!layoutOnly)detailSteps.push({label:"Calle Cervantes east",build:(into)=>addCervantesEastDetails(into)}); // Cervantes east planting, candelabra cacti, lanterns, paving accents and south gable details (data/cervantes_east_details.json)
  if(!layoutOnly)detailSteps.push({label:"Cervantes lane planting",spatial:true,build:(into,keep)=>addCervantesLaneEdgePlanting(into,keep)});
  if(!layoutOnly)detailSteps.push({label:"Calle Elena junction",spatial:true,build:(into,keep)=>addElenaJunctionDetails(into,keep)}); // Elena junction lawn trees, cypresses, climbers, lamp and sign (data/elena_junction_details.json)
  if(!layoutOnly)detailSteps.push({label:"Calle Elena north corner",spatial:true,build:(into,keep)=>addElenaNorthCornerDetails(into,keep)}); // Elena north corner: bougainvillea, lantern and CALLE DE ELENA tiles (data/elena_north_corner_details.json)
  addPicassoServiceRoad(scene,!layoutOnly,canPlaceDecoration);
  addPicassoCarPark(scene); // main car park: long east wall and round island kerb (data/picasso_car_park.json)
  addPicassoFormalGardenStructure(scene); // formal parterre kerb, gravel bed and tiered fountain south-east of the car park (data/picasso_formal_garden.json)
  addPicassoServiceFrontage(scene); // south of the car park: hotel lower wing, bin yard and the utility row (data/picasso_service_frontage.json)
  addPicassoBeachLane(scene); // the road on to the beach: tower and the east building's terrace and eaves (data/picasso_beach_lane.json)
  if(!layoutOnly)detailSteps.push({label:"Picasso beach lane",spatial:true,build:(into,keep)=>addPicassoBeachLaneDetails(into,keep)}); // the lane's bollard and drain grate at the paseo
  addPicassoForecourt(scene); // the forecourt: 90 MILES upper block and the plane-tree garden wall (data/picasso_forecourt.json)
  if(!layoutOnly)detailSteps.push({label:"Picasso forecourt",spatial:true,build:(into,keep)=>addPicassoForecourtDetails(into,keep)}); // the 90 MILES sign and the grey containers
  if(!layoutOnly)detailSteps.push({label:"Picasso bin store",spatial:true,build:(into,keep)=>addPicassoBinStoreDetails(into,keep)}); // bin store signs, doors, fire boxes, bougainvillea, ramp and containers (data/picasso_service_frontage.json binStoreDetails)
  addPicassoWestLawn(scene); // the raised grass strip beside Calle de Picasso and its wall at the back of the west bays (data/picasso_west_lawn.json)
  addPicassoFrontPatios(scene); // marked-out front patio areas, enclosing white walls and piers along Calle de Picasso (data/picasso_front_patios.json)
  if(!layoutOnly)detailSteps.push({label:"Picasso front patios",build:(into)=>addPicassoFrontPatioDetails(into)}); // picket gates, clipped hedges, azulejo plaques, planters, furniture and lanterns
  addPicassoEntranceStructure(scene); // north entrance: gatehouse wing walls and the CALLE DE PICASSO plinth (data/picasso_entrance_details.json)
  if(!layoutOnly)detailSteps.push({label:"Picasso north entrance",spatial:true,build:(into,keep)=>addPicassoEntranceDetails(into,keep)}); // north entrance windows, signs, pillar, lantern and planting
  if(!layoutOnly)detailSteps.push({label:"Picasso car park",build:(into)=>addPicassoCarParkDetails(into)}); // car park island planting, central-row palms, west-strip trees, south accessible bays and parked cars (data/picasso_car_park_details.json)
  if(!layoutOnly)detailSteps.push({label:"Dalí car park",build:(into)=>addDaliCarParkDetails(into)}); // Dalí car park: parked cars, west eucalyptus screen, lawn bollards, Eva-corner CCTV and seaward turning details (data/dali_car_park_details.json)
  if(!layoutOnly)detailSteps.push({label:"Dalí coastal patios",build:(into)=>addDaliCoastalPatioDetails(into)}); // Dalí coastal archway facade, tunnel front gardens, SW bougainvillea border, west & south patios (data/dali_coastal_patios.json)
  if(!layoutOnly)detailSteps.push({label:"Dalí frontages, archways & planting",build:(into)=>addDaliFrontageDetails(into)}); // Dalí passage archways, curved-pediment garden wall doors, rejas, balconies, plaques, hatches, Strelitzia, candelabra cactus & planter shrubs (data/dali_frontages.json)
  if(!layoutOnly)detailSteps.push({label:"Picasso formal garden",build:(into)=>addPicassoFormalGardenDetails(into)}); // formal parterre hedges, directory sign + solar lamp, bench, yucca and lower-courtyard trees (data/picasso_formal_garden.json)
  addMiddleSwGateway(scene);
  addNorthWestCanopies(scene,skeleton.buildings);
  addRaisedTerraces(scene);
  addDaliCoastalPatios(scene); // front gardens, terraced patios, low kerbs & white walls around Dalí coastal gate and 6263501UF1366S_part1 (data/dali_coastal_patios.json)
  addDaliFrontages(scene); // stepped white street-side planter boxes and enclosing garden walls along Pintor Dalí (data/dali_frontages.json)
  const gate=addCoastalGate(scene,liveGroundY);
  if(layoutOnly&&skeleton.boundaryReference)addLayoutRoutes(scene,routes,skeleton.boundaryReference,liveGroundY);
  const fenceRings = barrierRings(skeleton.boundaryReference?.barriers ?? []);
  fenceRings.push(...elenaEntryRings());
  fenceRings.push(...groundPlanSolidRings()); // ground-plan planter walls, walls, hedges and fences
  fenceRings.push(...cervantesEastSouthRings()); // issue #89: solid closed south patio frontage
  fenceRings.push(...elenaEastPatioRings()); // issue #38: photographed patio enclosure walls are solid
  fenceRings.push(...evaWallRings(), ...evaWestFrontageRings());
  fenceRings.push(...loiraWallRings(), ...gregorioRestaurantRings(), ...gregorioSurroundingsRings(), ...loiraNorthOutlinesRings(), ...lisaShopNeOutlinesRings(), ...juanGrisPergolaPostRings());
  fenceRings.push(...laneWallRings()); // Calle Elena and Calle Jorge garden and patio walls, doors closed
  fenceRings.push(...cervantesLaneEdgeRings()); // Cervantes beds and hedge planters
  fenceRings.push(...cervantesEastStructureRings()); // Cervantes east north garden wall and seat pillar
  fenceRings.push(...picassoServiceRings());
  fenceRings.push(...picassoCarParkRings()); // long car-park wall and the island are solid
  fenceRings.push(...picassoServiceFrontageRings()); // hotel lower wing, bin yard walls and the utility row
  fenceRings.push(...picassoBeachLaneRings()); // the lane tower and the east terrace wall
  fenceRings.push(...picassoForecourtRings()); // the plane-tree garden wall on the forecourt
  fenceRings.push(...picassoWestLawnRings()); // the retaining wall at the back of the west bays
  fenceRings.push(...picassoFrontPatioRings()); // enclosing white walls along Calle de Picasso front patios (gate openings stay open)
  fenceRings.push(...picassoEntranceRings()); // north-entrance wing walls and plinth
  fenceRings.push(...daliCoastalPatioRings(), ...daliFrontageRings()); // white patio/garden walls along Pintor Dalí and coastal gate
  fenceRings.push(...raisedTerraceRings()); // terrace faces and stair cheeks; openings stay open
  fenceRings.push(...middleSwRings(),...middleSouthRings(),...middlePoolRings()); // traced middle pool gateway and planter are solid
  // Covered walk-throughs remain open; traced patio walls use their own rings.
  const solidBuildings = buildings.filter((b) => !b.passage && b.floors>0);
  const buildingParts=solidBuildings.flatMap(b=>restaurantGroundParts(b, southPoolGroundParts(b,silviaGroundParts(b))).map(p=>({...p,id:b.id})));
  const solids = new Solids([...buildingParts.map((b) => b.id===POOL_TERRACE_ID?poolTerraceRing:b.ring), ...(restaurants ? restaurantFixtureRings() : []), ...silviaWallRings(), ...fenceRings, ...cervantesPatioWallRings(),...cervantesNorthPartitionRings(),...gardenDoorRings(),...elenaNorthRings(),...coastalWallRings(), ...accessWallRings(), ...seaWallRings(skeleton.seaWall?.points ?? [], seaside ? paseoWallCovers : undefined), ...(seaside ? paseoWallRings() : []), ...(seaside && mainPool ? seafrontFenceRings() : []), ...(mainPool ? lawnSolidRings() : []), ...(mainPool ? picassoLawnWallRings() : []), barrakaBarbecueBoat], Object.fromEntries(buildingParts.flatMap((b,i)=>b.id===POOL_TERRACE_ID?[[i,-0.5]]:[])), Object.fromEntries(buildingParts.map((b,i)=>[i,b.holes])));
  const start = centroid(pool.ring);
  const spawn = findSpawn(start, pool.ring, buildings, poolRings);
  let inspectAt: { x: number; z: number; distance: number; pitch: number } | null = null;
  // &inspect=x,z[,distance,pitchDeg,bearingDeg] opens Inspect looking at a map point (x east, z south, not turned), for scripted Inspect renders.
  const inspectQuery=new URLSearchParams(location.search).get("inspect")?.split(",").map(Number);
  let inspectYaw=0;
  if(inspectQuery&&inspectQuery.length>=2&&inspectQuery.every(Number.isFinite)){
    inspectAt={x:inspectQuery[0],z:inspectQuery[1],distance:inspectQuery[2]??40,pitch:(inspectQuery[3]??50)*Math.PI/180};
    inspectYaw=-(inspectQuery[4]??0)*Math.PI/180;
  }
  if (seafrontFocus && skeleton.seafront) {
    const restaurant = centroid(skeleton.seafront.restaurant.ring);
    const safe = skeleton.seafront.paseo.points.filter(([x, z]) => !buildings.some((b) => nearRing(x, z, b.ring, 1.5)));
    safe.sort((a, b) => Math.hypot(a[0] - restaurant.x, a[1] - restaurant.z) - Math.hypot(b[0] - restaurant.x, b[1] - restaurant.z));
    if (safe.length) { spawn[0] = safe[0][0]; spawn[1] = safe[0][1]; }
    const beach = centroid(skeleton.seafront.restaurant.terrace);
    start.x = beach.x; start.z = beach.z;
    document.querySelector("#title")!.textContent = "Paseo · Barraka Beach";
  }
  if (daliFocus && skeleton.boundaryReference) {
    const ref = skeleton.boundaryReference;
    const anchor = { x: ref.walkAnchor[0], z: ref.walkAnchor[1] };
    const road = ref.roads.find((r) => r.name === "Calle Pintor Dalí")!;
    const nearest = road.points.map((p) => ({ p, d: Math.hypot(p[0] - anchor.x, p[1] - anchor.z) })).sort((a, b) => a.d - b.d)[0].p;
    // Project onto the road rather than spawning in a parked bay or hedge.
    let best = { x: nearest[0], z: nearest[1], d: Infinity };
    for (let i = 0; i < road.points.length - 1; i++) {
      const a = road.points[i], b = road.points[i + 1];
      const hit = closestOnSegment(anchor.x, anchor.z, a[0], a[1], b[0], b[1]);
      if (hit.d < best.d) best = hit;
    }
    spawn[0] = best.x; spawn[1] = best.z;
    start.x = best.x + 5; start.z = best.z + 12;
    document.querySelector("#title")!.textContent = "Pintor Dalí";
    // Look across the house-side kerb, low enough that the 0.12 m step reads.
    const fence = ref.barriers[0].points;
    let fenceHit = { x: fence[0][0], z: fence[0][1], d: Infinity };
    for (let i = 0; i < fence.length - 1; i++) {
      const hit = closestOnSegment(best.x, best.z, fence[i][0], fence[i][1], fence[i + 1][0], fence[i + 1][1]);
      if (hit.d < fenceHit.d) fenceHit = hit;
    }
    const hx = best.x - fenceHit.x, hz = best.z - fenceHit.z, hn = Math.hypot(hx, hz) || 1;
    inspectAt = { x: best.x + hx / hn * 6, z: best.z + hz / hn * 6, distance: 8, pitch: 0.28 };
  }
  if (connectionFocus && skeleton.boundaryReference?.connection) {
    const road = skeleton.boundaryReference.roads.find((r) => r.id === "cervantes" || r.name === "Calle Cervantes" || r.name === "Calle Miguel de Cervantes")!;
    [spawn[0], spawn[1]] = road.points[0];
    [start.x, start.z] = road.points[1];
    document.querySelector("#title")!.textContent = "Dalí car park → Cervantes → Picasso car park";
  }
  if (rampFocus && skeleton.boundaryReference?.ramps?.length) {
    const [top,foot] = skeleton.boundaryReference.ramps[0].points;
    const dx=top[0]-foot[0], dz=top[1]-foot[1], length=Math.hypot(dx,dz);
    spawn[0]=foot[0]-dx/length*2; spawn[1]=foot[1]-dz/length*2;
    start.x=top[0]; start.z=top[1];
    document.querySelector("#title")!.textContent = "Calle Cervantes · Elena ramp";
  }
  if(new URLSearchParams(location.search).get("view")==="coastal-gate"){
    spawn[0]=coastalAccess.points[0][0];spawn[1]=coastalAccess.points[0][1];start.x=gate.at[0];start.z=gate.at[1];
    // The link opens in Inspect, so frame the gate there as the Dalí link does.
    inspectAt??={x:gate.at[0],z:gate.at[1],distance:14,pitch:0.6};
  }
  // A link can start the walk anywhere: ?at=x,z stands the player there and &look=x,z faces them
  // that way. Both are in the master map's turned frame (sea downward), in metres.
  const spot = (name: string): Vec2 | undefined => {
    const v = new URLSearchParams(location.search).get(name)?.split(",").map(Number);
    if (!v || v.length !== 2 || !v.every(Number.isFinite)) return undefined;
    const turn = skeleton.viewRotation * Math.PI / 180;
    return [v[0] * Math.cos(turn) + v[1] * Math.sin(turn), -v[0] * Math.sin(turn) + v[1] * Math.cos(turn)];
  };
  if(new URLSearchParams(location.search).get('place')==='silvia'){
    [spawn[0],spawn[1]]=silviaWorld(0,-3.5);[start.x,start.z]=silviaWorld(0,4);
    document.querySelector('#title')!.textContent='Calle Silvia · tunnel';
  }
  const at = spot("at"), look = spot("look"), initialFocus=spot("focus");
  let focusPending=!!initialFocus;
  if (at) { spawn[0] = at[0]; spawn[1] = at[1]; }
  if (look) { start.x = look[0]; start.z = look[1]; }
  player.place(spawn[0], spawn[1], 0);
  const baseGround = (x:number,z:number):number => host && inSilviaFloor(x,z) ? silviaY+.06 : seaside?.inZone(x,z) ? seaside.y(x,z) + 0.06 : siteY(x,z) + stepsGroundOffset(x,z) + elenaWalkwayGroundOffset(x,z) + raisedTerraceGroundOffset(x,z) + doorSillsGroundOffset(x,z) + gardenGroundOffset(x,z,skeleton.boundaryReference) + poolGroundY(x,z) + (restaurants ? restaurantWalkOffset(x,z) : 0) + (skeleton.boundaryReference ? referenceGroundHeight(skeleton.boundaryReference,x,z) : 0.06);
  const world: MoveWorld = {
    solids:new GatedSolids(solids,()=>gate.open),
    coast,
    pools: poolRings,
    maxGroundStep:0.45,
    seaLevel: seaside?.seaY,
    poolFloor: (x,z) => POOL_STAND + (nearbyPools.some(p=>(p.id==="main"||p.id==="toddler")&&pointInRing(x,z,p.ring))?LOWER_POOL_Y:0),
    // The Calle de Jorge arcade floor runs flush from the Dalí ramp to the lawn path (src/south-pool-passage.ts).
    groundHeight: (x,z) => passageFloorY(x,z,baseGround) ?? baseGround(x,z),
    bounds: { minX: centre.x - RADIUS, maxX: centre.x + RADIUS, minZ: centre.z - RADIUS, maxZ: centre.z + RADIUS },
  };

  addSouthPoolPassageFloor(scene, world.groundHeight!);
  if(shotgunMode)player.y=world.groundHeight?.(player.x,player.z)??0;
  bindInput();
  let camYaw = Math.atan2(start.x - spawn[0], -(start.z - spawn[1]));
  let pitch = seafrontFocus ? 0.75 : 0.45;
  let distance = seafrontFocus ? 90 : 6;
  let lookHold = 0;
  type WalkingView='first'|'third';
  const validView=(v:string|null):v is WalkingView=>v==='first'||v==='third';
  const queryView=new URLSearchParams(location.search).get('camera');
  let walkingView:WalkingView|null=validView(queryView)?queryView:shotgunMode?'first':null;
  if(!walkingView){try{const stored=localStorage.getItem('villacana.walk-camera');if(validView(stored))walkingView=stored;}catch{/* Private browsing may deny storage. */}}
  const chooseView=(mode:WalkingView)=>{
    walkingView=mode;pitch=.45;resetPointers();
    try{localStorage.setItem('villacana.walk-camera',mode);}catch{/* The current session still works. */}
    const url=new URL(location.href);url.searchParams.set('camera',mode);history.replaceState(null,'',url);
    const details=new URL(url);if(layoutOnly)details.searchParams.set('details','1');else details.searchParams.delete('details');detailLink.href=details.pathname+details.search;
    if(embedded)parent.postMessage({type:'villacana-camera',mode},location.origin);
  };
  document.querySelector('#camera-first')!.addEventListener('click',()=>chooseView('first'));
  document.querySelector('#camera-third')!.addEventListener('click',()=>chooseView('third'));
  // Far enough back to take in every courtyard on show.
  let farthest = RADIUS * 2.6 * Math.max(1,innerHeight/innerWidth);
  window.addEventListener("resize",()=>{const previous=farthest;farthest=RADIUS*2.6*Math.max(1,innerHeight/innerWidth);if(overview)distance*=farthest/previous;});
  let wasOverview = !overview;
  let savedInspection:{distance:number;pitch:number;yaw:number}|null=null;
  const overviewCentre=new THREE.Vector3(initialFocus?.[0]??centre.x,0.5,initialFocus?.[1]??centre.z);
  const refPlane=new THREE.Plane(new THREE.Vector3(0,1,0),-0.27),raycaster=new THREE.Raycaster();
  /**
   * Rotate and tilt the Inspect camera about the ground point under the pointer
   * (found once per drag), not the screen centre, so that point stays put.
   * camYaw and pitch already hold the new angles; turned and tilted are this frame's change.
   */
  const orbitAbout=(turned:number,tilted:number)=>{
    if(!orbitScreen)return;
    if(!orbitPivot){
      raycaster.setFromCamera(new THREE.Vector2(orbitScreen.x/innerWidth*2-1,-(orbitScreen.y/innerHeight)*2+1),camera);
      const hit=new THREE.Vector3();
      const found=raycaster.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0,1,0),-overviewCentre.y),hit);
      // Near the horizon the hit runs away; then turn about the centre as before.
      orbitPivot=found&&Math.hypot(hit.x-overviewCentre.x,hit.z-overviewCentre.z)<distance*2?{x:hit.x,z:hit.z}:{x:overviewCentre.x,z:overviewCentre.z};
    }
    const p=orbitPivot;
    if(turned){
      // The camera's offset from the centre turns by the same matrix, so the whole rig turns about the pivot.
      const c=Math.cos(turned),s=Math.sin(turned),ox=overviewCentre.x-p.x,oz=overviewCentre.z-p.z;
      overviewCentre.x=p.x+ox*c-oz*s;overviewCentre.z=p.z+ox*s+oz*c;
    }
    const before=pitch-tilted;
    if(tilted&&pitch>.05){
      const h=Math.cos(before)*distance;
      const eye=new THREE.Vector3(overviewCentre.x-Math.sin(camYaw)*h,overviewCentre.y+Math.sin(before)*distance,overviewCentre.z+Math.cos(camYaw)*h);
      // Swing the eye about the horizontal axis through the pivot, then find where the new view meets the ground.
      const pivot=new THREE.Vector3(p.x,overviewCentre.y,p.z);
      eye.sub(pivot).applyAxisAngle(new THREE.Vector3(Math.cos(camYaw),0,Math.sin(camYaw)),-tilted).add(pivot);
      const ahead=(eye.y-overviewCentre.y)/Math.sin(pitch);
      if(ahead>8&&ahead<farthest*8){
        overviewCentre.set(eye.x+Math.sin(camYaw)*Math.cos(pitch)*ahead,overviewCentre.y,eye.z-Math.cos(camYaw)*Math.cos(pitch)*ahead);
        distance=ahead;
      }
    }
  };
  const references=referenceEditor({surface:canvas,labels:mapLabels(skeleton),allowEditing:false,enabled:()=>overview,
    project:(x,z)=>{const p=new THREE.Vector3(x,liveGroundY(x,z)+1,z).project(camera),y=(1-p.y)*innerHeight/2;
      const areas=document.querySelector("#areas")!.getBoundingClientRect();
      const tools=document.querySelector(".reference-tools")?.getBoundingClientRect();
      const top=(areas.height>0?areas.bottom:8)+8;
      const bottom=tools&&tools.height>0?tools.top:innerHeight-16;
      return {x:(p.x+1)*innerWidth/2,y,visible:p.z>-1&&p.z<1&&p.x>-1&&p.x<1&&y>top&&y<bottom-12};},
    unproject:(x,y)=>{raycaster.setFromCamera(new THREE.Vector2(x/innerWidth*2-1,1-y/innerHeight*2),camera);const hit=raycaster.intersectObjects(scene.children,true).find(h=>h.object.userData.referenceSurface);const p=hit?.point??raycaster.ray.intersectPlane(refPlane,new THREE.Vector3());return p&&Math.abs(p.x)<500&&Math.abs(p.z)<500?[p.x,p.z]:null;}
  });
  const controls=document.querySelector<HTMLElement>("#overview-controls")!;
  const action=(id:string,callback:()=>void)=>document.querySelector(id)!.addEventListener("click",callback);
  action("#overview-in",()=>{distance=Math.max(8,distance/1.3);});action("#overview-out",()=>{distance=Math.min(farthest*8,distance*1.3);});
  action("#overview-left",()=>{camYaw-=Math.PI/12;});action("#overview-right",()=>{camYaw+=Math.PI/12;});
  action("#overview-top",()=>{pitch=Math.PI/2;});action("#overview-north",()=>{camYaw=0;});
  let resetInspectAnchor: () => void = () => {};
  const fitArea=()=>{overview=true;inspectionStarted=true;savedInspection=null;overviewCentre.set(centre.x,0.5,centre.z);distance=farthest*0.72;pitch=0.9;camYaw=0;resetPointers();resetInspectAnchor();areaSelect.value="whole-resort";rememberArea("whole-resort");trackEvent("area_jumped",{area_id:"whole-resort",area_name:"Whole resort",source:"fit_button"});};
  action("#overview-fit",fitArea);
  action(".camera-fit",fitArea);
  action(".camera-in",()=>{distance=Math.max(3.5,distance/1.3);});
  action(".camera-out",()=>{distance=Math.min(farthest*3,distance*1.3);});
  const panMode=(pan:boolean)=>{
    overviewPan=pan;
    document.querySelector("#inspection-jump span")!.textContent=inspectHelp();
    document.querySelector("#overview-pan")!.setAttribute("aria-pressed",String(pan));
    document.querySelector("#overview-rotate")!.setAttribute("aria-pressed",String(!pan));
  };
  action("#overview-pan",()=>panMode(true));action("#overview-rotate",()=>panMode(false));
  // A drag grabs the map, as in Google Maps; Orbit swaps it for rotate and tilt.
  panMode(true);
  const rotation=document.querySelector<HTMLInputElement>("#overview-rotation")!;
  rotation.addEventListener("input",()=>{camYaw=-Number(rotation.value)*Math.PI/180;});
  document.querySelector("#overview")!.textContent=overview?"Walk":"Inspect";
  const areaSelect=document.querySelector<HTMLSelectElement>('#inspection-area')!;
  const resortWide=POOL_IDS.filter(id=>id!=="toddler").length>1;
  const targets=inspectionTargets(skeleton).filter(t=>resortWide||t.id==='whole-resort'||t.points.some(([x,z])=>Math.hypot(x-centre.x,z-centre.z)<RADIUS-20));
  if(seaside)targets.push({id:'coastal-gate',name:'Coastal gate',group:'Coast',points:coastalAccess.points});
  for(const group of [...new Set(targets.map(t=>t.group))]){
    const options=document.createElement('optgroup');options.label=group;
    for(const target of targets.filter(t=>t.group===group)){const option=document.createElement('option');option.value=target.id;option.textContent=target.name;options.append(option);}
    areaSelect.append(options);
  }
  let inspectionStarted=false;
  const rememberArea=(id:string)=>{
    const url=new URL(location.href);url.searchParams.set('area',id);url.searchParams.set('view','overview');history.replaceState(null,'',url);
    const detailUrl=new URL(url);if(layoutOnly)detailUrl.searchParams.set('details','1');else detailUrl.searchParams.delete('details');detailLink.href=detailUrl.pathname+detailUrl.search;
    if(embedded)parent.postMessage({type:'villacana-inspect-area',area:id},location.origin);
  };
  const jumpToArea=(id:string, track = true)=>{
    const destination=targets.find(t=>t.id===id);if(!destination)return;
    overview=true;inspectionStarted=true;savedInspection=null;resetPointers();resetInspectAnchor();camYaw=0;areaSelect.value=id;
    if(id==='whole-resort'){overviewCentre.set(centre.x,.5,centre.z);distance=farthest*0.72;pitch=0.9;}
    else{
      const xs=destination.points.map(p=>p[0]),zs=destination.points.map(p=>p[1]);
      const x=(Math.min(...xs)+Math.max(...xs))/2,z=(Math.min(...zs)+Math.max(...zs))/2;
      overviewCentre.set(x,liveGroundY(x,z)+.5,z);pitch=Math.PI/3;
      const halfWidth=(Math.max(...xs)-Math.min(...xs))/2+12,halfDepth=(Math.max(...zs)-Math.min(...zs))/2+12;
      const tan=Math.tan(camera.fov*Math.PI/360);
      distance=Math.max(55,halfWidth/(tan*camera.aspect),halfDepth/(tan*Math.sin(pitch)))*1.25;
    }
    rememberArea(id);
    if(track)trackEvent("area_jumped",{area_id:id,area_name:destination.name,source:"dropdown"});
  };
  // Hand focus back to the view, so the arrow keys move the camera instead of changing the area.
  areaSelect.addEventListener('change',()=>{jumpToArea(areaSelect.value);canvas.focus({preventScroll:true});});
  const initialArea=new URLSearchParams(location.search).get('area');
  if(initialArea && overview)jumpToArea(initialArea,false);
  // Photo labels share the canonical index and always reopen the same selected source.
  const photoLabels=document.createElement("div");photoLabels.className="reference-layer photo-overview-labels";document.body.append(photoLabels);
  const photoButtons:{button:HTMLButtonElement;x:number;z:number;selected:boolean}[]=[];
  const selectedPhoto=new URLSearchParams(location.search).get("photo");
  void fetch(asset("/reference-index.json")).then(r=>r.json()).then((index:{references:{id:string;label:string;camera?:{x:number;z:number}}[]})=>{
    for(const r of index.references) {
      if(!r.camera)continue;
      const button=document.createElement("button");button.hidden=true;button.className="reference-pin";button.textContent=r.id.replace(/\.jpg$/,"");button.title=`${r.id} · ${r.label} · camera location`;
      button.dataset.photoId=r.id;
      button.addEventListener("pointerdown",e=>e.stopPropagation());
      button.addEventListener("click",()=>{if(embedded)parent.postMessage({type:"villacana-map",photo:r.id},location.origin);else location.href=asset("/")+`?view=map&photo=${encodeURIComponent(r.id)}`;});
      photoLabels.append(button);photoButtons.push({button,x:r.camera.x,z:r.camera.z,selected:r.id===selectedPhoto});
    }
    photoButtons.sort((a,b)=>Number(b.selected)-Number(a.selected));
  });
  const photoToggle=document.createElement("button");photoToggle.id="overview-photo-labels";photoToggle.textContent="Photo labels";photoToggle.setAttribute("aria-pressed",String(!!selectedPhoto));document.querySelector("#overview-advanced")!.append(photoToggle);
  let showPhotoLabels=!!selectedPhoto;photoToggle.setAttribute("aria-pressed",String(showPhotoLabels));
  const mobilePhotos=document.querySelector<HTMLButtonElement>("#mobile-photos")!;
  const setPhotoLabels=(on:boolean)=>{showPhotoLabels=on;photoToggle.setAttribute("aria-pressed",String(on));mobilePhotos.setAttribute("aria-pressed",String(on));};
  setPhotoLabels(showPhotoLabels);
  photoToggle.addEventListener("click",()=>setPhotoLabels(!showPhotoLabels));
  mobilePhotos.addEventListener("click",()=>setPhotoLabels(!showPhotoLabels));
  document.querySelector("#mobile-map")!.addEventListener("click",()=>{
    if(embedded)parent.postMessage({type:"villacana-map"},location.origin);
    else location.href=asset("/")+"?view=map";
  });
  const updatePhotoLabels=()=>{
    photoLabels.hidden=!overview||!showPhotoLabels;
    if(!overview||!showPhotoLabels)return;
    const boxes:number[][]=[];
    for(const p of photoButtons) {
      const v=new THREE.Vector3(p.x,liveGroundY(p.x,p.z)+1,p.z).project(camera),x=(v.x+1)*innerWidth/2,y=(1-v.y)*innerHeight/2;
      const box=[x,y,x+90,y+27],fits=v.z>-1&&v.z<1&&x>0&&x<innerWidth-95&&y>50&&y<innerHeight-155&&(!boxes.some(b=>box[0]<b[2]&&box[2]>b[0]&&box[1]<b[3]&&box[3]>b[1])||p.selected);
      p.button.hidden=!fits;if(fits){p.button.style.left=`${x}px`;p.button.style.top=`${y}px`;boxes.push(box);}
    }
  };
  const fog = scene.fog as THREE.Fog;
  const target = new THREE.Vector3();
  const clock = new THREE.Clock();

  /** Build a detail step into its own group, lift it onto the ground like the rest, and show it. */
  const runDetail=(step:(typeof detailSteps)[number],keep:(x:number,z:number)=>boolean)=>{
    const into=new THREE.Scene();
    into.userData={decorationClearance:scene.userData.decorationClearance,protectedRoutes:scene.userData.protectedRoutes,layoutOnly};
    step.build(into,keep);
    drapeScene(into,buildings);
    if(batching)batchStatic(into,64,drawDistance);
    into.userData.noDrape=true;
    if(into.children.length)scene.add(into);
  };
  // Nearest first: rings of distance from where the camera looks when the details start.
  const RINGS=[60,140,Infinity];
  const RING_LABELS=["near","mid","far"];
  const pendingDetails:{label:string;run:()=>void}[]=[];
  let totalDetailSteps=0;
  let loaderDone=false;
  if(!deferDetails){for(const step of detailSteps)runDetail(step,()=>true);detailSteps.length=0;}
  await loadStep(58, 92, "Draping terrain & batching geometry…", "drape");
  // Everything is built on the flat; now lift it onto the ground heights.
  drapeScene(scene, buildings);
  settleMiddlePoolPathCover(scene);
  if(!deferDetails)startKit();
  if (new URLSearchParams(location.search).get("export") === "kit") void kitParts.then((parts) => { (window as unknown as { villacanaKit: unknown }).villacanaKit = parts; });
  // Keep the existing finite garden paving visible on the newly surveyed ground.
  const gardenPaving=scene.getObjectByName('silvia-exit-path-fragment') as THREE.Mesh|undefined;
  if(gardenPaving){scene.updateMatrixWorld(true);const old=gardenPaving.geometry;gardenPaving.geometry=refine(old,(x,z)=>Math.max(0,siteY(x,z)-silviaY),gardenPaving.matrixWorld);if(gardenPaving.geometry!==old)old.dispose();}
  if(new URLSearchParams(location.search).get("checkSurface")==="elena")(window as unknown as {villacanaElenaSurfaces:unknown}).villacanaElenaSurfaces=elenaSurfaceSamples(scene,skeleton.boundaryReference?.roads??[],world.groundHeight??liveGroundY);
  // &debugScene=1 exposes the scene for scripted probes (scripts/probe_ground.cjs).
  if (new URLSearchParams(location.search).has("debugScene")) (window as unknown as { villacanaScene: THREE.Scene }).villacanaScene = scene;
  if (photoView || new URLSearchParams(location.search).get("export") === "model") exportModel(scene, skeleton, liveGroundY, world.groundHeight ?? liveGroundY);
  const cameraBlockers:THREE.Object3D[]=[];
  scene.traverse(o=>{if((o as THREE.Mesh).isMesh&&(o.userData.structural||/^(T01-|T02-|T03-|T04-)/.test(o.name)))cameraBlockers.push(o);});
  const walkCameraRay=new THREE.Raycaster(),walkCameraDirection=new THREE.Vector3();
  const nearestAreaAt=(x:number,z:number)=>{
    let best:{id:string;name:string;distanceM:number}={id:'whole-resort',name:'Whole resort',distanceM:0};
    let bestDist=Infinity;
    for(const t of targets){
      if(t.id==='whole-resort'||!t.points.length)continue;
      let d=Infinity;
      for(const [px,pz] of t.points){const h=Math.hypot(px-x,pz-z);if(h<d)d=h;}
      if(d<bestDist){bestDist=d;best={id:t.id,name:t.name,distanceM:Number(d.toFixed(1))};}
    }
    return best;
  };
  const initialPlayTool=pageQuery.get("mode")==="notes"?"notes":"shotgun";
  const shotgun=shotgunMode ? createShotgun({scene,camera,canvas,ignoreObject:player.group,
    centre:centroid(shown[0].ring),groundY:liveGroundY,
    available:()=>!overview&&!references.active()&&canvas.dataset.ready==='true'&&(!embedded||parent.document.body.dataset.appView!=='map'),
    resetInput:()=>resetPointers(),
    resetPlayer:()=>{player.place(spawn[0],spawn[1],0);player.y=world.groundHeight?.(player.x,player.z)??0;camYaw=Math.atan2(start.x-spawn[0],-(start.z-spawn[1]));pitch=.45;},
    cameraMode:()=>walkingView==='third'?'third':'first',
    setCameraMode:(mode)=>chooseView(mode),
    initialTool:initialPlayTool,
    onToolChange:(mode)=>{
      const url=new URL(location.href);
      if(mode==='notes')url.searchParams.set('mode','notes');else url.searchParams.delete('mode');
      history.replaceState(null,'',url);
      if(embedded)parent.postMessage({type:'villacana-play-tool',mode},location.origin);
    },
    currentArea:()=>({...nearestAreaAt(player.x,player.z),x:player.x,z:player.z}),
    captureSnapshot:()=>{
      finish.render();
      const dir=new THREE.Vector3(0,0,-1).applyQuaternion(camera.quaternion);
      const area=nearestAreaAt(player.x,player.z);
      const yawDeg=(((-camYaw*180/Math.PI)%360)+360)%360;
      const pitchDeg=(pitch*180)/Math.PI;
      return {
        cleanDataUrl:canvas.toDataURL('image/png'),
        imageWidth:canvas.width||innerWidth,
        imageHeight:canvas.height||innerHeight,
        cameraPosition:[Number(camera.position.x.toFixed(3)),Number(camera.position.y.toFixed(3)),Number(camera.position.z.toFixed(3))],
        cameraQuaternion:[camera.quaternion.x,camera.quaternion.y,camera.quaternion.z,camera.quaternion.w],
        cameraLookAt:[Number(target.x.toFixed(3)),Number(target.y.toFixed(3)),Number(target.z.toFixed(3))],
        cameraDirection:[Number(dir.x.toFixed(4)),Number(dir.y.toFixed(4)),Number(dir.z.toFixed(4))],
        cameraFov:camera.fov,
        cameraAspect:camera.aspect,
        yawDeg,
        pitchDeg,
        view:walkingView==='third'?'third':'first',
        playerPosition:[Number(player.x.toFixed(3)),Number(player.y.toFixed(3)),Number(player.z.toFixed(3))],
        area,
      };
    },
  }):null;

  if(batching)batchStatic(scene,64,drawDistance);
  const detailDistance=drawDistance?createDetailDistance(scene,lodScale):null;
  if(detailDistance&&new URLSearchParams(location.search).has("debugScene"))(window as unknown as {villacanaDrawDistance:unknown}).villacanaDrawDistance=detailDistance;
  if(deferDetails&&detailSteps.length){
    playLoader?.set(65, "Loading resort details…");
    inspectLoader?.set(65, "Loading resort details…", "details", `${detailSteps.length} modules`);
    inspectLoader?.dock();
  }else{
    playLoader?.set(95, "Rendering first frame…");
    inspectLoader?.set(98, "Rendering first frame…", "drape");
  }
  const patioGuides=wallGuides(scene,liveGroundY,(points)=>{
    const at=centroid(points);overviewCentre.set(at.x,liveGroundY(at.x,at.z)+.5,at.z);
    const span=Math.max(...points.map(p=>Math.hypot(p[0]-at.x,p[1]-at.z)));
    distance=Math.max(22,Math.min(100,span*3));pitch=1.05;resetInspectAnchor();
  });
  const stroll = (() => {
    let totalWalkDistanceM = 0;
    let totalInspectPanM = 0;
    let totalWalkSeconds = 0;
    let totalInspectSeconds = 0;
    let lastSummaryWalkDistanceM = 0;
    let lastSummaryInspectPanM = 0;
    let lastSummaryWalkSeconds = 0;
    let lastSummaryInspectSeconds = 0;
    let lastSummaryAreasCount = 0;
    let lastSampleMs = performance.now();
    let lastFlushMs = performance.now();
    let lastPlayerPos: [number, number] | null = null;
    let lastInspectPos: [number, number] | null = null;
    let wasPaused = false;
    let currentNamedArea: string | null = initialArea && initialArea !== "whole-resort" ? initialArea : null;
    const areasVisited = new Set<string>(currentNamedArea ? [currentNamedArea] : []);
    return {
      resetInspectAnchor() { lastInspectPos = null; },
      pause() {
        wasPaused = true;
        lastPlayerPos = null;
        lastInspectPos = null;
      },
      visitArea(id: string) {
        if (id && id !== "whole-resort") {
          currentNamedArea = id;
          areasVisited.add(id);
        } else {
          currentNamedArea = null;
        }
      },
      sample(now: number, isOverview: boolean, px: number, pz: number, ox: number, oz: number) {
        if (wasPaused) {
          wasPaused = false;
          lastSampleMs = now;
          lastPlayerPos = isOverview ? null : [px, pz];
          lastInspectPos = isOverview ? [ox, oz] : null;
          return;
        }
        if (now - lastSampleMs < 500) return;
        const elapsedSec = Math.min((now - lastSampleMs) / 1000, 1);
        lastSampleMs = now;
        if (isOverview) {
          totalInspectSeconds += elapsedSec;
          if (lastInspectPos) {
            const d = Math.hypot(ox - lastInspectPos[0], oz - lastInspectPos[1]);
            if (d < 40) totalInspectPanM += d;
          }
          lastInspectPos = [ox, oz];
          lastPlayerPos = null;
        } else {
          totalWalkSeconds += elapsedSec;
          if (lastPlayerPos) {
            const d = Math.hypot(px - lastPlayerPos[0], pz - lastPlayerPos[1]);
            if (d < 20) totalWalkDistanceM += d;
          }
          lastPlayerPos = [px, pz];
          lastInspectPos = null;
        }
        if (now - lastFlushMs >= 60_000) this.flush("periodic", isOverview);
      },
      flush(reason: "periodic" | "hidden" | "pagehide", isOverview: boolean) {
        const deltaSeconds = (totalWalkSeconds - lastSummaryWalkSeconds) + (totalInspectSeconds - lastSummaryInspectSeconds);
        const deltaWalkM = totalWalkDistanceM - lastSummaryWalkDistanceM;
        const deltaInspectM = totalInspectPanM - lastSummaryInspectPanM;
        if (deltaSeconds < 5 && deltaWalkM < 1 && deltaInspectM < 1 && areasVisited.size === lastSummaryAreasCount) return;
        lastSummaryWalkSeconds = totalWalkSeconds;
        lastSummaryInspectSeconds = totalInspectSeconds;
        lastSummaryWalkDistanceM = totalWalkDistanceM;
        lastSummaryInspectPanM = totalInspectPanM;
        lastSummaryAreasCount = areasVisited.size;
        lastFlushMs = performance.now();
        trackEvent("stroll_summary", {
          trigger: reason,
          active_seconds: Math.round(totalWalkSeconds + totalInspectSeconds),
          walk_seconds: Math.round(totalWalkSeconds),
          inspect_seconds: Math.round(totalInspectSeconds),
          walk_distance_m: Math.round(totalWalkDistanceM * 10) / 10,
          inspect_pan_m: Math.round(totalInspectPanM * 10) / 10,
          delta_seconds: Math.round(deltaSeconds),
          delta_walk_distance_m: Math.round(deltaWalkM * 10) / 10,
          delta_inspect_pan_m: Math.round(deltaInspectM * 10) / 10,
          areas_visited: [...areasVisited],
          areas_count: areasVisited.size,
          current_area: currentNamedArea,
          current_view: isOverview ? "overview" : "walk",
        });
      },
    };
  })();
  resetInspectAnchor = () => stroll.resetInspectAnchor();
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") stroll.flush("hidden", overview);
  });
  window.addEventListener("pagehide", () => stroll.flush("pagehide", overview));
  const scorecard=areaScorecard(scene,liveGroundY,(id)=>stroll.visitArea(id));
  const gateButton=document.querySelector<HTMLButtonElement>("#gate-control")!;
  gateButton.addEventListener("click",()=>{gate.setOpen(!gate.open);gateButton.textContent=gate.open?"Close coastal gate":"Open coastal gate";});
  trackEvent("scene_loaded", {
    view: overview ? "overview" : "walk",
    device_type: detectDeviceType(),
    render_tier: layoutOnly ? "layout" : finish.occlusion ? "high" : "medium",
    details_enabled: !layoutOnly,
    ambient_occlusion: finish.occlusion,
    pixel_ratio: renderer.getPixelRatio(),
    static_batching: batching,
    pools: POOL_IDS.join(","),
    initial_area: initialArea ?? "whole-resort",
    embedded,
    load_ms: Math.round(performance.now() - bootStartMs),
  });
  renderer.setAnimationLoop(() => {
    const dt = Math.min(clock.getDelta(), 0.05);
    if(embedded && parent.document.body.dataset.appView === "map"){stroll.pause();return;}
    readKeys();
    if(shotgun&&!shotgun.playing()){input.moveX=input.moveZ=input.lookDx=input.lookDy=0;input.jump=input.run=false;}
    const currentRoute=document.querySelector<HTMLElement>("#current-route")!;
    const nearbyNames=routes.map(r=>({name:r.name,d:Math.min(...r.points.slice(1).map((b,i)=>closestOnSegment(player.x,player.z,...r.points[i],...b).d)),width:r.width})).filter(r=>r.d<r.width/2+.7).sort((a,b)=>a.d-b.d);
    const routeNames=[...new Set(nearbyNames.map(r=>r.name))].slice(0,2);currentRoute.hidden=overview||!routeNames.length;currentRoute.textContent=routeNames.join(" · ");
    // Walking: offered beside the gate. Inspect: offered while the view is centred on it.
    gateButton.hidden=overview?Math.hypot(overviewCentre.x-gate.at[0],overviewCentre.z-gate.at[1])>12:Math.hypot(player.x-gate.at[0],player.z-gate.at[1])>6;
    if(!overview && !references.active() && (!shotgun||shotgun.playing())) player.update(dt, input, world, camYaw);
    scorecard.update(overview?overviewCentre.x:player.x,overview?overviewCentre.z:player.z);
    stroll.sample(performance.now(), overview, player.x, player.z, overviewCentre.x, overviewCentre.z);

    const inCloseSpace=!!host && (silviaCloseCamera(player.x,player.z)||(host.holes??[]).some(r=>pointInRing(player.x,player.z,r)));
    const firstPerson=!overview && (walkingView==='first'||(walkingView===null&&(shotgunMode||inCloseSpace)));
    document.querySelector('#camera-first')!.setAttribute('aria-pressed',String(firstPerson));
    document.querySelector('#camera-third')!.setAttribute('aria-pressed',String(!overview&&!firstPerson));
    document.querySelector<HTMLElement>('#walk-pad')!.hidden=overview;
    document.querySelector<HTMLElement>('#walk-touch-help')!.hidden=overview;
    const moving = input.moveX * input.moveX + input.moveZ * input.moveZ > 0.04;
    if (input.lookDx || input.lookDy) lookHold = 0.9;
    lookHold = Math.max(0, lookHold - dt);
    const turned = input.lookDx * 0.0045;
    camYaw += turned;
    const switchedView = overview !== wasOverview;
    if (overview !== wasOverview) {
      // The overview button jumps between walking height and looking down on the whole area.
      if(!overview && inspectionStarted)savedInspection={distance,pitch,yaw:camYaw};
      wasOverview = overview;
      controls.hidden=!overview;
      document.querySelector<HTMLElement>("#walk-camera")!.hidden=overview;
      document.querySelector<HTMLElement>("#jump")!.hidden=overview;
      document.querySelector("#overview")!.textContent=overview?"Walk":"Inspect";
      document.querySelector<HTMLElement>("#help")!.hidden=overview;
      backdrop.visible=!overview&&!layoutOnly;
      document.querySelector("#help")!.textContent=overview?inspectHelp():"WASD or left thumb to walk · drag to look";
      if(overview && !inspectionStarted){
        camYaw=0;inspectionStarted=true;
        if(inspectAt){camYaw=inspectYaw;overviewCentre.set(inspectAt.x,inspectQuery?liveGroundY(inspectAt.x,inspectAt.z)+0.5:0.5,inspectAt.z);distance=inspectAt.distance;pitch=inspectAt.pitch;}
        else{distance=focusPending?Math.min(110,farthest):farthest*0.72;pitch=focusPending?Math.PI/3:0.9;}
      }
      if(overview && savedInspection){({distance,pitch,yaw:camYaw}=savedInspection);savedInspection=null;}
      if(!overview){distance=6;pitch=.45;}focusPending=false;
    }
    const pitchBefore = pitch;
    pitch = clamp(pitch + input.lookDy * 0.0035, firstPerson ? -.65 : .15, overview ? Math.PI/2 : firstPerson ? 1.55 : 1.45);
    if(overview&&!switchedView&&orbitScreen&&(turned||pitch!==pitchBefore))orbitAbout(turned,pitch-pitchBefore);
    const zoomedFrom=distance;
    distance = clamp(distance * Math.exp(input.zoom * 0.08), overview ? 8 : 3.5, (overview?farthest*8:farthest*3));
    if(overview&&zoomAnchor&&distance!==zoomedFrom){
      // Keep the ground under the pinch where it is: move the centre toward it as the camera closes in.
      raycaster.setFromCamera(new THREE.Vector2(zoomAnchor.x/innerWidth*2-1,-(zoomAnchor.y/innerHeight)*2+1),camera);
      const ground=new THREE.Plane(new THREE.Vector3(0,1,0),-overviewCentre.y),hit=new THREE.Vector3();
      if(raycaster.ray.intersectPlane(ground,hit)&&Math.hypot(hit.x-overviewCentre.x,hit.z-overviewCentre.z)<zoomedFrom*3){
        const pull=1-distance/zoomedFrom;
        overviewCentre.x+=(hit.x-overviewCentre.x)*pull;overviewCentre.z+=(hit.z-overviewCentre.z)*pull;
      }
    }
    zoomAnchor=null;
    // Push the haze back as the camera rises, so the layout stays clear from above.
    fog.near = 90 + distance * 1.5;
    fog.far = 260 + distance * 3;
    if (!overview && !firstPerson && lookHold === 0 && moving) camYaw = dampAngle(camYaw, player.yaw, dt * 2.2);

    if(overview) {
      const scale=2*Math.tan(camera.fov*Math.PI/360)*distance/innerHeight;
      const dx=panDx*scale-input.moveX*dt*distance*0.4, dz=panDy*scale/Math.max(.2,Math.sin(pitch))-input.moveZ*dt*distance*0.4;
      overviewCentre.x-=Math.cos(camYaw)*dx+Math.sin(camYaw)*dz;
      overviewCentre.z-=Math.sin(camYaw)*dx-Math.cos(camYaw)*dz;
      target.copy(overviewCentre);
    } else target.set(player.x, player.y + 1.3, player.z);
    panDx=panDy=0;
    const hd = Math.cos(pitch) * distance;
    const closeCamera=firstPerson;
    camera.position.set(target.x - Math.sin(camYaw) * hd, target.y + Math.sin(pitch) * distance, target.z + Math.cos(camYaw) * hd);
    if(closeCamera){
      // First-person clearance under the low ceiling; keep normal walking controls.
      camera.position.set(player.x,player.y+1.6,player.z);
      target.set(player.x+Math.sin(camYaw),player.y+1.6-Math.sin(pitch-.45),player.z-Math.cos(camYaw));
      player.group.visible=false;
    }else{
      player.group.visible=!overview;
      if(!overview){
        // Keep the third-person camera in front of opaque walls and ceilings.
        walkCameraDirection.copy(camera.position).sub(target);const desired=walkCameraDirection.length();walkCameraDirection.normalize();
        walkCameraRay.set(target,walkCameraDirection);walkCameraRay.far=desired;
        const hit=walkCameraRay.intersectObjects(cameraBlockers,false)[0];
        if(hit){const reach=Math.max(.15,hit.distance-.2);camera.position.copy(target).addScaledVector(walkCameraDirection,reach);player.group.visible=reach>2.2;}
      }
    }
    const walkingFov=shotgunMode&&!overview&&firstPerson?70:!overview&&!firstPerson&&inCloseSpace?70:55;
    if(camera.fov!==walkingFov){camera.fov=walkingFov;camera.updateProjectionMatrix();}
    camera.lookAt(target);
    // Looking through a photo's camera replaces the walking camera (src/photo-camera.ts).
    if (photoView) { photoView.apply(camera, innerWidth, innerHeight); player.group.visible = false; }
    pools.update(clock.elapsedTime);
    if (sea) sea.material.uniforms.time.value = clock.elapsedTime * 0.35;
    camera.updateMatrixWorld();
    shotgun?.update(dt,moving);
    document.querySelector<HTMLElement>(".reference-tools")!.style.bottom=`calc(${controls.offsetHeight+24}px + env(safe-area-inset-bottom))`;
    patioGuides.update(overview&&!photoView);
    const bearing=((Math.round(-camYaw*180/Math.PI)%360)+360)%360;
    rotation.value=String(bearing);
    document.querySelector("#overview-bearing")!.textContent=`${bearing}°`;
    controls.dataset.area=areaSelect.value;controls.dataset.pitch=pitch.toFixed(4);controls.dataset.maxDistance=(farthest*8).toFixed(2);canvas.dataset.avatarVisible=String(player.group.visible);
    controls.dataset.distance=distance.toFixed(2);controls.dataset.bearing=String(bearing);
    controls.dataset.centre=`${target.x.toFixed(2)},${target.z.toFixed(2)}`;
    references.update();updatePhotoLabels();
    detailDistance?.update(camera,!overview,clock.elapsedTime);
    finish.render();
    if(deferDetails&&detailSteps.length&&!pendingDetails.length){
      const [fx,fz]=overview?[overviewCentre.x,overviewCentre.z]:[player.x,player.z];
      const ring=(x:number,z:number)=>RINGS.findIndex(r=>Math.hypot(x-fx,z-fz)<r);
      for(let r=0;r<RINGS.length;r++){
        for(const step of detailSteps)if(step.spatial)pendingDetails.push({label:`${step.label} (${RING_LABELS[r]})`,run:()=>runDetail(step,(x,z)=>ring(x,z)===r)});
        // The pieces that cannot be split by place go in after the nearest ring.
        if(r===0){for(const step of detailSteps)if(!step.spatial)pendingDetails.push({label:step.label,run:()=>runDetail(step,()=>true)});pendingDetails.push({label:"3D facade kit",run:startKit});}
      }
      detailSteps.length=0;
      totalDetailSteps=pendingDetails.length;
    }else if(pendingDetails.length){
      const next=pendingDetails.shift()!;
      next.run();
      if((playLoader||inspectLoader)&&totalDetailSteps>0){
        const completed=totalDetailSteps-pendingDetails.length;
        const pct=65+Math.round((completed/Math.max(1,totalDetailSteps))*35);
        const msg=`Loading ${next.label} (${completed}/${totalDetailSteps})…`;
        playLoader?.set(pct,msg);
        inspectLoader?.set(pct,msg,"details",`${completed}/${totalDetailSteps}`);
      }
    }
    // Ready for checks and photo renders once the details (if shown) are all in.
    canvas.dataset.details=layoutOnly?"off":pendingDetails.length||detailSteps.length?"loading":"done";
    if(!pendingDetails.length&&!detailSteps.length){
      canvas.dataset.ready="true";
      if(!loaderDone){
        loaderDone=true;
        playLoader?.done();
        inspectLoader?.done();
      }
    }
    canvas.dataset.player=`${player.x.toFixed(3)},${player.z.toFixed(3)}`;canvas.dataset.closeCamera=String(closeCamera);canvas.dataset.cameraView=overview?"overview":firstPerson?"first":"third";canvas.dataset.move=`${input.moveX.toFixed(2)},${input.moveZ.toFixed(2)}`;canvas.dataset.yaw=camYaw.toFixed(4);

    input.jump = false;
    input.lookDx = 0;
    input.lookDy = 0;
    input.zoom = 0;
  });
}

function findSpawn(centre: { x: number; z: number }, pool: Vec2[], buildings: SkeletonBuilding[], pools: Vec2[][]): Vec2 {
  for (let r = 7; r < 30; r += 1.5) {
    for (let a = Math.PI; a < Math.PI * 3; a += Math.PI / 8) {
      const x = centre.x + Math.sin(a) * r;
      const z = centre.z + Math.cos(a) * r;
      if (pointInRing(x, z, pool) || pools.some((ring) => pointInRing(x, z, ring))) continue;
      if (buildings.some((b) => nearRing(x, z, b.ring, 1.5))) continue;
      return [x, z];
    }
  }
  return [centre.x, centre.z];
}

function nearRing(x: number, z: number, ring: Vec2[], margin: number): boolean {
  if (pointInRing(x, z, ring)) return true;
  return ring.some((p) => Math.hypot(p[0] - x, p[1] - z) < margin);
}

/**
 * A 4.8 m square of pale travertine-like slabs, 0.6 by 0.4 m in staggered rows,
 * each a slightly different cream with a little mottling and a grey joint.
 */
export function deckSlabCanvas(): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = c.height = 384;
  const g = c.getContext("2d")!, perMetre = 80;
  g.fillStyle = "#b9ad97";
  g.fillRect(0, 0, 384, 384);
  const tones = ["#ece2cc", "#e6dac0", "#f0e8d6", "#e2d4b8", "#eadfc6"];
  for (let row = 0; row < 12; row++) {
    const y = row * 0.4 * perMetre, offset = row % 2 ? 0.3 * perMetre : 0;
    for (let col = -1; col < 9; col++) {
      const x = col * 0.6 * perMetre + offset;
      g.fillStyle = tones[(row * 7 + col * 3 + 12) % tones.length];
      g.fillRect(x + 1.5, y + 1.5, 0.6 * perMetre - 1.5, 0.4 * perMetre - 1.5);
    }
  }
  for (let i = 0; i < 3600; i++) {
    g.fillStyle = i % 2 ? "rgba(150,130,100,0.10)" : "rgba(255,255,255,0.12)";
    g.fillRect(hash(i, 4.1) * 384, hash(i, 8.3) * 384, 1 + hash(i, 2.7) * 5, 1 + hash(i, 6.2) * 3);
  }
  return c;
}

/** A Show-details piece: adds to `into` whatever of it stands where `keep` says. */
type DetailBuild = (into: THREE.Scene, keep: (x: number, z: number) => boolean) => void;

async function addGround(scene: THREE.Scene, skeleton: Skeleton, centre: { x: number; z: number }, pools: Vec2[][],hasSilvia:boolean,restaurants:boolean): Promise<DetailBuild | undefined> {
  const cover = skeleton.cover;
  const image = await new THREE.ImageLoader().loadAsync(asset(cover.image));
  const w = cover.maxX - cover.minX;
  const h = cover.maxZ - cover.minZ;

  // Redraw the part of the cover around this area larger and softened, so the
  // edges between grass, path and deck are soft lines instead of squares.
  const span = RADIUS + 25;
  const size = 2048;
  const paint = document.createElement("canvas");
  paint.width = paint.height = size;
  const pctx = paint.getContext("2d")!;
  pctx.fillStyle = skeleton.cover.classes.paving;
  pctx.fillRect(0, 0, size, size);
  // Draw the classes crisp, then round their edges class by class below.
  pctx.imageSmoothingEnabled = false;
  const perMetre = image.width / w;
  pctx.drawImage(
    image,
    (centre.x - span - cover.minX) * perMetre,
    (centre.z - span - cover.minZ) * perMetre,
    span * 2 * perMetre,
    span * 2 * perMetre,
    0,
    0,
    size,
    size,
  );
  pctx.imageSmoothingEnabled = true;
  // The cover's 25 cm cells leave stair-stepped edges, and softening them by blurring
  // leaves in-between colours that read as a pale halo between deck and lawn. Blur
  // each class on its own and keep the strongest: smooth curves, no mixed colours.
  smoothClassEdges(pctx, size, Object.values(skeleton.cover.classes), Math.max(3, (size / (span * 2)) * 0.5));
  // The measured pool decks keep their clean curved edge (src/pool-deck.ts).
  paintPoolDecks(pctx, size, [centre.x - span, centre.z - span], span * 2, skeleton.pools, skeleton.cover.classes.deck, skeleton.cover.classes.lawn);
  // Where the ground plan is traced its clean edges replace the raster classes' wobbly ones.
  paintGroundPlan(pctx, (x, z) => [(x - (centre.x - span)) / (span * 2) * size, (z - (centre.z - span)) / (span * 2) * size], { ...skeleton.cover.classes, lawn: skeleton.cover.classes.lawn, deck: skeleton.cover.classes.deck });
  // Paint short blades all over the lawn so it reads as grass right to its edges.
  const painted = pctx.getImageData(0, 0, size, size).data;
  // Keep classification pixels intact, but make the rendered turf less saturated.
  const turf=new ImageData(new Uint8ClampedArray(painted),size,size);
  const lawnColour=skeleton.cover.classes.lawn,lr=parseInt(lawnColour.slice(1,3),16),lg=parseInt(lawnColour.slice(3,5),16),lb=parseInt(lawnColour.slice(5,7),16);
  for(let k=0;k<painted.length;k+=4) if(Math.abs(painted[k]-lr)+Math.abs(painted[k+1]-lg)+Math.abs(painted[k+2]-lb)<30) {
    const v=(hash(k,2.1)-.5)*14;turf.data[k]=105+v;turf.data[k+1]=124+v;turf.data[k+2]=78+v;
  }
  pctx.putImageData(turf,0,0);
  // Lanes and patios are paved in square terracotta tiles, laid square to the houses.
  const rgbOf = (hex: string) => [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16)];
  const paving = rgbOf(skeleton.cover.classes.paving);
  const tiled = document.createElement("canvas");
  tiled.width = tiled.height = size;
  const tctx = tiled.getContext("2d")!;
  const mask = tctx.createImageData(size, size);
  for (let k = 0; k < painted.length; k += 4) {
    if (Math.abs(painted[k] - paving[0]) + Math.abs(painted[k + 1] - paving[1]) + Math.abs(painted[k + 2] - paving[2]) < 36) mask.data[k + 3] = 255;
  }
  tctx.putImageData(mask, 0, 0);
  const tilePx = Math.max(4,Math.round((size / (span * 2)) * 0.4));
  const swatch = document.createElement("canvas");swatch.width=swatch.height=tilePx*4;
  swatch.getContext("2d")!.drawImage(pavingCanvas(),0,0,swatch.width,swatch.height);
  const pattern = tctx.createPattern(swatch, "repeat")!;
  pattern.setTransform(new DOMMatrix().rotate(-skeleton.viewRotation));
  tctx.globalCompositeOperation = "source-in";
  tctx.fillStyle = pattern;
  tctx.fillRect(0, 0, size, size);
  // Local materials are clipped by the existing paving mask, preserving lawn and footprints.
  tctx.globalCompositeOperation = "source-atop";
  paintSeawardPaving(tctx,skeleton,centre,span,size);
  paintElenaPaving(tctx,skeleton.boundaryReference?.roads??[],centre,span,size);
  pctx.drawImage(tiled, 0, 0);

  const lawn = skeleton.cover.classes.lawn;
  const lawnRgb = [parseInt(lawn.slice(1, 3), 16), parseInt(lawn.slice(3, 5), 16), parseInt(lawn.slice(5, 7), 16)];
  pctx.lineCap = "round";
  pctx.lineWidth = 0.6;
  for (let i = 0; i < 90000; i++) {
    const x = Math.floor(hash(i, 1.7) * size);
    const y = Math.floor(hash(i, 9.1) * size);
    const k = (y * size + x) * 4;
    if (Math.abs(painted[k] - lawnRgb[0]) + Math.abs(painted[k + 1] - lawnRgb[1]) + Math.abs(painted[k + 2] - lawnRgb[2]) > 30) continue;
    pctx.strokeStyle = ["#62744c", "#7c895f", "#526644", "#9d9b75"][i % 4];
    pctx.beginPath();
    pctx.moveTo(x, y);
    pctx.lineTo(x + (hash(i, 3.3) - 0.5) * 2, y - 1 - hash(i, 5.9) * 2);
    pctx.stroke();
  }
  if (seaside) {
    // Cut the flat sheet away seaward of the paseo; the sand there has its own heights.
    const turn = skeleton.viewRotation * Math.PI / 180, out: Vec2 = [Math.sin(turn) * 3000, Math.cos(turn) * 3000];
    // Carry the edge on past both ends of the mapped paseo.
    const far = (a: Vec2, b: Vec2): Vec2 => [b[0] + (b[0] - a[0]) * 50, b[1] + (b[1] - a[1]) * 50];
    const edge = [far(seaside.edge[1], seaside.edge[0]), ...seaside.edge, far(seaside.edge[seaside.edge.length - 2], seaside.edge[seaside.edge.length - 1])], first = edge[0], last = edge[edge.length - 1];
    const px = ([x, z]: Vec2): [number, number] => [(x - (centre.x - span)) / (span * 2) * size, (z - (centre.z - span)) / (span * 2) * size];
    pctx.globalCompositeOperation = "destination-out";
    pctx.beginPath();
    [...edge, [last[0] + out[0], last[1] + out[1]] as Vec2, [first[0] + out[0], first[1] + out[1]] as Vec2].forEach((p, i) => i ? pctx.lineTo(...px(p)) : pctx.moveTo(...px(p)));
    pctx.fill();
    pctx.globalCompositeOperation = "source-over";
  }
  // Classification stays separate from colour, so repeating detail never spills
  // onto paving, pool cutouts or the sea. It uses the existing lawn pixels.
  const lawnMask=document.createElement("canvas");lawnMask.width=lawnMask.height=size;
  const maskContext=lawnMask.getContext("2d")!,lawnPixels=maskContext.createImageData(size,size);
  for(let k=0;k<painted.length;k+=4) {
    const isLawn=Math.abs(painted[k]-lr)+Math.abs(painted[k+1]-lg)+Math.abs(painted[k+2]-lb)<30;
    lawnPixels.data[k]=isLawn?255:0;lawnPixels.data[k+3]=255;
  }
  maskContext.putImageData(lawnPixels,0,0);
  // Pool deck (red), terracotta paving (green) and crazy-paving paths (blue) get their
  // surfaces from the material at full resolution. Local paving designs keep their own.
  const localPaving=document.createElement("canvas");localPaving.width=localPaving.height=size;
  const localContext=localPaving.getContext("2d")!;
  paintSeawardPaving(localContext,skeleton,centre,span,size);
  paintElenaPaving(localContext,skeleton.boundaryReference?.roads??[],centre,span,size);
  const local=localContext.getImageData(0,0,size,size).data;
  const deckRgb=rgbOf(skeleton.cover.classes.deck),pathRgb=rgbOf(skeleton.cover.classes.path);
  const detailMask=document.createElement("canvas");detailMask.width=detailMask.height=size;
  const detailContext=detailMask.getContext("2d")!,detailPixels=detailContext.createImageData(size,size);
  const is=(k:number,c:number[])=>painted[k]===c[0]&&painted[k+1]===c[1]&&painted[k+2]===c[2];
  for(let k=0;k<painted.length;k+=4) {
    detailPixels.data[k]=is(k,deckRgb)?255:0;
    detailPixels.data[k+1]=is(k,paving)&&!local[k+3]?255:0;
    detailPixels.data[k+2]=is(k,pathRgb)?255:0;
    detailPixels.data[k+3]=255;
  }
  detailContext.putImageData(detailPixels,0,0);
  const texture = new THREE.CanvasTexture(paint);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  const material=groundMaterial(texture,lawnMask,span*2,{mask:detailMask,slabs:deckSlabCanvas(),turn:skeleton.viewRotation});
  // The ground is one sheet with the pools cut out of it.
  const showLowerDeck=pools.some(r=>pointInRing(...r[0],lowerPoolRing));
  const groundHoles=showLowerDeck?[...pools.filter(r=>!pointInRing(...r[0],lowerPoolRing)),sheetCutRing]:[...pools];
  const cutSilvia=hasSilvia&&silviaSlabFloor.every(([x,z])=>Math.abs(x-centre.x)<span&&Math.abs(z-centre.z)<span);
  if(cutSilvia)groundHoles.push(silviaSlabFloor);
  const restaurantFloors=restaurantFloorHoles(centre,span,restaurants);
  if(restaurantFloors.length)groundHoles.push(...restaurantFloors);
  const geometry = groundSheet([centre.x - span, centre.z - span], [centre.x + span, centre.z + span],
    groundHoles);
  if(showLowerDeck) for(const ring of lowerPoolHoles) {const island=new THREE.Mesh(new THREE.ShapeGeometry(shapeOf(ring)).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:"#c78667",roughness:0.95}));island.userData.referenceSurface=true;scene.add(island);}
  const at = geometry.getAttribute("position");
  const uv = geometry.getAttribute("uv");
  for (let i = 0; i < at.count; i++) {
    uv.setXY(i, (at.getX(i) - (centre.x - span)) / (span * 2), 1 - (at.getZ(i) - (centre.z - span)) / (span * 2));
  }
  if(showLowerDeck) {
  const lowerGeometry=lowerPoolSurface(pools.filter(r=>pointInRing(...r[0],lowerPoolRing)));
  const lowerUv:number[]=[];const lowerAt=lowerGeometry.getAttribute("position");
  for(let i=0;i<lowerAt.count;i++) lowerUv.push((lowerAt.getX(i)-(centre.x-span))/(span*2),1-(lowerAt.getZ(i)-(centre.z-span))/(span*2));
  lowerGeometry.setAttribute("uv",new THREE.Float32BufferAttribute(lowerUv,2));
  const lowerGround=new THREE.Mesh(lowerGeometry,material);lowerGround.receiveShadow=true;lowerGround.userData.referenceSurface=true;lowerGround.userData.siteSide="lowered";scene.add(lowerGround);
  // The garden falling to the low end of the paseo wall, cut out of the sheet with the lowered lawn.
  const gardenGeometry=gardenFallSurface(),gardenUv:number[]=[],gardenAt=gardenGeometry.getAttribute("position");
  for(let i=0;i<gardenAt.count;i++) gardenUv.push((gardenAt.getX(i)-(centre.x-span))/(span*2),1-(gardenAt.getZ(i)-(centre.z-span))/(span*2));
  gardenGeometry.setAttribute("uv",new THREE.Float32BufferAttribute(gardenUv,2));
  const gardenGround=new THREE.Mesh(gardenGeometry,material);gardenGround.receiveShadow=true;gardenGround.userData.referenceSurface=true;scene.add(gardenGround);
  }
  // The sheet follows the surveyed ground: drapeScene bends it over siteY like the roads.
  const ground = new THREE.Mesh(geometry, material);
  ground.receiveShadow = true;
  ground.userData.referenceSurface=true;
  if(showLowerDeck)ground.userData.siteSide="street";
  scene.add(ground);
  // Close the exposed sides of the ground cut at its existing slab boundary.
  // This visual fill changes neither top surfaces nor walking/collision heights.
  if(cutSilvia){
    const positions:number[]=[],uvs:number[]=[],floor=liveGroundY(SILVIA_DATUM.x,SILVIA_DATUM.z)+.05;
    const vertex=(x:number,y:number,z:number)=>{positions.push(x,y,z);uvs.push((x-centre.x+span)/(span*2),1-(z-centre.z+span)/(span*2));};
    for(let edge=0;edge<silviaSlabFloor.length;edge++){const a=silviaSlabFloor[edge],b=silviaSlabFloor[(edge+1)%silviaSlabFloor.length],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.1);
      for(let j=0;j<n;j++){const point=(t:number)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];const p=point(j/n),q=point((j+1)/n),low=(p:number[])=>Math.min(floor-.01,siteY(p[0],p[1])-.01),high=(p:number[])=>Math.max(floor,siteY(p[0],p[1])+.006);
        for(const [v,y] of [[p,low(p)],[q,low(q)],[q,high(q)],[p,low(p)],[q,high(q)],[p,high(p)]] as [number[],number][])vertex(v[0],y,v[1]);
      }
    }
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));geo.computeVertexNormals();
    const edge=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({map:texture,roughness:1,side:THREE.DoubleSide}));edge.name='silvia-ground-cut-edge';edge.userData.noDrape=true;edge.receiveShadow=true;scene.add(edge);
  }

  // Plants grow according to the ground cover: trees on planting, tufts on lawn.
  const probe = document.createElement("canvas");
  probe.width = image.width;
  probe.height = image.height;
  const ctx = probe.getContext("2d", { willReadFrequently: true })!;
  ctx.drawImage(image, 0, 0);
  const data = ctx.getImageData(0, 0, image.width, image.height).data;
  const classes = Object.entries(skeleton.cover.classes).map(([name, hex]) => ({
    name,
    rgb: [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16)],
  }));
  const coverAt = (x: number, z: number): string => {
    const px = Math.floor(((x - cover.minX) / w) * image.width);
    const pz = Math.floor(((z - cover.minZ) / h) * image.height);
    if (px < 0 || pz < 0 || px >= image.width || pz >= image.height) return "";
    const i = (pz * image.width + px) * 4;
    let best = "";
    let bestD = 60;
    for (const c of classes) {
      const d = Math.abs(data[i] - c.rgb[0]) + Math.abs(data[i + 1] - c.rgb[1]) + Math.abs(data[i + 2] - c.rgb[2]);
      if (d < bestD) {
        bestD = d;
        best = c.name;
      }
    }
    return best;
  };
  const scatter = (step: number, wanted: string, reach: number): SpritePlacement[] => {
    const out: SpritePlacement[] = [];
    for (let x = centre.x - reach; x <= centre.x + reach; x += step) {
      for (let z = centre.z - reach; z <= centre.z + reach; z += step) {
        const jx = x + (hash(x, z) - 0.5) * step * 0.9;
        const jz = z + (hash(z, x) - 0.5) * step * 0.9;
        // The cover test is cheap and rules out most points, so it goes first.
        if (coverAt(jx, jz) !== wanted) continue;
        // Nothing grows on the sand.
        if (seaside?.inZone(jx, jz)) continue;
        if (inMiddlePoolReview(jx, jz) || inEvaLawn(jx, jz) || inEvaLane(jx, jz) || inPicassoFormalGarden(jx, jz)) continue;
        out.push({ x: jx, y:poolGroundY(jx,jz), z: jz, scale: 0.75 + hash(x + 7, z) * 0.5 });
      }
    }
    return out;
  };
  if(layoutOnly)return undefined;
  // The planting is a Show-details piece, added with the others once Layout is on screen
  // (see detailSteps in boot): scattered once, then added a ring of distance at a time.
  let trees: SpritePlacement[] | undefined, grass: SpritePlacement[] = [];
  return (into, keep) => {
    if (!trees) {
      // Inside the courtyard every tree is placed by hand from the photos, so the
      // scattered ones only fill in beyond it.
      const fromCourt = (p: SpritePlacement) => Math.min(...COURTS.map((c) => Math.hypot(p.x - c.x, p.z - c.z)));
      // Beyond the resort block the backdrop has the trees, from the aerial (src/backdrop.ts).
      trees = scatter(3.6, "planting", RADIUS).filter((p) => fromCourt(p) > COURTYARD && !inElenaNorthReview(p.x, p.z) && inResortBlock(p.x, p.z));
      // Tufts only near the courtyards; the painted blades cover lawns further off.
      const onDeck = onPoolDeck(skeleton.pools, 0.2);
      grass = scatter(0.8, "lawn", RADIUS).filter((p) => fromCourt(p) < 45 && !inElenaNorthReview(p.x, p.z) && !onDeck(p.x, p.z)).map((p) => ({ ...p, scale: 0.16 + hash(p.x, p.z) * 0.14 }));
    }
    addSprites(into, "tree", trees.filter((p) => keep(p.x, p.z)));
    addSprites(into, "grass", grass.filter((p) => keep(p.x, p.z)));
  };
}

function shapeOf(ring: Vec2[], holes: Vec2[][] = []): THREE.Shape {
  // Shape y is north, so the extruded solid can be laid flat with one turn.
  const shape = new THREE.Shape(ring.map(([x, z]) => new THREE.Vector2(x, -z)));
  for (const hole of holes) shape.holes.push(new THREE.Path(hole.map(([x, z]) => new THREE.Vector2(x, -z))));
  return shape;
}

function addBuildings(scene: THREE.Scene, buildings: SkeletonBuilding[], floorHeight: number): void {
  const wall = plasterMaterial(WALL);
  const grey = new THREE.MeshStandardMaterial({ color: ROOF_GREY, roughness: 0.95 });
  // Roof terraces are tiled in terracotta; extrusion caps carry UVs in metres.
  const terrace = new THREE.MeshStandardMaterial({ color: "#ffffff", map: surfaceTexture("paving"), roughness: 0.9 });
  for (const b of buildings) {
    if (b.notStanding) continue; // registry outline only: the aerial shows open paseo and sand there (issue #41)
    const c = centroid(b.ring);
    // A zero-storey enclosure is not evidence of a solid house or measured walls.
    const height = b.id === BARRAKA_BUILDING ? barrakaWallHeight : b.floors > 0 ? b.floors * floorHeight : .035;
    // A covered walk-through is only the storey above; the lane runs under it.
    const lift = b.id===SILVIA_HOST?3.35:b.id===SILVIA_CANOPY?2.98:b.passage ? PASSAGE_HEADROOM : 0;
    // The plain kiosk on the main-pool lawn has a pale flat roof on the aerial, not a tiled terrace.
    const cap = PLAIN_LAWN_BUILDINGS.has(b.id) ? grey : b.floors === 0 || hash(c.x, c.z) < 0.22 ? terrace : grey;
    if (b.id === SOUTH_POOL_HOST) {
      const base: Vec2 = [c.x, c.z];
      const storey = (part: { ring: Vec2[]; holes: Vec2[][] }, y: number, depth: number, name: string) => {
        const geo = new THREE.ExtrudeGeometry(shapeOf(part.ring, part.holes), { depth, bevelEnabled: false });
        geo.rotateX(-Math.PI / 2);
        const mesh = new THREE.Mesh(geo, [cap, wall]);
        mesh.position.y = y; mesh.castShadow = mesh.receiveShadow = true;
        mesh.userData.base = base; mesh.userData.structural = true; mesh.name = name;
        scene.add(mesh);
      };
      for (const part of southPoolGroundParts(b, [{ ring: b.ring, holes: b.holes ?? [] }])) storey(part, 0, floorHeight, "south-pool-passage-ground");
      for (const part of southPoolUpperParts(b)) storey(part, floorHeight, Math.max(floorHeight, height - floorHeight), "south-pool-passage-upper");
      const outline=new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(b.ring.map(([x,z])=>new THREE.Vector3(x,height+.012,z))),new THREE.LineBasicMaterial({color:"#59564e"}));
      outline.userData.base=base;scene.add(outline);
      continue;
    }
    const shell = restaurantShell(b.id);
    if (shell && b.floors > 0) {
      const base: Vec2 = [c.x, c.z];
      const y0 = pointInRing(c.x, c.z, lowerPoolRing) ? LOWER_POOL_Y : seaside?.inZone(c.x, c.z) ? seaside.y(c.x, c.z) : 0;
      shell.parts.forEach((part, pi) => {
        const geo = new THREE.ExtrudeGeometry(shapeOf(part.ring, part.holes), { depth: restaurantWallHeight, bevelEnabled: false });
        geo.rotateX(-Math.PI / 2);
        const mesh = new THREE.Mesh(geo, [cap, wall]);
        mesh.position.y = y0; mesh.castShadow = mesh.receiveShadow = true;
        mesh.userData.base = base; mesh.userData.structural = true;
        mesh.name = pi === 0 ? `building:${b.id}` : `building-wall:${b.id}`;
        scene.add(mesh);
      });
      const roofGeo = new THREE.ExtrudeGeometry(shapeOf(b.ring, b.holes), { depth: Math.max(0.12, height - restaurantWallHeight), bevelEnabled: false });
      roofGeo.rotateX(-Math.PI / 2);
      const roof = new THREE.Mesh(roofGeo, [cap, wall]);
      roof.position.y = y0 + restaurantWallHeight; roof.castShadow = roof.receiveShadow = true;
      roof.userData.base = base; roof.userData.structural = true; roof.name = `building-roof:${b.id}`;
      scene.add(roof);
      const outline = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(b.ring.map(([x, z]) => new THREE.Vector3(x, height + 0.012, z))), new THREE.LineBasicMaterial({ color: "#59564e" }));
      outline.position.y = y0; outline.userData.base = base; scene.add(outline);
      continue;
    }
    // Barraka's white mass is only the upper storey. The glazed lower restaurant is drawn with the facade.
    const skirt = b.id === BARRAKA_BUILDING ? barrakaLowerHead : 0;
    const geometry = new THREE.ExtrudeGeometry(shapeOf(b.id===POOL_TERRACE_ID?poolTerraceRing:b.ring, b.holes), { depth: height - lift - skirt, bevelEnabled: false });
    geometry.rotateX(-Math.PI / 2);
    const mesh = new THREE.Mesh(geometry, b.id === BARRAKA_BUILDING ? [wall, wall] : [cap, wall]);
    mesh.position.y = lift;
    if(b.id===POOL_TERRACE_ID) {mesh.position.y=LOWER_POOL_Y;mesh.userData.referenceSurface=true;}
    // A building on the lowered lawn stands on it.
    else if(pointInRing(c.x,c.z,lowerPoolRing)) mesh.position.y=LOWER_POOL_Y;
    // A building out on the sand stands at the beach's height.
    else if(seaside?.inZone(c.x,c.z)) mesh.position.y=seaside.y(c.x,c.z);
    if (skirt) mesh.position.y += skirt;
    mesh.castShadow = mesh.receiveShadow = true;
    // A house keeps one floor level: the ground height at its middle (the tunnel's host, on its lane).
    const base:Vec2 = b.id===SILVIA_HOST ? [SILVIA_DATUM.x,SILVIA_DATUM.z] : [c.x, c.z];
    mesh.userData.base = base;
    // The beach height is already in position.y. Adding the survey height as well
    // buried Barraka about 2.1 m, so the white storey sat on the sand.
    if (b.id === BARRAKA_BUILDING) mesh.userData.noDrape = true;
    mesh.name=`building:${b.id}`;mesh.userData.structural=true;
    scene.add(mesh);
    if(b.id===SILVIA_HOST){for(const part of silviaGroundParts(b)){
      const lowerGeo=new THREE.ExtrudeGeometry(shapeOf(part.ring,part.holes),{depth:3.35,bevelEnabled:false});lowerGeo.rotateX(-Math.PI/2);
      const lower=new THREE.Mesh(lowerGeo,[cap,wall]);lower.castShadow=lower.receiveShadow=true;lower.userData.base=base;lower.userData.structural=true;lower.name='silvia-host-ground';scene.add(lower);
    }}
    const outline=new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(b.ring.map(([x,z])=>new THREE.Vector3(x,height-skirt+.012,z))),new THREE.LineBasicMaterial({color:b.floors>0?"#59564e":"#936347"}));
    outline.position.y=mesh.position.y-lift;outline.userData.base=base;
    if (b.id === BARRAKA_BUILDING) outline.userData.noDrape = true;
    scene.add(outline);
  }
}

function addShutters(scene: THREE.Scene, buildings: SkeletonBuilding[], floorHeight: number, kitWalls: Set<string>): void {
  const houses = buildings.filter((b) => b.floors > 0);
  const windows: THREE.Matrix4[] = [];
  const doors: THREE.Matrix4[] = [];
  const surrounds: THREE.Matrix4[] = [];
  const up = new THREE.Vector3(0, 1, 0);
  for (const b of houses) {
    const ring = b.ring;
    for (let i = 0; i < ring.length; i++) {
      const [ax, az] = ring[i];
      const [bx, bz] = ring[(i + 1) % ring.length];
      const length = Math.hypot(bx - ax, bz - az);
      if (length < 2.6 || kitWalls.has(`${b.id}:${i}`) || PLAIN_LAWN_BUILDINGS.has(b.id)) continue;
      let nx = (bz - az) / length;
      let nz = -(bx - ax) / length;
      const mx = (ax + bx) / 2;
      const mz = (az + bz) / 2;
      if (pointInRing(mx + nx * 0.3, mz + nz * 0.3, ring)) {
        nx = -nx;
        nz = -nz;
      }
      if (plainForOpenings(mx, mz, nx, nz)) continue; // photo-plain faces (data/plain_fronts.json)
      const count = Math.max(1, Math.floor(length / 3.1));
      const turn = new THREE.Quaternion().setFromAxisAngle(up, Math.atan2(nx, nz));
      for (let k = 0; k < count; k++) {
        const t = (k + 0.5) / count;
        const x = ax + (bx - ax) * t + nx * 0.04;
        const z = az + (bz - az) * t + nz * 0.04;
        // A wall shared with the next house has no openings.
        if (houses.some((o) => o !== b && pointInRing(x + nx * 0.5, z + nz * 0.5, o.ring))) continue;
        if (inAlbertoPorch(x + nx * 0.3, z + nz * 0.3)) continue; // the porch's own back wall: plaque and hatch in src/alberto-passage.ts
        if (inSouthPoolPassage(x, z)) continue; // the Jorge passage mouths keep their own arches
        if (inJorgePlainWall(x, z)) continue; // plain garden walls west of Calle Guillermo (IMG_2773)
        for (let f = 0; f < b.floors; f++) {
          if(b.id===SILVIA_HOST && f===0 && silviaCloseCamera(x,z))continue;
          if(f===0 && (replacesLaneGroundOpening(x,z)||inElenaWalkway(x,z)))continue; // the walkway's own doors are in src/elena-walkway.ts
          const door = f === 0 && hash(x, z) < 0.3;
          const y = f * floorHeight + (door ? 1.05 : 1.3);
          (door ? doors : windows).push(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), turn, new THREE.Vector3(1, 1, 1)));
          // A white moulding over each opening, and a sill under the windows.
          const head = y + (door ? 1.05 : 0.9) + 0.14;
          surrounds.push(new THREE.Matrix4().compose(new THREE.Vector3(x + nx * 0.05, head, z + nz * 0.05), turn, new THREE.Vector3(1.5, 0.16, 0.16)));
          if (!door) surrounds.push(new THREE.Matrix4().compose(new THREE.Vector3(x + nx * 0.05, y - 0.95, z + nz * 0.05), turn, new THREE.Vector3(1.35, 0.1, 0.2)));
        }
      }
    }
  }
  const material = new THREE.MeshStandardMaterial({ map: slatTexture(), roughness: 0.8, side: THREE.DoubleSide, alphaTest: 0.5 });
  const place = (geometry: THREE.PlaneGeometry, list: THREE.Matrix4[]) => {
    const mesh = new THREE.InstancedMesh(geometry, material, list.length);
    list.forEach((matrix, i) => mesh.setMatrixAt(i, matrix));
    scene.add(mesh);
  };
  place(new THREE.PlaneGeometry(1.15, 1.8), windows);
  place(new THREE.PlaneGeometry(1.15, 2.1), doors);
  const mouldings = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color: WALL, roughness: 0.9 }), surrounds.length);
  surrounds.forEach((matrix, i) => mouldings.setMatrixAt(i, matrix));
  mouldings.castShadow = true;
  scene.add(mouldings);
}

/** Low white garden walls round the lawn, with hedges growing over them in places. */
function addGardenWalls(scene: THREE.Scene, walls: Vec2[], reference?: BoundaryReference): void {
  // A continuous wall: a straight run between each pair of neighbouring points,
  // with a slim round joint at each point so curves stay smooth.
  const m = new THREE.Matrix4();
  const still = new THREE.Quaternion();
  const up = new THREE.Vector3(0, 1, 0);
  const material = new THREE.MeshStandardMaterial({ color: WALL, roughness: 0.95 });
  const runs: THREE.Matrix4[] = [];
  for (let i = 0; i < walls.length; i++) {
    for (let j = i + 1; j < walls.length; j++) {
      const dx = walls[j][0] - walls[i][0], dz = walls[j][1] - walls[i][1];
      const length = Math.hypot(dx, dz);
      if (length > 0.8) continue;
      const turn = new THREE.Quaternion().setFromAxisAngle(up, -Math.atan2(dz, dx));
      runs.push(new THREE.Matrix4().compose(new THREE.Vector3(walls[i][0] + dx / 2, 0.5, walls[i][1] + dz / 2), turn, new THREE.Vector3(length, 1, 0.34)));
    }
  }
  const lengths = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), material, runs.length);
  runs.forEach((matrix, i) => lengths.setMatrixAt(i, matrix));
  const blocks = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.17, 0.17, 1.0, 10), material, walls.length);
  walls.forEach(([x, z], i) => {
    m.compose(new THREE.Vector3(x, 0.5, z), still, new THREE.Vector3(1, 1, 1));
    blocks.setMatrixAt(i, m);
  });
  blocks.castShadow = blocks.receiveShadow = lengths.castShadow = lengths.receiveShadow = true;
  scene.add(blocks, lengths);

  // Hedges come in runs: a few metres of hedge, then bare wall.
  const hedged = walls.filter(([x, z]) => hash(Math.floor(x / 4), Math.floor(z / 4)) < 0.5 && !bareGardenWall(x, z) && !reference?.roads.some((road) => road.surface === "terracotta" && roadHeight(road,x,z).distance < road.width/2 + 1.5));
  const place = ([x, z]: Vec2): SpritePlacement => ({ x, y: 0.55, z, scale: 0.9 + hash(x, z) * 0.3 });
  const flowering = (p: Vec2) => hash(Math.floor(p[0] / 8), Math.floor(p[1] / 8)) < 0.5;
  addSprites(scene, "hibiscus_hedge", hedged.filter(flowering).map(place));
  addSprites(scene, "hedge", hedged.filter((p) => !flowering(p)).map(place));
}

/** Photo barrel tiles on a unit box scaled to width by depth, the columns running down the slope. */
function porchTiles(width: number, depth: number): THREE.MeshStandardMaterial {
  const scaled = (t: THREE.Texture) => { const c = t.clone(); c.repeat.set(width / photoMetres("roof-tiles"), depth / photoMetres("roof-tiles")); return c; };
  return new THREE.MeshStandardMaterial({ map: scaled(photoTexture("roof-tiles")), normalMap: scaled(photoTexture("roof-tiles", true)), roughness: 0.9 });
}

/**
 * Front porches on walls that face open ground: a clay-tiled
 * lean-to roof, and on two-storey houses a balcony: wooden under that roof,
 * or a plain wrought-iron one.
 */
function addPorches(scene: THREE.Scene, buildings: SkeletonBuilding[], floorHeight: number): void {
  const protectedRoutesForPorches=(scene.userData.protectedRoutes??[]) as import("./route-clearance").ProtectedRoute[];
  const houses = buildings.filter((b) => b.floors > 0);
  const blocked = (x: number, z: number) => houses.some((o) => pointInRing(x, z, o.ring));
  const up = new THREE.Vector3(0, 1, 0);
  const side = new THREE.Vector3(1, 0, 0);
  const parts: Record<"white" | "tile" | "wood" | "iron" | "canvas", THREE.Matrix4[]> = { white: [], tile: [], wood: [], iron: [], canvas: [] };
  const climbers: SpritePlacement[] = [];
  const WIDTH = 3.4;
  const DEPTH = 1.5;

  for (const b of houses) {
    if (PLAIN_LAWN_BUILDINGS.has(b.id)) continue; // the plain kiosk on the main-pool lawn
    const ring = b.ring;
    for (let i = 0; i < ring.length; i++) {
      const [ax, az] = ring[i];
      const [bx, bz] = ring[(i + 1) % ring.length];
      const length = Math.hypot(bx - ax, bz - az);
      if (length < WIDTH + 0.6) continue;
      if(inCervantesWallReview((ax+bx)/2,(az+bz)/2)||inDaliThreshold((ax+bx)/2,(az+bz)/2))continue;
      const tx = (bx - ax) / length;
      const tz = (bz - az) / length;
      let nx = tz;
      let nz = -tx;
      if (pointInRing((ax + bx) / 2 + nx * 0.3, (az + bz) / 2 + nz * 0.3, ring)) {
        nx = -nx;
        nz = -nz;
      }
      const turn = new THREE.Quaternion().setFromAxisAngle(up, Math.atan2(nx, nz));
      const count = Math.floor(length / (WIDTH + 1.6)) || 1;
      for (let k = 0; k < count; k++) {
        const t = (k + 0.5) / count;
        const x = ax + (bx - ax) * t;
        const z = az + (bz - az) * t;
        if(b.id===SILVIA_HOST && silviaCloseCamera(x,z))continue;
        if(inSouthPoolPassage(x,z))continue;
        if(inJorgePlainFront(x,z)||inJorgePlainWall(x,z))continue;
        if(inLaneFrontageBand(x,z))continue;
        if(inLawnPlainFront(x,z,nz))continue;
        if(plainForPorches(x,z,nx,nz))continue; // photo-plain faces (data/plain_fronts.json)
        if(inNorthWestCanopy(x+nx*1.3,z+nz*1.3,WIDTH/2))continue;
        if(!routeClearance(protectedRoutesForPorches,x+nx*1.3,z+nz*1.3,WIDTH/2))continue;
        // Only where the house looks out over a lane or garden.
        if ([1, 2.5, 4.5].some((d) => blocked(x + nx * d, z + nz * d))) continue;
        // A box given in porch space: across the wall, up, and out from it.
        const box = (list: THREE.Matrix4[], across: number, y: number, out: number, sx: number, sy: number, sz: number, tilt = 0) => {
          const q = tilt ? turn.clone().multiply(new THREE.Quaternion().setFromAxisAngle(side, tilt)) : turn;
          const p = new THREE.Vector3(x + tx * across + nx * out, y, z + tz * across + nz * out);
          list.push(new THREE.Matrix4().compose(p, q, new THREE.Vector3(sx, sy, sz)));
        };
        const top = Math.min(b.floors, 2) * floorHeight - 0.35;
        // Half the balconies are wooden with a little tiled roof; the rest are plain iron.
        const wooden = b.floors < 2 || hash(x * 3.1, z * 1.7) < 0.5;
        if (wooden) {
          box(parts.tile, 0, top - 0.22, DEPTH / 2 + 0.1, WIDTH + 0.3, 0.12, DEPTH + 0.5, 0.3);
        }
        if (!wooden) {
          // Plain fronts get a patio: sometimes an awning and a climber.
          const pick = hash(x * 0.7, z * 2.3), photographed = inPhotographedFrontage(x, z, nx, nz);
          if (pick < 0.45 && !photographed) box(parts.canvas, 0, 2.55, 1.0, WIDTH, 0.05, 2.1, 0.32);
          if (pick > 0.6 && !photographed) climbers.push({ x: x + tx * (WIDTH / 2) + nx * 0.25, y: 1.2, z: z + tz * (WIDTH / 2) + nz * 0.25 });
        }
        if (b.floors >= 2) {
          const rail = wooden ? parts.wood : parts.iron;
          const bar = wooden ? 0.07 : 0.03;
          const depth = wooden ? DEPTH : 0.7;
          box(parts.white, 0, floorHeight - 0.08, depth / 2, WIDTH, 0.16, depth);
          box(rail, 0, floorHeight + 0.95, depth - 0.05, WIDTH, bar + 0.02, bar + 0.02);
          for (let r = -6; r <= 6; r++) box(rail, (r * WIDTH) / 13, floorHeight + 0.5, depth - 0.05, bar, 0.9, bar);
          if (wooden) {
            for (const edge of [-WIDTH / 2 + 0.1, WIDTH / 2 - 0.1]) {
              box(parts.wood, edge, floorHeight + (top - floorHeight - 0.5) / 2, DEPTH - 0.1, 0.12, top - floorHeight - 0.5, 0.12);
            }
          }
        }
      }
    }
  }
  addSprites(scene, "bougainvillea", climbers);
  const colours = { white: WALL, tile: "#b9663f", wood: SHUTTER, iron: "#1d1b1a", canvas: "#efe6d2" };
  const unit = new THREE.BoxGeometry(1, 1, 1);
  for (const key of ["white", "tile", "wood", "iron", "canvas"] as const) {
    const mesh = new THREE.InstancedMesh(unit, key === "tile" ? porchTiles(WIDTH + 0.3, DEPTH + 0.5) : new THREE.MeshStandardMaterial({ color: colours[key], roughness: 0.9 }), parts[key].length);
    parts[key].forEach((matrix, i) => mesh.setMatrixAt(i, matrix));
    mesh.castShadow = key === "white" || key === "tile" || key === "canvas";
    mesh.receiveShadow = true;
    scene.add(mesh);
  }
}

/** Brown wooden Persian-blind slats in an arched frame. */
function slatTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 112;
  const g = c.getContext("2d")!;
  // An arched opening: everything outside the arch stays see-through.
  g.beginPath();
  g.moveTo(2, 110);
  g.lineTo(2, 30);
  g.quadraticCurveTo(2, 2, 32, 2);
  g.quadraticCurveTo(62, 2, 62, 30);
  g.lineTo(62, 110);
  g.closePath();
  g.fillStyle = "#4a2a14";
  g.fill();
  g.clip();
  g.fillStyle = SHUTTER;
  g.fillRect(5, 5, 54, 104);
  g.fillStyle = "#5b3519";
  for (let y = 8; y < 108; y += 6) g.fillRect(5, y, 54, 2);
  g.fillStyle = "#4a2a14";
  g.fillRect(31, 2, 2, 108);
  const texture = new THREE.CanvasTexture(c);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** Hand-placed things from the skeleton, each drawn according to its kind. */
function addProps(scene: THREE.Scene, poolRings: Vec2[][], props: Skeleton["props"]): void {
  const white = plasterMaterial(WALL);
  const steel = new THREE.MeshStandardMaterial({ color: "#c9d1d6", roughness: 0.25, metalness: 0.8 });
  const canvas = new THREE.MeshStandardMaterial({ color: "#efe6d2", roughness: 0.9 });
  const mesh = new THREE.MeshStandardMaterial({ color: "#6f6a64", roughness: 0.8 });
  const blueLounger = new THREE.MeshStandardMaterial({ color: "#4096d2", roughness: 0.8 });
  const sprites: Partial<Record<SpriteKind, SpritePlacement[]>> = {};
  const fittings: Partial<Record<PoolFitting, FittingPlace[]>> = {};
  const parasols: PropPlace[] = [];
  const sunLoungers: PropPlace[] = [];
  const blueLoungers: PropPlace[] = [];
  const plantPots: PropPlace[] = [];
  const add = (mesh: THREE.Mesh, x: number, y: number, z: number) => {
    mesh.position.set(x, y+groundY(x,z), z);
    mesh.castShadow = true;
    scene.add(mesh);
    return mesh;
  };
  for (const p of props) {
    switch (p.kind) {
      case "pool_steps": {
        // Straight steps square to the nearest wall, or curved along it where the entry says
        // so (data/objects.json); round ones only if no wall is close.
        const steps = poolSteps(p.x, p.z, poolRings, p.steps);
        if (steps) {
          for (const mesh of steps.meshes) add(mesh, steps.at[0], 0, steps.at[1]);
          for (const r of steps.rails) (fittings["step-rail"] ??= []).push({ x: r.at[0], y: groundY(r.at[0], r.at[1]), z: r.at[1], turn: Math.atan2(r.n[0], r.n[1]) });
        } else for (let i = 0; i < 3; i++) add(new THREE.Mesh(new THREE.CylinderGeometry(1.5 - i * 0.4, 1.5 - i * 0.4, 0.3, 20), white), p.x, -0.95 + i * 0.3, p.z);
        break;
      }
      case "pool_ladder": {
        // The Blender ladder (or the step handrail where the entry says so), on the wall
        // where it is within a metre, facing into the pool.
        const wall = nearestWall(p.x, p.z, poolRings);
        const [x, z] = wall && wall.d <= 1 ? wall.q : [p.x, p.z];
        (fittings[p.fitting ?? "ladder"] ??= []).push({ x, y: groundY(x, z), z, turn: wall ? Math.atan2(wall.n[0], wall.n[1]) : 0 });
        break;
      }
      case "pump_box": {
        // White plant-room enclosure with overhanging lid and front-only louvres (public/models/pool/pump-box.glb).
        (fittings["pump-box"] ??= []).push({ x: p.x, y: groundY(p.x, p.z), z: p.z, turn: ((p.turn ?? 0) * Math.PI) / 180 });
        break;
      }
      case "life_ring": {
        // The ring hangs on its post facing the nearest pool.
        const wall = nearestWall(p.x, p.z, poolRings), d = wall ? Math.hypot(wall.q[0] - p.x, wall.q[1] - p.z) : 0;
        (fittings["life-ring"] ??= []).push({ x: p.x, y: groundY(p.x, p.z), z: p.z, turn: wall && d > 0.01 ? Math.atan2(wall.q[0] - p.x, wall.q[1] - p.z) : 0 });
        break;
      }
      case "parasol": {
        parasols.push({ x: p.x, y: groundY(p.x, p.z), z: p.z, turn: ((p.turn ?? 0) * Math.PI) / 180 });
        break;
      }
      case "blue_sun_lounger": {
        blueLoungers.push({ x: p.x, y: groundY(p.x, p.z), z: p.z, turn: ((p.turn ?? 0) * Math.PI) / 180 });
        break;
      }
      case "sun_lounger": {
        sunLoungers.push({ x: p.x, y: groundY(p.x, p.z), z: p.z, turn: ((p.turn ?? 0) * Math.PI) / 180 });
        break;
      }
      case "bench": {
        add(new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.45, 0.6), white), p.x, 0.22, p.z);
        add(new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.0, 0.18), white), p.x, 0.75, p.z - 0.3);
        break;
      }
      case "lamp_post": {
        { const post = lanternPost(); post.position.set(p.x, groundY(p.x, p.z), p.z); scene.add(post); }
        break;
      }
      case "plant_pot": {
        plantPots.push({ x: p.x, y: groundY(p.x, p.z), z: p.z, turn: ((p.turn ?? 0) * Math.PI) / 180 });
        if (matchMedia("(max-width:700px), (max-height:500px)").matches) {
          (sprites.oleander ??= []).push({ x: p.x, y: 0.45, z: p.z, scale: 0.6 });
        }
        break;
      }
      case "monkey_puzzle":
        (sprites.norfolk_pine ??= []).push({ x: p.x, z: p.z });
        break;
      case "passage":
      case "gate":
      case "sign":
        // Shown on the master map; not yet built in 3D.
        break;
      default:
        if (p.kind in SPRITE_SIZE) (sprites[p.kind as SpriteKind] ??= []).push({ x: p.x, z: p.z, ...(p.onTerrace ? { y: raisedTerraceGroundOffset(p.x, p.z) } : {}), ...(p.turn !== undefined ? { yaw: p.turn * Math.PI / 180 } : {}), ...(p.canopyOverhangs ? { clearance: TRUNK_CLEARANCE } : {}) });
    }
  }
  for (const [kind, places] of Object.entries(fittings)) addPoolFittings(scene, kind as PoolFitting, places, steel);
  addReusableProps(scene, "parasol", "/models/props/parasol.glb", parasols, canvas, "prop:parasol");
  addReusableProps(scene, "sun_lounger", "/models/props/sun-lounger.glb", sunLoungers, mesh, "prop:sun_lounger", { sling: "#767068" });
  addReusableProps(scene, "sun_lounger", "/models/props/sun-lounger.glb", blueLoungers, blueLounger, "prop:blue_sun_lounger", { sling: "#2d5694" });
  addReusableProps(scene, "plant_pot", "/models/props/terracotta-pot.glb", plantPots, new THREE.MeshStandardMaterial({ color: "#a65c3e", roughness: 0.9 }), "prop:plant_pot");
  for (const [kind, places] of Object.entries(sprites)) addSprites(scene, kind as SpriteKind, places.map(p=>({...p,y:(p.y??0)+groundY(p.x,p.z)+daliStripPropLift(p.x,p.z)})));
}

/** Upright black bars in a frame, see-through between them. */
function ironTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 128;
  const g = c.getContext("2d")!;
  g.strokeStyle = "#1d1b1a";
  g.lineWidth = 5;
  g.strokeRect(3, 3, 58, 122);
  g.lineWidth = 3;
  for (let x = 13; x < 60; x += 9.5) {
    g.beginPath();
    g.moveTo(x, 3);
    g.lineTo(x, 125);
    g.stroke();
  }
  g.strokeRect(3, 60, 58, 1);
  return new THREE.CanvasTexture(c);
}

/** An arched white gateway with an iron gate at each gap in the garden walls. */
function addGardenGates(scene: THREE.Scene, gates: Vec2[], walls: Vec2[]): void {
  const white = new THREE.MeshStandardMaterial({ color: WALL, roughness: 0.92 });
  const iron = new THREE.MeshBasicMaterial({ map: ironTexture(), alphaTest: 0.5, side: THREE.DoubleSide });
  for (const [gx, gz] of gates) {
    // The gate posts stand on the wall ends either side of the gap.
    const nearby = walls
      .map(([x, z]) => ({ x, z, d: Math.hypot(x - gx, z - gz) }))
      .filter((w) => w.d < 2.2)
      .sort((a, b) => a.d - b.d);
    const first = nearby[0];
    const second = nearby.find((w) => first && (w.x - gx) * (first.x - gx) + (w.z - gz) * (first.z - gz) < 0);
    if (!first || !second) continue;
    for (const post of [first, second]) {
      const pier = new THREE.Mesh(new THREE.BoxGeometry(0.45, 2.1, 0.45), white);
      pier.position.set(post.x, 1.05, post.z);
      pier.castShadow = true;
      scene.add(pier);
    }
    // A black iron gate, standing open.
    const leaf = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 1.9), iron);
    const along = Math.atan2(second.z - first.z, second.x - first.x);
    leaf.position.set(first.x - Math.sin(along) * 0.5, 0.97, first.z + Math.cos(along) * 0.5);
    leaf.rotation.y = -along + Math.PI / 2;
    scene.add(leaf);
    const span = Math.hypot(second.x - first.x, second.z - first.z);
    const arch = new THREE.Mesh(new THREE.TorusGeometry(span / 2, 0.2, 8, 16, Math.PI), white);
    arch.position.set((first.x + second.x) / 2, 2.0, (first.z + second.z) / 2);
    arch.rotation.y = -Math.atan2(second.z - first.z, second.x - first.x);
    arch.castShadow = true;
    scene.add(arch);
  }
}

/** What you see over the rooftops looking inland: tall pines, palms, blue mountains. */
/** Trees beyond the resort (src/backdrop.ts, data/backdrop.json). */
function addBackdrop(scene: THREE.Scene): void {
  addBackdropTrees(scene, COURTS);
}

function hash(x: number, z: number): number {
  const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

let overview = new URLSearchParams(location.search).get("view") !== "walk";
let overviewPan=false, panDx=0, panDy=0;
/** Client point the last pinch zoomed towards; used once per frame. */
let zoomAnchor:{x:number;y:number}|null=null;
/** Client point a drag or twist rotates about, and the ground point under it once found. */
let orbitScreen:{x:number;y:number}|null=null, orbitPivot:{x:number;z:number}|null=null;
/** The gesture hint for Inspect, by device and Pan/Orbit switch. */
const inspectHelp=()=>phoneInspect
  ?`${overviewPan?"Drag to pan":"Drag to orbit"} · two fingers twist to turn, slide to tilt · pinch to zoom`
  :overviewPan?"Drag to pan · Ctrl, Shift or right-drag to rotate and tilt · scroll or pinch to zoom · arrow keys move"
  :"Drag to rotate and tilt · Shift or right-drag to pan · scroll or pinch to zoom · arrow keys move";
let walkInput:ReturnType<typeof bindWalkControls>|undefined;
const readKeys=()=>walkInput?.read();
let resetPointers=()=>{};
function bindInput():void{
  walkInput=bindWalkControls({canvas,pad:document.querySelector<HTMLButtonElement>('#walk-pad')!,input,
    isOverview:()=>overview,isPan:()=>overviewPan,pan:(x,y)=>{panDx+=x;panDy+=y;},zoomAt:(x,y)=>{zoomAnchor={x,y};},orbitAt:(point)=>{orbitScreen=point;orbitPivot=null;},
    toggleOverview:()=>{
      const fromView = overview ? "overview" : "walk";
      overview=!overview;
      document.querySelector('#overview')!.textContent=overview?'Walk':'Inspect';
      if (!embedded) trackEvent("view_switched", { from_view: fromView, to_view: overview ? "overview" : "walk", area: new URLSearchParams(location.search).get("area"), photo: new URLSearchParams(location.search).get("photo") });
    }
  });
  resetPointers=()=>{walkInput!.reset();panDx=panDy=0;};
}
