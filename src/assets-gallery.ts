import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RGBELoader } from "three/examples/jsm/loaders/RGBELoader.js";
import { asset } from "./asset";
import {
  ASSET_CATALOG,
  buildCatalogAsset,
  getCatalogAsset,
  getCatalogVariant,
  type AssetVariant,
  type CatalogAsset,
} from "./assets/catalog";
import "./assets-gallery.css";

type CategoryFilter = "all" | "new" | "plants" | "trees" | "furniture-props" | "facade" | "vehicles";

function countTriangles(obj: THREE.Object3D): number {
  let tris = 0;
  obj.traverse((child) => {
    const mesh = child as THREE.Mesh;
    if (!mesh.isMesh || !mesh.geometry) return;
    const g = mesh.geometry;
    const perInstance = g.index ? g.index.count / 3 : (g.attributes.position?.count ?? 0) / 3;
    const count = (mesh as THREE.InstancedMesh).isInstancedMesh ? (mesh as THREE.InstancedMesh).count : 1;
    tris += Math.round(perInstance * count);
  });
  return tris;
}

function buildHumanScaleFigure(): THREE.Group {
  const g = new THREE.Group();
  g.name = "scale-figure-175";
  const mat = new THREE.MeshStandardMaterial({
    color: "#33473e",
    roughness: 0.85,
    transparent: true,
    opacity: 0.42,
  });
  const legs = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.09, 0.86, 10), mat);
  legs.position.y = 0.43;
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.13, 0.62, 10), mat);
  torso.position.y = 1.17;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.105, 10, 8), mat);
  head.position.y = 1.63;
  g.add(legs, torso, head);
  return g;
}

function variantSwatch(v: AssetVariant): string | null {
  const m = v.materialOverrides;
  if (!m) return null;
  return m["car-paint"] ?? m["sling"] ?? m["canopy"] ?? m["boug-bract-mid"] ?? null;
}

export class AssetsGallery {
  private container: HTMLElement;
  private initialized = false;
  private active = false;
  private rafId = 0;

  private renderer!: THREE.WebGLRenderer;
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private controls!: OrbitControls;
  private stageRoot!: THREE.Group;
  private plinthMesh!: THREE.Mesh;
  private gridHelper!: THREE.GridHelper;
  private scaleFigure!: THREE.Group;
  private currentModel: THREE.Object3D | null = null;

  private selectedAssetId = "bougainvillea";
  private selectedVariantId = "wall-climber";
  private selectedPhotoIdx = 0;
  private filter: CategoryFilter = "all";
  private searchText = "";
  private mobileFallback = false;
  private showScale = false;
  private loadSeq = 0;

  private listEl!: HTMLElement;
  private variantsEl!: HTMLElement;
  private photosGridEl!: HTMLElement;
  private inlinePhotoWrap!: HTMLElement;
  private inlinePhotoImg!: HTMLImageElement;
  private inlinePhotoLabel!: HTMLElement;
  private inlineThumbsEl!: HTMLElement;
  private titleEl!: HTMLElement;
  private descEl!: HTMLElement;
  private specsEl!: HTMLElement;
  private hudDimsEl!: HTMLElement;
  private hudTrisEl!: HTMLElement;
  private loadingEl!: HTMLElement;
  private copyStatusEl!: HTMLElement;
  private fallbackBtn!: HTMLButtonElement;
  private scaleBtn!: HTMLButtonElement;
  private lightbox!: HTMLDialogElement;
  private lightboxImg!: HTMLImageElement;
  private lightboxTitle!: HTMLElement;
  private lightboxMapLink!: HTMLAnchorElement;
  private stageEl!: HTMLElement;

  constructor(container: HTMLElement) {
    this.container = container;
  }

