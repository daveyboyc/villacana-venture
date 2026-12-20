import type { HighlightShape } from "./play-notes-store";

export type HighlightTool = "box" | "freehand";

export type FittedImageRect = {
  x: number;
  y: number;
  w: number;
  h: number;
};

/** Compute the centered `object-fit: contain` box for an image inside a viewport. */
export function fitImageRect(
  containerW: number,
  containerH: number,
  imageW: number,
  imageH: number
): FittedImageRect {
  if (containerW <= 0 || containerH <= 0 || imageW <= 0 || imageH <= 0) {
    return { x: 0, y: 0, w: Math.max(1, containerW), h: Math.max(1, containerH) };
  }
  const scale = Math.min(containerW / imageW, containerH / imageH);
  const w = imageW * scale;
  const h = imageH * scale;
  return {
    x: (containerW - w) / 2,
    y: (containerH - h) / 2,
    w,
    h,
  };
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/** Map a point inside the canvas container to normalized [0..1, 0..1] image coordinates. */
export function clientToNorm(
  localX: number,
  localY: number,
  rect: FittedImageRect
): [number, number] {
  return [
    clamp01((localX - rect.x) / Math.max(1, rect.w)),
    clamp01((localY - rect.y) / Math.max(1, rect.h)),
  ];
}

/** Draw all highlight shapes (plus optional in-progress draft shape) inside `rect`. */
export function drawHighlights(
  ctx: CanvasRenderingContext2D,
  rect: FittedImageRect,
  shapes: readonly HighlightShape[],
  draft: HighlightShape | null = null
): void {
  const all = draft ? [...shapes, draft] : [...shapes];
  if (!all.length) return;

  const scale = Math.max(1, Math.min(rect.w, rect.h) / 540);
  const outerW = 6 * scale;
  const innerW = 3.2 * scale;
  const cornerLen = Math.min(18 * scale, Math.min(rect.w, rect.h) * 0.08);

  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  for (const shape of all) {
    if (shape.kind === "box") {
      const x = rect.x + shape.x * rect.w;
      const y = rect.y + shape.y * rect.h;
      const w = shape.w * rect.w;
      const h = shape.h * rect.h;
      if (w < 2 && h < 2) continue;

      ctx.fillStyle = "rgba(255, 96, 54, 0.16)";
      ctx.fillRect(x, y, w, h);

      ctx.strokeStyle = "rgba(18, 22, 22, 0.85)";
      ctx.lineWidth = outerW;
      ctx.strokeRect(x, y, w, h);

      ctx.strokeStyle = "#ffcf56";
      ctx.lineWidth = innerW;
      ctx.strokeRect(x, y, w, h);

      // High-contrast corner brackets so the box reads clearly against bright stucco and shade.
      const cl = Math.min(cornerLen, Math.abs(w) / 3, Math.abs(h) / 3);
      if (cl > 3) {
        ctx.strokeStyle = "#ff5a36";
        ctx.lineWidth = innerW * 1.35;
        ctx.beginPath();
        // Top-left
        ctx.moveTo(x, y + cl); ctx.lineTo(x, y); ctx.lineTo(x + cl, y);
        // Top-right
        ctx.moveTo(x + w - cl, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w, y + cl);
        // Bottom-right
        ctx.moveTo(x + w, y + h - cl); ctx.lineTo(x + w, y + h); ctx.lineTo(x + w - cl, y + h);
        // Bottom-left
        ctx.moveTo(x + cl, y + h); ctx.lineTo(x, y + h); ctx.lineTo(x, y + h - cl);
        ctx.stroke();
      }
    } else if (shape.kind === "freehand" && shape.points.length >= 2) {
      const pts = shape.points.map(([u, v]) => [rect.x + u * rect.w, rect.y + v * rect.h] as const);
      const trace = () => {
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]);
        for (let i = 1; i < pts.length - 1; i++) {
          const mx = (pts[i][0] + pts[i + 1][0]) / 2;
          const my = (pts[i][1] + pts[i + 1][1]) / 2;
          ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
        }
        const last = pts[pts.length - 1];
        ctx.lineTo(last[0], last[1]);
      };

      // Soft translucent fill if stroke roughly closes a loop.
      const first = pts[0], last = pts[pts.length - 1];
      if (pts.length > 5 && Math.hypot(last[0] - first[0], last[1] - first[1]) < 48 * scale) {
        trace();
        ctx.closePath();
        ctx.fillStyle = "rgba(255, 96, 54, 0.14)";
        ctx.fill();
      }

      trace();
      ctx.strokeStyle = "rgba(18, 22, 22, 0.85)";
      ctx.lineWidth = outerW * 1.15;
      ctx.stroke();

      trace();
      ctx.strokeStyle = "#ff5a36";
      ctx.lineWidth = innerW * 1.25;
      ctx.stroke();

      trace();
      ctx.strokeStyle = "#ffcf56";
      ctx.lineWidth = innerW * 0.45;
      ctx.stroke();
    }
  }
  ctx.restore();
}

