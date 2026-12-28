"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { chapters } from "@/content/chapters";
import { Arrow, Mark } from "./marks";

const cable = "M10 21 Q65 27 160 3";

export function Navigation() {
  const progress = useRef<SVGSVGElement>(null);
  const menu = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(-1);
  const [scrolled, setScrolled] = useState(false);
  const openMenu = useCallback(() => {
    // Only the open menu needs to know which chapter is in view.
    const line = window.innerHeight * 0.4;
    const current = chapters.findLastIndex(({ id }) => {
      const section = document.getElementById(id);
      return section !== null && section.getBoundingClientRect().top <= line;
    });
    setActive(current);
    menu.current?.showModal();
  }, []);
  useEffect(() => {
    const gauge = progress.current!;
    const ascent = gauge.querySelector<SVGPathElement>(".climb")!;
    const carriage = gauge.querySelector<SVGGElement>(".carriage")!;
    const cabin = carriage.querySelector("g")!;
    let position = 10;
    let settle: number;
    const length = ascent.getTotalLength();
    // The cable is fixed in SVG coordinates. Sample it once, independent of viewport size.
    const segments = 64;
    const points = Array.from({ length: segments + 1 }, (_, i) =>
      ascent.getPointAtLength((length * i) / segments),
    );
    let frame = 0;
    let resized = true;
    let max = 1;
    let percentage = -1;
    let compact = false;
    const update = () => {
      frame = 0;
      const scroll = window.scrollY;
      if (resized) {
        resized = false;
        max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      }
      const fraction = Math.max(0, Math.min(1, scroll / max));
      const step = fraction * segments;
      const i = Math.min(segments - 1, Math.floor(step));
      const a = points[i],
        b = points[i + 1];
      const x = a.x + (b.x - a.x) * (step - i);
      if (position !== x) {
        const y = a.y + (b.y - a.y) * (step - i);
        ascent.style.strokeDashoffset = String(1 - fraction);
        carriage.setAttribute("transform", `translate(${x} ${y})`);
        const swing = Math.max(-9, Math.min(9, (x - position) * 12));
        cabin.style.rotate = swing + "deg";
        position = x;
        clearTimeout(settle);
        settle = window.setTimeout(() => {
          cabin.style.rotate = "0deg";
        }, 115);
      }
      const value = Math.round(fraction * 100);
      if (value !== percentage) {
        percentage = value;
        gauge.setAttribute("aria-valuenow", String(value));
      }
      const shouldCompact = scroll > 30;
      if (compact !== shouldCompact) {
        compact = shouldCompact;
        setScrolled(compact);
      }
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const measure = () => {
      resized = true;
      queue();
    };
    const keys = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== "k") return;
      if (document.querySelector("dialog[open]") && !menu.current?.open) return;
      e.preventDefault();
      if (menu.current?.open) menu.current.close();
      else openMenu();
    };
    const resize = new ResizeObserver(measure);
    resize.observe(document.body);
    queue();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("keydown", keys);
    return () => {
      clearTimeout(settle);
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", measure);
      window.removeEventListener("keydown", keys);
    };
  }, [openMenu]);

  const close = () => menu.current?.close();
  return (
    <>
      <svg width="0" height="0" aria-hidden="true" className="absolute">
        <defs>
          <filter id="pegasus-ink" colorInterpolationFilters="sRGB">
            <feComponentTransfer>
              <feFuncA type="linear" slope="1.28" intercept="-.035" />
            </feComponentTransfer>
          </filter>
        </defs>
      </svg>
      <a href="#experience" className="skip">
        Skip to experience
      </a>
      <header className={"masthead" + (scrolled ? " scrolled" : "")}>
        <a className="brand" href="#origin" aria-label="Alphamoris, back to the cover">
          <Mark />
          <span>Alphamoris</span>
        </a>
        <div className="mast-middle">
          <svg
            ref={progress}
            className="ascent"
            viewBox="0 0 170 46"
            role="progressbar"
            aria-label="Reading progress"
            aria-valuenow={0}
            fill="none"
            strokeLinejoin="round"
            strokeLinecap="round"
          >
            <circle cx="47" cy="12" r="8" fill="#f99a60" />
            <path
              d="M2 43 24 33 37 35 55 26 66 29 90 10 101 22 109 17 123 31 135 24 163 43Z"
              fill="#c5d4d1"
            />
            <path d="M75 22 90 10 101 22 95 20 93 24 89 17 87 21 84 20Z" fill="white" />
            <path
              d="M2 43 26 36 40 39 66 29 79 34 91 29 99 32 121 21 133 28 145 23 168 43Z"
              fill="#60918c"
            />
            <path d="M2 43Q34 34 61 41T108 38L137 32 168 43Z" fill="#193f40" />
            <g fill="#193f40">
              {[21, 30, 40, 112, 121, 146, 154].map((x, i) => (
                <path
                  key={x}
                  transform={`translate(${x} ${x > 100 ? 38 : 41}) scale(${i % 2 ? 0.72 : 1})`}
                  d="M-4 0 -2 -4H-3L-1 -8H-2L0 -14 2 -8H1L3 -4H2L4 0Z"
                />
              ))}
            </g>
            <path d={cable} stroke="#526565" strokeWidth="1.2" />
            <path
              className="climb"
              d={cable}
              pathLength="1"
              strokeDasharray="1"
              strokeDashoffset="1"
              stroke="#db420f"
              strokeWidth="1.8"
            />
            <g className="carriage" transform="translate(10 21)">
              <path d="M-3 0H3" stroke="#142729" strokeWidth="3" />
              <g>
                <path d="M0 0 -3 4 0 7" stroke="#142729" strokeWidth="1.9" />
                <rect
                  x="-9"
                  y="6"
                  width="18"
                  height="13"
                  rx="3"
                  fill="#fa480e"
                  stroke="#fff9ec"
                  strokeWidth="1.4"
                />
                <path fill="#112c30" d="M-7 8H7V14H-7Z" />
                <path stroke="#fff8ea" strokeWidth="1.15" d="M-2 8V14M3 8V14" />
              </g>
            </g>
          </svg>
        </div>
        <button className="menu-button" aria-haspopup="dialog" onClick={openMenu}>
          Menu <span />
        </button>
      </header>
      <dialog className="menu-dialog" aria-label="Archive index" ref={menu}>
        <div className="menu-inner">
          <div className="menu-top">
            <a href="#origin" onClick={close} className="brand">
              <Mark /> Alphamoris
            </a>
            <button onClick={close} className="menu-button close">
              Close <span />
            </button>
          </div>
          <nav aria-label="Chapters">
            {chapters.map(({ id, title }, i) => (
              <a
                key={id}
                href={"#" + id}
                aria-current={i === active ? "location" : undefined}
                onClick={close}
              >
                <span className="meta">0{i + 1}</span>
                {title}
                <Arrow angle={45} />
              </a>
            ))}
          </nav>
          <div className="meta">Alphamoris &nbsp; / &nbsp; Dhanush Kumar S</div>
        </div>
      </dialog>
    </>
  );
}