  open(params: URLSearchParams): void {
    if (!this.initialized) {
      this.setupDom();
      this.setupThree();
      this.initialized = true;
    }

    const reqAsset = params.get("asset");
    if (reqAsset && ASSET_CATALOG.assets.some((a) => a.id === reqAsset)) {
      this.selectedAssetId = reqAsset;
      const def = getCatalogAsset(reqAsset);
      const reqVar = params.get("variant");
      this.selectedVariantId = reqVar && def.variants.some((v) => v.id === reqVar)
        ? reqVar
        : def.variants[0].id;
    } else {
      const def = getCatalogAsset(this.selectedAssetId);
      if (!def.variants.some((v) => v.id === this.selectedVariantId)) {
        this.selectedVariantId = def.variants[0].id;
      }
    }
    this.mobileFallback = params.get("fallback") === "1";
    this.active = true;
    this.renderList();
    this.syncButtons();
    void this.loadSelection();
    this.resize();
    this.startLoop();
  }

  close(): void {
    this.active = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
  }

  private setupDom(): void {
    this.container.innerHTML = `
      <aside class="ag-sidebar" aria-label="Asset catalogue">
        <div class="ag-search-wrap">
          <input class="ag-search" type="search" placeholder="Search ${ASSET_CATALOG.assets.length} assets, plants, cars…" aria-label="Search assets" />
          <div class="ag-filters" role="group" aria-label="Category filter">
            <button type="button" class="ag-chip" data-cat="all" aria-pressed="true">All (${ASSET_CATALOG.assets.length})</button>
            <button type="button" class="ag-chip" data-cat="new" aria-pressed="false">New (6)</button>
            <button type="button" class="ag-chip" data-cat="plants" aria-pressed="false">Plants</button>
            <button type="button" class="ag-chip" data-cat="trees" aria-pressed="false">Trees</button>
            <button type="button" class="ag-chip" data-cat="furniture-props" aria-pressed="false">Props</button>
            <button type="button" class="ag-chip" data-cat="facade" aria-pressed="false">Facade</button>
            <button type="button" class="ag-chip" data-cat="vehicles" aria-pressed="false">Vehicles</button>
          </div>
        </div>
        <div class="ag-list" role="listbox" aria-label="Assets"></div>
      </aside>

      <section class="ag-main" aria-label="3D asset preview">
        <div class="ag-stage-pair">
          <div class="ag-stage">
            <canvas id="ag-canvas"></canvas>
            <div class="ag-loading" hidden>Loading 3D model…</div>
            <div class="ag-stage-actions">
              <button type="button" class="ag-stage-btn" id="ag-fallback-btn" aria-pressed="false">Phone fallback</button>
              <button type="button" class="ag-stage-btn" id="ag-scale-btn" aria-pressed="false">1.75m scale</button>
              <button type="button" class="ag-stage-btn" id="ag-reset-btn">Reset</button>
            </div>
            <div class="ag-hud">
              <span class="ag-hud-pill" id="ag-hud-dims"></span>
              <span class="ag-hud-pill" id="ag-hud-tris"></span>
            </div>
          </div>
          <div class="ag-photo-inline" aria-label="Reference photo comparison">
            <div class="ag-photo-inline-img-wrap" id="ag-inline-photo-wrap" title="Tap to zoom reference photo">
              <img id="ag-inline-photo-img" alt="Reference photograph" />
              <span class="ag-photo-inline-label" id="ag-inline-photo-label"></span>
            </div>
            <div class="ag-photo-inline-thumbs" id="ag-inline-thumbs"></div>
          </div>
        </div>
      </section>

      <aside class="ag-inspector" aria-label="Variants, specifications and photos">
        <div class="ag-header">
          <h2 id="ag-title"></h2>
          <p id="ag-desc"></p>
        </div>
        <div>
          <p class="ag-section-label">Variants</p>
          <div class="ag-variants" id="ag-variants"></div>
        </div>
        <div class="ag-actions-row">
          <button type="button" class="ag-btn" id="ag-copy-btn">Copy variant config</button>
          <a class="ag-btn" id="ag-map-btn" href="./?view=map" style="display:inline-flex;align-items:center;text-decoration:none;">Open photo on map</a>
        </div>
        <div class="ag-copy-status" id="ag-copy-status" role="status" aria-live="polite"></div>
        <dl class="ag-specs" id="ag-specs"></dl>
        <div class="ag-photos-block">
          <p class="ag-section-label">Reference photos</p>
          <div class="ag-photos-grid" id="ag-photos-grid"></div>
        </div>
      </aside>

      <dialog class="ag-lightbox" id="ag-lightbox">
        <div class="ag-lightbox-head">
          <strong id="ag-lightbox-title"></strong>
          <div style="display:flex;gap:8px;align-items:center;">
            <a id="ag-lightbox-map" href="./?view=map">Open on map</a>
            <button type="button" class="ag-btn" id="ag-lightbox-close">Close</button>
          </div>
        </div>
        <img id="ag-lightbox-img" alt="Full reference photo" />
      </dialog>
    `;

    this.listEl = this.container.querySelector(".ag-list")!;
    this.variantsEl = this.container.querySelector("#ag-variants")!;
    this.photosGridEl = this.container.querySelector("#ag-photos-grid")!;
    this.inlinePhotoWrap = this.container.querySelector("#ag-inline-photo-wrap")!;
    this.inlinePhotoImg = this.container.querySelector("#ag-inline-photo-img")!;
    this.inlinePhotoLabel = this.container.querySelector("#ag-inline-photo-label")!;
    this.inlineThumbsEl = this.container.querySelector("#ag-inline-thumbs")!;
    this.titleEl = this.container.querySelector("#ag-title")!;
    this.descEl = this.container.querySelector("#ag-desc")!;
    this.specsEl = this.container.querySelector("#ag-specs")!;
    this.hudDimsEl = this.container.querySelector("#ag-hud-dims")!;
    this.hudTrisEl = this.container.querySelector("#ag-hud-tris")!;
    this.loadingEl = this.container.querySelector(".ag-loading")!;
    this.copyStatusEl = this.container.querySelector("#ag-copy-status")!;
    this.fallbackBtn = this.container.querySelector("#ag-fallback-btn")!;
    this.scaleBtn = this.container.querySelector("#ag-scale-btn")!;
    this.lightbox = this.container.querySelector("#ag-lightbox")!;
    this.lightboxImg = this.container.querySelector("#ag-lightbox-img")!;
    this.lightboxTitle = this.container.querySelector("#ag-lightbox-title")!;
    this.lightboxMapLink = this.container.querySelector("#ag-lightbox-map")!;
    this.stageEl = this.container.querySelector(".ag-stage")!;

    const searchInput = this.container.querySelector<HTMLInputElement>(".ag-search")!;
    searchInput.addEventListener("input", () => {
      this.searchText = searchInput.value.trim().toLowerCase();
      this.renderList();
    });

    this.container.querySelectorAll<HTMLButtonElement>(".ag-chip[data-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        this.filter = btn.dataset.cat as CategoryFilter;
        this.container.querySelectorAll<HTMLButtonElement>(".ag-chip[data-cat]").forEach((b) => {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        this.renderList();
      });
    });