/**
 * Sample normalized (u, v) image coordinates inside the user's highlight(s)
 * so the caller can raycast into the 3D scene to identify hit coordinates & meshes.
 */
export function sampleHighlightPoints(shapes: readonly HighlightShape[]): [number, number][] {
  if (!shapes.length) return [[0.5, 0.5]];
  const out: [number, number][] = [];
  for (const shape of shapes) {
    if (shape.kind === "box") {
      const cx = shape.x + shape.w / 2;
      const cy = shape.y + shape.h / 2;
      out.push([cx, cy]);
      for (const fx of [0.25, 0.75]) {
        for (const fy of [0.25, 0.75]) {
          out.push([shape.x + shape.w * fx, shape.y + shape.h * fy]);
        }
      }
    } else if (shape.kind === "freehand" && shape.points.length) {
      let minX = 1, minY = 1, maxX = 0, maxY = 0;
      let sumX = 0, sumY = 0;
      for (const [u, v] of shape.points) {
        if (u < minX) minX = u;
        if (v < minY) minY = v;
        if (u > maxX) maxX = u;
        if (v > maxY) maxY = v;
        sumX += u;
        sumY += v;
      }
      // Centroid + bounding center + evenly spaced points along the stroke.
      out.push([sumX / shape.points.length, sumY / shape.points.length]);
      out.push([(minX + maxX) / 2, (minY + maxY) / 2]);
      const step = Math.max(1, Math.floor(shape.points.length / 6));
      for (let i = 0; i < shape.points.length; i += step) {
        out.push(shape.points[i]);
      }
    }
  }
  return out.slice(0, 18);
}

/**
 * Composite the clean screenshot with drawn highlights and a subtle corner
 * reference stamp into a full-resolution PNG data URL.
 */
