"use client";

import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";

// Locations in the 600 × 480 engraving, following the snowfields up to the summit.
const trail = [
  [364, 50],
  [315, 100],
  [252, 143],
  [345, 174],
  [280, 224],
  [203, 263],
  [274, 306],
  [188, 347],
  [116, 397],
];
const line = trail
  .map(([x, y], i) => {
    if (!i) return "M" + x + " " + y;
    const [fromX, fromY] = trail[i - 1];
    const dx = x - fromX;
    const dy = y - fromY;
    return `l${dx * 0.39} ${dy * 0.25} ${dx * 0.22} ${dy * 0.45} L${x} ${y}`;
  })
  .join(" ");

export function Expedition({
  stops,
  children,
}: {
  stops: { company: string; location: string }[];
  children: ReactNode;
}) {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  const current = stops[active];
  const [x, y] = trail[active] ?? trail[0];
  function visit(index: number) {
    const role = list.current?.children[index]?.querySelector("details");
    if (!role) return;
    role.open = true;
    role.querySelector("summary")?.focus({ preventScroll: true });
    role.scrollIntoView({ block: "nearest" });
    setActive(index);
  }
  function locate(target: EventTarget) {
    if (!(target instanceof Element)) return;
    const index = target.closest<HTMLElement>("[data-stop]")?.dataset.stop;
    if (index !== undefined) setActive(Number(index));
  }
  return (
    <div className="career">
      <figure className="relief" aria-label="Work history by role">
        <div className="terrain">
          <Image alt="" width={1402} height={1122} src="/ridgeline.webp" unoptimized />
          <svg viewBox="0 0 600 480" fill="none" aria-hidden="true">
            <path
              d={line}
              stroke="#101821"
              strokeWidth="7"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <path
              d={line}
              className="trail"
              stroke="#ff9560"
              strokeDasharray="4 5"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <g className="beacon" style={{ transform: "translate(" + x + "px," + y + "px)" }}>
              <circle r="32" fill="#ff612a" opacity=".28" />
              <circle key={active} className="pulse" r="16" stroke="#fff4ca" strokeWidth="2" />
              <circle r="22" stroke="#ff814c" strokeWidth="1.5" />
            </g>
          </svg>
          {trail.map(
            ([cx, cy], index) =>
              stops[index] && (
                <button
                  key={index}
                  data-cue="open"
                  type="button"
                  style={{ left: (100 * cx) / 600 + "%", top: (100 * cy) / 480 + "%" }}
                  aria-label={"Show " + stops[index].company + " role"}
                  data-current={index === active}
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  onClick={() => visit(index)}
                />
              ),
          )}
        </div>
        <figcaption>
          <span className="meta">
            0{active + 1} / 0{stops.length}
          </span>
          <b key={active}>{current.company}</b>
          <span>{current.location}</span>
        </figcaption>
      </figure>
      <ol
        className="roles"
        ref={list}
        onPointerOver={(e) => locate(e.target)}
        onFocus={(e) => locate(e.target)}
        onClick={(e) => locate(e.target)}
      >
        {children}
      </ol>
    </div>
  );
}
