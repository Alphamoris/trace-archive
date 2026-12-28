"use client";
import { useState, useRef, type PointerEvent } from "react";
import type { CredentialRecord } from "@/content/profile";
import { Arrow } from "./marks";

export function Seal({
  entries,
  children,
}: {
  entries: CredentialRecord[];
  children: (entry: CredentialRecord) => React.ReactNode;
}) {
  const count = entries.length;
  const [step, setStep] = useState(0);
  const index = ((step % count) + count) % count;
  const drag = useRef<{ pointer: number; start: number; angle: number; motion: number } | null>(
    null,
  );
  const sector = 360 / count;
  function angle(event: PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    return (
      (Math.atan2(
        event.clientX - rect.left - rect.width / 2,
        rect.top + rect.height / 2 - event.clientY,
      ) *
        180) /
      Math.PI
    );
  }
  function rotate(event: PointerEvent<HTMLDivElement>) {
    const current = drag.current;
    if (!current || current.pointer !== event.pointerId) return;
    const next = angle(event);
    current.motion += ((next - current.angle + 540) % 360) - 180;
    current.angle = next;
    setStep(current.start - Math.round(current.motion / sector));
  }
  return (
    <div className="credential-press">
      <div className="seal-machine">
        <button
          onClick={() => setStep(step - 1)}
          disabled={count < 2}
          aria-label="Previous credential"
        >
          <Arrow angle={180} />
        </button>
        <div
          className="wheel"
          role="slider"
          aria-label="Credential number"
          aria-valuemin={1}
          aria-valuenow={index + 1}
          aria-valuemax={count}
          aria-valuetext={index + 1 + " of " + count + ", " + entries[index].title}
          tabIndex={0}
          onKeyDown={(event) => {
            const keys: Record<string, number> = {
              ArrowLeft: step - 1,
              ArrowDown: step - 1,
              ArrowRight: step + 1,
              ArrowUp: step + 1,
              Home: 0,
              End: count - 1,
            };
            if (Object.hasOwn(keys, event.key)) {
              event.preventDefault();
              setStep(keys[event.key]);
            }
          }}
          onPointerDown={(event) => {
            if (!event.isPrimary || event.button !== 0) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            drag.current = {
              pointer: event.pointerId,
              angle: angle(event),
              start: step,
              motion: 0,
            };
          }}
          onPointerMove={rotate}
          onPointerCancel={() => {
            drag.current = null;
          }}
          onPointerUp={(event) => {
            const current = drag.current;
            if (!current || event.pointerId !== current.pointer) return;
            if (Math.abs(current.motion) < 4)
              setStep(current.start + Math.round(current.angle / sector));
            drag.current = null;
          }}
        >
          <svg viewBox="-160 -160 320 320" aria-hidden="true" fill="none" stroke="currentColor">
            <circle r="149" />
            <circle r="110" />
            <circle r="104" />
            <g className="rotor" style={{ transform: "rotate(" + -step * sector + "deg)" }}>
              {entries.map((entry, i) => (
                <g key={i} transform={"rotate(" + i * sector + ")"}>
                  <path d="M0 -148v8 M-6 -148v4 M6 -148v4" />
                  <text
                    x="0"
                    y="-119"
                    fontSize="13"
                    textAnchor="middle"
                    stroke="none"
                    fill="currentColor"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </text>
                </g>
              ))}
              {Array.from({ length: 48 }, (_, i) => (
                <ellipse
                  key={i}
                  rx={52 + (index % 6) * 2}
                  ry="97"
                  transform={"rotate(" + i * 3.75 + ")"}
                  strokeWidth=".75"
                />
              ))}
            </g>
            <circle r="49" fill="var(--paper)" />
            <text x="0" y="12" fontSize="44" textAnchor="middle" stroke="none" fill="currentColor">
              {String(index + 1).padStart(2, "0")}
            </text>
            <path fill="var(--flare)" stroke="none" d="M-7 -159H7L0 -142Z" />
            <circle cy="-127" r="17" stroke="#bc3007" strokeWidth="2" />
          </svg>
        </div>
        <button onClick={() => setStep(step + 1)} disabled={count < 2} aria-label="Next credential">
          <Arrow angle={0} />
        </button>
      </div>
      <div className="meta wheel-instruction">Turn the seal or select a number</div>
      <ul aria-live="polite">{children(entries[index])}</ul>
    </div>
  );
}
