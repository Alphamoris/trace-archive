"use client";

import { useRef, useState, type ReactNode } from "react";
import { Arrow } from "./marks";

export function FieldPrint({ children, interests }: { children: ReactNode; interests: string[] }) {
  const [reverse, turn] = useState(false);
  const start = useRef(0);
  return (
    <figure data-reverse={reverse} className="field-print">
      <div
        className="postcard"
        onTouchStart={(e) => {
          start.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (Math.abs(e.changedTouches[0].clientX - start.current) > 65) turn(!reverse);
        }}
      >
        <div className="recto" aria-hidden={reverse}>
          {children}
        </div>
        <div className="verso" aria-hidden={!reverse}>
          <div className="postmark meta">
            <svg
              viewBox="0 0 104 92"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <circle cx="45" cy="46" r="42" />
              <circle cx="45" cy="46" r="38" strokeDasharray="2 3" />
              <path d="M44 19 62 30 56 49H34L28 30Z" fill="currentColor" />
              <path d="M44 19V5M28 30 9 28 M62 30 82 28 M34 49 21 67 30 84M56 49 69 67 59 85M21 67 6 60M69 67 85 60" />
              <path d="M63 41Q77 33 90 40T108 39M65 49Q77 41 90 48T108 47M68 56Q77 49 90 56T108 55" />
            </svg>
            Bengaluru
            <br />
            2023 — 2025
          </div>
          <h3>On the team.</h3>
          <p>
            I played professional football for <strong>Bengaluru United FC</strong>, balancing
            national competitions with my studies.
          </p>
          <div className="interests">
            <h4 className="meta">Other interests</h4>
            {interests.join(" / ")}
          </div>
        </div>
      </div>
      <figcaption className="meta">
        <span>Fig. 03 / {reverse ? "Reverse" : "The traverse"}</span>
        <button onClick={() => turn(!reverse)} aria-pressed={reverse}>
          {reverse ? "See front" : "Turn over"} <Arrow angle={reverse ? 180 : 0} />
        </button>
      </figcaption>
    </figure>
  );
}