export async function renderAnnotatedPng(
  cleanDataUrl: string,
  shapes: readonly HighlightShape[],
  stampText?: string
): Promise<string> {
  const img = await loadImage(cleanDataUrl);
  const w = img.naturalWidth || img.width || 1280;
  const h = img.naturalHeight || img.height || 720;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return cleanDataUrl;

  ctx.drawImage(img, 0, 0, w, h);
  drawHighlights(ctx, { x: 0, y: 0, w, h }, shapes);

  if (stampText) {
    const padX = Math.round(Math.max(10, w * 0.012));
    const padY = Math.round(Math.max(6, h * 0.008));
    const fontSize = Math.round(Math.max(12, Math.min(20, w * 0.014)));
    ctx.font = `700 ${fontSize}px ui-monospace, monospace`;
    const textW = ctx.measureText(stampText).width;
    const bx = padX;
    const by = h - padY * 2 - fontSize - padY;
    ctx.fillStyle = "rgba(20, 27, 26, 0.78)";
    ctx.fillRect(bx, by, textW + padX * 2, fontSize + padY * 2);
    ctx.strokeStyle = "rgba(240, 181, 112, 0.85)";
    ctx.lineWidth = Math.max(1, Math.round(fontSize / 12));
    ctx.strokeRect(bx, by, textW + padX * 2, fontSize + padY * 2);
    ctx.fillStyle = "#fff0ce";
    ctx.textBaseline = "middle";
    ctx.fillText(stampText, bx + padX, by + (fontSize + padY * 2) / 2 + 1);
  }
  return canvas.toDataURL("image/png");
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

export type HighlightCanvasController = {
  setImage: (dataUrl: string, naturalW: number, naturalH: number) => void;
  setTool: (tool: HighlightTool) => void;
  getTool: () => HighlightTool;
  getShapes: () => HighlightShape[];
  undo: () => boolean;
  clear: () => void;
  redraw: () => void;
  dispose: () => void;
};

type CanvasCallbacks = {
  onChange?: (shapes: HighlightShape[]) => void;
  onStrokeComplete?: (shape: HighlightShape, shapes: HighlightShape[]) => void;
};

/**
 * Interactive pointer-driven highlight canvas supporting both Box (drag rect)
 * and Freehand (draw/lasso) modes on desktop mouse and mobile touch.
 */
export function createHighlightCanvas(
  canvas: HTMLCanvasElement,
  callbacks: CanvasCallbacks = {}
): HighlightCanvasController {
  const abort = new AbortController();
  const signal = abort.signal;
  const ctx = canvas.getContext("2d")!;

  let tool: HighlightTool = "box";
  let image: HTMLImageElement | null = null;
  let imageW = 1280;
  let imageH = 720;
  let fitted: FittedImageRect = { x: 0, y: 0, w: 1, h: 1 };
  let shapes: HighlightShape[] = [];
  let draft: HighlightShape | null = null;
  let activePointerId: number | null = null;
  const ignoredPointers = new Set<number>();
  let boxStart: [number, number] | null = null;
  let lastFreehandPx: [number, number] | null = null;

  const resize = () => {
    const bounds = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cssW = Math.max(1, bounds.width);
    const cssH = Math.max(1, bounds.height);
    const pxW = Math.max(1, Math.round(cssW * dpr));
    const pxH = Math.max(1, Math.round(cssH * dpr));
    if (canvas.width !== pxW || canvas.height !== pxH) {
      canvas.width = pxW;
      canvas.height = pxH;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    fitted = fitImageRect(cssW, cssH, imageW, imageH);
    redraw();
  };

  const redraw = () => {
    const bounds = canvas.getBoundingClientRect();
    const cssW = Math.max(1, bounds.width);
    const cssH = Math.max(1, bounds.height);
    ctx.clearRect(0, 0, cssW, cssH);
    if (image && image.complete && image.naturalWidth > 0) {
      ctx.drawImage(image, fitted.x, fitted.y, fitted.w, fitted.h);
    }
    drawHighlights(ctx, fitted, shapes, draft);
  };

  const localPoint = (e: PointerEvent): [number, number] => {
    const r = canvas.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };

  // Prevent browser pinch-zoom and pull-to-refresh gestures while drawing on mobile Safari/Chrome.
  canvas.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length > 1) e.preventDefault();
    },
    { passive: false, signal }
  );
  canvas.addEventListener(
    "touchmove",
    (e) => {
      if (activePointerId !== null || e.touches.length > 1) e.preventDefault();
    },
    { passive: false, signal }
  );

  canvas.addEventListener(
    "pointerdown",
    (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      e.preventDefault();
      // Multi-touch / palm guard: ignore secondary touch pointers while a stroke is active.
      if (activePointerId !== null || (e.pointerType === "touch" && !e.isPrimary)) {
        ignoredPointers.add(e.pointerId);
        return;
      }
      activePointerId = e.pointerId;
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {
        // Synthetic test PointerEvents may not register an active pointerId.
      }
      const [lx, ly] = localPoint(e);
      const norm = clientToNorm(lx, ly, fitted);
      if (tool === "box") {
        boxStart = norm;
        draft = { kind: "box", x: norm[0], y: norm[1], w: 0, h: 0 };
      } else {
        lastFreehandPx = [lx, ly];
        draft = { kind: "freehand", points: [norm] };
      }
      redraw();
    },
    { signal }
  );

  canvas.addEventListener(
    "pointermove",
    (e) => {
      if (ignoredPointers.has(e.pointerId)) {
        e.preventDefault();
        return;
      }
      if (e.pointerId !== activePointerId || !draft) return;
      e.preventDefault();
      const [lx, ly] = localPoint(e);
      const norm = clientToNorm(lx, ly, fitted);
      if (draft.kind === "box" && boxStart) {
        const x = Math.min(boxStart[0], norm[0]);
        const y = Math.min(boxStart[1], norm[1]);
        const w = Math.abs(norm[0] - boxStart[0]);
        const h = Math.abs(norm[1] - boxStart[1]);
        draft = { kind: "box", x, y, w, h };
      } else if (draft.kind === "freehand") {
        if (!lastFreehandPx || Math.hypot(lx - lastFreehandPx[0], ly - lastFreehandPx[1]) >= 4) {
          draft.points.push(norm);
          lastFreehandPx = [lx, ly];
        }
      }
      redraw();
    },
    { signal }
  );

  const finishStroke = (e: PointerEvent, commit: boolean) => {
    if (ignoredPointers.delete(e.pointerId)) return;
    if (e.pointerId !== activePointerId) return;
    activePointerId = null;
    try {
      if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic events.
    }
    const finished = draft;
    draft = null;
    boxStart = null;
    lastFreehandPx = null;

    if (commit && finished) {
      let valid = false;
      if (finished.kind === "box") {
        valid = finished.w >= 0.012 && finished.h >= 0.012;
      } else if (finished.kind === "freehand") {
        // Also capture the release point so quick short flicks have >= 2 points.
        const [lx, ly] = localPoint(e);
        const endNorm = clientToNorm(lx, ly, fitted);
        const prev = finished.points[finished.points.length - 1];
        if (!prev || Math.hypot(endNorm[0] - prev[0], endNorm[1] - prev[1]) > 0.002) {
          finished.points.push(endNorm);
        }
        valid = finished.points.length >= 2;
      }
      if (valid) {
        shapes = [...shapes, finished];
        callbacks.onChange?.(shapes);
        callbacks.onStrokeComplete?.(finished, shapes);
      }
    }
    redraw();
  };

  canvas.addEventListener("pointerup", (e) => finishStroke(e, true), { signal });
  canvas.addEventListener("pointercancel", (e) => finishStroke(e, false), { signal });

  const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => resize()) : null;
  ro?.observe(canvas);
  window.addEventListener("resize", resize, { signal });

  return {
    setImage(dataUrl, naturalW, naturalH) {
      imageW = Math.max(1, naturalW);
      imageH = Math.max(1, naturalH);
      shapes = [];
      draft = null;
      activePointerId = null;
      ignoredPointers.clear();
      const img = new Image();
      img.onload = () => {
        imageW = img.naturalWidth || imageW;
        imageH = img.naturalHeight || imageH;
        resize();
      };
      img.src = dataUrl;
      image = img;
      resize();
    },
    setTool(next) {
      tool = next;
    },
    getTool() {
      return tool;
    },
    getShapes() {
      return [...shapes];
    },
    undo() {
      if (!shapes.length) return false;
      shapes = shapes.slice(0, -1);
      callbacks.onChange?.(shapes);
      redraw();
      return true;
    },
    clear() {
      ignoredPointers.clear();
      if (!shapes.length && !draft) return;
      shapes = [];
      draft = null;
      callbacks.onChange?.(shapes);
      redraw();
    },
    redraw: resize,
    dispose() {
      abort.abort();
      ro?.disconnect();
    },
  };
}
