import * as THREE from "three";
import laneFrontages from "../data/middle_pool_lane_frontages.json";
import mainPoolLayout from "../data/main_pool.json";
import { detectDeviceType, initAnalytics, trackEvent } from "./analytics";
import { asset } from "./asset";
import { addBackdropTrees, addRidge } from "./backdrop";
import { addBarrakaBoardwalk, barrakaAccess, barrakaBarbecueBoat } from "./barraka-boardwalk";
import { addBarrakaFacade, BARRAKA_BUILDING } from "./barraka-facade";
import { addBarrakaFrontage } from "./barraka-frontage";
import { addBeachVerge } from "./beach-verge";
import { referenceGroundHeight } from "./boundaries";
import { addCoastalGate, coastalAccess, coastalWallRings, GatedSolids } from "./coastal-gate";
import { createDetailDistance } from "./detail-distance";
import { elenaSurfaceSamples } from "./elena-lane-paving";
import { addFacadeKit, facadeKitWalls } from "./facade-kit";
import { addFrontageDivisions } from "./frontages";
import { centroid, clamp, closestOnSegment, CoastField, dampAngle, pointInRing, Solids } from "./geom";
import { addGroundPlan } from "./ground-plan";
import { inspectionTargets } from "./inspection-targets";
import { addLayoutRoutes } from "./layout-routes";
import { setupLook } from "./look";
import { laneDrop, loweredRoads, onLoweredLane } from "./lowered-lanes";
import { addClubhouseFront, addMainPoolTerraces, addRoofFins, addSeafront } from "./main-pool";
import { addMainPoolLawn, lawnSolidRings, PLAIN_LAWN_BUILDINGS } from "./main-pool-lawn";
import { shapeOf } from "./mesh-kit";
import { settleMiddlePoolPathCover } from "./middle-pool";
import { addPaseoDetails } from "./paseo-details";
import { addPaseoWall, paseoWallCovers, paseoWallRings } from "./paseo-wall";
import { exportModel, photoCamera } from "./photo-camera";
import { addPicassoLawnWall, picassoLawnWallRings } from "./picasso-lawn-wall";
import { plainForOpenings } from "./plain-fronts";
import { createInspectLoader, createPlayLoader, type InspectStepId } from "./play-loader";
import { Player, type MoveWorld } from "./player";
import { addPoolDecks } from "./pool-deck";
import { accessWallRings, addPoolAccess, LOWER_POOL_Y, POOL_TERRACE_ID, poolGroundY, poolTerraceRing } from "./pool-levels";
import { mapLabels, referenceEditor } from "./references";
import { addRestaurantInteriors, restaurantFixtureRings, restaurantGroundParts, restaurantInView, restaurantWalkOffset } from "./restaurant-interiors";
import { propRadius, protectedRoutes, routeClearance } from "./route-clearance";
import { areaScorecard } from "./scorecard";
import { finishSwitch } from "./finish/finish-switch";
import { addSeafrontOutlines } from "./seafront";
import { addSeafrontFence, seafrontFenceRings } from "./seafront-fence";
import { addSeaside, makeSeaside, type Seaside } from "./seaside";
import { createShotgun } from "./shotgun";
import { SILVIA_CANOPY, SILVIA_HOST, inSilviaFloor, silviaCloseCamera, silviaFloor, silviaGroundParts, silviaRect, silviaRotation, silviaWallRings, silviaWorld } from "./silvia-map";
import { outdoorPavingMaterial, outdoorPavingUv } from "./silvia-outdoor-paving";
import { createSilviaTunnel } from "./silvia-tunnel";
import { addSky, SKY_HORIZON } from "./sky";
import { addRegisteredAreas, isExcludedFromGeneratedGates, isExcludedFromGeneratedProps, isExcludedFromGeneratedWalls, registeredAreaSolidRings, registeredGroundOffset, suppressAreaSkeleton, type DetailStep } from "./slice-areas";
import { addBuildings, addGardenGates, addGardenWalls, addPorches, addProps, addShutters, findSpawn, nearRing } from "./slice-buildings";
import { isValidWalkingView, parseSliceConfig, parseTurnedSpot, type WalkingView } from "./slice-config";
import { addGround, deckSlabCanvas } from "./slice-ground";
import { createStrollTracker } from "./slice-stroll";
import { addSeaWall, seaWallRings } from "./south-pool";
import { addSouthPoolPassageFloor, passageFloorY, southPoolGroundParts } from "./south-pool-passage";
import { batchStatic } from "./static-batch";
import { addStationParapets } from "./station-parapet";
import { drapeScene, refine, siteY, siteYLowered, siteYStreet } from "./terrain";
import type { InputState, Skeleton, Vec2 } from "./types";
import { bindWalkControls } from "./walk-controls";
import { wallGuides } from "./wall-guides";
import { addPools, POOL_STAND } from "./water";

export { deckSlabCanvas };

initAnalytics();
const bootStartMs = performance.now();

/** A phone: touch, and a short or narrow screen. A resized desktop window keeps the buttons. */
const phoneInspect = navigator.maxTouchPoints > 0 && matchMedia("(max-width:900px), (max-height:500px)").matches;
if (phoneInspect) document.body.classList.add("mobile-inspect");

const cfg = parseSliceConfig(location.search, phoneInspect);
const { embedded, shotgunMode, layoutOnly, isAutomated } = cfg;
if (embedded) {
  document.body.classList.add("embedded");
  const style = document.createElement("style");
  style.textContent = "body.embedded #areas,body.embedded #back,body.embedded #title,body.embedded #overview {display:none!important}";
  document.head.append(style);
}
const playLoader = shotgunMode ? createPlayLoader() : null;
const inspectLoader = !shotgunMode && !isAutomated ? createInspectLoader({ details: !layoutOnly }) : null;
document.body.dataset.details = layoutOnly ? "0" : "1";

/** The pools whose courtyards this page shows, joined by the lanes between them. */
const POOL_IDS = cfg.poolIds;
/** How far the walkable area reaches from its centre. Grows to take in every pool asked for. */
let RADIUS = 60;
/** Centres of the pool courtyards on show. */
let COURTS: { x: number; z: number }[] = [];
/** How far out from the pool the hand-placed planting reaches. */
const COURTYARD = 30;
/** Where the Silvia tunnel and its host building take their level: the middle of the tunnel floor. */
const SILVIA_DATUM = centroid(silviaFloor);
/** A photographed tree whose canopy overhangs a route keeps only its trunk clear of it (data/objects.json canopyOverhangs). */
const TRUNK_CLEARANCE = 0.3;

/** Heights seaward of the paseo, when this view shows the sea. */
let seaside: Seaside | undefined;
/** The ramp at the foot of Calle Guillermo, cut below street level (src/lowered-lanes.ts). */
let lowered: ReturnType<typeof loweredRoads> = [];
/** Ground height for anything standing on the ground. */
const groundY = (x: number, z: number): number => (seaside?.inZone(x, z) ? seaside.y(x, z) : poolGroundY(x, z) + laneDrop(lowered, x, z));
/** The same, with the lie of the land added: for things placed after the scene is built. */
const liveGroundY = (x: number, z: number): number => groundY(x, z) + (seaside?.inZone(x, z) ? 0 : siteY(x, z));

const canvas = document.querySelector<HTMLCanvasElement>("#scene")!;
const input: InputState = { moveX: 0, moveZ: 0, run: false, jump: false, lookDx: 0, lookDy: 0, zoom: 0, interact: false };

