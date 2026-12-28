"use client";
import { useState } from "react";
import { useRecord } from "./trace";

const turns = [
  ["Are you there?", "I’m listening."],
  ["What did I just ask?", "You asked if I was here."],
];
const services = ["Deepgram", "GPT-4", "ElevenLabs"];
const blocked = [
  "No transcript. The model never receives a prompt.",
  "The words are in, but there’s no reply to synthesize.",
  "The answer exists as text. No audio reaches the caller.",
];

function waveform(text: string, index: number) {
  // Symbolic oscillogram. Each word has an envelope based on its length.
  const words = text.split(" ");
  return Array.from({ length: 86 }, (_, i) => {
    const t = (i / 86) * words.length;
    const word = words[Math.floor(t)];
    const amplitude = (8 + word.length * 7) * Math.sin(Math.PI * (t % 1)) ** 2;
    const height = 2 + amplitude * (0.55 + 0.45 * Math.sin(i * 3.9 + index));
    return "M" + (i * 2 + 4) + " " + (74 - height).toFixed(2) + "v" + (height * 2).toFixed(2);
  }).join("");
}

export function Voice() {
  const [stop, setStop] = useState(-1);
  const [turn, setTurn] = useState(0);
  const record = useRecord();
  const [input, answer] = turns[turn];
  function update(breakAt: number, nextTurn: number) {
    setStop(breakAt);
    setTurn(nextTurn);
    record(
      "signal",
      breakAt < 0
        ? nextTurn
          ? "Context recalled"
          : "Reply delivered"
        : services[breakAt] + " offline",
      breakAt < 0 ? 9 + nextTurn : breakAt * 3,
    );
  }
  return (
    <div className="voice">
      <div className="machine-label meta">
        <span>01 / WebSocket</span>Scripted call
      </div>
      <p className="utterance">“{input}”</p>
      <svg viewBox="0 0 570 151" fill="none" strokeWidth="1.65" aria-hidden="true">
        {[input, answer, answer].map((part, i) => (
          <g key={i} transform={"translate(" + i * 195 + " 0)"}>
            <path d="M0 74H180" stroke="#827b6e" strokeDasharray="2 4" />
            {stop < 0 || stop > i ? (
              <path
                className="sound"
                key={turn + "-" + stop}
                d={waveform(part, i)}
                stroke={i === 1 ? "#faf1df" : "#ff5922"}
                style={{ animationDelay: i * 145 + "ms" }}
              />
            ) : stop === i ? (
              <path d="M68 52l44 44m0-44L68 96" stroke="#ff703f" strokeWidth="3" />
            ) : null}
          </g>
        ))}
      </svg>
      <div className="service-strip">
        {services.map((name, i) => (
          <button
            key={name}
            aria-pressed={stop === i}
            onClick={() => update(stop === i ? -1 : i, turn)}
          >
            <i />
            {name}{" "}
            <small className="meta">
              {stop === i
                ? "Offline"
                : stop >= 0 && i > stop
                  ? "Waiting"
                  : ["Listen", "Think", "Speak"][i]}
            </small>
            <span className="sr-only">{stop === i ? "Reconnect" : "Disconnect"}</span>
          </button>
        ))}
      </div>
      <div className="machine-result" role="status">
        {stop >= 0 ? (
          blocked[stop]
        ) : (
          <>
            “{answer}”{" "}
            <small>
              {turn
                ? "Redis keeps the earlier turn in this session."
                : "The reply returns as audio."}
            </small>
          </>
        )}
      </div>
      <div className="controls">
        <span>
          {stop >= 0 ? "Reconnect the service to retry." : "Tap a service to cut the signal."}
        </span>
        <button onClick={() => update(-1, stop >= 0 ? turn : 1 - turn)}>
          {stop >= 0 ? "Retry call" : turn ? "Start over" : "Ask a follow-up"} ↗
        </button>
      </div>
    </div>
  );
}
