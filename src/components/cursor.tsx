"use client";

import { useEffect, useRef } from "react";

// The small tip always marks the actual click. The companion mark sits clear of the target.
const symbols = {
  jump: "M5 5L17 17M6 17H17V6",
  return: "M11 19V3M4 10L11 3L18 10",
  external: "M5 17L17 5M6 5H17V16",
  open: "M3 11H19M11 3V19",
  close: "M3 11H19",
  press: "M4 11L9 16L18 6",
  menu: "M3 6H19M3 11H15M3 16H19",
  email: "M2 5H20V17H2ZM2 5L11 12L20 5",
  copy: "M8 8H19V19H8ZM4 14H3V3H14V4",
  write: "M3 19L4 14L16 2L20 6L8 18ZM13 5L17 9",
  photo: "M2 5H20V18H2ZM3 16L8 11L12 15L15 12L20 17M15 9h.5",
  deal: "M2 15L6 3L10 4M9 17L12 4L20 6L17 19Z",
  shuffle:
    "M2 5H5C10 5 12 17 16 17H20M17 14L20 17L17 20M2 17H5Q7 17 9 14M13 8Q15 5 17 5H20M17 2L20 5L17 8",
  next: "M3 11H19M12 4L19 11L12 18",
  previous: "M19 11H3M10 4L3 11L10 18",
  swipe: "M1 11H21M6 6L1 11L6 16M16 6L21 11L16 16",
  light: "M1 11H21M6 6L1 11L6 16M16 6L21 11L16 16",
};

