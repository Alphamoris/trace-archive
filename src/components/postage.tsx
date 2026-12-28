import Image from "next/image";
import type { FeedbackEntry } from "../../resumeData";

export const prints = {
  gondola: "Summit gondola",
  lake: "Lakeside camp",
  rail: "Night train",
};

export type Print = FeedbackEntry["print"];

export function PrintArt({ print }: { print: Print }) {
  return <Image src={"/" + print + ".webp"} width={583} height={887} alt="" unoptimized />;
}

export function Postmark() {
  return (
    <svg
      aria-hidden="true"
      className="postmark"
      viewBox="0 0 184 100"
      stroke="currentColor"
      fill="none"
      strokeWidth="2"
    >
      <g className="cancel">
        {[33, 44, 55, 66].map((y) => (
          <path key={y} d={"M2 " + y + "q10 -8 22 0 t22 0 t22 0 t22 0"} />
        ))}
      </g>
      <g transform="translate(135 50)">
        <circle r="45" strokeWidth="3" />
        <circle r="39" strokeDasharray="1.5 3.5" />
        <circle cx="14" cy="-15" r="6" fill="currentColor" />
        <path d="M-31 8L-20 -9L-15 -6L-4 -24L9 -5L14 -9L30 8ZM-18 8L-4 -12L-4 -5L3 8M6 8L14 0L21 8" />
        <text
          x="0"
          y="23"
          textAnchor="middle"
          stroke="none"
          fill="currentColor"
          fontSize="11"
          fontWeight="750"
          letterSpacing="1.4"
        >
          ALPINE
        </text>
      </g>
    </svg>
  );
}
