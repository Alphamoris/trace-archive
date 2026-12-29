"use client";

import { useEffect, useRef } from "react";
import { skyline } from "./skyline";

const zoom = 1.92;
const lensSize = 136;
// Cache a border around the visible lens. Small pointer moves only translate
// the two aligned prints, including during the transition.
const overscan = 104;
const tileSize = lensSize + 2 * overscan;
const lean = Math.tan((26 * Math.PI) / 180);

// The small tip always marks the actual click. The companion mark sits clear of the target.
const symbols = {
  jump: "M5 5L17 17M6 17H17V6",
  return: "M11 19V3M4 10L11 3L18 10",
  external: "M5 17L17 5M6 5H17V16",
  download: "M11 2V14M6 9L11 14L16 9M3 14V19H19V14",
  open: "M3 11H19M11 3V19",
  close: "M3 11H19",
  press: "M4 11L9 16L18 6",
  menu: "M3 6H19M3 11H15M3 16H19",
  email: "M2 5H20V17H2ZM2 5L11 12L20 5",
  write: "M3 19L4 14L16 2L20 6L8 18ZM13 5L17 9",
  photo: "M2 5H20V18H2ZM3 16L8 11L12 15L15 12L20 17M15 9h.5",
  deal: "M2 15L6 3L10 4M9 17L12 4L20 6L17 19Z",
  shuffle:
    "M2 5H5C10 5 12 17 16 17H20M17 14L20 17L17 20M2 17H5Q7 17 9 14M13 8Q15 5 17 5H20M17 2L20 5L17 8",
  next: "M3 11H19M12 4L19 11L12 18",
  previous: "M19 11H3M10 4L3 11L10 18",
  swipe: "M1 11H21M6 6L1 11L6 16M16 6L21 11L16 16",
};

function action(target: Element) {
  if (
    target.closest(
      "dialog, input, textarea, select, [contenteditable], iframe, :disabled",
    )
  )
    return;
  const el = target.closest("summary, a[href], button");
  if (el instanceof HTMLElement) {
    if (el.getAttribute("aria-disabled") === "true") return "point";
    if (el.dataset.cue) return el.dataset.cue;
    if (el.matches(".solar-disc")) return "light";
    if (el.matches("summary")) return el.parentElement?.hasAttribute("open") ? "close" : "open";
    if (el.matches(".menu-button")) return "menu";
    if (el.matches(".signature .action")) return "write";
    if (el.matches(".album button")) return "photo";
    if (el.matches("a[download]")) return "download";
    if (el.matches('a[href^="mailto:"]')) return "email";
    if (el.matches('a[href="#origin"]')) return "return";
    if (el.matches('a[href^="#"]')) return "jump";
    return el.matches("a") ? "external" : "press";
  }
  return "point";
}

