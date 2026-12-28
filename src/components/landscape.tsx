"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

// Five inks from the darkest rock to the brightest snow, plus the sun and jacket.
const lights = [
  {
    name: "Dawn",
    invitation: "Time for me to rise.",
    ink: ["#0c1323", "#34384c", "#886e79", "#dca794", "#fff1dc"],
    sky: "#f1d0c8",
    sun: "#ff6436",
  },
  {
    name: "Daylight",
    invitation: "Let’s light the peaks.",
    ink: ["#090e15", "#34373c", "#868483", "#cec5b6", "#fffaef"],
    sky: "#fbf1df",
    sun: "#fb430d",
  },
  {
    name: "Golden hour",
    invitation: "Let’s turn the peaks gold.",
    ink: ["#130f17", "#493439", "#ab6949", "#f3b666", "#fff2ce"],
    sky: "#ffe0a2",
    sun: "#ff5409",
  },
  {
    name: "Sunset",
    invitation: "Time for me to set.",
    ink: ["#0a0e21", "#292742", "#994759", "#f3835c", "#ffe2ac"],
    sky: "#ffac89",
    sun: "#fff5be",
  },
  {
    name: "Moonlight",
    invitation: "The moon takes over.",
    ink: ["#030810", "#0e1b31", "#294662", "#53759a", "#aecadd"],
    sky: "#0c172a",
    sun: "#fff5d9",
  },
];
const channel = (color: string, index: number) =>
  parseInt(color.slice(1 + 2 * index, 3 + 2 * index), 16) / 255;

function InkFilter({ light, zoom = false }: { light: (typeof lights)[number]; zoom?: boolean }) {
  const table = (index: number) => light.ink.map((hex) => channel(hex, index)).join(" ");
  return (
    <svg width="0" height="0" aria-hidden="true" className="ink-filter">
      <defs>
        <filter
          id={zoom ? "alpine-loupe" : "alpine-ink"}
          x="0"
          y="0"
          width="100%"
          height="100%"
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
          {/* Keep the spot colour independent of the tonal scale. */}
          <feColorMatrix
            in="SourceGraphic"
            type="matrix"
            values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  2 -2 0 0 -.21"
            result="spot"
          />
          <feFlood floodColor={light.sun} result="sun" />
          <feFlood floodColor="#ff4f12" y={zoom ? "0%" : "65%"} height={zoom ? "100%" : "35%"} />
          <feComposite in2="sun" operator="over" />
          <feComposite in2="spot" operator="in" />
          <feComposite in2="mountains" operator="over" />
        </filter>
      </defs>
    </svg>
  );
}

export function Landscape({ artwork, children }: { artwork: ReactNode; children: ReactNode }) {
  const [index, setIndex] = useState(1);
  const light = lights[index];
  const next = lights[(index + 1) % lights.length];
  const disc = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const button = disc.current!;
    let timer: number | undefined;
    let inView = false;
    function schedule() {
      window.clearTimeout(timer);
      button.removeAttribute("data-invite");
      if (inView && !document.hidden) {
        timer = window.setTimeout(() => button.setAttribute("data-invite", ""), 4200);
      }
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.intersectionRatio >= 0.65;
        schedule();
      },
      { threshold: 0.65 },
    );
    observer.observe(button);
    document.addEventListener("visibilitychange", schedule);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [index]);
  const drag = useRef<{ x: number; index: number; unit: number; moved: boolean } | null>(null);
  const cycle = (step: number) => setIndex((v) => (v + step + lights.length) % lights.length);

  return (
    <div className="scene" data-light={light.name} style={{ "--sky": light.sky } as CSSProperties}>
      <InkFilter light={light} />
      <InkFilter light={light} zoom />
      <div className="landscape">
        {artwork}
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
            // Keep the invitation as the click target. Only the sun itself starts a drag.
            if (event.target !== event.currentTarget) {
              drag.current = null;
              return;
            }
            drag.current = {
              x: event.clientX,
              index,
              unit: Math.min(65, event.currentTarget.offsetWidth * 0.22),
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
            setIndex(
              Math.max(
                0,
                Math.min(lights.length - 1, start.index + Math.round(delta / start.unit)),
              ),
            );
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
          <span key={next.name} className="solar-note">
            {next.invitation}{" "}
            <span>
              <b /> for {next.name}
            </span>
          </span>
        </button>
      </div>
      <div className="identity">{children}</div>
      <span id="light-help" className="sr-only">
        Click, drag horizontally or use the left and right arrow keys to change the light.
      </span>
      <span className="sr-only" role="status">
        {light.name}
      </span>
    </div>
  );
}
