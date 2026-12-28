"use client";
import dynamic from "next/dynamic";
import { useState, type ReactNode } from "react";
import { Arrow } from "./marks";
import { Diagram } from "./diagram";
import { ProofLink } from "./trace";
import type { Illustration } from "@/content/projects";

const Experiment = dynamic(() => import("./experiments"), {
  loading: () => <p>Setting up the example…</p>,
});

export function SmallStudy({
  id,
  index,
  title,
  question,
  field,
  children,
}: {
  id: Illustration;
  index: number;
  title: string;
  question: string;
  field: string;
  children: ReactNode;
}) {
  const [started, start] = useState(false);
  return (
    <details
      className="study"
      id={id}
      onToggle={(event) => {
        if (event.currentTarget.open) start(true);
      }}
    >
      <summary>
        <span className="meta">{String(index).padStart(2, "0")}</span>
        <Diagram id={id} />
        <h4>{title}</h4>
        <span className="meta">{field}</span>
        <Arrow angle={45} />
      </summary>
      <div className="study-inside">
        <div>
          <p>{question}</p>
          <div className="minor machine">
            <div className="machine-label meta">
              Working example <span>Sample data</span>
            </div>
            {started && <Experiment id={id} />}
          </div>
          <ProofLink id={id} />
        </div>
        {children}
      </div>
    </details>
  );
}
