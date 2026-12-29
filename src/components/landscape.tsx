"use client";

import Image from "next/image";
import { memo, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Lightning } from "./lightning";
import type { MountainJob } from "./mountain.worker";
import { Moon, Sky } from "./sky";
import { skyline } from "./skyline";

// Five inks from the darkest rock to the brightest snow, plus the sun and jacket.
const lights = [
  {
    name: "Dawn",
    ink: ["#0c1323", "#34384c", "#886e79", "#dca794", "#fff1dc"],
    sky: "#f1d0c8",
    sun: "#ff6436",
  },
  {
    name: "Daylight",
    ink: ["#090e15", "#34373c", "#868483", "#cec5b6", "#fffaef"],
    sky: "#fbf1df",
    sun: "#fb430d",
  },
  {
    name: "Golden hour",
    ink: ["#130f17", "#493439", "#ab6949", "#f3b666", "#fff2ce"],
    sky: "#ffe0a2",
    sun: "#ff5409",
  },
  {
    name: "Sunset",
    ink: ["#0a0e21", "#292742", "#994759", "#f3835c", "#ffe2ac"],
    sky: "#ffac89",
    sun: "#fff5be",
  },
  {
    name: "Moonlight",
    ink: ["#030810", "#0e1b31", "#294662", "#53759a", "#aecadd"],
    sky: "#0c172a",
    sun: "#fff5d9",
  },
] as const;

const phaseInterval = 5_000;
// Match the painted landscape width, including its overhang beyond the phone screen.
const landscapeSizes = [
  "(max-height: 660px) and (min-aspect-ratio: 1/1) 105vw",
  "(max-width: 610px) and (max-height: 745px) 104svh",
  "(max-aspect-ratio: 1/1) clamp(138vw, 114svh, 226vw)",
  "(max-width: 740px) and (min-height: 530px) clamp(138vw, 114svh, 226vw)",
  "clamp(100vw, 188svh, 124vw)",
].join(", ");

const channel = (color: string, index: number) =>
  parseInt(color.slice(1 + 2 * index, 3 + 2 * index), 16) / 255;

function InkFilter({ light, id }: { light: (typeof lights)[number]; id: string }) {
  const lens = id === "alpine-loupe" || id === "alpine-ink";
  const spot = id === "alpine-ink" ? light.sun : "#ff4f12";
  const table = (index: number) => light.ink.map((hex) => channel(hex, index)).join(" ");
  return (
    <svg width="0" height="0" aria-hidden="true" className="ink-filter">
      <defs>
        <filter
          id={id}
          x="0"
          y={lens ? "0" : "26%"}
          width="100%"
          height={lens ? "100%" : "74%"}
          primitiveUnits="objectBoundingBox"
          colorInterpolationFilters="sRGB"
        >
          <feColorMatrix
            type="matrix"
            values=".24 .72 .1 0 -.012  .24 .72 .1 0 -.012  .24 .72 .1 0 -.012  0 0 0 1 0"
          />
          <feComponentTransfer result="mountains">
            <feFuncR type="table" tableValues={table(0)} />
            <feFuncG type="table" tableValues={table(1)} />
            <feFuncB type="table" tableValues={table(2)} />
          </feComponentTransfer>
          {/* The original sun is clipped out. Only the jacket needs spot ink on the cover. */}
          <feColorMatrix
            in="SourceGraphic"
            type="matrix"
            x={lens ? "0%" : "65%"}
            y={lens ? "0%" : "71%"}
            width={lens ? "100%" : "6%"}
            height={lens ? "100%" : "14%"}
            values={`0 0 0 0 ${channel(spot, 0)}  0 0 0 0 ${channel(spot, 1)}  0 0 0 0 ${channel(spot, 2)}  2 -2 0 0 -.21`}
            result="spot"
          />
          <feComposite
            in="spot"
            in2="mountains"
            operator="over"
            x="0"
            y="0"
            width="100%"
            height="100%"
          />
        </filter>
      </defs>
    </svg>
  );
}

// Keep each palette immutable so the outgoing mountain can fade without being recoloured.
const TerrainFilters = memo(function TerrainFilters() {
  return lights.map((light, i) => <InkFilter key={i} light={light} id={`range-${i}`} />);
});

