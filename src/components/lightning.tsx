"use client";

import { useEffect, useRef, useState } from "react";

type Scene = "ascent" | "refuge";
type Point = [number, number];

// Half-size artwork coordinates keep the strike attached to the same crag at any crop.
const ridges: Record<Scene, Point[]> = {
  ascent: [
    [511, 215],
    [798, 174],
    [550, 208],
  ],
  refuge: [
    [657, 261],
    [573, 261],
    [639, 267],
  ],
};

// Subdivide along the normal to the channel, preserving the endpoints and fork junctions.
function channel(from: Point, to: Point, depth: number): Point[] {
  if (!depth) return [from];
  const [x, y] = from;
  const [dx, dy] = [to[0] - x, to[1] - y];
  const offset = (Math.random() - 0.5) * 0.45;
  const mid: Point = [x + dx / 2 + offset * dy, y + dy / 2 - offset * dx];
  return [...channel(from, mid, depth - 1), ...channel(mid, to, depth - 1)];
}

function path(points: Point[]) {
  return "M" + points.map(([x, y]) => x.toFixed(1) + " " + y.toFixed(1)).join("L");
}

function discharge(scene: Scene, index: number) {
  const [x, y] = ridges[scene][index % ridges[scene].length];
  const summit = scene === "ascent";
  const phone = matchMedia("(max-width: 800px)").matches;
  const startY = summit ? 16 : phone ? 138 : 60;
  const center = summit ? (x > 750 ? 799 : 514) : 619;
  const startX = center + (Math.random() - 0.5) * 16;
  const reach = y - startY;
  const bend = (index % 2 ? -1 : 1) * reach * 0.104;
  const elbow: Point = [startX + bend, startY + reach * 0.38];
  const kink: Point = [startX - bend * 0.52, startY + reach * 0.58];
  const points = [
    ...channel([startX, startY], elbow, 5),
    ...channel(elbow, kink, 4),
    ...channel(kink, [x, y], 5),
    [x, y] as Point,
  ];
  const forks = [13, 22, 34, 45, 56]
    .map((i, n) => {
      const [u, v] = points[i];
      const length = (y - v) * (0.28 + Math.random() * 0.41);
      const side = Math.min(length * 0.56, 44) * (n % 2 ? 1 : -1);
      const branch = channel(points[i], [u + side, v + length * 0.8], 5);
      const [a, b] = branch[13];
      return path(branch) + path(channel([a, b], [a + side * 0.61, b + length * 0.18], 4));
    })
    .join("");
  return { index, x, y, center, startX, startY, bolt: path(points), forks };
}

export function Lightning({ scene }: { scene: Scene }) {
  const sky = useRef<SVGSVGElement>(null);
  const [strike, setStrike] = useState<ReturnType<typeof discharge> | null>(null);

  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce), (forced-colors: active)");
    let visible = false;
    let timer: number | undefined;
    let index = scene === "ascent" ? Math.floor(Math.random() * ridges.ascent.length) : 0;
    function flash() {
      setStrike(discharge(scene, index++));
      const pause = scene === "refuge" ? 6000 : 7800;
      timer = window.setTimeout(flash, pause + Math.random() * 4000);
    }
    function schedule() {
      window.clearTimeout(timer);
      if (visible && !document.hidden && !still.matches && !document.querySelector("dialog[open]")) {
        timer = window.setTimeout(flash, scene === "ascent" ? 1450 : 1050);
      } else {
        setStrike(null);
      }
    }
    function dialogChanged(event: Event) {
      if (event.target instanceof HTMLDialogElement) schedule();
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.intersectionRatio >= 0.15;
        schedule();
      },
      { threshold: 0.15 },
    );
    observer.observe(sky.current!);
    still.addEventListener("change", schedule);
    document.addEventListener("visibilitychange", schedule);
    document.addEventListener("toggle", dialogChanged, true);
    document.addEventListener("close", dialogChanged, true);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      still.removeEventListener("change", schedule);
      document.removeEventListener("visibilitychange", schedule);
      document.removeEventListener("toggle", dialogChanged, true);
      document.removeEventListener("close", dialogChanged, true);
    };
  }, [scene]);

  const glow = "url(#" + scene + "-glow)";
  return (
    <svg
      ref={sky}
      className="lightning"
      aria-hidden="true"
      focusable="false"
      viewBox={scene === "ascent" ? "0 0 920 427.5" : "0 0 971 404.5"}
    >
      <defs>
        <radialGradient id={scene + "-glow"}>
          <stop stopColor="#eefaff" />
          <stop offset=".26" stopColor="#a7cdff" stopOpacity=".65" />
          <stop offset="1" stopColor="#729eff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={scene + "-channel"} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="white" stopOpacity="0" />
          <stop offset=".22" stopColor="white" />
          <stop offset="1" stopColor="white" />
        </linearGradient>
        {/* Fade out fine branches before the sun, name and contact links. */}
        {strike && (
          <linearGradient
            id={scene + "-forks"}
            gradientUnits="userSpaceOnUse"
            x1={strike.center - 63}
            x2={strike.center + (scene === "ascent" ? 39 : 61)}
          >
            <stop stopColor="#fff" stopOpacity="0" />
            <stop offset=".36" stopColor="#fff" />
            <stop offset=".76" stopColor="#fff" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        )}
      </defs>
      {strike && (
        <g key={strike.index} className="discharge">
          <g className="sky-glow" fill={glow}>
            <ellipse cx={strike.startX} cy={strike.startY + 44} rx="130" ry="82" />
            <ellipse cx={strike.x} cy={strike.y} rx="95" ry="48" />
          </g>
          <g className="bolt" fill="none" stroke={`url(#${scene}-channel)`} strokeLinejoin="round">
            <path
              d={strike.forks}
              stroke={`url(#${scene}-forks)`}
              strokeWidth=".52"
              opacity=".62"
            />
            <path d={strike.bolt} strokeWidth="1.12" />
          </g>
          <circle cx={strike.x} cy={strike.y} r="17" fill={glow} />
        </g>
      )}
    </svg>
  );
}