function action(target: Element) {
  if (
    target.closest(
      "dialog, input, textarea, select, [contenteditable], iframe, [aria-disabled=true], :disabled",
    )
  )
    return;
  const el = target.closest("summary, a[href], button");
  if (el instanceof HTMLElement) {
    if (el.dataset.cue) return el.dataset.cue;
    if (el.matches(".solar-disc")) return target.closest(".solar-note") ? "next" : "light";
    if (el.matches("summary")) return el.parentElement?.hasAttribute("open") ? "close" : "open";
    if (el.matches(".menu-button")) return "menu";
    if (el.matches(".signature .action")) return "write";
    if (el.matches(".copy-email")) return "copy";
    if (el.matches(".album button")) return "photo";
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
    const lens = node.querySelector<HTMLElement>(".lens-image")!;
    const mountain = document.querySelector<HTMLImageElement>(".landscape img")!;
    const title = document.querySelector<HTMLElement>(".identity h1")!;
    const scene = document.querySelector<HTMLElement>(".scene")!;
    let x = 0,
      y = 0,
      frame = 0,
      tracking = false,
      down = false;
    let capture: Element | null = null;
    let image = "";

    function clear() {
      tracking = false;
      capture = null;
      down = false;
      cancelAnimationFrame(frame);
      frame = 0;
      delete root.dataset.precision;
    }
    function paint() {
      frame = 0;
      const target = capture ?? document.elementFromPoint(x, y);
      if (!target) return clear();
      let mode = action(target);
      if (!mode) {
        delete root.dataset.precision;
        return;
      }
      if (mode === "point" && target.closest("[data-cue=swipe]")) mode = "swipe";
      if (title.contains(target)) {
        const box = title.getBoundingClientRect();
        title.style.setProperty("--ink-x", x - box.x + "px");
        title.style.setProperty("--ink-y", y - box.y + "px");
        mode = "ink";
      } else if (mode === "point" && target.closest(".landscape")) {
        const box = mountain.getBoundingClientRect();
        const u = (x - box.x) / box.width;
        const v = (y - box.y) / box.height;
        // Keep the glass on rock and snow. Open sky retains the regular pointer.
        if (v > Math.min(0.72, 0.27 + Math.abs(0.77 - u) * 1.15) && mountain.currentSrc) {
          mode = "lens";
          node.toggleAttribute("data-jacket", v > 0.65);
          if (image !== mountain.currentSrc) {
            image = mountain.currentSrc;
            lens.style.backgroundImage = 'url("' + image + '")';
          }
          const zoom = 1.92;
          lens.style.backgroundSize = box.width * zoom + "px " + box.height * zoom + "px";
          lens.style.backgroundPosition =
            68 - u * box.width * zoom + "px " + (68 - v * box.height * zoom) + "px";
        }
      }
      if (!root.hasAttribute("data-precision")) root.dataset.precision = "";
      node.style.transform = "translate3d(" + x + "px," + y + "px,0)";
      node.toggleAttribute("data-down", down);
      node.toggleAttribute("data-left", x > innerWidth - 164);
      node.toggleAttribute("data-above", y > innerHeight - 55);
      if (node.dataset.mode !== mode) {
        node.dataset.mode = mode;
        glyph.setAttribute("d", symbols[mode as keyof typeof symbols] ?? "");
      }
      const text = mode === "light" ? (down ? scene.dataset.light : "Drag light") : "";
      if (label.textContent !== text) label.textContent = text ?? "";
    }
    function queue() {
      if (tracking && !frame) frame = requestAnimationFrame(paint);
    }
    function track(e: PointerEvent) {
      if (!media.matches || e.pointerType !== "mouse") return clear();
      tracking = true;
      x = e.clientX;
      y = e.clientY;
      down = !!(e.buttons & 1);
      capture =
        down && e.target instanceof Element && e.target.hasPointerCapture(e.pointerId)
          ? e.target
          : null;
      queue();
    }
    function out(e: PointerEvent) {
      if (!e.relatedTarget && !capture) clear();
    }
    const events = ["pointermove", "pointerdown", "pointerup"] as const;
    for (const event of events) window.addEventListener(event, track);
    window.addEventListener("pointerout", out);
    window.addEventListener("pointercancel", clear);
    window.addEventListener("blur", clear);
    window.addEventListener("keydown", clear);
    window.addEventListener("resize", queue);
    document.addEventListener("scroll", queue, true);
    document.addEventListener("toggle", queue, true);
    document.addEventListener("visibilitychange", clear);
    media.addEventListener("change", clear);
    return () => {
      clear();
      for (const event of events) window.removeEventListener(event, track);
      window.removeEventListener("pointerout", out);
      window.removeEventListener("pointercancel", clear);
      window.removeEventListener("blur", clear);
      window.removeEventListener("keydown", clear);
      window.removeEventListener("resize", queue);
      document.removeEventListener("scroll", queue, true);
      document.removeEventListener("toggle", queue, true);
      document.removeEventListener("visibilitychange", clear);
      media.removeEventListener("change", clear);
    };
  }, []);

  return (
    <div className="precision" ref={host} aria-hidden="true">
      <svg
        className="nib"
        viewBox="0 0 23 26"
        fill="#ff602e"
        stroke="#13161b"
        strokeWidth="1.25"
        strokeLinejoin="round"
      >
        <path d="M1 1L21 14L11 15L6 24Z" />
        <path d="M1 1L11 15L6 24Z" fill="#fff9ed" stroke="none" />
      </svg>
      <svg className="pencil" viewBox="0 0 36 36" strokeLinejoin="round">
        <path
          d="M2 34L5 23L25 3Q27 1 29 3L33 7Q35 9 33 11L13 31Z"
          stroke="#fff7dc"
          strokeWidth="3"
        />
        <g stroke="#161820" strokeWidth="1.5">
          <path d="M2 34L5 23L25 3Q27 1 29 3L33 7Q35 9 33 11L13 31Z" fill="#ff642c" />
          <path d="M5 23L2 34L13 31L12 27L9 27L9 24Z" fill="#fff2c8" />
          <path d="M4 30L6 32L2 34Z" />
          <path d="M22 6L30 14L27 17L19 9Z" fill="#fff4da" />
          <path d="M10 26L23 13" />
        </g>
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
        <div className="lens-image" />
      </div>
    </div>
  );
}