// Start with the normal server-rendered image. Once the browser has decoded it,
// prepare all five inks off the main thread without fetching another image.
function useMountainPrints() {
  const source = useRef<HTMLImageElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (
      typeof Worker === "undefined" ||
      typeof OffscreenCanvas === "undefined" ||
      typeof createImageBitmap === "undefined"
    ) return;
    const image = source.current!;
    const layers = image.closest(".landscape")!.querySelectorAll<HTMLCanvasElement>(".mountain-print");
    let worker: Worker | undefined;
    let url = "";
    let version = 0;
    function cancel() {
      version++;
      worker?.terminate();
      worker = undefined;
    }
    async function prepare() {
      if (!image.naturalWidth || image.currentSrc === url) return;
      cancel();
      url = image.currentSrc;
      const request = version;
      let bitmap: ImageBitmap | undefined;
      try {
        bitmap = await createImageBitmap(image);
        if (request !== version) {
          bitmap.close();
          return;
        }
        setReady(false);
        worker = new Worker(new URL("./mountain.worker.ts", import.meta.url), { type: "module" });
        let next = 0;
        worker.onerror = () => {
          if (request === version) cancel();
        };
        worker.onmessage = ({ data }: MessageEvent<ImageBitmap>) => {
          if (request !== version) return data.close();
          try {
            const canvas = layers[next++];
            canvas.width = data.width;
            canvas.height = data.height;
            const renderer = canvas.getContext("bitmaprenderer");
            if (renderer) {
              renderer.transferFromImageBitmap(data);
            } else {
              const ctx = canvas.getContext("2d");
              if (!ctx) return cancel();
              ctx.drawImage(data, 0, 0);
            }
          } catch {
            return cancel();
          } finally {
            data.close();
          }
          if (next === layers.length) {
            cancel();
            setReady(true);
          }
        };
        const job: MountainJob = { image: bitmap, palettes: lights };
        worker.postMessage(job, [bitmap]);
      } catch {
        // The SVG path remains fully interactive if a worker or bitmap is unavailable.
        bitmap?.close();
        if (request === version) cancel();
      }
    }
    image.addEventListener("load", prepare);
    if (image.complete) void prepare();
    return () => {
      cancel();
      image.removeEventListener("load", prepare);
    };
  }, []);
  return { source, ready };
}

