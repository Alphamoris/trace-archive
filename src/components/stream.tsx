"use client";
import { useState } from "react";

// Bytes are illustrative payloads. The chart reads only committed offsets.
const payloads = [22, 41, 16, 32, 50, 38, 14, 23, 42, 36, 13, 30];
export function Stream() {
  const [total, setTotal] = useState(5);
  const [indexed, setIndexed] = useState(5);
  const [paused, setPaused] = useState(false);
  const lag = total - indexed;
  const stored = payloads.slice(0, indexed).reduce((a, b) => a + b, 0);
  function change(size: number, hold: boolean, next = hold ? indexed : size) {
    setTotal(size);
    setIndexed(next);
    setPaused(hold);
  }
  return (
    <div className="stream">
      <div className="machine-label meta">
        <span>03 / Event stream</span>Sample events
      </div>
      <div className="stream-drawing">
        <svg viewBox="0 0 400 272" aria-hidden="true" strokeWidth="1.5">
          {Array.from({ length: 12 }, (_, i) => {
            const column = i % 4,
              row = Math.floor(i / 4);
            const x = widthOfRow(row, column);
            const y = 58 + row * 31 + column * 31;
            const live = i < total;
            const waiting = live && i >= indexed;
            return (
              <g
                key={i}
                transform={"translate(" + x + " " + y + ")"}
                stroke={live ? "#1e1b17" : "#a8977c"}
              >
                <path d="M-46 0 0 -24 46 0 0 24Z" fill="none" strokeDasharray="3 3" />
                <g
                  className="event"
                  style={{ translate: waiting ? "0 -28px" : "0 0", opacity: live ? 1 : 0 }}
                >
                  <path d="M-46 0V13L0 37 46 13V0" fill={waiting ? "#ff6329" : "#211e1a"} />
                  <path d="M-46 0 0 -24 46 0 0 24Z" fill={waiting ? "#ff6329" : "#f7edd9"} />
                  <text y="6" textAnchor="middle" fill="#201c17" stroke="none" fontSize="16">
                    {String(i + 1).padStart(2, "0")}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>
        <dl>
          {[
            ["Kafka", total],
            ["In queue", lag],
            ["Indexed", indexed],
          ].map(([name, n]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{String(n).padStart(2, "0")}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="payload">
        <div aria-hidden="true">
          {payloads.map((kb, i) => (
            <i
              key={i}
              style={{ height: kb + "px" }}
              data-ingested={i < total}
              data-indexed={i < indexed}
            />
          ))}
        </div>
        <span className="meta">Indexed · {stored} KB</span>
        <small>
          {lag
            ? "Next event " + (indexed + 1) + " adds " + payloads[indexed] + " KB."
            : "All offsets committed."}
        </small>
      </div>
      <div className="controls">
        <button aria-pressed={paused} onClick={() => change(total, !paused)}>
          {paused ? "Resume index" : "Pause index"}
        </button>
        {paused && (
          <button disabled={!lag} onClick={() => change(total, true, indexed + 1)}>
            Index one
          </button>
        )}
        <button
          onClick={() =>
            total === 12 ? change(0, false) : change(Math.min(12, total + 3), paused)
          }
        >
          {total === 12 ? "Clear stream" : "Send " + Math.min(3, 12 - total) + " events"}
        </button>
      </div>
      <div className="machine-result" role="status">
        {paused
          ? lag
            ? lag + " waiting. Kibana can still find only " + indexed + " events."
            : "Index paused. Send events to build a backlog."
          : "Kibana sees all " + indexed + " events. Pause Elasticsearch to delay new results."}
      </div>
    </div>
  );
}
function widthOfRow(row: number, column: number) {
  return 170 + column * 56 - row * 56;
}