let overview = cfg.initialView !== "walk";
let overviewPan = false, panDx = 0, panDy = 0;
/** Client point the last pinch zoomed towards; used once per frame. */
let zoomAnchor: { x: number; y: number } | null = null;
/** Client point a drag or twist rotates about, and the ground point under it once found. */
let orbitScreen: { x: number; y: number } | null = null, orbitPivot: { x: number; z: number } | null = null;
/** The gesture hint for Inspect, by device and Pan/Orbit switch. */
const inspectHelp = () =>
  phoneInspect
    ? `${overviewPan ? "Drag to pan" : "Drag to orbit"} · two fingers twist to turn, slide to tilt · pinch to zoom`
    : overviewPan
      ? "Drag to pan · Ctrl, Shift or right-drag to rotate and tilt · scroll or pinch to zoom · arrow keys move"
      : "Drag to rotate and tilt · Shift or right-drag to pan · scroll or pinch to zoom · arrow keys move";
let walkInput: ReturnType<typeof bindWalkControls> | undefined;
const readKeys = () => walkInput?.read();
let resetPointers = () => {};

function bindInput(): void {
  walkInput = bindWalkControls({
    canvas,
    pad: document.querySelector<HTMLButtonElement>("#walk-pad")!,
    input,
    isOverview: () => overview,
    isPan: () => overviewPan,
    pan: (x, y) => { panDx += x; panDy += y; },
    zoomAt: (x, y) => { zoomAnchor = { x, y }; },
    orbitAt: (point) => { orbitScreen = point; orbitPivot = null; },
    toggleOverview: () => {
      const fromView = overview ? "overview" : "walk";
      overview = !overview;
      document.querySelector("#overview")!.textContent = overview ? "Walk" : "Inspect";
      if (!embedded) {
        const current = new URLSearchParams(location.search);
        trackEvent("view_switched", { from_view: fromView, to_view: overview ? "overview" : "walk", area: current.get("area"), photo: current.get("photo") });
      }
    },
  });
  resetPointers = () => { walkInput!.reset(); panDx = panDy = 0; };
}

if (cfg.isSilviaStudy) {
  playLoader?.dispose();
  inspectLoader?.dispose();
  if (!embedded) trackEvent("session_started", { entry: "silvia_study", initial_view: "study", device_type: detectDeviceType(), viewport_width: innerWidth, viewport_height: innerHeight });
  void import("./silvia-study").then((m) => m.bootSilviaStudy());
} else {
  if (!embedded) {
    trackEvent("session_started", {
      entry: "slice",
      initial_view: cfg.initialView,
      device_type: detectDeviceType(),
      viewport_width: innerWidth,
      viewport_height: innerHeight,
      initial_area: cfg.initialArea,
      initial_photo: cfg.selectedPhoto,
    });
  }
  void boot().catch((err) => {
    const msg = err instanceof Error ? err.message : "Could not load the resort.";
    playLoader?.error(msg);
    inspectLoader?.error(msg);
    console.error(err);
  });
}