export function Cursor() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const media = matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)",
    );
    const root = document.documentElement;
    const node = host.current!;
    const glyph = node.querySelector("path[data-symbol]")!;
    const label = node.querySelector("span")!;
    const tray = node.querySelector<HTMLElement>(".lens-tray")!;
    const lens = node.querySelector<HTMLCanvasElement>(".lens-image")!;
    const fadingLens = node.querySelector<HTMLCanvasElement>(".lens-previous")!;
    const ctx = lens.getContext("2d");
    const old = fadingLens.getContext("2d");
    const title = document.querySelector<HTMLElement>(".identity h1")!;
    const scene = document.querySelector<HTMLElement>(".scene")!;
    const landscape = scene.querySelector<HTMLElement>(".landscape")!;
    let x = 0,
      y = 0,
      frame = 0,
      tracking = false,
      down = false;
    let hit: Element | null = null;
    let headerChapter: string | undefined;
    let bounds: DOMRect | undefined;
    let measured: Element | undefined;
    let beam = NaN;
    let ridge: Path2D | undefined;
    let current: HTMLCanvasElement | null = null;
    let outgoing: HTMLCanvasElement | null = null;
    let fade: Animation | undefined;
    let tile: { left: number; top: number; bounds: DOMRect } | undefined;

    function syncPrints() {
      fade?.cancel();
      fade = undefined;
      const before = current;
      current = landscape.hasAttribute("data-printed")
        ? landscape.querySelector<HTMLCanvasElement>(".range-current")
        : null;
      outgoing =
        current && landscape.querySelector<HTMLCanvasElement>(".mountain-print.range-previous");
      // Finishing a dissolve only hides the old layer. Keep the incoming tile.
      if (before === current && current && !outgoing) return;
      tile = undefined;
      if (!current) {
        tray.style.width = tray.style.height = tray.style.transform = "";
      }
      lens.toggleAttribute("data-printed", !!current);
      if (tracking && node.dataset.mode === "lens") queue();
    }

    function measure(element: Element) {
      if (element !== measured || !bounds) {
        bounds = element.getBoundingClientRect();
        measured = element;
      }
      return bounds;
    }

    function magnify(mountain: HTMLImageElement) {
      if (!current && (!mountain.complete || !mountain.naturalWidth)) return false;
      if (!ctx) return false;
      const box = measure(mountain);
      if (!box.width || !box.height) return false;
      if (current) {
        // Work in magnified CSS coordinates. Copy whole source pixels 1:1
        // and let the compositor scale them once, at display resolution.
        const px = (x - box.left) * zoom;
        const py = (y - box.top) * zoom;
        if (tile && tile.bounds === box) {
          const dx = tile.left - px + lensSize / 2;
          const dy = tile.top - py + lensSize / 2;
          if (dx <= -1 && dy <= -1 && dx >= 1 - overscan * 2 && dy >= 1 - overscan * 2) {
            tray.style.transform = `translate3d(${dx}px,${dy}px,0)`;
            return true;
          }
        }
        const sx = (box.width * zoom) / current.width;
        const sy = (box.height * zoom) / current.height;
        const width = Math.ceil(tileSize / sx) + 1;
        const height = Math.ceil(tileSize / sy) + 1;
        const left = Math.floor((px - tileSize / 2) / sx);
        const top = Math.floor((py - tileSize / 2) / sy);
        tile = { left: left * sx, top: top * sy, bounds: box };
        tray.style.width = width * sx + "px";
        tray.style.height = height * sy + "px";
        const dx = tile.left - px + lensSize / 2;
        const dy = tile.top - py + lensSize / 2;
        tray.style.transform = `translate3d(${dx}px,${dy}px,0)`;

        function copyTile(context: CanvasRenderingContext2D, layer: HTMLCanvasElement) {
          const canvas = context.canvas;
          if (canvas.width !== width) canvas.width = width;
          if (canvas.height !== height) canvas.height = height;
          context.clearRect(0, 0, width, height);
          context.drawImage(layer, left, top, width, height, 0, 0, width, height);
        }
        copyTile(ctx, current);
        if (outgoing && old) {
          copyTile(old, outgoing);
          // Join an in-flight fade at the same time, even on entry halfway through.
          // The compositor can finish the fade while the mouse is stationary.
          if (!fade) {
            const transition = outgoing.getAnimations()[0];
            if (transition?.effect) {
              fade = fadingLens.animate([{ opacity: 1 }, { opacity: 0 }], {
                duration: Number(transition.effect.getComputedTiming().duration),
                easing: "ease-in-out",
              });
              if (transition.startTime !== null) fade.startTime = transition.startTime;
            }
          }
        }
        return true;
      }
      // Use the live SVG palette while prints are being prepared or unavailable.
      const size = Math.round(lensSize * Math.min(window.devicePixelRatio, 2));
      if (lens.width !== size) lens.width = lens.height = size;
      ctx.clearRect(0, 0, size, size);
      const scale = (size / lensSize) * zoom;
      ridge ??= new Path2D(skyline);
      ctx.save();
      ctx.translate(size / 2 - (x - box.left) * scale, size / 2 - (y - box.top) * scale);
      ctx.scale((box.width * scale) / 1840, (box.height * scale) / 855);
      ctx.clip(ridge);
      ctx.drawImage(mountain, 0, 0, 1840, 855);
      ctx.restore();
      return true;
    }

    function clear() {
      tracking = false;
      hit = null;
      headerChapter = undefined;
      measured = undefined;
      down = false;
      cancelAnimationFrame(frame);
      frame = 0;
      delete root.dataset.precision;
    }
    function paint() {
      frame = 0;
      const target = hit?.isConnected ? hit : document.elementFromPoint(x, y);
      if (!target) return clear();
      // The browser already hit-tests the SVG clip path on the front mountain.
      const zooming =
        target instanceof HTMLImageElement && target.classList.contains("range") && magnify(target);
      let mode = zooming ? "lens" : action(target);
      if (!mode) {
        delete root.dataset.precision;
        return;
      }
      if (mode === "point" && target.closest("[data-cue=swipe]")) mode = "swipe";
      const area = target.closest(".plate, .masthead");
      let section = area?.id;
      if (area?.classList.contains("masthead")) {
        // Use the menu's reading line while the fixed header covers the page.
        // Reuse the result until scroll or layout changes invalidate it.
        headerChapter ??= document
          .elementFromPoint(innerWidth / 2, innerHeight * 0.4)
          ?.closest(".plate")?.id ?? "";
        section = headerChapter || undefined;
      }
      const left = x > innerWidth - 164;
      const above = y > innerHeight - 55;
      if (title.contains(target)) {
        const box = measure(title);
        // Project the pointer onto the midline along the same lean as the brand slashes.
        const next = Math.round(x - box.left + (y - box.top - box.height / 2) * lean);
        if (next !== beam) {
          beam = next;
          title.style.setProperty("--beam", beam + "px");
        }
      }
      if (!root.hasAttribute("data-precision")) root.dataset.precision = "";
      node.style.transform = "translate3d(" + x + "px," + y + "px,0)";
      node.toggleAttribute("data-down", down);
      if (node.dataset.section !== section) {
        if (section) node.dataset.section = section;
        else delete node.dataset.section;
        node.toggleAttribute("data-river", section === "experience");
      }
      node.toggleAttribute("data-left", left);
      node.toggleAttribute("data-above", above);
      if (node.dataset.mode !== mode) {
        node.dataset.mode = mode;
        glyph.setAttribute("d", symbols[mode as keyof typeof symbols] ?? "");
      }
      const text = mode === "light" ? (down ? scene.dataset.light : "Click me") : "";
      if (label.textContent !== text) label.textContent = text ?? "";
    }
    function queue() {
      // A stationary pointer can end up over a different element after scrolling or expanding.
      hit = null;
      headerChapter = undefined;
      measured = undefined;
      if (tracking && !frame) frame = requestAnimationFrame(paint);
    }
    function track(e: PointerEvent) {
      if (e.pointerType !== "mouse") return clear();
      if (e.type === "pointerover" && !tracking) return;
      tracking = true;
      x = e.clientX;
      y = e.clientY;
      down = !!(e.buttons & 1);
      hit = e.target instanceof Element && e.type !== "pointerup" ? e.target : null;
      if (!frame) frame = requestAnimationFrame(paint);
    }
    function out(e: PointerEvent) {
      if (!e.relatedTarget && !down) clear();
    }
    let listeners: AbortController | undefined;
    function sync() {
      listeners?.abort();
      clear();
      if (!media.matches) return;
      listeners = new AbortController();
      const { signal } = listeners;
      const prints = new MutationObserver(syncPrints);
      prints.observe(scene, { attributeFilter: ["data-light", "data-from"] });
      prints.observe(landscape, { attributeFilter: ["data-printed"] });
      syncPrints();
      signal.addEventListener("abort", () => {
        prints.disconnect();
        fade?.cancel();
      });
      const resize = new ResizeObserver(queue);
      resize.observe(title);
      resize.observe(scene);
      signal.addEventListener("abort", () => resize.disconnect());
      for (const event of ["pointermove", "pointerdown", "pointerup", "pointerover"] as const) {
        window.addEventListener(event, track, { passive: true, signal });
      }
      window.addEventListener("pointerout", out, { signal });
      window.addEventListener("pointercancel", clear, { signal });
      window.addEventListener("blur", clear, { signal });
      window.addEventListener("keydown", clear, { signal });
      window.addEventListener("resize", queue, { signal });
      scene.addEventListener("load", queue, { capture: true, signal });
      document.addEventListener("scroll", queue, { capture: true, passive: true, signal });
      document.addEventListener("toggle", queue, { capture: true, signal });
      document.addEventListener("visibilitychange", clear, { signal });
    }
    sync();
    media.addEventListener("change", sync);
    return () => {
      listeners?.abort();
      clear();
      media.removeEventListener("change", sync);
    };
  }, []);

  return (
    <div className="precision" ref={host} aria-hidden="true">
      <svg
        className="nib"
        viewBox="0 0 23 26"
        strokeWidth="1.25"
        strokeLinejoin="round"
      >
        <path d="M1 1L21 14L11 15L6 24Z" />
        <path d="M1 1L11 15L6 24Z" fill="white" stroke="none" />
      </svg>
      <div className="cue">
        <svg
          viewBox="0 0 22 22"
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path data-symbol="" />
        </svg>
        <span className="meta" />
      </div>
      <div className="lens">
        <div className="lens-tray">
          <canvas className="lens-image" width={lensSize} height={lensSize} />
          <canvas className="lens-previous" width={lensSize} height={lensSize} />
        </div>
      </div>
    </div>
  );
}
