"use client";

import { useRef, useState, type ReactNode } from "react";
import { Arrow, Plus } from "./marks";
import { Diagram } from "./diagram";
import { usePrint } from "./trace";

const specimens = [
  ["signal", "Voice", "Interrupt a call"],
  ["lungs", "Vision", "Filter a scan"],
  ["pipeline", "Cloud", "Hold the stream"],
  ["mail", "Email", "Sort the inbox"],
] as const;

export function Landscape({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const print = usePrint();
  const drag = useRef<{ y: number; moved: boolean } | null>(null);
  function close() {
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }
  return (
    <>
      <div className="landscape">
        {children}
        {print.length > 0 && !open && (
          <a className="sun-print" href="#print">
            <span className="meta">Your print / {String(print.length).padStart(2, "0")} ↗</span>
            <span className="sun-marks">
              {print.slice(-4).map(({ id, value }) => (
                <Diagram key={id} id={id} value={value} />
              ))}
            </span>
          </a>
        )}
      </div>
      <div className="cover-controls meta">
        <a href="#experience">
          <span className="round">
            <Arrow angle={90} />
          </span>
          <span>
            Scroll <span>to explore</span>
          </span>
        </a>
        <button
          ref={trigger}
          className="pull"
          aria-expanded={open}
          aria-controls="specimens"
          onPointerDown={(event) => {
            if (event.isPrimary && event.button === 0) {
              event.currentTarget.setPointerCapture(event.pointerId);
              drag.current = { y: event.clientY, moved: false };
            }
          }}
          onPointerMove={(event) => {
            if (!drag.current || !event.isPrimary) return;
            const travel = drag.current.y - event.clientY;
            if (Math.abs(travel) > 18) {
              drag.current.moved = true;
              setOpen(travel > 0);
            }
          }}
          onPointerCancel={() => {
            drag.current = null;
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") close();
          }}
          onClick={(event) => {
            if (!event.detail || !drag.current?.moved) setOpen(!open);
            drag.current = null;
          }}
        >
          <svg
            viewBox="0 0 32 28"
            width="30"
            height="28"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="M1 5 11 1 21 5 31 1V23L21 27 11 23 1 27ZM11 1V23M21 5V27" />
          </svg>
          {open ? "Fold away" : "Explore projects"}
          <Arrow angle={open ? 90 : -90} />
        </button>
      </div>
      <nav
        id="specimens"
        aria-label="Interactive projects"
        hidden={!open}
        onKeyDown={(e) => {
          if (e.key === "Escape") close();
        }}
      >
        <div className="sheet-label">
          <span className="meta">The Trace Archive &nbsp; / &nbsp; 04</span>
          <button onClick={close} aria-label="Close project index">
            <Plus />
          </button>
        </div>
        <p>Try a system.</p>
        <div className="folds">
          {specimens.map(([id, name, action], i) => (
            <a
              key={id}
              href={"#" + id}
              onClick={() => setOpen(false)}
              style={{ animationDelay: i * 65 + "ms" }}
            >
              <span className="meta">
                0{i + 1} / {name}
              </span>
              <Diagram id={id} value={print.find((row) => row.id === id)?.value} />
              <strong>
                {action} <Arrow angle={45} />
              </strong>
            </a>
          ))}
        </div>
        <div className="sheet-end">
          Each study adds a mark to{" "}
          <a href="#print" onClick={() => setOpen(false)}>
            your print ↗
          </a>
        </div>
      </nav>
    </>
  );
}
