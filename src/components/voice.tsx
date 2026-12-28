"use client";
import { useState } from "react";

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

const waves = turns.map(([input, reply]) => [waveform(input, 0), "", waveform(reply, 2)]);

export function Voice() {
  const [stop, setStop] = useState(-1);
  const [turn, setTurn] = useState(0);
  const [delay, setDelay] = useState(390);
  const durations = [180, delay, 240];
  const elapsed = durations.slice(0, stop < 0 ? 3 : stop).reduce((a, b) => a + b, 0);
  const [input, answer] = turns[turn];
  function update(breakAt: number, nextTurn: number, modelMs = delay) {
    setDelay(modelMs);
    setStop(breakAt);
    setTurn(nextTurn);
  }
  return (
    <div className="voice">
      <div className="machine-label meta">
        <span>01 / WebSocket</span>Scripted call
      </div>
      <p className="utterance">“{input}”</p>
      <svg viewBox="0 0 570 151" fill="none" strokeWidth="1.65" aria-hidden="true">
        {waves[turn].map((path, i) => (
          <g key={i} transform={"translate(" + i * 195 + " 0)"}>
            <path d="M0 74H180" stroke="#827b6e" strokeDasharray="2 4" />
            {stop < 0 || stop > i ? (
              i === 1 ? (
                <g key={answer} className="sound" style={{ animationDelay: "145ms" }}>
                  {answer.split(" ").map((word, j, words) => (
                    <g
                      key={j}
                      transform={"translate(0 " + (74 + (j - (words.length - 1) / 2) * 28) + ")"}
                    >
                      <rect
                        x={12 + j * 8}
                        y="-13"
                        width={word.length * 11 + 23}
                        height="25"
                        fill="var(--paper)"
                      />
                      <text
                        x={22 + j * 8}
                        y="5"
                        fontSize="17"
                        fontFamily="monospace"
                        fill="var(--ink)"
                      >
                        {word}
                      </text>
                    </g>
                  ))}
                </g>
              ) : (
                <path
                  className="sound"
                  key={turn + "-" + stop}
                  d={path}
                  stroke="#ff5922"
                  style={{ animationDelay: i * 145 + "ms" }}
                />
              )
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
      <div className="latency">
        <label className="meta">
          Model delay · {delay} ms
          <input
            type="range"
            min={60}
            max={1200}
            step={30}
            value={delay}
            onChange={(e) => update(stop, turn, e.target.valueAsNumber)}
          />
        </label>
        <div className="timing" aria-hidden="true">
          {durations.map((ms, i) => (
            <i key={i} data-off={stop >= 0 && i >= stop} style={{ flexGrow: ms }} />
          ))}
        </div>
        <small>
          Example timing · {elapsed} ms completed{stop < 0 ? "" : " before failure"}
        </small>
        <small>
          {durations
            .map((ms, i) => services[i] + " " + (stop >= 0 && i >= stop ? "—" : ms + " ms"))
            .join("  /  ")}
        </small>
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
