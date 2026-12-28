"use client";
import { useRef } from "react";
import { Block } from "./diagram";
import { usePrint } from "./trace";
import type { Illustration } from "@/content/projects";

const name: Record<Illustration, string> = {
  signal: "Voice agent",
  lungs: "Computer vision",
  pipeline: "Cloud pipeline",
  mail: "Email control",
  cross: "Medico",
  roster: "Hospital IDs",
  prompt: "Gemini CLI",
  trend: "Twitter trends",
  postings: "Job board",
  commerce: "E-commerce",
  cycle: "EcoCircuit",
};
const samples = (["signal", "lungs", "pipeline", "mail"] as const).map((id) => ({
  id,
  result: "",
  value: 3,
}));

export function Impressions({ email }: { email: string }) {
  const print = usePrint();
  const paper = useRef<SVGSVGElement>(null);
  const rows = print.length ? print : samples;
  const height = 236 + rows.length * 107;
  const latest = print.at(-1);
  function download() {
    if (!paper.current) return;
    const svg = new XMLSerializer().serializeToString(paper.current);
    const href = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = href;
    a.download = "alpha-moris-" + (print.length ? "trace" : "index") + ".svg";
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(href), 2000);
  }
  return (
    <div className="print-shop" id="print">
      <div className="print-caption">
        <span className="meta">
          {print.length ? "Your edition · " + print.length + " of 11" : "Studio edition · 04"}
        </span>
        <h3>{print.length ? "Your trace." : "Take a print."}</h3>
        <p>
          {print.length
            ? "Each mark records the last result you made in a study. Revisit a system to change its impression."
            : "This is the opening set of four systems. Try any of the eleven experiments to make an edition of your own."}
        </p>
        {print.length > 0 ? (
          <ul className="print-list">
            {print.map(({ id, result }) => (
              <li key={id}>
                <a
                  href={"#" + id}
                  onClick={() => {
                    const item = document.getElementById(id);
                    if (item instanceof HTMLDetailsElement) item.open = true;
                  }}
                >
                  {name[id]} ↗
                </a>
                <span>{result}</span>
              </li>
            ))}
          </ul>
        ) : (
          <a className="first-study" href="#projects">
            Visit the studies ↗
          </a>
        )}
        <div className="print-options">
          <button onClick={download}>Download SVG ↓</button>
          {latest && (
            <a
              href={
                "mailto:" +
                email +
                "?subject=" +
                encodeURIComponent("About your " + name[latest.id] + " study") +
                "&body=" +
                encodeURIComponent(
                  "Hi Dhanush,\n\nI tried the " +
                    name[latest.id] +
                    " example and got “" +
                    latest.result +
                    "”.\n\n",
                )
              }
            >
              Ask about {name[latest.id]} ↗
            </a>
          )}
        </div>
      </div>
      <div className="print-sheet">
        <svg
          role="img"
          aria-label={
            print.length
              ? "Your personal edition of The Trace Archive"
              : "Studio print of four engineering systems"
          }
          xmlns="http://www.w3.org/2000/svg"
          viewBox={"0 0 600 " + height}
          ref={paper}
          fill="#201e1b"
          fontFamily="monospace"
        >
          <rect width="600" height={height} fill="#f8f0e2" />
          <circle cx="515" cy="87" r="50" fill="#ff5021" />
          <path d="M435 130 485 91 500 101 526 66 565 116 574 116V142H435Z" />
          <text x="26" y="51" fontSize="18" letterSpacing="2">
            THE TRACE ARCHIVE
          </text>
          <text
            x="22"
            y="119"
            fontFamily="Arial, sans-serif"
            fontWeight="900"
            fontSize="60"
            letterSpacing="-4"
          >
            Alpha Moris.
          </text>
          <text x="26" y="150" fontSize="14" letterSpacing="1.7">
            {print.length ? "VISITOR EDITION" : "STUDIO EDITION"} / SYSTEM STUDIES
          </text>
          {rows.map(({ id, result, value }, i) => (
            <g key={id} transform={"translate(26 " + (174 + i * 107) + ")"}>
              <line x2="548" stroke="#201e1b" strokeDasharray="4 3" />
              <g
                transform="translate(0 9) scale(.88)"
                stroke="#201e1b"
                strokeWidth="1.4"
                fill="none"
              >
                <Block id={id} value={value} />
              </g>
              <text
                x="113"
                y={result ? 48 : 63}
                fontWeight="bold"
                fontFamily="Arial, sans-serif"
                fontSize="30"
                letterSpacing="-1"
              >
                {name[id]}
              </text>
              <text x="114" y="78" fontSize="19">
                {result}
              </text>
              <text x="545" y="68" fill="#c5330f" fontWeight="bold" fontSize="44" textAnchor="end">
                {String(i + 1).padStart(2, "0")}
              </text>
            </g>
          ))}
          <path d={"M26 " + (height - 61) + "h548"} stroke="#201e1b" />
          <text x="26" y={height - 26} fontSize="16">
            {email}
          </text>
          <text x="574" y={height - 26} textAnchor="end" fontSize="16">
            alphamoris.dev
          </text>
        </svg>
      </div>
    </div>
  );
}
