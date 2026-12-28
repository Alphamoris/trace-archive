"use client";
import { useState } from "react";

const letters = [
  ["Gmail", "Team lunch", "Low", 1],
  ["Outlook", "Review contract", "Normal", 2],
  ["IMAP", "Service outage", "Urgent", 4],
  ["Gmail", "Release blocked", "High", 3],
  ["Outlook", "Weekly digest", "Low", 1],
] as const;
const providers = ["Gmail", "Outlook", "IMAP"];

export function Inbox() {
  const [hidden, setHidden] = useState<string[]>([]);
  const [priority, setPriority] = useState(false);
  const [pinned, pin] = useState<string | null>(null);
  const filtered = letters.filter(([provider]) => !hidden.includes(provider));
  function order(items: typeof filtered, rank: boolean, first: string | null) {
    return [...items].sort(
      (a, b) => Number(b[1] === first) - Number(a[1] === first) || (rank ? b[3] - a[3] : 0),
    );
  }
  const sorted = order(filtered, priority, pinned);
  function merge(excluded: string[], rank: boolean, first = pinned) {
    pin(first);
    setHidden(excluded);
    setPriority(rank);
  }
  return (
    <div className="inbox">
      <div className="machine-label meta">
        <span>04 / Sample inbox</span>
        {sorted.length} messages
      </div>
      <div className="switch-bank">
        {providers.map((name) => (
          <button
            key={name}
            aria-pressed={!hidden.includes(name)}
            onClick={() =>
              merge(
                hidden.includes(name) ? hidden.filter((x) => x !== name) : [...hidden, name],
                priority,
              )
            }
          >
            {name}
          </button>
        ))}
      </div>
      <p className="sort-rule">
        Pin a subject to override the order. Each line connects its arrival position to its current
        rank.
      </p>
      <div className="ranking">
        <div aria-hidden="true" className="ribbons">
          {filtered.map((letter, i) => {
            const end = sorted.indexOf(letter);
            const y = i * 56 + 28;
            const target = end * 56 + 28;
            return (
              <div key={letter[1]} data-leading={!end}>
                <span style={{ top: i * 3.5 + "em" }}>{i + 1}</span>
                <svg viewBox={"0 0 100 " + filtered.length * 56} preserveAspectRatio="none">
                  <path
                    d={"M1 " + y + " C45 " + y + " 55 " + target + " 99 " + target}
                    stroke="currentColor"
                    strokeWidth={end ? 1.4 : 4}
                    fill="none"
                  />
                </svg>
              </div>
            );
          })}
        </div>
        <ol className="envelopes" style={{ height: Math.max(1, sorted.length) * 3.5 + "em" }}>
          {sorted.map((letter, index) => (
            <li key={letter[1]} style={{ transform: "translateY(" + index * 100 + "%)" }}>
              <button
                aria-pressed={pinned === letter[1]}
                onClick={() => merge(hidden, priority, pinned === letter[1] ? null : letter[1])}
              >
                <span className="sr-only">Pin </span>
                {letter[1]}{" "}
                <small>
                  {letter[0]}
                  {pinned === letter[1] ? " · Pinned" : ""}
                </small>
              </button>
              <span className="meta" data-urgent={letter[3] > 2}>
                {letter[2]}
              </span>
            </li>
          ))}
          {!sorted.length && <li>Choose an account above.</li>}
        </ol>
      </div>
      <div className="controls">
        <span role="status">
          {sorted.length
            ? sorted[0][1] +
              (pinned === sorted[0][1]
                ? " is pinned first."
                : priority
                  ? " has the highest priority."
                  : " arrived first.")
            : "All accounts hidden."}
        </span>
        <button aria-pressed={priority} onClick={() => merge(hidden, !priority)}>
          {priority ? "Use arrival order" : "Sort by priority"}
        </button>
      </div>
    </div>
  );
}