async function boot(): Promise<void> {
  const photoView = photoCamera();
  const detailLink = document.querySelector<HTMLAnchorElement>("#layout-details")!;
  const updateDetailLink = (baseUrl: URL) => {
    const u = new URL(baseUrl);
    if (layoutOnly) u.searchParams.set("details", "1");
    else u.searchParams.delete("details");
    detailLink.href = u.pathname + u.search;
  };
  updateDetailLink(new URL(location.href));
  detailLink.textContent = layoutOnly ? "Layout · show details" : "Details · show layout";

  const loadStep = async (detailsPct: number, layoutPct: number, stage: string, stepId: InspectStepId, detail?: string): Promise<void> => {
    await playLoader?.step(detailsPct, stage);
    await inspectLoader?.step(layoutOnly ? layoutPct : detailsPct, stage, stepId, detail);
  };

  await loadStep(5, 10, "Fetching resort map…", "map", "skeleton.json");
  const skeleton = (await (await fetch(asset("/map/skeleton.json"))).json()) as Skeleton;
  if (skeleton.boundaryReference) lowered = loweredRoads(skeleton.boundaryReference);
  suppressAreaSkeleton(skeleton);

  const chosen = skeleton.pools.filter((p) => POOL_IDS.includes(p.id) || (POOL_IDS.includes("main") && p.id === "toddler"));
  const shown = chosen.length ? chosen : [skeleton.pools.find((p) => p.id === "north")!];
  const pool = shown.find((p) => p.id === POOL_IDS[0]) ?? shown[0];
  const mainPool = shown.some((p) => p.id === "main");
  const daliFocus = cfg.viewParam === "dali";
  const rampFocus = cfg.viewParam === "ramp";
  const connectionFocus = cfg.viewParam === "cervantes";
  const seafrontFocus = mainPool && cfg.viewParam === "seafront";
  const names = shown.filter((p) => !mainPool || p.id !== "toddler").map((p) => p.id[0].toUpperCase() + p.id.slice(1));
  document.querySelector("#title")!.textContent = names.length > 3 ? "Whole resort" : names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]} pools` : `${names[0]} pool`;
  const here = `?pool=${shown.filter((p) => !mainPool || p.id !== "toddler").map((p) => p.id).join(",")}${seafrontFocus ? "&view=seafront" : daliFocus ? "&view=dali" : connectionFocus ? "&view=cervantes" : ""}`;
  for (const link of document.querySelectorAll<HTMLAnchorElement>("#areas a")) {
    link.hidden = link.search === here || (names.length > 3 && new URLSearchParams(link.search).get("pool")?.split(",").length === 4 && !link.search.includes("view="));
  }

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
  const routes = skeleton.boundaryReference ? protectedRoutes(skeleton.boundaryReference, undefined, [...(skeleton.seafront?.paseo.protect ?? []), coastalAccess, barrakaAccess]) : [];
  const canPlaceDecoration = (x: number, z: number, radius: number) => routeClearance(routes, x, z, radius);
  scene.userData.decorationClearance = canPlaceDecoration;
  scene.userData.protectedRoutes = routes;
  scene.userData.layoutOnly = layoutOnly;
  scene.background = new THREE.Color(SKY_HORIZON);
  scene.fog = new THREE.Fog("#bfdcf3", 90, 260);

  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 1500);
  addSky(scene, camera);
  const resize = () => {
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.far = Math.max(6000, RADIUS * 48 * Math.max(1, innerHeight / innerWidth));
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
  if ((mainPool || shown.some((p) => p.id === "south")) && skeleton.seafront) seaside = makeSeaside(skeleton.seafront, skeleton.viewRotation);

  // Show details: pieces Layout leaves out. Built after Layout draws, a step per frame,
  // nearest to camera first; photo renders and exports build them before the first frame.
  const deferDetails = !layoutOnly && !photoView && cfg.exportParam === null;
  const batching = !photoView && cfg.exportParam === null && cfg.batchParam !== "0";
  const drawDistance = shotgunMode && !photoView && cfg.exportParam === null && Number.isFinite(cfg.lodScale) && cfg.lodScale > 0;
  const detailSteps: DetailStep[] = [];

  await loadStep(15, 25, "Building terrain, sky & pools…", "terrain");
  const planting = await addGround({
    scene,
    skeleton,
    centre,
    pools: poolRings,
    hasSilvia: buildings.some((b) => b.id === SILVIA_HOST),
    restaurants,
    radius: RADIUS,
    courts: COURTS,
    courtyard: COURTYARD,
    layoutOnly,
    seaside,
    silviaDatum: SILVIA_DATUM,
    liveGroundY,
  });
  if (planting) detailSteps.push({ label: "courtyard planting & trees", build: planting, spatial: true });
  addFrontageDivisions(scene);
  if (seaside && skeleton.seafront) addSeaside(scene, skeleton.seafront, seaside, centre, RADIUS + 25, (x, z) => siteY(x, z) + poolGroundY(x, z) + laneDrop(lowered, x, z));
  const backdrop = new THREE.Scene();
  backdrop.visible = !layoutOnly;
  backdrop.userData.noDrape = true;
  backdrop.userData.noOcclusion = true;
  backdrop.userData.alwaysDraw = true;
  scene.add(backdrop);
  addRidge(scene);

  await loadStep(25, 42, "Building houses & Silvia tunnel…", "buildings", `${buildings.length} buildings`);
  addBuildings(scene, buildings, skeleton.floorHeight, { seaside, silviaDatum: SILVIA_DATUM });
  addRestaurantInteriors(scene, buildings, !layoutOnly);
  addStationParapets(scene, (id) => {
    const b = buildings.find((x) => x.id === id);
    if (!b) return undefined;
    const c = centroid(b.ring);
    return siteY(c.x, c.z) + b.floors * skeleton.floorHeight;
  });

  const host = buildings.find((b) => b.id === SILVIA_HOST);
  // Same level datum as the surrounding host, both taken on the lane through the tunnel.
  const silviaY = liveGroundY(SILVIA_DATUM.x, SILVIA_DATUM.z);
  if (host) {
    const tunnel = createSilviaTunnel(!layoutOnly, (x, z, r) => {
      const p = silviaWorld(x, z);
      return canPlaceDecoration(p[0], p[1], r);
    });
    tunnel.rotation.y = silviaRotation;
    const [x, z] = silviaWorld(0, 0);
    tunnel.position.set(x, silviaY, z);
    scene.add(tunnel);
    const approach = laneFrontages.paving.apron;
    const apronGeo = new THREE.ShapeGeometry(shapeOf(silviaRect(approach.across[0], approach.along[0], approach.across[1], approach.along[1])));
    const av = apronGeo.getAttribute("position"), au = apronGeo.getAttribute("uv");
    for (let i = 0; i < au.count; i++) au.setXY(i, ...outdoorPavingUv(av.getX(i), -av.getY(i)));
    const apron = new THREE.Mesh(apronGeo, outdoorPavingMaterial());
    apron.rotation.x = -Math.PI / 2;
    apron.position.y = silviaY + 0.051;
    apron.receiveShadow = true;
    apron.userData.noDrape = true;
    apron.name = "silvia-street-connection";
    scene.add(apron);
    for (const along of [1, 6]) {
      const light = new THREE.PointLight("#fff0d4", 1.5, 7, 2);
      const p = silviaWorld(0, along);
      light.position.set(p[0], silviaY + 2.35, p[1]);
      scene.add(light);
    }
  }

  await loadStep(35, 60, "Building seafront & courtyards…", "seafront");
  if (mainPool) addPoolAccess(scene, (x, z) => !!seaside?.inZone(x, z) || onLoweredLane(lowered, x, z), { street: siteYStreet, lowered: siteYLowered });
  const terraceIds = new Set(mainPool ? mainPoolLayout.terraceBuildingIds : []);
  const houses = buildings.filter((b) => !b.passage && b.id !== SILVIA_CANOPY && !terraceIds.has(b.id) && b.id !== skeleton.seafront?.restaurant.buildingId);
  const kitWalls = layoutOnly ? new Set<string>() : facadeKitWalls(houses, matchMedia("(max-width:700px), (max-height:500px)").matches);
  for (const wall of [...kitWalls]) if (PLAIN_LAWN_BUILDINGS.has(wall.slice(0, wall.lastIndexOf(":")))) kitWalls.delete(wall);
  for (const b of houses) b.ring.forEach(([ax, az], i) => {
    const [bx, bz] = b.ring[(i + 1) % b.ring.length], length = Math.hypot(bx - ax, bz - az) || 1, mx = (ax + bx) / 2, mz = (az + bz) / 2;
    let nx = (bz - az) / length, nz = -(bx - ax) / length;
    if (pointInRing(mx + nx * 0.3, mz + nz * 0.3, b.ring)) { nx = -nx; nz = -nz; }
    if (plainForOpenings(mx, mz, nx, nz)) kitWalls.delete(`${b.id}:${i}`);
  });
  let kitReady: (parts: Awaited<ReturnType<typeof addFacadeKit>>) => void = () => {};
  const kitParts = new Promise<Awaited<ReturnType<typeof addFacadeKit>>>((resolve) => { kitReady = resolve; });
  const startKit = () => {
    if (kitWalls.size) void addFacadeKit(scene, houses, kitWalls, skeleton.floorHeight).then(kitReady);
    else kitReady([]);
  };
  if (!layoutOnly) detailSteps.push({ label: "house shutters & porches", build: (into) => { addShutters(into, houses, skeleton.floorHeight, kitWalls); addPorches(into, houses, skeleton.floorHeight); } });

  let sea: ReturnType<typeof addSeafrontOutlines> | undefined;
  let coast = new CoastField([[-5000, 9000], [5000, 9000]], [0, 0]);
  if (mainPool) {
    const bigPool = centroid((skeleton.pools.find((p) => p.id === "main") ?? pool).ring);
    addMainPoolTerraces(scene, buildings.filter((b) => terraceIds.has(b.id)), bigPool);
    addClubhouseFront(scene, buildings, bigPool, !layoutOnly);
    addRoofFins(scene);
    const map = await (await fetch(asset("/map/villacana.json"))).json();
    if (skeleton.seafront) sea = addSeafrontOutlines(scene, skeleton.seafront, true, seaside);
    else addSeafront(scene, map.coast);
    coast = new CoastField(map.coast, map.landRef);
  } else if (shown.some((p) => p.id === "south") && skeleton.seafront) {
    const map = await (await fetch(asset("/map/villacana.json"))).json();
    sea = addSeafrontOutlines(scene, skeleton.seafront, false, seaside);
    coast = new CoastField(map.coast, map.landRef);
  }

  if (seaside) addBarrakaBoardwalk(scene, (x, z) => seaside!.y(x, z));
  if (seaside) addBarrakaFrontage(scene, (x, z) => seaside!.y(x, z));
  if (skeleton.seafront && buildings.some((b) => b.id === BARRAKA_BUILDING)) {
    const ring = skeleton.seafront.restaurant.ring;
    const c = centroid(ring);
    const baseY = seaside?.inZone(c.x, c.z) ? seaside.y(c.x, c.z) : 0;
    addBarrakaFacade(scene, ring, baseY, skeleton.seafront.restaurant.terrace, (x, z) => (seaside ? seaside.y(x, z) : baseY) + 0.16);
  }
  if (seaside && mainPool) addBeachVerge(scene, (x, z) => seaside!.y(x, z));
  if (seaside && skeleton.seafront) { addPaseoWall(scene, skeleton.seafront, seaside, liveGroundY); addPaseoDetails(scene, seaside, liveGroundY); }
  if (seaside && mainPool) { const sd = seaside; addSeafrontFence(scene, (x, z) => sd.y(x, z)); }
  if (mainPool) addPicassoLawnWall(scene);
  const mainRing = skeleton.pools.find((p) => p.id === "main")?.ring;
  const toddlerRing = skeleton.pools.find((p) => p.id === "toddler")?.ring;
  if (mainPool && mainRing && toddlerRing) addMainPoolLawn(scene, mainRing, toddlerRing, !layoutOnly, liveGroundY);
  addGroundPlan(scene, liveGroundY, !layoutOnly, (x, z) => Math.hypot(x - centre.x, z - centre.z) < RADIUS + 25);
  if (skeleton.seaWall) addSeaWall(scene, skeleton.seaWall.points, seaside ? paseoWallCovers : undefined);

  const nearbyPools = skeleton.pools.filter((p) => near(p.ring));
  addPoolDecks(scene, nearbyPools, deckSlabCanvas(), skeleton.viewRotation);
  const pools = addPools(scene, poolRings, nearbyPools.map((p) => (p.kind === "toddler" ? { color: "#2346ab", tileColor: "#4563bf", deckY: LOWER_POOL_Y } : p.kind === "main" ? { color: "#35d5dc", tileColor: "#b8f2ef", deckY: LOWER_POOL_Y } : {})));
  const props = skeleton.props.filter((p) => Math.hypot(p.x - centre.x, p.z - centre.z) < RADIUS && !isExcludedFromGeneratedProps(p.x, p.z) && canPlaceDecoration(p.x, p.z, p.canopyOverhangs ? TRUNK_CLEARANCE : propRadius(p.kind)));
  const inLayout = (p: Skeleton["props"][number]) => p.kind === "pool_steps" || p.kind === "pool_ladder";
  const propOpts = { groundY, trunkClearance: TRUNK_CLEARANCE };
  addProps(scene, poolRings, props.filter(inLayout), propOpts);
  if (!layoutOnly) detailSteps.push({ label: "poolside & courtyard props", spatial: true, build: (into, keep) => addProps(into, poolRings, props.filter((p) => !inLayout(p) && keep(p.x, p.z)), propOpts) });

  const player = new Player();
  player.group.userData.noDrape = true;
  player.group.userData.dynamic = true;
  scene.add(player.group);

  const walls = (layoutOnly ? [] : skeleton.gardenWalls).filter(([x, z]) => Math.hypot(x - centre.x, z - centre.z) < RADIUS && !isExcludedFromGeneratedWalls(x, z) && canPlaceDecoration(x, z, 0.6));
  const gates = (layoutOnly ? [] : skeleton.gardenGates).filter(([x, z]) => !isExcludedFromGeneratedGates(x, z) && canPlaceDecoration(x, z, 1.8));
  if (!layoutOnly) detailSteps.push({ label: "garden walls & gates", build: (into) => { addGardenWalls(into, walls, skeleton.boundaryReference); addGardenGates(into, gates, walls); } });
  if (!layoutOnly) detailSteps.push({ label: "surrounding trees & hills", build: () => addBackdropTrees(backdrop, COURTS) });

  await loadStep(48, 78, "Building streets, patios & gardens…", "streets");
  addRegisteredAreas({ scene, skeleton, layoutOnly, seaside, liveGroundY, canPlaceDecoration }, detailSteps);

  const gate = addCoastalGate(scene, liveGroundY);
  if (layoutOnly && skeleton.boundaryReference) addLayoutRoutes(scene, routes, skeleton.boundaryReference, liveGroundY);

  const solidBuildings = buildings.filter((b) => !b.passage && b.floors > 0);
  const buildingParts = solidBuildings.flatMap((b) => restaurantGroundParts(b, southPoolGroundParts(b, silviaGroundParts(b))).map((p) => ({ ...p, id: b.id })));
  const solids = new Solids(
    [
      ...buildingParts.map((b) => (b.id === POOL_TERRACE_ID ? poolTerraceRing : b.ring)),
      ...(restaurants ? restaurantFixtureRings() : []),
      ...silviaWallRings(),
      ...registeredAreaSolidRings(skeleton),
      ...coastalWallRings(),
      ...accessWallRings(),
      ...seaWallRings(skeleton.seaWall?.points ?? [], seaside ? paseoWallCovers : undefined),
      ...(seaside ? paseoWallRings() : []),
      ...(seaside && mainPool ? seafrontFenceRings() : []),
      ...(mainPool ? lawnSolidRings() : []),
      ...(mainPool ? picassoLawnWallRings() : []),
      barrakaBarbecueBoat,
    ],
    Object.fromEntries(buildingParts.flatMap((b, i) => (b.id === POOL_TERRACE_ID ? [[i, -0.5]] : []))),
    Object.fromEntries(buildingParts.map((b, i) => [i, b.holes])),
  );

  const start = centroid(pool.ring);
  const spawn = findSpawn(start, pool.ring, buildings, poolRings);
  let inspectAt: { x: number; z: number; distance: number; pitch: number } | null = cfg.inspectQuery
    ? { x: cfg.inspectQuery.x, z: cfg.inspectQuery.z, distance: cfg.inspectQuery.distance, pitch: cfg.inspectQuery.pitch }
    : null;
  let inspectYaw = cfg.inspectQuery?.yaw ?? 0;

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
    let best = { x: nearest[0], z: nearest[1], d: Infinity };
    for (let i = 0; i < road.points.length - 1; i++) {
      const a = road.points[i], b = road.points[i + 1];
      const hit = closestOnSegment(anchor.x, anchor.z, a[0], a[1], b[0], b[1]);
      if (hit.d < best.d) best = hit;
    }
    spawn[0] = best.x; spawn[1] = best.z;
    start.x = best.x + 5; start.z = best.z + 12;
    document.querySelector("#title")!.textContent = "Pintor Dalí";
    const fence = ref.barriers[0].points;
    let fenceHit = { x: fence[0][0], z: fence[0][1], d: Infinity };
    for (let i = 0; i < fence.length - 1; i++) {
      const hit = closestOnSegment(best.x, best.z, fence[i][0], fence[i][1], fence[i + 1][0], fence[i + 1][1]);
      if (hit.d < fenceHit.d) fenceHit = hit;
    }
    const hx = best.x - fenceHit.x, hz = best.z - fenceHit.z, hn = Math.hypot(hx, hz) || 1;
    inspectAt = { x: best.x + (hx / hn) * 6, z: best.z + (hz / hn) * 6, distance: 8, pitch: 0.28 };
  }
  if (connectionFocus && skeleton.boundaryReference?.connection) {
    const road = skeleton.boundaryReference.roads.find((r) => r.id === "cervantes" || r.name === "Calle Cervantes" || r.name === "Calle Miguel de Cervantes")!;
    [spawn[0], spawn[1]] = road.points[0];
    [start.x, start.z] = road.points[1];
    document.querySelector("#title")!.textContent = "Dalí car park → Cervantes → Picasso car park";
  }
  if (rampFocus && skeleton.boundaryReference?.ramps?.length) {
    const [top, foot] = skeleton.boundaryReference.ramps[0].points;
    const dx = top[0] - foot[0], dz = top[1] - foot[1], length = Math.hypot(dx, dz);
    spawn[0] = foot[0] - (dx / length) * 2; spawn[1] = foot[1] - (dz / length) * 2;
    start.x = top[0]; start.z = top[1];
    document.querySelector("#title")!.textContent = "Calle Cervantes · Elena ramp";
  }
  if (cfg.viewParam === "coastal-gate") {
    spawn[0] = coastalAccess.points[0][0]; spawn[1] = coastalAccess.points[0][1];
    start.x = gate.at[0]; start.z = gate.at[1];
    inspectAt ??= { x: gate.at[0], z: gate.at[1], distance: 14, pitch: 0.6 };
  }
  if (cfg.placeParam === "silvia") {
    [spawn[0], spawn[1]] = silviaWorld(0, -3.5);
    [start.x, start.z] = silviaWorld(0, 4);
    document.querySelector("#title")!.textContent = "Calle Silvia · tunnel";
  }
  const at = parseTurnedSpot(cfg.rawAt, skeleton.viewRotation);
  const look = parseTurnedSpot(cfg.rawLook, skeleton.viewRotation);
  const initialFocus = parseTurnedSpot(cfg.rawFocus, skeleton.viewRotation);
  let focusPending = !!initialFocus;
  if (at) { spawn[0] = at[0]; spawn[1] = at[1]; }
  if (look) { start.x = look[0]; start.z = look[1]; }
  player.place(spawn[0], spawn[1], 0);

  const baseGround = (x: number, z: number): number =>
    host && inSilviaFloor(x, z)
      ? silviaY + 0.06
      : seaside?.inZone(x, z)
        ? seaside.y(x, z) + 0.06
        : siteY(x, z) +
          registeredGroundOffset(x, z, skeleton.boundaryReference) +
          poolGroundY(x, z) +
          (restaurants ? restaurantWalkOffset(x, z) : 0) +
          (skeleton.boundaryReference ? referenceGroundHeight(skeleton.boundaryReference, x, z) : 0.06);

  const world: MoveWorld = {
    solids: new GatedSolids(solids, () => gate.open),
    coast,
    pools: poolRings,
    maxGroundStep: 0.45,
    seaLevel: seaside?.seaY,
    poolFloor: (x, z) => POOL_STAND + (nearbyPools.some((p) => (p.id === "main" || p.id === "toddler") && pointInRing(x, z, p.ring)) ? LOWER_POOL_Y : 0),
    groundHeight: (x, z) => passageFloorY(x, z, baseGround) ?? baseGround(x, z),
    bounds: { minX: centre.x - RADIUS, maxX: centre.x + RADIUS, minZ: centre.z - RADIUS, maxZ: centre.z + RADIUS },
  };

  addSouthPoolPassageFloor(scene, world.groundHeight!);
  if (shotgunMode) player.y = world.groundHeight?.(player.x, player.z) ?? 0;
  bindInput();

  let camYaw = Math.atan2(start.x - spawn[0], -(start.z - spawn[1]));
  let pitch = seafrontFocus ? 0.75 : 0.45;
  let distance = seafrontFocus ? 90 : 6;
  let lookHold = 0;
  let walkingView: WalkingView | null = cfg.cameraParam ?? (shotgunMode ? "first" : null);
  if (!walkingView) {
    try {
      const stored = localStorage.getItem("villacana.walk-camera");
      if (isValidWalkingView(stored)) walkingView = stored;
    } catch { /* Private browsing may deny storage. */ }
  }
  const chooseView = (mode: WalkingView) => {
    walkingView = mode;
    pitch = 0.45;
    resetPointers();
    try { localStorage.setItem("villacana.walk-camera", mode); } catch { /* The current session still works. */ }
    const url = new URL(location.href);
    url.searchParams.set("camera", mode);
    history.replaceState(null, "", url);
    updateDetailLink(url);
    if (embedded) parent.postMessage({ type: "villacana-camera", mode }, location.origin);
  };
  document.querySelector("#camera-first")!.addEventListener("click", () => chooseView("first"));
  document.querySelector("#camera-third")!.addEventListener("click", () => chooseView("third"));

  let farthest = RADIUS * 2.6 * Math.max(1, innerHeight / innerWidth);
  window.addEventListener("resize", () => {
    const previous = farthest;
    farthest = RADIUS * 2.6 * Math.max(1, innerHeight / innerWidth);
    if (overview) distance *= farthest / previous;
  });
  let wasOverview = !overview;
  let savedInspection: { distance: number; pitch: number; yaw: number } | null = null;
  const overviewCentre = new THREE.Vector3(initialFocus?.[0] ?? centre.x, 0.5, initialFocus?.[1] ?? centre.z);
  const refPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.27), raycaster = new THREE.Raycaster();

  /**
   * Rotate and tilt the Inspect camera about the ground point under the pointer
   * (found once per drag), not the screen centre, so that point stays put.
   */
  const orbitAbout = (turned: number, tilted: number) => {
    if (!orbitScreen) return;
    if (!orbitPivot) {
      raycaster.setFromCamera(new THREE.Vector2((orbitScreen.x / innerWidth) * 2 - 1, -(orbitScreen.y / innerHeight) * 2 + 1), camera);
      const hit = new THREE.Vector3();
      const found = raycaster.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), -overviewCentre.y), hit);
      orbitPivot = found && Math.hypot(hit.x - overviewCentre.x, hit.z - overviewCentre.z) < distance * 2 ? { x: hit.x, z: hit.z } : { x: overviewCentre.x, z: overviewCentre.z };
    }
    const p = orbitPivot;
    if (turned) {
      const c = Math.cos(turned), s = Math.sin(turned), ox = overviewCentre.x - p.x, oz = overviewCentre.z - p.z;
      overviewCentre.x = p.x + ox * c - oz * s;
      overviewCentre.z = p.z + ox * s + oz * c;
    }
    const before = pitch - tilted;
    if (tilted && pitch > 0.05) {
      const h = Math.cos(before) * distance;
      const eye = new THREE.Vector3(overviewCentre.x - Math.sin(camYaw) * h, overviewCentre.y + Math.sin(before) * distance, overviewCentre.z + Math.cos(camYaw) * h);
      const pivot = new THREE.Vector3(p.x, overviewCentre.y, p.z);
      eye.sub(pivot).applyAxisAngle(new THREE.Vector3(Math.cos(camYaw), 0, Math.sin(camYaw)), -tilted).add(pivot);
      const ahead = (eye.y - overviewCentre.y) / Math.sin(pitch);
      if (ahead > 8 && ahead < farthest * 8) {
        overviewCentre.set(eye.x + Math.sin(camYaw) * Math.cos(pitch) * ahead, overviewCentre.y, eye.z - Math.cos(camYaw) * Math.cos(pitch) * ahead);
        distance = ahead;
      }
    }
  };

  const references = referenceEditor({
    surface: canvas,
    labels: mapLabels(skeleton),
    allowEditing: false,
    enabled: () => overview,
    project: (x, z) => {
      const p = new THREE.Vector3(x, liveGroundY(x, z) + 1, z).project(camera), y = ((1 - p.y) * innerHeight) / 2;
      const areas = document.querySelector("#areas")!.getBoundingClientRect();
      const tools = document.querySelector(".reference-tools")?.getBoundingClientRect();
      const top = (areas.height > 0 ? areas.bottom : 8) + 8;
      const bottom = tools && tools.height > 0 ? tools.top : innerHeight - 16;
      return { x: ((p.x + 1) * innerWidth) / 2, y, visible: p.z > -1 && p.z < 1 && p.x > -1 && p.x < 1 && y > top && y < bottom - 12 };
    },
    unproject: (x, y) => {
      raycaster.setFromCamera(new THREE.Vector2((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2), camera);
      const hit = raycaster.intersectObjects(scene.children, true).find((h) => h.object.userData.referenceSurface);
      const p = hit?.point ?? raycaster.ray.intersectPlane(refPlane, new THREE.Vector3());
      return p && Math.abs(p.x) < 500 && Math.abs(p.z) < 500 ? [p.x, p.z] : null;
    },
  });

  const controls = document.querySelector<HTMLElement>("#overview-controls")!;
  const action = (id: string, callback: () => void) => document.querySelector(id)!.addEventListener("click", callback);
  action("#overview-in", () => { distance = Math.max(8, distance / 1.3); });
  action("#overview-out", () => { distance = Math.min(farthest * 8, distance * 1.3); });
  action("#overview-left", () => { camYaw -= Math.PI / 12; });
  action("#overview-right", () => { camYaw += Math.PI / 12; });
  action("#overview-top", () => { pitch = Math.PI / 2; });
  action("#overview-north", () => { camYaw = 0; });

  const stroll = createStrollTracker(cfg.initialArea);
  const fitArea = () => {
    overview = true; inspectionStarted = true; savedInspection = null;
    overviewCentre.set(centre.x, 0.5, centre.z); distance = farthest * 0.72; pitch = 0.9; camYaw = 0;
    resetPointers(); stroll.resetInspectAnchor();
    areaSelect.value = "whole-resort"; rememberArea("whole-resort");
    trackEvent("area_jumped", { area_id: "whole-resort", area_name: "Whole resort", source: "fit_button" });
  };
  action("#overview-fit", fitArea);
  action(".camera-fit", fitArea);
  action(".camera-in", () => { distance = Math.max(3.5, distance / 1.3); });
  action(".camera-out", () => { distance = Math.min(farthest * 3, distance * 1.3); });
  const panMode = (pan: boolean) => {
    overviewPan = pan;
    document.querySelector("#inspection-jump span")!.textContent = inspectHelp();
    document.querySelector("#overview-pan")!.setAttribute("aria-pressed", String(pan));
    document.querySelector("#overview-rotate")!.setAttribute("aria-pressed", String(!pan));
  };
  action("#overview-pan", () => panMode(true));
  action("#overview-rotate", () => panMode(false));
  panMode(true);

  const rotation = document.querySelector<HTMLInputElement>("#overview-rotation")!;
  rotation.addEventListener("input", () => { camYaw = (-Number(rotation.value) * Math.PI) / 180; });
  document.querySelector("#overview")!.textContent = overview ? "Walk" : "Inspect";

  const areaSelect = document.querySelector<HTMLSelectElement>("#inspection-area")!;
  const resortWide = POOL_IDS.filter((id) => id !== "toddler").length > 1;
  const targets = inspectionTargets(skeleton).filter((t) => resortWide || t.id === "whole-resort" || t.points.some(([x, z]) => Math.hypot(x - centre.x, z - centre.z) < RADIUS - 20));
  if (seaside) targets.push({ id: "coastal-gate", name: "Coastal gate", group: "Coast", points: coastalAccess.points });
  for (const group of [...new Set(targets.map((t) => t.group))]) {
    const options = document.createElement("optgroup");
    options.label = group;
    for (const target of targets.filter((t) => t.group === group)) {
      const option = document.createElement("option");
      option.value = target.id;
      option.textContent = target.name;
      options.append(option);
    }
    areaSelect.append(options);
  }

  let inspectionStarted = false;
  const rememberArea = (id: string) => {
    const url = new URL(location.href);
    url.searchParams.set("area", id);
    url.searchParams.set("view", "overview");
    history.replaceState(null, "", url);
    updateDetailLink(url);
    if (embedded) parent.postMessage({ type: "villacana-inspect-area", area: id }, location.origin);
  };
  const jumpToArea = (id: string, track = true) => {
    const destination = targets.find((t) => t.id === id);
    if (!destination) return;
    overview = true; inspectionStarted = true; savedInspection = null;
    resetPointers(); stroll.resetInspectAnchor(); camYaw = 0; areaSelect.value = id;
    if (id === "whole-resort") {
      overviewCentre.set(centre.x, 0.5, centre.z); distance = farthest * 0.72; pitch = 0.9;
    } else {
      const xs = destination.points.map((p) => p[0]), zs = destination.points.map((p) => p[1]);
      const x = (Math.min(...xs) + Math.max(...xs)) / 2, z = (Math.min(...zs) + Math.max(...zs)) / 2;
      overviewCentre.set(x, liveGroundY(x, z) + 0.5, z); pitch = Math.PI / 3;
      const halfWidth = (Math.max(...xs) - Math.min(...xs)) / 2 + 12, halfDepth = (Math.max(...zs) - Math.min(...zs)) / 2 + 12;
      const tan = Math.tan((camera.fov * Math.PI) / 360);
      distance = Math.max(55, halfWidth / (tan * camera.aspect), halfDepth / (tan * Math.sin(pitch))) * 1.25;
    }
    rememberArea(id);
    if (track) trackEvent("area_jumped", { area_id: id, area_name: destination.name, source: "dropdown" });
  };
  areaSelect.addEventListener("change", () => { jumpToArea(areaSelect.value); canvas.focus({ preventScroll: true }); });
  if (cfg.initialArea && overview) jumpToArea(cfg.initialArea, false);

  const photoLabels = document.createElement("div");
  photoLabels.className = "reference-layer photo-overview-labels";
  document.body.append(photoLabels);
  const photoButtons: { button: HTMLButtonElement; x: number; z: number; selected: boolean }[] = [];
  void fetch(asset("/reference-index.json")).then((r) => r.json()).then((index: { references: { id: string; label: string; camera?: { x: number; z: number } }[] }) => {
    for (const r of index.references) {
      if (!r.camera) continue;
      const button = document.createElement("button");
      button.hidden = true; button.className = "reference-pin";
      button.textContent = r.id.replace(/\.jpg$/, "");
      button.title = `${r.id} · ${r.label} · camera location`;
      button.dataset.photoId = r.id;
      button.addEventListener("pointerdown", (e) => e.stopPropagation());
      button.addEventListener("click", () => {
        if (embedded) parent.postMessage({ type: "villacana-map", photo: r.id }, location.origin);
        else location.href = asset("/") + `?view=map&photo=${encodeURIComponent(r.id)}`;
      });
      photoLabels.append(button);
      photoButtons.push({ button, x: r.camera.x, z: r.camera.z, selected: r.id === cfg.selectedPhoto });
    }
    photoButtons.sort((a, b) => Number(b.selected) - Number(a.selected));
  });

  const photoToggle = document.createElement("button");
  photoToggle.id = "overview-photo-labels";
  photoToggle.textContent = "Photo labels";
  document.querySelector("#overview-advanced")!.append(photoToggle);
  let showPhotoLabels = !!cfg.selectedPhoto;
  const mobilePhotos = document.querySelector<HTMLButtonElement>("#mobile-photos")!;
  const setPhotoLabels = (on: boolean) => {
    showPhotoLabels = on;
    photoToggle.setAttribute("aria-pressed", String(on));
    mobilePhotos.setAttribute("aria-pressed", String(on));
  };
  setPhotoLabels(showPhotoLabels);
  photoToggle.addEventListener("click", () => setPhotoLabels(!showPhotoLabels));
  mobilePhotos.addEventListener("click", () => setPhotoLabels(!showPhotoLabels));
  document.querySelector("#mobile-map")!.addEventListener("click", () => {
    if (embedded) parent.postMessage({ type: "villacana-map" }, location.origin);
    else location.href = asset("/") + "?view=map";
  });
  const updatePhotoLabels = () => {
    photoLabels.hidden = !overview || !showPhotoLabels;
    if (!overview || !showPhotoLabels) return;
    const boxes: number[][] = [];
    for (const p of photoButtons) {
      const v = new THREE.Vector3(p.x, liveGroundY(p.x, p.z) + 1, p.z).project(camera);
      const x = ((v.x + 1) * innerWidth) / 2, y = ((1 - v.y) * innerHeight) / 2;
      const box = [x, y, x + 90, y + 27];
      const fits = v.z > -1 && v.z < 1 && x > 0 && x < innerWidth - 95 && y > 50 && y < innerHeight - 155 && (!boxes.some((b) => box[0] < b[2] && box[2] > b[0] && box[1] < b[3] && box[3] > b[1]) || p.selected);
      p.button.hidden = !fits;
      if (fits) { p.button.style.left = `${x}px`; p.button.style.top = `${y}px`; boxes.push(box); }
    }
  };

  const fog = scene.fog as THREE.Fog;
  const target = new THREE.Vector3();
  const clock = new THREE.Clock();

  const runDetail = (step: DetailStep, keep: (x: number, z: number) => boolean) => {
    const into = new THREE.Scene();
    into.userData = { decorationClearance: scene.userData.decorationClearance, protectedRoutes: scene.userData.protectedRoutes, layoutOnly };
    step.build(into, keep);
    drapeScene(into, buildings);
    if (batching) batchStatic(into, 64, drawDistance);
    into.userData.noDrape = true;
    if (into.children.length) scene.add(into);
  };
  const RINGS = [60, 140, Infinity];
  const RING_LABELS = ["near", "mid", "far"];
  const pendingDetails: { label: string; run: () => void }[] = [];
  let totalDetailSteps = 0;
  let loaderDone = false;
  if (!deferDetails) { for (const step of detailSteps) runDetail(step, () => true); detailSteps.length = 0; }

  await loadStep(58, 92, "Draping terrain & batching geometry…", "drape");
  drapeScene(scene, buildings);
  settleMiddlePoolPathCover(scene);
  if (!deferDetails) startKit();
  if (cfg.exportParam === "kit") void kitParts.then((parts) => { (window as unknown as { villacanaKit: unknown }).villacanaKit = parts; });

  const gardenPaving = scene.getObjectByName("silvia-exit-path-fragment") as THREE.Mesh | undefined;
  if (gardenPaving) {
    scene.updateMatrixWorld(true);
    const old = gardenPaving.geometry;
    gardenPaving.geometry = refine(old, (x, z) => Math.max(0, siteY(x, z) - silviaY), gardenPaving.matrixWorld);
    if (gardenPaving.geometry !== old) old.dispose();
  }
  if (cfg.checkSurface === "elena") (window as unknown as { villacanaElenaSurfaces: unknown }).villacanaElenaSurfaces = elenaSurfaceSamples(scene, skeleton.boundaryReference?.roads ?? [], world.groundHeight ?? liveGroundY);
  if (cfg.debugScene) (window as unknown as { villacanaScene: THREE.Scene }).villacanaScene = scene;
  if (photoView || cfg.exportParam === "model") exportModel(scene, skeleton, liveGroundY, world.groundHeight ?? liveGroundY);

  const cameraBlockers: THREE.Object3D[] = [];
  scene.traverse((o) => { if ((o as THREE.Mesh).isMesh && (o.userData.structural || /^(T01-|T02-|T03-|T04-)/.test(o.name))) cameraBlockers.push(o); });
  const walkCameraRay = new THREE.Raycaster(), walkCameraDirection = new THREE.Vector3();
  const shotgun = shotgunMode
    ? createShotgun({
        scene,
        camera,
        canvas,
        ignoreObject: player.group,
        centre: centroid(shown[0].ring),
        groundY: liveGroundY,
        available: () => !overview && !references.active() && canvas.dataset.ready === "true" && (!embedded || parent.document.body.dataset.appView !== "map"),
        resetInput: () => resetPointers(),
        resetPlayer: () => {
          player.place(spawn[0], spawn[1], 0);
          player.y = world.groundHeight?.(player.x, player.z) ?? 0;
          camYaw = Math.atan2(start.x - spawn[0], -(start.z - spawn[1]));
          pitch = 0.45;
        },
        cameraMode: () => (walkingView === "third" ? "third" : "first"),
        setCameraMode: (mode) => chooseView(mode),
      })
    : null;

  if (batching) batchStatic(scene, 64, drawDistance);
  const detailDistance = drawDistance ? createDetailDistance(scene, cfg.lodScale) : null;
  if (detailDistance && cfg.debugScene) (window as unknown as { villacanaDrawDistance: unknown }).villacanaDrawDistance = detailDistance;
  if (deferDetails && detailSteps.length) {
    playLoader?.set(65, "Loading resort details…");
    inspectLoader?.set(65, "Loading resort details…", "details", `${detailSteps.length} modules`);
    inspectLoader?.dock();
  } else {
    playLoader?.set(95, "Rendering first frame…");
    inspectLoader?.set(98, "Rendering first frame…", "drape");
  }

  const patioGuides = wallGuides(scene, liveGroundY, (points) => {
    const c = centroid(points);
    overviewCentre.set(c.x, liveGroundY(c.x, c.z) + 0.5, c.z);
    const span = Math.max(...points.map((p) => Math.hypot(p[0] - c.x, p[1] - c.z)));
    distance = Math.max(22, Math.min(100, span * 3));
    pitch = 1.05;
    stroll.resetInspectAnchor();
  });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") stroll.flush("hidden", overview);
  });
  window.addEventListener("pagehide", () => stroll.flush("pagehide", overview));
  // Layout / Details / Afterlight: the switch, and a look over the finished scene; no geometry is read or changed.
  finishSwitch(scene);
  const scorecard = areaScorecard(scene, liveGroundY, (id) => stroll.visitArea(id));
  const gateButton = document.querySelector<HTMLButtonElement>("#gate-control")!;
  gateButton.addEventListener("click", () => {
    gate.setOpen(!gate.open);
    gateButton.textContent = gate.open ? "Close coastal gate" : "Open coastal gate";
  });

  trackEvent("scene_loaded", {
    view: overview ? "overview" : "walk",
    device_type: detectDeviceType(),
    render_tier: layoutOnly ? "layout" : finish.occlusion ? "high" : "medium",
    details_enabled: !layoutOnly,
    ambient_occlusion: finish.occlusion,
    pixel_ratio: renderer.getPixelRatio(),
    static_batching: batching,
    pools: POOL_IDS.join(","),
    initial_area: cfg.initialArea ?? "whole-resort",
    embedded,
    load_ms: Math.round(performance.now() - bootStartMs),
  });

  renderer.setAnimationLoop(() => {
    const dt = Math.min(clock.getDelta(), 0.05);
    if (embedded && parent.document.body.dataset.appView === "map") { stroll.pause(); return; }
    readKeys();
    if (shotgun && !shotgun.playing()) { input.moveX = input.moveZ = input.lookDx = input.lookDy = 0; input.jump = input.run = false; }

    const currentRoute = document.querySelector<HTMLElement>("#current-route")!;
    const nearbyNames = routes.map((r) => ({ name: r.name, d: Math.min(...r.points.slice(1).map((b, i) => closestOnSegment(player.x, player.z, ...r.points[i], ...b).d)), width: r.width })).filter((r) => r.d < r.width / 2 + 0.7).sort((a, b) => a.d - b.d);
    const routeNames = [...new Set(nearbyNames.map((r) => r.name))].slice(0, 2);
    currentRoute.hidden = overview || !routeNames.length;
    currentRoute.textContent = routeNames.join(" · ");
    gateButton.hidden = overview ? Math.hypot(overviewCentre.x - gate.at[0], overviewCentre.z - gate.at[1]) > 12 : Math.hypot(player.x - gate.at[0], player.z - gate.at[1]) > 6;

    if (!overview && !references.active() && (!shotgun || shotgun.playing())) player.update(dt, input, world, camYaw);
    scorecard.update(overview ? overviewCentre.x : player.x, overview ? overviewCentre.z : player.z);
    stroll.sample(performance.now(), overview, player.x, player.z, overviewCentre.x, overviewCentre.z);

    const inCloseSpace = !!host && (silviaCloseCamera(player.x, player.z) || (host.holes ?? []).some((r) => pointInRing(player.x, player.z, r)));
    const firstPerson = !overview && (walkingView === "first" || (walkingView === null && (shotgunMode || inCloseSpace)));
    document.querySelector("#camera-first")!.setAttribute("aria-pressed", String(firstPerson));
    document.querySelector("#camera-third")!.setAttribute("aria-pressed", String(!overview && !firstPerson));
    document.querySelector<HTMLElement>("#walk-pad")!.hidden = overview;
    document.querySelector<HTMLElement>("#walk-touch-help")!.hidden = overview;

    const moving = input.moveX * input.moveX + input.moveZ * input.moveZ > 0.04;
    if (input.lookDx || input.lookDy) lookHold = 0.9;
    lookHold = Math.max(0, lookHold - dt);
    const turned = input.lookDx * 0.0045;
    camYaw += turned;
    const switchedView = overview !== wasOverview;
    if (overview !== wasOverview) {
      if (!overview && inspectionStarted) savedInspection = { distance, pitch, yaw: camYaw };
      wasOverview = overview;
      controls.hidden = !overview;
      document.querySelector<HTMLElement>("#walk-camera")!.hidden = overview;
      document.querySelector<HTMLElement>("#jump")!.hidden = overview;
      document.querySelector("#overview")!.textContent = overview ? "Walk" : "Inspect";
      document.querySelector<HTMLElement>("#help")!.hidden = overview;
      backdrop.visible = !overview && !layoutOnly;
      document.querySelector("#help")!.textContent = overview ? inspectHelp() : "WASD or left thumb to walk · drag to look";
      if (overview && !inspectionStarted) {
        camYaw = 0; inspectionStarted = true;
        if (inspectAt) {
          camYaw = inspectYaw;
          overviewCentre.set(inspectAt.x, cfg.inspectQuery ? liveGroundY(inspectAt.x, inspectAt.z) + 0.5 : 0.5, inspectAt.z);
          distance = inspectAt.distance; pitch = inspectAt.pitch;
        } else {
          distance = focusPending ? Math.min(110, farthest) : farthest * 0.72;
          pitch = focusPending ? Math.PI / 3 : 0.9;
        }
      }
      if (overview && savedInspection) { ({ distance, pitch, yaw: camYaw } = savedInspection); savedInspection = null; }
      if (!overview) { distance = 6; pitch = 0.45; }
      focusPending = false;
    }

    const pitchBefore = pitch;
    pitch = clamp(pitch + input.lookDy * 0.0035, firstPerson ? -0.65 : 0.15, overview ? Math.PI / 2 : firstPerson ? 1.55 : 1.45);
    if (overview && !switchedView && orbitScreen && (turned || pitch !== pitchBefore)) orbitAbout(turned, pitch - pitchBefore);
    const zoomedFrom = distance;
    distance = clamp(distance * Math.exp(input.zoom * 0.08), overview ? 8 : 3.5, overview ? farthest * 8 : farthest * 3);
    if (overview && zoomAnchor && distance !== zoomedFrom) {
      raycaster.setFromCamera(new THREE.Vector2((zoomAnchor.x / innerWidth) * 2 - 1, -(zoomAnchor.y / innerHeight) * 2 + 1), camera);
      const ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), -overviewCentre.y), hit = new THREE.Vector3();
      if (raycaster.ray.intersectPlane(ground, hit) && Math.hypot(hit.x - overviewCentre.x, hit.z - overviewCentre.z) < zoomedFrom * 3) {
        const pull = 1 - distance / zoomedFrom;
        overviewCentre.x += (hit.x - overviewCentre.x) * pull;
        overviewCentre.z += (hit.z - overviewCentre.z) * pull;
      }
    }
    zoomAnchor = null;
    fog.near = 90 + distance * 1.5;
    fog.far = 260 + distance * 3;
    if (!overview && !firstPerson && lookHold === 0 && moving) camYaw = dampAngle(camYaw, player.yaw, dt * 2.2);

    if (overview) {
      const scale = (2 * Math.tan((camera.fov * Math.PI) / 360) * distance) / innerHeight;
      const dx = panDx * scale - input.moveX * dt * distance * 0.4;
      const dz = (panDy * scale) / Math.max(0.2, Math.sin(pitch)) - input.moveZ * dt * distance * 0.4;
      overviewCentre.x -= Math.cos(camYaw) * dx + Math.sin(camYaw) * dz;
      overviewCentre.z -= Math.sin(camYaw) * dx - Math.cos(camYaw) * dz;
      target.copy(overviewCentre);
    } else target.set(player.x, player.y + 1.3, player.z);
    panDx = panDy = 0;

    const hd = Math.cos(pitch) * distance;
    const closeCamera = firstPerson;
    camera.position.set(target.x - Math.sin(camYaw) * hd, target.y + Math.sin(pitch) * distance, target.z + Math.cos(camYaw) * hd);
    if (closeCamera) {
      camera.position.set(player.x, player.y + 1.6, player.z);
      target.set(player.x + Math.sin(camYaw), player.y + 1.6 - Math.sin(pitch - 0.45), player.z - Math.cos(camYaw));
      player.group.visible = false;
    } else {
      player.group.visible = !overview;
      if (!overview) {
        walkCameraDirection.copy(camera.position).sub(target);
        const desired = walkCameraDirection.length();
        walkCameraDirection.normalize();
        walkCameraRay.set(target, walkCameraDirection);
        walkCameraRay.far = desired;
        const hit = walkCameraRay.intersectObjects(cameraBlockers, false)[0];
        if (hit) {
          const reachDist = Math.max(0.15, hit.distance - 0.2);
          camera.position.copy(target).addScaledVector(walkCameraDirection, reachDist);
          player.group.visible = reachDist > 2.2;
        }
      }
    }

    const walkingFov = shotgunMode && !overview && firstPerson ? 70 : !overview && !firstPerson && inCloseSpace ? 70 : 55;
    if (camera.fov !== walkingFov) { camera.fov = walkingFov; camera.updateProjectionMatrix(); }
    camera.lookAt(target);
    if (photoView) { photoView.apply(camera, innerWidth, innerHeight); player.group.visible = false; }
    pools.update(clock.elapsedTime);
    if (sea) sea.material.uniforms.time.value = clock.elapsedTime * 0.35;
    camera.updateMatrixWorld();
    shotgun?.update(dt, moving);
    document.querySelector<HTMLElement>(".reference-tools")!.style.bottom = `calc(${controls.offsetHeight + 24}px + env(safe-area-inset-bottom))`;
    patioGuides.update(overview && !photoView);
    const bearing = ((Math.round((-camYaw * 180) / Math.PI) % 360) + 360) % 360;
    rotation.value = String(bearing);
    document.querySelector("#overview-bearing")!.textContent = `${bearing}°`;
    controls.dataset.area = areaSelect.value;
    controls.dataset.pitch = pitch.toFixed(4);
    controls.dataset.maxDistance = (farthest * 8).toFixed(2);
    canvas.dataset.avatarVisible = String(player.group.visible);
    controls.dataset.distance = distance.toFixed(2);
    controls.dataset.bearing = String(bearing);
    controls.dataset.centre = `${target.x.toFixed(2)},${target.z.toFixed(2)}`;
    references.update();
    updatePhotoLabels();
    detailDistance?.update(camera, !overview, clock.elapsedTime);
    finish.render();

    if (deferDetails && detailSteps.length && !pendingDetails.length) {
      const [fx, fz] = overview ? [overviewCentre.x, overviewCentre.z] : [player.x, player.z];
      const ring = (x: number, z: number) => RINGS.findIndex((r) => Math.hypot(x - fx, z - fz) < r);
      for (let r = 0; r < RINGS.length; r++) {
        for (const step of detailSteps) if (step.spatial) pendingDetails.push({ label: `${step.label} (${RING_LABELS[r]})`, run: () => runDetail(step, (x, z) => ring(x, z) === r) });
        if (r === 0) {
          for (const step of detailSteps) if (!step.spatial) pendingDetails.push({ label: step.label, run: () => runDetail(step, () => true) });
          pendingDetails.push({ label: "3D facade kit", run: startKit });
        }
      }
      detailSteps.length = 0;
      totalDetailSteps = pendingDetails.length;
    } else if (pendingDetails.length) {
      const next = pendingDetails.shift()!;
      next.run();
      if ((playLoader || inspectLoader) && totalDetailSteps > 0) {
        const completed = totalDetailSteps - pendingDetails.length;
        const pct = 65 + Math.round((completed / Math.max(1, totalDetailSteps)) * 35);
        const msg = `Loading ${next.label} (${completed}/${totalDetailSteps})…`;
        playLoader?.set(pct, msg);
        inspectLoader?.set(pct, msg, "details", `${completed}/${totalDetailSteps}`);
      }
    }

    canvas.dataset.details = layoutOnly ? "off" : pendingDetails.length || detailSteps.length ? "loading" : "done";
    if (!pendingDetails.length && !detailSteps.length) {
      canvas.dataset.ready = "true";
      if (!loaderDone) {
        loaderDone = true;
        playLoader?.done();
        inspectLoader?.done();
      }
    }
    canvas.dataset.player = `${player.x.toFixed(3)},${player.z.toFixed(3)}`;
    canvas.dataset.closeCamera = String(closeCamera);
    canvas.dataset.cameraView = overview ? "overview" : firstPerson ? "first" : "third";
    canvas.dataset.move = `${input.moveX.toFixed(2)},${input.moveZ.toFixed(2)}`;
    canvas.dataset.yaw = camYaw.toFixed(4);

    input.jump = false;
    input.lookDx = 0;
    input.lookDy = 0;
    input.zoom = 0;
  });
}
