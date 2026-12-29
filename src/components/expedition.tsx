"use client";

import Image from "next/image";
import { Children, useEffect, useRef, useState, type ReactNode } from "react";
import { Current } from "./current";

// Positions on the same 640 × 640 grid as the currents. From the glacier to the falls.
const bends = [
  [345, 294],
  [202, 321],
  [464, 370],
  [232, 406],
  [128, 443],
  [459, 515],
  [273, 589],
];

export function Expedition({
  stops,
  children,
}: {
  stops: { id: string; company: string; location: string; mark?: ReactNode }[];
  children: ReactNode;
}) {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  const current = stops[active];

  function visit(index: number, fromLink = false) {
    const role = list.current?.children[index]?.querySelector("details");
    if (!role) return;
    role.open = true;
    role.querySelector("summary")?.focus({ preventScroll: true });
    role.scrollIntoView({ block: fromLink ? "center" : "nearest" });
    setActive(index);
  }

  useEffect(() => {
    const follow = () => {
      const index = stops.findIndex(({ id }) => id === location.hash.slice(1));
      if (index >= 0) visit(index, true);
    };
    // A second visit to the same fragment doesn't dispatch hashchange.
    const repeat = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const link =
        event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href^="#"]');
      if (link && link.hash === location.hash && stops.some(({ id }) => "#" + id === link.hash)) {
        event.preventDefault();
        follow();
      }
    };
    follow();
    window.addEventListener("hashchange", follow);
    document.addEventListener("click", repeat);
    return () => {
      window.removeEventListener("hashchange", follow);
      document.removeEventListener("click", repeat);
    };
  }, [stops]);

  return (
    <div className="career">
      <figure className="relief" aria-label="Work history by role">
        <div className="terrain">
          <Image alt="" width={1254} height={1254} src="/headwaters.webp" unoptimized />
          <Current />
          {bends.map(
            ([cx, cy], index) =>
              stops[index] && (
                <button
                  key={stops[index].id}
                  data-cue="open"
                  type="button"
                  style={{ left: (100 * cx) / 640 + "%", top: (100 * cy) / 640 + "%" }}
                  aria-label={index + 1 + ". Show " + stops[index].company + " role"}
                  aria-controls={stops[index].id}
                  aria-current={index === active ? "true" : undefined}
                  data-current={index === active}
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  onClick={() => visit(index)}
                >
                  <span className="river-number">{index + 1}</span>
                  {stops[index].mark}
                </button>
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
      <ol className="roles" ref={list}>
        {Children.map(children, (role, index) => (
          <li
            id={stops[index].id}
            data-current={index === active}
            onMouseEnter={() => setActive(index)}
            onFocus={() => setActive(index)}
            onClick={() => setActive(index)}
          >
            {role}
          </li>
        ))}
      </ol>
    </div>
  );
}