    this.fallbackBtn.addEventListener("click", () => {
      this.mobileFallback = !this.mobileFallback;
      this.syncButtons();
      this.updateUrl();
      void this.loadSelection();
    });

    this.scaleBtn.addEventListener("click", () => {
      this.showScale = !this.showScale;
      this.scaleFigure.visible = this.showScale;
      this.syncButtons();
    });

    this.container.querySelector("#ag-reset-btn")!.addEventListener("click", () => {
      this.frameObject();
    });

    this.container.querySelector("#ag-copy-btn")!.addEventListener("click", () => {
      void this.copyConfig();
    });

    this.inlinePhotoWrap.addEventListener("click", () => {
      const def = getCatalogAsset(this.selectedAssetId);
      const photo = def.evidence[this.selectedPhotoIdx];
      if (photo) this.openLightbox(photo);
    });

    this.container.querySelector("#ag-lightbox-close")!.addEventListener("click", () => {
      this.lightbox.close();
    });
  }

  private setupThree(): void {
    const canvas = this.container.querySelector<HTMLCanvasElement>("#ag-canvas")!;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    this.renderer.toneMappingExposure = 1;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color("#cfe5f2");

    this.camera = new THREE.PerspectiveCamera(42, 1, 0.05, 300);
    this.camera.position.set(3.4, 2.2, 4.2);

    const sky = new THREE.HemisphereLight("#f4fbff", "#e6d6bd", 1.05);
    this.scene.add(sky);

    const sun = new THREE.DirectionalLight("#fff8eb", 2.1);
    sun.position.set(8, 14, 10);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.normalBias = 0.03;
    Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 0.5, far: 40 });
    this.scene.add(sun);

    const pmrem = new THREE.PMREMGenerator(this.renderer);
    new RGBELoader().load(asset("/art/sky-kloofendal-1k.hdr"), (hdr) => {
      this.scene.environment = pmrem.fromEquirectangular(hdr).texture;
      this.scene.environmentIntensity = 0.75;
      hdr.dispose();
      pmrem.dispose();
    });

    this.plinthMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(1, 1.04, 0.06, 40).translate(0, -0.03, 0),
      new THREE.MeshStandardMaterial({ color: "#dfd8c8", roughness: 0.9 }),
    );
    this.plinthMesh.receiveShadow = true;
    this.scene.add(this.plinthMesh);

    this.gridHelper = new THREE.GridHelper(10, 10, "#9f9685", "#c8bfae");
    this.gridHelper.position.y = 0.002;
    this.scene.add(this.gridHelper);

    this.scaleFigure = buildHumanScaleFigure();
    this.scaleFigure.visible = false;
    this.scene.add(this.scaleFigure);

    this.stageRoot = new THREE.Group();
    this.scene.add(this.stageRoot);

    this.controls = new OrbitControls(this.camera, canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.minDistance = 0.6;
    this.controls.maxDistance = 80;
    this.controls.maxPolarAngle = Math.PI * 0.495;

    new ResizeObserver(() => this.resize()).observe(this.stageEl);
    window.addEventListener("resize", () => this.resize());
  }

  private resize(): void {
    if (!this.initialized || !this.active) return;
    const w = Math.max(120, this.stageEl.clientWidth);
    const h = Math.max(120, this.stageEl.clientHeight);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  private startLoop(): void {
    if (this.rafId) cancelAnimationFrame(this.rafId);
    const tick = () => {
      if (!this.active) return;
      this.controls.update();
      this.renderer.render(this.scene, this.camera);
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  private filteredAssets(): CatalogAsset[] {
    return ASSET_CATALOG.assets.filter((a) => {
      if (this.filter === "new" && !a.batch) return false;
      if (this.filter === "plants" && a.category !== "plants") return false;
      if (this.filter === "trees" && a.category !== "trees") return false;
      if (this.filter === "furniture-props" && a.category !== "furniture" && a.category !== "props") return false;
      if (this.filter === "facade" && a.category !== "facade") return false;
      if (this.filter === "vehicles" && a.category !== "vehicles") return false;
      if (this.searchText) {
        const hay = `${a.id} ${a.name} ${a.description} ${a.evidence.join(" ")} ${a.variants.map((v) => v.label).join(" ")}`.toLowerCase();
        if (!hay.includes(this.searchText)) return false;
      }
      return true;
    });
  }

  private renderList(): void {
    const items = this.filteredAssets();
    this.listEl.replaceChildren();
    for (const item of items) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ag-item";
      btn.dataset.assetOption = item.id;
      btn.setAttribute("role", "option");
      btn.setAttribute("aria-current", String(item.id === this.selectedAssetId));
      const left = document.createElement("div");
      const title = document.createElement("div");
      title.className = "ag-item-title";
      title.textContent = item.name;
      const sub = document.createElement("div");
      sub.className = "ag-item-sub";
      sub.textContent = `${item.variants.length} variant${item.variants.length === 1 ? "" : "s"} · ${item.evidence.length} photo${item.evidence.length === 1 ? "" : "s"}`;
      left.append(title, sub);
      btn.append(left);
      if (item.batch) {
        const badge = document.createElement("span");
        badge.className = "ag-badge";
        badge.textContent = "New";
        btn.append(badge);
      }
      btn.addEventListener("click", () => {
        this.selectedAssetId = item.id;
        this.selectedVariantId = item.variants[0].id;
        this.selectedPhotoIdx = 0;
        this.updateUrl();
        this.renderList();
        void this.loadSelection();
      });
      this.listEl.append(btn);
    }
    const activeItem = this.listEl.querySelector<HTMLElement>('.ag-item[aria-current="true"]');
    activeItem?.scrollIntoView({ block: "nearest", inline: "center" });
  }

  private syncButtons(): void {
    this.fallbackBtn.setAttribute("aria-pressed", String(this.mobileFallback));
    this.scaleBtn.setAttribute("aria-pressed", String(this.showScale));
  }

  private updateUrl(): void {
    const url = new URL(location.href);
    url.searchParams.set("view", "assets");
    url.searchParams.set("asset", this.selectedAssetId);
    url.searchParams.set("variant", this.selectedVariantId);
    if (this.mobileFallback) url.searchParams.set("fallback", "1");
    else url.searchParams.delete("fallback");
    window.history.replaceState(null, "", url);
  }

  private async loadSelection(): Promise<void> {
    const seq = ++this.loadSeq;
    const def = getCatalogAsset(this.selectedAssetId);
    const variant = getCatalogVariant(def, this.selectedVariantId);
    if (this.selectedPhotoIdx >= def.evidence.length) this.selectedPhotoIdx = 0;

    this.container.dataset.assetId = def.id;
    this.container.dataset.variantId = variant.id;
    this.container.dataset.loading = "true";
    this.loadingEl.hidden = false;
    this.copyStatusEl.textContent = "";

    this.renderInspector(def, variant);

    const built = await buildCatalogAsset(def.id, variant.id, { mobileFallback: this.mobileFallback });
    if (seq !== this.loadSeq) return;

    this.stageRoot.clear();
    this.stageRoot.add(built.object);
    this.currentModel = built.object;

    const dims = variant.dimensions ?? def.dimensions;
    const footprint = Math.max(dims.width, dims.depth, 1.4);
    this.plinthMesh.scale.set(footprint * 0.85, 1, footprint * 0.85);
    this.scaleFigure.position.set(footprint * 0.65 + 0.35, 0, 0);

    const tris = countTriangles(built.object);
    this.hudDimsEl.textContent = `${dims.width.toFixed(2)} × ${dims.depth.toFixed(2)} × ${dims.height.toFixed(2)} m`;
    this.hudTrisEl.textContent = `${tris.toLocaleString()} tris${this.mobileFallback ? " · phone" : ""}`;
    this.container.dataset.triangles = String(tris);
    this.container.dataset.loading = "false";
    this.loadingEl.hidden = true;

    this.frameObject();
  }

  private frameObject(): void {
    if (!this.currentModel) return;
    const box = new THREE.Box3().setFromObject(this.currentModel);
    if (box.isEmpty()) return;
    const size = box.getSize(new THREE.Vector3());
    const centre = box.getCenter(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z, 0.8);
    const dist = (maxDim / (2 * Math.tan(THREE.MathUtils.degToRad(this.camera.fov * 0.5)))) * 1.48;

    this.controls.target.copy(centre);
    // Hero 3/4 view angle showing front/side clearly
    const dir = new THREE.Vector3(0.72, 0.42, 0.85).normalize();
    this.camera.position.copy(centre).addScaledVector(dir, dist);
    this.camera.near = Math.max(0.03, dist / 200);
    this.camera.far = Math.max(250, dist * 12);
    this.camera.updateProjectionMatrix();
    this.controls.update();
  }

  private renderInspector(def: CatalogAsset, variant: AssetVariant): void {
    this.titleEl.textContent = def.name;
    this.descEl.textContent = variant.note ?? def.description;

    this.variantsEl.replaceChildren();
    for (const v of def.variants) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ag-variant-btn";
      btn.dataset.variantOption = v.id;
      btn.setAttribute("aria-pressed", String(v.id === variant.id));
      const sw = variantSwatch(v);
      if (sw) {
        const dot = document.createElement("span");
        dot.className = "ag-swatch";
        dot.style.background = sw;
        btn.append(dot);
      }
      const txt = document.createElement("span");
      txt.textContent = v.label;
      btn.append(txt);
      btn.addEventListener("click", () => {
        this.selectedVariantId = v.id;
        this.updateUrl();
        void this.loadSelection();
      });
      this.variantsEl.append(btn);
    }

    const dims = variant.dimensions ?? def.dimensions;
    const modelPath = variant.modelPath ?? def.modelPath ?? `TS builder (${def.builder ?? variant.builder})`;
    this.specsEl.replaceChildren();
    const addSpec = (label: string, value: string) => {
      const dt = document.createElement("dt");
      dt.textContent = label;
      const dd = document.createElement("dd");
      dd.textContent = value;
      this.specsEl.append(dt, dd);
    };
    addSpec("Dimensions", `${dims.width.toFixed(2)} m W × ${dims.depth.toFixed(2)} m D × ${dims.height.toFixed(2)} m H`);
    addSpec("Origin", def.origin);
    addSpec("Source", `${def.source.author} · ${def.source.licence}`);
    addSpec("Script", def.source.script);
    addSpec("Model", modelPath);
    addSpec("Phone fallback", def.mobileFallback);

    const primaryPhoto = def.evidence[this.selectedPhotoIdx] ?? def.evidence[0];
    const mapBtn = this.container.querySelector<HTMLAnchorElement>("#ag-map-btn")!;
    mapBtn.href = primaryPhoto ? `./?view=map&photo=${encodeURIComponent(primaryPhoto)}` : "./?view=map";

    // Inline mobile photo comparison
    if (primaryPhoto) {
      this.inlinePhotoImg.src = asset(`/photos-ref/${primaryPhoto}`);
      this.inlinePhotoImg.alt = `${def.name} reference ${primaryPhoto}`;
      this.inlinePhotoLabel.textContent = primaryPhoto.replace(/\.jpg$/i, "");
    }
    this.inlineThumbsEl.replaceChildren();
    def.evidence.forEach((photo, idx) => {
      const b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-pressed", String(idx === this.selectedPhotoIdx));
      b.title = photo;
      const img = document.createElement("img");
      img.src = asset(`/photos-ref/${photo}`);
      img.alt = photo;
      b.append(img);
      b.addEventListener("click", () => {
        this.selectedPhotoIdx = idx;
        this.renderInspector(def, variant);
      });
      this.inlineThumbsEl.append(b);
    });

    // Desktop reference photos grid
    this.photosGridEl.replaceChildren();
    for (const photo of def.evidence) {
      const card = document.createElement("div");
      card.className = "ag-photo-card";
      const img = document.createElement("img");
      img.src = asset(`/photos-ref/${photo}`);
      img.alt = `${def.name} reference (${photo})`;
      img.addEventListener("click", () => this.openLightbox(photo));
      const bar = document.createElement("div");
      bar.className = "ag-photo-card-bar";
      const idBtn = document.createElement("button");
      idBtn.type = "button";
      idBtn.textContent = photo.replace(/\.jpg$/i, "");
      idBtn.addEventListener("click", () => this.openLightbox(photo));
      const mapLink = document.createElement("a");
      mapLink.href = `./?view=map&photo=${encodeURIComponent(photo)}`;
      mapLink.textContent = "Map →";
      bar.append(idBtn, mapLink);
      card.append(img, bar);
      this.photosGridEl.append(card);
    }
  }

  private openLightbox(photo: string): void {
    this.lightboxTitle.textContent = photo;
    this.lightboxImg.src = asset(`/photos-ref/${photo}`);
    this.lightboxMapLink.href = `./?view=map&photo=${encodeURIComponent(photo)}`;
    this.lightbox.showModal();
  }

  private async copyConfig(): Promise<void> {
    const def = getCatalogAsset(this.selectedAssetId);
    const variant = getCatalogVariant(def, this.selectedVariantId);
    const payload = {
      assetId: def.id,
      revision: def.revision,
      variantId: variant.id,
      modelPath: variant.modelPath ?? def.modelPath ?? null,
      dimensions: variant.dimensions ?? def.dimensions,
      ...(variant.materialOverrides ? { materialOverrides: variant.materialOverrides } : {}),
      ...(variant.params ? { params: variant.params } : {}),
      evidence: def.evidence,
    };
    const text = JSON.stringify(payload, null, 2);
    try {
      await navigator.clipboard.writeText(text);
      this.copyStatusEl.textContent = `Copied ${def.id}/${variant.id} configuration.`;
    } catch {
      this.copyStatusEl.textContent = text;
    }
  }
}
