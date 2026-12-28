"use client";

import { useEffect, useRef, useState } from "react";
import { chapters } from "@/content/chapters";
import { Arrow, Mark } from "./marks";

function IndiaTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const local = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    const tick = () => {
      if (!document.hidden) setTime(local.format(new Date()));
    };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <span className="local-time meta">
      <svg
        viewBox="0 0 20 20"
        width="17"
        height="17"
        aria-hidden="true"
        stroke="currentColor"
        fill="none"
        strokeWidth="1.25"
      >
        <circle cx="10" cy="10" r="8.5" />
        <ellipse cx="10" cy="10" rx="4" ry="8.5" />
        <path d="M2 10h16M3 5.5h14M3 14.5h14" />
      </svg>
      India <span className="divider">/</span> {time} IST
    </span>
  );
}

export function Navigation() {
  const menu = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(-1);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const items = chapters.map(({ id }) => document.getElementById(id));
    let previous = -1;
    let compact = false;
    const update = () => {
      let current = -1;
      items.forEach((section, index) => {
        if (section && section.getBoundingClientRect().top <= innerHeight * 0.4) current = index;
      });
      if (current !== previous) {
        previous = current;
        setActive(current);
      }
      const shouldCompact = window.scrollY > 30;
      if (compact !== shouldCompact) {
        compact = shouldCompact;
        setScrolled(compact);
      }
    };
    const keys = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== "k") return;
      if (document.querySelector("dialog[open]") && !menu.current?.open) return;
      e.preventDefault();
      if (menu.current?.open) menu.current.close();
      else menu.current?.showModal();
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("keydown", keys);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("keydown", keys);
    };
  }, []);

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
          {active < 0 ? (
            <IndiaTime />
          ) : (
            <span className="meta">
              <i className="slashes" /> 0{active + 1} / {chapters[active].title}
            </span>
          )}
        </div>
        <a className="touch-link" href="#contact">
          Get in touch <Arrow />
        </a>
        <button
          className="menu-button"
          aria-haspopup="dialog"
          onClick={() => menu.current?.showModal()}
        >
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