export function Landscape({ children }: { children: ReactNode }) {
  const { source, ready } = useMountainPrints();
  const [{ index, previous, automatic }, setPhase] = useState({
    index: 1,
    previous: 1,
    automatic: false,
  });
  const stillMode = useRef(false);
  const setIndex = (target: number | ((current: number) => number)) => {
    const instant = stillMode.current;
    setPhase((state) => {
      const index = typeof target === "number" ? target : target(state.index);
      return state.index === index
        ? state
        : { index, previous: instant ? index : state.index, automatic: false };
    });
  };
  const light = lights[index];
  const disc = useRef<HTMLButtonElement>(null);
  const dragUnit = useRef(48);

  useEffect(() => {
    const button = disc.current!;
    const size = new ResizeObserver(([entry]) => {
      dragUnit.current = Math.min(65, entry.contentRect.width * 0.22) || 48;
    });
    size.observe(button);
    const still = matchMedia("(prefers-reduced-motion: reduce), (forced-colors: active)");
    let timer: number | undefined;
    let inView = false;
    let held = false;
    let lastInspection = -Infinity;

    // Each return or manual choice gets a full interval. Never catch up on missed phases.
    function canAdvance() {
      return (
        inView &&
        !held &&
        !document.hidden &&
        !still.matches &&
        !document.querySelector("dialog[open]")
      );
    }
    function schedule(delay = phaseInterval) {
      window.clearTimeout(timer);
      if (!canAdvance()) return;
      timer = window.setTimeout(() => {
        if (!canAdvance()) return;
        // Give an active sweep of the loupe priority. No timer churn on moves,
        // no pause for a stationary pointer and no delay on manual changes.
        const wait = lastInspection + 800 - performance.now();
        if (wait > 0) return schedule(wait);
        setPhase(({ index }) => ({
          index: (index + 1) % lights.length,
          previous: index,
          automatic: true,
        }));
        schedule();
      }, delay);
    }
    const restart = () => schedule();
    function hold(event: PointerEvent) {
      if (!event.isPrimary || event.button !== 0) return;
      held = true;
      window.clearTimeout(timer);
    }
    function release() {
      if (!held) return;
      held = false;
      schedule();
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.intersectionRatio >= 0.55;
        schedule();
      },
      { threshold: 0.55 },
    );
    observer.observe(button);
    const listeners = new AbortController();
    const { signal } = listeners;
    button.addEventListener("pointerdown", hold, { signal });
    button.addEventListener("lostpointercapture", release, { signal });
    button.addEventListener("pointercancel", release, { signal });
    source.current?.addEventListener("pointermove", (event) => {
      if (event.pointerType === "mouse") lastInspection = performance.now();
    }, { passive: true, signal });
    button.addEventListener("click", restart, { signal });
    button.addEventListener("keydown", restart, { signal });
    stillMode.current = still.matches;
    function syncMotion() {
      stillMode.current = still.matches;
      if (still.matches) setPhase((state) => ({ ...state, previous: state.index, automatic: false }));
      schedule();
    }
    still.addEventListener("change", syncMotion, { signal });
    document.addEventListener("visibilitychange", restart, { signal });
    document.addEventListener("toggle", restart, { capture: true, signal });
    document.addEventListener("close", restart, { capture: true, signal });
    return () => {
      window.clearTimeout(timer);
      size.disconnect();
      observer.disconnect();
      listeners.abort();
    };
  }, [source]);
  const drag = useRef<{
    x: number;
    index: number;
    last: number;
    unit: number;
    moved: boolean;
  } | null>(null);
  const cycle = (step: number) => setIndex((v) => (v + step + lights.length) % lights.length);
  const crossing = index !== previous;

  return (
    <div
      className="scene"
      data-light={light.name}
      data-automatic={automatic || undefined}
      data-from={lights[previous].name}
      style={{ "--sky": light.sky, "--sun": light.sun } as CSSProperties}
    >
      <svg width="0" height="0" className="ink-filter" aria-hidden="true">
        <defs>
          <clipPath id="ridgeline" clipPathUnits="objectBoundingBox">
            <path transform={`scale(${1 / 1840} ${1 / 855})`} d={skyline} />
          </clipPath>
        </defs>
      </svg>
      <TerrainFilters />
      <InkFilter light={light} id="alpine-ink" />
      {!ready && <InkFilter light={light} id="alpine-loupe" />}
      {crossing && (
        <span
          className="sky-previous"
          key={previous}
          aria-hidden="true"
          style={{ backgroundColor: lights[previous].sky }}
          onAnimationEnd={() => {
            setPhase((state) =>
              state.previous === previous && state.index === index
                ? { ...state, previous: index }
                : state,
            );
          }}
        />
      )}
      <span className="night-sky" aria-hidden="true" />
      <div className="landscape" data-printed={ready || undefined}>
        <button
          type="button"
          className="solar-disc"
          ref={disc}
          aria-describedby="light-help"
          onKeyDown={(event) => {
            switch (event.key) {
              case "ArrowLeft":
                cycle(-1);
                break;
              case "ArrowRight":
                cycle(1);
                break;
              case "Home":
                setIndex(0);
                break;
              case "End":
                setIndex(lights.length - 1);
                break;
              default:
                return;
            }
            event.preventDefault();
          }}
          onPointerDown={(event) => {
            if (!event.isPrimary || event.button !== 0) return;
            drag.current = {
              x: event.clientX,
              index,
              last: index,
              unit: dragUnit.current,
              moved: false,
            };
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={(event) => {
            const start = drag.current;
            if (
              !event.isPrimary ||
              !start ||
              !event.currentTarget.hasPointerCapture(event.pointerId)
            )
              return;
            const delta = event.clientX - start.x;
            if (Math.abs(delta) > 9) start.moved = true;
            if (!start.moved) return;
            const step = start.index + Math.round(delta / start.unit);
            const next = Math.max(0, Math.min(lights.length - 1, step));
            if (next === start.last) return;
            start.last = next;
            setIndex(next);
          }}
          onPointerCancel={() => {
            drag.current = null;
          }}
          onClick={(event) => {
            if (!event.detail || !drag.current?.moved) cycle(1);
            drag.current = null;
          }}
        >
          <span className="sr-only">Change mountain light, currently {light.name}. </span>
          <span className="solar-orb" aria-hidden="true">
            {crossing && lights[previous].name !== "Moonlight" && (
              <span
                key={previous}
                className="solar-tint"
                style={{ "--sun": lights[previous].sun } as CSSProperties}
              />
            )}
          </span>
          <Moon />
        </button>
        <div className="range-source">
          <Image
            ref={source}
            className="range"
            alt=""
            draggable={false}
            src="/ascent.webp"
            fill
            preload
            sizes={landscapeSizes}
            quality={86}
            style={ready ? undefined : { filter: `url(#range-${index})` }}
          />
          {!ready && crossing && (
            <Image
              key={`photo-${previous}`}
              className="range-previous"
              alt=""
              draggable={false}
              src="/ascent.webp"
              fill
              loading="eager"
              sizes={landscapeSizes}
              quality={86}
              style={{ filter: `url(#range-${previous})` }}
            />
          )}
        </div>
        <div className="mountain-prints" aria-hidden="true">
          {lights.map(({ name }, i) => (
            <canvas
              key={name}
              width={1}
              height={1}
              className={
                "mountain-print" +
                (i === index ? " range-current" : i === previous ? " range-previous" : "")
              }
            />
          ))}
        </div>
        <span className="range-light" aria-hidden="true" />
        {/* Keep the outgoing weather moving until the previous terrain has faded. */}
        {automatic && crossing && <Sky key={previous} phase={lights[previous].name} />}
        <Sky key={index} phase={light.name} />
        {light.name === "Sunset" && <Lightning scene="ascent" />}
      </div>
      <div className="identity">{children}</div>
      <span id="light-help" className="sr-only">
        Click, drag horizontally or use the left and right arrow keys to change the light.
      </span>
      <span className="sr-only" role="status">
        {automatic ? "" : light.name}
      </span>
    </div>
  );
}
