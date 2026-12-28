"use client";
import { useState } from "react";
import { useRecord } from "./trace";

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
  const record = useRecord();
  const filtered = letters.filter(([provider]) => !hidden.includes(provider));
  const sorted = priority ? [...filtered].sort((a, b) => b[3] - a[3]) : filtered;
  function merge(excluded: string[], rank: boolean) {
    const count = letters.filter(([source]) => !excluded.includes(source)).length;
    setHidden(excluded);
    setPriority(rank);
    record("mail", count + " by " + (rank ? "priority" : "arrival"), count + (rank ? 6 : 0));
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
      <ol className="envelopes" style={{ height: Math.max(1, sorted.length) * 3.5 + "em" }}>
        {sorted.map((letter, index) => (
          <li key={letter[1]} style={{ transform: "translateY(" + index * 100 + "%)" }}>
            <span>
              {letter[1]}
              <small>{letter[0]}</small>
            </span>
            <span className="meta" data-urgent={letter[3] > 2}>
              {letter[2]}
            </span>
          </li>
        ))}
        {!sorted.length && <li>Choose an account above.</li>}
      </ol>
      <div className="controls">
        <span role="status">
          {sorted.length ? sorted[0][1] + " comes first." : "All accounts hidden."}
        </span>
        <button aria-pressed={priority} onClick={() => merge(hidden, !priority)}>
          {priority ? "Use arrival order" : "Sort by priority"}
        </button>
      </div>
    </div>
  );
}
